
// Add React import to fix missing JSX namespace error
import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DocService } from '../../services/DocService';
import { DocPage } from '../../types';
import { 
  ArrowLeft, CheckCircle, Loader2, GitPullRequest, Image as ImageIcon, Link as LinkIcon, 
  Bold, Italic, List, Pin, ChevronDown, FileText, Ban, Hash, Quote, Code, 
  FolderTree, Table, MessageSquare, Lightbulb, AlertTriangle, Layers, Activity, Settings, HelpCircle
} from 'lucide-react';
import { AutoLinkText } from '../../utils/autoLinker';
import { MediaRenderer } from '../Shared/MediaRenderer';
import { getIconComponent, getColorClass, iconNames, colorNames } from '../../utils/iconMap';

export const DocEditor = () => {
  const { docId } = useParams<{ docId: string }>();
  const navigate = useNavigate();
  const [doc, setDoc] = useState<DocPage | null>(null);
  const [markdownContent, setMarkdownContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState('');
  const [selectedColor, setSelectedColor] = useState('slate');
  const [showIconPicker, setShowIconPicker] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (docId) {
      DocService.getDoc(docId).then((data) => {
        if (data) {
          setDoc(data);
          setMarkdownContent(data.content);
          setIsPinned(!!data.pinned);
          setSelectedIcon(data.icon || '');
          setSelectedColor(data.color || 'slate');
        }
        setIsLoading(false);
      });
    }
  }, [docId]);

  const handleSave = async () => {
    if (!doc) return;
    setIsSaving(true);
    await DocService.submitChangeRequest(doc.id, markdownContent, `Update ${doc.title}`, isPinned, selectedIcon, selectedColor);
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => navigate(`/docs/${doc.id}`), 2000);
  };

  const insertText = (text: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart, end = textarea.selectionEnd;
    setMarkdownContent(markdownContent.substring(0, start) + text + markdownContent.substring(end));
    setTimeout(() => { textarea.focus(); textarea.setSelectionRange(start + text.length, start + text.length); }, 0);
  };

  const triggerFileUpload = () => fileInputRef.current?.click();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
        const assetUrl = await DocService.uploadAsset(file);
        insertText(`\n![${file.name}](${assetUrl})\n`);
    } catch (error) { alert("Failed to upload asset"); } finally { setIsUploading(false); if (fileInputRef.current) fileInputRef.current.value = ''; }
  };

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
        parts.push(<AutoLinkText key={`text-${lastIndex}`} text={text.substring(lastIndex, start)} currentDocId={doc?.id || ''} />);
      }

      if (fullMatch.startsWith('[') && fullMatch.includes('{!')) {
        // Inline Callout Match
        const visibleText = match[1];
        const message = match[3];
        parts.push(<span key={start} className="border-b border-dotted border-brand-500 text-brand-600 bg-brand-50 px-1 rounded cursor-help" title={message}>{visibleText}</span>);
      } else if (fullMatch.startsWith('[') && fullMatch.includes('](')) {
        // Standard Link Match
        const linkText = match[4];
        const linkUrl = match[5];
        parts.push(<span key={start} className="text-brand-600 underline underline-offset-2 decoration-brand-400/30">{linkText}</span>);
      } else if (match[6]) {
        const innerMatch = match[6];
        if (innerMatch.startsWith('~~')) {
          parts.push(<del key={start} className="opacity-60">{parseInlineStyles(innerMatch.slice(2, -2))}</del>);
        } else if (innerMatch.startsWith('`')) {
          parts.push(<code key={start} className="px-1.5 py-0.5 rounded bg-slate-100 text-brand-600 font-mono text-sm">{innerMatch.slice(1, -1)}</code>);
        } else if (innerMatch.startsWith('***')) {
          parts.push(<strong key={start} className="font-bold italic text-slate-900">{parseInlineStyles(innerMatch.slice(3, -3))}</strong>);
        } else if (innerMatch.startsWith('**')) {
          parts.push(<strong key={start} className="font-bold text-slate-900">{parseInlineStyles(innerMatch.slice(2, -2))}</strong>);
        } else if (innerMatch.startsWith('*') || innerMatch.startsWith('_')) {
          parts.push(<em key={start} className="italic text-slate-700">{parseInlineStyles(innerMatch.slice(1, -1))}</em>);
        }
      }
      
      lastIndex = pattern.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(<AutoLinkText key={`text-${lastIndex}`} text={text.substring(lastIndex)} currentDocId={doc?.id || ''} />);
    }

    return parts.length > 0 ? parts : <AutoLinkText text={text} currentDocId={doc?.id || ''} />;
  };

  const renderPreview = () => {
    const lines = markdownContent.split('\n'), elements: React.ReactNode[] = [];
    let listItems: { text: string, depth: number }[] = [], isOrderedList = false, isCodeBlock = false, isFolderBlock = false, isTabsBlock = false, innerCodeBlockOpen = false, codeContent: string[] = [], blockquoteContent: string[] = [];

    const flushList = (key: number) => {
      if (listItems.length === 0) return;
      const ListTag = isOrderedList ? 'ol' : 'ul';
      elements.push(<ListTag key={`l-${key}`} className="mb-4 pl-0 list-none">{listItems.map((it, i) => (<li key={i} style={{ paddingLeft: `${(it.depth * 1) + 1}rem` }} className="relative text-slate-600"><span className="absolute left-0 w-[1rem] text-center opacity-40 font-mono text-xs">{isOrderedList ? `${i + 1}.` : '•'}</span><span className="pl-1">{parseInlineStyles(it.text)}</span></li>))}</ListTag>);
      listItems = [];
    };

    const flushCode = (key: number) => {
      if (!isCodeBlock && !isFolderBlock && !isTabsBlock) return;
      elements.push(<pre key={`c-${key}`} className="p-4 rounded-lg bg-slate-900 text-slate-300 font-mono text-xs my-4 overflow-x-auto">{isFolderBlock ? `Folder Structure: \n` : isTabsBlock ? 'Tabbed Content: \n' : ''}{codeContent.join('\n')}</pre>);
      codeContent = []; isCodeBlock = isFolderBlock = isTabsBlock = innerCodeBlockOpen = false;
    };

    const flushBlockquote = (key: number) => {
      if (blockquoteContent.length === 0) return;
      elements.push(<blockquote key={`q-${key}`} className={`border-l-4 border-brand-500 bg-slate-50 pl-4 py-1 my-4 italic text-slate-500`}>{blockquoteContent.map((l, i) => <p key={i}>{parseInlineStyles(l)}</p>)}</blockquote>);
      blockquoteContent = [];
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('```')) {
        if (isTabsBlock) { if (trimmed === '```') { if (innerCodeBlockOpen) { innerCodeBlockOpen = false; codeContent.push(line); } else flushCode(idx); } else { innerCodeBlockOpen = true; codeContent.push(line); } return; }
        if (isCodeBlock || isFolderBlock) flushCode(idx);
        else { if (trimmed === '```folder') isFolderBlock = true; else if (trimmed === '```tabs') isTabsBlock = true; else isCodeBlock = true; }
        return;
      }
      if (isCodeBlock || isFolderBlock || isTabsBlock) { codeContent.push(line); return; }
      if (line.startsWith('## ')) { flushList(idx); elements.push(<h2 key={idx} className="text-2xl font-bold mt-8 mb-4 border-b pb-2 text-slate-900">{line.substring(3)}</h2>); return; }
      if (line.startsWith('### ')) { flushList(idx); elements.push(<h3 key={idx} className="text-xl font-bold mt-6 mb-3 text-slate-800">{line.substring(4)}</h3>); return; }
      const mediaMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
      if (mediaMatch) { flushList(idx); elements.push(<MediaRenderer key={idx} alt={mediaMatch[1]} src={mediaMatch[2]} />); return; }
      const listMatch = line.match(/^(\s*)([\-\*]|\d+\.)\s+(.+)$/);
      if (listMatch) { const type = /[\-\*]/.test(listMatch[2]) ? 'ul' : 'ol'; if (isOrderedList !== (type === 'ol') && listItems.length > 0) flushList(idx); isOrderedList = type === 'ol'; listItems.push({ text: listMatch[3], depth: Math.floor(listMatch[1].length / 2) }); return; }
      if (line.startsWith('> ')) { flushList(idx); blockquoteContent.push(line.substring(2)); return; }
      if (line.trim()) { flushList(idx); elements.push(<p key={idx} className="mb-4 text-slate-600 leading-relaxed">{parseInlineStyles(line)}</p>); } else { flushList(idx); elements.push(<br key={idx} />); }
    });
    flushList(999); flushCode(999); flushBlockquote(999);
    return elements;
  };

  const CurrentIcon = selectedIcon ? getIconComponent(selectedIcon) : Ban;
  if (isLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;
  if (!doc) return <div>Doc not found</div>;

  return (
    <div className="flex flex-col h-screen bg-white">
      {(showIconPicker || showColorPicker) && <div className="fixed inset-0 z-20" onClick={() => { setShowIconPicker(false); setShowColorPicker(false); }} />}
      <header className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-white z-30 relative">
        <div className="flex items-center gap-4"><button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500"><ArrowLeft className="w-5 h-5" /></button><div><h1 className="text-lg font-bold text-slate-800">Editing: <span className="font-mono text-sm bg-slate-100 px-2 py-0.5 rounded text-slate-600">{doc.id}.md</span></h1></div></div>
        <div className="flex items-center gap-2"><button onClick={() => setIsPinned(!isPinned)} className={`p-2 rounded-md transition-colors border ${isPinned ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600'}`}><Pin className={`w-4 h-4 ${isPinned ? 'fill-current' : ''}`} /></button><div className="bg-slate-100 p-1 rounded-lg flex text-sm font-medium text-slate-600 mr-2"><button onClick={() => setShowPreview(false)} className={`px-3 py-1.5 rounded-md flex items-center gap-2 transition-all ${!showPreview ? 'bg-white shadow-sm text-brand-600' : 'hover:text-slate-900'}`}><FileText className="w-4 h-4" /> Write</button><button onClick={() => setShowPreview(true)} className={`px-3 py-1.5 rounded-md flex items-center gap-2 transition-all ${showPreview ? 'bg-white shadow-sm text-brand-600' : 'hover:text-slate-900'}`}><ArrowLeft className="w-4 h-4 rotate-180" /> Preview</button></div><button onClick={handleSave} disabled={isSaving} className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 font-medium disabled:opacity-70">{isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <GitPullRequest className="w-4 h-4" />} Save</button></div>
      </header>
      <div className="flex-1 flex overflow-hidden">
         <div className={`flex-1 flex flex-col ${showPreview ? 'hidden lg:flex lg:border-r border-slate-200' : ''}`}>
             <div className="px-4 py-2 border-b border-slate-200 bg-gray-50 flex items-center gap-x-1 gap-y-2 flex-wrap">
                <button onClick={() => insertText('**bold**')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Bold"><Bold className="w-4 h-4" /></button>
                <button onClick={() => insertText('_italic_')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Italic"><Italic className="w-4 h-4" /></button>
                <button onClick={() => insertText('~~strikethrough~~')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600 text-xs font-bold px-2" title="Strikethrough">S</button>
                <div className="w-px h-4 bg-slate-300 mx-1 self-center" />
                <button onClick={() => insertText('\n- Item')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Unordered List"><List className="w-4 h-4" /></button>
                <button onClick={() => insertText('[Link Text](https://example.com)')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Hyperlink"><LinkIcon className="w-4 h-4" /></button>
                <button onClick={() => insertText('[text]{!TIP: message}')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Inline Tip"><HelpCircle className="w-4 h-4" /></button>
                <button onClick={() => insertText('\n> [!NOTE]\n> message')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Note Block"><MessageSquare className="w-4 h-4" /></button>
                <div className="w-px h-4 bg-slate-300 mx-1 self-center" />
                <button onClick={() => insertText('\n```tabs\n[Tab 1]\nContent\n```\n')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Tabs"><Layers className="w-4 h-4" /></button>
                <button onClick={() => insertText('\n```mermaid\nflowchart LR\n  A --> B\n```\n')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Mermaid"><Activity className="w-4 h-4" /></button>
             </div>
             <div className="flex-1 relative"><textarea ref={textareaRef} value={markdownContent} onChange={(e) => setMarkdownContent(e.target.value)} className="absolute inset-0 w-full h-full p-8 resize-none outline-none font-mono text-sm text-slate-800 bg-white leading-relaxed custom-scrollbar" placeholder="Start writing markdown..." /></div>
         </div>
         {showPreview && <div className="flex-1 bg-slate-50 overflow-y-auto custom-scrollbar p-8"><div className="max-w-3xl mx-auto bg-white p-12 min-h-full shadow-sm rounded-xl border border-slate-200"><h1 className="text-4xl font-extrabold text-slate-900 mb-8">{doc.title}</h1><div className="prose prose-slate max-w-none">{renderPreview()}</div></div></div>}
      </div>
    </div>
  );
};
