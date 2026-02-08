
import React, { useState, useMemo, useEffect } from 'react';
import { Outlet, useLocation, NavLink, Link } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { SearchModal } from '../Search/SearchModal';
import { Menu, Search, Github, Bell, FileText, Moon, Sun } from 'lucide-react';
import { useDocs } from '../../contexts/DocContext';
import { navigationTree } from '../../data/docs';
import { findActiveRoot } from '../../utils/navigation';

export const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { setIsSearchOpen } = useDocs();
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

  const activeRoot = useMemo(() => {
    const currentPath = location.pathname.split('/').pop() || '';
    return findActiveRoot(navigationTree, currentPath);
  }, [location.pathname]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <div className="h-screen bg-white dark:bg-slate-950 flex flex-col overflow-hidden">
      <SearchModal />

      <header className="flex-none z-40 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 h-16">
         <div className="flex items-center h-full px-4 lg:px-8 max-w-[1920px] mx-auto">
            {!isHomePage && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 -ml-2 mr-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
              >
                <Menu className="w-6 h-6" />
              </button>
            )}

            <Link to="/" className="flex items-center mr-8 lg:mr-12 flex-shrink-0">
                <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center mr-2.5 shadow-md shadow-brand-500/20">
                  <FileText className="text-white w-4 h-4" />
                </div>
                <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                  Lumina
                </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {navigationTree.map((rootItem) => {
                 const isActive = !isHomePage && activeRoot.path === rootItem.path;
                 return (
                    <NavLink
                       key={rootItem.path}
                       to={`/docs/${rootItem.path}`}
                       className={({isActive}) => `px-3.5 py-1.5 rounded-md text-sm font-medium transition-all whitespace-nowrap ${isActive ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                    >
                       {rootItem.title}
                    </NavLink>
                 );
              })}
            </nav>

            <div className="flex-1"></div>

            <div className="flex items-center gap-2 sm:gap-4">
                <button 
                    onClick={() => setIsSearchOpen(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 rounded-md hover:border-brand-500 transition-all group"
                >
                    <Search className="w-4 h-4 group-hover:text-brand-500" />
                    <span className="text-sm hidden sm:inline">Search...</span>
                </button>
                
                <div className="flex items-center gap-2">
                     <button onClick={toggleTheme} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400">
                        {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
                     </button>
                </div>
            </div>
         </div>
      </header>

      <div className="flex-1 flex min-h-0 max-w-[1920px] mx-auto w-full relative">
        {!isHomePage && (
          <div className="h-full overflow-hidden flex-none w-72 border-r border-slate-200 dark:border-slate-800">
            <Sidebar 
               isOpen={isSidebarOpen} 
               onClose={() => setIsSidebarOpen(false)} 
               items={activeRoot.children || []}
               title={activeRoot.title}
               rootPath={activeRoot.path}
            />
          </div>
        )}

        <main className="flex-1 min-w-0 h-full overflow-hidden">
            <Outlet />
        </main>
      </div>
    </div>
  );
};
