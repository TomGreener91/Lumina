import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { MarkdownRenderer } from '../Shared/MarkdownRenderer';
import { DocService } from '../../services/DocService';
import { DocPage } from '../../types';
import { 
  ArrowLeft, CheckCircle, Loader2, GitPullRequest, Image as ImageIcon, Link as LinkIcon, 
  Bold, Italic, List, Pin, ChevronDown, FileText, Ban, Hash, Quote, Code, 
  FolderTree, Table, MessageSquare, Lightbulb, AlertTriangle, Layers, Activity, Settings, HelpCircle,
  Plus, Trash2, Layout, Folder, File, X, ChevronRight, Wand2, Film, AlignLeft, 
  ArrowRight, Info, Sparkles, AlertCircle, ChevronLeft, MoveHorizontal, ListOrdered
} from 'lucide-react';
import { AutoLinkText } from '../../utils/autoLinker';
import { MediaRenderer } from '../Shared/MediaRenderer';
import { getIconComponent, getColorClass, iconNames, colorNames } from '../../utils/iconMap';

// --- WIZARD COMPONENTS ---

const CalloutWizard = ({ onInsert, onCancel }: { onInsert: (md: string) => void, onCancel: () => void }) => {
  const [type, setType] = useState('NOTE');
  const [message, setMessage] = useState('');

  const types = [
    { id: 'NOTE', icon: Info, color: 'blue', label: 'Note' },
    { id: 'TIP', icon: Lightbulb, color: 'emerald', label: 'Tip' },
    { id: 'IMPORTANT', icon: Sparkles, color: 'purple', label: 'Important' },
    { id: 'WARNING', icon: AlertTriangle, color: 'amber', label: 'Warning' },
    { id: 'CAUTION', icon: AlertCircle, color: 'rose', label: 'Caution' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-5 gap-3">
        {types.map(t => (
          <button
            key={t.id}
            onClick={() => setType(t.id)}
            className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${type === t.id ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20' : 'border-slate-100 dark:border-slate-800 hover:border-slate-200'}`}
          >
            <t.icon className={`w-5 h-5 ${type === t.id ? 'text-brand-600' : 'text-slate-400'}`} />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{t.label}</span>
          </button>
        ))}
      </div>
      <div>
        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Message</label>
        <textarea
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Enter the callout content..."
          className="w-full h-32 p-4 text-sm border rounded-xl dark:bg-slate-900 dark:border-slate-700 outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-800">
        <button onClick={onCancel} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
        <button 
          onClick={() => onInsert(`\n> [!${type}]\n> ${message.replace(/\n/g, '\n> ')}\n`)} 
          className="px-6 py-2 text-sm font-bold bg-brand-600 text-white rounded-lg shadow-md"
        >
          Insert Callout
        </button>
      </div>
    </div>
  );
};

const MediaWizard = ({ type, onInsert, onCancel, onFileUpload }: { type: 'image' | 'video', onInsert: (md: string) => void, onCancel: () => void, onFileUpload: (file: File) => void }) => {
  const [url, setUrl] = useState('');
  const [alt, setAlt] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      const localUrl = URL.createObjectURL(selectedFile);
      setUrl(localUrl);
      setAlt(selectedFile.name);
    }
  };

  const handleInsert = () => {
    if (file) {
      onFileUpload(file);
      // Use the actual filename for the path that will be pushed to github
      // For immediate preview, the markdown will use the blob url? No, it's better to use the future public url
      // Actually, if we use the future public url, it won't preview locally unless we intercept it.
      // So let's insert the future public URL into markdown:
      const safeName = file.name.replace(/[^a-zA-Z0-9.\-]/g, '_');
      onInsert(`\n![${alt || safeName}](/images/uploads/${safeName})\n`);
    } else {
      onInsert(`\n![${alt}](${url})\n`);
    }
  };

  return (
    <div className="space-y-4">
      {type === 'image' && (
        <div>
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Upload File</label>
          <input 
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full px-4 py-2.5 text-sm border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
          />
        </div>
      )}
      <div className="flex items-center gap-4 my-2">
        <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800"></div>
        <span className="text-xs text-slate-400 font-bold uppercase">OR</span>
        <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800"></div>
      </div>
      <div>
        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">URL / Source</label>
        <input 
          value={url} 
          onChange={e => setUrl(e.target.value)} 
          placeholder={type === 'image' ? "https://example.com/image.png" : "https://example.com/video.mp4"}
          className="w-full px-4 py-2.5 text-sm border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
        />
      </div>
      <div>
        <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Alt Text / Caption</label>
        <input 
          value={alt} 
          onChange={e => setAlt(e.target.value)} 
          placeholder="Describe the media content..."
          className="w-full px-4 py-2.5 text-sm border rounded-lg dark:bg-slate-900 dark:border-slate-700" 
        />
      </div>
      <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-800">
        <button onClick={onCancel} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
        <button 
          onClick={handleInsert} 
          className="px-6 py-2 text-sm font-bold bg-brand-600 text-white rounded-lg shadow-md"
        >
          Insert {type === 'image' ? 'Image' : 'Video'}
        </button>
      </div>
    </div>
  );
};

