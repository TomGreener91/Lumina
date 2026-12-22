<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
  >
    <div
      class="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
    >
      <div
        class="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4"
      >
        <h3 class="font-semibold text-slate-800">Manage Structure</h3>
        <button
          type="button"
          aria-label="Close"
          class="text-slate-400 hover:text-slate-600"
          @click="emit('close')"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="flex border-b border-slate-200">
        <button
          type="button"
          class="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium"
          :class="activeTab === 'create' ? ACTIVE_TAB : INACTIVE_TAB"
          @click="activeTab = 'create'"
        >
          <FilePlus class="h-4 w-4" /> Create New
        </button>
        <button
          type="button"
          class="flex flex-1 items-center justify-center gap-2 py-3 text-sm font-medium"
          :class="activeTab === 'move' ? ACTIVE_TAB : INACTIVE_TAB"
          @click="activeTab = 'move'"
        >
          <ArrowRightLeft class="h-4 w-4" /> Move Item
        </button>
      </div>

      <div class="overflow-y-auto p-6">
        <form v-if="activeTab === 'create'" class="space-y-4" @submit.prevent="handleCreate">
          <div>
            <p class="mb-2 block text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Item Type
            </p>
            <div class="flex gap-4">
              <label
                v-for="option in TYPE_OPTIONS"
                :key="option.value"
                :for="`${formId}-${option.value}`"
                class="flex flex-1 cursor-pointer items-center gap-3 rounded-lg border p-3 transition-all"
                :class="
                  createType === option.value
                    ? 'border-primary-500 bg-primary-50 ring-primary-500 ring-1'
                    : 'border-slate-200 hover:border-slate-300'
                "
              >
                <input
                  :id="`${formId}-${option.value}`"
                  v-model="createType"
                  type="radio"
                  name="type"
                  :value="option.value"
                  class="sr-only"
                />
                <div
                  class="text-primary-600 rounded border border-slate-100 bg-white p-1.5 shadow-sm"
                >
                  <component :is="option.icon" class="h-5 w-5" />
                </div>
                <span class="text-sm font-medium text-slate-700">{{ option.label }}</span>
              </label>
            </div>
          </div>

          <div>
            <label :for="`${formId}-title`" :class="LABEL">Title</label>
            <input
              :id="`${formId}-title`"
              v-model="newTitle"
              type="text"
              required
              class="focus:ring-primary-500 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-transparent focus:ring-2"
              :placeholder="
                createType === 'file' ? 'e.g., Advanced Configuration' : 'e.g., API Reference'
              "
            />
          </div>

          <div>
            <label :for="`${formId}-parent`" :class="LABEL">Parent Location</label>
            <div class="relative">
              <select
                :id="`${formId}-parent`"
                v-model="createParent"
                class="focus:ring-primary-500 w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 ps-9 pe-3 outline-none focus:ring-2"
              >
                <option value="root">/ (Root)</option>
                <option v-for="folder in folderOptions" :key="folder.key" :value="folder.value">
                  {{ folder.label }}
                </option>
              </select>
              <Folder class="absolute start-3 top-2.5 h-4 w-4 text-slate-400" />
            </div>
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="bg-primary-600 hover:bg-primary-700 mt-4 flex w-full items-center justify-center gap-2 rounded-lg py-2.5 font-medium text-white transition-colors"
          >
            <Loader2 v-if="isLoading" class="h-4 w-4 animate-spin" />
            <template v-else>Create Item</template>
          </button>
        </form>

        <form v-else class="space-y-4" @submit.prevent="handleMove">
          <div
            class="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800"
          >
            Moving items changes their permalink. In a real system, this would create a redirect.
          </div>

          <div>
            <label :for="`${formId}-item`" :class="LABEL">Item to Move</label>
            <select :id="`${formId}-item`" v-model="moveItem" :class="SELECT">
              <option value="">Select item...</option>
              <option v-for="item in itemOptions" :key="item.key" :value="item.value">
                {{ item.label }}
              </option>
            </select>
          </div>

          <div class="flex justify-center">
            <ArrowRightLeft class="h-5 w-5 rotate-90 transform text-slate-300" />
          </div>

          <div>
            <label :for="`${formId}-target`" :class="LABEL">New Parent</label>
            <select :id="`${formId}-target`" v-model="moveTarget" :class="SELECT">
              <option value="root">/ (Root)</option>
              <option v-for="folder in folderOptions" :key="folder.key" :value="folder.value">
                {{ folder.label }}
              </option>
            </select>
          </div>

          <button
            type="submit"
            :disabled="isLoading || !moveItem"
            class="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-800 py-2.5 font-medium text-white transition-colors hover:bg-slate-900 disabled:opacity-50"
          >
            <Loader2 v-if="isLoading" class="h-4 w-4 animate-spin" />
            <template v-else>Move Item</template>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref, useId } from 'vue';
  import { ArrowRightLeft, FilePlus, Folder, FolderPlus, Loader2, X } from 'lucide-vue-next';
  import { DocService } from '@/services/doc.service';
  import { useWorkspaceStore } from '@/stores/workspace.store';
  import { logger } from '@/utils/logger';
  import { folderSelectOptions, itemSelectOptions } from '@/utils/treeOptions';
  import { patchNavigationTree } from '@/utils/treePatcher';

  defineProps<{ isOpen: boolean }>();
  const emit = defineEmits<{ close: [] }>();

  const ACTIVE_TAB = 'text-primary-600 border-b-2 border-primary-600 bg-primary-50/50';
  const INACTIVE_TAB = 'text-slate-500 hover:bg-slate-50';
  const LABEL = 'block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1';
  const SELECT =
    'w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white';
  const TYPE_OPTIONS = [
    { value: 'file', label: 'Page', icon: FilePlus },
    { value: 'folder', label: 'Folder', icon: FolderPlus },
  ] as const;

  const workspace = useWorkspaceStore();
  const formId = useId();

  const activeTab = ref<'create' | 'move'>('create');
  const isLoading = ref(false);
  const createType = ref<'file' | 'folder'>('file');
  const newTitle = ref('');
  const createParent = ref('root');
  const moveItem = ref('');
  const moveTarget = ref('root');

  const tree = computed(() =>
    patchNavigationTree(DocService.getNavigationTree(), workspace.stagedChanges),
  );
  const folderOptions = computed(() => folderSelectOptions(tree.value));
  const itemOptions = computed(() => itemSelectOptions(tree.value));

  const handleCreate = () => {
    const safeTitle = newTitle.value.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const base = createParent.value === 'root' ? safeTitle : `${createParent.value}/${safeTitle}`;

    workspace.stageChange({
      type: createType.value === 'file' ? 'CREATE_FILE' : 'CREATE_FOLDER',
      path: createType.value === 'file' ? `${base}.md` : `${base}/folder.md`,
      content: `---\ntitle: ${newTitle.value}\nid: ${safeTitle}\n---\n\nNew ${createType.value} content here.`,
    });
    emit('close');
    newTitle.value = '';
  };

  const handleMove = async () => {
    if (!moveItem.value) return;
    isLoading.value = true;
    try {
      const itemName = moveItem.value.split('/').pop() || moveItem.value;
      const newPath = moveTarget.value === 'root' ? itemName : `${moveTarget.value}/${itemName}`;
      const docId = moveItem.value.replace(/\.md$/, '').replace(/\/folder$/, '');
      const existing = await DocService.getDoc(docId);

      workspace.stageChange({
        type: 'MOVE_ITEM',
        path: moveItem.value,
        newPath,
        content: existing?.rawContent || undefined,
      });
      emit('close');
    } catch (err) {
      logger.error('Failed to move item', err);
    } finally {
      isLoading.value = false;
    }
  };
</script>
