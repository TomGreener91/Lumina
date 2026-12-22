<template>
  <div class="space-y-4">
    <div class="custom-scrollbar max-h-[400px] space-y-4 overflow-y-auto pe-2">
      <div
        v-for="(tab, idx) in tabs"
        :key="idx"
        class="group relative space-y-3 rounded-xl border border-slate-100 p-4 dark:border-slate-800"
      >
        <button
          type="button"
          aria-label="Remove tab"
          class="absolute end-2 top-2 p-1 text-rose-500 opacity-0 transition-opacity group-hover:opacity-100"
          @click="tabs.splice(idx, 1)"
        >
          <Trash2 class="h-4 w-4" />
        </button>
        <div class="mt-3">
          <label
            :for="`${formId}-${idx}-title`"
            class="mb-1 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
            >Tab Title</label
          >
          <input
            :id="`${formId}-${idx}-title`"
            v-model="tab.title"
            class="w-full rounded border px-3 py-1.5 text-xs font-bold dark:bg-slate-900"
          />
        </div>
        <div>
          <label
            :for="`${formId}-${idx}-content`"
            class="mb-1 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
            >Content</label
          >
          <textarea
            :id="`${formId}-${idx}-content`"
            v-model="tab.content"
            class="h-24 w-full rounded border px-3 py-1.5 text-xs dark:bg-slate-900"
            placeholder="Tab content (markdown allowed)..."
          />
        </div>
      </div>
    </div>
    <button
      type="button"
      class="text-primary-600 bg-primary-50 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold"
      @click="tabs.push({ title: `Tab ${tabs.length + 1}`, content: '' })"
    >
      <Plus class="h-3 w-3" /> Add Tab
    </button>
    <WizardActions label="Insert Tabs" @confirm="handleConfirm" @cancel="emit('cancel')" />
  </div>
</template>

<script setup lang="ts">
  import { ref, useId } from 'vue';
  import { Plus, Trash2 } from 'lucide-vue-next';
  import WizardActions from './WizardActions.vue';

  const emit = defineEmits<{ insert: [markdown: string]; cancel: [] }>();

  const formId = useId();
  const tabs = ref([{ title: 'Tab 1', content: 'Content for tab 1' }]);

  const handleConfirm = () => {
    const md = tabs.value.map((t) => `[${t.title}]\n${t.content}`).join('\n');
    emit('insert', `\n\`\`\`tabs\n${md}\n\`\`\`\n`);
  };
</script>
