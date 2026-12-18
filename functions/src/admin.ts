import type { App } from "firebase-admin/app";
import type { Auth, UserRecord } from "firebase-admin/auth";
import type { DocumentData, FieldValue as FieldValueType, Firestore } from "firebase-admin/firestore";
import { CallableRequest, HttpsError, onCall } from "firebase-functions/v2/https";

let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;
let cachedFieldValue: typeof FieldValueType | null = null;

function ensureApp(): App {
  const { getApps, initializeApp } = require("firebase-admin/app") as typeof import("firebase-admin/app");
  const defaultApp = getApps().find((app) => app.name === "[DEFAULT]");
  return defaultApp ?? initializeApp();
}

function getAdminAuth(): Auth {
  if (!cachedAuth) {
    const app = ensureApp();
    const { getAuth } = require("firebase-admin/auth") as typeof import("firebase-admin/auth");
    cachedAuth = getAuth(app);
  }
  return cachedAuth;
}

function getAdminDb(): Firestore {
  if (!cachedDb) {
    const app = ensureApp();
    const { getFirestore } = require("firebase-admin/firestore") as typeof import("firebase-admin/firestore");
    cachedDb = getFirestore(app);
  }
  return cachedDb;
}

function getFieldValue(): typeof FieldValueType {
  if (!cachedFieldValue) {
    const { FieldValue } = require("firebase-admin/firestore") as typeof import("firebase-admin/firestore");
    cachedFieldValue = FieldValue;
  }
  return cachedFieldValue;
}

const USERS_COLLECTION = "users";

export type UserRole = "admin" | "editor" | "viewer";

const VALID_ROLES = new Set<UserRole>(["admin", "editor", "viewer"]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LIST_USERS = 5000;

export interface AdminUserRecord {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  disabled: boolean;
  mustChangePassword: boolean;
  createdAt?: string;
  lastSignInAt?: string;
}

interface AuthCallerContext {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  disabled: boolean;
}

function isEmulator(): boolean {
  return process.env.FUNCTIONS_EMULATOR === "true";
}

function isMissingCredentialsError(error: any): boolean {
  const code = String(error?.code || "");
  const message = String(error?.message || "");
  return (
    code === "app/invalid-credential" ||
    code === "auth/insufficient-permission" ||
    code === "auth/internal-error" ||
    code === "ENOTFOUND" ||
    message.includes("Could not load the default credentials") ||
    message.includes("credential") ||
    message.includes("PERMISSION_DENIED") ||
    message.includes("OAuth2") ||
    message.includes("ENOTFOUND")
  );
}

function getBootstrapAdminEmails(): Set<string> {
  return new Set(
    (process.env.ADMIN_EMAILS || "")
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean)
  );
}

function parseRole(value: unknown): UserRole | null {
  if (typeof value === "string" && VALID_ROLES.has(value as UserRole)) {
    return value as UserRole;
  }
  return null;
}

function resolveRoleFromDoc(email: string, data?: DocumentData): UserRole {
  const docRole = parseRole(data?.role);
  if (docRole) {
    return docRole;
  }

  if (email && getBootstrapAdminEmails().has(email.toLowerCase())) {
    return "admin";
  }

  // Existing Firebase users without a role document default to editor to preserve current access.
  return "editor";
}

