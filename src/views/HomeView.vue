<template>
  <div class="custom-scrollbar h-full overflow-y-auto">
    <div
      class="mx-auto max-w-7xl px-4 py-8 transition-colors duration-300 sm:px-6 sm:py-12 lg:px-8"
    >
      <!-- Hero -->
      <div class="mb-10 text-center sm:mb-16">
        <h1
          class="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:mb-6 sm:text-5xl md:text-6xl dark:text-white"
        >
          Welcome to <span class="text-brand-600">Lumina Docs</span>
        </h1>
        <p
          class="mx-auto max-w-2xl px-4 text-lg leading-relaxed text-slate-500 sm:text-xl sm:leading-7 dark:text-slate-400"
        >
          The central knowledge base for technical processes, architecture, and coding standards.
          Everything you need to build at Lumina.
        </p>
      </div>

      <!-- Main sections grid -->
      <div
        class="mb-12 grid grid-cols-1 gap-4 sm:mb-16 sm:grid-cols-2 sm:gap-6"
        :class="navigationTree.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'"
      >
        <template v-for="section in sections" :key="section.title">
          <RouterLink
            v-if="section.path"
            :to="`/docs/${section.path}`"
            class="group relative rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div
              class="group-hover:bg-brand-50 dark:group-hover:bg-brand-900/40 mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-colors sm:h-16 sm:w-16"
              :class="section.bgClass"
            >
              <component
                :is="section.icon"
                class="group-hover:text-brand-600 dark:group-hover:text-brand-400 h-6 w-6 sm:h-8 sm:w-8"
                :class="section.textClass"
              />
            </div>
            <h3
              class="group-hover:text-brand-700 dark:group-hover:text-brand-400 mb-2 text-lg font-bold text-slate-900 sm:text-xl dark:text-white"
            >
              {{ section.title }}
            </h3>
            <div
              class="group-hover:text-brand-600 dark:group-hover:text-brand-400 flex items-center text-sm font-medium text-slate-400 transition-colors dark:text-slate-500"
            >
              Explore
              <ArrowRight
                class="ms-1 h-4 w-4 transform transition-transform group-hover:translate-x-1"
              />
            </div>
          </RouterLink>
          <div
            v-else
            class="group relative cursor-not-allowed rounded-2xl border border-slate-200 bg-white p-6 opacity-70 dark:border-slate-800 dark:bg-slate-900"
          >
            <div
              class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-colors sm:h-16 sm:w-16"
              :class="section.bgClass"
            >
              <component
                :is="section.icon"
                class="h-6 w-6 sm:h-8 sm:w-8"
                :class="section.textClass"
              />
            </div>
            <h3 class="mb-2 text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              {{ section.title }}
            </h3>
            <div class="flex items-center text-sm font-medium text-slate-400 dark:text-slate-500">
              Empty Section
            </div>
          </div>
        </template>
      </div>

      <!-- Tags -->
      <div class="mb-12 sm:mb-16">
        <div class="mb-6 flex items-center gap-2">
          <div class="rounded-lg bg-indigo-100 p-2 dark:bg-indigo-900/30">
            <Hash class="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h2 class="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            Browse by Topic
          </h2>
        </div>

        <div
          class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <div class="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div class="text-sm text-slate-500 dark:text-slate-400">
              Select a topic to filter documentation.
            </div>
            <div
              class="flex w-full flex-col items-stretch gap-3 sm:max-w-md sm:flex-row sm:items-center"
            >
              <div class="relative flex-1">
                <Search
                  class="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                />
                <input
                  v-model="tagSearch"
                  type="text"
                  aria-label="Find a topic"
                  placeholder="Find a topic..."
                  class="focus:ring-brand-500/20 focus:border-brand-500 w-full rounded-lg border border-slate-200 bg-white py-2 ps-9 pe-4 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
              <RouterLink
                to="/tags"
                class="text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 border-brand-100 dark:border-brand-800 hover:bg-brand-100 dark:hover:bg-brand-900/50 flex items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors"
              >
                <Tag class="h-4 w-4" />
                Full Topic Browser
              </RouterLink>
            </div>
          </div>

          <!-- Cloud -->
          <div class="mb-6 flex flex-wrap gap-1.5 sm:gap-2">
            <template v-if="displayedTags.length > 0">
              <button
                v-for="tag in displayedTags"
                :key="tag"
                type="button"
                class="rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm"
                :class="
                  activeTag === tag
                    ? 'bg-brand-600 scale-105 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white'
                "
                @click="activeTag = activeTag === tag ? null : tag"
              >
                {{ tag }}
              </button>
            </template>
            <div v-else class="w-full py-8 text-center text-slate-400 italic dark:text-slate-600">
              No topics found matching "{{ tagSearch }}"
            </div>
          </div>

          <button
            v-if="!tagSearch && allTags.length > 10"
            type="button"
            class="hover:text-brand-600 dark:hover:text-brand-400 flex w-full items-center justify-center gap-1.5 border-t border-dashed border-slate-100 py-2 text-sm font-medium text-slate-400 transition-colors dark:border-slate-800 dark:text-slate-600"
            @click="showAllTags = !showAllTags"
          >
            <template v-if="showAllTags">Show Less <ChevronUp class="h-4 w-4" /></template>
            <template v-else
              >Show {{ allTags.length - 10 }} more topics <ChevronDown class="h-4 w-4"
            /></template>
          </button>

          <!-- Results -->
          <div
            v-if="activeTag"
            class="animate-in fade-in slide-in-from-top-2 mt-8 border-t border-slate-100 pt-8 duration-300 dark:border-slate-800"
          >
            <div class="mb-6 flex flex-col justify-between gap-4 pb-2 sm:flex-row sm:items-center">
              <div class="flex flex-col gap-1">
                <h3
                  class="flex items-center gap-2 text-lg font-semibold text-slate-800 dark:text-white"
                >
                  <Tag class="text-brand-500 h-4 w-4" />
                  Pages tagged with
                  <span class="text-brand-600 dark:text-brand-400">"{{ activeTag }}"</span>
                </h3>
                <p class="text-xs text-slate-500 dark:text-slate-400">
                  Showing {{ filteredByTag.length }} results.
                </p>
              </div>
              <div class="flex items-center gap-2">
                <button
                  type="button"
                  class="flex items-center gap-1 rounded-lg border border-slate-100 bg-slate-50 px-3 py-1.5 text-xs text-slate-400 transition-colors hover:text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:hover:text-slate-300"
                  @click="activeTag = null"
                >
                  Clear <X class="h-3 w-3" />
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <RouterLink
                v-for="doc in filteredByTag"
                :key="doc.id"
                :to="`/docs/${doc.id}`"
                class="hover:border-brand-300 dark:hover:border-brand-500 group block rounded-xl border border-slate-200 bg-slate-50/50 p-4 transition-all hover:bg-white hover:shadow-sm dark:border-slate-700 dark:bg-slate-800/20 dark:hover:bg-slate-800"
              >
                <div class="mb-2 flex items-start justify-between">
                  <div class="flex items-center gap-2">
                    <component
                      :is="getIconComponent(doc.icon)"
                      v-if="doc.icon"
                      class="h-4 w-4 text-slate-400 dark:text-slate-500"
                    />
                    <span
                      class="text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/40 rounded px-2 py-0.5 text-[10px] font-semibold"
                    >
                      {{ doc.category }}
                    </span>
                  </div>
                  <Pin v-if="doc.pinned" class="h-3 w-3 fill-current text-amber-500" />
                </div>
                <h4
                  class="group-hover:text-brand-700 dark:group-hover:text-brand-400 mb-1 font-bold text-slate-800 dark:text-white"
                >
                  {{ doc.title }}
                </h4>
                <p class="line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                  {{ doc.summary }}
                </p>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Content columns -->
      <div class="grid grid-cols-1 gap-8 pb-12 sm:gap-12 lg:grid-cols-2">
        <!-- Recently updated -->
        <div>
          <div class="mb-6 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30">
                <Clock class="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 class="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                Recently Updated
              </h2>
            </div>
            <span
              class="hidden text-xs font-semibold tracking-wider text-slate-400 uppercase sm:inline-block dark:text-slate-500"
              >{{ recentDocs.length }} Documents</span
            >
          </div>

          <div class="custom-scrollbar max-h-[425px] space-y-4 overflow-y-auto scroll-smooth pe-2">
            <RouterLink
              v-for="doc in recentDocs"
              :key="doc.id"
              :to="`/docs/${doc.id}`"
              class="group flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:bg-blue-50/30 dark:border-slate-800 dark:bg-slate-900"
            >
              <div class="min-w-0 flex-1">
                <h4
                  class="truncate text-base font-semibold text-slate-800 group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-400"
                >
                  {{ doc.title }}
                </h4>
                <p
                  class="mt-1 flex items-center gap-2 text-xs text-slate-500 sm:text-sm dark:text-slate-500"
                >
                  <span
                    class="rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                  >
                    {{ doc.category }}
                  </span>
                  <span class="truncate">Updated {{ doc.lastUpdated }}</span>
                </p>
              </div>
              <ArrowRight
                class="mt-1 h-5 w-5 flex-shrink-0 text-slate-300 group-hover:text-blue-400 dark:text-slate-600 dark:group-hover:text-blue-400"
              />
            </RouterLink>
          </div>
        </div>

        <!-- Pinned -->
        <div>
          <div class="mb-6 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="rounded-lg bg-amber-100 p-2 dark:bg-amber-900/30">
                <Pin class="h-5 w-5 text-amber-600 dark:text-amber-400" />
              </div>
              <h2 class="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                Pinned Pages
              </h2>
            </div>
            <span
              class="hidden text-xs font-semibold tracking-wider text-slate-400 uppercase sm:inline-block dark:text-slate-500"
              >{{ pinnedDocs.length }} Pinned</span
            >
          </div>

          <div class="custom-scrollbar max-h-[425px] space-y-4 overflow-y-auto scroll-smooth pe-2">
            <RouterLink
              v-for="doc in pinnedDocs"
              :key="doc.id"
              :to="`/docs/${doc.id}`"
              class="group flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-all hover:border-amber-200 hover:bg-amber-50/30 dark:border-slate-800 dark:bg-slate-900"
            >
              <div class="flex min-w-0 items-center gap-3">
                <div
                  class="flex-shrink-0 rounded-md bg-slate-50 p-1.5 text-slate-400 transition-colors group-hover:bg-amber-100 group-hover:text-amber-600 dark:bg-slate-800 dark:text-slate-600 dark:group-hover:bg-amber-900 dark:group-hover:text-amber-400"
                >
                  <component :is="getIconComponent(doc.icon)" class="h-4 w-4" />
                </div>
                <span
                  class="truncate font-semibold text-slate-800 group-hover:text-amber-800 dark:text-white dark:group-hover:text-amber-400"
                  >{{ doc.title }}</span
                >
              </div>
              <div
                class="ms-2 flex-shrink-0 rounded bg-slate-50 px-2 py-1 text-[10px] font-medium text-slate-400 dark:bg-slate-800 dark:text-slate-600"
              >
                {{ doc.category }}
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import {
    ArrowRight,
    ChevronDown,
    ChevronUp,
    Clock,
    Hash,
    Pin,
    Search,
    Tag,
    X,
  } from 'lucide-vue-next';
  import { docRegistry } from '@data/registry';
  import { useNavigationTree } from '@/composables/useNavigationTree';
  import { useTagCloud } from '@/composables/useTagCloud';
  import { getColorClass, getIconComponent } from '@/utils/iconMap';
  import { getResolvedPath } from '@/utils/navigation';

  const navigationTree = useNavigationTree();
  const activeTag = ref<string | null>(null);
  const { tagSearch, showAllTags, allTags, displayedTags } = useTagCloud(activeTag);

  const sections = computed(() =>
    navigationTree.value.map((item) => {
      const [textClass, bgClass] = getColorClass(item.color).split(' ');
      return {
        title: item.title,
        path: getResolvedPath(item),
        icon: getIconComponent(item.icon),
        textClass: textClass || 'text-slate-600 dark:text-slate-400',
        bgClass: bgClass || 'bg-slate-50 dark:bg-slate-900',
      };
    }),
  );

  const recentDocs = docRegistry
    .filter((d) => d.lastUpdated && d.category !== 'Root')
    .sort((a, b) => new Date(b.lastUpdated!).getTime() - new Date(a.lastUpdated!).getTime());

  const pinnedDocs = docRegistry.filter((d) => d.pinned);

  const filteredByTag = computed(() =>
    activeTag.value ? docRegistry.filter((doc) => doc.tags?.includes(activeTag.value!)) : [],
  );
</script>
