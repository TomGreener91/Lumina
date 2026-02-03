
import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DocService } from '../../services/DocService';
import { DocPage } from '../../types';
import { ArrowLeft, CheckCircle, Loader2, GitPullRequest, Image as ImageIcon, Link as LinkIcon, Bold, Italic, List, Pin, ChevronDown, FileText, Ban } from 'lucide-react';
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
  
  // Metadata State
  const [isPinned, setIsPinned] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState('');
  const [selectedColor, setSelectedColor] = useState('slate');

  // UI State for Popovers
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

  // Insert text at cursor position
  const insertText = (text: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const current = markdownContent;
    const before = current.substring(0, start);
    const after = current.substring(end, current.length);

    setMarkdownContent(before + text + after);
    
    // Restore focus and cursor position
    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + text.length, start + text.length);
    }, 0);
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
        const assetUrl = await DocService.uploadAsset(file);
        const markdown = `\n![${file.name}](${assetUrl})\n`;
        insertText(markdown);
    } catch (error) {
        console.error("Upload failed", error);
        alert("Failed to upload asset");
    } finally {
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Preview Renderer
  const renderPreview = () => {
     return markdownContent.split('\n').map((line, i) => {
        // Headers
        if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold mt-8 mb-4">{line.replace('## ', '')}</h2>;
        if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-bold mt-6 mb-3 text-slate-800">{line.replace('### ', '')}</h3>;
        if (line.startsWith('#### ')) return <h4 key={i} className="text-base font-bold mt-4 mb-2 text-slate-700">{line.replace('#### ', '')}</h4>;
        
        // Media
        const mediaMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
        if (mediaMatch) {
            return <MediaRenderer key={i} alt={mediaMatch[1]} src={mediaMatch[2]} />;
        }

        if (line.trim() === '') return <br key={i} />;
        return <p key={i} className="mb-4 text-slate-600"><AutoLinkText text={line} currentDocId={doc!.id} /></p>;
     });
  };

  const CurrentIcon = selectedIcon ? getIconComponent(selectedIcon) : Ban;

  if (isLoading) {
     return <div className="flex h-screen items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;
  }

  if (!doc) return <div>Doc not found</div>;

  if (saveSuccess) {
      return (
          <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
              <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md border border-slate-100">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Change Request Submitted!</h2>
                  <p className="text-slate-500 mb-6">
                      Your changes to content and metadata have been packaged into a Pull Request (#2491).
                  </p>
                  <button onClick={() => navigate(`/docs/${doc.id}`)} className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors">
                      Return to Docs
                  </button>
              </div>
          </div>
      );
  }

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Backdrop for popovers */}
      {(showIconPicker || showColorPicker) && (
        <div 
            className="fixed inset-0 z-20" 
            onClick={() => { setShowIconPicker(false); setShowColorPicker(false); }}
        />
      )}

      {/* Editor Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-white z-30 relative">
        <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
                <h1 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    Editing: <span className="font-mono text-sm bg-slate-100 px-2 py-0.5 rounded text-slate-600">{doc.id}.md</span>
                </h1>
                <p className="text-xs text-slate-500">Changes will create a new branch</p>
            </div>
        </div>
        
        <div className="flex items-center gap-2">
             
             {/* Icon Picker */}
             <div className="relative">
                <button 
                    onClick={() => { setShowIconPicker(!showIconPicker); setShowColorPicker(false); }}
                    className="flex items-center gap-1 px-2 py-1.5 rounded-md hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all text-slate-600"
                    title="Change Page Icon"
                >
                    <CurrentIcon className="w-4 h-4 text-slate-500" />
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                {showIconPicker && (
                    <div className="absolute top-full right-0 mt-2 p-2 bg-white rounded-xl border border-slate-200 shadow-xl w-64 grid grid-cols-6 gap-1 max-h-64 overflow-y-auto custom-scrollbar z-40">
                        {/* None Option */}
                        <button
                            onClick={() => { setSelectedIcon(''); setShowIconPicker(false); }}
                            className={`p-2 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors ${selectedIcon === '' ? 'bg-brand-50 text-brand-600' : 'text-slate-500'}`}
                            title="None (Default)"
                        >
                            <Ban className="w-5 h-5" />
                        </button>
                        
                        {iconNames.map(name => {
                            const Icon = getIconComponent(name);
                            return (
                                <button
                                    key={name}
                                    onClick={() => { setSelectedIcon(name); setShowIconPicker(false); }}
                                    className={`p-2 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors ${selectedIcon === name ? 'bg-brand-50 text-brand-600' : 'text-slate-500'}`}
                                    title={name}
                                >
                                    <Icon className="w-5 h-5" />
                                </button>
                            );
                        })}
                    </div>
                )}
             </div>

             {/* Color Picker */}
             <div className="relative">
                <button 
                    onClick={() => { setShowColorPicker(!showColorPicker); setShowIconPicker(false); }}
                    className="flex items-center gap-1 px-2 py-1.5 rounded-md hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all"
                    title="Change Page Color"
                >
                    <div className={`w-4 h-4 rounded-full ${getColorClass(selectedColor).replace('text-', 'bg-').split(' ')[0]}`} />
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>
                {showColorPicker && (
                    <div className="absolute top-full right-0 mt-2 p-3 bg-white rounded-xl border border-slate-200 shadow-xl w-48 z-40">
                        <div className="space-y-1">
                            {colorNames.map(c => {
                                const colorClass = getColorClass(c);
                                // Extract bg color class roughly for the dot
                                const dotClass = colorClass.replace('text-', 'bg-').split(' ')[0];
                                return (
                                    <button
                                        key={c}
                                        onClick={() => { setSelectedColor(c); setShowColorPicker(false); }}
                                        className={`w-full flex items-center gap-3 px-2 py-1.5 rounded-lg hover:bg-slate-50 transition-colors ${selectedColor === c ? 'bg-slate-50' : ''}`}
                                    >
                                        <div className={`w-4 h-4 rounded-full ${dotClass}`} />
                                        <span className={`text-sm font-medium ${selectedColor === c ? 'text-slate-900' : 'text-slate-500'}`}>
                                            {c.charAt(0).toUpperCase() + c.slice(1)}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
             </div>

             <div className="w-px h-6 bg-slate-200 mx-1"></div>

             {/* Pin Toggle */}
             <button
                onClick={() => setIsPinned(!isPinned)}
                className={`p-2 rounded-md transition-colors border ${isPinned ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600'}`}
                title={isPinned ? "Unpin Document" : "Pin Document"}
             >
                <Pin className={`w-4 h-4 ${isPinned ? 'fill-current' : ''}`} />
             </button>

             <div className="w-px h-6 bg-slate-200 mx-1"></div>

             <div className="bg-slate-100 p-1 rounded-lg flex text-sm font-medium text-slate-600 mr-2">
                 <button 
                    onClick={() => setShowPreview(false)}
                    className={`px-3 py-1.5 rounded-md flex items-center gap-2 transition-all ${!showPreview ? 'bg-white shadow-sm text-brand-600' : 'hover:text-slate-900'}`}
                 >
                    <FileText className="w-4 h-4" /> Write
                 </button>
                 <button 
                    onClick={() => setShowPreview(true)}
                    className={`px-3 py-1.5 rounded-md flex items-center gap-2 transition-all ${showPreview ? 'bg-white shadow-sm text-brand-600' : 'hover:text-slate-900'}`}
                 >
                    <ArrowLeft className="w-4 h-4 rotate-180" /> Preview
                 </button>
             </div>
             
             <button 
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium disabled:opacity-70 disabled:cursor-not-allowed"
             >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <GitPullRequest className="w-4 h-4" />}
                Save
             </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
         {/* Write Pane */}
         <div className={`flex-1 flex flex-col ${showPreview ? 'hidden lg:flex lg:border-r border-slate-200' : ''}`}>
             
             {/* Formatting Toolbar */}
             <div className="px-4 py-2 border-b border-slate-200 bg-gray-50 flex items-center gap-2">
                 <button onClick={() => insertText('**bold**')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Bold">
                    <Bold className="w-4 h-4" />
                 </button>
                 <button onClick={() => insertText('_italic_')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Italic">
                    <Italic className="w-4 h-4" />
                 </button>
                 <button onClick={() => insertText('\n- List item')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="List">
                    <List className="w-4 h-4" />
                 </button>
                 <div className="w-px h-4 bg-slate-300 mx-1"></div>
                 <button onClick={() => insertText('[Link Title](url)')} className="p-1.5 rounded hover:bg-slate-200 text-slate-600" title="Link">
                    <LinkIcon className="w-4 h-4" />
                 </button>
                 
                 {/* Upload Button */}
                 <button 
                    onClick={triggerFileUpload} 
                    className="p-1.5 rounded hover:bg-slate-200 text-slate-600 relative group" 
                    title="Insert Image/Video"
                    disabled={isUploading}
                 >
                    {isUploading ? <Loader2 className="w-4 h-4 animate-spin text-brand-500" /> : <ImageIcon className="w-4 h-4" />}
                 </button>
                 
                 <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept="image/*,video/mp4,video/webm"
                 />
                 
                 {isUploading && <span className="text-xs text-brand-600 font-medium animate-pulse">Uploading asset...</span>}
             </div>

             <div className="flex-1 relative">
                 <textarea
                    ref={textareaRef}
                    value={markdownContent}
                    onChange={(e) => setMarkdownContent(e.target.value)}
                    className="absolute inset-0 w-full h-full p-8 resize-none outline-none font-mono text-sm text-slate-800 bg-white leading-relaxed custom-scrollbar"
                    placeholder="Start writing markdown..."
                 />
             </div>
         </div>

         {/* Preview Pane */}
         {showPreview && (
             <div className="flex-1 bg-slate-50 overflow-y-auto custom-scrollbar p-8">
                 <div className="max-w-3xl mx-auto bg-white p-12 min-h-full shadow-sm rounded-xl border border-slate-200">
                     <h1 className="text-4xl font-extrabold text-slate-900 mb-8">{doc.title}</h1>
                     <div className="prose prose-slate max-w-none">
                         {renderPreview()}
                     </div>
                 </div>
             </div>
         )}
      </div>
    </div>
  );
};
