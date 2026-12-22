import { computed, ref, type Ref } from 'vue';
import { docRegistry } from '@data/registry';

const TOP_TAG_COUNT = 10;

const countTags = () => {
  const counts = new Map<string, number>();
  docRegistry.forEach((doc) => {
    doc.tags?.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
  });
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map((e) => e[0]);
};

/** Tags by popularity, filtered by a search box and truncated until expanded. */
export function useTagCloud(activeTag: Ref<string | undefined | null>) {
  const tagSearch = ref('');
  const showAllTags = ref(false);
  const allTags = countTags();

  const displayedTags = computed(() => {
    const search = tagSearch.value.trim();
    if (search) {
      return allTags.filter((t) => t.toLowerCase().includes(tagSearch.value.toLowerCase()));
    }
    if (showAllTags.value) return allTags;

    // Keep the selected tag visible even when it isn't a top one
    const top = allTags.slice(0, TOP_TAG_COUNT);
    const active = activeTag.value?.toLowerCase();
    if (active && !top.some((t) => t.toLowerCase() === active)) {
      const current = allTags.find((t) => t.toLowerCase() === active);
      if (current) return [...top, current];
    }
    return top;
  });

  return { tagSearch, showAllTags, allTags, displayedTags };
}
