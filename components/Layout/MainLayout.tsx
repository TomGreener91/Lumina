
import React, { useState, useMemo, useEffect } from 'react';
import { Outlet, useLocation, NavLink, Link } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { SearchModal } from '../Search/SearchModal';
import { PublishModal } from '../Workspace/PublishModal';
import { Menu, Search, Github, Bell, FileText, Moon, Sun, ChevronRight, Save, User } from 'lucide-react';
import { useDocs } from '../../contexts/DocContext';
import { useWorkspace } from '../../contexts/WorkspaceContext';
import { useAuth } from '../../contexts/AuthContext';
import { navigationTree as baseNavigationTree } from '../../data/navigation';
import { docRegistry } from '../../data/registry';
import { findActiveRoot } from '../../utils/navigation';
import { patchNavigationTree } from '../../utils/treePatcher';

export const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const { setIsSearchOpen } = useDocs();
  const { user, login, logout, isReady } = useAuth();
  const location = useLocation();
  
  const [theme, setTheme] = useState(() => {
    return localStorage.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  const isHomePage = location.pathname === '/' || location.pathname === '/home';

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') { root.classList.add('dark'); localStorage.theme = 'dark'; }
    else { root.classList.remove('dark'); localStorage.theme = 'light'; }
  }, [theme]);

  const { stagedChanges } = useWorkspace();

  const navigationTree = useMemo(() => {
    return patchNavigationTree(baseNavigationTree, stagedChanges);
  }, [stagedChanges]);

  const activeRoot = useMemo(() => {
    const currentPath = location.pathname.split('/').pop() || '';
    return findActiveRoot(navigationTree, currentPath);
  }, [location.pathname, navigationTree]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const getResolvedPath = (node: any): string | undefined => {
    if (!node.children || node.children.length === 0) return node.path;
    for (const child of node.children) {
      const resolved = getResolvedPath(child);
      if (resolved) return resolved;
    }
    return node.path;
  };

  return (
    <div className="h-screen bg-white dark:bg-slate-950 flex flex-col overflow-hidden">
      <SearchModal />
      <PublishModal isOpen={isPublishModalOpen} onClose={() => setIsPublishModalOpen(false)} />

      <header className="flex-none z-40 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
         <div className="flex items-center h-14 sm:h-16 px-4 lg:px-8 max-w-[1920px] mx-auto">
            {!isHomePage && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 -ml-2 mr-1 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}

            <Link to="/" className="flex items-center mr-4 sm:mr-8 lg:mr-12 flex-shrink-0">
                <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center mr-2 shadow-md shadow-brand-500/20">
                  <FileText className="text-white w-4 h-4" />
                </div>
                <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 hidden sm:inline-block">
                  Lumina
                </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navigationTree.map((rootNode) => {
                 const isActive = activeRoot.path === rootNode.path;
                 const resolvedPath = getResolvedPath(rootNode);
                 return resolvedPath ? (
                    <NavLink
                        key={rootNode.title}
                        to={`/docs/${resolvedPath}`}
                        className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-colors
                          ${isActive 
                            ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400' 
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800'
                          }
                        `}
                    >
                      {rootNode.title}
                    </NavLink>
                 ) : null;
              })}
            </nav>

            <div className="flex-1"></div>

            <div className="flex items-center gap-1 sm:gap-4">
                {stagedChanges.length > 0 && (
                  <button 
                      onClick={() => setIsPublishModalOpen(true)}
                      className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400 rounded-md hover:bg-brand-100 dark:hover:bg-brand-500/20 transition-all font-semibold text-sm"
                  >
                      <Save className="w-4 h-4" />
                      Publish ({stagedChanges.length})
                  </button>
                )}

                <button 
                    onClick={() => setIsSearchOpen(true)}
                    className="flex items-center gap-2 px-2 sm:px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 rounded-md hover:border-brand-500 transition-all group"
                >
                    <Search className="w-4 h-4 group-hover:text-brand-500" />
                    <span className="text-sm hidden md:inline">Search...</span>
                </button>
                
                <div className="flex items-center gap-1 sm:gap-2">
                     {isReady && (
                       <button 
                         onClick={user ? logout : login} 
                         className={`p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors ${user ? 'text-brand-500' : 'text-slate-400'}`}
                         title={user ? `Logged in as ${user.email} (Click to logout)` : "Log in"}
                       >
                         {user && user.user_metadata?.avatar_url ? (
                           <img src={user.user_metadata.avatar_url} alt="Profile" className="w-5 h-5 rounded-full" />
                         ) : (
                           <User className="w-5 h-5" />
                         )}
                       </button>
                     )}
                     <button onClick={toggleTheme} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
                        {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
                     </button>
                </div>
            </div>
         </div>
      </header>

      <div className="flex-1 flex min-h-0 max-w-[1920px] mx-auto w-full relative">
        {!isHomePage && (
          <Sidebar 
              isOpen={isSidebarOpen} 
              onClose={() => setIsSidebarOpen(false)} 
              items={activeRoot.children || []}
              title={activeRoot.title}
              rootPath={getResolvedPath(activeRoot)}
              originalRootPath={activeRoot.path}
          />
        )}

        <main className="flex-1 min-w-0 h-full overflow-hidden">
            <Outlet />
        </main>
      </div>
    </div>
  );
};
