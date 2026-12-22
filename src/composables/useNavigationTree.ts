import { computed } from 'vue';
import { navigationTree as baseNavigationTree } from '@data/navigation';
import { useWorkspaceStore } from '@/stores/workspace.store';
import { patchNavigationTree } from '@/utils/treePatcher';

/** Navigation tree including staged, unpublished changes. */
export function useNavigationTree() {
  const workspace = useWorkspaceStore();
  return computed(() => patchNavigationTree(baseNavigationTree, workspace.stagedChanges));
}
