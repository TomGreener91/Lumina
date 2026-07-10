import React, { createContext, useContext, useState, useEffect } from 'react';
import { DocService } from '../services/DocService';

export type ChangeType = 'CREATE_FILE' | 'UPDATE_FILE' | 'DELETE_FILE' | 'CREATE_FOLDER' | 'DELETE_FOLDER' | 'MOVE_ITEM';

export interface PendingChange {
  id: string;
  type: ChangeType;
  path: string; // The file/folder path (e.g. "lumina-guide/new-folder")
  newPath?: string;
  content?: string;
  assetsData?: { name: string; content: string }[];
  metadata?: any;
  timestamp: number;
}

interface WorkspaceContextType {
  stagedChanges: PendingChange[];
  stageChange: (change: Omit<PendingChange, 'id' | 'timestamp'>) => void;
  removeStagedChange: (id: string) => void;
  clearStaging: () => void;
  isPublishing: boolean;
  publishAll: (commitMessage: string, authorName?: string) => Promise<any>;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stagedChanges, setStagedChanges] = useState<PendingChange[]>([]);
  const [isPublishing, setIsPublishing] = useState(false);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('lumina_staged_changes');
    if (saved) {
      try {
        setStagedChanges(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse staged changes', e);
      }
    }
  }, []);

  // Save to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('lumina_staged_changes', JSON.stringify(stagedChanges));
  }, [stagedChanges]);

  const stageChange = (change: Omit<PendingChange, 'id' | 'timestamp'>) => {
    setStagedChanges(prev => {
      const normalize = (p?: string) => p?.replace(/\\/g, '/') || '';
      const cPath = normalize(change.path);
      const cNewPath = normalize(change.newPath);

      if (change.type === 'UPDATE_FILE') {
        const createIdx = prev.findIndex(c => normalize(c.path) === cPath && c.type === 'CREATE_FILE');
        if (createIdx >= 0) {
          const newChanges = [...prev];
          newChanges[createIdx] = { ...newChanges[createIdx], ...change, type: 'CREATE_FILE', timestamp: Date.now() };
          return newChanges;
        }

        const moveIdx = prev.findIndex(c => normalize(c.newPath) === cPath && c.type === 'MOVE_ITEM');
        if (moveIdx >= 0) {
          const newChanges = [...prev];
          newChanges[moveIdx] = { ...newChanges[moveIdx], content: change.content, assetsData: change.assetsData, timestamp: Date.now() };
          return newChanges;
        }

        const existingIdx = prev.findIndex(c => normalize(c.path) === cPath && c.type === 'UPDATE_FILE');
        if (existingIdx >= 0) {
          const newChanges = [...prev];
          newChanges[existingIdx] = { ...newChanges[existingIdx], ...change, timestamp: Date.now() };
          return newChanges;
        }
      } else if (change.type === 'MOVE_ITEM') {
        const createIdx = prev.findIndex(c => normalize(c.path) === cPath && c.type === 'CREATE_FILE');
        if (createIdx >= 0) {
          const newChanges = [...prev];
          newChanges[createIdx] = { ...newChanges[createIdx], path: change.newPath!, timestamp: Date.now() };
          return newChanges;
        }

        const updateIdx = prev.findIndex(c => normalize(c.path) === cPath && c.type === 'UPDATE_FILE');
        if (updateIdx >= 0) {
          const newChanges = [...prev];
          const oldUpdate = newChanges.splice(updateIdx, 1)[0];
          return [...newChanges, { ...change, content: oldUpdate.content, assetsData: oldUpdate.assetsData, id: oldUpdate.id, timestamp: Date.now() }];
        }

        const moveIdx = prev.findIndex(c => normalize(c.newPath) === cPath && c.type === 'MOVE_ITEM');
        if (moveIdx >= 0) {
          const newChanges = [...prev];
          newChanges[moveIdx] = { ...newChanges[moveIdx], newPath: change.newPath, timestamp: Date.now() };
          return newChanges;
        }
      }

      return [...prev, { ...change, id: Date.now().toString() + Math.random().toString(36).substring(7), timestamp: Date.now() }];
    });
  };

  const removeStagedChange = (id: string) => {
    setStagedChanges(prev => prev.filter(c => c.id !== id));
  };

  const clearStaging = () => {
    setStagedChanges([]);
  };

  const publishAll = async (commitMessage: string, authorName?: string) => {
    if (stagedChanges.length === 0) return;
    setIsPublishing(true);
    
    try {
      // Map pending changes to what submit-pr expects
      const payloadChanges = stagedChanges.map(change => {
        return {
          type: change.type,
          path: change.path.replace(/\\/g, '/'),
          newPath: change.newPath ? change.newPath.replace(/\\/g, '/') : undefined,
          content: change.content,
          metadata: change.metadata
        };
      });

      // Aggregate all assets
      const allAssets = stagedChanges.flatMap(c => c.assetsData || []);

      const response = await fetch('/.netlify/functions/submit-pr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          changes: payloadChanges,
          assetsData: allAssets,
          commitMessage,
          authorName
        })
      });

      if (!response.ok) {
        throw new Error('Failed to publish changes');
      }

      const result = await response.json();
      clearStaging();
      return result;
    } catch (e) {
      console.error(e);
      throw e;
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <WorkspaceContext.Provider value={{ stagedChanges, stageChange, removeStagedChange, clearStaging, isPublishing, publishAll }}>
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (context === undefined) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
};
