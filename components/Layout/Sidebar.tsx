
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
  
  const hasActiveChild = (node: NavItem): boolean => {
    if (location.pathname.includes(`/docs/${node.path}`)) return true;
    if (node.children) return node.children.some(hasActiveChild);
    return false;
  };

  const [isOpen, setIsOpen] = useState(() => hasActiveChild(item));
  const hasChildren = item.children && item.children.length > 0;
  const paddingLeft = depth * 16 + 12;

  const CustomIcon = item.icon ? getIconComponent(item.icon) : null;
  const customTextColor = item.color ? getColorClass(item.color).split(' ')[0] : 'text-slate-400 dark:text-slate-600';

  useEffect(() => {
    if (hasActiveChild(item)) {
        setIsOpen(true);
    }
  }, [location.pathname]);

  return (
    <div className="select-none">
      <div 
         className={`
           group flex items-center pr-3 py-1.5 transition-colors duration-200 border-l-2
           ${isActive 
             ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-900/40' 
             : 'border-transparent hover:border-slate-300 dark:hover:border-slate-700'}
         `}
         style={{ paddingLeft: `${paddingLeft}px` }}
      >
        {hasChildren ? (
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsOpen(!isOpen);
            }}
            className="p-0.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-600 mr-1.5 focus:outline-none transition-colors"
          >
            {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        ) : (
           <span className="w-[22px]" /> 
        )}

        <NavLink
            to={`/docs/${item.path}`}
            className={({ isActive }) => `
               flex items-center gap-2 text-sm flex-1 truncate
               ${isActive ? 'text-brand-700 dark:text-brand-400 font-medium' : 'text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200'}
            `}
        >
             {hasChildren ? (
                 CustomIcon ? (
                    <CustomIcon className={`w-4 h-4 ${isActive ? 'text-brand-600' : customTextColor}`} />
                 ) : (
                    isOpen 
                        ? <FolderOpen className={`w-4 h-4 ${isActive ? 'text-brand-500' : 'text-slate-400 dark:text-slate-600'}`} /> 
                        : <Folder className={`w-4 h-4 ${isActive ? 'text-brand-500' : 'text-slate-400 dark:text-slate-600'}`} />
                 )
             ) : (
                 CustomIcon ? (
                    <CustomIcon className={`w-4 h-4 ${isActive ? 'text-brand-600' : customTextColor} opacity-90`} />
                 ) : (
                    <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-brand-500' : 'bg-slate-300 dark:bg-slate-700 group-hover:bg-slate-400'}`} />
                 )
             )}
             
             <span className="truncate">{item.title}</span>
        </NavLink>
      </div>

      {hasChildren && isOpen && (
        <div className="border-l border-slate-100 dark:border-slate-800 ml-[23px] my-0.5">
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
  items: NavItem[]; 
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

      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-20 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside 
        className={`
          fixed lg:sticky top-[64px] left-0 z-30
          h-[calc(100vh-64px)] w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 
          flex flex-col transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex-1 overflow-y-auto py-6 custom-scrollbar">
          {title && (
             <div className="px-6 mb-4 flex justify-between items-center">
                {rootPath ? (
                  <NavLink 
                    to={`/docs/${rootPath}`}
                    end
                    className={({ isActive }) => `
                      text-xs font-bold uppercase tracking-wider transition-colors block
                      ${isActive ? 'text-brand-700 dark:text-brand-400' : 'text-brand-600 dark:text-brand-500 hover:text-brand-800 dark:hover:text-brand-300'}
                    `}
                  >
                    {title}
                  </NavLink>
                ) : (
                  <p className="text-xs font-bold text-brand-600 dark:text-brand-500 uppercase tracking-wider">{title}</p>
                )}
                <button 
                  onClick={() => setIsManagerOpen(true)}
                  className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-400 dark:text-slate-600 hover:text-slate-600 transition-colors"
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

        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-400">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-200 truncate">John Developer</p>
              <p className="text-xs text-slate-500 dark:text-slate-600 truncate">Senior Engineer</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
