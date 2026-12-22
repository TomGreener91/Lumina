import { httpsCallable } from 'firebase/functions';
import { functions } from './firebase.service';
import type { AdminUserRecord, UserRole } from '@/types';

export interface SyncClaimsResponse {
  role: UserRole;
  mustChangePassword: boolean;
  claimsUpdated: boolean;
}

export interface CreateAdminUserInput {
  email: string;
  displayName?: string;
  tempPassword: string;
  role: UserRole;
  mustChangePassword: boolean;
}

export interface UpdateAdminUserInput {
  uid: string;
  role?: UserRole;
  disabled?: boolean;
  displayName?: string;
}

export interface ForcePasswordResetInput {
  uid: string;
  tempPassword?: string;
  mustChangePassword: boolean;
  revokeSessions: boolean;
}

const syncUserClaimsFn = httpsCallable<void, SyncClaimsResponse>(functions, 'syncUserClaims');
const completePasswordResetFn = httpsCallable<void, { success: boolean }>(
  functions,
  'completePasswordReset',
);
const adminListUsersFn = httpsCallable<void, { users: AdminUserRecord[] }>(
  functions,
  'adminListUsers',
);
const adminCreateUserFn = httpsCallable<CreateAdminUserInput, { user: AdminUserRecord }>(
  functions,
  'adminCreateUser',
);
const adminUpdateUserFn = httpsCallable<UpdateAdminUserInput, { user: AdminUserRecord }>(
  functions,
  'adminUpdateUser',
);
const adminForcePasswordResetFn = httpsCallable<ForcePasswordResetInput, { user: AdminUserRecord }>(
  functions,
  'adminForcePasswordReset',
);
const adminDeleteUserFn = httpsCallable<{ uid: string }, { deletedUid: string }>(
  functions,
  'adminDeleteUser',
);
const demoLoginFn = httpsCallable<void, { token: string }>(functions, 'demoLogin');

export async function syncUserClaims(): Promise<SyncClaimsResponse> {
  const response = await syncUserClaimsFn();
  return response.data;
}

export async function completePasswordReset(): Promise<{ success: boolean }> {
  const response = await completePasswordResetFn();
  return response.data;
}

export async function listAdminUsers(): Promise<AdminUserRecord[]> {
  const response = await adminListUsersFn();
  return response.data.users;
}

export async function createAdminUser(input: CreateAdminUserInput): Promise<AdminUserRecord> {
  const response = await adminCreateUserFn(input);
  return response.data.user;
}

export async function updateAdminUser(input: UpdateAdminUserInput): Promise<AdminUserRecord> {
  const response = await adminUpdateUserFn(input);
  return response.data.user;
}

export async function forceAdminPasswordReset(
  input: ForcePasswordResetInput,
): Promise<AdminUserRecord> {
  const response = await adminForcePasswordResetFn(input);
  return response.data.user;
}

export async function deleteAdminUser(uid: string): Promise<void> {
  await adminDeleteUserFn({ uid });
}

export async function demoLogin(): Promise<string> {
  const response = await demoLoginFn();
  return response.data.token;
}

const UPPER = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const LOWER = 'abcdefghijkmnpqrstuvwxyz';
const DIGITS = '23456789';
const SYMBOLS = '!@#$%&*?-';
const ALL_CHARS = UPPER + LOWER + DIGITS + SYMBOLS;

function randomIndex(max: number): number {
  const array = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / max) * max;
  let value: number;
  do {
    crypto.getRandomValues(array);
    value = array[0];
  } while (value >= limit);
  return value % max;
}

export function generateTempPassword(length = 14): string {
  const safeLength = Math.max(8, length);
  const chars: string[] = [
    UPPER[randomIndex(UPPER.length)],
    LOWER[randomIndex(LOWER.length)],
    DIGITS[randomIndex(DIGITS.length)],
    SYMBOLS[randomIndex(SYMBOLS.length)],
  ];

  while (chars.length < safeLength) {
    chars.push(ALL_CHARS[randomIndex(ALL_CHARS.length)]);
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}
