<template>
  <img v-if="brand.icon" :src="brand.icon" alt="" class="object-contain" :class="box" />
  <div
    v-else
    class="from-secondary-400 to-secondary-600 shadow-secondary-500/30 flex items-center justify-center bg-linear-to-br/srgb shadow-lg"
    :class="[box, size === 'sm' ? 'rounded-lg' : 'rounded-xl']"
  >
    <LuminaLogo class="text-white" :class="size === 'sm' ? 'h-4 w-4' : 'h-6 w-6'" />
  </div>
</template>

<script setup lang="ts">
  import { computed } from 'vue';
  import LuminaLogo from '@/components/Shared/LuminaLogo.vue';
  import { brand } from '@/branding';

  const props = defineProps<{ size: 'sm' | 'lg' }>();

  const box = computed(() => (props.size === 'sm' ? 'h-7 w-7' : 'h-12 w-12'));
</script>
