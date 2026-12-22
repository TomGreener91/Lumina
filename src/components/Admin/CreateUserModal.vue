<template>
  <div
    v-if="isOpen"
    class="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm duration-200"
  >
    <div
      class="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
    >
      <div
        class="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/30"
      >
        <div class="flex items-center gap-2.5">
          <UserPlus class="text-brand-600 dark:text-brand-400 h-5 w-5" />
          <h3 class="font-bold text-slate-800 dark:text-white">
            {{ createdUser ? 'User Created' : 'Add New User' }}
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

      <div v-if="createdUser" class="space-y-5 overflow-y-auto p-6">
        <div
          class="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/10"
        >
          <CheckCircle2 class="h-6 w-6 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div>
            <p class="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
              Account ready for {{ createdUser.email }}
            </p>
            <p class="mt-0.5 text-xs text-emerald-700 dark:text-emerald-300">
              Share these credentials with the user.
              {{
                createdUser.mustChangePassword
                  ? 'They will be prompted to set a new password on first sign-in.'
                  : ''
              }}
            </p>
          </div>
        </div>

        <div
          class="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-800 dark:bg-slate-950/50"
        >
          <div class="flex justify-between gap-4">
            <span class="text-slate-500 dark:text-slate-400">Email</span>
            <span class="truncate font-medium text-slate-900 dark:text-white">{{
              createdUser.email
            }}</span>
          </div>
          <div class="flex justify-between gap-4">
            <span class="text-slate-500 dark:text-slate-400">Role</span>
            <span class="font-semibold text-slate-900 capitalize dark:text-white">{{
              createdUser.role
            }}</span>
          </div>
          <div class="border-t border-slate-200 pt-2 dark:border-slate-800">
            <span
              class="mb-1.5 block text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400"
            >
              Temporary Password
            </span>
            <div class="flex items-center gap-2">
              <code
                class="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-900 select-all dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {{ tempPassword }}
              </code>
              <button
                type="button"
                class="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                @click="copyToClipboard(tempPassword, 'password')"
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
        </div>

        <div class="flex justify-end gap-3 pt-2">
          <button
            type="button"
            class="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            @click="
              copyToClipboard(
                `Email: ${createdUser.email}\nTemporary Password: ${tempPassword}`,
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
            class="bg-brand-600 hover:bg-brand-700 rounded-lg px-5 py-2 text-sm font-semibold text-white transition-colors"
            @click="emit('close')"
          >
            Done
          </button>
        </div>
      </div>

      <form v-else class="space-y-4 overflow-y-auto p-6" @submit.prevent="handleSubmit">
        <div
          v-if="error"
          class="rounded-lg border border-red-100 bg-red-50 p-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
        >
          {{ error }}
        </div>

        <div>
          <label
            :for="`${formId}-email`"
            class="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300"
          >
            Email Address
          </label>
          <input
            :id="`${formId}-email`"
            v-model="email"
            type="email"
            required
            placeholder="teammate@company.com"
            class="focus:ring-brand-500/40 focus:border-brand-500 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <label
            :for="`${formId}-name`"
            class="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300"
          >
            Display Name <span class="font-normal text-slate-400">(optional)</span>
          </label>
          <input
            :id="`${formId}-name`"
            v-model="displayName"
            type="text"
            placeholder="Alex Rivera"
            class="focus:ring-brand-500/40 focus:border-brand-500 w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <p class="mb-1.5 block text-sm font-semibold text-slate-700 dark:text-slate-300">
            Role & Permissions
          </p>
          <div class="grid grid-cols-1 gap-2">
            <label
              v-for="option in ROLE_OPTIONS"
              :key="option.value"
              :for="`${formId}-role-${option.value}`"
              class="flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors"
              :class="
                role === option.value
                  ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-500/10'
                  : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
              "
            >
              <input
                :id="`${formId}-role-${option.value}`"
                v-model="role"
                type="radio"
                name="role"
                :value="option.value"
                class="text-brand-600 focus:ring-brand-500 mt-0.5"
              />
              <div>
                <p class="text-sm font-semibold text-slate-900 dark:text-white">
                  {{ option.label }}
                </p>
                <p class="text-xs text-slate-500 dark:text-slate-400">{{ option.description }}</p>
              </div>
            </label>
          </div>
        </div>

        <div>
          <div class="mb-1.5 flex items-center justify-between">
            <p class="block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Temporary Password
            </p>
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

        <label
          :for="`${formId}-must-change`"
          class="flex cursor-pointer items-center gap-2.5 pt-1 text-sm text-slate-700 select-none dark:text-slate-300"
        >
          <input
            :id="`${formId}-must-change`"
            v-model="mustChangePassword"
            type="checkbox"
            class="text-brand-600 focus:ring-brand-500 rounded border-slate-300 dark:border-slate-700"
          />
          Require password change on first login
        </label>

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
            class="bg-brand-600 hover:bg-brand-700 flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors disabled:opacity-50"
          >
            <Loader2 v-if="loading" class="h-4 w-4 animate-spin" />
            Create User
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, useId, watch } from 'vue';
  import { Check, CheckCircle2, Copy, Loader2, RefreshCw, UserPlus, X } from 'lucide-vue-next';
  import { useCopyField } from '@/composables/useClipboard';
  import { createAdminUser, generateTempPassword } from '@/services/admin.service';
  import type { AdminUserRecord, UserRole } from '@/types';
  import { errorMessage } from '@/utils/errors';
  import TempPasswordField from './TempPasswordField.vue';

  const props = defineProps<{ isOpen: boolean }>();
  const emit = defineEmits<{ close: []; userCreated: [user: AdminUserRecord] }>();

  const ROLE_OPTIONS: { value: UserRole; label: string; description: string }[] = [
    {
      value: 'editor',
      label: 'Editor',
      description: 'Can read, edit docs, manage structure, and publish PRs.',
    },
    { value: 'viewer', label: 'Viewer', description: 'Read-only access to documentation.' },
    {
      value: 'admin',
      label: 'Admin',
      description: 'Full access including user & permission management.',
    },
  ];

  const formId = useId();
  const email = ref('');
  const displayName = ref('');
  const role = ref<UserRole>('editor');
  const tempPassword = ref(generateTempPassword());
  const mustChangePassword = ref(true);
  const showPassword = ref(true);
  const loading = ref(false);
  const error = ref('');
  const createdUser = ref<AdminUserRecord | null>(null);
  const { copiedField, copyToClipboard } = useCopyField(() => {
    error.value = 'Could not copy to clipboard. Please copy the password manually.';
  });

  watch(
    () => props.isOpen,
    (open) => {
      if (!open) return;
      email.value = '';
      displayName.value = '';
      role.value = 'editor';
      tempPassword.value = generateTempPassword();
      mustChangePassword.value = true;
      showPassword.value = true;
      loading.value = false;
      error.value = '';
      createdUser.value = null;
      copiedField.value = null;
    },
  );

  const handleSubmit = async () => {
    error.value = '';

    if (tempPassword.value.length < 8) {
      error.value = 'Temporary password must be at least 8 characters.';
      return;
    }

    loading.value = true;
    try {
      const user = await createAdminUser({
        email: email.value.trim(),
        displayName: displayName.value.trim() || undefined,
        tempPassword: tempPassword.value,
        role: role.value,
        mustChangePassword: mustChangePassword.value,
      });
      createdUser.value = user;
      emit('userCreated', user);
    } catch (err) {
      error.value = errorMessage(err, 'Failed to create user.');
    } finally {
      loading.value = false;
    }
  };
</script>
