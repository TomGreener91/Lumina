
import React, { useState, useMemo, useEffect } from 'react';
import { Outlet, useLocation, NavLink, Link, useNavigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { SearchModal } from '../Search/SearchModal';
import { PublishModal } from '../Workspace/PublishModal';
import { Menu, Search, Github, Bell, Moon, Sun, ChevronRight, Save, User, Shield } from 'lucide-react';
import { useDocs } from '../../contexts/DocContext';
import { useWorkspace } from '../../contexts/WorkspaceContext';
import { useAuth } from '../../contexts/AuthContext';
import { navigationTree as baseNavigationTree } from '../../data/navigation';
import { docRegistry } from '../../data/registry';
import { findActiveRoot } from '../../utils/navigation';
import { patchNavigationTree } from '../../utils/treePatcher';
import { LuminaLogo } from '../Shared/LuminaLogo';
import { AppFooter } from './AppFooter';

export const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const { setIsSearchOpen } = useDocs();
  const { user, role, isAdmin, canEdit, logout, isReady } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [theme, setTheme] = useState(() => {
    return localStorage.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  const isFullWidthPage =
    location.pathname === '/' ||
    location.pathname === '/home' ||
    location.pathname === '/profile' ||
    location.pathname === '/admin';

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
      {canEdit && <PublishModal isOpen={isPublishModalOpen} onClose={() => setIsPublishModalOpen(false)} />}

      <header className="flex-none z-40 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
         <div className="flex items-center h-14 sm:h-16 px-4 lg:px-8 max-w-[1920px] mx-auto">
            {!isFullWidthPage && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 -ml-2 mr-1 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}

            <Link to="/" className="flex items-center mr-4 sm:mr-8 lg:mr-12 flex-shrink-0">
                <div className="w-7 h-7 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center mr-2 shadow-lg shadow-amber-500/30">
                  <LuminaLogo className="text-white w-4 h-4" />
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
                {canEdit && stagedChanges.length > 0 && (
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
                     {isReady && user && (
                       <div className="relative">
                         <button 
                           onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} 
                           className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-brand-500 focus:outline-none"
                           title={`Logged in as ${user.email}`}
                         >
                           {user.photoURL ? (
                             <img src={user.photoURL} alt="Profile" className="w-5 h-5 rounded-full object-cover" />
                           ) : (
                             <User className="w-5 h-5" />
                           )}
                         </button>

                         {isProfileMenuOpen && (
                           <>
                             <div className="fixed inset-0 z-40" onClick={() => setIsProfileMenuOpen(false)}></div>
                             <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-1 z-50 overflow-hidden">
                               <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                                 <div className="flex items-center justify-between gap-2">
                                   <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Account</p>
                                   <span className="px-1.5 py-0.5 text-[10px] font-semibold uppercase rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                     {role}
                                   </span>
                                 </div>
                                 <p className="text-sm font-medium text-slate-900 dark:text-white truncate mt-0.5">{user.email}</p>
                               </div>
                               {isAdmin && (
                                 <button
                                   onClick={() => {
                                     setIsProfileMenuOpen(false);
                                     navigate('/admin');
                                   }}
                                   className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-brand-700 dark:text-brand-400 font-medium hover:bg-brand-50 dark:hover:bg-brand-500/10 transition-colors"
                                 >
                                   <Shield className="w-4 h-4" />
                                   Admin Panel
                                 </button>
                               )}
                               <button
                                 onClick={() => {
                                   setIsProfileMenuOpen(false);
                                   navigate('/profile');
                                 }}
                                 className="block w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                               >
                                 View Profile
                               </button>
                               <button
                                 onClick={() => {
                                   setIsProfileMenuOpen(false);
                                   logout();
                                   navigate('/login');
                                 }}
                                 className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                               >
                                 Sign out
                               </button>
                             </div>
                           </>
                         )}
                       </div>
                     )}
                     <button onClick={toggleTheme} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
                        {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
                     </button>
                </div>
            </div>
         </div>
      </header>

      <div className="flex-1 flex min-h-0 max-w-[1920px] mx-auto w-full relative">
        {!isFullWidthPage && (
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

      <AppFooter />
    </div>
  );
};
