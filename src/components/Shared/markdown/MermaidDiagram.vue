<template>
  <div
    v-if="error"
    class="my-6 flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600 dark:bg-rose-900/10"
  >
    <AlertCircle class="h-5 w-5" />{{ error }}
  </div>

  <template v-else>
    <div
      class="custom-scrollbar group hover:border-primary-500/50 hover:shadow-primary-500/5 relative my-8 cursor-zoom-in overflow-x-auto rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/20"
      role="button"
      tabindex="0"
      @click="isExpanded = true"
      @keydown.enter="isExpanded = true"
    >
      <div
        class="absolute end-4 top-4 translate-y-2 transform rounded-lg bg-slate-100 p-2 text-slate-400 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 dark:bg-slate-800"
      >
        <Maximize2 class="h-4 w-4" />
      </div>
      <div class="mermaid flex justify-center" v-html="svg" />
    </div>

    <!-- eslint-disable-next-line vuejs-accessibility/click-events-have-key-events, vuejs-accessibility/no-static-element-interactions -- backdrop; the close button is the keyboard path -->
    <div
      v-if="isExpanded"
      class="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md duration-300 sm:p-12"
      @click="isExpanded = false"
    >
      <button
        type="button"
        aria-label="Close diagram"
        class="absolute end-6 top-6 z-[110] rounded-full bg-slate-800/50 p-3 text-white transition-colors hover:bg-slate-700"
        @click="isExpanded = false"
      >
        <X class="h-6 w-6" />
      </button>

      <!-- eslint-disable-next-line vuejs-accessibility/click-events-have-key-events, vuejs-accessibility/no-static-element-interactions -- stops backdrop close -->
      <div class="flex h-full w-full items-center justify-center p-4 sm:p-8" @click.stop>
        <div
          class="animate-in zoom-in-95 flex h-[85vh] w-full max-w-7xl items-center justify-center rounded-2xl bg-white p-4 shadow-2xl duration-300 sm:p-8 [&>svg]:h-full [&>svg]:w-full"
          v-html="svg.replace(/max-width:\s*[^;]+;?/g, '')"
        />
      </div>
    </div>
  </template>
</template>

<script setup lang="ts">
  import { onBeforeUnmount, ref, watch } from 'vue';
  import { AlertCircle, Maximize2, X } from 'lucide-vue-next';
  import mermaid from 'mermaid';
  import { brand } from '@/branding';
  import { mermaidTheme } from '@/utils/mermaidTheme';

  const props = defineProps<{ content: string }>();

  const svg = ref('');
  const error = ref<string | null>(null);
  const isExpanded = ref(false);

  const diagramTheme = mermaidTheme(brand.colors);

  mermaid.initialize({
    startOnLoad: true,
    theme: diagramTheme ? 'base' : 'default',
    themeVariables: diagramTheme ?? {},
    securityLevel: 'loose',
    fontFamily: 'Inter',
  });

  watch(
    () => props.content,
    async (content) => {
      try {
        const id = `mermaid-${Math.random().toString(36).slice(2, 11)}`;
        const rendered = await mermaid.render(id, content);
        svg.value = rendered.svg;
        error.value = null;
      } catch {
        error.value = 'Failed to render diagram.';
      }
    },
    { immediate: true },
  );

  watch(isExpanded, (expanded) => {
    document.body.style.overflow = expanded ? 'hidden' : '';
  });

  onBeforeUnmount(() => {
    document.body.style.overflow = '';
  });
</script>
