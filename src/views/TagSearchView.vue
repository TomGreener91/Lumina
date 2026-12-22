<template>
  <div class="custom-scrollbar h-full overflow-y-auto">
    <div class="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
      <!-- Breadcrumbs -->
      <nav
        class="no-scrollbar mb-8 flex items-center gap-2 overflow-x-auto text-xs whitespace-nowrap text-slate-500 sm:text-sm dark:text-slate-400"
      >
        <RouterLink to="/" aria-label="Home" class="hover:text-brand-600 flex-shrink-0">
          <Home class="h-4 w-4" />
        </RouterLink>
        <ChevronRight class="h-3 w-3 flex-shrink-0 text-slate-300" />
        <span
          class="flex-shrink-0 font-semibold"
          :class="
            !tag ? 'text-brand-600 dark:text-brand-400' : 'text-slate-900 dark:text-slate-100'
          "
        >
          Topics
        </span>
        <template v-if="tag">
          <ChevronRight class="h-3 w-3 flex-shrink-0 text-slate-300" />
          <span class="text-brand-600 dark:text-brand-400 font-medium">{{ tag }}</span>
        </template>
      </nav>

      <!-- Tag cloud -->
      <div class="mb-12">
        <div class="mb-6 flex items-center gap-2">
          <div class="rounded-lg bg-indigo-100 p-2 dark:bg-indigo-900/30">
            <Hash class="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h2 class="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
            Explore Topics
          </h2>
        </div>

        <div
          class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <div class="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div class="text-sm text-slate-500 dark:text-slate-400">
              Switch to another topic to see related documentation.
            </div>
            <div class="relative w-full sm:max-w-xs">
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
          </div>

          <div class="mb-6 flex flex-wrap gap-1.5 sm:gap-2">
            <template v-if="displayedTags.length > 0">
              <RouterLink
                v-for="t in displayedTags"
                :key="t"
                :to="`/tags/${t}`"
                class="rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 sm:px-4 sm:py-2 sm:text-sm"
                :class="
                  tag && t.toLowerCase() === tag.toLowerCase()
                    ? 'bg-brand-600 scale-105 text-white shadow-md'
                    : 'hover:bg-brand-600 bg-slate-100 text-slate-600 hover:scale-105 hover:text-white hover:shadow-md dark:bg-slate-800 dark:text-slate-400'
                "
              >
                {{ t }}
              </RouterLink>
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
        </div>
      </div>

      <!-- Results -->
      <div class="mt-12 border-t border-slate-200 pt-12 dark:border-slate-800">
        <template v-if="tag">
          <header class="mb-10">
            <div class="mb-4 flex items-center gap-3">
              <div
                class="bg-brand-50 dark:bg-brand-500/10 border-brand-100 dark:border-brand-500/20 rounded-2xl border p-3"
              >
                <Tag class="text-brand-600 dark:text-brand-400 h-6 w-6" />
              </div>
              <h1
                class="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
              >
                Topic: <span class="text-brand-600">{{ tag }}</span>
              </h1>
            </div>
            <p class="max-w-2xl text-lg text-slate-500 dark:text-slate-400">
              Found {{ filteredDocs.length }}
              {{ filteredDocs.length === 1 ? 'document' : 'documents' }} tagged with this topic.
            </p>
          </header>

          <div
            v-if="filteredDocs.length > 0"
            class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <RouterLink
              v-for="doc in filteredDocs"
              :key="doc.id"
              :to="`/docs/${doc.id}`"
              class="hover:border-brand-300 dark:hover:border-brand-500 hover:shadow-brand-500/5 group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div class="mb-4 flex items-start justify-between">
                <div class="flex items-center gap-2">
                  <div
                    class="group-hover:bg-brand-50 dark:group-hover:bg-brand-900/40 rounded-lg bg-slate-50 p-2 transition-colors dark:bg-slate-800"
                  >
                    <component
                      :is="getIconComponent(doc.icon)"
                      class="group-hover:text-brand-600 dark:group-hover:text-brand-400 h-5 w-5 text-slate-400 dark:text-slate-500"
                    />
                  </div>
                  <span
                    class="text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-500/10 rounded px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase"
                  >
                    {{ doc.category }}
                  </span>
                </div>
              </div>
              <h3
                class="group-hover:text-brand-700 dark:group-hover:text-brand-400 mb-2 text-xl font-bold text-slate-900 transition-colors dark:text-white"
              >
                {{ doc.title }}
              </h3>
              <p class="mb-6 line-clamp-2 flex-1 text-sm text-slate-500 dark:text-slate-400">
                {{ doc.summary }}
              </p>
              <div
                class="text-brand-600 dark:text-brand-400 flex translate-x-[-10px] transform items-center text-sm font-semibold opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
              >
                Read more <ArrowRight class="ms-1 h-4 w-4" />
              </div>
            </RouterLink>
          </div>
          <div
            v-else
            class="rounded-3xl border border-dashed border-slate-200 bg-white py-24 text-center dark:border-slate-800 dark:bg-slate-900"
          >
            <Search class="mx-auto mb-4 h-12 w-12 text-slate-300 dark:text-slate-700" />
            <h3 class="mb-2 text-xl font-bold text-slate-900 dark:text-white">
              No documents found
            </h3>
            <p class="text-slate-500 dark:text-slate-400">
              We couldn't find any documents matching the tag "{{ tag }}".
            </p>
            <RouterLink
              to="/"
              class="text-brand-600 mt-8 inline-flex items-center gap-2 font-semibold hover:underline"
            >
              <ArrowRight class="h-4 w-4 rotate-180" /> Back to Home
            </RouterLink>
          </div>
        </template>
        <div
          v-else
          class="rounded-3xl border border-dashed border-slate-200 bg-white py-24 text-center dark:border-slate-800 dark:bg-slate-900"
        >
          <Hash class="mx-auto mb-4 h-12 w-12 text-slate-300 dark:text-slate-700" />
          <h3 class="mb-2 text-xl font-bold text-slate-900 dark:text-white">Select a Topic</h3>
          <p class="text-slate-500 dark:text-slate-400">
            Choose a topic from the cloud above to see related documentation.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { useRoute } from 'vue-router';
  import {
    ArrowRight,
    ChevronDown,
    ChevronRight,
    ChevronUp,
    Hash,
    Home,
    Search,
    Tag,
  } from 'lucide-vue-next';
  import { docRegistry } from '@data/registry';
  import { useTagCloud } from '@/composables/useTagCloud';
  import { getIconComponent } from '@/utils/iconMap';

  const route = useRoute();
  const tag = computed(() => (route.params.tag as string | undefined) || undefined);
  const { tagSearch, showAllTags, allTags, displayedTags } = useTagCloud(tag);

  const filteredDocs = computed(() => {
    const wanted = tag.value?.toLowerCase();
    if (!wanted) return [];
    return docRegistry.filter((doc) => doc.tags?.some((t) => t.toLowerCase() === wanted));
  });
</script>
