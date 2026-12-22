<template>
  <div class="space-y-4">
    <div v-if="type === 'image'">
      <label
        :for="`${formId}-file`"
        class="mb-2 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
        >Upload File</label
      >
      <input
        :id="`${formId}-file`"
        type="file"
        accept="image/*"
        class="w-full rounded-lg border px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
        @change="handleFileChange"
      />
    </div>
    <div class="my-2 flex items-center gap-4">
      <div class="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
      <span class="text-xs font-bold text-slate-400 uppercase">OR</span>
      <div class="h-px flex-1 bg-slate-200 dark:bg-slate-800"></div>
    </div>
    <div>
      <label
        :for="`${formId}-url`"
        class="mb-2 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
        >URL / Source</label
      >
      <input
        :id="`${formId}-url`"
        v-model="url"
        :placeholder="
          type === 'image' ? 'https://example.com/image.png' : 'https://example.com/video.mp4'
        "
        class="w-full rounded-lg border px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
      />
    </div>
    <div>
      <label
        :for="`${formId}-alt`"
        class="mb-2 block text-[10px] font-bold tracking-widest text-slate-400 uppercase"
        >Alt Text / Caption</label
      >
      <input
        :id="`${formId}-alt`"
        v-model="alt"
        placeholder="Describe the media content..."
        class="w-full rounded-lg border px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
      />
    </div>
    <div class="flex justify-end gap-3 border-t pt-4 dark:border-slate-800">
      <button type="button" class="px-4 py-2 text-sm text-slate-500" @click="emit('cancel')">
        Cancel
      </button>
      <button
        type="button"
        class="bg-primary-600 rounded-lg px-6 py-2 text-sm font-bold text-white shadow-md"
        @click="handleInsert"
      >
        Insert {{ type === 'image' ? 'Image' : 'Video' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { onBeforeUnmount, ref, useId } from 'vue';
  import { safeAssetName } from '@/utils/assets';

  defineProps<{ type: 'image' | 'video' }>();
  const emit = defineEmits<{ insert: [markdown: string]; cancel: []; fileUpload: [file: File] }>();

  const formId = useId();
  const url = ref('');
  const alt = ref('');
  let file: File | null = null;
  let localUrl = '';

  onBeforeUnmount(() => URL.revokeObjectURL(localUrl));

  const handleFileChange = (e: Event) => {
    const selected = (e.target as HTMLInputElement).files?.[0];
    if (!selected) return;
    file = selected;
    URL.revokeObjectURL(localUrl);
    localUrl = URL.createObjectURL(selected);
    url.value = localUrl;
    alt.value = selected.name;
  };

  const handleInsert = () => {
    if (file) {
      emit('fileUpload', file);
      const safeName = safeAssetName(file.name);
      emit('insert', `\n![${alt.value || safeName}](/images/uploads/${safeName})\n`);
    } else {
      emit('insert', `\n![${alt.value}](${url.value})\n`);
    }
  };
</script>
