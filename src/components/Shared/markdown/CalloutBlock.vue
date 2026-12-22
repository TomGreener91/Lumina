<template>
  <div
    class="my-8 rounded-e-xl border-s-4 p-6 shadow-sm transition-all duration-300"
    :class="BOX_CLASSES[config.color]"
  >
    <div
      class="mb-3 flex items-center gap-2 text-xs font-bold tracking-[0.15em] uppercase"
      :class="TITLE_CLASSES[config.color]"
    >
      <component :is="config.icon" class="h-4 w-4" />
      {{ config.title }}
    </div>
    <div class="callout-content text-sm leading-relaxed opacity-90 sm:text-base sm:leading-6">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { getCallout, type CalloutColor } from '@/utils/callouts';

  const props = defineProps<{ type: string }>();

  const BOX_CLASSES: Record<CalloutColor, string> = {
    blue: 'bg-blue-50/50 border-blue-400/30 text-slate-900 dark:bg-blue-900/20 dark:border-blue-500/40 dark:text-slate-200',
    emerald:
      'bg-emerald-50/50 border-emerald-400/30 text-slate-900 dark:bg-emerald-900/20 dark:border-emerald-500/40 dark:text-slate-200',
    purple:
      'bg-purple-50/50 border-purple-400/30 text-slate-900 dark:bg-purple-900/20 dark:border-purple-500/40 dark:text-slate-200',
    amber:
      'bg-amber-50/50 border-amber-400/30 text-slate-900 dark:bg-amber-900/20 dark:border-amber-500/40 dark:text-slate-200',
    rose: 'bg-rose-50/50 border-rose-400/30 text-slate-900 dark:bg-rose-900/20 dark:border-rose-500/40 dark:text-slate-200',
  };

  const TITLE_CLASSES: Record<CalloutColor, string> = {
    blue: 'text-blue-600 dark:text-blue-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    purple: 'text-purple-600 dark:text-purple-400',
    amber: 'text-amber-600 dark:text-amber-400',
    rose: 'text-rose-600 dark:text-rose-400',
  };

  const config = computed(() => getCallout(props.type));
</script>
