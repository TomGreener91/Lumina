import React, { createContext, useContext, useEffect, useState, useRef, useCallback, ReactNode } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../services/firebase';
import { syncUserClaims } from '../services/adminService';
import { UserRole } from '../types';

const ROLE_WEIGHT: Record<UserRole, number> = {
  viewer: 1,
  editor: 2,
  admin: 3,
};

export function hasRequiredRole(role: UserRole, required: UserRole): boolean {
  return ROLE_WEIGHT[role] >= ROLE_WEIGHT[required];
}

function parseRoleClaim(value: unknown): UserRole {
  if (value === 'admin' || value === 'editor' || value === 'viewer') {
    return value;
  }
  return 'editor';
}

interface AuthContextType {
  user: User | null;
  role: UserRole;
  isAdmin: boolean;
  canEdit: boolean;
  mustChangePassword: boolean;
  logout: () => Promise<void>;
  refreshClaims: () => Promise<void>;
  isReady: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MAX_SYNC_RETRIES = 5;
const SYNC_RETRY_DELAY_MS = 3000;

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>('editor');
  const [mustChangePassword, setMustChangePassword] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const syncedUidRef = useRef<string | null>(null);

  const resetAuthState = useCallback(() => {
    setUser(null);
    setRole('editor');
    setMustChangePassword(false);
    syncedUidRef.current = null;
  }, []);

  const verifyActiveSession = useCallback(
    async (currentUser: User): Promise<boolean> => {
      try {
        await currentUser.getIdTokenResult(true);
        return true;
      } catch (err: any) {
        const code = err?.code;
        if (
          code === 'auth/user-token-expired' ||
          code === 'auth/id-token-revoked' ||
          code === 'auth/user-disabled'
        ) {
          try {
            await signOut(auth);
          } catch {
            // Ignore sign-out errors during forced revocation cleanup
          }
          resetAuthState();
          return false;
        }
        return true;
      }
    },
    [resetAuthState]
  );

  useEffect(() => {
    let unsubscribeSnapshot: (() => void) | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    const clearRetryTimer = () => {
      if (retryTimer !== null) {
        clearTimeout(retryTimer);
        retryTimer = null;
      }
    };

    const syncWithRetry = async (uid: string, attempt = 0): Promise<void> => {
      if (cancelled || syncedUidRef.current === uid) return;

      try {
        const syncResult = await syncUserClaims();
        if (cancelled) return;
        syncedUidRef.current = uid;
        setRole(parseRoleClaim(syncResult.role));
        setMustChangePassword(Boolean(syncResult.mustChangePassword));
      } catch (err: any) {
        if (cancelled) return;
        if (err?.code === 'functions/permission-denied') {
          try {
            await signOut(auth);
          } catch {
            // Ignore sign-out error
          }
          if (!cancelled) {
            resetAuthState();
            setIsReady(true);
          }
          return;
        }

        // Emulators may still be booting when Vite first loads; retry transiently without locking out sync.
        if (attempt < MAX_SYNC_RETRIES) {
          clearRetryTimer();
          retryTimer = setTimeout(() => {
            syncWithRetry(uid, attempt + 1);
          }, SYNC_RETRY_DELAY_MS);
        }
      }
    };

    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      clearRetryTimer();
      if (unsubscribeSnapshot) {
        unsubscribeSnapshot();
        unsubscribeSnapshot = null;
      }

      if (!currentUser) {
        resetAuthState();
        setIsReady(true);
        return;
      }

      setUser(currentUser);
      const sessionValid = await verifyActiveSession(currentUser);
      if (cancelled || !sessionValid) {
        setIsReady(true);
        return;
      }

      if (syncedUidRef.current !== currentUser.uid) {
        await syncWithRetry(currentUser.uid, 0);
      }

      if (cancelled) return;

      const userDocRef = doc(db, 'users', currentUser.uid);
      unsubscribeSnapshot = onSnapshot(
        userDocRef,
        async (snap) => {
          if (cancelled) return;
          if (snap.exists()) {
            const data = snap.data();
            if (data.disabled === true) {
              try {
                await signOut(auth);
              } catch {
                // Ignore sign-out errors
              }
              resetAuthState();
              setIsReady(true);
              return;
            }
            setRole(parseRoleClaim(data.role));
            setMustChangePassword(Boolean(data.mustChangePassword));
          }
          setIsReady(true);
        },
        (err) => {
          if (cancelled) return;
          console.error('Failed to subscribe to user profile:', err);
          setIsReady(true);
        }
      );
    });

    return () => {
      cancelled = true;
      clearRetryTimer();
      if (unsubscribeSnapshot) unsubscribeSnapshot();
      unsubscribeAuth();
    };
  }, [resetAuthState, verifyActiveSession]);

  const refreshClaims = useCallback(async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const sessionValid = await verifyActiveSession(currentUser);
    if (!sessionValid) return;

    try {
      const snap = await getDoc(doc(db, 'users', currentUser.uid));
      if (snap.exists()) {
        const data = snap.data();
        setRole(parseRoleClaim(data.role));
        setMustChangePassword(Boolean(data.mustChangePassword));
      }
    } catch (err) {
      console.error('Failed to refresh user profile:', err);
    }
  }, [verifyActiveSession]);

  const logout = useCallback(async () => {
    try {
      await signOut(auth);
      resetAuthState();
    } catch (error) {
      console.error('Logout error:', error);
    }
  }, [resetAuthState]);

  const isAdmin = role === 'admin';
  const canEdit = role === 'admin' || role === 'editor';

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAdmin,
        canEdit,
        mustChangePassword,
        logout,
        refreshClaims,
        isReady,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
