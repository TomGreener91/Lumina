/** Human-readable message from an unknown thrown value. */
export const errorMessage = (error: unknown, fallback: string): string =>
  (error as { message?: string } | null)?.message || fallback;

/** Firebase-style error code from an unknown thrown value. */
export const errorCode = (error: unknown): string | undefined =>
  (error as { code?: string } | null)?.code;
