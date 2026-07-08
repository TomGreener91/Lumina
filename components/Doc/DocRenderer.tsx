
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
import { DocService } from '../../services/DocService';
import { useDocs } from '../../contexts/DocContext';
import { MediaRenderer } from '../Shared/MediaRenderer';
import mermaid from 'mermaid';

// Mermaid configuration
mermaid.initialize({
  startOnLoad: true,
  theme: 'default',
  securityLevel: 'loose',
  fontFamily: 'Inter',
});

// Fixed: Update to React.FC to allow 'key' prop when used in lists
const InlineCallout: React.FC<{ type: string, message: string, children: React.ReactNode }> = ({ type, message, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const configs: Record<string, { icon: any, color: string, title: string }> = {
    'NOTE': { icon: Info, color: 'blue', title: 'Note' },
    'TIP': { icon: Lightbulb, color: 'emerald', title: 'Tip' },
    'IMPORTANT': { icon: Sparkles, color: 'purple', title: 'Important' },
    'WARNING': { icon: AlertTriangle, color: 'amber', title: 'Warning' },
    'CAUTION': { icon: AlertCircle, color: 'rose', title: 'Caution' },
  };

  const config = configs[type] || configs['NOTE'];
  const Icon = config.icon;

  const colorClasses: Record<string, string> = {
    blue: 'border-blue-400/50 text-blue-700 dark:text-blue-300 decoration-blue-400/50 bg-blue-50/30 dark:bg-blue-900/10',
    emerald: 'border-emerald-400/50 text-emerald-700 dark:text-emerald-300 decoration-emerald-400/50 bg-emerald-50/30 dark:bg-emerald-900/10',
    purple: 'border-purple-400/50 text-purple-700 dark:text-purple-300 decoration-purple-400/50 bg-purple-50/30 dark:bg-purple-900/10',
    amber: 'border-amber-400/50 text-amber-700 dark:text-amber-300 decoration-amber-400/50 bg-amber-50/30 dark:bg-amber-900/10',
    rose: 'border-rose-400/50 text-rose-700 dark:text-rose-300 decoration-rose-400/50 bg-rose-50/30 dark:bg-rose-900/10',
  };

  const popoverClasses: Record<string, string> = {
    blue: 'bg-blue-50/95 dark:bg-slate-900/95 border-blue-200 dark:border-blue-500/30 text-blue-900 dark:text-blue-100',
    emerald: 'bg-emerald-50/95 dark:bg-slate-900/95 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-100',
    purple: 'bg-purple-50/95 dark:bg-slate-900/95 border-purple-200 dark:border-purple-500/30 text-purple-900 dark:text-purple-100',
    amber: 'bg-amber-50/95 dark:bg-slate-900/95 border-amber-200 dark:border-amber-500/30 text-amber-900 dark:text-amber-100',
    rose: 'bg-rose-50/95 dark:bg-slate-900/95 border-rose-200 dark:border-rose-500/30 text-rose-900 dark:text-rose-100',
  };

  const show = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    setIsVisible(true);
  };

  const hide = () => {
    timeoutRef.current = window.setTimeout(() => setIsVisible(false), 200);
  };

  return (
    <span className="relative inline-block group">
      <span 
        onMouseEnter={show}
        onMouseLeave={hide}
        className={`cursor-help border-b border-dotted font-medium px-0.5 rounded transition-all ${colorClasses[config.color]}`}
      >
        {children}
      </span>
      {isVisible && (
        <div 
          onMouseEnter={show}
          onMouseLeave={hide}
          className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-4 rounded-xl border shadow-xl backdrop-blur-md z-50 animate-in fade-in zoom-in-95 duration-200 origin-bottom ${popoverClasses[config.color]}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Icon className="w-3.5 h-3.5" />
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">{config.title}</span>
          </div>
          <p className="text-sm leading-relaxed font-normal">
            {message}
          </p>
          <div className={`absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 rotate-45 border-r border-b backdrop-blur-md ${popoverClasses[config.color]}`} />
        </div>
      )}
    </span>
  );
};

