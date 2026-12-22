<template>
  <div
    class="my-6 rounded-xl border border-slate-200 bg-slate-50 p-6 font-mono text-sm dark:border-slate-800 dark:bg-slate-900/50"
  >
    <div class="space-y-1">
      <div
        v-for="(entry, idx) in entries"
        :key="idx"
        :style="{ paddingInlineStart: `${entry.depth * 1.25}rem` }"
        class="group flex cursor-default items-center gap-2 text-slate-600"
      >
        <div
          class="flex items-center gap-1.5 opacity-70 transition-opacity group-hover:opacity-100"
        >
          <File v-if="entry.isFile" class="h-3.5 w-3.5 text-slate-400" />
          <Folder v-else class="text-brand-500 fill-brand-500/10 h-3.5 w-3.5" />
          <span
            :class="
              entry.isFile
                ? 'text-slate-700 dark:text-slate-300'
                : 'font-bold text-slate-900 dark:text-white'
            "
            >{{ entry.label }}</span
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { File, Folder } from 'lucide-vue-next';

  const props = defineProps<{ content: string }>();

  const entries = computed(() =>
    props.content
      .split('\n')
      .filter((l) => l.trim().length > 0)
      .map((line) => {
        const name = line.trim();
        return {
          depth: Math.floor((line.match(/^(\s*)/)?.[1]?.length ?? 0) / 2),
          isFile: name.includes('.') || !name.endsWith('/'),
          label: name.replace(/\/$/, ''),
        };
      }),
  );
</script>
