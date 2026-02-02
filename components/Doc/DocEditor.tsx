import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DocService } from '../../services/DocService';
import { DocPage } from '../../types';
import { ArrowLeft, Save, Eye, FileText, CheckCircle, Loader2, GitPullRequest, Image as ImageIcon, Link as LinkIcon, Bold, Italic, List, Pin } from 'lucide-react';
import { AutoLinkText } from '../../utils/autoLinker';
import { MediaRenderer } from '../Shared/MediaRenderer';

export const DocEditor = () => {
  const { docId } = useParams<{ docId: string }>();
  const navigate = useNavigate();
  const [doc, setDoc] = useState<DocPage | null>(null);
  const [markdownContent, setMarkdownContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (docId) {
      DocService.getDoc(docId).then((data) => {
        if (data) {
          setDoc(data);
          // Now we can just use the raw content directly!
          setMarkdownContent(data.content);
          setIsPinned(!!data.pinned);
        }
        setIsLoading(false);
      });
    }
  }, [docId]);

  const handleSave = async () => {
    if (!doc) return;
    setIsSaving(true);
    await DocService.submitChangeRequest(doc.id, markdownContent, `Update ${doc.title}`, isPinned);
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
        // Upload to the "Asset Service" (External Storage)
        // This returns a URL that we can embed in the markdown
        const assetUrl = await DocService.uploadAsset(file);
        
        const markdown = `\n![${file.name}](${assetUrl})\n`;
        insertText(markdown);
    } catch (error) {
        console.error("Upload failed", error);
        alert("Failed to upload asset");
    } finally {
        setIsUploading(false);
        // Reset input
        if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Preview Renderer
  const renderPreview = () => {
     return markdownContent.split('\n').map((line, i) => {
        if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold mt-8 mb-4">{line.replace('## ', '')}</h2>;
        
        // Media Detection in Preview
        const mediaMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
        if (mediaMatch) {
            return <MediaRenderer key={i} alt={mediaMatch[1]} src={mediaMatch[2]} />;
        }

        if (line.trim() === '') return <br key={i} />;
        return <p key={i} className="mb-4 text-slate-600"><AutoLinkText text={line} currentDocId={doc!.id} /></p>;
     });
  };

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
                      Your changes have been packaged into a Pull Request (#2491) and sent to the team for approval.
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
      {/* Editor Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-slate-200 bg-white z-10">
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
        
        <div className="flex items-center gap-3">
             {/* Pin Toggle */}
             <button
                onClick={() => setIsPinned(!isPinned)}
                className={`p-2 rounded-md transition-colors border ${isPinned ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600'}`}
                title={isPinned ? "Unpin Document" : "Pin Document"}
             >
                <Pin className={`w-4 h-4 ${isPinned ? 'fill-current' : ''}`} />
             </button>

             <div className="w-px h-6 bg-slate-200 mx-1"></div>

             <div className="bg-slate-100 p-1 rounded-lg flex text-sm font-medium text-slate-600 mr-4">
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
                    <Eye className="w-4 h-4" /> Preview
                 </button>
             </div>
             
             <button 
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition-colors font-medium disabled:opacity-70 disabled:cursor-not-allowed"
             >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <GitPullRequest className="w-4 h-4" />}
                Propose Changes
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