<template>
  <span class="group relative inline-block">
    <RouterLink
      :to="`/docs/${path}`"
      class="cursor-help rounded border-b-2 border-dotted border-blue-400 px-0.5 font-medium text-slate-800 transition-all hover:bg-blue-50 dark:border-blue-500 dark:text-slate-200 dark:hover:bg-blue-900/30"
      @mouseenter="show"
      @mouseleave="hide"
      @focusin="show"
      @focusout="hide"
    >
      <slot />
    </RouterLink>
    <!-- eslint-disable-next-line vuejs-accessibility/no-static-element-interactions -- keeps the popover open under the pointer -->
    <span
      v-if="isVisible"
      class="animate-in fade-in zoom-in-95 absolute start-1/2 bottom-full z-[100] mb-3 block w-64 origin-bottom -translate-x-1/2 rounded-xl border border-blue-200 bg-blue-50/95 p-4 text-blue-900 shadow-xl backdrop-blur-md duration-200 dark:border-blue-500/30 dark:bg-slate-900/95 dark:text-blue-100"
      @mouseenter="show"
      @mouseleave="hide"
      @focusin="show"
      @focusout="hide"
    >
      <span class="mb-2 flex items-center gap-2 text-blue-700 dark:text-blue-400">
        <BookOpen class="h-3.5 w-3.5" />
        <span class="text-[10px] font-bold tracking-widest uppercase opacity-70">Glossary</span>
      </span>
      <span class="block text-sm leading-relaxed font-normal">{{ description }}</span>
      <span
        class="absolute start-1/2 top-full -mt-1 block h-2 w-2 -translate-x-1/2 rotate-45 border-e border-b border-blue-200 bg-blue-50/95 backdrop-blur-md dark:border-blue-500/30 dark:bg-slate-900/95"
      />
    </span>
  </span>
</template>

<script setup lang="ts">
  import { BookOpen } from 'lucide-vue-next';
  import { useHoverPopover } from '@/composables/useHoverPopover';

  defineProps<{ description: string; path: string }>();

  const { isVisible, show, hide } = useHoverPopover();
</script>
