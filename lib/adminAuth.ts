// Admin Authentication & Session Management
// Master Key requested: VKP0226

export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'VKP0226';

// In-memory active session tokens (shared during server lifecycle)
declare global {
  var __saf_admin_tokens: Set<string> | undefined;
  var __saf_admin_failed_attempts: Map<string, { count: number; lastAttempt: number }> | undefined;
}

if (!global.__saf_admin_tokens) {
  global.__saf_admin_tokens = new Set<string>();
}

if (!global.__saf_admin_failed_attempts) {
  global.__saf_admin_failed_attempts = new Map<string, { count: number; lastAttempt: number }>();
}

const activeTokens = global.__saf_admin_tokens;
const failedAttempts = global.__saf_admin_failed_attempts;

// Max 10 failed password attempts per IP within 10 minutes
const MAX_FAILED_ATTEMPTS = 10;
const LOCKOUT_PERIOD_MS = 10 * 60 * 1000;

export function checkAdminBruteForce(ip: string): { allowed: boolean; remainingLockoutSeconds?: number } {
  const now = Date.now();
  const record = failedAttempts.get(ip);

  if (!record) {
    return { allowed: true };
  }

  if (now - record.lastAttempt > LOCKOUT_PERIOD_MS) {
    // Reset after lockout period
    failedAttempts.delete(ip);
    return { allowed: true };
  }

  if (record.count >= MAX_FAILED_ATTEMPTS) {
    const remainingSeconds = Math.ceil((record.lastAttempt + LOCKOUT_PERIOD_MS - now) / 1000);
    return { allowed: false, remainingLockoutSeconds: remainingSeconds };
  }

  return { allowed: true };
}

export function recordFailedAdminLogin(ip: string) {
  const now = Date.now();
  const record = failedAttempts.get(ip);
  if (!record || now - record.lastAttempt > LOCKOUT_PERIOD_MS) {
    failedAttempts.set(ip, { count: 1, lastAttempt: now });
  } else {
    record.count += 1;
    record.lastAttempt = now;
  }
}

export function resetFailedAdminLogin(ip: string) {
  failedAttempts.delete(ip);
}

export function verifyAdminPassword(inputPassword: string): boolean {
  if (!inputPassword) return false;
  return inputPassword.trim() === ADMIN_PASSWORD;
}

export function generateAdminSessionToken(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let token = 'VKP_ADM_';
  for (let i = 0; i < 32; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  activeTokens.add(token);
  return token;
}

export function validateAdminSessionToken(token: string | null | undefined): boolean {
  if (!token) return false;
  const cleanToken = token.replace('Bearer ', '').trim();
  return activeTokens.has(cleanToken);
}

export function revokeAdminSessionToken(token: string | null | undefined): boolean {
  if (!token) return false;
  const cleanToken = token.replace('Bearer ', '').trim();
  return activeTokens.delete(cleanToken);
}
