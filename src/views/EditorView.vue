<template>
  <div v-if="isLoading" class="flex h-screen items-center justify-center">
    <Loader2 class="text-brand-500 h-8 w-8 animate-spin" />
  </div>
  <div v-else-if="!doc">Doc not found</div>
  <div v-else class="flex h-screen flex-col bg-white dark:bg-slate-950">
    <div
      v-if="activeWizard"
      class="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm duration-200"
    >
      <div
        class="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div
          class="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/30"
        >
          <div class="flex items-center gap-2">
            <Wand2 class="text-brand-600 h-4 w-4" />
            <h3 class="font-bold text-slate-800 dark:text-white">
              {{ WIZARDS[activeWizard].title }}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close"
            class="text-slate-400 hover:text-slate-600"
            @click="activeWizard = null"
          >
            <X class="h-5 w-5" />
          </button>
        </div>
        <div class="p-6">
          <component
            :is="WIZARDS[activeWizard].component"
            :key="activeWizard"
            v-bind="WIZARDS[activeWizard].props"
            @insert="insertText"
            @cancel="activeWizard = null"
            @file-upload="addAsset"
          />
        </div>
      </div>
    </div>

    <PageSettingsModal
      v-if="showSettings"
      v-model="settings"
      @close="showSettings = false"
      @save="saveSettings"
    />

    <header
      class="relative z-30 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="flex items-center gap-4">
        <button
          type="button"
          aria-label="Back"
          class="rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          @click="router.back()"
        >
          <ArrowLeft class="h-5 w-5" />
        </button>
        <h1 class="flex items-center gap-2 text-lg font-bold text-slate-800 dark:text-white">
          Editing:
          <span
            class="rounded bg-slate-100 px-2 py-0.5 font-mono text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-400"
            >{{ doc.id }}.md</span
          >
        </h1>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="me-2 flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          @click="showSettings = true"
        >
          <Settings class="h-4 w-4" /> Settings
        </button>
        <div
          class="me-2 flex rounded-lg bg-slate-100 p-1 text-sm font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400"
        >
          <button
            type="button"
            class="flex items-center gap-2 rounded-md px-3 py-1.5 transition-all"
            :class="!showPreview ? ACTIVE_VIEW : INACTIVE_VIEW"
            @click="showPreview = false"
          >
            <FileText class="h-4 w-4" /> Write
          </button>
          <button
            type="button"
            class="flex items-center gap-2 rounded-md px-3 py-1.5 transition-all"
            :class="showPreview ? ACTIVE_VIEW : INACTIVE_VIEW"
            @click="showPreview = true"
          >
            <ArrowLeft class="h-4 w-4 rotate-180" /> Preview
          </button>
        </div>
        <div class="flex items-center gap-2">
          <span v-if="saveError" class="me-2 text-sm text-red-500">{{ saveError }}</span>
          <span v-if="saveSuccess" class="me-2 animate-pulse text-sm text-emerald-500"
            >Changes Staged!</span
          >
          <button
            type="button"
            :disabled="isSaving"
            class="bg-brand-600 hover:bg-brand-700 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold text-white shadow-sm transition-colors disabled:opacity-50"
            @click="save"
          >
            <Save class="h-4 w-4" />
            {{ isSaving ? 'Staging...' : 'Stage Changes' }}
          </button>
        </div>
      </div>
    </header>

    <div class="flex flex-1 overflow-hidden">
      <div
        class="flex flex-1 flex-col"
        :class="{
          'hidden border-slate-200 lg:flex lg:border-e dark:border-slate-800': showPreview,
        }"
      >
        <div
          class="flex flex-wrap items-center gap-x-1 gap-y-2 border-b border-slate-200 bg-gray-50 px-4 py-2 dark:border-slate-800 dark:bg-slate-900/50"
        >
          <template v-for="(group, groupIndex) in TOOL_GROUPS" :key="groupIndex">
            <div
              v-if="groupIndex > 0"
              class="mx-1 h-4 w-px self-center bg-slate-300 dark:bg-slate-700"
            />
            <div class="me-2 flex items-center gap-0.5">
              <button
                v-for="tool in group"
                :key="tool.title"
                type="button"
                class="rounded p-1.5 text-slate-600 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800"
                :class="{ 'px-2 text-xs font-bold': tool.text }"
                :title="tool.title"
                @click="tool.run"
              >
                <component :is="tool.icon" v-if="tool.icon" class="h-4 w-4" />
                <template v-else>{{ tool.text }}</template>
              </button>
            </div>
          </template>
          <div class="mx-1 h-4 w-px self-center bg-slate-300 dark:bg-slate-700" />
          <div class="flex items-center gap-1.5">
            <button
              v-for="tool in BLOCK_TOOLS"
              :key="tool.wizard"
              type="button"
              class="hover:bg-brand-50 hover:text-brand-600 flex items-center gap-1.5 rounded bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 transition-colors dark:bg-slate-800 dark:text-slate-400"
              :title="tool.title"
              @click="activeWizard = tool.wizard"
            >
              <component :is="tool.icon" class="h-3.5 w-3.5" /> {{ tool.label }}
            </button>
          </div>
        </div>
        <div class="relative flex-1">
          <textarea
            ref="textarea"
            v-model="markdownContent"
            aria-label="Markdown content"
            class="custom-scrollbar absolute inset-0 h-full w-full resize-none bg-white p-8 font-mono text-sm leading-relaxed text-slate-800 outline-none dark:bg-slate-950 dark:text-slate-200"
            placeholder="Start writing markdown..."
          />
        </div>
      </div>
      <div
        v-if="showPreview"
        class="custom-scrollbar flex-1 overflow-y-auto bg-slate-50 p-8 dark:bg-slate-900"
      >
        <div
          class="mx-auto min-h-full max-w-3xl rounded-xl border border-slate-200 bg-white p-12 shadow-sm dark:border-slate-800 dark:bg-slate-950"
        >
          <h1 class="mb-8 text-4xl font-extrabold text-slate-900 dark:text-white">
            {{ doc.title }}
          </h1>
          <div class="max-w-none">
            <MarkdownRenderer
              :content="markdownContent"
              :current-doc-id="doc.id"
              :staged-assets="stagedAssets"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, markRaw, nextTick, ref, useTemplateRef, type Component } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import {
    ArrowLeft,
    Bold,
    Code,
    FileText,
    Film,
    FolderTree,
    Image as ImageIcon,
    Italic,
    Layers,
    Link as LinkIcon,
    List,
    ListOrdered,
    Loader2,
    MessageSquare,
    Quote,
    Save,
    Settings,
    Table,
    Wand2,
    X,
  } from 'lucide-vue-next';
  import PageSettingsModal from '@/components/Doc/PageSettingsModal.vue';
  import CalloutWizard from '@/components/Doc/wizards/CalloutWizard.vue';
  import FolderWizard from '@/components/Doc/wizards/FolderWizard.vue';
  import MediaWizard from '@/components/Doc/wizards/MediaWizard.vue';
  import PropsWizard from '@/components/Doc/wizards/PropsWizard.vue';
  import TabsWizard from '@/components/Doc/wizards/TabsWizard.vue';
  import MarkdownRenderer from '@/components/Shared/MarkdownRenderer';
  import { useDocEditor } from '@/composables/useDocEditor';

  type Wizard = 'props' | 'tabs' | 'folder' | 'callout' | 'image' | 'video';

  const WIZARDS: Record<Wizard, { title: string; component: Component; props?: object }> = {
    props: { title: 'Props Table Wizard', component: markRaw(PropsWizard) },
    tabs: { title: 'Tabbed Content Wizard', component: markRaw(TabsWizard) },
    folder: { title: 'Folder Structure Builder', component: markRaw(FolderWizard) },
    callout: { title: 'Callout Wizard', component: markRaw(CalloutWizard) },
    image: { title: 'Image Wizard', component: markRaw(MediaWizard), props: { type: 'image' } },
    video: { title: 'Video Wizard', component: markRaw(MediaWizard), props: { type: 'video' } },
  };

  const ACTIVE_VIEW = 'bg-white dark:bg-slate-700 shadow-sm text-brand-600 dark:text-brand-400';
  const INACTIVE_VIEW = 'hover:text-slate-900 dark:hover:text-white';

  const BLOCK_TOOLS = [
    { wizard: 'callout', title: 'Insert Callout', label: 'Callout', icon: MessageSquare },
    { wizard: 'props', title: 'Insert Props Table', label: 'Props', icon: Table },
    { wizard: 'tabs', title: 'Insert Tabs', label: 'Tabs', icon: Layers },
    { wizard: 'folder', title: 'Insert Folder Tree', label: 'Folder', icon: FolderTree },
  ] as const;

  const route = useRoute();
  const router = useRouter();
  const textarea = useTemplateRef<HTMLTextAreaElement>('textarea');
  const docId = computed(() => (route.params.docId as string | undefined) ?? '');

  const {
    doc,
    markdownContent,
    settings,
    stagedAssets,
    isLoading,
    isSaving,
    saveSuccess,
    saveError,
    addAsset,
    applySettings,
    save,
  } = useDocEditor(docId);

  const showPreview = ref(false);
  const showSettings = ref(false);
  const activeWizard = ref<Wizard | null>(null);

  const insertText = async (text: string) => {
    const element = textarea.value;
    if (!element) return;
    const { selectionStart: start, selectionEnd: end } = element;
    markdownContent.value =
      markdownContent.value.substring(0, start) + text + markdownContent.value.substring(end);
    activeWizard.value = null;
    await nextTick();
    element.focus();
    element.setSelectionRange(start + text.length, start + text.length);
  };

  const saveSettings = () => {
    applySettings();
    showSettings.value = false;
  };

  interface Tool {
    title: string;
    run: () => void;
    icon?: Component;
    text?: string;
  }

  const insert = (title: string, icon: Component, text: string): Tool => ({
    title,
    icon,
    run: () => void insertText(text),
  });

  const TOOL_GROUPS: Tool[][] = [
    [
      insert('Bold', Bold, '**bold**'),
      insert('Italic', Italic, '_italic_'),
      { title: 'Strikethrough', text: 'S', run: () => void insertText('~~strikethrough~~') },
      insert('Blockquote', Quote, '\n> quote\n'),
    ],
    [
      insert('Bullet List', List, '\n- Item'),
      insert('Ordered List', ListOrdered, '\n1. Item'),
      insert('Hyperlink', LinkIcon, '[Link Text](https://example.com)'),
      insert('Code Block', Code, '\n```typescript\n// code\n```\n'),
    ],
    [
      { title: 'Insert Image', icon: ImageIcon, run: () => (activeWizard.value = 'image') },
      { title: 'Insert Video', icon: Film, run: () => (activeWizard.value = 'video') },
    ],
  ];
</script>
