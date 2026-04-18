/**
 * Returns a safe in-app path for post-login redirects.
 * Rejects absolute URLs and protocol-relative paths to avoid open redirects.
 */
export function getSafeRedirectPath(raw: string | null | undefined): string {
  if (!raw || typeof raw !== 'string') return '/';
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('://')) {
    return '/';
  }
  return trimmed;
}
