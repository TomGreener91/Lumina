import React, { useState } from 'react';
import { useWorkspace } from '../../contexts/WorkspaceContext';
import { useAuth } from '../../contexts/AuthContext';
import { X, GitPullRequest, Loader2, CheckCircle2, Info } from 'lucide-react';

interface PublishModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PublishModal: React.FC<PublishModalProps> = ({ isOpen, onClose }) => {
  const { stagedChanges, removeStagedChange, isPublishing, publishAll, clearStaging } = useWorkspace();
  const { user } = useAuth();
  const [commitMessage, setCommitMessage] = useState('Workspace structure update');
  const [publishError, setPublishError] = useState('');
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);
  const [prUrl, setPrUrl] = useState('');
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

  if (!isOpen) return null;

  const handlePublish = async () => {
    setPublishError('');
    try {
      const res = await publishAll(commitMessage, user?.email || 'Authenticated User');
      if (res && res.simulated) {
        setIsSimulated(true);
      } else if (res && res.prUrl) {
        setPrUrl(res.prUrl);
      }
      setPublishSuccess(true);
    } catch (e: any) {
      setPublishError(e.message || 'Failed to publish changes');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl w-full max-w-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/30">
          <div className="flex items-center gap-2">
            <GitPullRequest className="w-5 h-5 text-brand-600" />
            <h3 className="font-bold text-slate-800 dark:text-white">Workspace Staging Area</h3>
          </div>
          <button onClick={onClose} disabled={isPublishing} className="text-slate-400 hover:text-slate-600 disabled:opacity-50">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-6">
          {publishError && (
            <div className="p-4 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
              {publishError}
            </div>
          )}
          {isDemoMode && !publishSuccess && (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 text-sm rounded-lg border border-amber-200 dark:border-amber-800/50 flex items-start gap-2.5">
              <Info className="w-4 h-4 mt-0.5 shrink-0" />
              <span>Demo Mode is active. You can edit and stage changes, but publishing is simulated and will not create a GitHub pull request.</span>
            </div>
          )}
          {publishSuccess ? (
            <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                {isSimulated ? 'Demo Mode — Publish Simulated' : 'Publish Successful!'}
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                {isSimulated
                  ? 'In live production, this would submit a pull request to GitHub with your staged changes.'
                  : 'Your combined pull request has been created on GitHub.'}
              </p>
              {!isSimulated && prUrl && (
                <a href={prUrl} target="_blank" rel="noopener noreferrer" className="text-brand-600 font-semibold hover:underline mt-2 inline-block">
                  View Pull Request on GitHub
                </a>
              )}
            </div>
          ) : (
            <>
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-3 flex items-center justify-between">
                  <span>Pending Changes ({stagedChanges.length})</span>
                  <button onClick={clearStaging} className="text-xs text-red-500 font-normal hover:underline">Clear All</button>
                </h4>
                {stagedChanges.length === 0 ? (
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg text-slate-500 text-sm text-center">
                    No pending changes.
                  </div>
                ) : (
                  <ul className="border border-slate-200 dark:border-slate-800 rounded-lg divide-y divide-slate-100 dark:divide-slate-800 max-h-64 overflow-y-auto">
                    {stagedChanges.map((change) => (
                      <li key={change.id} className="p-3 flex justify-between items-center text-sm group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <div className="flex flex-col">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {change.type.replace('_', ' ')}
                          </span>
                          <span className="text-xs text-slate-500 font-mono mt-0.5">
                            {change.path} {change.newPath ? ` ➔ ${change.newPath}` : ''}
                          </span>
                        </div>
                        <button onClick={() => removeStagedChange(change.id)} className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <X className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {stagedChanges.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Commit Message</label>
                    <textarea value={commitMessage} onChange={e => setCommitMessage(e.target.value)} disabled={isPublishing} placeholder="Briefly describe your bulk changes..." className="w-full px-4 py-2 text-sm border rounded-lg dark:bg-slate-900 dark:border-slate-700 dark:text-white h-20 resize-none outline-none focus:border-brand-500 disabled:opacity-50" />
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {!publishSuccess && (
          <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-3 bg-slate-50 dark:bg-slate-950/30">
            <button onClick={onClose} disabled={isPublishing} className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 disabled:opacity-50 transition-colors">
              Continue Editing
            </button>
            <button 
              onClick={handlePublish} 
              disabled={isPublishing || stagedChanges.length === 0} 
              className="px-6 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-lg text-sm font-bold shadow-sm transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isPublishing && <Loader2 className="w-4 h-4 animate-spin" />}
              Publish to GitHub
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
