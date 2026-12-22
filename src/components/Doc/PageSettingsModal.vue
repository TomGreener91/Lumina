<template>
  <div
    class="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm duration-200"
  >
    <div
      class="bg-surface flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 shadow-2xl dark:border-slate-800"
    >
      <div
        class="flex shrink-0 items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/30"
      >
        <div class="flex items-center gap-2">
          <Settings class="text-primary-600 h-5 w-5" />
          <h3 class="font-bold text-slate-800 dark:text-white">Page Settings</h3>
        </div>
        <button
          type="button"
          aria-label="Close"
          class="text-slate-400 hover:text-slate-600"
          @click="emit('close')"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="flex-1 space-y-5 overflow-y-auto p-6">
        <div class="grid grid-cols-2 gap-5">
          <div class="col-span-2">
            <label :for="`${formId}-title`" :class="LABEL">Title</label>
            <input :id="`${formId}-title`" v-model="settings.title" type="text" :class="FIELD" />
          </div>

          <div class="col-span-2">
            <label :for="`${formId}-summary`" :class="LABEL">Summary</label>
            <textarea
              :id="`${formId}-summary`"
              v-model="settings.summary"
              rows="2"
              :class="[FIELD, 'resize-none']"
            />
          </div>

          <div>
            <label :for="`${formId}-icon`" :class="LABEL">Icon</label>
            <select
              :id="`${formId}-icon`"
              :value="iconNames.includes(settings.icon) ? settings.icon : ''"
              :class="FIELD"
              @change="settings.icon = ($event.target as HTMLSelectElement).value"
            >
              <option value="">Select Icon...</option>
              <option v-for="name in iconNames" :key="name" :value="name">{{ name }}</option>
            </select>
          </div>

          <div>
            <label :for="`${formId}-color`" :class="LABEL">Color</label>
            <select
              :id="`${formId}-color`"
              :value="colorNames.includes(settings.color) ? settings.color : ''"
              :class="[FIELD, 'capitalize']"
              @change="settings.color = ($event.target as HTMLSelectElement).value"
            >
              <option value="">Select Color...</option>
              <option v-for="name in colorNames" :key="name" :value="name">{{ name }}</option>
            </select>
          </div>

          <div>
            <label :for="`${formId}-order`" :class="LABEL">Sort Order</label>
            <input
              :id="`${formId}-order`"
              :value="settings.order"
              type="number"
              placeholder="e.g. 1"
              :class="FIELD"
              @input="settings.order = ($event.target as HTMLInputElement).value"
            />
          </div>

          <div>
            <label :for="`${formId}-tags`" :class="LABEL">Tags (Comma separated)</label>
            <input
              :id="`${formId}-tags`"
              v-model="settings.tags"
              type="text"
              placeholder="guide, react, ui"
              :class="FIELD"
            />
          </div>

          <div
            class="col-span-2 flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50"
          >
            <div>
              <h4 class="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-white">
                <Pin class="text-primary-500 h-4 w-4" /> Pin this page
              </h4>
              <p class="mt-1 text-xs text-slate-500">
                Pinned pages appear in the quick access section of the sidebar.
              </p>
            </div>
            <label
              :for="`${formId}-pinned`"
              class="relative inline-flex cursor-pointer items-center"
            >
              <input
                :id="`${formId}-pinned`"
                v-model="settings.pinned"
                type="checkbox"
                aria-label="Pin this page"
                class="peer sr-only"
              />
              <div
                class="peer peer-checked:bg-primary-500 dark:peer-checked:bg-primary-500 h-6 w-11 rounded-full bg-slate-200 peer-focus:outline-none after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-slate-300 after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white dark:border-slate-600 dark:bg-slate-700 dark:peer-checked:after:border-white"
              ></div>
            </label>
          </div>
        </div>
      </div>

      <div
        class="flex shrink-0 justify-end gap-3 border-t bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/30"
      >
        <button
          type="button"
          class="px-4 py-2 text-sm font-medium text-slate-500"
          @click="emit('close')"
        >
          Cancel
        </button>
        <button
          type="button"
          class="bg-primary-600 hover:bg-primary-700 rounded-lg px-6 py-2 text-sm font-bold text-white shadow-md"
          @click="emit('save')"
        >
          Save Settings
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { useId } from 'vue';
  import { Pin, Settings, X } from 'lucide-vue-next';
  import type { PageSettings } from '@/types';
  import { colorNames, iconNames } from '@/utils/iconMap';

  const emit = defineEmits<{ close: []; save: [] }>();
  const settings = defineModel<PageSettings>({ required: true });

  const LABEL = 'block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5';
  const FIELD =
    'w-full px-3 py-2 text-sm border rounded-lg dark:bg-slate-900 dark:border-slate-700 dark:text-white outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500';

  const formId = useId();
</script>
