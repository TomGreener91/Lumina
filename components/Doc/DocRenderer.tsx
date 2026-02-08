
import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, Navigate, useLocation, Link } from 'react-router-dom';
import { AutoLinkText } from '../../utils/autoLinker';
import { TableOfContents } from '../Layout/TableOfContents';
import { Calendar, Hash, ChevronRight, Home, Edit3, Loader2, Tag, Clock, ArrowRight, Link as LinkIcon } from 'lucide-react';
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
            className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-12 py-8"
        >
            <article className="mx-auto max-w-4xl xl:mx-0 xl:max-w-3xl 2xl:max-w-4xl">
              <nav className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-6 gap-2">
                <Link to="/" className="hover:text-brand-600"><Home className="w-4 h-4" /></Link>
                {breadcrumbs.map((item, index) => (
                  <React.Fragment key={item.path}>
                    <ChevronRight className="w-3 h-3 text-slate-300 dark:text-slate-700" />
                    <Link to={`/docs/${item.path}`} className={`${index === breadcrumbs.length - 1 ? 'font-semibold text-slate-900 dark:text-slate-100' : 'hover:text-brand-600'}`}>{item.title}</Link>
                  </React.Fragment>
                ))}
              </nav>

              <header className="mb-10 pb-8 border-b border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-4 mb-5">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400 border border-brand-200 dark:border-brand-500/30">{currentDoc.category}</span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500"><Clock className="w-3.5 h-3.5" />{readingTime} min read</div>
                </div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5 leading-tight">{currentDoc.title}</h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 font-light max-w-4xl">{currentDoc.summary}</p>
              </header>

              <div className="space-y-12">
                {currentDoc.sections.map((section: any) => (
                  <section key={section.id} id={section.id} className="scroll-mt-8">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 border-b dark:border-slate-800 pb-2">{section.title}</h2>
                    <div className="text-slate-600 dark:text-slate-300">{renderContent(section.content)}</div>
                  </section>
                ))}
              </div>

              {/* Backlinks & Related */}
              <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-12 pb-24">
                {currentDoc.backlinks?.length > 0 && (
                  <section>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2"><LinkIcon className="w-4 h-4" /> Linked here</h3>
                    <ul className="space-y-3">
                      {currentDoc.backlinks.map((bl: any) => (
                        <li key={bl.id}>
                          <Link to={`/docs/${bl.id}`} className="block p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-all font-medium text-slate-700 dark:text-slate-200">{bl.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {currentDoc.related?.length > 0 && (
                  <section>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2"><ArrowRight className="w-4 h-4" /> Related Articles</h3>
                    <ul className="space-y-3">
                      {currentDoc.related.map((rel: any) => (
                        <li key={rel.id}>
                          <Link to={`/docs/${rel.id}`} className="block p-3 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-all">
                            <span className="block font-bold text-slate-800 dark:text-slate-100">{rel.title}</span>
                            <span className="text-xs text-slate-500">{rel.category}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </article>
        </div>

        {/* Right Sidebar - TOC */}
        <div className="flex-none h-full border-l border-slate-200 dark:border-slate-800 w-72">
          <TableOfContents doc={currentDoc} scrollContainer={contentRef} />
        </div>
      </div>
    </div>
  );
};
