<template>
  <span class="group relative inline-block">
    <!-- eslint-disable-next-line vuejs-accessibility/no-static-element-interactions -- hover hint on inline text -->
    <span
      class="cursor-help rounded border-b border-dotted px-0.5 font-medium transition-all"
      :class="TEXT_CLASSES[config.color]"
      @mouseenter="show"
      @mouseleave="hide"
      @focusin="show"
      @focusout="hide"
    >
      <slot />
    </span>
    <!-- eslint-disable-next-line vuejs-accessibility/no-static-element-interactions -- keeps the popover open under the pointer -->
    <div
      v-if="isVisible"
      class="animate-in fade-in zoom-in-95 absolute start-1/2 bottom-full z-50 mb-3 w-64 origin-bottom -translate-x-1/2 rounded-xl border p-4 shadow-xl backdrop-blur-md duration-200"
      :class="POPOVER_CLASSES[config.color]"
      @mouseenter="show"
      @mouseleave="hide"
      @focusin="show"
      @focusout="hide"
    >
      <div class="mb-2 flex items-center gap-2">
        <component :is="config.icon" class="h-3.5 w-3.5" />
        <span class="text-[10px] font-bold tracking-widest uppercase opacity-70">{{
          config.title
        }}</span>
      </div>
      <p class="text-sm leading-relaxed font-normal">{{ message }}</p>
      <div
        class="absolute start-1/2 top-full -mt-1 h-2 w-2 -translate-x-1/2 rotate-45 border-e border-b backdrop-blur-md"
        :class="POPOVER_CLASSES[config.color]"
      />
    </div>
  </span>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useHoverPopover } from '@/composables/useHoverPopover';
  import { getCallout, type CalloutColor } from '@/utils/callouts';

  const props = defineProps<{ type: string; message: string }>();

  const TEXT_CLASSES: Record<CalloutColor, string> = {
    blue: 'border-blue-400/50 text-blue-700 dark:text-blue-300 decoration-blue-400/50 bg-blue-50/30 dark:bg-blue-900/10',
    emerald:
      'border-emerald-400/50 text-emerald-700 dark:text-emerald-300 decoration-emerald-400/50 bg-emerald-50/30 dark:bg-emerald-900/10',
    purple:
      'border-purple-400/50 text-purple-700 dark:text-purple-300 decoration-purple-400/50 bg-purple-50/30 dark:bg-purple-900/10',
    amber:
      'border-amber-400/50 text-amber-700 dark:text-amber-300 decoration-amber-400/50 bg-amber-50/30 dark:bg-amber-900/10',
    rose: 'border-rose-400/50 text-rose-700 dark:text-rose-300 decoration-rose-400/50 bg-rose-50/30 dark:bg-rose-900/10',
  };

  const POPOVER_CLASSES: Record<CalloutColor, string> = {
    blue: 'bg-blue-50/95 dark:bg-slate-900/95 border-blue-200 dark:border-blue-500/30 text-blue-900 dark:text-blue-100',
    emerald:
      'bg-emerald-50/95 dark:bg-slate-900/95 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-100',
    purple:
      'bg-purple-50/95 dark:bg-slate-900/95 border-purple-200 dark:border-purple-500/30 text-purple-900 dark:text-purple-100',
    amber:
      'bg-amber-50/95 dark:bg-slate-900/95 border-amber-200 dark:border-amber-500/30 text-amber-900 dark:text-amber-100',
    rose: 'bg-rose-50/95 dark:bg-slate-900/95 border-rose-200 dark:border-rose-500/30 text-rose-900 dark:text-rose-100',
  };

  const config = computed(() => getCallout(props.type));
  const { isVisible, show, hide } = useHoverPopover();
</script>
