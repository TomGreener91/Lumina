<template>
  <div class="space-y-6">
    <div class="grid grid-cols-5 gap-3">
      <button
        v-for="t in TYPES"
        :key="t.id"
        type="button"
        class="flex flex-col items-center gap-2 rounded-xl border-2 p-3 transition-all"
        :class="
          type === t.id
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
            : 'border-slate-100 hover:border-slate-200 dark:border-slate-800'
        "
        @click="type = t.id"
      >
        <component
          :is="t.icon"
          class="h-5 w-5"
          :class="type === t.id ? 'text-primary-600' : 'text-slate-400'"
        />
        <span class="text-[10px] font-bold tracking-widest text-slate-500 uppercase">{{
          t.label
        }}</span>
      </button>
    </div>
    <div>
      <label
        :for="messageId"
        class="mb-2 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
        >Message</label
      >
      <textarea
        :id="messageId"
        v-model="message"
        placeholder="Enter the callout content..."
        class="focus:ring-primary-500/20 h-32 w-full rounded-xl border p-4 text-sm outline-none focus:ring-2 dark:border-slate-700 dark:bg-slate-900"
      />
    </div>
    <div class="flex justify-end gap-3 border-t pt-4 dark:border-slate-800">
      <button type="button" class="px-4 py-2 text-sm text-slate-500" @click="emit('cancel')">
        Cancel
      </button>
      <button
        type="button"
        class="bg-primary-600 rounded-lg px-6 py-2 text-sm font-bold text-white shadow-md"
        @click="emit('insert', `\n> [!${type}]\n> ${message.replace(/\n/g, '\n> ')}\n`)"
      >
        Insert Callout
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, useId } from 'vue';
  import { AlertCircle, AlertTriangle, Info, Lightbulb, Sparkles } from 'lucide-vue-next';

  const emit = defineEmits<{ insert: [markdown: string]; cancel: [] }>();

  const TYPES = [
    { id: 'NOTE', icon: Info, label: 'Note' },
    { id: 'TIP', icon: Lightbulb, label: 'Tip' },
    { id: 'IMPORTANT', icon: Sparkles, label: 'Important' },
    { id: 'WARNING', icon: AlertTriangle, label: 'Warning' },
    { id: 'CAUTION', icon: AlertCircle, label: 'Caution' },
  ];

  const messageId = useId();
  const type = ref('NOTE');
  const message = ref('');
</script>
