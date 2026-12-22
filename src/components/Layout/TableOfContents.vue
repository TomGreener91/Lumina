<template>
  <div class="flex h-full flex-col px-6 py-8">
    <div class="mb-4 flex-none">
      <h5
        class="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-400 uppercase"
      >
        <span class="bg-primary-500 h-4 w-1 rounded-full"></span>
        On this page
      </h5>
    </div>

    <div class="custom-scrollbar -ms-1 min-h-0 flex-1 overflow-y-auto pe-2">
      <ul class="relative space-y-1 border-s border-slate-100 dark:border-slate-800">
        <li v-for="item in doc.toc" :key="item.id">
          <a
            :href="`#${item.id}`"
            class="-ms-[1px] block border-s-2 py-1.5 text-sm transition-all duration-200"
            :class="[
              indentClass(item.level),
              activeId === item.id
                ? 'border-primary-500 text-primary-600 dark:text-primary-400 bg-primary-50/30 dark:bg-primary-900/10 font-bold'
                : 'border-transparent text-slate-500 hover:border-slate-200 hover:text-slate-900 dark:text-slate-500 dark:hover:border-slate-700 dark:hover:text-slate-200',
            ]"
            @click.prevent="scrollToHeading(item.id)"
          >
            {{ item.text }}
          </a>
        </li>
      </ul>
    </div>

    <!-- Persistent bottom action buttons -->
    <div class="mt-6 flex-none space-y-4 border-t border-slate-100 pt-6 dark:border-slate-800">
      <button
        v-if="auth.canEdit"
        type="button"
        class="hover:text-primary-600 dark:hover:text-content-muted group text-content-muted flex w-full items-center gap-2.5 text-start text-xs font-semibold transition-colors"
        @click="router.push(`/edit/${doc.id}`)"
      >
        <div
          class="group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 rounded-md bg-slate-50 p-1.5 transition-colors dark:bg-slate-900"
        >
          <Edit class="group-hover:text-primary-600 h-3.5 w-3.5 transition-colors" />
        </div>
        Edit this page
      </button>
      <button
        type="button"
        class="group text-content-muted dark:hover:text-content-muted flex w-full items-center gap-2.5 text-start text-xs font-semibold transition-colors hover:text-red-500"
      >
        <div
          class="rounded-md bg-slate-50 p-1.5 transition-colors group-hover:bg-red-50 dark:bg-slate-900 dark:group-hover:bg-red-900/20"
        >
          <AlertCircle
            class="dark:hover:text-content-muted h-3.5 w-3.5 transition-colors group-hover:text-red-500"
          />
        </div>
        Report an issue
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import { AlertCircle, Edit } from 'lucide-vue-next';
  import { useAuthStore } from '@/stores/auth.store';
  import type { LoadedDoc } from '@/types';

  const props = defineProps<{ doc: LoadedDoc; scrollContainer: HTMLElement | null }>();

  const auth = useAuthStore();
  const router = useRouter();
  const activeId = ref('');
  let observer: IntersectionObserver | undefined;

  watch(
    () => [props.doc, props.scrollContainer] as const,
    async ([doc, container]) => {
      observer?.disconnect();
      if (!container) return;
      await nextTick();

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) activeId.value = entry.target.id;
          });
        },
        { root: container, rootMargin: '0px 0px -60% 0px' },
      );

      doc.toc.forEach((item) => {
        const element = document.getElementById(item.id);
        if (element) observer?.observe(element);
      });
    },
    { immediate: true },
  );

  onBeforeUnmount(() => observer?.disconnect());

  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(window.history.state, '', `#${id}`);
    }
  };

  const indentClass = (level: number) => (level === 3 ? 'ps-7' : level === 4 ? 'ps-10' : 'ps-4');
</script>
