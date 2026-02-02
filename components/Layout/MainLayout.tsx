import React, { useState, useMemo } from 'react';
import { Outlet, useLocation, NavLink, Link } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { SearchModal } from '../Search/SearchModal';
import { Menu, Search, Github, Bell, FileText } from 'lucide-react';
import { useDocs } from '../../contexts/DocContext';
import { navigationTree } from '../../data/docs';
import { findActiveRoot } from '../../utils/navigation';

export const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { setIsSearchOpen } = useDocs();
  const location = useLocation();

  const isHomePage = location.pathname === '/' || location.pathname === '/home';

  // Determine which top-level section is active
  const activeRoot = useMemo(() => {
    // Current path without /docs/
    const currentPath = location.pathname.split('/').pop() || '';
    return findActiveRoot(navigationTree, currentPath);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SearchModal />

      {/* --- Global Header (Top Nav) --- */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-200 h-16">
         <div className="flex items-center h-full px-4 lg:px-8 max-w-[1920px] mx-auto">
            
            {/* Mobile Menu Button (Hide on Desktop, Hide on Home completely if desired, but usually good to keep for drawer) */}
            {!isHomePage && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 -ml-2 mr-2 text-slate-600 hover:bg-slate-100 rounded-md"
              >
                <Menu className="w-6 h-6" />
              </button>
            )}

            {/* Logo */}
            <Link to="/" className="flex items-center mr-8 lg:mr-12 flex-shrink-0">
                <div className="w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center mr-2.5 shadow-md shadow-brand-500/20">
                  <FileText className="text-white w-4 h-4" />
                </div>
                <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
                  Lumina
                </span>
            </Link>

            {/* Desktop Top Navigation */}
            <nav className="hidden lg:flex items-center gap-1 overflow-x-auto no-scrollbar">
              {navigationTree.map((rootItem) => {
                 // Only highlight if not on home page and root matches
                 const isActive = !isHomePage && activeRoot.path === rootItem.path;
                 return (
                    <NavLink
                       key={rootItem.path}
                       to={`/docs/${rootItem.path}`}
                       className={`
                          px-3.5 py-1.5 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap
                          ${isActive 
                            ? 'bg-slate-900 text-white shadow-sm' 
                            : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}
                       `}
                    >
                       {rootItem.title}
                    </NavLink>
                 );
              })}
            </nav>

            {/* Spacer */}
            <div className="flex-1"></div>

            {/* Search & Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
                 <button 
                    onClick={() => setIsSearchOpen(true)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-400 rounded-md hover:border-brand-300 hover:text-slate-600 hover:bg-white transition-all group"
                >
                    <Search className="w-4 h-4 group-hover:text-brand-500" />
                    <span className="text-sm hidden sm:inline">Search...</span>
                    <span className="hidden sm:inline ml-2 text-[10px] font-mono bg-slate-200 px-1 rounded text-slate-500 group-hover:bg-slate-100">⌘K</span>
                </button>
                
                <div className="h-5 w-px bg-slate-200 mx-1 hidden sm:block"></div>
                
                <div className="flex items-center gap-3 text-slate-400">
                     <Github className="w-5 h-5 hover:text-slate-800 cursor-pointer transition-colors" />
                     <Bell className="w-5 h-5 hover:text-slate-800 cursor-pointer transition-colors" />
                </div>
            </div>
         </div>
      </header>

      {/* --- Main Content Area --- */}
      <div className="flex flex-1 max-w-[1920px] mx-auto w-full">
        {/* Sidebar - Only show if NOT home page */}
        {!isHomePage && (
          <Sidebar 
             isOpen={isSidebarOpen} 
             onClose={() => setIsSidebarOpen(false)} 
             items={activeRoot.children || []} // Pass only the relevant subtree
             title={activeRoot.title}
             rootPath={activeRoot.path}
          />
        )}

        <main className="flex-1 min-w-0 flex flex-col">
            {/* Content Render Outlet */}
            <div className="flex-1 bg-white">
                <Outlet />
            </div>
        </main>
      </div>
    </div>
  );
};