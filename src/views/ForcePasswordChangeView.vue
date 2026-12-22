<template>
  <div
    class="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4 dark:bg-slate-950"
  >
    <div
      class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="mb-6 flex flex-col items-center justify-center text-center">
        <div
          class="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br/srgb from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30"
        >
          <LuminaLogo class="h-6 w-6 text-white" />
        </div>
        <div
          class="mb-3 inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400"
        >
          <ShieldAlert class="h-3.5 w-3.5" />
          Password Update Required
        </div>
        <h1 class="text-2xl font-bold text-slate-900 dark:text-white">Set a New Password</h1>
        <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
          An administrator requires you to replace your temporary password for
          <span class="font-medium text-slate-700 dark:text-slate-200">{{ auth.user?.email }}</span>
          before continuing.
        </p>
      </div>

      <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
        <div
          v-if="error"
          class="rounded-lg border border-red-100 bg-red-50 p-3.5 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
        >
          {{ error }}
        </div>

        <div v-if="needsReauth" class="flex flex-col gap-1.5">
          <label :for="currentId" class="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Current Temporary Password
          </label>
          <PasswordInput
            v-model="currentPassword"
            v-model:visible="showCurrentPassword"
            :input-id="currentId"
            placeholder="Enter temporary password"
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <label :for="newId" class="text-sm font-semibold text-slate-700 dark:text-slate-300">
            New Password
          </label>
          <PasswordInput
            v-model="newPassword"
            v-model:visible="showNewPassword"
            :input-id="newId"
            :minlength="8"
            placeholder="At least 8 characters"
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <label :for="confirmId" class="text-sm font-semibold text-slate-700 dark:text-slate-300">
            Confirm New Password
          </label>
          <input
            :id="confirmId"
            v-model="confirmPassword"
            :type="showNewPassword ? 'text' : 'password'"
            required
            minlength="8"
            class="focus:ring-brand-500/50 focus:border-brand-500 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-slate-900 transition-colors focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            placeholder="Re-enter your new password"
          />
        </div>

        <button
          type="submit"
          :disabled="loading || !auth.isReady"
          class="bg-brand-600 hover:bg-brand-700 shadow-brand-500/20 mt-2 flex w-full items-center justify-center gap-2 rounded-lg py-3 font-semibold text-white shadow-md transition-colors disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Loader2 v-if="loading" class="h-4 w-4 animate-spin" />
          <KeyRound v-else class="h-4 w-4" />
          {{ loading ? 'Updating Password...' : 'Save Password & Continue' }}
        </button>

        <button
          type="button"
          :disabled="loading"
          class="flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          @click="handleSignOut"
        >
          <LogOut class="h-4 w-4" />
          Sign Out
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, useId, watchEffect } from 'vue';
  import { useRouter } from 'vue-router';
  import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
  import { KeyRound, Loader2, LogOut, ShieldAlert } from 'lucide-vue-next';
  import PasswordInput from '@/components/Auth/PasswordInput.vue';
  import LuminaLogo from '@/components/Shared/LuminaLogo.vue';
  import { completePasswordReset } from '@/services/admin.service';
  import { useAuthStore } from '@/stores/auth.store';
  import { errorCode, errorMessage } from '@/utils/errors';

  const auth = useAuthStore();
  const router = useRouter();
  const currentId = useId();
  const newId = useId();
  const confirmId = useId();

  const newPassword = ref('');
  const confirmPassword = ref('');
  const currentPassword = ref('');
  const needsReauth = ref(false);
  const showNewPassword = ref(false);
  const showCurrentPassword = ref(false);
  const loading = ref(false);
  const error = ref('');

  // Nothing to change: go home (signed-out users are handled by the route guard)
  watchEffect(() => {
    if (auth.isReady && auth.user && !auth.mustChangePassword) void router.replace('/');
  });

  const handleSubmit = async () => {
    const user = auth.user;
    if (!user) return;

    error.value = '';

    if (newPassword.value.length < 8) {
      error.value = 'New password must be at least 8 characters long.';
      return;
    }

    if (newPassword.value !== confirmPassword.value) {
      error.value = 'Passwords do not match.';
      return;
    }

    loading.value = true;
    try {
      if (needsReauth.value) {
        if (!currentPassword.value || !user.email) {
          error.value = 'Please enter your current temporary password.';
          return;
        }
        const credential = EmailAuthProvider.credential(user.email, currentPassword.value);
        await reauthenticateWithCredential(user, credential);
      }

      await updatePassword(user, newPassword.value);
      await completePasswordReset();
      await auth.refreshClaims();
      await router.replace('/');
    } catch (err) {
      if (errorCode(err) === 'auth/requires-recent-login') {
        needsReauth.value = true;
        error.value = 'Please enter your current temporary password to confirm this change.';
      } else {
        error.value = errorMessage(err, 'Failed to update password.');
      }
    } finally {
      loading.value = false;
    }
  };

  const handleSignOut = async () => {
    await auth.logout();
    await router.replace('/login');
  };
</script>
