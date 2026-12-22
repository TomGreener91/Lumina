<template>
  <RouterView v-slot="{ Component }">
    <ProtectedRoute
      v-if="route.matched[0]?.meta.requiresAuth"
      :required-role="route.matched[0].meta.requiredRole"
      :allow-during-password-reset="route.meta.allowDuringPasswordReset"
    >
      <component :is="Component" />
    </ProtectedRoute>
    <component :is="Component" v-else />
  </RouterView>
</template>

<script setup lang="ts">
  import { useRoute } from 'vue-router';
  import ProtectedRoute from '@/components/Auth/ProtectedRoute.vue';

  const route = useRoute();
</script>
