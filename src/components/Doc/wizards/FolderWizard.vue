<template>
  <div class="space-y-4">
    <div class="custom-scrollbar max-h-[400px] space-y-2 overflow-y-auto pe-2">
      <div v-for="item in items" :key="item.id" class="group flex items-center gap-2">
        <div class="flex items-center gap-1">
          <button
            type="button"
            aria-label="Outdent"
            class="rounded p-1 text-slate-400 hover:bg-slate-100"
            @click="changeDepth(item, -1)"
          >
            <ChevronLeft class="h-3.5 w-3.5" />
          </button>
          <div class="w-8 text-center text-[10px] font-bold text-slate-300">{{ item.depth }}</div>
          <button
            type="button"
            aria-label="Indent"
            class="rounded p-1 text-slate-400 hover:bg-slate-100"
            @click="changeDepth(item, 1)"
          >
            <ChevronRight class="h-3.5 w-3.5" />
          </button>
        </div>
        <button
          type="button"
          :aria-label="item.type === 'folder' ? 'Change to file' : 'Change to folder'"
          class="rounded-lg p-2 transition-colors"
          :class="
            item.type === 'folder' ? 'bg-primary-50 text-primary-600' : 'bg-slate-50 text-slate-400'
          "
          @click="item.type = item.type === 'folder' ? 'file' : 'folder'"
        >
          <Folder v-if="item.type === 'folder'" class="h-4 w-4" />
          <File v-else class="h-4 w-4" />
        </button>
        <input
          v-model="item.name"
          aria-label="Name"
          class="focus:border-primary-500 flex-1 border-b border-transparent bg-transparent px-3 py-1.5 text-sm outline-none"
        />
        <button
          type="button"
          aria-label="Remove item"
          class="rounded p-1.5 text-rose-500 opacity-0 transition-all group-hover:opacity-100 hover:bg-rose-50"
          @click="items = items.filter((i) => i.id !== item.id)"
        >
          <Trash2 class="h-4 w-4" />
        </button>
      </div>
    </div>
    <button
      type="button"
      class="text-primary-600 bg-primary-50 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold"
      @click="addItem"
    >
      <Plus class="h-3 w-3" /> Add Item
    </button>
    <WizardActions label="Insert Tree" @confirm="handleConfirm" @cancel="emit('cancel')" />
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { ChevronLeft, ChevronRight, File, Folder, Plus, Trash2 } from 'lucide-vue-next';
  import WizardActions from './WizardActions.vue';

  interface TreeItem {
    id: string;
    name: string;
    type: 'file' | 'folder';
    depth: number;
  }

  const emit = defineEmits<{ insert: [markdown: string]; cancel: [] }>();

  const items = ref<TreeItem[]>([
    { id: '1', name: 'src', type: 'folder', depth: 0 },
    { id: '2', name: 'App.tsx', type: 'file', depth: 1 },
  ]);

  const addItem = () => {
    items.value.push({ id: Math.random().toString(), name: 'new-item', type: 'file', depth: 0 });
  };

  const changeDepth = (item: TreeItem, delta: number) => {
    item.depth = Math.max(0, Math.min(5, item.depth + delta));
  };

  const handleConfirm = () => {
    const md = items.value
      .map((i) => `${'  '.repeat(i.depth)}${i.name}${i.type === 'folder' ? '/' : ''}`)
      .join('\n');
    emit('insert', `\n\`\`\`folder\n${md}\n\`\`\`\n`);
  };
</script>
