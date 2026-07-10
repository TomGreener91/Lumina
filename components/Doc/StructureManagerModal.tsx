import React, { useState, useEffect } from 'react';
import { DocService } from '../../services/DocService';
import { useWorkspace } from '../../contexts/WorkspaceContext';
import { NavItem } from '../../types';
import { FolderPlus, FilePlus, X, Loader2, ArrowRightLeft, Folder } from 'lucide-react';
import { patchNavigationTree } from '../../utils/treePatcher';

interface StructureManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: () => void; // Trigger sidebar refresh
}

export const StructureManagerModal: React.FC<StructureManagerModalProps> = ({ isOpen, onClose, onUpdate }) => {
  const { stageChange, stagedChanges } = useWorkspace();
  const [activeTab, setActiveTab] = useState<'create' | 'move'>('create');
  const [isLoading, setIsLoading] = useState(false);
  const [tree, setTree] = useState<NavItem[]>([]);
  
  // Create Form State
  const [createType, setCreateType] = useState<'file' | 'folder'>('file');
  const [newTitle, setNewTitle] = useState('');
  const [createParent, setCreateParent] = useState<string>('root');

  // Move Form State
  const [moveItem, setMoveItem] = useState<string>('');
  const [moveTarget, setMoveTarget] = useState<string>('root');

  useEffect(() => {
    if (isOpen) {
        // Load tree for selectors and patch with staged changes
        DocService.getNavigationTree().then(baseTree => {
           setTree(patchNavigationTree(baseTree, stagedChanges));
        });
    }
  }, [isOpen, stagedChanges]);

  const handleCreate = async (e: React.FormEvent) => {
      e.preventDefault();
      setIsLoading(true);
      try {
          const safeTitle = newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          let newPath = createParent === 'root' ? safeTitle : `${createParent}/${safeTitle}`;
          if (createType === 'file') newPath += '.md';
          else newPath += '/folder.md';
          
          stageChange({
            type: createType === 'file' ? 'CREATE_FILE' : 'CREATE_FOLDER',
            path: newPath,
            content: `---\ntitle: ${newTitle}\nid: ${safeTitle}\n---\n\nNew ${createType} content here.`,
          });
          onUpdate();
          onClose();
          setNewTitle('');
      } catch (err) {
          console.error(err);
      } finally {
          setIsLoading(false);
      }
  };

  const handleMove = async (e: React.FormEvent) => {
      e.preventDefault();
      if (!moveItem) return;
      setIsLoading(true);
      try {
          const itemName = moveItem.split('/').pop() || moveItem;
          const newPath = moveTarget === 'root' ? itemName : `${moveTarget}/${itemName}`;
          
          let contentToPreserve = undefined;
          const docId = moveItem.replace(/\.md$/, '').replace(/\/folder$/, '');
          const existingDoc = await DocService.getDoc(docId);
          if (existingDoc && existingDoc.rawContent) {
              contentToPreserve = existingDoc.rawContent;
          }
          
          stageChange({
            type: 'MOVE_ITEM',
            path: moveItem,
            newPath: newPath,
            content: contentToPreserve
          });
          
          onUpdate();
          onClose();
      } catch (err) {
          console.error(err);
      } finally {
          setIsLoading(false);
      }
  };

  // Helper to render folder options recursively
  const renderFolderOptions = (items: NavItem[], depth = 0) => {
      return items.map(item => {
          if (item.children) {
              return (
                  <React.Fragment key={item.dirPath || item.path}>
                      <option value={item.dirPath}>
                          {'\u00A0'.repeat(depth * 4)}📂 {item.title}
                      </option>
                      {renderFolderOptions(item.children, depth + 1)}
                  </React.Fragment>
              );
          }
          return null;
      });
  };

  // Helper to render all items for "Move Item" source selector
  const renderAllItems = (items: NavItem[], depth = 0) => {
      return items.map(item => (
          <React.Fragment key={item.dirPath || item.filePath || item.path}>
              <option value={item.children ? item.dirPath : item.filePath}>
                  {'\u00A0'.repeat(depth * 4)}{item.children ? '📂' : '📄'} {item.title}
              </option>
              {item.children && renderAllItems(item.children, depth + 1)}
          </React.Fragment>
      ));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
           <h3 className="font-semibold text-slate-800">Manage Structure</h3>
           <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
               <X className="w-5 h-5" />
           </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200">
            <button 
                onClick={() => setActiveTab('create')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'create' ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
            >
                <FilePlus className="w-4 h-4" /> Create New
            </button>
            <button 
                onClick={() => setActiveTab('move')}
                className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 ${activeTab === 'move' ? 'text-brand-600 border-b-2 border-brand-600 bg-brand-50/50' : 'text-slate-500 hover:bg-slate-50'}`}
            >
                <ArrowRightLeft className="w-4 h-4" /> Move Item
            </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
            {activeTab === 'create' ? (
                <form onSubmit={handleCreate} className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Item Type</label>
                        <div className="flex gap-4">
                            <label className={`flex-1 border rounded-lg p-3 flex items-center gap-3 cursor-pointer transition-all ${createType === 'file' ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500' : 'border-slate-200 hover:border-slate-300'}`}>
                                <input type="radio" name="type" value="file" checked={createType === 'file'} onChange={() => setCreateType('file')} className="hidden" />
                                <div className="p-1.5 bg-white rounded shadow-sm border border-slate-100 text-brand-600"><FilePlus className="w-5 h-5" /></div>
                                <span className="text-sm font-medium text-slate-700">Page</span>
                            </label>
                            <label className={`flex-1 border rounded-lg p-3 flex items-center gap-3 cursor-pointer transition-all ${createType === 'folder' ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500' : 'border-slate-200 hover:border-slate-300'}`}>
                                <input type="radio" name="type" value="folder" checked={createType === 'folder'} onChange={() => setCreateType('folder')} className="hidden" />
                                <div className="p-1.5 bg-white rounded shadow-sm border border-slate-100 text-brand-600"><FolderPlus className="w-5 h-5" /></div>
                                <span className="text-sm font-medium text-slate-700">Folder</span>
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Title</label>
                        <input 
                            type="text" 
                            required
                            value={newTitle}
                            onChange={e => setNewTitle(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                            placeholder={createType === 'file' ? "e.g., Advanced Configuration" : "e.g., API Reference"}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Parent Location</label>
                        <div className="relative">
                            <select 
                                value={createParent}
                                onChange={e => setCreateParent(e.target.value)}
                                className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none appearance-none bg-white"
                            >
                                <option value="root">/ (Root)</option>
                                {renderFolderOptions(tree)}
                            </select>
                            <Folder className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 mt-4"
                    >
                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Item'}
                    </button>
                </form>
            ) : (
                <form onSubmit={handleMove} className="space-y-4">
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 mb-4">
                        Moving items changes their permalink. In a real system, this would create a redirect.
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Item to Move</label>
                        <select 
                            value={moveItem}
                            onChange={e => setMoveItem(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none bg-white"
                        >
                            <option value="">Select item...</option>
                            {renderAllItems(tree)}
                        </select>
                    </div>

                    <div className="flex justify-center">
                        <ArrowRightLeft className="w-5 h-5 text-slate-300 transform rotate-90" />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">New Parent</label>
                        <select 
                            value={moveTarget}
                            onChange={e => setMoveTarget(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none bg-white"
                        >
                            <option value="root">/ (Root)</option>
                            {renderFolderOptions(tree)}
                        </select>
                    </div>

                    <button 
                        type="submit" 
                        disabled={isLoading || !moveItem}
                        className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
                    >
                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Move Item'}
                    </button>
                </form>
            )}
        </div>
      </div>
    </div>
  );
};