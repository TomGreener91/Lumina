<template>
  <StructureManagerModal
    v-if="auth.canEdit"
    :is-open="isManagerOpen"
    @close="isManagerOpen = false"
  />

  <!-- Mobile overlay -->
  <!-- eslint-disable-next-line vuejs-accessibility/click-events-have-key-events, vuejs-accessibility/no-static-element-interactions -- click-away backdrop -->
  <div
    class="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden"
    :class="isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'"
    @click="emit('close')"
  />

  <aside
    class="bg-surface fixed inset-y-0 start-0 z-50 flex h-full w-72 flex-col border-e border-slate-200 transition-transform duration-300 ease-in-out lg:static dark:border-slate-800"
    :class="isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
  >
    <!-- Mobile section switcher -->
    <div
      class="border-b border-slate-100 bg-slate-50/30 p-4 lg:hidden dark:border-slate-800 dark:bg-slate-950/30"
    >
      <button
        type="button"
        class="hover:border-primary-500 flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white p-2.5 text-slate-800 shadow-sm transition-all dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        @click="isSwitcherOpen = !isSwitcherOpen"
      >
        <div class="flex items-center gap-3">
          <div
            class="bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-md p-1.5"
          >
            <LayoutGrid class="h-4 w-4" />
          </div>
          <div class="text-start">
            <p
              class="text-[10px] font-bold tracking-widest text-slate-400 uppercase dark:text-slate-500"
            >
              Section
            </p>
            <p class="truncate text-sm font-bold">{{ title }}</p>
          </div>
        </div>
        <ArrowLeftRight
          class="h-4 w-4 text-slate-400 transition-transform"
          :class="{ 'rotate-90': isSwitcherOpen }"
        />
      </button>

      <div
        v-if="isSwitcherOpen"
        class="animate-in fade-in slide-in-from-top-2 mt-3 space-y-1 py-1 duration-200"
      >
        <template v-for="rootItem in navigationTree" :key="rootItem.path">
          <RouterLink
            v-if="getResolvedPath(rootItem)"
            :to="`/docs/${getResolvedPath(rootItem)}`"
            class="flex w-full items-center gap-3 rounded-md p-2 transition-colors"
            :class="
              rootItem.path === originalRootPath
                ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 font-semibold'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            "
            @click="isSwitcherOpen = false"
          >
            <div
              class="h-1.5 w-1.5 rounded-full"
              :class="rootItem.path === originalRootPath ? 'bg-primary-500' : 'bg-transparent'"
            />
            <span class="text-sm">{{ rootItem.title }}</span>
          </RouterLink>
        </template>
      </div>
    </div>

    <div class="custom-scrollbar flex-1 overflow-y-auto py-6">
      <div v-if="title" class="mb-4 flex items-center justify-between px-6">
        <RouterLink
          v-if="rootPath"
          :to="`/docs/${rootPath}`"
          class="block text-xs font-bold tracking-wider uppercase transition-colors"
          :class="
            route.path === `/docs/${rootPath}`
              ? 'text-primary-700 dark:text-primary-400'
              : 'text-primary-600 dark:text-primary-500 hover:text-primary-800 dark:hover:text-primary-300'
          "
          @click="emit('close')"
        >
          {{ title }}
        </RouterLink>
        <p
          v-else
          class="text-primary-600 dark:text-primary-500 text-xs font-bold tracking-wider uppercase"
        >
          {{ title }}
        </p>
        <button
          v-if="auth.canEdit"
          type="button"
          class="rounded p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:text-slate-600 dark:hover:bg-slate-800"
          title="Edit Structure"
          @click="isManagerOpen = true"
        >
          <Settings2 class="h-3.5 w-3.5" />
        </button>
      </div>
      <nav class="space-y-0.5">
        <TreeNode
          v-for="(item, idx) in items"
          :key="idx"
          :item="item"
          @item-click="emit('close')"
        />
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { ArrowLeftRight, LayoutGrid, Settings2 } from 'lucide-vue-next';
  import StructureManagerModal from '@/components/Doc/StructureManagerModal.vue';
  import { useNavigationTree } from '@/composables/useNavigationTree';
  import { useAuthStore } from '@/stores/auth.store';
  import type { NavItem } from '@/types';
  import { getResolvedPath } from '@/utils/navigation';
  import TreeNode from './TreeNode.vue';

  defineProps<{
    isOpen: boolean;
    items: NavItem[];
    title?: string;
    rootPath?: string;
    originalRootPath?: string;
  }>();
  const emit = defineEmits<{ close: [] }>();

  const auth = useAuthStore();
  const route = useRoute();
  const navigationTree = useNavigationTree();

  const isManagerOpen = ref(false);
  const isSwitcherOpen = ref(false);
</script>