const FolderWizard = ({ onInsert, onCancel }: { onInsert: (md: string) => void, onCancel: () => void }) => {
  const [items, setItems] = useState([
    { id: '1', name: 'src', type: 'folder', depth: 0 },
    { id: '2', name: 'App.tsx', type: 'file', depth: 1 },
  ]);

  const addItem = () => setItems([...items, { id: Math.random().toString(), name: 'new-item', type: 'file', depth: 0 }]);
  const removeItem = (id: string) => setItems(items.filter(i => i.id !== id));
  const updateItem = (id: string, field: string, val: any) => setItems(items.map(i => i.id === id ? { ...i, [field]: val } : i));

  const changeDepth = (id: string, delta: number) => {
    setItems(items.map(i => {
      if (i.id === id) {
        return { ...i, depth: Math.max(0, Math.min(5, i.depth + delta)) };
      }
      return i;
    }));
  };

  const handleConfirm = () => {
    const md = items.map(i => {
      const indent = '  '.repeat(i.depth);
      const suffix = i.type === 'folder' ? '/' : '';
      return `${indent}${i.name}${suffix}`;
    }).join('\n');
    onInsert(`\n\`\`\`folder\n${md}\n\`\`\`\n`);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-2 group">
            <div className="flex items-center gap-1">
              <button onClick={() => changeDepth(item.id, -1)} className="p-1 hover:bg-slate-100 rounded text-slate-400"><ChevronLeft className="w-3.5 h-3.5" /></button>
              <div className="w-8 text-center text-[10px] font-bold text-slate-300">{item.depth}</div>
              <button onClick={() => changeDepth(item.id, 1)} className="p-1 hover:bg-slate-100 rounded text-slate-400"><ChevronRight className="w-3.5 h-3.5" /></button>
            </div>
            <button 
              onClick={() => updateItem(item.id, 'type', item.type === 'folder' ? 'file' : 'folder')}
              className={`p-2 rounded-lg transition-colors ${item.type === 'folder' ? 'bg-brand-50 text-brand-600' : 'bg-slate-50 text-slate-400'}`}
            >
              {item.type === 'folder' ? <Folder className="w-4 h-4" /> : <File className="w-4 h-4" />}
            </button>
            <input 
              value={item.name} 
              onChange={e => updateItem(item.id, 'name', e.target.value)}
              className="flex-1 px-3 py-1.5 text-sm border-b border-transparent focus:border-brand-500 outline-none bg-transparent"
            />
            <button onClick={() => removeItem(item.id)} className="p-1.5 opacity-0 group-hover:opacity-100 text-rose-500 hover:bg-rose-50 rounded transition-all"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
      <button onClick={addItem} className="flex items-center gap-2 text-xs font-bold text-brand-600 bg-brand-50 px-3 py-2 rounded-lg">
        <Plus className="w-3 h-3" /> Add Item
      </button>
      <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-800">
        <button onClick={onCancel} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
        <button onClick={handleConfirm} className="px-6 py-2 text-sm font-bold bg-brand-600 text-white rounded-lg shadow-md">Insert Tree</button>
      </div>
    </div>
  );
};

