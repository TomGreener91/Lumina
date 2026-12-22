<template>
  <img v-if="brand.icon" :src="brand.icon" alt="" class="object-contain" :class="box" />
  <div
    v-else
    class="flex items-center justify-center bg-linear-to-br/srgb from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30"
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
