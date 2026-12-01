import type { ServiceCategory } from '../types/booking';

export const VALIDATION_LIMITS = {
  nameMin: 1,
  nameMax: 120,
  emailMin: 5,
  emailMax: 160,
  phoneMax: 40,
  messageMin: 5,
  messageMax: 2000,
  noteMax: 1000,
  visitorTimeZoneMax: 80,
  meetingLinkMax: 300,
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const SERVICE_OPTIONS: ServiceCategory[] = [
  'Web Design',
  'AI Automation',
  'Lead Generation',
  'Other',
];

export function isValidEmailFormat(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length >= VALIDATION_LIMITS.emailMin &&
    trimmed.length <= VALIDATION_LIMITS.emailMax &&
    EMAIL_REGEX.test(trimmed)
  );
}

const RATE_LIMIT_KEY = 'abrar_contact_last_submit_ms';
const CONTACT_COOLDOWN_MS = 30_000;

export function checkContactRateLimit(): { allowed: boolean; waitSeconds: number } {
  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_KEY);
    if (!raw) return { allowed: true, waitSeconds: 0 };
    const last = Number(raw);
    const elapsed = Date.now() - last;
    if (Number.isFinite(elapsed) && elapsed < CONTACT_COOLDOWN_MS) {
      return {
        allowed: false,
        waitSeconds: Math.ceil((CONTACT_COOLDOWN_MS - elapsed) / 1000),
      };
    }
    return { allowed: true, waitSeconds: 0 };
  } catch {
    return { allowed: true, waitSeconds: 0 };
  }
}

export function markContactSubmitted(): void {
  try {
    window.localStorage.setItem(RATE_LIMIT_KEY, String(Date.now()));
  } catch {
    // Ignore storage restriction
  }
}
