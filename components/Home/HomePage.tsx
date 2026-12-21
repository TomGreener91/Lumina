
import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { navigationTree as baseNavigationTree } from '../../data/navigation';
import { docRegistry } from '../../data/registry';
import { ArrowRight, Clock, Pin, Hash, X, Search, ChevronDown, ChevronUp, Tag, FileText } from 'lucide-react';
import { getIconComponent, getColorClass } from '../../utils/iconMap';
import { useWorkspace } from '../../contexts/WorkspaceContext';
import { patchNavigationTree } from '../../utils/treePatcher';

export const HomePage = () => {
  const navigate = useNavigate();
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [tagSearch, setTagSearch] = useState('');
  const [showAllTags, setShowAllTags] = useState(false);
  const { stagedChanges } = useWorkspace();

  const navigationTree = useMemo(() => {
    return patchNavigationTree(baseNavigationTree, stagedChanges);
  }, [stagedChanges]);

  // Logic to get recent docs (Metadata only)
  const recentDocs = useMemo(() => {
    return docRegistry
      .filter(d => d.lastUpdated && d.category !== 'Root')
      .sort((a, b) => new Date(b.lastUpdated!).getTime() - new Date(a.lastUpdated!).getTime());
  }, []);

  // Logic for pinned docs
  const pinnedDocs = useMemo(() => {
    return docRegistry.filter(d => d.pinned);
  }, []);

  // Logic for Tags
  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    docRegistry.forEach(doc => {
        doc.tags?.forEach(tag => {
            counts.set(tag, (counts.get(tag) || 0) + 1);
        });
    });
    return Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(e => e[0]);
  }, []);

  // Filtered/Displayed Tags
  const displayedTags = useMemo(() => {
      let tags = allTags;
      if (tagSearch.trim()) {
          tags = tags.filter(t => t.toLowerCase().includes(tagSearch.toLowerCase()));
      }
      if (!tagSearch.trim() && !showAllTags) {
          const topTags = tags.slice(0, 10);
          if (activeTag && !topTags.includes(activeTag)) {
              return [...topTags, activeTag];
          }
          return topTags;
      }
      return tags;
  }, [allTags, tagSearch, showAllTags, activeTag]);

  const filteredByTag = useMemo(() => {
    if (!activeTag) return [];
    return docRegistry.filter(doc => doc.tags?.includes(activeTag));
  }, [activeTag]);

  const getResolvedPath = (node: any): string | undefined => {
    if (!node.children || node.children.length === 0) return node.path;
    for (const child of node.children) {
      const resolved = getResolvedPath(child);
      if (resolved) return resolved;
    }
    return node.path;
  };

  const SCROLL_CONTAINER_CLASS = "max-h-[425px] overflow-y-auto custom-scrollbar pr-2 scroll-smooth";

  return (
    <div className="h-full overflow-y-auto custom-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 transition-colors duration-300">
        
        {/* Hero Section */}
        <div className="text-center mb-10 sm:mb-16">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4 sm:mb-6">
            Welcome to <span className="text-brand-600">Lumina Docs</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed px-4">
            The central knowledge base for technical processes, architecture, and coding standards. 
            Everything you need to build at Lumina.
          </p>
        </div>

        {/* Main Sections Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            navigationTree.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          } gap-4 sm:gap-6 mb-12 sm:mb-16`}
        >
          {navigationTree.map((item) => {
            const Icon = getIconComponent(item.icon);
            const colorClass = getColorClass(item.color);
            const bgClass = colorClass.split(' ')[1] || 'bg-slate-50 dark:bg-slate-900';
            const textClass = colorClass.split(' ')[0] || 'text-slate-600 dark:text-slate-400';
            
            const resolvedPath = getResolvedPath(item);

            return resolvedPath ? (
              <Link 
                key={item.title} 
                to={`/docs/${resolvedPath}`}
                className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
              >
                <div className={`mb-4 w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center transition-colors ${bgClass} group-hover:bg-brand-50 dark:group-hover:bg-brand-900/40`}>
                  <Icon className={`w-6 h-6 sm:w-8 sm:h-8 ${textClass} group-hover:text-brand-600 dark:group-hover:text-brand-400`} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-700 dark:group-hover:text-brand-400">{item.title}</h3>
                <div className="flex items-center text-sm font-medium text-slate-400 dark:text-slate-500 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  Explore <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ) : (
              <div 
                key={item.title} 
                className="group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 opacity-70 cursor-not-allowed"
              >
                <div className={`mb-4 w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center transition-colors ${bgClass}`}>
                  <Icon className={`w-6 h-6 sm:w-8 sm:h-8 ${textClass}`} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <div className="flex items-center text-sm font-medium text-slate-400 dark:text-slate-500">
                  Empty Section
                </div>
              </div>
            );
          })}
        </div>

        {/* Tags Section */}
        <div className="mb-12 sm:mb-16">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                  <Hash className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Browse by Topic</h2>
            </div>
            
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-8">
                {/* Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                        Select a topic to filter documentation.
                    </div>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:max-w-md">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                            <input 
                                type="text" 
                                placeholder="Find a topic..." 
                                value={tagSearch}
                                onChange={(e) => setTagSearch(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                            />
                        </div>
                        <Link 
                            to="/tags"
                            className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 border border-brand-100 dark:border-brand-800 rounded-lg hover:bg-brand-100 dark:hover:bg-brand-900/50 transition-colors whitespace-nowrap"
                        >
                            <Tag className="w-4 h-4" />
                            Full Topic Browser
                        </Link>
                    </div>
                </div>

                {/* Cloud */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
                    {displayedTags.length > 0 ? (
                        displayedTags.map(tag => {
                            const isActive = activeTag === tag;
                            return (
                                <button
                                  key={tag}
                                  onClick={() => setActiveTag(isActive ? null : tag)}
                                  className={`
                                      px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200
                                      ${isActive 
                                          ? 'bg-brand-600 text-white shadow-md scale-105' 
                                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'}
                                  `}
                                >
                                    {tag}
                                </button>
                            );
                        })
                    ) : (
                        <div className="w-full text-center py-8 text-slate-400 dark:text-slate-600 italic">
                            No topics found matching "{tagSearch}"
                        </div>
                    )}
                </div>
                
                {!tagSearch && allTags.length > 10 && (
                    <button 
                      onClick={() => setShowAllTags(!showAllTags)}
                      className="flex items-center justify-center gap-1.5 w-full text-sm font-medium text-slate-400 dark:text-slate-600 hover:text-brand-600 dark:hover:text-brand-400 transition-colors py-2 border-t border-dashed border-slate-100 dark:border-slate-800"
                    >
                      {showAllTags ? (
                          <>Show Less <ChevronUp className="w-4 h-4" /></>
                      ) : (
                          <>Show {allTags.length - 10} more topics <ChevronDown className="w-4 h-4" /></>
                      )}
                    </button>
                )}

                {/* Results */}
                {activeTag && (
                    <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-2">
                            <div className="flex flex-col gap-1">
                                <h3 className="text-lg font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                                   <Tag className="w-4 h-4 text-brand-500" />
                                   Pages tagged with <span className="text-brand-600 dark:text-brand-400">"{activeTag}"</span>
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    Showing {filteredByTag.length} results.
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button 
                                    onClick={() => setActiveTag(null)} 
                                    className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 flex items-center gap-1 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg transition-colors border border-slate-100 dark:border-slate-700"
                                >
                                    Clear <X className="w-3 h-3" />
                                </button>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredByTag.map(doc => {
                                const DocIcon = getIconComponent(doc.icon);
                                return (
                                  <Link 
                                      key={doc.id}
                                      to={`/docs/${doc.id}`}
                                      className="block p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-brand-300 dark:hover:border-brand-500 hover:shadow-sm transition-all group bg-slate-50/50 dark:bg-slate-800/20 hover:bg-white dark:hover:bg-slate-800"
                                  >
                                      <div className="flex items-start justify-between mb-2">
                                          <div className="flex items-center gap-2">
                                              {doc.icon && <DocIcon className="w-4 h-4 text-slate-400 dark:text-slate-500" />}
                                              <span className="text-[10px] font-semibold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/40 px-2 py-0.5 rounded">
                                                  {doc.category}
                                              </span>
                                          </div>
                                          {doc.pinned && <Pin className="w-3 h-3 text-amber-500 fill-current" />}
                                      </div>
                                      <h4 className="font-bold text-slate-800 dark:text-white group-hover:text-brand-700 dark:group-hover:text-brand-400 mb-1">{doc.title}</h4>
                                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                                          {doc.summary}
                                      </p>
                                  </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Content Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 pb-12">
          
          {/* Recently Updated */}
          <div>
            <div className="flex items-center justify-between mb-6">
               <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Recently Updated</h2>
               </div>
               <span className="hidden sm:inline-block text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{recentDocs.length} Documents</span>
            </div>
            
            <div className={`space-y-4 ${SCROLL_CONTAINER_CLASS}`}>
              {recentDocs.map(doc => (
                <Link 
                  key={doc.id} 
                  to={`/docs/${doc.id}`}
                  className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-blue-200 hover:bg-blue-50/30 transition-all group bg-white dark:bg-slate-900 shadow-sm"
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="text-base font-semibold text-slate-800 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 truncate">
                      {doc.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-500 mt-1 flex items-center gap-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                        {doc.category}
                      </span>
                      <span className="truncate">Updated {doc.lastUpdated}</span>
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-blue-400 mt-1 flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Pinned / Featured */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                  <Pin className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Pinned Pages</h2>
              </div>
              <span className="hidden sm:inline-block text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{pinnedDocs.length} Pinned</span>
            </div>
            
            <div className={`space-y-4 ${SCROLL_CONTAINER_CLASS}`}>
              {pinnedDocs.map(doc => {
                const PinnedIcon = getIconComponent(doc.icon);
                return (
                  <Link 
                      key={doc.id} 
                      to={`/docs/${doc.id}`}
                      className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-amber-200 hover:bg-amber-50/30 transition-all group bg-white dark:bg-slate-900 shadow-sm"
                  >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex-shrink-0 p-1.5 bg-slate-50 dark:bg-slate-800 rounded-md group-hover:bg-amber-100 dark:group-hover:bg-amber-900 text-slate-400 dark:text-slate-600 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                            <PinnedIcon className="w-4 h-4" />
                        </div>
                        <span className="font-semibold text-slate-800 dark:text-white group-hover:text-amber-800 dark:group-hover:text-amber-400 truncate">{doc.title}</span>
                      </div>
                      <div className="flex-shrink-0 text-[10px] font-medium text-slate-400 dark:text-slate-600 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded ml-2">
                        {doc.category}
                      </div>
                  </Link>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
