
// Add React import to fix UMD global error and missing JSX namespace
import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, Navigate, useLocation, Link } from 'react-router-dom';
import { AutoLinkText } from '../../utils/autoLinker';
import { TableOfContents } from '../Layout/TableOfContents';
import { 
  Calendar, Hash, ChevronRight, Home, Edit3, Loader2, Tag, Clock, ArrowRight, 
  Link as LinkIcon, FileText, Folder, File, ChevronDown, 
  Info, Lightbulb, AlertTriangle, AlertCircle, Sparkles 
} from 'lucide-react';
import { DocService } from '../../services/DocService';
import { useDocs } from '../../contexts/DocContext';
import { MediaRenderer } from '../Shared/MediaRenderer';

const Callout = ({ type, children }: { type: string, children: React.ReactNode }) => {
  const configs: Record<string, { icon: any, color: string, title: string }> = {
    'NOTE': { icon: Info, color: 'blue', title: 'Note' },
    'TIP': { icon: Lightbulb, color: 'emerald', title: 'Tip' },
    'IMPORTANT': { icon: Sparkles, color: 'purple', title: 'Important' },
    'WARNING': { icon: AlertTriangle, color: 'amber', title: 'Warning' },
    'CAUTION': { icon: AlertCircle, color: 'rose', title: 'Caution' },
  };

  const config = configs[type] || configs['NOTE'];
  const Icon = config.icon;
  
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50/50 border-blue-200 text-blue-900 dark:bg-blue-900/10 dark:border-blue-500/30 dark:text-blue-200',
    emerald: 'bg-emerald-50/50 border-emerald-200 text-emerald-900 dark:bg-emerald-900/10 dark:border-emerald-500/30 dark:text-emerald-200',
    purple: 'bg-purple-50/50 border-purple-200 text-purple-900 dark:bg-purple-900/10 dark:border-purple-500/30 dark:text-purple-200',
    amber: 'bg-amber-50/50 border-amber-200 text-amber-900 dark:bg-amber-900/10 dark:border-amber-500/30 dark:text-amber-200',
    rose: 'bg-rose-50/50 border-rose-200 text-rose-900 dark:bg-rose-900/10 dark:border-rose-500/30 dark:text-rose-200',
  };

  const iconColorMap: Record<string, string> = {
    blue: 'text-blue-500',
    emerald: 'text-emerald-500',
    purple: 'text-purple-500',
    amber: 'text-amber-500',
    rose: 'text-rose-500',
  };

  return (
    <div className={`my-6 border-l-4 rounded-r-xl p-5 ${colorMap[config.color]}`}>
      <div className="flex items-center gap-2 mb-2 font-bold uppercase tracking-wider text-xs">
        <Icon className={`w-4 h-4 ${iconColorMap[config.color]}`} />
        {config.title}
      </div>
      <div className="text-sm sm:text-base opacity-90 leading-relaxed">{children}</div>
    </div>
  );
};

