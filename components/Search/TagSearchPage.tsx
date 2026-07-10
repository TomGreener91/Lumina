
import React, { useMemo, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { docRegistry } from '../../data/registry';
import { Tag, ArrowRight, FileText, Home, ChevronRight, Search, Hash, X, ChevronDown, ChevronUp } from 'lucide-react';
import { getIconComponent } from '../../utils/iconMap';

export const TagSearchPage = () => {
  const { tag } = useParams<{ tag: string }>();
  const [tagSearch, setTagSearch] = useState('');
  const [showAllTags, setShowAllTags] = useState(false);

  const filteredDocs = useMemo(() => {
    if (!tag) return [];
    return docRegistry.filter(doc => 
      doc.tags?.some(t => t.toLowerCase() === tag.toLowerCase())
    );
  }, [tag]);

  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    docRegistry.forEach(doc => {
      doc.tags?.forEach(t => {
        counts.set(t, (counts.get(t) || 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(e => e[0]);
  }, []);

  // Filtered/Displayed Tags for the cloud
  const displayedTags = useMemo(() => {
    let tags = allTags;
    if (tagSearch.trim()) {
      tags = tags.filter(t => t.toLowerCase().includes(tagSearch.toLowerCase()));
    }
    if (!tagSearch.trim() && !showAllTags) {
      const topTags = tags.slice(0, 10);
      if (tag && !topTags.some(t => t.toLowerCase() === tag.toLowerCase())) {
        const currentTag = allTags.find(t => t.toLowerCase() === tag.toLowerCase());
        if (currentTag) return [...topTags, currentTag];
      }
      return topTags;
    }
    return tags;
  }, [allTags, tagSearch, showAllTags, tag]);

  return (
    <div className="h-full overflow-y-auto custom-scrollbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-8 gap-2 overflow-x-auto no-scrollbar whitespace-nowrap">
          <Link to="/" className="hover:text-brand-600 flex-shrink-0">
            <Home className="w-4 h-4" />
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-300 flex-shrink-0" />
          <span className={`font-semibold flex-shrink-0 ${!tag ? 'text-brand-600 dark:text-brand-400' : 'text-slate-900 dark:text-slate-100'}`}>
            Topics
          </span>
          {tag && (
            <>
              <ChevronRight className="w-3 h-3 text-slate-300 flex-shrink-0" />
              <span className="text-brand-600 dark:text-brand-400 font-medium">
                {tag}
              </span>
            </>
          )}
        </nav>

        {/* Tags Cloud Section (Same as Home Page) */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
              <Hash className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Explore Topics</h2>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="text-sm text-slate-500 dark:text-slate-400">
                Switch to another topic to see related documentation.
              </div>
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Find a topic..." 
                  value={tagSearch}
                  onChange={(e) => setTagSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
              {displayedTags.length > 0 ? (
                displayedTags.map(t => {
                  const isActive = tag && t.toLowerCase() === tag.toLowerCase();
                  return (
                    <Link
                      key={t}
                      to={`/tags/${t}`}
                      className={`
                        px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200
                        ${isActive 
                          ? 'bg-brand-600 text-white shadow-md scale-105' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-brand-600 hover:text-white hover:shadow-md hover:scale-105'}
                      `}
                    >
                      {t}
                    </Link>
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
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-12 pt-12 border-t border-slate-200 dark:border-slate-800">
          {tag ? (
            <>
              <header className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-brand-50 dark:bg-brand-500/10 rounded-2xl border border-brand-100 dark:border-brand-500/20">
                    <Tag className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Topic: <span className="text-brand-600">{tag}</span>
                  </h1>
                </div>
                <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl">
                  Found {filteredDocs.length} {filteredDocs.length === 1 ? 'document' : 'documents'} tagged with this topic.
                </p>
              </header>

              {filteredDocs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredDocs.map(doc => {
                    const DocIcon = getIconComponent(doc.icon);
                    return (
                      <Link 
                        key={doc.id}
                        to={`/docs/${doc.id}`}
                        className="group flex flex-col p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-500 hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-300"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg group-hover:bg-brand-50 dark:group-hover:bg-brand-900/40 transition-colors">
                              <DocIcon className="w-5 h-5 text-slate-400 dark:text-slate-500 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-widest text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-500/10 px-2 py-0.5 rounded">
                              {doc.category}
                            </span>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-brand-700 dark:group-hover:text-brand-400 transition-colors">
                          {doc.title}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-6 flex-1">
                          {doc.summary}
                        </p>
                        <div className="flex items-center text-sm font-semibold text-brand-600 dark:text-brand-400 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all">
                          Read more <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
                  <Search className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No documents found</h3>
                  <p className="text-slate-500 dark:text-slate-400">
                    We couldn't find any documents matching the tag "{tag}".
                  </p>
                  <Link to="/" className="inline-flex items-center gap-2 mt-8 text-brand-600 font-semibold hover:underline">
                    <ArrowRight className="w-4 h-4 rotate-180" /> Back to Home
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-200 dark:border-slate-800">
              <Hash className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Select a Topic</h3>
              <p className="text-slate-500 dark:text-slate-400">
                Choose a topic from the cloud above to see related documentation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
