<template>
  <div v-if="isLoading" class="flex h-full w-full items-center justify-center gap-2 text-slate-400">
    <Loader2 class="h-6 w-6 animate-spin" /><span>Loading documentation...</span>
  </div>

  <div v-else-if="currentDoc" class="relative flex h-full flex-col overflow-hidden">
    <div
      class="bg-brand-500 absolute start-0 top-0 z-50 h-0.5 transition-all duration-75"
      :style="{ width: `${scrollProgress}%` }"
    />
    <div class="flex min-h-0 w-full flex-1">
      <div
        ref="content"
        class="custom-scrollbar flex-1 overflow-y-auto px-4 py-8 sm:px-8 lg:px-12 xl:px-16"
        @scroll="handleScroll"
      >
        <article class="mx-auto w-full max-w-4xl lg:mx-0 xl:max-w-5xl 2xl:max-w-6xl">
          <nav
            class="no-scrollbar mb-6 flex items-center gap-2 overflow-x-auto text-xs whitespace-nowrap text-slate-500 sm:text-sm dark:text-slate-400"
          >
            <RouterLink to="/" aria-label="Home" class="hover:text-brand-600 flex-shrink-0"
              ><Home class="h-4 w-4"
            /></RouterLink>
            <template v-for="(item, index) in breadcrumbs" :key="item.path">
              <ChevronRight class="h-3 w-3 flex-shrink-0 text-slate-300" />
              <RouterLink
                :to="`/docs/${item.path}`"
                class="flex-shrink-0"
                :class="
                  index === breadcrumbs.length - 1
                    ? 'font-semibold text-slate-900 dark:text-slate-100'
                    : 'hover:text-brand-600'
                "
                >{{ item.title }}</RouterLink
              >
            </template>
          </nav>
          <header class="mb-10 border-b border-slate-200 pb-8 dark:border-slate-800">
            <div class="mb-5 flex flex-wrap items-center gap-4">
              <span
                class="bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400 border-brand-200 dark:border-brand-500/30 rounded-full border px-2.5 py-0.5 text-xs font-bold"
              >
                {{ currentDoc.category }}
              </span>
              <div class="flex items-center gap-1.5 text-xs text-slate-400">
                <Clock class="h-3.5 w-3.5" />{{ readingTime }} min read
              </div>
            </div>
            <h1
              class="mb-5 text-3xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-4xl sm:leading-10 md:text-5xl md:leading-none dark:text-white"
            >
              {{ currentDoc.title }}
            </h1>
            <p class="max-w-4xl text-lg font-light text-slate-600 sm:text-xl dark:text-slate-300">
              {{ currentDoc.summary }}
            </p>
            <div v-if="currentDoc.tags?.length" class="mt-6 flex flex-wrap gap-2">
              <RouterLink
                v-for="tag in currentDoc.tags"
                :key="tag"
                :to="`/tags/${tag}`"
                class="hover:bg-brand-50 hover:text-brand-600 dark:hover:bg-brand-500/10 dark:hover:text-brand-400 hover:border-brand-200 dark:hover:border-brand-500/30 flex items-center gap-1.5 rounded-md border border-slate-200/50 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 transition-all dark:border-slate-700/50 dark:bg-slate-800/50 dark:text-slate-400"
              >
                <Tag class="h-3 w-3 opacity-70" />
                {{ tag }}
              </RouterLink>
            </div>
          </header>
          <div class="space-y-16">
            <section
              v-for="section in currentDoc.sections"
              :id="section.id"
              :key="section.id"
              class="scroll-mt-8"
            >
              <h2
                class="mb-8 border-b pb-4 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:border-slate-800 dark:text-white"
              >
                {{ section.title }}
              </h2>
              <div class="text-slate-600 dark:text-slate-300">
                <MarkdownRenderer
                  :key="currentDoc.id"
                  :content="section.content"
                  :current-doc-id="currentDoc.id"
                />
              </div>
            </section>
          </div>
          <div class="mt-24 border-t border-slate-200 pt-12 pb-32 dark:border-slate-800">
            <div class="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
              <section v-if="currentDoc.backlinks?.length">
                <h3
                  class="mb-6 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase dark:text-slate-500"
                >
                  <LinkIcon class="h-3 w-3" /> Linked here
                </h3>
                <div class="grid gap-2">
                  <RouterLink
                    v-for="bl in currentDoc.backlinks"
                    :key="bl.id"
                    :to="`/docs/${bl.id}`"
                    class="group hover:border-brand-200 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 transition-all dark:border-slate-800 dark:bg-slate-900/40"
                  >
                    <span
                      class="group-hover:text-brand-600 dark:group-hover:text-brand-600 truncate text-sm font-semibold text-slate-700 transition-colors dark:text-slate-300"
                      >{{ bl.title }}</span
                    >
                    <ArrowRight
                      class="h-4 w-4 -translate-x-2 transform text-slate-300 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </RouterLink>
                </div>
              </section>
              <section v-if="currentDoc.related?.length">
                <h3
                  class="mb-6 flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase dark:text-slate-500"
                >
                  <FileText class="h-3 w-3" /> Related
                </h3>
                <div class="grid gap-2">
                  <RouterLink
                    v-for="rel in currentDoc.related"
                    :key="rel.id"
                    :to="`/docs/${rel.id}`"
                    class="group hover:border-brand-200 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3 transition-all dark:border-slate-800 dark:bg-slate-900/40"
                  >
                    <div class="flex min-w-0 flex-col">
                      <span
                        class="group-hover:text-brand-600 dark:group-hover:text-brand-600 truncate text-sm font-bold text-slate-800 transition-colors dark:text-white"
                        >{{ rel.title }}</span
                      >
                      <span class="mt-0.5 text-[10px] tracking-widest text-slate-400 uppercase">{{
                        rel.category
                      }}</span>
                    </div>
                    <ArrowRight
                      class="h-4 w-4 -translate-x-2 transform text-slate-300 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </RouterLink>
                </div>
              </section>
            </div>
          </div>
        </article>
      </div>
      <div
        class="hidden h-full w-72 flex-none border-s border-slate-200 xl:block dark:border-slate-800"
      >
        <TableOfContents :doc="currentDoc" :scroll-container="content" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, nextTick, ref, shallowRef, useTemplateRef, watch } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import {
    ArrowRight,
    ChevronRight,
    Clock,
    FileText,
    Home,
    Link as LinkIcon,
    Loader2,
    Tag,
  } from 'lucide-vue-next';
  import TableOfContents from '@/components/Layout/TableOfContents.vue';
  import MarkdownRenderer from '@/components/Shared/MarkdownRenderer';
  import { DocService, parseMarkdown } from '@/services/doc.service';
  import { useWorkspaceStore } from '@/stores/workspace.store';
  import type { LoadedDoc, NavItem } from '@/types';
  import { findStagedDoc, parseTags } from '@/utils/stagedDoc';

  const route = useRoute();
  const router = useRouter();
  const workspace = useWorkspaceStore();
  const content = useTemplateRef<HTMLDivElement>('content');

  const currentDoc = shallowRef<LoadedDoc | null>(null);
  const breadcrumbs = shallowRef<NavItem[]>([]);
  const isLoading = ref(true);
  const scrollProgress = ref(0);

  // Captured once: the view stays alive for a moment after the route has already changed
  const docId = computed(() => (route.params.docId as string | undefined) ?? '');

  const withStagedChanges = (id: string, doc: LoadedDoc | null): LoadedDoc | null => {
    const staged = findStagedDoc(workspace.stagedChanges, id);
    if (!staged?.content) return doc;

    const { frontmatter, content: body, sections, toc } = parseMarkdown(staged.content);
    const order = frontmatter.order ? Number(frontmatter.order) : doc?.order;
    return {
      ...(doc as LoadedDoc),
      id,
      title:
        frontmatter.title || staged.path.split('/').pop()?.replace('.md', '') || 'New Document',
      icon: frontmatter.icon || doc?.icon,
      color: frontmatter.color || doc?.color,
      summary: (frontmatter.summary || doc?.summary) ?? '',
      tags: parseTags(frontmatter.tags, doc?.tags),
      order,
      content: body,
      sections,
      toc,
      rawContent: staged.content,
    };
  };

  let request = 0;
  watch(
    [docId, () => workspace.stagedChanges],
    async ([id]) => {
      if (!id) return;
      const current = ++request;
      isLoading.value = true;
      const doc = await DocService.getDoc(id);
      if (current !== request) return;

      currentDoc.value = withStagedChanges(id, doc);
      breadcrumbs.value = DocService.getBreadcrumbs(id);
      scrollProgress.value = 0;
      isLoading.value = false;
      if (!currentDoc.value) void router.replace('/');
    },
    { immediate: true, deep: true },
  );

  watch(
    [() => route.hash, docId, isLoading],
    async () => {
      if (isLoading.value) return;
      await nextTick();
      if (route.hash) {
        const element = document.getElementById(route.hash.replace('#', ''));
        if (element) setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
      } else {
        content.value?.scrollTo(0, 0);
      }
    },
    { flush: 'post' },
  );

  const readingTime = computed(() => {
    if (!currentDoc.value?.content) return 0;
    return Math.ceil(currentDoc.value.content.trim().split(/\s+/).length / 200);
  });

  const handleScroll = () => {
    const container = content.value;
    if (!container) return;
    const height = container.scrollHeight - container.clientHeight;
    scrollProgress.value = height > 0 ? (container.scrollTop / height) * 100 : 0;
  };
</script>
