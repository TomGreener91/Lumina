<template>
  <div
    v-if="tabs.length > 0"
    class="my-8 overflow-hidden rounded-xl border border-slate-200 shadow-sm dark:border-slate-800"
  >
    <div
      class="no-scrollbar flex overflow-x-auto border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50"
    >
      <button
        v-for="(tab, idx) in tabs"
        :key="idx"
        type="button"
        class="border-b-2 px-6 py-3 text-sm font-semibold whitespace-nowrap transition-all"
        :class="
          activeTab === idx
            ? 'border-brand-500 text-brand-600 bg-white dark:bg-slate-900'
            : 'border-transparent text-slate-500 hover:bg-slate-100/50 hover:text-slate-700'
        "
        @click="activeTab = idx"
      >
        {{ tab.title }}
      </button>
    </div>
    <div class="animate-in fade-in bg-white p-6 duration-300 dark:bg-slate-900">
      <slot :content="tabs[activeTab]?.content ?? ''" />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { parseTabs } from '@/utils/markdown';

  const props = defineProps<{ content: string }>();

  const activeTab = ref(0);
  const tabs = computed(() => parseTabs(props.content));
</script>
