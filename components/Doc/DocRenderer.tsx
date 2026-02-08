
import React, { useEffect, useState } from 'react';
import { useParams, Navigate, useLocation, Link } from 'react-router-dom';
import { AutoLinkText } from '../../utils/autoLinker';
import { TableOfContents } from '../Layout/TableOfContents';
import { Calendar, Hash, ChevronRight, Home, Edit3, Loader2, Tag } from 'lucide-react';
import { DocService } from '../../services/DocService';
import { DocPage, NavItem } from '../../types';
import { MediaRenderer } from '../Shared/MediaRenderer';

export const DocRenderer = () => {
  const { docId } = useParams<{ docId: string }>();
  const location = useLocation();
  const [currentDoc, setCurrentDoc] = useState<DocPage | null>(null);
  const [breadcrumbs, setBreadcrumbs] = useState<NavItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch Doc Content on ID change
  useEffect(() => {
    if (!docId) return;
    setIsLoading(true);
    
    // Parallel fetch: Doc content and breadcrumbs structure
    Promise.all([
      DocService.getDoc(docId),
      DocService.getBreadcrumbs(docId)
    ]).then(([doc, crumbs]) => {
        setCurrentDoc(doc);
        setBreadcrumbs(crumbs);
        setIsLoading(false);
    });
  }, [docId]);

  // Handle Hash Scrolling
  useEffect(() => {
    if (!isLoading && location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else if (!isLoading) {
        window.scrollTo(0, 0);
    }
  }, [location, docId, isLoading]);

  if (isLoading) {
      return (
          <div className="flex h-[50vh] w-full items-center justify-center text-slate-400 dark:text-slate-600 gap-2">
              <Loader2 className="w-6 h-6 animate-spin" />
              <span>Loading documentation...</span>
          </div>
      );
  }

  if (!currentDoc) {
    if (!docId) return <Navigate to="/docs/introduction" replace />;
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400 p-12">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">404 - Document Not Found</h2>
        <p>The document "{docId}" does not exist in the registry.</p>
        <button 
            onClick={() => window.history.back()}
            className="mt-6 px-4 py-2 bg-brand-600 text-white rounded-md hover:bg-brand-700 transition-colors"
        >
            Go Back
        </button>
      </div>
    );
  }

  // Helper function to render content lines
  const renderContent = (content: string) => {
    return content.split('\n').map((line, idx) => {
      // Check for Markdown Image/Media syntax: ![alt](src)
      const mediaMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
      
      if (mediaMatch) {
        return <MediaRenderer key={idx} alt={mediaMatch[1]} src={mediaMatch[2]} />;
      }

      // Check for Subheaders (H3, H4) inside the content
      const h3Match = line.match(/^###\s+(.+)$/);
      if (h3Match) {
          const text = h3Match[1].trim();
          const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          return (
             <h3 key={idx} id={id} className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-4 scroll-mt-24">
                 {text}
             </h3>
          );
      }

      const h4Match = line.match(/^####\s+(.+)$/);
      if (h4Match) {
          const text = h4Match[1].trim();
          const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          return (
             <h4 key={idx} id={id} className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-6 mb-3 scroll-mt-24">
                 {text}
             </h4>
          );
      }
      
      // Regular paragraph
      if (!line.trim()) return <br key={idx} />;

      return (
        <p key={idx} className="mb-4 leading-relaxed text-slate-600 dark:text-slate-300">
          <AutoLinkText text={line} currentDocId={currentDoc.id} />
        </p>
      );
    });
  };

  return (
    <div className="flex flex-col xl:flex-row gap-12 max-w-7xl mx-auto px-4 sm:px-8 py-8">
      {/* Main Content */}
      <article className="flex-1 min-w-0">
        
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-6 gap-2">
            <Link 
              to="/" 
              className="flex items-center text-slate-400 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100 dark:hover:bg-slate-800 p-1 -ml-1 rounded transition-colors"
              title="Home"
            >
              <Home className="w-4 h-4" />
            </Link>
            
            {breadcrumbs.map((item, index) => (
              <React.Fragment key={item.path}>
                <ChevronRight className="w-3 h-3 text-slate-300 dark:text-slate-700 flex-shrink-0" />
                {index === breadcrumbs.length - 1 ? (
                   <span className="font-semibold text-slate-900 dark:text-slate-100 truncate" aria-current="page">
                     {item.title}
                   </span>
                ) : (
                   <Link 
                     to={`/docs/${item.path}`} 
                     className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors truncate max-w-[150px]"
                   >
                     {item.title}
                   </Link>
                )}
              </React.Fragment>
            ))}
        </nav>

        {/* Page Header */}
        <header className="mb-10 pb-8 border-b border-slate-200 dark:border-slate-800 relative group/header">
            <div className="flex flex-wrap items-center gap-4 mb-5">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400 border border-brand-200 dark:border-brand-500/30">
                    {currentDoc.category}
                </span>
                
                {currentDoc.tags && currentDoc.tags.length > 0 && (
                    <div className="flex items-center gap-2">
                        <Tag className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        <div className="flex gap-1.5 flex-wrap">
                            {currentDoc.tags.map(tag => (
                                <span key={tag} className="text-[11px] font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 hover:border-brand-300 dark:hover:border-brand-500 transition-colors cursor-default">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {currentDoc.lastUpdated && (
                    <span className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 ml-auto">
                        <Calendar className="w-3.5 h-3.5" />
                        Updated {currentDoc.lastUpdated}
                    </span>
                )}
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-5">
                 <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                    {currentDoc.title}
                 </h1>
                 <Link 
                    to={`/edit/${currentDoc.id}`}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-brand-300 dark:hover:border-brand-500 hover:text-brand-600 dark:hover:text-brand-400 transition-all shadow-sm active:scale-95"
                 >
                    <Edit3 className="w-4 h-4" />
                    Edit Page
                 </Link>
            </div>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed font-light max-w-3xl">
                {currentDoc.summary || `Overview of ${currentDoc.title} and its relation to other components in the system.`}
            </p>
        </header>

        {/* Sections */}
        <div className="space-y-12">
          {currentDoc.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 group">
              {(section.id !== 'overview' || section.title !== 'Overview') && (
                  <div className="relative mb-6">
                     <a href={`#${section.id}`} className="absolute -left-7 top-2 opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 dark:text-slate-600 hover:text-brand-500">
                        <Hash className="w-5 h-5" />
                     </a>
                     <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                        {section.title}
                     </h2>
                  </div>
              )}
              <div className="text-slate-600 dark:text-slate-300 leading-7 text-lg">
                 {renderContent(section.content)}
              </div>
            </section>
          ))}
        </div>

        {/* Page Footer */}
        <footer className="mt-20 pt-8 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-sm text-slate-500 dark:text-slate-500">
                    Copyright &copy; 2024 Lumina Corp. All rights reserved.
                </div>
                <div className="flex gap-6">
                     <Link to={`/edit/${currentDoc.id}`} className="text-slate-400 dark:text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors text-sm font-medium">
                        Suggest Changes
                    </Link>
                    <a href="#" className="text-slate-400 dark:text-slate-500 hover:text-brand-600 dark:hover:text-brand-400 transition-colors text-sm font-medium">
                        Privacy Policy
                    </a>
                </div>
            </div>
        </footer>

      </article>

      {/* Table of Contents - Right Side */}
      <TableOfContents doc={currentDoc} />
    </div>
  );
};
