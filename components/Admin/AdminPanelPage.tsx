import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Shield,
  UserPlus,
  RefreshCw,
  Search,
  KeyRound,
  UserX,
  UserCheck,
  Trash2,
  Loader2,
  AlertTriangle,
  Users,
  ShieldCheck,
  Edit3,
  Eye,
  X,
} from 'lucide-react';
import { AdminUserRecord, UserRole } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import {
  listAdminUsers,
  updateAdminUser,
  deleteAdminUser,
} from '../../services/adminService';
import { CreateUserModal } from './CreateUserModal';
import { ResetPasswordModal } from './ResetPasswordModal';

type FilterTab = 'all' | UserRole | 'disabled';

export const AdminPanelPage: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<AdminUserRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTab, setFilterTab] = useState<FilterTab>('all');

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [resetTarget, setResetTarget] = useState<AdminUserRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminUserRecord | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadUsers = useCallback(async (isInitial = false) => {
    if (isInitial) {
      setLoading(true);
    } else {
      setRefreshing(true);
    }
    setError('');
    try {
      const data = await listAdminUsers();
      setUsers(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load users.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadUsers(true);
  }, [loadUsers]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      admins: users.filter((u) => u.role === 'admin').length,
      editors: users.filter((u) => u.role === 'editor').length,
      viewers: users.filter((u) => u.role === 'viewer').length,
      attention: users.filter((u) => u.disabled || u.mustChangePassword).length,
    };
  }, [users]);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      if (filterTab === 'disabled' && !u.disabled) return false;
      if (filterTab !== 'all' && filterTab !== 'disabled' && u.role !== filterTab) return false;
      if (!query) return true;
      return (
        u.email.toLowerCase().includes(query) ||
        u.displayName.toLowerCase().includes(query)
      );
    });
  }, [users, searchQuery, filterTab]);

  const handleRoleChange = async (target: AdminUserRecord, nextRole: UserRole) => {
    if (target.role === nextRole) return;
    setError('');
    setNotice('');
    setBusyUid(target.uid);
    try {
      const updated = await updateAdminUser({ uid: target.uid, role: nextRole });
      setUsers((prev) => prev.map((u) => (u.uid === updated.uid ? updated : u)));
      setNotice(`Updated ${updated.email} role to ${updated.role}.`);
    } catch (err: any) {
      setError(err?.message || 'Failed to update role.');
    } finally {
      setBusyUid(null);
    }
  };

  const handleToggleDisabled = async (target: AdminUserRecord) => {
    setError('');
    setNotice('');
    setBusyUid(target.uid);
    try {
      const updated = await updateAdminUser({
        uid: target.uid,
        disabled: !target.disabled,
      });
      setUsers((prev) => prev.map((u) => (u.uid === updated.uid ? updated : u)));
      setNotice(
        updated.disabled
          ? `Disabled account ${updated.email}.`
          : `Re-enabled account ${updated.email}.`
      );
    } catch (err: any) {
      setError(err?.message || 'Failed to update user status.');
    } finally {
      setBusyUid(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setError('');
    setNotice('');
    setDeleting(true);
    try {
      await deleteAdminUser(deleteTarget.uid);
      setUsers((prev) => prev.filter((u) => u.uid !== deleteTarget.uid));
      setNotice(`Deleted user ${deleteTarget.email}.`);
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err?.message || 'Failed to delete user.');
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (iso?: string) => {
    if (!iso) return 'Never';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Never';
    return d.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getInitials = (u: AdminUserRecord) => {
    const source = u.displayName || u.email || '?';
    return source
      .split(/[\s@._-]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');
  };

  return (
    <div className="h-full overflow-y-auto custom-scrollbar">
      <CreateUserModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onUserCreated={(created) => {
          setUsers((prev) => [created, ...prev.filter((u) => u.uid !== created.uid)]);
          setNotice(`Created user ${created.email} (${created.role}).`);
        }}
      />

      <ResetPasswordModal
        user={resetTarget}
        onClose={() => setResetTarget(null)}
        onResetComplete={(updated, tempPasswordSet) => {
          setUsers((prev) => prev.map((u) => (u.uid === updated.uid ? updated : u)));
          setNotice(
            tempPasswordSet
              ? `Updated temporary password for ${updated.email}.`
              : `Forced password change on next login for ${updated.email}.`
          );
        }}
      />

      {deleteTarget && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md border border-slate-200 dark:border-slate-800 p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Delete User</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  This permanently removes{' '}
                  <span className="font-semibold text-slate-900 dark:text-white">{deleteTarget.email}</span>{' '}
                  from Firebase Auth. This action cannot be undone.
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleting}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
              >
                {deleting && <Loader2 className="w-4 h-4 animate-spin" />}
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-200/70 dark:border-brand-500/20">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Admin Panel
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Manage Lumina users, role permissions, account status, and forced password resets.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => loadUsers(false)}
              disabled={refreshing || loading}
              className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm shadow-brand-500/20 flex items-center gap-2 transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              Add User
            </button>
          </div>
        </div>

        {/* Alerts */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-500/20 flex items-center justify-between gap-3 text-sm">
            <span>{error}</span>
            <button onClick={() => setError('')} className="text-red-500 hover:text-red-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        {notice && (
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/20 flex items-center justify-between gap-3 text-sm">
            <span>{notice}</span>
            <button onClick={() => setNotice('')} className="text-emerald-500 hover:text-emerald-700">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider">Total</span>
              <Users className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.total}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between text-purple-500 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider">Admins</span>
              <ShieldCheck className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.admins}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between text-brand-500 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider">Editors</span>
              <Edit3 className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.editors}</p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between text-slate-400 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider">Viewers</span>
              <Eye className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.viewers}</p>
          </div>
          <div className="col-span-2 sm:col-span-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between text-amber-500 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider">Pending / Off</span>
              <KeyRound className="w-4 h-4" />
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.attention}</p>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'admin', 'editor', 'viewer', 'disabled'] as FilterTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${
                    filterTab === tab
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Users Table */}
          {loading ? (
            <div className="py-16 flex items-center justify-center gap-2 text-slate-400">
              <Loader2 className="w-5 h-5 animate-spin text-brand-500" />
              <span className="text-sm">Loading users...</span>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-500 dark:text-slate-400">
              No users match your current filter.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 bg-slate-50/70 dark:bg-slate-950/40">
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Last Sign-In</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {filteredUsers.map((u) => {
                    const isSelf = u.uid === currentUser?.uid;
                    const isBusy = busyUid === u.uid;

                    return (
                      <tr
                        key={u.uid}
                        className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3 min-w-[220px]">
                            <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden text-xs font-bold text-slate-600 dark:text-slate-300 flex-shrink-0">
                              {u.photoURL ? (
                                <img src={u.photoURL} alt={u.email} className="w-full h-full object-cover" />
                              ) : (
                                getInitials(u)
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-slate-900 dark:text-white truncate">
                                  {u.displayName || u.email}
                                </span>
                                {isSelf && (
                                  <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300">
                                    You
                                  </span>
                                )}
                              </div>
                              {u.displayName && (
                                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                  {u.email}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            <select
                              value={u.role}
                              disabled={isSelf || isBusy}
                              onChange={(e) => handleRoleChange(u, e.target.value as UserRole)}
                              title={isSelf ? 'You cannot change your own role' : 'Change user role'}
                              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <option value="admin">Admin</option>
                              <option value="editor">Editor</option>
                              <option value="viewer">Viewer</option>
                            </select>
                            {isBusy && <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-500" />}
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {u.disabled ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-300">
                                Disabled
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                                Active
                              </span>
                            )}
                            {u.mustChangePassword && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                                Reset Required
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {formatDate(u.lastSignInAt)}
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setResetTarget(u)}
                              disabled={isSelf || isBusy}
                              title={
                                isSelf
                                  ? 'Use Profile to change your own password'
                                  : 'Force password reset / set temporary password'
                              }
                              className="p-2 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 dark:text-slate-400 dark:hover:text-amber-400 dark:hover:bg-amber-500/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                              <KeyRound className="w-4 h-4" />
                            </button>

                            <button
                              type="button"
                              onClick={() => handleToggleDisabled(u)}
                              disabled={isSelf || isBusy}
                              title={
                                isSelf
                                  ? 'You cannot disable your own account'
                                  : u.disabled
                                  ? 'Enable account'
                                  : 'Disable account'
                              }
                              className={`p-2 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${
                                u.disabled
                                  ? 'text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/10'
                                  : 'text-slate-500 hover:text-orange-600 hover:bg-orange-50 dark:text-slate-400 dark:hover:text-orange-400 dark:hover:bg-orange-500/10'
                              }`}
                            >
                              {u.disabled ? (
                                <UserCheck className="w-4 h-4" />
                              ) : (
                                <UserX className="w-4 h-4" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setDeleteTarget(u)}
                              disabled={isSelf || isBusy}
                              title={
                                isSelf ? 'You cannot delete your own account' : 'Delete user'
                              }
                              className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 dark:text-slate-400 dark:hover:text-red-400 dark:hover:bg-red-500/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Role Legend Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
            <span className="font-bold text-purple-700 dark:text-purple-300">Admin:</span>{' '}
            Full documentation editing, PR publishing, and user/permission management.
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
            <span className="font-bold text-brand-700 dark:text-brand-300">Editor:</span>{' '}
            Read documentation, edit pages, reorganize structure, and publish PRs to GitHub.
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800">
            <span className="font-bold text-slate-700 dark:text-slate-200">Viewer:</span>{' '}
            Read-only access to documentation; editing, structure, and publishing actions are hidden and blocked.
          </div>
        </div>
      </div>
    </div>
  );
};
