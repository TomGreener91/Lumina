import { computed, ref, shallowRef } from 'vue';
import { defineStore } from 'pinia';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '@/services/firebase.service';
import { syncUserClaims } from '@/services/admin.service';
import type { UserRole } from '@/types';
import { errorCode } from '@/utils/errors';
import { logger } from '@/utils/logger';

const ROLE_WEIGHT: Record<UserRole, number> = {
  viewer: 1,
  editor: 2,
  admin: 3,
};

/** Whether a role is at least as privileged as the required one. */
export function hasRequiredRole(role: UserRole, required: UserRole): boolean {
  return ROLE_WEIGHT[role] >= ROLE_WEIGHT[required];
}

function parseRoleClaim(value: unknown): UserRole {
  if (value === 'admin' || value === 'editor' || value === 'viewer') {
    return value;
  }
  return 'editor';
}

const MAX_SYNC_RETRIES = 5;
const SYNC_RETRY_DELAY_MS = 3000;

export const useAuthStore = defineStore('auth', () => {
  const user = shallowRef<User | null>(null);
  const role = ref<UserRole>('editor');
  const mustChangePassword = ref(false);
  const isReady = ref(false);

  const isAdmin = computed(() => role.value === 'admin');
  const canEdit = computed(() => role.value === 'admin' || role.value === 'editor');

  let syncedUid: string | null = null;
  let unsubscribeAuth: (() => void) | null = null;
  let unsubscribeSnapshot: (() => void) | null = null;
  let retryTimer: ReturnType<typeof setTimeout> | null = null;

  const resetAuthState = () => {
    user.value = null;
    role.value = 'editor';
    mustChangePassword.value = false;
    syncedUid = null;
  };

  const signOutQuietly = async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors during forced revocation cleanup
    }
    resetAuthState();
  };

  const verifyActiveSession = async (currentUser: User): Promise<boolean> => {
    try {
      await currentUser.getIdTokenResult(true);
      return true;
    } catch (err) {
      const code = errorCode(err);
      if (
        code === 'auth/user-token-expired' ||
        code === 'auth/id-token-revoked' ||
        code === 'auth/user-disabled'
      ) {
        await signOutQuietly();
        return false;
      }
      return true;
    }
  };

  const clearRetryTimer = () => {
    if (retryTimer !== null) {
      clearTimeout(retryTimer);
      retryTimer = null;
    }
  };

  const syncWithRetry = async (uid: string, attempt = 0): Promise<void> => {
    if (syncedUid === uid) return;

    try {
      const syncResult = await syncUserClaims();
      syncedUid = uid;
      role.value = parseRoleClaim(syncResult.role);
      mustChangePassword.value = Boolean(syncResult.mustChangePassword);
    } catch (err) {
      if (errorCode(err) === 'functions/permission-denied') {
        await signOutQuietly();
        isReady.value = true;
        return;
      }

      // Emulators may still be booting when Vite first loads; retry transiently without locking out sync.
      if (attempt < MAX_SYNC_RETRIES) {
        clearRetryTimer();
        retryTimer = setTimeout(() => {
          void syncWithRetry(uid, attempt + 1);
        }, SYNC_RETRY_DELAY_MS);
      }
    }
  };

  const handleAuthChange = async (currentUser: User | null) => {
    clearRetryTimer();
    unsubscribeSnapshot?.();
    unsubscribeSnapshot = null;

    if (!currentUser) {
      resetAuthState();
      isReady.value = true;
      return;
    }

    user.value = currentUser;
    const sessionValid = await verifyActiveSession(currentUser);
    if (!sessionValid) {
      isReady.value = true;
      return;
    }

    if (syncedUid !== currentUser.uid) {
      await syncWithRetry(currentUser.uid);
    }

    unsubscribeSnapshot = onSnapshot(
      doc(db, 'users', currentUser.uid),
      // eslint-disable-next-line @typescript-eslint/no-misused-promises -- errors are handled inside
      async (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          if (data.disabled === true) {
            await signOutQuietly();
            isReady.value = true;
            return;
          }
          role.value = parseRoleClaim(data.role);
          mustChangePassword.value = Boolean(data.mustChangePassword);
        }
        isReady.value = true;
      },
      (err) => {
        logger.error('Failed to subscribe to user profile:', err);
        isReady.value = true;
      },
    );
  };

  /** Starts listening to Firebase auth; safe to call once per app. */
  const init = () => {
    unsubscribeAuth ??= onAuthStateChanged(auth, (currentUser) => {
      void handleAuthChange(currentUser);
    });
  };

  /** Re-reads role and password flags after a change the user just made. */
  const refreshClaims = async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const sessionValid = await verifyActiveSession(currentUser);
    if (!sessionValid) return;

    try {
      const snap = await getDoc(doc(db, 'users', currentUser.uid));
      if (snap.exists()) {
        const data = snap.data();
        role.value = parseRoleClaim(data.role);
        mustChangePassword.value = Boolean(data.mustChangePassword);
      }
    } catch (err) {
      logger.error('Failed to refresh user profile:', err);
    }
  };

  /** Signs the current user out and clears cached role state. */
  const logout = async () => {
    try {
      await signOut(auth);
      resetAuthState();
    } catch (error) {
      logger.error('Logout error:', error);
    }
  };

  return {
    user,
    role,
    isAdmin,
    canEdit,
    mustChangePassword,
    isReady,
    init,
    refreshClaims,
    logout,
  };
});
