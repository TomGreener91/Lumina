<template>
  <div class="select-none">
    <div
      class="group flex items-center border-s-2 py-1.5 pe-3 transition-colors duration-200"
      :class="
        isActive
          ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/40'
          : 'border-transparent hover:border-slate-300 dark:hover:border-slate-700'
      "
      :style="{ paddingInlineStart: `${depth * 16 + 12}px` }"
    >
      <button
        v-if="hasChildren"
        type="button"
        :aria-label="isOpen ? `Collapse ${item.title}` : `Expand ${item.title}`"
        :aria-expanded="isOpen"
        class="me-1.5 rounded-md p-0.5 text-slate-400 transition-colors hover:bg-slate-200 focus:outline-none dark:text-slate-600 dark:hover:bg-slate-800"
        @click.prevent="isOpen = !isOpen"
      >
        <ChevronDown v-if="isOpen" class="h-3.5 w-3.5" />
        <ChevronRight v-else class="h-3.5 w-3.5" />
      </button>
      <span v-else class="w-[22px]" />

      <RouterLink
        v-if="resolvedPath"
        :to="`/docs/${resolvedPath}`"
        class="flex flex-1 items-center gap-2 truncate text-sm"
        :class="
          isActive
            ? 'text-primary-700 dark:text-primary-400 font-medium'
            : 'text-slate-600 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200'
        "
        @click="handleLinkClick"
      >
        <template v-if="hasChildren">
          <component
            :is="customIcon"
            v-if="customIcon"
            class="h-4 w-4"
            :class="isActive ? 'text-primary-600' : customTextColor"
          />
          <component
            :is="isOpen ? FolderOpen : Folder"
            v-else
            class="h-4 w-4"
            :class="isActive ? 'text-primary-500' : 'text-slate-400 dark:text-slate-600'"
          />
        </template>
        <template v-else>
          <component
            :is="customIcon"
            v-if="customIcon"
            class="h-4 w-4 opacity-90"
            :class="isActive ? 'text-primary-600' : customTextColor"
          />
          <div
            v-else
            class="h-1.5 w-1.5 rounded-full"
            :class="
              isActive
                ? 'bg-primary-500'
                : 'bg-slate-300 group-hover:bg-slate-400 dark:bg-slate-700 dark:group-hover:bg-slate-400'
            "
          />
        </template>

        <span class="truncate">{{ item.title }}</span>
      </RouterLink>
      <div
        v-else
        class="flex flex-1 cursor-pointer items-center gap-2 truncate text-sm text-slate-600 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-slate-200"
        role="button"
        tabindex="0"
        @click="isOpen = !isOpen"
        @keydown.enter="isOpen = !isOpen"
      >
        <component :is="customIcon" v-if="customIcon" class="h-4 w-4" :class="customTextColor" />
        <component :is="isOpen ? FolderOpen : Folder" v-else class="h-4 w-4 text-slate-400" />
        <span class="truncate">{{ item.title }}</span>
      </div>
    </div>

    <div
      v-if="hasChildren && isOpen"
      class="my-0.5 ms-[23px] border-s border-slate-100 dark:border-slate-800"
    >
      <TreeNode
        v-for="(child, idx) in item.children"
        :key="idx"
        :item="child"
        :depth="depth + 1"
        @item-click="emit('itemClick')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed, ref, watch } from 'vue';
  import { useRoute } from 'vue-router';
  import { ChevronDown, ChevronRight, Folder, FolderOpen } from 'lucide-vue-next';
  import type { NavItem } from '@/types';
  import { getColorClass, getIconComponent } from '@/utils/iconMap';
  import { getResolvedPath } from '@/utils/navigation';

  const props = withDefaults(defineProps<{ item: NavItem; depth?: number }>(), { depth: 0 });
  const emit = defineEmits<{ itemClick: [] }>();

  const route = useRoute();

  const isPage = (path?: string) => !!path && route.path.endsWith(`/docs/${path}`);
  const hasActiveChild = (node: NavItem): boolean =>
    isPage(node.path) || !!node.children?.some(hasActiveChild);

  const resolvedPath = computed(() => getResolvedPath(props.item));
  // Folders without a physical .md path are never "active" leaf pages
  const isActive = computed(() => isPage(props.item.path));
  const hasChildren = computed(() => !!props.item.children?.length);
  const customIcon = computed(() => (props.item.icon ? getIconComponent(props.item.icon) : null));
  const customTextColor = computed(() =>
    props.item.color
      ? getColorClass(props.item.color).split(' ')[0]
      : 'text-slate-400 dark:text-slate-600',
  );

  const isOpen = ref(hasActiveChild(props.item));

  watch(
    () => route.path,
    () => {
      if (hasActiveChild(props.item)) isOpen.value = true;
    },
  );

  const handleLinkClick = () => {
    if (hasChildren.value && !isOpen.value) isOpen.value = true;
    if (!hasChildren.value) emit('itemClick');
  };
</script>
