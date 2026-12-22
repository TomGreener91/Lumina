<template>
  <div
    v-if="user"
    class="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm duration-200"
  >
    <div
      class="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
    >
      <div
        class="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/30"
      >
        <div class="flex items-center gap-2.5">
          <KeyRound class="h-5 w-5 text-amber-500" />
          <h3 class="font-bold text-slate-800 dark:text-white">
            {{ completedPassword ? 'Password Reset Complete' : 'Force Password Reset' }}
          </h3>
        </div>
        <button
          type="button"
          aria-label="Close"
          :disabled="loading"
          class="text-slate-400 hover:text-slate-600 disabled:opacity-50 dark:hover:text-slate-200"
          @click="emit('close')"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <div v-if="completedPassword" class="space-y-5 p-6">
        <div
          class="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10"
        >
          <CheckCircle2 class="h-6 w-6 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div>
            <p class="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
              Temporary password updated
            </p>
            <p class="mt-0.5 text-xs text-emerald-700 dark:text-emerald-300">
              Share this temporary password with {{ user.email }}.
            </p>
          </div>
        </div>

        <div
          class="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
        >
          <span
            class="block text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400"
          >
            New Temporary Password
          </span>
          <div class="flex items-center gap-2">
            <code
              class="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 select-all dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {{ completedPassword }}
            </code>
            <button
              type="button"
              class="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              @click="copyToClipboard(completedPassword, 'password')"
            >
              <template v-if="copiedField === 'password'">
                <Check class="h-3.5 w-3.5 text-emerald-500" />
                Copied
              </template>
              <template v-else>
                <Copy class="h-3.5 w-3.5" />
                Copy Password
              </template>
            </button>
          </div>
        </div>

        <div class="flex justify-end gap-3 pt-2">
          <button
            type="button"
            class="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            @click="
              copyToClipboard(
                `Email: ${user.email}\nTemporary Password: ${completedPassword}`,
                'credentials',
              )
            "
          >
            <template v-if="copiedField === 'credentials'">
              <Check class="h-4 w-4 text-emerald-500" />
              Copied Credentials
            </template>
            <template v-else>
              <Copy class="h-4 w-4" />
              Copy Credentials
            </template>
          </button>
          <button
            type="button"
            class="bg-brand-600 hover:bg-brand-700 rounded-lg px-5 py-2 text-sm font-semibold text-white"
            @click="emit('close')"
          >
            Done
          </button>
        </div>
      </div>

      <form v-else class="space-y-4 overflow-y-auto p-6" @submit.prevent="handleSubmit">
        <div
          class="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950/60"
        >
          <p class="text-xs font-semibold tracking-wider text-slate-400 uppercase">Target User</p>
          <p class="mt-0.5 truncate text-sm font-bold text-slate-900 dark:text-white">
            {{ user.displayName || user.email }}
          </p>
          <p v-if="user.displayName" class="truncate text-xs text-slate-500 dark:text-slate-400">
            {{ user.email }}
          </p>
        </div>

        <div
          v-if="error"
          class="rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
        >
          {{ error }}
        </div>

        <div class="space-y-3">
          <label
            :for="`${formId}-set`"
            class="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-800 select-none dark:text-slate-200"
          >
            <input
              :id="`${formId}-set`"
              v-model="setNewTempPassword"
              type="checkbox"
              class="text-brand-600 focus:ring-brand-500 rounded border-slate-300 dark:border-slate-700"
            />
            Set a new temporary password
          </label>

          <div v-if="setNewTempPassword" class="space-y-1.5 ps-6">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-500 dark:text-slate-400">
                Temporary Password
              </span>
              <button
                type="button"
                class="text-brand-600 dark:text-brand-400 flex items-center gap-1 text-xs font-medium hover:underline"
                @click="tempPassword = generateTempPassword()"
              >
                <RefreshCw class="h-3 w-3" />
                Regenerate
              </button>
            </div>
            <TempPasswordField
              v-model="tempPassword"
              v-model:visible="showPassword"
              :copied="copiedField === 'password'"
              @copy="copyToClipboard(tempPassword, 'password')"
            />
          </div>
        </div>

        <div class="space-y-2.5 pt-1">
          <label
            :for="`${formId}-must`"
            class="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 select-none dark:text-slate-300"
          >
            <input
              :id="`${formId}-must`"
              v-model="mustChangePassword"
              type="checkbox"
              class="text-brand-600 focus:ring-brand-500 rounded border-slate-300 dark:border-slate-700"
            />
            Require password change on next login
          </label>

          <label
            :for="`${formId}-revoke`"
            class="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 select-none dark:text-slate-300"
          >
            <input
              :id="`${formId}-revoke`"
              v-model="revokeSessions"
              type="checkbox"
              class="text-brand-600 focus:ring-brand-500 rounded border-slate-300 dark:border-slate-700"
            />
            Sign out active sessions immediately
          </label>
        </div>

        <div class="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            :disabled="loading"
            class="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
            @click="emit('close')"
          >
            Cancel
          </button>
          <button
            type="submit"
            :disabled="loading"
            class="flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 disabled:opacity-50"
          >
            <Loader2 v-if="loading" class="h-4 w-4 animate-spin" />
            Apply Reset
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, useId, watch } from 'vue';
  import { Check, CheckCircle2, Copy, KeyRound, Loader2, RefreshCw, X } from 'lucide-vue-next';
  import { useCopyField } from '@/composables/useClipboard';
  import { forceAdminPasswordReset, generateTempPassword } from '@/services/admin.service';
  import type { AdminUserRecord } from '@/types';
  import { errorMessage } from '@/utils/errors';
  import TempPasswordField from './TempPasswordField.vue';

  const props = defineProps<{ user: AdminUserRecord | null }>();
  const emit = defineEmits<{
    close: [];
    resetComplete: [updated: AdminUserRecord, tempPasswordSet: boolean];
  }>();

  const formId = useId();
  const setNewTempPassword = ref(true);
  const tempPassword = ref(generateTempPassword());
  const mustChangePassword = ref(true);
  const revokeSessions = ref(true);
  const showPassword = ref(true);
  const loading = ref(false);
  const error = ref('');
  const completedPassword = ref<string | null>(null);
  const { copiedField, copyToClipboard } = useCopyField(() => {
    error.value = 'Could not copy to clipboard. Please copy the password manually.';
  });

  watch(
    () => props.user,
    (user) => {
      if (!user) return;
      setNewTempPassword.value = true;
      tempPassword.value = generateTempPassword();
      mustChangePassword.value = true;
      revokeSessions.value = true;
      showPassword.value = true;
      loading.value = false;
      error.value = '';
      completedPassword.value = null;
      copiedField.value = null;
    },
  );

  const handleSubmit = async () => {
    const user = props.user;
    if (!user) return;
    error.value = '';

    if (setNewTempPassword.value && tempPassword.value.length < 8) {
      error.value = 'Temporary password must be at least 8 characters.';
      return;
    }

    if (!setNewTempPassword.value && !mustChangePassword.value) {
      error.value =
        'Select at least one action: set a temporary password or require a password change.';
      return;
    }

    loading.value = true;
    try {
      const updated = await forceAdminPasswordReset({
        uid: user.uid,
        tempPassword: setNewTempPassword.value ? tempPassword.value : undefined,
        mustChangePassword: mustChangePassword.value,
        revokeSessions: revokeSessions.value,
      });

      emit('resetComplete', updated, setNewTempPassword.value);

      if (setNewTempPassword.value) completedPassword.value = tempPassword.value;
      else emit('close');
    } catch (err) {
      error.value = errorMessage(err, 'Failed to reset user password.');
    } finally {
      loading.value = false;
    }
  };
</script>