// Fix: Add missing PropsWizard component
const PropsWizard = ({ onInsert, onCancel }: { onInsert: (md: string) => void, onCancel: () => void }) => {
  const [props, setProps] = useState([{ name: 'propName', type: 'string', default: "''", description: 'A description', required: false }]);

  const addProp = () => setProps([...props, { name: 'newProp', type: 'string', default: "''", description: '', required: false }]);
  const removeProp = (idx: number) => setProps(props.filter((_, i) => i !== idx));
  const updateProp = (idx: number, field: string, val: any) => {
    const next = [...props];
    next[idx] = { ...next[idx], [field]: val };
    setProps(next);
  };

  const handleConfirm = () => {
    onInsert(`\n\`\`\`props\n${JSON.stringify(props, null, 2)}\n\`\`\`\n`);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {props.map((p, idx) => (
          <div key={idx} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-3 relative group">
            <button onClick={() => removeProp(idx)} className="absolute top-2 right-2 p-1 text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Name</label>
                <input value={p.name} onChange={e => updateProp(idx, 'name', e.target.value)} className="w-full px-3 py-1.5 text-xs border rounded dark:bg-slate-900" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Type</label>
                <select value={p.type} onChange={e => updateProp(idx, 'type', e.target.value)} className="w-full px-3 py-1.5 text-xs border rounded dark:bg-slate-900">
                  <option value="string">string</option>
                  <option value="number">number</option>
                  <option value="boolean">boolean</option>
                  <option value="object">object</option>
                  <option value="array">array</option>
                  <option value="function">function</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Default</label>
                <input value={p.default} onChange={e => updateProp(idx, 'default', e.target.value)} className="w-full px-3 py-1.5 text-xs border rounded dark:bg-slate-900" />
              </div>
              <div className="flex items-end pb-1.5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={p.required} onChange={e => updateProp(idx, 'required', e.target.checked)} className="rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Required</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Description</label>
              <textarea value={p.description} onChange={e => updateProp(idx, 'description', e.target.value)} className="w-full px-3 py-1.5 text-xs border rounded dark:bg-slate-900 h-16" />
            </div>
          </div>
        ))}
      </div>
      <button onClick={addProp} className="flex items-center gap-2 text-xs font-bold text-brand-600 bg-brand-50 px-3 py-2 rounded-lg">
        <Plus className="w-3 h-3" /> Add Property
      </button>
      <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-800">
        <button onClick={onCancel} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
        <button onClick={handleConfirm} className="px-6 py-2 text-sm font-bold bg-brand-600 text-white rounded-lg shadow-md">Insert Table</button>
      </div>
    </div>
  );
};

// Fix: Add missing TabsWizard component
const TabsWizard = ({ onInsert, onCancel }: { onInsert: (md: string) => void, onCancel: () => void }) => {
  const [tabs, setTabs] = useState([{ title: 'Tab 1', content: 'Content for tab 1' }]);

  const addTab = () => setTabs([...tabs, { title: `Tab ${tabs.length + 1}`, content: '' }]);
  const removeTab = (idx: number) => setTabs(tabs.filter((_, i) => i !== idx));
  const updateTab = (idx: number, field: string, val: string) => {
    const next = [...tabs];
    next[idx] = { ...next[idx], [field]: val };
    setTabs(next);
  };

  const handleConfirm = () => {
    const md = tabs.map(t => `[${t.title}]\n${t.content}`).join('\n');
    onInsert(`\n\`\`\`tabs\n${md}\n\`\`\`\n`);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {tabs.map((tab, idx) => (
          <div key={idx} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 space-y-3 relative group">
            <button onClick={() => removeTab(idx)} className="absolute top-2 right-2 p-1 text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Tab Title</label>
              <input value={tab.title} onChange={e => updateTab(idx, 'title', e.target.value)} className="w-full px-3 py-1.5 text-xs font-bold border rounded dark:bg-slate-900" />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Content</label>
              <textarea value={tab.content} onChange={e => updateTab(idx, 'content', e.target.value)} className="w-full px-3 py-1.5 text-xs border rounded dark:bg-slate-900 h-24" placeholder="Tab content (markdown allowed)..." />
            </div>
          </div>
        ))}
      </div>
      <button onClick={addTab} className="flex items-center gap-2 text-xs font-bold text-brand-600 bg-brand-50 px-3 py-2 rounded-lg">
        <Plus className="w-3 h-3" /> Add Tab
      </button>
      <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-800">
        <button onClick={onCancel} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
        <button onClick={handleConfirm} className="px-6 py-2 text-sm font-bold bg-brand-600 text-white rounded-lg shadow-md">Insert Tabs</button>
      </div>
    </div>
  );
};

