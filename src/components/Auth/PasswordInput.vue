<template>
  <div class="relative">
    <input
      :id="inputId"
      v-model="value"
      :type="visible ? 'text' : 'password'"
      required
      :minlength="minlength"
      class="focus:ring-brand-500/50 focus:border-brand-500 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 pe-10 text-slate-900 transition-colors focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
      :placeholder="placeholder"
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
</template>

<script setup lang="ts">
  import { Eye, EyeOff } from 'lucide-vue-next';

  defineProps<{ inputId: string; placeholder: string; minlength?: number }>();
  const value = defineModel<string>({ required: true });
  const visible = defineModel<boolean>('visible', { default: false });
</script>
