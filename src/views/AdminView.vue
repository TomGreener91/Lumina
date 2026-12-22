<template>
  <div class="custom-scrollbar h-full overflow-y-auto">
    <CreateUserModal
      :is-open="isCreateOpen"
      @close="isCreateOpen = false"
      @user-created="handleCreated"
    />

    <ResetPasswordModal
      :user="resetTarget"
      @close="resetTarget = null"
      @reset-complete="handleResetComplete"
    />

    <div
      v-if="deleteTarget"
      class="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm duration-200"
    >
      <div
        class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div class="mb-4 flex items-start gap-3">
          <div class="rounded-xl bg-red-50 p-2.5 text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <AlertTriangle class="h-5 w-5" />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-bold text-slate-900 dark:text-white">Delete User</h3>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
              This permanently removes
              <span class="font-semibold text-slate-900 dark:text-white">{{
                deleteTarget.email
              }}</span>
              from Firebase Auth. This action cannot be undone.
            </p>
          </div>
        </div>
        <div class="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            :disabled="deleting"
            class="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
            @click="deleteTarget = null"
          >
            Cancel
          </button>
          <button
            type="button"
            :disabled="deleting"
            class="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            @click="handleConfirmDelete"
          >
            <Loader2 v-if="deleting" class="h-4 w-4 animate-spin" />
            Delete User
          </button>
        </div>
      </div>
    </div>

    <div class="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <!-- Header -->
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div class="flex items-start gap-3">
          <div
            class="bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 border-brand-200/70 dark:border-brand-500/20 rounded-xl border p-2.5"
          >
            <Shield class="h-6 w-6" />
          </div>
          <div>
            <h1 class="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Admin Panel
            </h1>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage {{ brand.name }} users, role permissions, account status, and forced password
              resets.
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            :disabled="refreshing || loading"
            class="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            @click="loadUsers(false)"
          >
            <RefreshCw class="h-4 w-4" :class="{ 'animate-spin': refreshing }" />
            Refresh
          </button>
          <button
            type="button"
            class="bg-brand-600 hover:bg-brand-700 shadow-brand-500/20 flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors"
            @click="isCreateOpen = true"
          >
            <UserPlus class="h-4 w-4" />
            Add User
          </button>
        </div>
      </div>

      <!-- Alerts -->
      <div
        v-if="error"
        class="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300"
      >
        <span>{{ error }}</span>
        <button
          type="button"
          aria-label="Dismiss error"
          class="text-red-500 hover:text-red-700"
          @click="error = ''"
        >
          <X class="h-4 w-4" />
        </button>
      </div>
      <div
        v-if="notice"
        class="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
      >
        <span>{{ notice }}</span>
        <button
          type="button"
          aria-label="Dismiss notice"
          class="text-emerald-500 hover:text-emerald-700"
          @click="notice = ''"
        >
          <X class="h-4 w-4" />
        </button>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
          :class="stat.boxClass"
        >
          <div class="mb-1 flex items-center justify-between" :class="stat.iconClass">
            <span class="text-xs font-semibold tracking-wider uppercase">{{ stat.label }}</span>
            <component :is="stat.icon" class="h-4 w-4" />
          </div>
          <p class="text-2xl font-bold text-slate-900 dark:text-white">{{ stat.value }}</p>
        </div>
      </div>

      <!-- Search & filters -->
      <div
        class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
      >
        <div
          class="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 md:flex-row md:items-center dark:border-slate-800"
        >
          <div class="relative max-w-md flex-1">
            <Search class="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              v-model="searchQuery"
              type="text"
              aria-label="Search users"
              placeholder="Search by name or email..."
              class="focus:ring-brand-500/30 focus:border-brand-500 w-full rounded-lg border border-slate-200 bg-slate-50 py-2 ps-9 pe-4 text-sm text-slate-900 focus:ring-2 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <button
              v-for="tab in FILTER_TABS"
              :key="tab"
              type="button"
              class="rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors"
              :class="
                filterTab === tab
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              "
              @click="filterTab = tab"
            >
              {{ tab }}
            </button>
          </div>
        </div>

        <!-- Users table -->
        <div v-if="loading" class="flex items-center justify-center gap-2 py-16 text-slate-400">
          <Loader2 class="text-brand-500 h-5 w-5 animate-spin" />
          <span class="text-sm">Loading users...</span>
        </div>
        <div
          v-else-if="filteredUsers.length === 0"
          class="py-16 text-center text-sm text-slate-500 dark:text-slate-400"
        >
          No users match your current filter.
        </div>
        <div v-else class="overflow-x-auto">
          <table class="w-full border-collapse text-start">
            <thead>
              <tr
                class="border-b border-slate-100 bg-slate-50/70 text-[11px] font-bold tracking-wider text-slate-400 uppercase dark:border-slate-800 dark:bg-slate-950/40 dark:text-slate-500"
              >
                <th class="px-4 py-3 text-start">User</th>
                <th class="px-4 py-3 text-start">Role</th>
                <th class="px-4 py-3 text-start">Status</th>
                <th class="px-4 py-3 text-start">Last Sign-In</th>
                <th class="px-4 py-3 text-end">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 text-sm dark:divide-slate-800">
              <tr
                v-for="u in filteredUsers"
                :key="u.uid"
                class="transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
              >
                <td class="px-4 py-3.5">
                  <div class="flex min-w-[220px] items-center gap-3">
                    <div
                      class="flex h-9 w-9 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 text-xs font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      <img
                        v-if="u.photoURL"
                        :src="u.photoURL"
                        :alt="u.email"
                        class="h-full w-full object-cover"
                      />
                      <template v-else>{{ getInitials(u.displayName || u.email) }}</template>
                    </div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-2">
                        <span class="truncate font-semibold text-slate-900 dark:text-white">
                          {{ u.displayName || u.email }}
                        </span>
                        <span
                          v-if="isSelf(u)"
                          class="bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                        >
                          You
                        </span>
                      </div>
                      <p
                        v-if="u.displayName"
                        class="truncate text-xs text-slate-500 dark:text-slate-400"
                      >
                        {{ u.email }}
                      </p>
                    </div>
                  </div>
                </td>

                <td class="px-4 py-3.5">
                  <div class="flex items-center gap-2">
                    <select
                      :value="u.role"
                      :disabled="isSelf(u) || busyUid === u.uid"
                      :title="isSelf(u) ? 'You cannot change your own role' : 'Change user role'"
                      :aria-label="`Role for ${u.email}`"
                      class="focus:ring-brand-500/40 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                      @change="handleRoleChange(u, ($event.target as HTMLSelectElement).value)"
                    >
                      <option value="admin">Admin</option>
                      <option value="editor">Editor</option>
                      <option value="viewer">Viewer</option>
                    </select>
                    <Loader2
                      v-if="busyUid === u.uid"
                      class="text-brand-500 h-3.5 w-3.5 animate-spin"
                    />
                  </div>
                </td>

                <td class="px-4 py-3.5">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span
                      v-if="u.disabled"
                      class="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-500/15 dark:text-red-300"
                    >
                      Disabled
                    </span>
                    <span
                      v-else
                      class="inline-flex items-center rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                    >
                      Active
                    </span>
                    <span
                      v-if="u.mustChangePassword"
                      class="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
                    >
                      Reset Required
                    </span>
                  </div>
                </td>

                <td
                  class="px-4 py-3.5 text-xs whitespace-nowrap text-slate-500 dark:text-slate-400"
                >
                  {{ formatDate(u.lastSignInAt) }}
                </td>

                <td class="px-4 py-3.5">
                  <div class="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      :disabled="isSelf(u) || busyUid === u.uid"
                      :title="
                        isSelf(u)
                          ? 'Use Profile to change your own password'
                          : 'Force password reset / set temporary password'
                      "
                      class="rounded-lg p-2 text-slate-500 transition-colors hover:bg-amber-50 hover:text-amber-600 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-400 dark:hover:bg-amber-500/10 dark:hover:text-amber-400"
                      @click="resetTarget = u"
                    >
                      <KeyRound class="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      :disabled="isSelf(u) || busyUid === u.uid"
                      :title="
                        isSelf(u)
                          ? 'You cannot disable your own account'
                          : u.disabled
                            ? 'Enable account'
                            : 'Disable account'
                      "
                      class="rounded-lg p-2 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                      :class="
                        u.disabled
                          ? 'text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/10'
                          : 'text-slate-500 hover:bg-orange-50 hover:text-orange-600 dark:text-slate-400 dark:hover:bg-orange-500/10 dark:hover:text-orange-400'
                      "
                      @click="handleToggleDisabled(u)"
                    >
                      <UserCheck v-if="u.disabled" class="h-4 w-4" />
                      <UserX v-else class="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      :disabled="isSelf(u) || busyUid === u.uid"
                      :title="isSelf(u) ? 'You cannot delete your own account' : 'Delete user'"
                      class="rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                      @click="deleteTarget = u"
                    >
                      <Trash2 class="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Role legend -->
      <div class="grid grid-cols-1 gap-3 text-xs text-slate-500 md:grid-cols-3 dark:text-slate-400">
        <div
          class="rounded-xl border border-slate-200/70 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <span class="font-bold text-purple-700 dark:text-purple-300">Admin:</span>
          Full documentation editing, PR publishing, and user/permission management.
        </div>
        <div
          class="rounded-xl border border-slate-200/70 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <span class="text-brand-700 dark:text-brand-300 font-bold">Editor:</span>
          Read documentation, edit pages, reorganize structure, and publish PRs to GitHub.
        </div>
        <div
          class="rounded-xl border border-slate-200/70 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/60"
        >
          <span class="font-bold text-slate-700 dark:text-slate-200">Viewer:</span>
          Read-only access to documentation; editing, structure, and publishing actions are hidden
          and blocked.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { brand } from '@/branding';
  import { computed, onMounted, ref } from 'vue';
  import {
    AlertTriangle,
    Edit3,
    Eye,
    KeyRound,
    Loader2,
    RefreshCw,
    Search,
    Shield,
    ShieldCheck,
    Trash2,
    UserCheck,
    UserPlus,
    Users,
    UserX,
    X,
  } from 'lucide-vue-next';
  import CreateUserModal from '@/components/Admin/CreateUserModal.vue';
  import ResetPasswordModal from '@/components/Admin/ResetPasswordModal.vue';
  import { deleteAdminUser, listAdminUsers, updateAdminUser } from '@/services/admin.service';
  import { useAuthStore } from '@/stores/auth.store';
  import type { AdminUserRecord, UserRole } from '@/types';
  import { errorMessage } from '@/utils/errors';
  import { getInitials } from '@/utils/initials';

  type FilterTab = 'all' | UserRole | 'disabled';
  const FILTER_TABS: FilterTab[] = ['all', 'admin', 'editor', 'viewer', 'disabled'];

  const auth = useAuthStore();
  const users = ref<AdminUserRecord[]>([]);
  const loading = ref(true);
  const refreshing = ref(false);
  const busyUid = ref<string | null>(null);
  const error = ref('');
  const notice = ref('');
  const searchQuery = ref('');
  const filterTab = ref<FilterTab>('all');

  const isCreateOpen = ref(false);
  const resetTarget = ref<AdminUserRecord | null>(null);
  const deleteTarget = ref<AdminUserRecord | null>(null);
  const deleting = ref(false);

  const loadUsers = async (isInitial: boolean) => {
    if (isInitial) loading.value = true;
    else refreshing.value = true;
    error.value = '';
    try {
      users.value = await listAdminUsers();
    } catch (err) {
      error.value = errorMessage(err, 'Failed to load users.');
    } finally {
      loading.value = false;
      refreshing.value = false;
    }
  };

  onMounted(() => void loadUsers(true));

  const stats = computed(() => [
    {
      label: 'Total',
      value: users.value.length,
      icon: Users,
      iconClass: 'text-slate-400',
      boxClass: '',
    },
    {
      label: 'Admins',
      value: users.value.filter((u) => u.role === 'admin').length,
      icon: ShieldCheck,
      iconClass: 'text-purple-500',
      boxClass: '',
    },
    {
      label: 'Editors',
      value: users.value.filter((u) => u.role === 'editor').length,
      icon: Edit3,
      iconClass: 'text-brand-500',
      boxClass: '',
    },
    {
      label: 'Viewers',
      value: users.value.filter((u) => u.role === 'viewer').length,
      icon: Eye,
      iconClass: 'text-slate-400',
      boxClass: '',
    },
    {
      label: 'Pending / Off',
      value: users.value.filter((u) => u.disabled || u.mustChangePassword).length,
      icon: KeyRound,
      iconClass: 'text-amber-500',
      boxClass: 'col-span-2 sm:col-span-1',
    },
  ]);

  const filteredUsers = computed(() => {
    const query = searchQuery.value.trim().toLowerCase();
    const tab = filterTab.value;
    return users.value.filter((u) => {
      if (tab === 'disabled' && !u.disabled) return false;
      if (tab !== 'all' && tab !== 'disabled' && u.role !== tab) return false;
      if (!query) return true;
      return u.email.toLowerCase().includes(query) || u.displayName.toLowerCase().includes(query);
    });
  });

  const isSelf = (u: AdminUserRecord) => u.uid === auth.user?.uid;

  const replaceUser = (updated: AdminUserRecord) => {
    users.value = users.value.map((u) => (u.uid === updated.uid ? updated : u));
  };

  const updateUser = async (
    target: AdminUserRecord,
    change: { role?: UserRole; disabled?: boolean },
    describe: (updated: AdminUserRecord) => string,
    fallback: string,
  ) => {
    error.value = '';
    notice.value = '';
    busyUid.value = target.uid;
    try {
      const updated = await updateAdminUser({ uid: target.uid, ...change });
      replaceUser(updated);
      notice.value = describe(updated);
    } catch (err) {
      error.value = errorMessage(err, fallback);
    } finally {
      busyUid.value = null;
    }
  };

  const handleRoleChange = (target: AdminUserRecord, value: string) => {
    const role = value as UserRole;
    if (target.role === role) return;
    void updateUser(
      target,
      { role },
      (u) => `Updated ${u.email} role to ${u.role}.`,
      'Failed to update role.',
    );
  };

  const handleToggleDisabled = (target: AdminUserRecord) =>
    updateUser(
      target,
      { disabled: !target.disabled },
      (u) => (u.disabled ? `Disabled account ${u.email}.` : `Re-enabled account ${u.email}.`),
      'Failed to update user status.',
    );

  const handleConfirmDelete = async () => {
    const target = deleteTarget.value;
    if (!target) return;
    error.value = '';
    notice.value = '';
    deleting.value = true;
    try {
      await deleteAdminUser(target.uid);
      users.value = users.value.filter((u) => u.uid !== target.uid);
      notice.value = `Deleted user ${target.email}.`;
      deleteTarget.value = null;
    } catch (err) {
      error.value = errorMessage(err, 'Failed to delete user.');
    } finally {
      deleting.value = false;
    }
  };

  const handleCreated = (created: AdminUserRecord) => {
    users.value = [created, ...users.value.filter((u) => u.uid !== created.uid)];
    notice.value = `Created user ${created.email} (${created.role}).`;
  };

  const handleResetComplete = (updated: AdminUserRecord, tempPasswordSet: boolean) => {
    replaceUser(updated);
    notice.value = tempPasswordSet
      ? `Updated temporary password for ${updated.email}.`
      : `Forced password change on next login for ${updated.email}.`;
  };

  const formatDate = (iso?: string) => {
    if (!iso) return 'Never';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Never';
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  };
</script>