const MermaidWizard = ({ onInsert, onCancel }: { onInsert: (md: string) => void, onCancel: () => void }) => {
  const [activeTab, setActiveTab] = useState<'flow' | 'sequence' | 'gantt'>('flow');
  const [nodes, setNodes] = useState([{ id: 'A', label: 'Start' }, { id: 'B', label: 'Process' }]);
  const [links, setLinks] = useState([{ from: 'A', to: 'B', label: '' }]);
  
  // Static content for complex types
  const [sequenceText, setSequenceText] = useState('sequenceDiagram\n  Alice->>John: Hello John, how are you?\n  John-->>Alice: Great!');
  const [ganttText, setGanttText] = useState('gantt\n  title Project Schedule\n  dateFormat  YYYY-MM-DD\n  section Planning\n  Design :a1, 2023-10-01, 30d\n  section Execution\n  Coding :after a1, 45d');

  const handleConfirm = () => {
    let md = '';
    if (activeTab === 'flow') {
      md = 'graph TD\n';
      nodes.forEach(n => md += `  ${n.id}[${n.label}]\n`);
      links.forEach(l => md += `  ${l.from} -- ${l.label} --> ${l.to}\n`);
    } else if (activeTab === 'sequence') {
      md = sequenceText;
    } else {
      md = ganttText;
    }
    onInsert(`\n\`\`\`mermaid\n${md}\n\`\`\`\n`);
  };

  return (
    <div className="space-y-4">
      <div className="flex bg-slate-50 p-1 rounded-xl">
        {['flow', 'sequence', 'gantt'].map((t) => (
          <button 
            key={t}
            onClick={() => setActiveTab(t as any)}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${activeTab === t ? 'bg-white shadow-sm text-brand-600' : 'text-slate-400'}`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {activeTab === 'flow' && (
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nodes</label>
              {nodes.map((n, idx) => (
                <div key={idx} className="flex gap-2">
                  <input value={n.id} onChange={e => {
                    const next = [...nodes]; next[idx].id = e.target.value; setNodes(next);
                  }} className="w-16 px-3 py-1.5 text-xs font-mono border rounded bg-slate-50" placeholder="ID" />
                  <input value={n.label} onChange={e => {
                    const next = [...nodes]; next[idx].label = e.target.value; setNodes(next);
                  }} className="flex-1 px-3 py-1.5 text-xs border rounded" placeholder="Label" />
                  <button onClick={() => setNodes(nodes.filter((_, i) => i !== idx))} className="p-1.5 text-rose-500"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
              <button onClick={() => setNodes([...nodes, { id: String.fromCharCode(65 + nodes.length), label: 'New Node' }])} className="text-[10px] font-bold text-brand-600 hover:underline">+ Add Node</button>
            </div>
            <div className="space-y-3">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest">Connections</label>
              {links.map((l, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <select value={l.from} onChange={e => {
                    const next = [...links]; next[idx].from = e.target.value; setLinks(next);
                  }} className="px-2 py-1.5 text-xs border rounded">
                    {nodes.map(n => <option key={n.id} value={n.id}>{n.id}</option>)}
                  </select>
                  <ArrowRight className="w-3 h-3 text-slate-400" />
                  <select value={l.to} onChange={e => {
                    const next = [...links]; next[idx].to = e.target.value; setLinks(next);
                  }} className="px-2 py-1.5 text-xs border rounded">
                    {nodes.map(n => <option key={n.id} value={n.id}>{n.id}</option>)}
                  </select>
                  <input value={l.label} onChange={e => {
                    const next = [...links]; next[idx].label = e.target.value; setLinks(next);
                  }} className="flex-1 px-3 py-1.5 text-xs border rounded" placeholder="Label (optional)" />
                  <button onClick={() => setLinks(links.filter((_, i) => i !== idx))} className="p-1.5 text-rose-500"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
              <button onClick={() => setLinks([...links, { from: nodes[0].id, to: nodes[1].id, label: '' }])} className="text-[10px] font-bold text-brand-600 hover:underline">+ Add Link</button>
            </div>
          </div>
        )}
        {activeTab === 'sequence' && (
          <textarea 
            value={sequenceText} 
            onChange={e => setSequenceText(e.target.value)} 
            className="w-full h-48 p-4 font-mono text-xs border rounded-xl dark:bg-slate-900 outline-none" 
          />
        )}
        {activeTab === 'gantt' && (
          <textarea 
            value={ganttText} 
            onChange={e => setGanttText(e.target.value)} 
            className="w-full h-48 p-4 font-mono text-xs border rounded-xl dark:bg-slate-900 outline-none" 
          />
        )}
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t dark:border-slate-800">
        <button onClick={onCancel} className="px-4 py-2 text-sm text-slate-500">Cancel</button>
        <button onClick={handleConfirm} className="px-6 py-2 text-sm font-bold bg-brand-600 text-white rounded-lg shadow-md">Insert Diagram</button>
      </div>
    </div>
  );
};

// --- MAIN EDITOR ---

export const DocEditor = () => {
  const { docId } = useParams<{ docId: string }>();
  const navigate = useNavigate();
  const [doc, setDoc] = useState<DocPage | null>(null);
  const [markdownContent, setMarkdownContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [selectedIcon, setSelectedIcon] = useState('');
  const [selectedColor, setSelectedColor] = useState('slate');
  
  const [activeWizard, setActiveWizard] = useState<'props' | 'mermaid' | 'tabs' | 'folder' | 'callout' | 'image' | 'video' | null>(null);
  const [stagedAssets, setStagedAssets] = useState<{file: File, safeName: string}[]>([]);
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

  const handleFileUpload = (file: File) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9.\-]/g, '_');
    setStagedAssets(prev => [...prev, { file, safeName }]);
  };

  const handleSave = async () => {
    if (!doc) return;
    setIsSaving(true);
    
    // Read all staged assets as base64
    const assetsData = await Promise.all(stagedAssets.map(async (asset) => {
      return new Promise<{name: string, content: string}>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = (reader.result as string).split(',')[1];
          resolve({ name: asset.safeName, content: base64 });
        };
        reader.readAsDataURL(asset.file);
      });
    }));

    await DocService.submitChangeRequest(doc.id, markdownContent, `Update ${doc.title}`, isPinned, selectedIcon, selectedColor, assetsData);
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => navigate(`/docs/${doc.id}`), 2000);
  };

  const insertText = (text: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart, end = textarea.selectionEnd;
    setMarkdownContent(markdownContent.substring(0, start) + text + markdownContent.substring(end));
    setTimeout(() => { 
        textarea.focus(); 
        textarea.setSelectionRange(start + text.length, start + text.length); 
    }, 0);
    setActiveWizard(null);
  };

  const renderPreview = () => {
    // We strip out frontmatter for the preview so it doesn't show up in the rendered content
    const fmMatch = markdownContent.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    let contentToRender = markdownContent;
    if (fmMatch) {
      contentToRender = markdownContent.substring(fmMatch[0].length).trimStart();
    }
    
    return (
      <MarkdownRenderer 
        content={contentToRender} 
        currentDocId={doc.id} 
        stagedAssets={stagedAssets} 
      />
    );
  };

  if (isLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-500" /></div>;
  if (!doc) return <div>Doc not found</div>;

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-slate-950">
      {/* Wizard Modals */}
      {activeWizard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
             <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/30">
               <div className="flex items-center gap-2">
                 <Wand2 className="w-4 h-4 text-brand-600" />
                 <h3 className="font-bold text-slate-800 dark:text-white">
                   {activeWizard === 'props' ? 'Props Table Wizard' : 
                    activeWizard === 'mermaid' ? 'Diagram Wizard Pro' : 
                    activeWizard === 'tabs' ? 'Tabbed Content Wizard' : 
                    activeWizard === 'callout' ? 'Callout Wizard' :
                    activeWizard === 'image' ? 'Image Wizard' :
                    activeWizard === 'video' ? 'Video Wizard' :
                    'Folder Structure Builder'}
                 </h3>
               </div>
               <button onClick={() => setActiveWizard(null)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
             </div>
             <div className="p-6">
                {activeWizard === 'props' && <PropsWizard onInsert={insertText} onCancel={() => setActiveWizard(null)} />}
                {activeWizard === 'mermaid' && <MermaidWizard onInsert={insertText} onCancel={() => setActiveWizard(null)} />}
                {activeWizard === 'tabs' && <TabsWizard onInsert={insertText} onCancel={() => setActiveWizard(null)} />}
                {activeWizard === 'folder' && <FolderWizard onInsert={insertText} onCancel={() => setActiveWizard(null)} />}
                {activeWizard === 'callout' && <CalloutWizard onInsert={insertText} onCancel={() => setActiveWizard(null)} />}
                {activeWizard === 'image' && <MediaWizard type="image" onInsert={insertText} onCancel={() => setActiveWizard(null)} onFileUpload={handleFileUpload} />}
                {activeWizard === 'video' && <MediaWizard type="video" onInsert={insertText} onCancel={() => setActiveWizard(null)} onFileUpload={handleFileUpload} />}
             </div>
           </div>
        </div>
      )}

      <header className="flex items-center justify-between px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 z-30 relative">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500"><ArrowLeft className="w-5 h-5" /></button>
          <h1 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
            Editing: <span className="font-mono text-sm bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400">{doc.id}.md</span>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setIsPinned(!isPinned)} className={`p-2 rounded-md transition-colors border ${isPinned ? 'bg-amber-50 border-amber-200 text-amber-600' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400'}`} title="Pin this page">
            <Pin className={`w-4 h-4 ${isPinned ? 'fill-current' : ''}`} />
          </button>
          <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-lg flex text-sm font-medium text-slate-600 dark:text-slate-400 mr-2">
            <button onClick={() => setShowPreview(false)} className={`px-3 py-1.5 rounded-md flex items-center gap-2 transition-all ${!showPreview ? 'bg-white dark:bg-slate-700 shadow-sm text-brand-600 dark:text-brand-400' : 'hover:text-slate-900 dark:hover:text-white'}`}><FileText className="w-4 h-4" /> Write</button>
            <button onClick={() => setShowPreview(true)} className={`px-3 py-1.5 rounded-md flex items-center gap-2 transition-all ${showPreview ? 'bg-white dark:bg-slate-700 shadow-sm text-brand-600 dark:text-brand-400' : 'hover:text-slate-900 dark:hover:text-white'}`}><ArrowLeft className="w-4 h-4 rotate-180" /> Preview</button>
          </div>
          <button onClick={handleSave} disabled={isSaving} className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 font-medium disabled:opacity-70 shadow-lg shadow-brand-500/20">
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <GitPullRequest className="w-4 h-4" />} Save
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
         <div className={`flex-1 flex flex-col ${showPreview ? 'hidden lg:flex lg:border-r border-slate-200 dark:border-slate-800' : ''}`}>
             <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900/50 flex items-center gap-x-1 gap-y-2 flex-wrap">
                <div className="flex items-center gap-0.5 mr-2">
                    <button onClick={() => insertText('**bold**')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" title="Bold"><Bold className="w-4 h-4" /></button>
                    <button onClick={() => insertText('_italic_')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" title="Italic"><Italic className="w-4 h-4" /></button>
                    <button onClick={() => insertText('~~strikethrough~~')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold px-2" title="Strikethrough">S</button>
                    <button onClick={() => insertText('\n> quote\n')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" title="Blockquote"><Quote className="w-4 h-4" /></button>
                </div>
                <div className="w-px h-4 bg-slate-300 dark:bg-slate-700 mx-1 self-center" />
                <div className="flex items-center gap-0.5 mr-2">
                    <button onClick={() => insertText('\n- Item')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" title="Bullet List"><List className="w-4 h-4" /></button>
                    <button onClick={() => insertText('\n1. Item')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" title="Ordered List"><ListOrdered className="w-4 h-4" /></button>
                    <button onClick={() => insertText('[Link Text](https://example.com)')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" title="Hyperlink"><LinkIcon className="w-4 h-4" /></button>
                    <button onClick={() => insertText('\n```typescript\n// code\n```\n')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" title="Code Block"><Code className="w-4 h-4" /></button>
                </div>
                <div className="w-px h-4 bg-slate-300 dark:bg-slate-700 mx-1 self-center" />
                <div className="flex items-center gap-0.5 mr-2">
                    <button onClick={() => setActiveWizard('image')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" title="Insert Image"><ImageIcon className="w-4 h-4" /></button>
                    <button onClick={() => setActiveWizard('video')} className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" title="Insert Video"><Film className="w-4 h-4" /></button>
                </div>
                <div className="w-px h-4 bg-slate-300 dark:bg-slate-700 mx-1 self-center" />
                <div className="flex items-center gap-1.5">
                    <button onClick={() => setActiveWizard('callout')} className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-brand-50 hover:text-brand-600 transition-colors text-xs font-bold" title="Insert Callout">
                        <MessageSquare className="w-3.5 h-3.5" /> Callout
                    </button>
                    <button onClick={() => setActiveWizard('props')} className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-brand-50 hover:text-brand-600 transition-colors text-xs font-bold" title="Insert Props Table">
                        <Table className="w-3.5 h-3.5" /> Props
                    </button>
                    <button onClick={() => setActiveWizard('tabs')} className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-brand-50 hover:text-brand-600 transition-colors text-xs font-bold" title="Insert Tabs">
                        <Layers className="w-3.5 h-3.5" /> Tabs
                    </button>
                    <button onClick={() => setActiveWizard('mermaid')} className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-brand-50 hover:text-brand-600 transition-colors text-xs font-bold" title="Insert Diagram">
                        <Activity className="w-3.5 h-3.5" /> Diagram
                    </button>
                    <button onClick={() => setActiveWizard('folder')} className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-brand-50 hover:text-brand-600 transition-colors text-xs font-bold" title="Insert Folder Tree">
                        <FolderTree className="w-3.5 h-3.5" /> Folder
                    </button>
                </div>
             </div>
             <div className="flex-1 relative">
                 <textarea 
                    ref={textareaRef} 
                    value={markdownContent} 
                    onChange={(e) => setMarkdownContent(e.target.value)} 
                    className="absolute inset-0 w-full h-full p-8 resize-none outline-none font-mono text-sm text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-950 leading-relaxed custom-scrollbar" 
                    placeholder="Start writing markdown..." 
                 />
             </div>
         </div>
         {showPreview && (
            <div className="flex-1 bg-slate-50 dark:bg-slate-900 overflow-y-auto custom-scrollbar p-8">
                <div className="max-w-3xl mx-auto bg-white dark:bg-slate-950 p-12 min-h-full shadow-sm rounded-xl border border-slate-200 dark:border-slate-800">
                    <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-8">{doc.title}</h1>
                    <div className="prose dark:prose-invert prose-slate max-w-none">{renderPreview()}</div>
                </div>
            </div>
         )}
      </div>
    </div>
  );
};