const TabContainer = ({ content, parseContent }: { content: string, parseContent: (c: string) => React.ReactNode }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  const tabs = useMemo(() => {
    const lines = content.split('\n');
    const result: { title: string, content: string }[] = [];
    let currentTab: { title: string, content: string } | null = null;

    lines.forEach(line => {
      const match = line.match(/^\[(.*?)\]$/);
      if (match) {
        if (currentTab) result.push(currentTab);
        currentTab = { title: match[1], content: '' };
      } else if (currentTab) {
        currentTab.content += line + '\n';
      }
    });
    if (currentTab) result.push(currentTab);
    return result;
  }, [content]);

  if (tabs.length === 0) return null;

  return (
    <div className="my-8 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
      <div className="flex bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 overflow-x-auto no-scrollbar">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            className={`px-6 py-3 text-sm font-semibold transition-all border-b-2 whitespace-nowrap ${
              activeTab === idx 
                ? 'border-brand-500 text-brand-600 bg-white dark:bg-slate-900' 
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100/50'
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div className="p-6 bg-white dark:bg-slate-900 animate-in fade-in duration-300">
        {parseContent(tabs[activeTab].content)}
      </div>
    </div>
  );
};

const FolderStructure = ({ content }: { content: string }) => {
  const lines = content.split('\n').filter(l => l.trim().length > 0);
  
  return (
    <div className="my-6 p-6 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 font-mono text-sm">
      <div className="space-y-1">
        {lines.map((line, idx) => {
          const indentMatch = line.match(/^(\s*)/);
          const indent = indentMatch ? indentMatch[1].length : 0;
          const depth = Math.floor(indent / 2);
          const name = line.trim();
          const isFile = name.includes('.') || !name.endsWith('/');
          const cleanName = name.replace(/\/$/, '');

          return (
            <div 
              key={idx} 
              style={{ paddingLeft: `${depth * 1.25}rem` }}
              className="flex items-center gap-2 text-slate-600 dark:text-slate-400 group cursor-default"
            >
              <div className="flex items-center gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
                {isFile ? (
                  <File className="w-3.5 h-3.5 text-slate-400" />
                ) : (
                  <Folder className="w-3.5 h-3.5 text-brand-500 fill-brand-500/10" />
                )}
                <span className={`${isFile ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-white font-bold'}`}>
                  {cleanName}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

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

  const parseInlineStyles = (text: string): any => {
    if (!text) return "";
    let lastIndex = 0;
    const parts: (string | React.ReactNode)[] = [];
    
    const pattern = /(`[^`]+`|\*\*\*[\s\S]+?\*\*\*|\*\*[\s\S]+?\*\*|[\*_][\s\S]+?[\*_])/g;
    let match;

    while ((match = pattern.exec(text)) !== null) {
      const fullMatch = match[0];
      const start = match.index;

      if (start > lastIndex) {
        parts.push(<AutoLinkText key={`text-${lastIndex}`} text={text.substring(lastIndex, start)} currentDocId={currentDoc.id} />);
      }

      if (fullMatch.startsWith('`')) {
        parts.push(<code key={start} className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400 font-mono text-[0.9em]">{fullMatch.slice(1, -1)}</code>);
      } else if (fullMatch.startsWith('***')) {
        parts.push(<strong key={start} className="font-bold italic text-slate-900 dark:text-white">{parseInlineStyles(fullMatch.slice(3, -3))}</strong>);
      } else if (fullMatch.startsWith('**')) {
        parts.push(<strong key={start} className="font-bold text-slate-900 dark:text-white">{parseInlineStyles(fullMatch.slice(2, -2))}</strong>);
      } else if (fullMatch.startsWith('*') || fullMatch.startsWith('_')) {
        parts.push(<em key={start} className="italic text-slate-700 dark:text-slate-200">{parseInlineStyles(fullMatch.slice(1, -1))}</em>);
      }
      
      lastIndex = pattern.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(<AutoLinkText key={`text-${lastIndex}`} text={text.substring(lastIndex)} currentDocId={currentDoc.id} />);
    }

    return parts.length > 0 ? parts : <AutoLinkText text={text} currentDocId={currentDoc.id} />;
  };

  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let listItems: { text: string, depth: number }[] = [];
    let isOrderedList = false;
    let isCodeBlock = false;
    let isFolderBlock = false;
    let isTabsBlock = false;
    let innerCodeBlockOpen = false; // Track nested code blocks
    let codeContent: string[] = [];
    let blockquoteContent: string[] = [];
    let tableRows: string[] = [];

    const flushList = (key: number) => {
      if (listItems.length === 0) return;
      const ListTag = isOrderedList ? 'ol' : 'ul';
      elements.push(
        <ListTag key={`list-${key}`} className="mb-6 space-y-2 list-none pl-0">
          {listItems.map((item, idx) => {
            const paddingLeft = `${(item.depth * 1.5) + 1.5}rem`;
            return (
              <li key={idx} style={{ paddingLeft }} className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed relative">
                <span className="absolute left-0 w-[1.5rem] text-center opacity-40 font-mono text-sm select-none">
                    {isOrderedList ? `${idx + 1}.` : '•'}
                </span>
                <span className="pl-1">{parseInlineStyles(item.text)}</span>
              </li>
            );
          })}
        </ListTag>
      );
      listItems = [];
    };

    const flushCode = (key: number) => {
      if (!isCodeBlock && !isFolderBlock && !isTabsBlock) return;
      
      if (isFolderBlock) {
        elements.push(<FolderStructure key={`folder-${key}`} content={codeContent.join('\n')} />);
      } else if (isTabsBlock) {
        elements.push(<TabContainer key={`tabs-${key}`} content={codeContent.join('\n')} parseContent={renderContent} />);
      } else {
        elements.push(
          <div key={`code-${key}`} className="relative my-6 group">
            <pre className="p-6 rounded-xl bg-slate-900 dark:bg-black overflow-x-auto border border-slate-800 shadow-lg custom-scrollbar">
              <code className="text-sm font-mono text-slate-300 leading-relaxed block">
                {codeContent.join('\n')}
              </code>
            </pre>
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-800 px-2 py-1 rounded">Code Block</span>
            </div>
          </div>
        );
      }
      codeContent = [];
      isCodeBlock = false;
      isFolderBlock = false;
      isTabsBlock = false;
      innerCodeBlockOpen = false;
    };

    const flushBlockquote = (key: number) => {
      if (blockquoteContent.length === 0) return;
      
      const firstLine = blockquoteContent[0].trim();
      const calloutMatch = firstLine.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]$/i);
      
      if (calloutMatch) {
        const type = calloutMatch[1].toUpperCase();
        elements.push(
          <Callout key={`callout-${key}`} type={type}>
            {renderContent(blockquoteContent.slice(1).join('\n'))}
          </Callout>
        );
      } else {
        elements.push(
          <blockquote key={`quote-${key}`} className="border-l-4 border-brand-500 pl-6 py-2 my-6 italic text-slate-500 dark:text-slate-400 text-xl font-light">
            {blockquoteContent.map((line, idx) => <p key={idx} className="mb-2">{parseInlineStyles(line)}</p>)}
          </blockquote>
        );
      }
      blockquoteContent = [];
    };

    const flushTable = (key: number) => {
      if (tableRows.length < 2) return;
      const rows = tableRows.map(r => r.split('|').filter(c => c.trim() !== '').map(c => c.trim()));
      if (rows.length < 1) return;
      const headers = rows[0];
      const data = rows.slice(2); 

      elements.push(
        <div key={`table-${key}`} className="overflow-x-auto my-8 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-900/50">
              <tr>
                {headers.map((h, i) => (
                  <th key={i} className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {data.map((row, ri) => (
                <tr key={ri} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                      {parseInlineStyles(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableRows = [];
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      
      // Handle fenced blocks
      if (trimmed.startsWith('```')) {
        // If we are currently in a tabs block, check if this is an inner block or the closing tab tag
        if (isTabsBlock) {
          const isClosingTag = trimmed === '```';
          if (isClosingTag) {
            if (innerCodeBlockOpen) {
              // Closing an inner code block
              innerCodeBlockOpen = false;
              codeContent.push(line);
            } else {
              // Closing the main tabs block
              flushCode(idx);
            }
          } else {
            // Starting an inner code block
            innerCodeBlockOpen = true;
            codeContent.push(line);
          }
          return;
        }

        // Standard block logic
        if (isCodeBlock || isFolderBlock) {
          flushCode(idx);
        } else {
          if (trimmed === '```folder') isFolderBlock = true;
          else if (trimmed === '```tabs') isTabsBlock = true;
          else isCodeBlock = true;
        }
        return;
      }

      // If we are gathering content for a block
      if (isCodeBlock || isFolderBlock || isTabsBlock) {
        codeContent.push(line);
        return;
      }

      const h3Match = line.match(/^###\s+(.+)$/);
      if (h3Match) {
        flushList(idx); flushBlockquote(idx); flushTable(idx);
        elements.push(<h3 key={idx} id={h3Match[1].toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-6 scroll-mt-24 flex items-center gap-2 group"><span className="text-brand-500 opacity-0 group-hover:opacity-100 transition-opacity">#</span>{h3Match[1].trim()}</h3>);
        return;
      }
      const h4Match = line.match(/^####\s+(.+)$/);
      if (h4Match) {
        flushList(idx); flushBlockquote(idx); flushTable(idx);
        elements.push(<h4 key={idx} className="text-lg font-bold text-slate-700 dark:text-slate-200 mt-8 mb-4">{h4Match[1].trim()}</h4>);
        return;
      }

      const mediaMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
      if (mediaMatch) {
        flushList(idx); flushBlockquote(idx); flushTable(idx);
        elements.push(<MediaRenderer key={idx} alt={mediaMatch[1]} src={mediaMatch[2]} />);
        return;
      }

      if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
        flushList(idx); flushBlockquote(idx);
        tableRows.push(line);
        return;
      } else { flushTable(idx); }

      const listMatch = line.match(/^(\s*)([\-\*]|\d+\.)\s+(.+)$/);
      if (listMatch) {
        flushBlockquote(idx);
        const indentStr = listMatch[1];
        const marker = listMatch[2];
        const content = listMatch[3];
        const type = /[\-\*]/.test(marker) ? 'ul' : 'ol';
        const depth = Math.floor(indentStr.length / 2);

        if (isOrderedList !== (type === 'ol') && listItems.length > 0) {
            flushList(idx);
        }
        isOrderedList = type === 'ol';
        listItems.push({ text: content, depth });
        return;
      }

      const bqMatch = line.match(/^>\s+(.+)$/);
      if (bqMatch) {
        flushList(idx);
        blockquoteContent.push(bqMatch[1].trim());
        return;
      }

      if (line.trim()) {
        flushList(idx); flushBlockquote(idx);
        elements.push(<p key={idx} className="mb-6 leading-relaxed text-slate-600 dark:text-slate-300 text-lg">{parseInlineStyles(line)}</p>);
      } else {
        flushList(idx); flushBlockquote(idx);
      }
    });

    flushList(9999);
    flushBlockquote(9999);
    flushTable(9999);
    flushCode(9999);

    return elements;
  };

  return (
    <div className="h-full flex flex-col overflow-hidden relative">
      <div className="absolute top-0 left-0 h-0.5 bg-brand-500 transition-all duration-75 z-50" style={{ width: `${scrollProgress}%` }} />

      <div className="flex-1 flex min-h-0 w-full">
        <div ref={contentRef} className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-8 lg:px-12 xl:px-16 py-8">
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

              <div className="space-y-16">
                {currentDoc.sections.map((section: any) => (
                  <section key={section.id} id={section.id} className="scroll-mt-8">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8 border-b dark:border-slate-800 pb-4 flex items-center justify-between">
                      {section.title}
                      <a href={`#${section.id}`} className="text-slate-300 hover:text-brand-500 transition-colors opacity-0 hover:opacity-100"><Hash className="w-5 h-5" /></a>
                    </h2>
                    <div className="text-slate-600 dark:text-slate-300">{renderContent(section.content)}</div>
                  </section>
                ))}
              </div>

              <div className="mt-24 pt-12 border-t border-slate-200 dark:border-slate-800 pb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                  {currentDoc.backlinks?.length > 0 && (
                    <section>
                      <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <LinkIcon className="w-3 h-3" /> Linked here
                      </h3>
                      <div className="grid gap-2">
                        {currentDoc.backlinks.map((bl: any) => (
                          <Link key={bl.id} to={`/docs/${bl.id}`} className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 hover:border-brand-200 transition-all">
                            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">{bl.title}</span>
                            <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-700 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}

                  {currentDoc.related?.length > 0 && (
                    <section>
                      <h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <FileText className="w-3 h-3" /> Related
                      </h3>
                      <div className="grid gap-2">
                        {currentDoc.related.map((rel: any) => (
                          <Link key={rel.id} to={`/docs/${rel.id}`} className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 hover:border-brand-200 transition-all">
                            <div className="flex flex-col min-w-0">
                                <span className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors truncate">{rel.title}</span>
                                <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">{rel.category}</span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-700 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </article>
        </div>

        <div className="hidden xl:block flex-none h-full border-l border-slate-200 dark:border-slate-800 w-72">
          <TableOfContents doc={currentDoc} scrollContainer={contentRef} />
        </div>
      </div>
    </div>
  );
};
