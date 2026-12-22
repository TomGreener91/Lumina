<template>
  <div
    v-if="rows.length > 0"
    class="my-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
  >
    <div class="custom-scrollbar overflow-x-auto">
      <table class="w-full min-w-[600px] border-collapse text-start">
        <thead>
          <tr
            class="border-b border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/50"
          >
            <th
              v-for="heading in ['Property', 'Type', 'Default', 'Description']"
              :key="heading"
              class="px-6 py-4 text-start text-xs font-bold tracking-wider text-slate-400 uppercase"
            >
              {{ heading }}
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
          <tr
            v-for="(prop, idx) in rows"
            :key="idx"
            class="group transition-colors hover:bg-slate-50/30 dark:hover:bg-slate-800/30"
          >
            <td class="px-6 py-4">
              <div class="flex items-center gap-2">
                <span class="text-brand-600 dark:text-brand-400 font-mono text-sm font-bold">{{
                  prop.name
                }}</span>
                <span v-if="prop.required" class="text-rose-500" title="Required"
                  ><Asterisk class="h-3 w-3"
                /></span>
              </div>
            </td>
            <td class="px-6 py-4">
              <span
                class="rounded border px-2 py-0.5 font-mono text-[11px] font-bold"
                :class="TYPE_CLASSES[prop.type ?? ''] ?? DEFAULT_TYPE_CLASS"
                >{{ prop.type }}</span
              >
            </td>
            <td class="px-6 py-4">
              <code
                class="rounded bg-slate-50 px-1.5 py-0.5 font-mono text-xs text-slate-400 dark:bg-slate-800"
                >{{ prop.default !== undefined ? String(prop.default) : '-' }}</code
              >
            </td>
            <td class="px-6 py-4">
              <p class="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ prop.description }}
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import { Asterisk } from 'lucide-vue-next';

  interface PropRow {
    name?: string;
    type?: string;
    default?: unknown;
    description?: string;
    required?: boolean;
  }

  const props = defineProps<{ content: string }>();

  const TYPE_CLASSES: Record<string, string> = {
    string: 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20',
    number: 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-900/20',
    boolean: 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20',
    object: 'bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-900/20',
    array: 'bg-cyan-50 text-cyan-600 border-cyan-100 dark:bg-cyan-900/20',
    function: 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-900/20',
  };
  const DEFAULT_TYPE_CLASS = 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800';

  const rows = computed<PropRow[]>(() => {
    try {
      const parsed: unknown = JSON.parse(props.content);
      return Array.isArray(parsed) ? (parsed as PropRow[]) : [];
    } catch {
      return [];
    }
  });
</script>
