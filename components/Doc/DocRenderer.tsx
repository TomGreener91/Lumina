
import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, Navigate, useLocation, Link } from 'react-router-dom';
import { AutoLinkText } from '../../utils/autoLinker';
import { TableOfContents } from '../Layout/TableOfContents';
import { Calendar, Hash, ChevronRight, Home, Edit3, Loader2, Tag, Clock, ArrowRight, Link as LinkIcon, FileText } from 'lucide-react';
import { DocService } from '../../services/DocService';
import { useDocs } from '../../contexts/DocContext';
import { MediaRenderer } from '../Shared/MediaRenderer';

export const DocRenderer = () => {
  const { docId } = useParams<{ docId: string }>();
  const location = useLocation();
  const [currentDoc, setCurrentDoc] = useState<any>(null);
  const [breadcrumbs, setBreadcrumbs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!docId) return;
    setIsLoading(true);
    Promise.all([
      DocService.getDoc(docId),
      DocService.getBreadcrumbs(docId)
    ]).then(([doc, crumbs]) => {
        setCurrentDoc(doc);
        setBreadcrumbs(crumbs);
        setIsLoading(false);
    });
  }, [docId]);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const handleScroll = () => {
      const winScroll = container.scrollTop;
      const height = container.scrollHeight - container.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolled);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [isLoading]);

  useEffect(() => {
    if (!isLoading && location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
          setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else if (!isLoading && contentRef.current) {
        contentRef.current.scrollTo(0, 0);
    }
  }, [location.hash, docId, isLoading]);

  const readingTime = useMemo(() => {
    if (!currentDoc?.content) return 0;
    const words = currentDoc.content.trim().split(/\s+/).length;
    return Math.ceil(words / 200);
  }, [currentDoc]);

  if (isLoading) return <div className="flex h-full w-full items-center justify-center text-slate-400 gap-2"><Loader2 className="w-6 h-6 animate-spin" /><span>Loading documentation...</span></div>;
  if (!currentDoc) return <Navigate to="/" replace />;

  const renderContent = (content: string) => {
    return content.split('\n').map((line, idx) => {
      const mediaMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
      if (mediaMatch) return <MediaRenderer key={idx} alt={mediaMatch[1]} src={mediaMatch[2]} />;
      const h3Match = line.match(/^###\s+(.+)$/);
      if (h3Match) return <h3 key={idx} id={h3Match[1].toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="text-xl font-bold text-slate-900 dark:text-white mt-8 mb-4 scroll-mt-24">{h3Match[1].trim()}</h3>;
      if (!line.trim()) return <br key={idx} />;
      return <p key={idx} className="mb-4 leading-relaxed text-slate-600 dark:text-slate-300 text-lg"><AutoLinkText text={line} currentDocId={currentDoc.id} /></p>;
    });
  };

  return (
    <div className="h-full flex flex-col overflow-hidden relative">
      {/* Progress Bar - Positioned relative to the header */}
      <div className="absolute top-0 left-0 h-0.5 bg-brand-500 transition-all duration-75 z-50" style={{ width: `${scrollProgress}%` }} />

      <div className="flex-1 flex min-h-0 w-full">
        {/* Main Scrollable Content */}
        <div 
            ref={contentRef}
            className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-8 lg:px-12 xl:px-16 py-8"
        >
            <article className="mx-auto lg:mx-0 w-full max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
              <nav className="flex items-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 gap-2 overflow-x-auto no-scrollbar whitespace-nowrap">
                <Link to="/" className="hover:text-brand-600 flex-shrink-0"><Home className="w-4 h-4" /></Link>
                {breadcrumbs.map((item, index) => (
                  <React.Fragment key={item.path}>
                    <ChevronRight className="w-3 h-3 text-slate-300 dark:text-slate-700 flex-shrink-0" />
                    <Link to={`/docs/${item.path}`} className={`${index === breadcrumbs.length - 1 ? 'font-semibold text-slate-900 dark:text-slate-100' : 'hover:text-brand-600'} flex-shrink-0`}>{item.title}</Link>
                  </React.Fragment>
                ))}
              </nav>

              <header className="mb-10 pb-8 border-b border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-4 mb-5">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400 border border-brand-200 dark:border-brand-500/30">{currentDoc.category}</span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500"><Clock className="w-3.5 h-3.5" />{readingTime} min read</div>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5 leading-tight">{currentDoc.title}</h1>
                <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 font-light max-w-4xl">{currentDoc.summary}</p>
              </header>

              <div className="space-y-12">
                {currentDoc.sections.map((section: any) => (
                  <section key={section.id} id={section.id} className="scroll-mt-8">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b dark:border-slate-800 pb-2">{section.title}</h2>
                    <div className="text-slate-600 dark:text-slate-300">{renderContent(section.content)}</div>
                  </section>
                ))}
              </div>

              {/* Streamlined Footer Section */}
              <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  {/* Backlinks */}
                  {currentDoc.backlinks?.length > 0 && (
                    <section>
                      <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <LinkIcon className="w-3 h-3" /> Linked here
                      </h3>
                      <div className="space-y-1">
                        {currentDoc.backlinks.map((bl: any) => (
                          <Link 
                            key={bl.id} 
                            to={`/docs/${bl.id}`} 
                            className="group flex items-center justify-between p-2 -mx-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                          >
                            <span className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">
                              {bl.title}
                            </span>
                            <ArrowRight className="w-3 h-3 text-slate-300 dark:text-slate-700 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Related Articles */}
                  {currentDoc.related?.length > 0 && (
                    <section>
                      <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <FileText className="w-3 h-3" /> Related
                      </h3>
                      <div className="space-y-1">
                        {currentDoc.related.map((rel: any) => (
                          <Link 
                            key={rel.id} 
                            to={`/docs/${rel.id}`} 
                            className="group flex items-center justify-between p-2 -mx-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
                          >
                            <div className="flex flex-col min-w-0">
                                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">
                                    {rel.title}
                                </span>
                                <span className="text-[10px] text-slate-400 uppercase tracking-wider">{rel.category}</span>
                            </div>
                            <ArrowRight className="w-3 h-3 text-slate-300 dark:text-slate-700 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </article>
        </div>

        {/* Right Sidebar - TOC (Hidden on smaller screens) */}
        <div className="hidden xl:block flex-none h-full border-l border-slate-200 dark:border-slate-800 w-72">
          <TableOfContents doc={currentDoc} scrollContainer={contentRef} />
        </div>
      </div>
    </div>
  );
};
