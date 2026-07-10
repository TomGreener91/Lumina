
// Add React import to fix UMD global error and missing JSX namespace
import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, Navigate, useLocation, Link } from 'react-router-dom';
import { AutoLinkText } from '../../utils/autoLinker';
import { TableOfContents } from '../Layout/TableOfContents';
import { 
  Calendar, Hash, ChevronRight, Home, Edit3, Loader2, Tag, Clock, ArrowRight, 
  Link as LinkIcon, FileText, Folder, File, ChevronDown, 
  Info, Lightbulb, AlertTriangle, AlertCircle, Sparkles, Box, Terminal, Zap,
  Settings, Type, HelpCircle, Asterisk, Maximize2, X
} from 'lucide-react';
import { DocService, parseMarkdown } from '../../services/DocService';
import { useDocs } from '../../contexts/DocContext';
import { useWorkspace } from '../../contexts/WorkspaceContext';
import { MediaRenderer } from '../Shared/MediaRenderer';
import mermaid from 'mermaid';

// Mermaid configuration
mermaid.initialize({
  startOnLoad: true,
  theme: 'default',
  securityLevel: 'loose',
  fontFamily: 'Inter',
});

import { MarkdownRenderer } from '../Shared/MarkdownRenderer';

export const DocRenderer = () => {
  const { docId } = useParams<{ docId: string }>();
  const location = useLocation();
  const { stagedChanges } = useWorkspace();
  const [currentDoc, setCurrentDoc] = useState<any>(null);
  const [breadcrumbs, setBreadcrumbs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!docId) return;
    setIsLoading(true);
    
    Promise.all([DocService.getDoc(docId), DocService.getBreadcrumbs(docId)]).then(([doc, crumbs]) => {
        let finalDoc = doc;

        // Check if there are staged changes for this document
        const stagedDoc = stagedChanges.find(c => {
          const normalizedPath = c.path.replace(/\\/g, '/');
          if (c.type === 'UPDATE_FILE' || c.type === 'CREATE_FILE') {
            return normalizedPath.split('/').pop()?.replace(/\.md$/, '') === docId || normalizedPath === docId;
          }
          if (c.type === 'MOVE_ITEM' && c.newPath) {
            const normalizedNewPath = c.newPath.replace(/\\/g, '/');
            return normalizedNewPath.split('/').pop()?.replace(/\.md$/, '').replace(/\/folder$/, '') === docId || normalizedNewPath === docId;
          }
          return false;
        });

        if (stagedDoc && stagedDoc.content) {
            const parsed = parseMarkdown(stagedDoc.content);
            const frontmatterTitle = parsed.frontmatter?.title || stagedDoc.path.split('/').pop()?.replace('.md', '');
            
            finalDoc = {
               ...(finalDoc || {}),
               id: docId,
               title: frontmatterTitle || 'New Document',
               icon: parsed.frontmatter?.icon || finalDoc?.icon,
               color: parsed.frontmatter?.color || finalDoc?.color,
               summary: parsed.frontmatter?.summary || finalDoc?.summary,
               tags: Array.isArray(parsed.frontmatter?.tags) ? parsed.frontmatter.tags : (typeof parsed.frontmatter?.tags === 'string' ? parsed.frontmatter.tags.split(',').map((t: string) => t.trim()) : finalDoc?.tags),
               order: parsed.frontmatter?.order || finalDoc?.order,
               content: parsed.content,
               sections: parsed.sections,
               toc: parsed.toc,
               rawContent: stagedDoc.content
            };
        }

        setCurrentDoc(finalDoc);
        setBreadcrumbs(crumbs);
        setIsLoading(false);
    });
  }, [docId, stagedChanges]);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;
    const handleScroll = () => {
      const winScroll = container.scrollTop;
      const height = container.scrollHeight - container.clientHeight;
      setScrollProgress(height > 0 ? (winScroll / height) * 100 : 0);
    };
    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [isLoading]);

  useEffect(() => {
    if (!isLoading && location.hash) {
      const element = document.getElementById(location.hash.replace('#', ''));
      if (element) setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
    } else if (!isLoading && contentRef.current) { contentRef.current.scrollTo(0, 0); }
  }, [location.hash, docId, isLoading]);

  const readingTime = useMemo(() => {
    if (!currentDoc?.content) return 0;
    return Math.ceil(currentDoc.content.trim().split(/\s+/).length / 200);
  }, [currentDoc]);

  if (isLoading) return <div className="flex h-full w-full items-center justify-center text-slate-400 gap-2"><Loader2 className="w-6 h-6 animate-spin" /><span>Loading documentation...</span></div>;
  if (!currentDoc) return <Navigate to="/" replace />;

  return (
    <div className="h-full flex flex-col overflow-hidden relative">
      <div className="absolute top-0 left-0 h-0.5 bg-brand-500 transition-all duration-75 z-50" style={{ width: `${scrollProgress}%` }} />
      <div className="flex-1 flex min-h-0 w-full">
        <div ref={contentRef} className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-8 lg:px-12 xl:px-16 py-8">
            <article className="mx-auto lg:mx-0 w-full max-w-4xl xl:max-w-5xl 2xl:max-w-6xl">
              <nav className="flex items-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 gap-2 overflow-x-auto no-scrollbar whitespace-nowrap"><Link to="/" className="hover:text-brand-600 flex-shrink-0"><Home className="w-4 h-4" /></Link>{breadcrumbs.map((item, index) => (<React.Fragment key={item.path}><ChevronRight className="w-3 h-3 text-slate-300 flex-shrink-0" /><Link to={`/docs/${item.path}`} className={`${index === breadcrumbs.length - 1 ? 'font-semibold text-slate-900 dark:text-slate-100' : 'hover:text-brand-600'} flex-shrink-0`}>{item.title}</Link></React.Fragment>))}</nav>
              <header className="mb-10 pb-8 border-b border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-4 mb-5">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400 border border-brand-200 dark:border-brand-500/30">
                    {currentDoc.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="w-3.5 h-3.5" />{readingTime} min read
                  </div>
                </div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-5 leading-tight">
                  {currentDoc.title}
                </h1>
                <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 font-light max-w-4xl">
                  {currentDoc.summary}
                </p>
                {currentDoc.tags && currentDoc.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-6">
                    {currentDoc.tags.map((tag: string) => (
                      <Link 
                        key={tag} 
                        to={`/tags/${tag}`}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 text-xs font-medium hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-500/10 dark:hover:text-brand-400 transition-all border border-slate-200/50 dark:border-slate-700/50 hover:border-brand-200 dark:hover:border-brand-500/30"
                      >
                        <Tag className="w-3 h-3 opacity-70" />
                        {tag}
                      </Link>
                    ))}
                  </div>
                )}
              </header>
              <div className="space-y-16">{currentDoc.sections.map((section: any) => (<section key={section.id} id={section.id} className="scroll-mt-8"><h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8 border-b dark:border-slate-800 pb-4">{section.title}</h2><div className="text-slate-600 dark:text-slate-300"><MarkdownRenderer content={section.content} currentDocId={currentDoc.id} /></div></section>))}</div>
              <div className="mt-24 pt-12 border-t border-slate-200 dark:border-slate-800 pb-32"><div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">{currentDoc.backlinks?.length > 0 && (<section><h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2"><LinkIcon className="w-3 h-3" /> Linked here</h3><div className="grid gap-2">{currentDoc.backlinks.map((bl: any) => (<Link key={bl.id} to={`/docs/${bl.id}`} className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 hover:border-brand-200 transition-all"><span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-brand-600 transition-colors truncate">{bl.title}</span><ArrowRight className="w-4 h-4 text-slate-300 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" /></Link>))}</div></section>)}{currentDoc.related?.length > 0 && (<section><h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2"><FileText className="w-3 h-3" /> Related</h3><div className="grid gap-2">{currentDoc.related.map((rel: any) => (<Link key={rel.id} to={`/docs/${rel.id}`} className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 hover:border-brand-200 transition-all"><div className="flex flex-col min-w-0"><span className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-brand-600 transition-colors truncate">{rel.title}</span><span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">{rel.category}</span></div><ArrowRight className="w-4 h-4 text-slate-300 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" /></Link>))}</div></section>)}</div></div>
            </article>
        </div>
        <div className="hidden xl:block flex-none h-full border-l border-slate-200 dark:border-slate-800 w-72"><TableOfContents doc={currentDoc} scrollContainer={contentRef} /></div>
      </div>
    </div>
  );
};