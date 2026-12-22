import { ref, watch } from 'vue';
import { defineStore } from 'pinia';
import { DocService } from '@/services/doc.service';
import type { DocManifestItem, SearchResult } from '@/types';

const SEARCH_DEBOUNCE_MS = 150;

export const useDocsStore = defineStore('docs', () => {
  const manifest = ref<DocManifestItem[]>(DocService.getManifest());
  const searchQuery = ref('');
  const searchResults = ref<SearchResult[]>([]);
  const isSearchOpen = ref(false);

  let timer: ReturnType<typeof setTimeout> | undefined;
  watch(searchQuery, (query) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      searchResults.value = query ? DocService.searchDocs(query) : [];
    }, SEARCH_DEBOUNCE_MS);
  });

  return { manifest, searchQuery, searchResults, isSearchOpen };
});
