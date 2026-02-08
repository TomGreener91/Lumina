
// Add React import to fix missing JSX namespace error
import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DocService } from '../../services/DocService';
import { DocPage } from '../../types';
import { 
  ArrowLeft, CheckCircle, Loader2, GitPullRequest, Image as ImageIcon, Link as LinkIcon, 
  Bold, Italic, List, Pin, ChevronDown, FileText, Ban, Hash, Quote, Code, 
  FolderTree, Table, MessageSquare, Lightbulb, AlertTriangle, Layers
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
    await DocService.submitChangeRequest(
        doc.id, 
        markdownContent, 
        `Update ${doc.title}`, 
        isPinned,
        selectedIcon,
        selectedColor
    );
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => {
        navigate(`/docs/${doc.id}`);
    }, 2000);
  };

  const insertText = (text: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const current = markdownContent;
    const before = current.substring(0, start);
    const after = current.substring(end, current.length);

    setMarkdownContent(before + text + after);
    
    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + text.length, start + text.length);
    }, 0);
  };

  const triggerFileUpload = () => fileInputRef.current?.click();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
        const assetUrl = await DocService.uploadAsset(file);
        insertText(`\n![${file.name}](${assetUrl})\n`);
    } catch (error) {
        alert("Failed to upload asset");
    } finally {
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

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
        parts.push(<AutoLinkText key={`text-${lastIndex}`} text={text.substring(lastIndex, start)} currentDocId={doc?.id || ''} />);
      }
      if (fullMatch.startsWith('`')) {
        parts.push(<code key={start} className="px-1.5 py-0.5 rounded bg-slate-100 text-brand-600 font-mono text-sm">{fullMatch.slice(1, -1)}</code>);
      } else if (fullMatch.startsWith('***')) {
        parts.push(<strong key={start} className="font-bold italic text-slate-900">{parseInlineStyles(fullMatch.slice(3, -3))}</strong>);
      } else if (fullMatch.startsWith('**')) {
        parts.push(<strong key={start} className="font-bold text-slate-900">{parseInlineStyles(fullMatch.slice(2, -2))}</strong>);
      } else if (fullMatch.startsWith('*') || fullMatch.startsWith('_')) {
        parts.push(<em key={start} className="italic text-slate-700">{parseInlineStyles(fullMatch.slice(1, -1))}</em>);
      }
      lastIndex = pattern.lastIndex;
    }
    if (lastIndex < text.length) {
      parts.push(<AutoLinkText key={`text-${lastIndex}`} text={text.substring(lastIndex)} currentDocId={doc?.id || ''} />);
    }
    return parts.length > 0 ? parts : <AutoLinkText text={text} currentDocId={doc?.id || ''} />;
  };

  const renderPreview = () => {
    const lines = markdownContent.split('\n');
    const elements: React.ReactNode[] = [];
    let listItems: { text: string, depth: number }[] = [];
    let isOrderedList = false;
    let isCodeBlock = false;
    let isFolderBlock = false;
    let isTabsBlock = false;
    let innerCodeBlockOpen = false;
    let codeContent: string[] = [];
    let blockquoteContent: string[] = [];

    const flushList = (key: number) => {
      if (listItems.length === 0) return;
      const ListTag = isOrderedList ? 'ol' : 'ul';
      elements.push(
        <ListTag key={`l-${key}`} className="mb-4 pl-0 list-none">
          {listItems.map((it, i) => (
            <li key={i} style={{ paddingLeft: `${(it.depth * 1) + 1}rem` }} className="relative">
              <span className="absolute left-0 w-[1rem] text-center opacity-40 font-mono text-xs">
                {isOrderedList ? `${i + 1}.` : '•'}
              </span>
              <span className="pl-1">{parseInlineStyles(it.text)}</span>
            </li>
          ))}
        </ListTag>
      );
      listItems = [];
    };

    const flushCode = (key: number) => {
      if (!isCodeBlock && !isFolderBlock && !isTabsBlock) return;
      elements.push(<pre key={`c-${key}`} className="p-4 rounded-lg bg-slate-900 text-slate-300 font-mono text-xs my-4 overflow-x-auto">{isFolderBlock ? `Folder Structure: \n` : isTabsBlock ? 'Tabbed Content (Preview simplified): \n' : ''}{codeContent.join('\n')}</pre>);
      codeContent = []; isCodeBlock = false; isFolderBlock = false; isTabsBlock = false; innerCodeBlockOpen = false;
    };

    const flushBlockquote = (key: number) => {
      if (blockquoteContent.length === 0) return;
      const firstLine = blockquoteContent[0].trim();
      const isCallout = firstLine.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]$/i);
      
      elements.push(
        <blockquote key={`q-${key}`} className={`border-l-4 ${isCallout ? 'border-brand-500 bg-slate-50' : 'border-slate-200'} pl-4 py-1 my-4 italic text-slate-500`}>
          {blockquoteContent.map((l, i) => <p key={i}>{parseInlineStyles(l)}</p>)}
        </blockquote>
      );
      blockquoteContent = [];
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('```')) {
        if (isTabsBlock) {
          const isClosing = trimmed === '```';
          if (isClosing) {
            if (innerCodeBlockOpen) {
              innerCodeBlockOpen = false;
              codeContent.push(line);
            } else {
              flushCode(idx);
            }
          } else {
            innerCodeBlockOpen = true;
            codeContent.push(line);
          }
          return;
        }

        if (isCodeBlock || isFolderBlock) flushCode(idx);
        else {
          if (trimmed === '```folder') isFolderBlock = true;
          else if (trimmed === '```tabs') isTabsBlock = true;
          else isCodeBlock = true;
        }
        return;
      }
      if (isCodeBlock || isFolderBlock || isTabsBlock) { codeContent.push(line); return; }
      if (line.startsWith('## ')) { flushList(idx); elements.push(<h2 key={idx} className="text-2xl font-bold mt-8 mb-4 border-b pb-2">{line.substring(3)}</h2>); return; }
      if (line.startsWith('### ')) { flushList(idx); elements.push(<h3 key={idx} className="text-xl font-bold mt-6 mb-3">{line.substring(4)}</h3>); return; }
      if (line.startsWith('#### ')) { flushList(idx); elements.push(<h4 key={idx} className="text-lg font-bold mt-4 mb-2">{line.substring(5)}</h4>); return; }
      const mediaMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
      if (mediaMatch) { flushList(idx); elements.push(<MediaRenderer key={idx} alt={mediaMatch[1]} src={mediaMatch[2]} />); return; }
      const listMatch = line.match(/^(\s*)([\-\*]|\d+\.)\s+(.+)$/);
      if (listMatch) {
        const indentStr = listMatch[1];
        const marker = listMatch[2];
        const content = listMatch[3];
        const type = /[\-\*]/.test(marker) ? 'ul' : 'ol';
        const depth = Math.floor(indentStr.length / 2);
        if (isOrderedList !== (type === 'ol') && listItems.length > 0) flushList(idx);
        isOrderedList = type === 'ol';
        listItems.push({ text: content, depth });
        return;
      }
      if (line.startsWith('> ')) { flushList(idx); blockquoteContent.push(line.substring(2)); return; }
      if (line.trim()) { flushList(idx); elements.push(<p key={idx} className="mb-4 text-slate-600">{parseInlineStyles(line)}</p>); }
      else { flushList(idx); elements.push(<br key={idx} />); }
    });

    flushList(999); flushCode(999); flushBlockquote(999);
    return elements;
  };

  const CurrentIcon = selectedIcon ? getIconComponent(selectedIcon) : Ban;
  if (isLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;
  if (!doc) return <div>Doc not found</div>;
  if (saveSuccess) return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
          <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md border border-slate-100">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle className="w-8 h-8 text-green-600" /></div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Change Request Submitted!</h2>
              <p className="text-slate-500 mb-6">Your changes have been packaged into a Pull Request.</p>
              <button onClick={() => navigate(`/docs/${doc.id}`)} className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">Return to Docs</button>
          </div>
      </div>
  );

  return (
    <div className="flex flex-col h-screen bg-white">
      {(showIconPicker || showColorPicker) && <div className="fixed inset-0 z-20" onClick={() => { setShowIconPicker(false); setShowColorPicker(false); }} />}
      <header className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-white z-30 relative">
        <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500"><ArrowLeft className="w-5 h-5" /></button>
            <div><h1 className="text-lg font-bold text-slate-800">Editing: <span className="font-mono text-sm bg-slate-100 px-2 py-0.5 rounded text-slate-600">{doc.id}.md</span></h1><p className="text-xs text-slate-500">Changes will create a new branch</p></div>
        </div>
        <div className="flex items-center gap-2">
             <div className="relative">
                <button onClick={() => { setShowIconPicker(!showIconPicker); setShowColorPicker(false); }} className="flex items-center gap-1 px-2 py-1.5 rounded-md hover:bg-slate-100 border border-transparent hover:border-slate-200 text-slate-600"><CurrentIcon className="w-4 h-4 text-slate-500" /><ChevronDown className="w-3 h-3 text-slate-400" /></button>
                {showIconPicker && <div className="absolute top-full right-0 mt-2 p-2 bg-white rounded-xl border border-slate-200 shadow-xl w-64 grid grid-cols-6 gap-1 max-h-64 overflow-y-auto custom-scrollbar z-40">
                    <button onClick={() => { setSelectedIcon(''); setShowIconPicker(false); }} className={`p-2 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors ${selectedIcon === '' ? 'bg-brand-50 text-brand-600' : 'text-slate-500'}`}><Ban className="w-5 h-5" /></button>
                    {iconNames.map(name => { const Icon = getIconComponent(name); return <button key={name} onClick={() => { setSelectedIcon(name); setShowIconPicker(false); }} className={`p-2 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors ${selectedIcon === name ? 'bg-brand-50 text-brand-600' : 'text-slate-500'}`}><Icon className="w-5 h-5" /></button>; })}
                </div>}
             </div>
             <div className="relative">
                <button onClick={() => { setShowColorPicker(!showColorPicker); setShowIconPicker(false); }} className="flex items-center gap-1 px-2 py-1.5 rounded-md hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all"><div className={`w-4 h-4 rounded-full ${getColorClass(selectedColor).replace('text-', 'bg-').split(' ')[0]}`} /><ChevronDown className="w-3 h-3 text-slate-400" /></button>
                {showColorPicker && <div className="absolute top-full right-0 mt-2 p-3 bg-white rounded-xl border border-slate-200 shadow-xl w-48 z-40"><div className="space-y-1">{colorNames.map(c => { const dotClass = getColorClass(c).replace('text-', 'bg-').split(' ')[0]; return <button key={c} onClick={() => { setSelectedColor(c); setShowColorPicker(false); }} className={`w-full flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-slate-50 transition-colors ${selectedColor === c ? 'bg-slate-50' : ''}`}><div className={`w-4 h-4 rounded-full ${dotClass}`} /><span className={`text-sm font-medium ${selectedColor === c ? 'text-slate-900' : 'text-slate-500'}`}>{c.charAt(0).toUpperCase() + c.slice(1)}</span></button>; })}</div></div>}
             </div>
             <button onClick={() => setIsPinned(!isPinned)} className={`p-2 rounded-md transition-colors border ${isPinned ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600'}`}><Pin className={`w-4 h-4 ${isPinned ? 'fill-current' : ''}`} /></button>
             <div className="bg-slate-100 p-1 rounded-lg flex text-sm font-medium text-slate-600 mr-2"><button onClick={() => setShowPreview(false)} className={`px-3 py-1.5 rounded-md flex items-center gap-2 transition-all ${!showPreview ? 'bg-white shadow-sm text-brand-600' : 'hover:text-slate-900'}`}><FileText className="w-4 h-4" /> Write</button><button onClick={() => setShowPreview(true)} className={`px-3 py-1.5 rounded-md flex items-center gap-2 transition-all ${showPreview ? 'bg-white shadow-sm text-brand-600' : 'hover:text-slate-900'}`}><ArrowLeft className="w-4 h-4 rotate-180" /> Preview</button></div>
             <button onClick={handleSave} disabled={isSaving} className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 font-medium disabled:opacity-70">{isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <GitPullRequest className="w-4 h-4" />} Save</button>
        </div>
      </header>
      <div className="flex-1 flex overflow-hidden">
         <div className={`flex-1 flex flex-col ${showPreview ? 'hidden lg:flex lg:border-r border-slate-200' : ''}`}>
             <div className="px-4 py-2 border-b border-slate-200 bg-gray-50 flex items-center gap-x-1 gap-y-2 flex-wrap">
                <button onClick={() => insertText('**bold**')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Bold"><Bold className="w-4 h-4" /></button>
                <button onClick={() => insertText('_italic_')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Italic"><Italic className="w-4 h-4" /></button>
                <div className="w-px h-4 bg-slate-300 mx-1 self-center" />
                <button onClick={() => insertText('\n- List item')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="List"><List className="w-4 h-4" /></button>
                <button onClick={() => insertText('\n> [!NOTE]\n> Your message here')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Note Callout"><MessageSquare className="w-4 h-4" /></button>
                <button onClick={() => insertText('\n> [!TIP]\n> Useful tip here')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Tip Callout"><Lightbulb className="w-4 h-4" /></button>
                <button onClick={() => insertText('\n> [!WARNING]\n> Cautionary info here')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Warning Callout"><AlertTriangle className="w-4 h-4" /></button>
                <div className="w-px h-4 bg-slate-300 mx-1 self-center" />
                <button onClick={() => insertText('\n```typescript\n// code here\n```\n')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Code Block"><Code className="w-4 h-4" /></button>
                <button onClick={() => insertText('\n```tabs\n[Tab 1]\nContent 1\n[Tab 2]\nContent 2\n```\n')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Tabs"><Layers className="w-4 h-4" /></button>
                <button onClick={() => insertText('\n```folder\nRoot/\n  src/\n    app.ts\n```\n')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Folder Structure"><FolderTree className="w-4 h-4" /></button>
                <button onClick={() => insertText('\n| Header | Column |\n| :--- | :--- |\n| Content | Data |\n')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Table"><Table className="w-4 h-4" /></button>
                <div className="w-px h-4 bg-slate-300 mx-1 self-center" />
                <button onClick={() => insertText('[Link Title](url)')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Link"><LinkIcon className="w-4 h-4" /></button>
                <button onClick={triggerFileUpload} className="p-1.5 rounded hover:bg-slate-200 text-slate-600 relative group" disabled={isUploading} title="Image/Video">{isUploading ? <Loader2 className="w-4 h-4 animate-spin text-brand-500" /> : <ImageIcon className="w-4 h-4" />}</button>
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*,video/mp4,video/webm" />
             </div>
             <div className="flex-1 relative"><textarea ref={textareaRef} value={markdownContent} onChange={(e) => setMarkdownContent(e.target.value)} className="absolute inset-0 w-full h-full p-8 resize-none outline-none font-mono text-sm text-slate-800 bg-white leading-relaxed custom-scrollbar" placeholder="Start writing markdown..." /></div>
         </div>
         {showPreview && <div className="flex-1 bg-slate-50 overflow-y-auto custom-scrollbar p-8"><div className="max-w-3xl mx-auto bg-white p-12 min-h-full shadow-sm rounded-xl border border-slate-200"><h1 className="text-4xl font-extrabold text-slate-900 mb-8">{doc.title}</h1><div className="prose prose-slate max-w-none">{renderPreview()}</div></div></div>}
      </div>
    </div>
  );
};
