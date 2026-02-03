
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NavItem } from '../../types';
import { ChevronDown, ChevronRight, Folder, FolderOpen, Settings2 } from 'lucide-react';
import { StructureManagerModal } from '../Doc/StructureManagerModal';
import { getIconComponent, getColorClass } from '../../utils/iconMap';

interface TreeNodeProps {
  item: NavItem;
  depth?: number;
}

const TreeNode: React.FC<TreeNodeProps> = ({ item, depth = 0 }) => {
  const location = useLocation();
  const isActive = item.path && location.pathname.includes(`/docs/${item.path}`);
  
  // Auto-expand if a child is active
  const hasActiveChild = (node: NavItem): boolean => {
    if (location.pathname.includes(`/docs/${node.path}`)) return true;
    if (node.children) return node.children.some(hasActiveChild);
    return false;
  };

  const [isOpen, setIsOpen] = useState(() => hasActiveChild(item));
  const hasChildren = item.children && item.children.length > 0;
  const paddingLeft = depth * 16 + 12;

  // Resolve Custom Icon and Color
  const CustomIcon = item.icon ? getIconComponent(item.icon) : null;
  // Get specific text color if defined, otherwise default logic handles it
  const customTextColor = item.color ? getColorClass(item.color).split(' ')[0] : 'text-slate-400';

  // Sync open state if deep linking occurs
  useEffect(() => {
    if (hasActiveChild(item)) {
        setIsOpen(true);
    }
  }, [location.pathname]);

  return (
    <div className="select-none">
      {/* Node Container */}
      <div 
         className={`
           group flex items-center pr-3 py-1.5 transition-colors duration-200 border-l-2
           ${isActive 
             ? 'border-brand-500 bg-brand-50/50' 
             : 'border-transparent hover:border-slate-300'}
         `}
         style={{ paddingLeft: `${paddingLeft}px` }}
      >
        {/* Toggle Button (Only for folders) */}
        {hasChildren ? (
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(!isOpen);
            }}
            className="p-0.5 rounded-md hover:bg-slate-200 text-slate-400 mr-1.5 focus:outline-none transition-colors"
          >
            {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        ) : (
           // Spacer for alignment if no children
           <span className="w-[22px]" /> 
        )}

        {/* Link / Label */}
        <NavLink
            to={`/docs/${item.path}`}
            className={({ isActive }) => `
               flex items-center gap-2 text-sm flex-1 truncate
               ${isActive ? 'text-brand-700 font-medium' : 'text-slate-600 group-hover:text-slate-900'}
            `}
        >
             {/* Icon Logic */}
             {hasChildren ? (
                 // --- FOLDER ---
                 CustomIcon ? (
                    <CustomIcon className={`w-4 h-4 ${isActive ? 'text-brand-600' : customTextColor}`} />
                 ) : (
                    isOpen 
                        ? <FolderOpen className={`w-4 h-4 ${isActive ? 'text-brand-500' : 'text-slate-400'}`} /> 
                        : <Folder className={`w-4 h-4 ${isActive ? 'text-brand-500' : 'text-slate-400'}`} />
                 )
             ) : (
                 // --- FILE ---
                 CustomIcon ? (
                    <CustomIcon className={`w-4 h-4 ${isActive ? 'text-brand-600' : customTextColor} opacity-90`} />
                 ) : (
                    <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-brand-500' : 'bg-slate-300 group-hover:bg-slate-400'}`} />
                 )
             )}
             
             <span className="truncate">{item.title}</span>
        </NavLink>
      </div>

      {/* Recursive Children */}
      {hasChildren && isOpen && (
        <div className="border-l border-slate-100 ml-[23px] my-0.5">
          {item.children!.map((child, idx) => (
            <TreeNode key={idx} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[]; // Now accepts filtered items
  title?: string;
  rootPath?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, items, title, rootPath }) => {
  const [isManagerOpen, setIsManagerOpen] = useState(false);

  const handleUpdate = () => {
      window.location.reload();
  };

  return (
    <>
      <StructureManagerModal 
        isOpen={isManagerOpen} 
        onClose={() => setIsManagerOpen(false)}
        onUpdate={handleUpdate}
      />

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`
          fixed lg:sticky top-[64px] left-0 z-30
          h-[calc(100vh-64px)] w-72 bg-white border-r border-slate-200 
          flex flex-col transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-6 custom-scrollbar">
          {title && (
             <div className="px-6 mb-4 flex justify-between items-center">
                {rootPath ? (
                  <NavLink 
                    to={`/docs/${rootPath}`}
                    end
                    className={({ isActive }) => `
                      text-xs font-bold uppercase tracking-wider transition-colors block
                      ${isActive ? 'text-brand-700' : 'text-brand-600 hover:text-brand-800'}
                    `}
                  >
                    {title}
                  </NavLink>
                ) : (
                  <p className="text-xs font-bold text-brand-600 uppercase tracking-wider">{title}</p>
                )}
                <button 
                  onClick={() => setIsManagerOpen(true)}
                  className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors"
                  title="Edit Structure"
                >
                    <Settings2 className="w-3.5 h-3.5" />
                </button>
             </div>
          )}
          <nav className="space-y-0.5">
            {items.map((item, idx) => (
              <TreeNode key={idx} item={item} />
            ))}
          </nav>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">John Developer</p>
              <p className="text-xs text-slate-500 truncate">Senior Engineer</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
