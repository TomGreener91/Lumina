<template>
  <div
    class="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4 dark:bg-slate-950"
  >
    <div
      class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="mb-8 flex flex-col items-center justify-center">
        <div
          class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br/srgb from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30"
        >
          <LuminaLogo class="h-6 w-6 text-white" />
        </div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Welcome to Lumina</h1>
        <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Sign in to view and edit documentation
        </p>
      </div>

      <form class="flex flex-col gap-5" @submit.prevent="handleSubmit">
        <div
          v-if="error"
          class="rounded-lg border border-red-100 bg-red-50 p-4 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
        >
          {{ error }}
        </div>
        <div
          v-if="message"
          class="rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-600 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400"
        >
          {{ message }}
        </div>

        <div class="flex flex-col gap-2">
          <label :for="emailId" class="text-sm font-semibold text-slate-700 dark:text-slate-300"
            >Email Address</label
          >
          <input
            :id="emailId"
            v-model="email"
            type="email"
            required
            class="focus:ring-brand-500/50 focus:border-brand-500 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-slate-900 transition-colors focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            placeholder="you@example.com"
          />
        </div>

        <div class="flex flex-col gap-2">
          <label :for="passwordId" class="text-sm font-semibold text-slate-700 dark:text-slate-300"
            >Password</label
          >
          <input
            :id="passwordId"
            v-model="password"
            type="password"
            required
            class="focus:ring-brand-500/50 focus:border-brand-500 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-slate-900 transition-colors focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            placeholder="••••••••"
          />
          <button
            type="button"
            :disabled="loading || !auth.isReady"
            class="text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 self-end text-sm transition-colors"
            @click="handleResetPassword"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          :disabled="loading || !auth.isReady"
          class="bg-brand-600 hover:bg-brand-700 shadow-brand-500/20 mt-4 w-full rounded-lg py-3 font-semibold text-white shadow-md transition-colors disabled:cursor-not-allowed disabled:opacity-50"
        >
          {{ loading ? 'Processing...' : 'Sign In' }}
        </button>
      </form>

      <div v-if="isDemoMode" class="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
        <button
          type="button"
          :disabled="loading || !auth.isReady"
          class="w-full rounded-lg border border-amber-200 bg-amber-50 px-4 py-2.5 font-semibold text-amber-800 transition-colors hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-300 dark:hover:bg-amber-950/60"
          @click="handleDemoLogin"
        >
          {{ loading ? 'Signing in...' : 'Demo Login (Editor)' }}
        </button>
        <p class="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
          Try editing and staging changes without creating real pull requests.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, useId, watchEffect } from 'vue';
  import { useRouter } from 'vue-router';
  import {
    sendPasswordResetEmail,
    signInWithCustomToken,
    signInWithEmailAndPassword,
  } from 'firebase/auth';
  import LuminaLogo from '@/components/Shared/LuminaLogo.vue';
  import { demoLogin } from '@/services/admin.service';
  import { auth as firebaseAuth } from '@/services/firebase.service';
  import { useAuthStore } from '@/stores/auth.store';
  import { errorMessage } from '@/utils/errors';

  const auth = useAuthStore();
  const router = useRouter();
  const emailId = useId();
  const passwordId = useId();
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

  const email = ref('');
  const password = ref('');
  const error = ref('');
  const message = ref('');
  const loading = ref(false);

  // Where the route guard sent us from, if anywhere
  const from = (window.history.state as { from?: string } | null)?.from || '/';

  // Already signed in (or just signed in): leave the login page
  watchEffect(() => {
    if (auth.isReady && auth.user) void router.replace(from);
  });

  const run = async (action: () => Promise<unknown>, fallback: string) => {
    error.value = '';
    message.value = '';
    loading.value = true;
    try {
      await action();
    } catch (err) {
      error.value = errorMessage(err, fallback);
    } finally {
      loading.value = false;
    }
  };

  const handleResetPassword = () => {
    if (!email.value) {
      error.value = 'Please enter your email address to reset your password.';
      return;
    }
    void run(async () => {
      await sendPasswordResetEmail(firebaseAuth, email.value);
      message.value = 'Password reset email sent! Check your inbox.';
    }, 'Failed to send reset email.');
  };

  const handleSubmit = () =>
    run(async () => {
      await signInWithEmailAndPassword(firebaseAuth, email.value, password.value);
      await router.replace(from);
    }, 'An error occurred during authentication.');

  const handleDemoLogin = () =>
    run(async () => {
      await signInWithCustomToken(firebaseAuth, await demoLogin());
      await router.replace(from);
    }, 'Demo login failed.');
</script>