// Fixed: Update to React.FC to allow 'key' prop when used in lists
const MermaidDiagram: React.FC<{ content: string }> = ({ content }) => {
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const render = async () => {
      try {
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg: renderedSvg } = await mermaid.render(id, content);
        setSvg(renderedSvg);
        setError(null);
      } catch (err) {
        setError('Failed to render diagram.');
      }
    };
    render();
  }, [content]);

  useEffect(() => {
    if (isExpanded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isExpanded]);

  if (error) return <div className="my-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-900/10 border border-rose-200 text-rose-600 text-sm flex items-center gap-3"><AlertCircle className="w-5 h-5" />{error}</div>;

  return (
    <>
      <div 
        onClick={() => setIsExpanded(true)}
        className="my-8 relative group cursor-zoom-in bg-white dark:bg-slate-900/20 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-x-auto custom-scrollbar transition-all hover:border-brand-500/50 hover:shadow-lg hover:shadow-brand-500/5"
      >
        <div className="absolute top-4 right-4 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-400 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
          <Maximize2 className="w-4 h-4" />
        </div>
        <div className="mermaid flex justify-center" dangerouslySetInnerHTML={{ __html: svg }} />
      </div>

      {isExpanded && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-12 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300"
          onClick={() => setIsExpanded(false)}
        >
          <button 
            onClick={() => setIsExpanded(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-800/50 text-white hover:bg-slate-700 transition-colors z-[110]"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div 
            className="w-full h-full flex items-center justify-center overflow-auto custom-scrollbar p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div 
              className="bg-white rounded-3xl p-8 sm:p-16 shadow-2xl animate-in zoom-in-95 duration-300 max-w-none inline-block"
              dangerouslySetInnerHTML={{ __html: svg.replace(/max-width:\s*[^;]+;?/g, '') }} 
            />
          </div>
        </div>
      )}
    </>
  );
};

// Fixed: Update to React.FC to allow 'key' prop when used in lists
const PropsTable: React.FC<{ content: string }> = ({ content }) => {
  const props = useMemo(() => {
    try { return JSON.parse(content); } catch (e) { return []; }
  }, [content]);

  if (!Array.isArray(props) || props.length === 0) return null;

  return (
    <div className="my-8 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Property</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Type</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Default</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {props.map((prop: any, idx) => (
              <tr key={idx} className="group hover:bg-slate-50/30 dark:hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-brand-600 dark:text-brand-400">{prop.name}</span>
                    {prop.required && <span className="text-rose-500" title="Required"><Asterisk className="w-3 h-3" /></span>}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded text-[11px] font-bold font-mono border
                    ${prop.type === 'string' ? 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20' : 
                      prop.type === 'number' ? 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-900/20' :
                      prop.type === 'boolean' ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20' :
                      prop.type === 'object' ? 'bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-900/20' :
                      prop.type === 'array' ? 'bg-cyan-50 text-cyan-600 border-cyan-100 dark:bg-cyan-900/20' :
                      prop.type === 'function' ? 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-900/20' :
                      'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800'
                    }`}
                  >
                    {prop.type}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <code className="text-xs font-mono text-slate-400 bg-slate-50 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                    {prop.default !== undefined ? String(prop.default) : '-'}
                  </code>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">{prop.description}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// Fixed: Update to React.FC to allow 'key' prop when used in lists
const Callout: React.FC<{ type: string, children: React.ReactNode }> = ({ type, children }) => {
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
    blue: 'bg-blue-50/50 border-blue-400/30 text-slate-900 dark:bg-blue-900/20 dark:border-blue-500/40 dark:text-slate-200',
    emerald: 'bg-emerald-50/50 border-emerald-400/30 text-slate-900 dark:bg-emerald-900/20 dark:border-emerald-500/40 dark:text-slate-200',
    purple: 'bg-purple-50/50 border-purple-400/30 text-slate-900 dark:bg-purple-900/20 dark:border-purple-500/40 dark:text-slate-200',
    amber: 'bg-amber-50/50 border-amber-400/30 text-slate-900 dark:bg-amber-900/20 dark:border-amber-500/40 dark:text-slate-200',
    rose: 'bg-rose-50/50 border-rose-400/30 text-slate-900 dark:bg-rose-900/20 dark:border-rose-500/40 dark:text-slate-200',
  };

  const titleColorMap: Record<string, string> = {
    blue: 'text-blue-600 dark:text-blue-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    purple: 'text-purple-600 dark:text-purple-400',
    amber: 'text-amber-600 dark:text-amber-400',
    rose: 'text-rose-600 dark:text-rose-400',
  };

  return (
    <div className={`my-8 border-l-4 rounded-r-xl p-6 shadow-sm transition-all duration-300 ${colorMap[config.color]}`}>
      <div className={`flex items-center gap-2 mb-3 font-bold uppercase tracking-[0.15em] text-xs ${titleColorMap[config.color]}`}>
        <Icon className="w-4 h-4" />
        {config.title}
      </div>
      <div className="text-sm sm:text-base leading-relaxed opacity-90 callout-content">
        {children}
      </div>
    </div>
  );
};

// Fixed: Update to React.FC to allow 'key' prop when used in lists
const TabContainer: React.FC<{ content: string, parseContent: (c: string) => React.ReactNode }> = ({ content, parseContent }) => {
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
      } else if (currentTab) { currentTab.content += line + '\n'; }
    });
    if (currentTab) result.push(currentTab);
    return result;
  }, [content]);

  if (tabs.length === 0) return null;

  return (
    <div className="my-8 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
      <div className="flex bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 overflow-x-auto no-scrollbar">
        {tabs.map((tab, idx) => (
          <button key={idx} onClick={() => setActiveTab(idx)} className={`px-6 py-3 text-sm font-semibold transition-all border-b-2 whitespace-nowrap ${activeTab === idx ? 'border-brand-500 text-brand-600 bg-white dark:bg-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'}`}>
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

// Fixed: Update to React.FC to allow 'key' prop when used in lists
const FolderStructure: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n').filter(l => l.trim().length > 0);
  return (
    <div className="my-6 p-6 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 font-mono text-sm">
      <div className="space-y-1">
        {lines.map((line, idx) => {
          const indentMatch = line.match(/^(\s*)/);
          const depth = Math.floor((indentMatch ? indentMatch[1].length : 0) / 2);
          const name = line.trim();
          const isFile = name.includes('.') || !name.endsWith('/');
          return (
            <div key={idx} style={{ paddingLeft: `${depth * 1.25}rem` }} className="flex items-center gap-2 text-slate-600 group cursor-default">
              <div className="flex items-center gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
                {isFile ? <File className="w-3.5 h-3.5 text-slate-400" /> : <Folder className="w-3.5 h-3.5 text-brand-500 fill-brand-500/10" />}
                <span className={`${isFile ? 'text-slate-700 dark:text-slate-300' : 'text-slate-900 dark:text-white font-bold'}`}>{name.replace(/\/$/, '')}</span>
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
    Promise.all([DocService.getDoc(docId), DocService.getBreadcrumbs(docId)]).then(([doc, crumbs]) => {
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

  const parseInlineStyles = (text: string): any => {
    if (!text) return "";
    let lastIndex = 0;
    const parts: (string | React.ReactNode)[] = [];
    
    // Updated pattern to include Standard Links: [text](url) and Strikethrough: ~~text~~
    const pattern = /\[([^\]]+)\]\{!(NOTE|TIP|IMPORTANT|WARNING|CAUTION):\s*([^}]+)\}|\[([^\]]+)\]\(([^)]+)\)|(~~[\s\S]+?~~|`[^`]+`|\*\*\*[\s\S]+?\*\*\*|\*\*[\s\S]+?\*\*|[\*_][\s\S]+?[\*_])/g;
    let match;

    while ((match = pattern.exec(text)) !== null) {
      const fullMatch = match[0];
      const start = match.index;

      if (start > lastIndex) {
        parts.push(<AutoLinkText key={`text-${lastIndex}`} text={text.substring(lastIndex, start)} currentDocId={currentDoc.id} />);
      }

      if (fullMatch.startsWith('[') && fullMatch.includes('{!')) {
        // Inline Callout Match
        const visibleText = match[1];
        const type = match[2];
        const message = match[3];
        parts.push(<InlineCallout key={start} type={type} message={message}>{visibleText}</InlineCallout>);
      } else if (fullMatch.startsWith('[') && fullMatch.includes('](')) {
        // Standard Link Match
        const linkText = match[4];
        const linkUrl = match[5];
        const isExternal = linkUrl.startsWith('http');
        
        parts.push(
          <a 
            key={start} 
            href={linkUrl} 
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="text-brand-600 dark:text-brand-400 hover:underline decoration-brand-400/30 underline-offset-4"
          >
            {linkText}
          </a>
        );
      } else if (match[6]) {
        const innerMatch = match[6];
        if (innerMatch.startsWith('~~')) {
          parts.push(<del key={start} className="opacity-60 decoration-slate-400/50">{parseInlineStyles(innerMatch.slice(2, -2))}</del>);
        } else if (innerMatch.startsWith('`')) {
          parts.push(<code key={start} className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-brand-600 dark:text-brand-400 font-mono text-[0.9em]">{innerMatch.slice(1, -1)}</code>);
        } else if (innerMatch.startsWith('***')) {
          parts.push(<strong key={start} className="font-bold italic text-slate-900 dark:text-white">{parseInlineStyles(innerMatch.slice(3, -3))}</strong>);
        } else if (innerMatch.startsWith('**')) {
          parts.push(<strong key={start} className="font-bold text-slate-900 dark:text-white">{parseInlineStyles(innerMatch.slice(2, -2))}</strong>);
        } else if (innerMatch.startsWith('*') || innerMatch.startsWith('_')) {
          parts.push(<em key={start} className="italic text-slate-700 dark:text-slate-200">{parseInlineStyles(innerMatch.slice(1, -1))}</em>);
        }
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
    let isCodeBlock = false, isFolderBlock = false, isTabsBlock = false, isMermaidBlock = false, isPropsBlock = false;
    let innerCodeBlockOpen = false;
    let codeContent: string[] = [], blockquoteContent: string[] = [], tableRows: string[] = [];

    const flushList = (key: number) => {
      if (listItems.length === 0) return;
      const ListTag = isOrderedList ? 'ol' : 'ul';
      elements.push(
        <ListTag key={`list-${key}`} className="mb-6 space-y-2 list-none pl-0">
          {listItems.map((item, idx) => (
            <li key={idx} style={{ paddingLeft: `${(item.depth * 1.5) + 1.5}rem` }} className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed relative">
              <span className="absolute left-0 w-[1.5rem] text-center opacity-40 font-mono text-sm select-none">{isOrderedList ? `${idx + 1}.` : '•'}</span>
              <span className="pl-1">{parseInlineStyles(item.text)}</span>
            </li>
          ))}
        </ListTag>
      );
      listItems = [];
    };

    const flushCode = (key: number) => {
      if (!isCodeBlock && !isFolderBlock && !isTabsBlock && !isMermaidBlock && !isPropsBlock) return;
      if (isFolderBlock) elements.push(<FolderStructure key={`folder-${key}`} content={codeContent.join('\n')} />);
      else if (isTabsBlock) elements.push(<TabContainer key={`tabs-${key}`} content={codeContent.join('\n')} parseContent={renderContent} />);
      else if (isMermaidBlock) elements.push(<MermaidDiagram key={`mermaid-${key}`} content={codeContent.join('\n')} />);
      else if (isPropsBlock) elements.push(<PropsTable key={`props-${key}`} content={codeContent.join('\n')} />);
      else elements.push(<div key={`code-${key}`} className="relative my-6 group"><pre className="p-6 rounded-xl bg-slate-900 overflow-x-auto border border-slate-800 shadow-lg custom-scrollbar"><code className="text-sm font-mono text-slate-300 leading-relaxed block">{codeContent.join('\n')}</code></pre></div>);
      codeContent = []; isCodeBlock = isFolderBlock = isTabsBlock = isMermaidBlock = isPropsBlock = innerCodeBlockOpen = false;
    };

    const flushBlockquote = (key: number) => {
      if (blockquoteContent.length === 0) return;
      const firstLine = blockquoteContent[0].trim();
      const calloutMatch = firstLine.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]$/i);
      if (calloutMatch) {
        elements.push(<Callout key={`callout-${key}`} type={calloutMatch[1].toUpperCase()}>{renderContent(blockquoteContent.slice(1).join('\n'))}</Callout>);
      } else {
        elements.push(<blockquote key={`quote-${key}`} className="border-l-4 border-brand-500 pl-6 py-2 my-6 italic text-slate-500 text-xl font-light">{blockquoteContent.map((line, idx) => <p key={idx} className="mb-2 last:mb-0">{parseInlineStyles(line)}</p>)}</blockquote>);
      }
      blockquoteContent = [];
    };

    const flushTable = (key: number) => {
      if (tableRows.length < 2) return;
      const rows = tableRows.map(r => r.split('|').filter(c => c.trim() !== '').map(c => c.trim())).filter(r => r.length > 0);
      const headers = rows[0], data = rows.slice(2); 
      elements.push(<div key={`table-${key}`} className="overflow-x-auto my-8 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm"><table className="w-full text-left border-collapse"><thead className="bg-slate-50 dark:bg-slate-900/50"><tr>{headers.map((h, i) => <th key={i} className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-100 dark:divide-slate-800">{data.map((row, ri) => <tr key={ri} className="hover:bg-slate-50 dark:hover:bg-slate-900/30 transition-colors">{row.map((cell, ci) => <td key={ci} className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{parseInlineStyles(cell)}</td>)}</tr>)}</tbody></table></div>);
      tableRows = [];
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('```')) {
        if (isTabsBlock) {
          if (trimmed === '```') {
            if (innerCodeBlockOpen) { innerCodeBlockOpen = false; codeContent.push(line); }
            else { flushCode(idx); }
          } else { innerCodeBlockOpen = true; codeContent.push(line); }
        } else {
          if (isCodeBlock || isFolderBlock || isMermaidBlock || isPropsBlock) flushCode(idx);
          else {
            if (trimmed === '```folder') isFolderBlock = true;
            else if (trimmed === '```tabs') isTabsBlock = true;
            else if (trimmed === '```mermaid') isMermaidBlock = true;
            else if (trimmed === '```props') isPropsBlock = true;
            else isCodeBlock = true;
          }
        }
        return;
      }
      if (isCodeBlock || isFolderBlock || isTabsBlock || isMermaidBlock || isPropsBlock) { codeContent.push(line); return; }
      const h3Match = line.match(/^###\s+(.+)$/);
      if (h3Match) { flushList(idx); flushBlockquote(idx); flushTable(idx); elements.push(<h3 key={idx} id={h3Match[1].toLowerCase().replace(/[^a-z0-9]+/g, '-')} className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-6 scroll-mt-24">{h3Match[1].trim()}</h3>); return; }
      const h4Match = line.match(/^####\s+(.+)$/);
      if (h4Match) { flushList(idx); flushBlockquote(idx); flushTable(idx); elements.push(<h4 key={idx} className="text-lg font-bold text-slate-700 dark:text-slate-200 mt-8 mb-4">{h4Match[1].trim()}</h4>); return; }
      const mediaMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
      if (mediaMatch) { flushList(idx); flushBlockquote(idx); flushTable(idx); elements.push(<MediaRenderer key={idx} alt={mediaMatch[1]} src={mediaMatch[2]} />); return; }
      if (line.trim().startsWith('|') && line.trim().endsWith('|')) { flushList(idx); flushBlockquote(idx); tableRows.push(line); return; } else { flushTable(idx); }
      const listMatch = line.match(/^(\s*)([\-\*]|\d+\.)\s+(.+)$/);
      if (listMatch) { flushBlockquote(idx); const type = /[\-\*]/.test(listMatch[2]) ? 'ul' : 'ol'; if (isOrderedList !== (type === 'ol') && listItems.length > 0) flushList(idx); isOrderedList = type === 'ol'; listItems.push({ text: listMatch[3], depth: Math.floor(listMatch[1].length / 2) }); return; }
      const bqMatch = line.match(/^>\s+(.+)$/);
      if (bqMatch) { flushList(idx); blockquoteContent.push(bqMatch[1].trim()); return; }
      if (line.trim()) { flushList(idx); flushBlockquote(idx); elements.push(<p key={idx} className="mb-4 last:mb-0 leading-relaxed text-slate-600 dark:text-slate-300 text-lg">{parseInlineStyles(line)}</p>); }
      else { flushList(idx); flushBlockquote(idx); }
    });

    flushList(9999); flushBlockquote(9999); flushTable(9999); flushCode(9999);
    return elements;
  };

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
              <div className="space-y-16">{currentDoc.sections.map((section: any) => (<section key={section.id} id={section.id} className="scroll-mt-8"><h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-8 border-b dark:border-slate-800 pb-4">{section.title}</h2><div className="text-slate-600 dark:text-slate-300">{renderContent(section.content)}</div></section>))}</div>
              <div className="mt-24 pt-12 border-t border-slate-200 dark:border-slate-800 pb-32"><div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">{currentDoc.backlinks?.length > 0 && (<section><h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2"><LinkIcon className="w-3 h-3" /> Linked here</h3><div className="grid gap-2">{currentDoc.backlinks.map((bl: any) => (<Link key={bl.id} to={`/docs/${bl.id}`} className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 hover:border-brand-200 transition-all"><span className="text-sm font-semibold text-slate-700 dark:text-slate-300 group-hover:text-brand-600 transition-colors truncate">{bl.title}</span><ArrowRight className="w-4 h-4 text-slate-300 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" /></Link>))}</div></section>)}{currentDoc.related?.length > 0 && (<section><h3 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2"><FileText className="w-3 h-3" /> Related</h3><div className="grid gap-2">{currentDoc.related.map((rel: any) => (<Link key={rel.id} to={`/docs/${rel.id}`} className="group flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 hover:border-brand-200 transition-all"><div className="flex flex-col min-w-0"><span className="text-sm font-bold text-slate-800 dark:text-white group-hover:text-brand-600 transition-colors truncate">{rel.title}</span><span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">{rel.category}</span></div><ArrowRight className="w-4 h-4 text-slate-300 transform -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" /></Link>))}</div></section>)}</div></div>
            </article>
        </div>
        <div className="hidden xl:block flex-none h-full border-l border-slate-200 dark:border-slate-800 w-72"><TableOfContents doc={currentDoc} scrollContainer={contentRef} /></div>
      </div>
    </div>
  );
};