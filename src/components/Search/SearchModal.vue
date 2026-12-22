<template>
  <div
    v-if="docs.isSearchOpen"
    class="fixed inset-0 z-[100] flex items-start justify-center bg-slate-900/50 px-4 pt-24 backdrop-blur-sm transition-opacity dark:bg-slate-950/80"
  >
    <div
      class="w-full max-w-2xl transform overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl transition-all dark:border-slate-800 dark:bg-slate-900"
    >
      <!-- Search header -->
      <div class="relative flex items-center border-b border-slate-100 p-4 dark:border-slate-800">
        <Search class="absolute start-4 h-5 w-5 text-slate-400" />
        <input
          ref="input"
          v-model="docs.searchQuery"
          type="text"
          aria-label="Search documentation"
          class="w-full bg-transparent py-2 ps-10 pe-10 text-lg text-slate-800 placeholder-slate-400 outline-none dark:text-white"
          placeholder="Search documentation..."
        />
        <button
          type="button"
          aria-label="Close search"
          class="absolute end-3 rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          @click="docs.isSearchOpen = false"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <!-- Results -->
      <div class="custom-scrollbar max-h-[60vh] overflow-y-auto">
        <div
          v-if="docs.searchQuery && docs.searchResults.length === 0"
          class="p-8 text-center text-slate-500"
        >
          <p>No results found for "{{ docs.searchQuery }}"</p>
        </div>

        <div v-if="docs.searchResults.length > 0" class="py-2">
          <div class="px-4 py-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Documentation
          </div>
          <ul>
            <li v-for="(result, idx) in docs.searchResults" :key="idx">
              <button
                type="button"
                class="hover:bg-brand-50 group flex w-full items-start gap-3 px-4 py-3 text-start transition-colors duration-150 dark:hover:bg-slate-800/50"
                @click="handleNavigate(result.pageId, result.sectionId)"
              >
                <div
                  class="mt-1 flex-shrink-0 rounded-lg p-1.5"
                  :class="
                    result.sectionId
                      ? 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                      : 'bg-brand-100 dark:bg-brand-900 text-brand-600'
                  "
                >
                  <Hash v-if="result.sectionId" class="h-4 w-4" />
                  <FileText v-else class="h-4 w-4" />
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2">
                    <span
                      class="group-hover:text-brand-700 dark:group-hover:text-brand-400 truncate font-semibold text-slate-800 dark:text-slate-200"
                    >
                      {{ result.pageTitle }}
                    </span>
                    <template v-if="result.sectionTitle">
                      <ArrowRight class="h-3 w-3 text-slate-300 dark:text-slate-700" />
                      <span class="text-slate-600 dark:text-slate-400">{{
                        result.sectionTitle
                      }}</span>
                    </template>
                  </div>
                  <p class="mt-0.5 line-clamp-1 text-sm text-slate-500 dark:text-slate-500">
                    <template
                      v-for="(part, i) in splitMatches(result.matchSnippet, docs.searchQuery)"
                      :key="i"
                    >
                      <mark
                        v-if="i % 2"
                        class="rounded-sm bg-yellow-100 px-0.5 font-medium text-yellow-900 dark:bg-yellow-900 dark:text-yellow-100"
                        >{{ part }}</mark
                      >
                      <template v-else>{{ part }}</template>
                    </template>
                  </p>
                </div>
              </button>
            </li>
          </ul>
        </div>

        <div v-if="!docs.searchQuery" class="p-6 text-center">
          <p class="text-sm text-slate-400">Type to start searching...</p>
          <div class="mt-4 flex justify-center gap-2">
            <span
              v-for="hint in ['Vue.js', 'Architecture', 'API']"
              :key="hint"
              class="rounded border border-slate-200 bg-slate-100 px-2 py-1 font-mono text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
              >{{ hint }}</span
            >
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div
        class="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-xs text-slate-400 dark:border-slate-800 dark:bg-slate-900/50"
      >
        <span>Select to navigate</span>
        <div class="flex gap-4">
          <span class="flex items-center gap-1"
            ><kbd
              class="rounded border border-slate-200 bg-white px-1 font-mono dark:border-slate-700 dark:bg-slate-800"
              >↓</kbd
            >
            <kbd
              class="rounded border border-slate-200 bg-white px-1 font-mono dark:border-slate-700 dark:bg-slate-800"
              >↑</kbd
            >
            to navigate</span
          >
          <span class="flex items-center gap-1"
            ><kbd
              class="rounded border border-slate-200 bg-white px-1 font-mono dark:border-slate-700 dark:bg-slate-800"
              >esc</kbd
            >
            to close</span
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, onBeforeUnmount, onMounted, useTemplateRef, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import { ArrowRight, FileText, Hash, Search, X } from 'lucide-vue-next';
  import { useDocsStore } from '@/stores/docs.store';
  import { splitMatches } from '@/utils/highlight';

  const docs = useDocsStore();
  const router = useRouter();
  const input = useTemplateRef<HTMLInputElement>('input');

  watch(
    () => docs.isSearchOpen,
    async (open) => {
      if (!open) return;
      await nextTick();
      input.value?.focus();
    },
  );

  const handleKeyDown = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      docs.isSearchOpen = true;
    }
    if (e.key === 'Escape') docs.isSearchOpen = false;
  };

  onMounted(() => window.addEventListener('keydown', handleKeyDown));
  onBeforeUnmount(() => window.removeEventListener('keydown', handleKeyDown));

  const handleNavigate = (pageId: string, sectionId?: string) => {
    void router.push(`/docs/${pageId}${sectionId ? `#${sectionId}` : ''}`);
    docs.isSearchOpen = false;
    docs.searchQuery = '';
  };
</script>
