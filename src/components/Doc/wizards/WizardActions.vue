<template>
  <div class="flex justify-end gap-3 border-t pt-4 dark:border-slate-800">
    <button type="button" class="px-4 py-2 text-sm text-slate-500" @click="emit('cancel')">
      Cancel
    </button>
    <button
      type="button"
      class="bg-primary-600 rounded-lg px-6 py-2 text-sm font-bold text-white shadow-md"
      @click="emit('confirm')"
    >
      {{ label }}
    </button>
  </div>
</template>

<script setup lang="ts">
  defineProps<{ label: string }>();
  const emit = defineEmits<{ confirm: []; cancel: [] }>();
</script>
