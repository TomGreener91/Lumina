
import React, { useEffect, useRef } from 'react';
import { useDocs } from '../../contexts/DocContext';
import { Search, X, FileText, Hash, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const SearchModal = () => {
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, searchResults } = useDocs();
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const handleNavigate = (pageId: string, sectionId?: string) => {
    navigate(`/docs/${pageId}${sectionId ? `#${sectionId}` : ''}`);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 bg-slate-900/50 dark:bg-slate-950/80 backdrop-blur-sm transition-opacity">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all">
        
        {/* Search Header */}
        <div className="relative border-b border-slate-100 dark:border-slate-800 flex items-center p-4">
          <Search className="w-5 h-5 text-slate-400 absolute left-4" />
          <input
            ref={inputRef}
            type="text"
            className="w-full pl-10 pr-10 py-2 text-lg text-slate-800 dark:text-white bg-transparent placeholder-slate-400 outline-none"
            placeholder="Search documentation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button 
            onClick={() => setIsSearchOpen(false)}
            className="absolute right-3 p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
          {searchQuery && searchResults.length === 0 && (
            <div className="p-8 text-center text-slate-500">
              <p>No results found for "{searchQuery}"</p>
            </div>
          )}

          {searchResults.length > 0 && (
            <div className="py-2">
               <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Documentation
                </div>
                <ul>
                  {searchResults.map((result, idx) => (
                    <li key={idx}>
                      <button
                        onClick={() => handleNavigate(result.pageId, result.sectionId)}
                        className="w-full text-left px-4 py-3 hover:bg-brand-50 dark:hover:bg-slate-800/50 group flex items-start gap-3 transition-colors duration-150"
                      >
                        <div className={`mt-1 flex-shrink-0 p-1.5 rounded-lg ${result.sectionId ? 'bg-slate-100 dark:bg-slate-800 text-slate-500' : 'bg-brand-100 dark:bg-brand-900 text-brand-600'}`}>
                           {result.sectionId ? <Hash className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                             <span className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-brand-700 dark:group-hover:text-brand-400 truncate">
                               {result.pageTitle}
                             </span>
                             {result.sectionTitle && (
                               <>
                                <ArrowRight className="w-3 h-3 text-slate-300 dark:text-slate-700" />
                                <span className="text-slate-600 dark:text-slate-400">{result.sectionTitle}</span>
                               </>
                             )}
                          </div>
                          <p className="text-sm text-slate-500 dark:text-slate-500 mt-0.5 line-clamp-1" dangerouslySetInnerHTML={{ __html: result.matchSnippet.replace(new RegExp(searchQuery, 'gi'), match => `<mark class="bg-yellow-100 dark:bg-yellow-900 text-yellow-900 dark:text-yellow-100 rounded-sm px-0.5 font-medium">${match}</mark>`) }} />
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
            </div>
          )}

          {!searchQuery && (
            <div className="p-6 text-center">
              <p className="text-sm text-slate-400">Type to start searching...</p>
              <div className="mt-4 flex gap-2 justify-center">
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs text-slate-500 dark:text-slate-400 font-mono">Vue.js</span>
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs text-slate-500 dark:text-slate-400 font-mono">Architecture</span>
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs text-slate-500 dark:text-slate-400 font-mono">API</span>
              </div>
            </div>
          )}
        </div>
        
        {/* Footer */}
        <div className="bg-slate-50 dark:bg-slate-900/50 px-4 py-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs text-slate-400">
           <span>Select to navigate</span>
           <div className="flex gap-4">
              <span className="flex items-center gap-1"><kbd className="font-mono bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1 rounded">↓</kbd> <kbd className="font-mono bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1 rounded">↑</kbd> to navigate</span>
              <span className="flex items-center gap-1"><kbd className="font-mono bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1 rounded">esc</kbd> to close</span>
           </div>
        </div>
      </div>
    </div>
  );
};
