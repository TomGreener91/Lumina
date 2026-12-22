<template>
  <div
    v-if="hasError"
    class="my-6 flex h-48 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-slate-400"
  >
    <AlertCircle class="mb-2 h-8 w-8" />
    <span class="text-sm font-medium">Failed to load media</span>
    <span class="text-xs">{{ src }}</span>
  </div>

  <figure v-else class="group my-8">
    <div class="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
      <!-- eslint-disable-next-line vuejs-accessibility/media-has-caption -- authored content has no caption tracks -->
      <video
        v-if="isVideo"
        controls
        class="h-auto max-h-[600px] w-full object-contain"
        @error="hasError = true"
      >
        <source :src="src" :type="`video/${src.split('.').pop()}`" />
        Your browser does not support the video tag.
      </video>
      <img
        v-else
        :src="src"
        :alt="alt"
        class="h-auto max-h-[600px] w-full object-contain"
        loading="lazy"
        @error="hasError = true"
      />

      <!-- Type badge -->
      <div
        class="absolute end-3 top-3 flex items-center gap-1 rounded bg-black/50 px-2 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100"
      >
        <Film v-if="isVideo" class="h-3 w-3" />
        <ImageIcon v-else class="h-3 w-3" />
        {{ isVideo ? 'Video' : 'Image' }}
      </div>
    </div>

    <figcaption v-if="alt" class="mt-3 text-center text-sm text-slate-500 italic">
      {{ alt }}
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { AlertCircle, Film, Image as ImageIcon } from 'lucide-vue-next';

  const props = defineProps<{ src: string; alt: string }>();

  const hasError = ref(false);
  const isVideo = computed(() => /\.(mp4|webm|ogg)$/i.test(props.src));
</script>
