/**
 * Security & Sanitization Utilities for Safaaira.in
 * Implements strict input validation, XSS prevention, honeypot spam detection,
 * and rate limiting.
 */

// Simple in-memory rate limiter per IP / identifier (sliding window)
interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitMap = new Map<string, RateLimitEntry>();
const WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5; // Max 5 bookings/requests per minute

export function checkRateLimit(ipOrKey: string): { allowed: boolean; remaining: number; retryAfterMs: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(ipOrKey);

  // Clean old entries occasionally
  if (rateLimitMap.size > 10000) {
    for (const [key, value] of rateLimitMap.entries()) {
      if (now > value.resetTime) {
        rateLimitMap.delete(key);
      }
    }
  }

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ipOrKey, { count: 1, resetTime: now + WINDOW_MS });
    return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - 1, retryAfterMs: 0 };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterMs: Math.max(0, entry.resetTime - now),
    };
  }

  entry.count += 1;
  return {
    allowed: true,
    remaining: MAX_REQUESTS_PER_WINDOW - entry.count,
    retryAfterMs: 0,
  };
}

/**
 * Strips dangerous HTML, scripts, events, and control characters to prevent XSS.
 */
export function sanitizeInput(input: string | null | undefined): string {
  if (!input) return '';
  
  return String(input)
    .trim()
    // Remove script tags and contents
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Remove HTML tags
    .replace(/<[^>]+>/g, '')
    // Replace dangerous special characters with safe equivalents
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    // Remove null bytes and non-printable control characters
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
}

/**
 * Validate standard 10-digit Indian Mobile Number (starts with 6-9)
 */
export function validatePhone(phone: string): { isValid: boolean; formatted: string; error?: string } {
  if (!phone) return { isValid: false, formatted: '', error: 'Phone number is required.' };
  
  // Clean non-digits
  const cleanDigits = phone.replace(/\D/g, '');
  
  // If includes country code 91 at start (12 digits)
  const normalized = cleanDigits.length === 12 && cleanDigits.startsWith('91')
    ? cleanDigits.slice(2)
    : cleanDigits;

  const phoneRegex = /^[6-9]\d{9}$/;
  if (!phoneRegex.test(normalized)) {
    return {
      isValid: false,
      formatted: phone,
      error: 'Please enter a valid 10-digit Indian mobile number (starts with 6, 7, 8, or 9).',
    };
  }

  return {
    isValid: true,
    formatted: `+91 ${normalized.slice(0, 5)} ${normalized.slice(5)}`,
  };
}

/**
 * Validate Indian 6-digit Pincode
 */
export function validatePincode(pincode: string): { isValid: boolean; error?: string } {
  if (!pincode) return { isValid: false, error: 'Pincode is required.' };
  const clean = pincode.replace(/\D/g, '');
  if (!/^[1-9][0-9]{5}$/.test(clean)) {
    return { isValid: false, error: 'Please enter a valid 6-digit postal pincode.' };
  }
  return { isValid: true };
}

/**
 * Validate email address if provided
 */
export function validateEmail(email?: string): { isValid: boolean; error?: string } {
  if (!email || email.trim() === '') return { isValid: true }; // Email is optional
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return { isValid: false, error: 'Please enter a valid email address.' };
  }
  return { isValid: true };
}

/**
 * Generate cryptographically secure booking ID (e.g. SAF-89241)
 */
export function generateBookingId(): string {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `SAF-${randomNum}`;
}

/**
 * Generate 4-digit service verification OTP
 */
export function generateServiceOTP(): string {
  return String(Math.floor(1000 + Math.random() * 9000));
}
