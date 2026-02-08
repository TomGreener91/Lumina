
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
  
  // Theme state initialized from localStorage or default
  const [theme, setTheme] = useState(() => {
    return localStorage.theme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  const isHomePage = location.pathname === '/' || location.pathname === '/home';

  // Update DOM and LocalStorage when theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      localStorage.theme = 'dark';
    } else {
      root.classList.remove('dark');
      localStorage.theme = 'light';
    }
  }, [theme]);

  // Determine which top-level section is active
  const activeRoot = useMemo(() => {
    const currentPath = location.pathname.split('/').pop() || '';
    return findActiveRoot(navigationTree, currentPath);
  }, [location.pathname]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col transition-colors duration-300">
      <SearchModal />

      {/* --- Global Header (Top Nav) --- */}
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 h-16">
         <div className="flex items-center h-full px-4 lg:px-8 max-w-[1920px] mx-auto">
            
            {!isHomePage && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 -ml-2 mr-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md"
              >
                <Menu className="w-6 h-6" />
              </button>
            )}

            {/* Logo */}
            <Link to="/" className="flex items-center mr-8 lg:mr-12 flex-shrink-0">
                <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center mr-2.5 shadow-md shadow-brand-500/20">
                  <FileText className="text-white w-4 h-4" />
                </div>
                <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                  Lumina
                </span>
            </Link>

            {/* Desktop Top Navigation */}
            <nav className="hidden lg:flex items-center gap-1 overflow-x-auto no-scrollbar">
              {navigationTree.map((rootItem) => {
                 const isActive = !isHomePage && activeRoot.path === rootItem.path;
                 return (
                    <NavLink
                       key={rootItem.path}
                       to={`/docs/${rootItem.path}`}
                       className={`
                          px-3.5 py-1.5 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap
                          ${isActive 
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm' 
                            : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'}
                       `}
                    >
                       {rootItem.title}
                    </NavLink>
                 );
              })}
            </nav>

            <div className="flex-1"></div>

            {/* Search & Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
                 <button 
                    onClick={() => setIsSearchOpen(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 rounded-md hover:border-brand-300 dark:hover:border-brand-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-all group"
                >
                    <Search className="w-4 h-4 group-hover:text-brand-500" />
                    <span className="text-sm hidden sm:inline">Search...</span>
                    <span className="hidden sm:inline ml-2 text-[10px] font-mono bg-slate-200 dark:bg-slate-800 px-1 rounded text-slate-500 group-hover:bg-slate-100">⌘K</span>
                </button>
                
                <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 mx-1 hidden sm:block"></div>
                
                <div className="flex items-center gap-3 text-slate-400 dark:text-slate-500">
                     <button 
                        onClick={toggleTheme}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors group"
                        title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                     >
                        {theme === 'dark' ? (
                          <Sun className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                        ) : (
                          <Moon className="w-5 h-5 text-slate-500 group-hover:scale-110 transition-transform" />
                        )}
                     </button>
                     <Github className="w-5 h-5 hover:text-slate-800 dark:hover:text-white cursor-pointer transition-colors" />
                     <Bell className="w-5 h-5 hover:text-slate-800 dark:hover:text-white cursor-pointer transition-colors" />
                </div>
            </div>
         </div>
      </header>

      {/* --- Main Content Area --- */}
      <div className="flex flex-1 max-w-[1920px] mx-auto w-full">
        {!isHomePage && (
          <Sidebar 
             isOpen={isSidebarOpen} 
             onClose={() => setIsSidebarOpen(false)} 
             items={activeRoot.children || []}
             title={activeRoot.title}
             rootPath={activeRoot.path}
          />
        )}

        <main className="flex-1 min-w-0 flex flex-col">
            <div className="flex-1 bg-white dark:bg-slate-950">
                <Outlet />
            </div>
        </main>
      </div>
    </div>
  );
};