function timestampToIso(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value;
  if (typeof (value as { toDate?: () => Date }).toDate === "function") {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

function toAdminUserRecordFromAuthAndDoc(
  authUser: UserRecord,
  docData?: DocumentData
): AdminUserRecord {
  const email = authUser.email || String(docData?.email || "");
  return {
    uid: authUser.uid,
    email,
    displayName: authUser.displayName || String(docData?.displayName || ""),
    photoURL: authUser.photoURL || undefined,
    role: resolveRoleFromDoc(email, docData),
    disabled: authUser.disabled || Boolean(docData?.disabled),
    mustChangePassword: Boolean(docData?.mustChangePassword),
    createdAt: authUser.metadata.creationTime || timestampToIso(docData?.createdAt),
    lastSignInAt: authUser.metadata.lastSignInTime,
  };
}

function toAdminUserRecordFromDocOnly(uid: string, docData: DocumentData): AdminUserRecord {
  const email = String(docData.email || "");
  return {
    uid,
    email,
    displayName: String(docData.displayName || ""),
    photoURL: typeof docData.photoURL === "string" ? docData.photoURL : undefined,
    role: resolveRoleFromDoc(email, docData),
    disabled: Boolean(docData.disabled),
    mustChangePassword: Boolean(docData.mustChangePassword),
    createdAt: timestampToIso(docData.createdAt),
    lastSignInAt: undefined,
  };
}

async function requireAuthenticatedContext(request: CallableRequest): Promise<AuthCallerContext> {
  if (!request.auth?.uid) {
    throw new HttpsError("unauthenticated", "Authentication required.");
  }

  try {
    const authUser = await getAdminAuth().getUser(request.auth.uid);
    if (authUser.disabled) {
      throw new HttpsError("permission-denied", "Your account has been disabled.");
    }
    return {
      uid: authUser.uid,
      email: authUser.email || String(request.auth.token?.email || ""),
      displayName: authUser.displayName || String(request.auth.token?.name || ""),
      photoURL:
        authUser.photoURL ||
        (typeof request.auth.token?.picture === "string" ? request.auth.token.picture : undefined),
      disabled: authUser.disabled,
    };
  } catch (error: any) {
    if (error instanceof HttpsError) {
      throw error;
    }
    if (error?.code === "auth/user-not-found") {
      throw new HttpsError("unauthenticated", "User account no longer exists.");
    }
    if (isEmulator() && isMissingCredentialsError(error)) {
      console.warn(
        "[requireAuthenticatedContext] Emulator Auth SDK fallback to request.auth.token:",
        error?.code || error?.message
      );
      return {
        uid: request.auth.uid,
        email: String(request.auth.token?.email || ""),
        displayName: String(request.auth.token?.name || ""),
        photoURL:
          typeof request.auth.token?.picture === "string" ? request.auth.token.picture : undefined,
        disabled: false,
      };
    }
    throw error;
  }
}

async function ensureUserProfile(caller: AuthCallerContext): Promise<{
  role: UserRole;
  mustChangePassword: boolean;
  disabled: boolean;
  claimsUpdated: boolean;
}> {
  const db = getAdminDb();
  const FieldValue = getFieldValue();
  const userRef = db.collection(USERS_COLLECTION).doc(caller.uid);
  const adminsQuery = db.collection(USERS_COLLECTION).where("role", "==", "admin");

  return db.runTransaction(async (tx) => {
    const [userSnap, adminsSnap] = await Promise.all([tx.get(userRef), tx.get(adminsQuery)]);
    const hasActiveAdmin = adminsSnap.docs.some((d) => d.data()?.disabled !== true);
    const existingData = userSnap.exists ? userSnap.data() : undefined;
    const existingRole = parseRole(existingData?.role);
    const isBootstrapEmail = Boolean(
      caller.email && getBootstrapAdminEmails().has(caller.email.toLowerCase())
    );

    let role: UserRole;
    if (!hasActiveAdmin || isBootstrapEmail) {
      role = "admin";
    } else if (existingRole) {
      role = existingRole;
    } else {
      role = "editor";
    }

    const mustChangePassword = Boolean(existingData?.mustChangePassword);
    const disabled = caller.disabled || Boolean(existingData?.disabled);

    const nextPayload: Record<string, unknown> = {
      email: caller.email,
      displayName: caller.displayName || String(existingData?.displayName || ""),
      role,
      mustChangePassword,
      disabled,
      updatedAt: FieldValue.serverTimestamp(),
    };
    if (!userSnap.exists) {
      nextPayload.createdAt = FieldValue.serverTimestamp();
    }

    tx.set(userRef, nextPayload, { merge: true });

    return {
      role,
      mustChangePassword,
      disabled,
      claimsUpdated: !userSnap.exists || role !== existingRole,
    };
  });
}

export async function assertCanEdit(request: CallableRequest): Promise<AuthCallerContext> {
  const caller = await requireAuthenticatedContext(request);
  const userSnap = await getAdminDb().collection(USERS_COLLECTION).doc(caller.uid).get();
  const data = userSnap.exists ? userSnap.data() : undefined;

  if (data?.disabled === true) {
    throw new HttpsError("permission-denied", "Your account has been disabled.");
  }

  if (data?.mustChangePassword === true) {
    throw new HttpsError(
      "permission-denied",
      "You must change your password before publishing changes."
    );
  }

  if (resolveRoleFromDoc(caller.email, data) === "viewer") {
    throw new HttpsError(
      "permission-denied",
      "Viewers do not have permission to publish changes."
    );
  }

  return caller;
}

async function requireAdmin(request: CallableRequest): Promise<AuthCallerContext> {
  const caller = await requireAuthenticatedContext(request);
  const userRef = getAdminDb().collection(USERS_COLLECTION).doc(caller.uid);
  const userSnap = await userRef.get();

  let role: UserRole;
  let disabled: boolean;
  let mustChangePassword: boolean;

  if (!userSnap.exists) {
    const profile = await ensureUserProfile(caller);
    role = profile.role;
    disabled = profile.disabled;
    mustChangePassword = profile.mustChangePassword;
  } else {
    const data = userSnap.data();
    role = resolveRoleFromDoc(caller.email, data);
    disabled = caller.disabled || Boolean(data?.disabled);
    mustChangePassword = Boolean(data?.mustChangePassword);
  }

  if (disabled) {
    throw new HttpsError("permission-denied", "Your account has been disabled.");
  }

  if (mustChangePassword) {
    throw new HttpsError("permission-denied", "You must change your password first.");
  }

  if (role !== "admin") {
    throw new HttpsError("permission-denied", "Admin privileges are required.");
  }

  return caller;
}

async function listAllAuthUsers(): Promise<UserRecord[]> {
  const auth = getAdminAuth();
  const users: UserRecord[] = [];
  let pageToken: string | undefined;

  do {
    const page = await auth.listUsers(1000, pageToken);
    users.push(...page.users);
    pageToken = page.pageToken;
  } while (pageToken && users.length < MAX_LIST_USERS);

  return users;
}

async function countActiveAdminsInFirestore(): Promise<number> {
  const adminsSnap = await getAdminDb()
    .collection(USERS_COLLECTION)
    .where("role", "==", "admin")
    .get();
  return adminsSnap.docs.filter((d) => d.data()?.disabled !== true).length;
}

async function getTargetAuthUserOrThrow(uid: string): Promise<UserRecord> {
  try {
    return await getAdminAuth().getUser(uid);
  } catch (error: any) {
    if (error?.code === "auth/user-not-found") {
      throw new HttpsError("not-found", "User not found.");
    }
    throw error;
  }
}

function validateUid(uid: unknown): string {
  if (typeof uid !== "string" || !uid.trim()) {
    throw new HttpsError("invalid-argument", "A valid user uid is required.");
  }
  return uid.trim();
}

function mapFirebaseAuthError(error: any, fallbackMessage: string): never {
  if (error instanceof HttpsError) {
    throw error;
  }

  if (isEmulator() && isMissingCredentialsError(error)) {
    throw new HttpsError(
      "failed-precondition",
      "Local emulator requires GOOGLE_APPLICATION_CREDENTIALS in functions/.env to create, reset, or delete real Firebase Auth users."
    );
  }

  const code = error?.code;
  if (code === "auth/email-already-exists") {
    throw new HttpsError("already-exists", "A user with this email already exists.");
  }
  if (code === "auth/invalid-email") {
    throw new HttpsError("invalid-argument", "Invalid email address.");
  }
  if (code === "auth/invalid-password") {
    throw new HttpsError("invalid-argument", error.message || "Invalid password.");
  }
  if (code === "auth/user-not-found") {
    throw new HttpsError("not-found", "User not found.");
  }

  console.error("[admin] Unexpected error:", error);
  throw new HttpsError("internal", error?.message || fallbackMessage);
}

const CALLABLE_OPTIONS = { region: "europe-west2", cors: true };

export const syncUserClaims = onCall(CALLABLE_OPTIONS, async (request) => {
  try {
    const caller = await requireAuthenticatedContext(request);
    const profile = await ensureUserProfile(caller);

    if (profile.disabled) {
      throw new HttpsError("permission-denied", "Your account has been disabled.");
    }

    console.log(
      `[syncUserClaims] uid=${caller.uid} email=${caller.email} role=${profile.role} claimsUpdated=${profile.claimsUpdated}`
    );

    return {
      role: profile.role,
      mustChangePassword: profile.mustChangePassword,
      claimsUpdated: profile.claimsUpdated,
    };
  } catch (error: any) {
    mapFirebaseAuthError(error, "Failed to sync user profile.");
  }
});

export const completePasswordReset = onCall(CALLABLE_OPTIONS, async (request) => {
  try {
    const caller = await requireAuthenticatedContext(request);
    const userRef = getAdminDb().collection(USERS_COLLECTION).doc(caller.uid);

    await userRef.set(
      {
        mustChangePassword: false,
        updatedAt: getFieldValue().serverTimestamp(),
      },
      { merge: true }
    );

    return { success: true };
  } catch (error: any) {
    mapFirebaseAuthError(error, "Failed to complete password reset.");
  }
});

export const adminListUsers = onCall(CALLABLE_OPTIONS, async (request) => {
  try {
    await requireAdmin(request);

    const db = getAdminDb();
    const FieldValue = getFieldValue();
    const firestoreSnap = await db.collection(USERS_COLLECTION).get();
    const docByUid = new Map<string, DocumentData>();
    for (const docSnap of firestoreSnap.docs) {
      docByUid.set(docSnap.id, docSnap.data());
    }

    let records: AdminUserRecord[];
    try {
      const authUsers = await listAllAuthUsers();
      const batch = db.batch();
      let backfillCount = 0;

      records = authUsers.map((authUser) => {
        const docData = docByUid.get(authUser.uid);
        if (!docData) {
          const fallbackRole = resolveRoleFromDoc(authUser.email || "");
          batch.set(
            db.collection(USERS_COLLECTION).doc(authUser.uid),
            {
              email: authUser.email || "",
              displayName: authUser.displayName || "",
              role: fallbackRole,
              mustChangePassword: false,
              disabled: authUser.disabled,
              createdAt: FieldValue.serverTimestamp(),
              updatedAt: FieldValue.serverTimestamp(),
            },
            { merge: true }
          );
          backfillCount++;
        }
        return toAdminUserRecordFromAuthAndDoc(authUser, docData);
      });

      if (backfillCount > 0) {
        await batch.commit();
      }
    } catch (error: any) {
      if (isEmulator() && isMissingCredentialsError(error)) {
        records = firestoreSnap.docs.map((d) => toAdminUserRecordFromDocOnly(d.id, d.data()));
      } else {
        throw error;
      }
    }

    const roleOrder: Record<UserRole, number> = { admin: 0, editor: 1, viewer: 2 };
    const users = records.sort((a, b) => {
      const roleDiff = roleOrder[a.role] - roleOrder[b.role];
      if (roleDiff !== 0) return roleDiff;
      return a.email.localeCompare(b.email);
    });

    return { users };
  } catch (error: any) {
    mapFirebaseAuthError(error, "Failed to list users.");
  }
});

export const adminCreateUser = onCall(CALLABLE_OPTIONS, async (request) => {
  try {
    await requireAdmin(request);

    const data = request.data || {};
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const displayName = typeof data.displayName === "string" ? data.displayName.trim() : "";
    const tempPassword = typeof data.tempPassword === "string" ? data.tempPassword : "";
    const role = data.role as UserRole;
    const mustChangePassword =
      data.mustChangePassword === undefined ? true : Boolean(data.mustChangePassword);

    if (!email || !EMAIL_REGEX.test(email)) {
      throw new HttpsError("invalid-argument", "Please provide a valid email address.");
    }
    if (tempPassword.length < 8) {
      throw new HttpsError("invalid-argument", "Temporary password must be at least 8 characters.");
    }
    if (!VALID_ROLES.has(role)) {
      throw new HttpsError("invalid-argument", "Invalid role. Must be admin, editor, or viewer.");
    }

    const created = await getAdminAuth().createUser({
      email,
      password: tempPassword,
      displayName: displayName || undefined,
      emailVerified: true,
    });

    const FieldValue = getFieldValue();
    const userDocData = {
      email: created.email || email,
      displayName: created.displayName || displayName,
      role,
      mustChangePassword,
      disabled: false,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    };

    await getAdminDb().collection(USERS_COLLECTION).doc(created.uid).set(userDocData, { merge: true });

    return { user: toAdminUserRecordFromAuthAndDoc(created, userDocData) };
  } catch (error: any) {
    mapFirebaseAuthError(error, "Failed to create user.");
  }
});

export const adminUpdateUser = onCall(CALLABLE_OPTIONS, async (request) => {
  try {
    const caller = await requireAdmin(request);
    const data = request.data || {};
    const uid = validateUid(data.uid);

    const nextRole = data.role !== undefined ? (data.role as UserRole) : undefined;
    const nextDisabled = data.disabled !== undefined ? Boolean(data.disabled) : undefined;
    const nextDisplayName =
      data.displayName !== undefined
        ? typeof data.displayName === "string"
          ? data.displayName.trim()
          : ""
        : undefined;

    if (nextRole !== undefined && !VALID_ROLES.has(nextRole)) {
      throw new HttpsError("invalid-argument", "Invalid role. Must be admin, editor, or viewer.");
    }

    if (uid === caller.uid && nextRole !== undefined && nextRole !== "admin") {
      throw new HttpsError("failed-precondition", "You cannot demote your own admin role.");
    }

    if (uid === caller.uid && nextDisabled === true) {
      throw new HttpsError("failed-precondition", "You cannot disable your own account.");
    }

    const userRef = getAdminDb().collection(USERS_COLLECTION).doc(uid);
    const userSnap = await userRef.get();
    const existingDoc = userSnap.exists ? userSnap.data() : undefined;

    let authUser: UserRecord | null = null;
    try {
      authUser = await getTargetAuthUserOrThrow(uid);
    } catch (error: any) {
      if (isEmulator() && isMissingCredentialsError(error) && existingDoc) {
        authUser = null;
      } else {
        throw error;
      }
    }

    if (!authUser && !existingDoc) {
      throw new HttpsError("not-found", "User not found.");
    }

    const targetEmail = authUser?.email || String(existingDoc?.email || "");
    const currentRole = resolveRoleFromDoc(targetEmail, existingDoc);
    const currentDisabled = Boolean(authUser?.disabled) || Boolean(existingDoc?.disabled);

    const isCurrentlyActiveAdmin = !currentDisabled && currentRole === "admin";
    const willStopBeingActiveAdmin =
      (nextRole !== undefined && nextRole !== "admin") || nextDisabled === true;

    if (isCurrentlyActiveAdmin && willStopBeingActiveAdmin) {
      if ((await countActiveAdminsInFirestore()) <= 1) {
        throw new HttpsError(
          "failed-precondition",
          "Cannot demote or disable the last active admin."
        );
      }
    }

    const auth = getAdminAuth();
    let refreshedAuth = authUser;
    if (authUser) {
      const authUpdates: { displayName?: string | null; disabled?: boolean } = {};
      if (nextDisplayName !== undefined) {
        authUpdates.displayName = nextDisplayName || null;
      }
      if (nextDisabled !== undefined) {
        authUpdates.disabled = nextDisabled;
      }
      if (Object.keys(authUpdates).length > 0) {
        refreshedAuth = await auth.updateUser(uid, authUpdates);
      }
      if (nextDisabled === true) {
        await auth.revokeRefreshTokens(uid);
      }
    } else if (nextDisabled !== undefined) {
      throw new HttpsError(
        "failed-precondition",
        "Local emulator requires GOOGLE_APPLICATION_CREDENTIALS in functions/.env to enable or disable real Firebase Auth accounts."
      );
    }

    const docUpdates: Record<string, unknown> = {
      email: targetEmail,
      updatedAt: getFieldValue().serverTimestamp(),
    };
    if (nextRole !== undefined) docUpdates.role = nextRole;
    if (nextDisabled !== undefined) docUpdates.disabled = nextDisabled;
    if (nextDisplayName !== undefined) docUpdates.displayName = nextDisplayName;

    await userRef.set(docUpdates, { merge: true });
    const updatedSnap = await userRef.get();
    const updatedDoc = updatedSnap.data() || {};

    if (refreshedAuth) {
      return { user: toAdminUserRecordFromAuthAndDoc(refreshedAuth, updatedDoc) };
    }
    return { user: toAdminUserRecordFromDocOnly(uid, updatedDoc) };
  } catch (error: any) {
    mapFirebaseAuthError(error, "Failed to update user.");
  }
});

export const adminForcePasswordReset = onCall(CALLABLE_OPTIONS, async (request) => {
  try {
    const caller = await requireAdmin(request);
    const data = request.data || {};
    const uid = validateUid(data.uid);

    if (uid === caller.uid) {
      throw new HttpsError(
        "failed-precondition",
        "Use your Profile page to change your own password."
      );
    }

    const auth = getAdminAuth();
    const targetAuth = await getTargetAuthUserOrThrow(uid);

    const tempPassword =
      typeof data.tempPassword === "string" && data.tempPassword.length > 0
        ? data.tempPassword
        : undefined;
    const mustChangePassword =
      data.mustChangePassword === undefined ? true : Boolean(data.mustChangePassword);
    const revokeSessions =
      data.revokeSessions === undefined ? true : Boolean(data.revokeSessions);

    if (tempPassword !== undefined && tempPassword.length < 8) {
      throw new HttpsError("invalid-argument", "Temporary password must be at least 8 characters.");
    }

    if (!tempPassword && !mustChangePassword) {
      throw new HttpsError(
        "invalid-argument",
        "Provide a temporary password or require a password change on next login."
      );
    }

    let refreshedAuth = targetAuth;
    if (tempPassword) {
      refreshedAuth = await auth.updateUser(uid, { password: tempPassword });
    }

    if (revokeSessions) {
      await auth.revokeRefreshTokens(uid);
    }

    const userRef = getAdminDb().collection(USERS_COLLECTION).doc(uid);
    const existingSnap = await userRef.get();
    const existingDoc = existingSnap.exists ? existingSnap.data() : undefined;

    const docUpdates = {
      email: refreshedAuth.email || String(existingDoc?.email || ""),
      displayName: refreshedAuth.displayName || String(existingDoc?.displayName || ""),
      role: resolveRoleFromDoc(refreshedAuth.email || "", existingDoc),
      mustChangePassword,
      disabled: refreshedAuth.disabled || Boolean(existingDoc?.disabled),
      updatedAt: getFieldValue().serverTimestamp(),
    };

    await userRef.set(docUpdates, { merge: true });
    return { user: toAdminUserRecordFromAuthAndDoc(refreshedAuth, docUpdates) };
  } catch (error: any) {
    mapFirebaseAuthError(error, "Failed to reset user password.");
  }
});

export const adminDeleteUser = onCall(CALLABLE_OPTIONS, async (request) => {
  try {
    const caller = await requireAdmin(request);
    const data = request.data || {};
    const uid = validateUid(data.uid);

    if (uid === caller.uid) {
      throw new HttpsError("failed-precondition", "You cannot delete your own account.");
    }

    const targetAuth = await getTargetAuthUserOrThrow(uid);
    const userRef = getAdminDb().collection(USERS_COLLECTION).doc(uid);
    const userSnap = await userRef.get();
    const docData = userSnap.exists ? userSnap.data() : undefined;

    const isCurrentlyActiveAdmin =
      !targetAuth.disabled &&
      !docData?.disabled &&
      resolveRoleFromDoc(targetAuth.email || "", docData) === "admin";

    if (isCurrentlyActiveAdmin && (await countActiveAdminsInFirestore()) <= 1) {
      throw new HttpsError("failed-precondition", "Cannot delete the last active admin.");
    }

    await getAdminAuth().deleteUser(uid);
    await userRef.delete();

    return { deletedUid: uid };
  } catch (error: any) {
    mapFirebaseAuthError(error, "Failed to delete user.");
  }
});

export const demoLogin = onCall(CALLABLE_OPTIONS, async () => {
  if (process.env.DEMO_MODE !== "true") {
    throw new HttpsError("permission-denied", "Demo login is disabled.");
  }

  const demoUid = process.env.DEMO_USER_UID?.trim();
  if (!demoUid) {
    throw new HttpsError("failed-precondition", "Demo user is not configured.");
  }

  try {
    const userRecord = await getAdminAuth().getUser(demoUid);
    if (userRecord.disabled) {
      throw new HttpsError("permission-denied", "Demo user is disabled.");
    }

    const userSnap = await getAdminDb().collection(USERS_COLLECTION).doc(demoUid).get();
    const docData = userSnap.exists ? userSnap.data() : undefined;
    const effectiveRole = resolveRoleFromDoc(userRecord.email || "", docData);
    if (userRecord.customClaims?.role === "admin" || effectiveRole === "admin") {
      throw new HttpsError("permission-denied", "Demo login cannot be used for an admin account.");
    }

    const token = await getAdminAuth().createCustomToken(userRecord.uid);
    return { token };
  } catch (error: any) {
    if (error instanceof HttpsError) {
      throw error;
    }
    mapFirebaseAuthError(error, "Failed to create demo login token.");
  }
});
