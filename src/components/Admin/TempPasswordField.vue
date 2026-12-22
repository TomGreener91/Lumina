<template>
  <div class="flex items-center gap-2">
    <div class="relative flex-1">
      <input
        v-model="value"
        :type="visible ? 'text' : 'password'"
        aria-label="Temporary password"
        required
        minlength="8"
        class="focus:ring-brand-500/40 focus:border-brand-500 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 pe-10 font-mono text-sm text-slate-900 focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
      />
      <button
        type="button"
        class="absolute inset-y-0 end-0 flex items-center pe-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
        :aria-label="visible ? 'Hide password' : 'Show password'"
        @click="visible = !visible"
      >
        <EyeOff v-if="visible" class="h-4 w-4" />
        <Eye v-else class="h-4 w-4" />
      </button>
    </div>
    <button
      type="button"
      class="rounded-lg border border-slate-300 p-2.5 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
      title="Copy temporary password"
      @click="emit('copy')"
    >
      <Check v-if="copied" class="h-4 w-4 text-emerald-500" />
      <Copy v-else class="h-4 w-4" />
    </button>
  </div>
</template>

<script setup lang="ts">
  import { Check, Copy, Eye, EyeOff } from 'lucide-vue-next';

  defineProps<{ copied: boolean }>();
  const emit = defineEmits<{ copy: [] }>();
  const value = defineModel<string>({ required: true });
  const visible = defineModel<boolean>('visible', { required: true });
</script>
