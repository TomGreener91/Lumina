import { ref, watch } from 'vue';
import { defineStore } from 'pinia';
import { httpsCallable } from 'firebase/functions';
import { functions } from '@/services/firebase.service';
import type { PendingChange, PublishResult } from '@/types';
import { logger } from '@/utils/logger';

const STORAGE_KEY = 'lumina_staged_changes';

type NewChange = Omit<PendingChange, 'id' | 'timestamp'>;

/** Folds a new change into the staged list so one file never has two conflicting entries. */
export function mergeStagedChange(prev: PendingChange[], change: NewChange): PendingChange[] {
  const normalize = (p?: string) => p?.replace(/\\/g, '/') || '';
  const cPath = normalize(change.path);

  if (change.type === 'UPDATE_FILE') {
    const createIdx = prev.findIndex(
      (c) => normalize(c.path) === cPath && c.type === 'CREATE_FILE',
    );
    if (createIdx >= 0) {
      const newChanges = [...prev];
      newChanges[createIdx] = {
        ...newChanges[createIdx],
        ...change,
        type: 'CREATE_FILE',
        timestamp: Date.now(),
      };
      return newChanges;
    }

    const moveIdx = prev.findIndex((c) => normalize(c.newPath) === cPath && c.type === 'MOVE_ITEM');
    if (moveIdx >= 0) {
      const newChanges = [...prev];
      newChanges[moveIdx] = {
        ...newChanges[moveIdx],
        content: change.content,
        assetsData: change.assetsData,
        timestamp: Date.now(),
      };
      return newChanges;
    }

    const existingIdx = prev.findIndex(
      (c) => normalize(c.path) === cPath && c.type === 'UPDATE_FILE',
    );
    if (existingIdx >= 0) {
      const newChanges = [...prev];
      newChanges[existingIdx] = { ...newChanges[existingIdx], ...change, timestamp: Date.now() };
      return newChanges;
    }
  } else if (change.type === 'MOVE_ITEM') {
    const createIdx = prev.findIndex(
      (c) => normalize(c.path) === cPath && c.type === 'CREATE_FILE',
    );
    if (createIdx >= 0) {
      const newChanges = [...prev];
      newChanges[createIdx] = {
        ...newChanges[createIdx],
        path: change.newPath!,
        timestamp: Date.now(),
      };
      return newChanges;
    }

    const updateIdx = prev.findIndex(
      (c) => normalize(c.path) === cPath && c.type === 'UPDATE_FILE',
    );
    if (updateIdx >= 0) {
      const newChanges = [...prev];
      const oldUpdate = newChanges.splice(updateIdx, 1)[0];
      return [
        ...newChanges,
        {
          ...change,
          content: oldUpdate.content,
          assetsData: oldUpdate.assetsData,
          id: oldUpdate.id,
          timestamp: Date.now(),
        },
      ];
    }

    const moveIdx = prev.findIndex((c) => normalize(c.newPath) === cPath && c.type === 'MOVE_ITEM');
    if (moveIdx >= 0) {
      const newChanges = [...prev];
      newChanges[moveIdx] = {
        ...newChanges[moveIdx],
        newPath: change.newPath,
        timestamp: Date.now(),
      };
      return newChanges;
    }
  }

  return [
    ...prev,
    {
      ...change,
      id: Date.now().toString() + Math.random().toString(36).substring(7),
      timestamp: Date.now(),
    },
  ];
}

const loadStaged = (): PendingChange[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as PendingChange[];
  } catch (e) {
    logger.error('Failed to parse staged changes', e);
    return [];
  }
};

export const useWorkspaceStore = defineStore('workspace', () => {
  const stagedChanges = ref<PendingChange[]>(loadStaged());
  const isPublishing = ref(false);

  watch(stagedChanges, (changes) => localStorage.setItem(STORAGE_KEY, JSON.stringify(changes)), {
    deep: true,
  });

  /** Stages an edit locally until it is published. */
  const stageChange = (change: NewChange) => {
    stagedChanges.value = mergeStagedChange(stagedChanges.value, change);
  };

  /** Drops one staged change. */
  const removeStagedChange = (id: string) => {
    stagedChanges.value = stagedChanges.value.filter((c) => c.id !== id);
  };

  /** Drops every staged change. */
  const clearStaging = () => {
    stagedChanges.value = [];
  };

  /** Sends all staged changes to the submitpr function as one pull request. */
  const publishAll = async (
    commitMessage: string,
    authorName?: string,
  ): Promise<PublishResult | undefined> => {
    if (stagedChanges.value.length === 0) return undefined;
    isPublishing.value = true;

    try {
      if (import.meta.env.VITE_DEMO_MODE === 'true') {
        clearStaging();
        return { simulated: true };
      }

      // Map pending changes to what submit-pr expects
      const changes = stagedChanges.value.map((change) => ({
        type: change.type,
        path: change.path.replace(/\\/g, '/'),
        newPath: change.newPath ? change.newPath.replace(/\\/g, '/') : undefined,
        content: change.content,
        metadata: change.metadata,
      }));

      // Aggregate all assets
      const assetsData = stagedChanges.value.flatMap((c) => c.assetsData || []);

      const submitpr = httpsCallable<unknown, PublishResult>(functions, 'submitpr');
      const response = await submitpr({ changes, assetsData, commitMessage, authorName });
      clearStaging();
      return response.data;
    } finally {
      isPublishing.value = false;
    }
  };

  return { stagedChanges, isPublishing, stageChange, removeStagedChange, clearStaging, publishAll };
});
