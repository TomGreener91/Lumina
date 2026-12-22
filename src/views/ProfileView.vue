<template>
  <div v-if="auth.user" class="custom-scrollbar h-full overflow-y-auto">
    <div class="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div
        class="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5 dark:border-slate-800"
      >
        <div>
          <h1 class="text-3xl font-bold text-slate-900 dark:text-white">Your Profile</h1>
          <div class="mt-2.5 flex flex-wrap items-center gap-2.5 text-sm">
            <span
              class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              aria-hidden="true"
            >
              {{ getInitials(auth.user.displayName || auth.user.email) }}
            </span>
            <span v-if="auth.user.displayName" class="font-medium text-slate-900 dark:text-white">
              {{ auth.user.displayName }}
            </span>
            <span class="text-slate-500 dark:text-slate-400">{{ auth.user.email }}</span>
            <span
              class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold capitalize"
              :class="
                auth.role === 'admin'
                  ? 'bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300'
                  : auth.role === 'editor'
                    ? 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              "
            >
              {{ auth.role }}
            </span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <RouterLink
            v-if="auth.isAdmin"
            to="/admin"
            class="bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-500/20 border-brand-200 dark:border-brand-500/20 flex items-center gap-2 rounded-lg border px-4 py-2 font-medium transition-colors"
          >
            <Shield class="h-4 w-4" />
            Admin Panel
          </RouterLink>
          <button
            type="button"
            class="flex items-center gap-2 rounded-lg px-4 py-2 font-medium text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
            @click="handleLogout"
          >
            <LogOut class="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </div>

      <div
        v-if="error"
        class="mb-6 max-w-xl rounded-lg border border-red-100 bg-red-50 p-4 text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
      >
        {{ error }}
      </div>
      <div
        v-if="message"
        class="mb-6 max-w-xl rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-emerald-600 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400"
      >
        {{ message }}
      </div>

      <div
        class="max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div class="mb-5 flex items-center gap-2">
          <Lock class="text-brand-500 h-5 w-5" />
          <h2 class="text-lg font-bold text-slate-900 dark:text-white">Security</h2>
        </div>

        <div
          v-if="isDemoMode"
          class="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-300"
        >
          Password changes are disabled in Demo Mode.
        </div>
        <form v-else class="space-y-4" @submit.prevent="handleUpdatePassword">
          <div v-for="field in fields" :key="field.key">
            <label
              :for="`${formId}-${field.key}`"
              class="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              {{ field.label }}
            </label>
            <input
              :id="`${formId}-${field.key}`"
              v-model="passwords[field.key]"
              type="password"
              required
              :minlength="'minlength' in field ? field.minlength : undefined"
              :autocomplete="field.autocomplete"
              placeholder="••••••••"
              class="focus:ring-brand-500/50 focus:border-brand-500 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-slate-900 focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <button
            type="submit"
            :disabled="loading"
            class="bg-brand-600 hover:bg-brand-700 shadow-brand-500/20 rounded-lg px-4 py-2 font-medium text-white shadow-sm transition-colors disabled:opacity-50"
          >
            {{ loading ? 'Updating…' : 'Update Password' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, useId } from 'vue';
  import { useRouter } from 'vue-router';
  import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
  import { Lock, LogOut, Shield } from 'lucide-vue-next';
  import { useAuthStore } from '@/stores/auth.store';
  import { errorMessage } from '@/utils/errors';
  import { getInitials } from '@/utils/initials';

  const auth = useAuthStore();
  const router = useRouter();
  const formId = useId();
  const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

  const passwords = ref({ current: '', next: '', confirm: '' });
  const loading = ref(false);
  const message = ref('');
  const error = ref('');

  const fields = [
    { key: 'current', label: 'Current Password', autocomplete: 'current-password' },
    { key: 'next', label: 'New Password', autocomplete: 'new-password', minlength: 6 },
    { key: 'confirm', label: 'Confirm New Password', autocomplete: 'new-password', minlength: 6 },
  ] as const;

  const handleUpdatePassword = async () => {
    const user = auth.user;
    if (!user) return;
    const { current, next, confirm } = passwords.value;

    if (next.length < 6) {
      error.value = 'New password must be at least 6 characters.';
      return;
    }
    if (next !== confirm) {
      error.value = 'New passwords do not match.';
      return;
    }
    if (!user.email) {
      error.value = 'Password changes are only available for email accounts.';
      return;
    }
    error.value = '';
    message.value = '';
    loading.value = true;

    try {
      const credential = EmailAuthProvider.credential(user.email, current);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, next);
      message.value = 'Password updated successfully.';
      passwords.value = { current: '', next: '', confirm: '' };
    } catch (err) {
      error.value = errorMessage(err, 'Failed to update password.');
    } finally {
      loading.value = false;
    }
  };

  const handleLogout = async () => {
    await auth.logout();
    await router.push('/login');
  };
</script>
