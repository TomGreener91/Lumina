
// Add missing React, useState, and useEffect imports
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { NavItem, DocManifestItem } from '../../types';
import { ChevronDown, ChevronRight, Folder, FolderOpen, Settings2, LayoutGrid, ArrowLeftRight } from 'lucide-react';
import { StructureManagerModal } from '../Doc/StructureManagerModal';
import { getIconComponent, getColorClass } from '../../utils/iconMap';
import { navigationTree as baseNavigationTree } from '../../data/docs';
import { useDocs } from '../../contexts/DocContext';
import { useWorkspace } from '../../contexts/WorkspaceContext';
import { patchNavigationTree } from '../../utils/treePatcher';

interface TreeNodeProps {
  item: NavItem;
  depth?: number;
  onItemClick?: () => void;
}

const TreeNode: React.FC<TreeNodeProps> = ({ item, depth = 0, onItemClick }) => {
  const location = useLocation();
  const { manifest } = useDocs();
  
  // Recursive resolver to find the first valid path in a hierarchy
  const getResolvedPath = (node: NavItem, manifestItems: DocManifestItem[]): string | undefined => {
    // If the node itself has a path and content, use it.
    if (node.path && manifestItems.some(m => m.id === node.path)) {
      return node.path;
    }
    // Otherwise, dive into children.
    if (node.children && node.children.length > 0) {
      for (const child of node.children) {
        const resolved = getResolvedPath(child, manifestItems);
        if (resolved) return resolved;
      }
    }
    return node.path;
  };

  const resolvedPath = getResolvedPath(item, manifest);
  
  // STRICTOR HIGHLIGHTING: 
  // We only want the highlight if the CURRENT URL matches this SPECIFIC item's path.
  // Folders without a physical .md path will never be "Active" leaf pages.
  const isActualPageActive = item.path ? location.pathname.endsWith(`/docs/${item.path}`) : false;
  
  const hasActiveChild = (node: NavItem): boolean => {
    if (node.path && location.pathname.endsWith(`/docs/${node.path}`)) return true;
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
           ${isActualPageActive 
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

        {resolvedPath ? (
            <NavLink
                to={`/docs/${resolvedPath}`}
                onClick={() => {
                  if (hasChildren && !isOpen) setIsOpen(true);
                  if (!hasChildren) onItemClick?.();
                }}
                className={() => `
                   flex items-center gap-2 text-sm flex-1 truncate
                   ${isActualPageActive ? 'text-brand-700 dark:text-brand-400 font-medium' : 'text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200'}
                `}
            >
                 {hasChildren ? (
                     CustomIcon ? (
                        <CustomIcon className={`w-4 h-4 ${isActualPageActive ? 'text-brand-600' : customTextColor}`} />
                     ) : (
                        isOpen 
                            ? <FolderOpen className={`w-4 h-4 ${isActualPageActive ? 'text-brand-500' : 'text-slate-400 dark:text-slate-600'}`} /> 
                            : <Folder className={`w-4 h-4 ${isActualPageActive ? 'text-brand-500' : 'text-slate-400 dark:text-slate-600'}`} />
                     )
                 ) : (
                     CustomIcon ? (
                        <CustomIcon className={`w-4 h-4 ${isActualPageActive ? 'text-brand-600' : customTextColor} opacity-90`} />
                     ) : (
                        <div className={`w-1.5 h-1.5 rounded-full ${isActualPageActive ? 'bg-brand-500' : 'bg-slate-300 dark:bg-slate-700 group-hover:bg-slate-400'}`} />
                     )
                 )}
                 
                 <span className="truncate">{item.title}</span>
            </NavLink>
        ) : (
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 text-sm flex-1 truncate text-slate-600 dark:text-slate-400 cursor-pointer group-hover:text-slate-900 dark:group-hover:text-slate-200"
            >
                {CustomIcon ? (
                    <CustomIcon className={`w-4 h-4 ${customTextColor}`} />
                ) : (
                    isOpen ? <FolderOpen className="w-4 h-4 text-slate-400" /> : <Folder className="w-4 h-4 text-slate-400" />
                )}
                <span className="truncate">{item.title}</span>
            </div>
        )}
      </div>

      {hasChildren && isOpen && (
        <div className="border-l border-slate-100 dark:border-slate-800 ml-[23px] my-0.5">
          {item.children!.map((child, idx) => (
            <TreeNode key={idx} item={child} depth={depth + 1} onItemClick={onItemClick} />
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
  const { stagedChanges } = useWorkspace();
  
  const navigationTree = React.useMemo(() => {
    return patchNavigationTree(baseNavigationTree, stagedChanges);
  }, [stagedChanges]);
  const [isSectionSwitcherOpen, setIsSectionSwitcherOpen] = useState(false);

  const handleUpdate = () => {
      // The tree will automatically re-render via useMemo watching stagedChanges.
      // No need to reload the page.
  };

  return (
    <>
      <StructureManagerModal 
        isOpen={isManagerOpen} 
        onClose={() => setIsManagerOpen(false)}
        onUpdate={handleUpdate}
      />

      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      <aside 
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          h-full w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 
          flex flex-col transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Mobile Section Switcher */}
        <div className="lg:hidden p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-950/30">
            <button 
                onClick={() => setIsSectionSwitcherOpen(!isSectionSwitcherOpen)}
                className="w-full flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-brand-500 transition-all shadow-sm"
            >
                <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-brand-50 dark:bg-brand-900/30 rounded-md text-brand-600 dark:text-brand-400">
                        <LayoutGrid className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                        <p className="text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-500 font-bold">Section</p>
                        <p className="text-sm font-bold truncate">{title}</p>
                    </div>
                </div>
                <ArrowLeftRight className={`w-4 h-4 text-slate-400 transition-transform ${isSectionSwitcherOpen ? 'rotate-90' : ''}`} />
            </button>

            {isSectionSwitcherOpen && (
                <div className="mt-3 py-1 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200">
                    {navigationTree.map((rootItem) => {
                        const isActive = rootItem.path === rootPath;
                        return (
                            <Link
                                key={rootItem.path}
                                to={`/docs/${rootItem.path}`}
                                onClick={() => setIsSectionSwitcherOpen(false)}
                                className={`
                                    w-full flex items-center gap-3 p-2 rounded-md transition-colors
                                    ${isActive 
                                        ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 font-semibold' 
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}
                                `}
                            >
                                <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-brand-500' : 'bg-transparent'}`} />
                                <span className="text-sm">{rootItem.title}</span>
                            </Link>
                        );
                    })}
                </div>
            )}
        </div>

        <div className="flex-1 overflow-y-auto py-6 custom-scrollbar">
          {title && (
             <div className="px-6 mb-4 flex justify-between items-center">
                {rootPath ? (
                  <NavLink 
                    to={`/docs/${rootPath}`}
                    end
                    onClick={() => onClose()}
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
              <TreeNode key={idx} item={item} onItemClick={onClose} />
            ))}
          </nav>
        </div>

        <div className="flex-none p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50">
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
