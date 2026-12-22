<template>
  <div
    v-if="!auth.isReady"
    class="flex h-screen w-full items-center justify-center bg-white dark:bg-slate-950"
  >
    <Loader2 class="text-brand-500 h-8 w-8 animate-spin" />
  </div>

  <div
    v-else-if="isDenied"
    class="flex h-full min-h-[60vh] w-full items-center justify-center bg-white p-6 dark:bg-slate-950"
  >
    <div
      class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg dark:border-slate-800 dark:bg-slate-900"
    >
      <div
        class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
      >
        <ShieldAlert class="h-6 w-6" />
      </div>
      <h2 class="mb-2 text-xl font-bold text-slate-900 dark:text-white">Access Denied</h2>
      <p class="mb-6 text-sm text-slate-600 dark:text-slate-400">
        This page requires
        <span class="font-semibold capitalize">{{ requiredRole }}</span> privileges. Your current
        role is <span class="font-semibold capitalize">{{ auth.role }}</span>.
      </p>
      <RouterLink
        to="/"
        class="bg-brand-600 hover:bg-brand-700 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors"
      >
        <ArrowLeft class="h-4 w-4" />
        Back to Home
      </RouterLink>
    </div>
  </div>

  <slot v-else-if="!redirectTo" />
</template>

<script setup lang="ts">
  import { computed, watchEffect } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import { ArrowLeft, Loader2, ShieldAlert } from 'lucide-vue-next';
  import { hasRequiredRole, useAuthStore } from '@/stores/auth.store';
  import type { UserRole } from '@/types';

  const props = defineProps<{ requiredRole?: UserRole; allowDuringPasswordReset?: boolean }>();

  const auth = useAuthStore();
  const route = useRoute();
  const router = useRouter();

  const redirectTo = computed(() => {
    if (!auth.isReady) return null;
    if (!auth.user) return '/login';
    if (auth.mustChangePassword && !props.allowDuringPasswordReset) return '/change-password';
    return null;
  });

  const isDenied = computed(
    () =>
      !redirectTo.value && !!props.requiredRole && !hasRequiredRole(auth.role, props.requiredRole),
  );

  watchEffect(() => {
    if (redirectTo.value === '/login') {
      // Remember where the user was heading so login can return them there
      void router.replace({ path: '/login', state: { from: route.path } });
    } else if (redirectTo.value) {
      void router.replace(redirectTo.value);
    }
  });
</script>
