import type { AvailabilitySettings, AvailableSlot } from '../types/booking';

export const OWNER_TIME_ZONE = 'America/New_York';
export const DEFAULT_US_CITY_ID = 'new-york';

export interface UsCityOption {
  id: string;
  label: string;
  timeZone: string;
  region?: 'US' | 'UK';
}

export const US_CITY_OPTIONS: readonly UsCityOption[] = [
  { id: 'new-york', label: 'New York, NY', timeZone: 'America/New_York' },
  { id: 'anchorage', label: 'Anchorage, AK', timeZone: 'America/Anchorage' },
  { id: 'atlanta', label: 'Atlanta, GA', timeZone: 'America/New_York' },
  { id: 'austin', label: 'Austin, TX', timeZone: 'America/Chicago' },
  { id: 'boston', label: 'Boston, MA', timeZone: 'America/New_York' },
  { id: 'charlotte', label: 'Charlotte, NC', timeZone: 'America/New_York' },
  { id: 'chicago', label: 'Chicago, IL', timeZone: 'America/Chicago' },
  { id: 'dallas', label: 'Dallas, TX', timeZone: 'America/Chicago' },
  { id: 'denver', label: 'Denver, CO', timeZone: 'America/Denver' },
  { id: 'honolulu', label: 'Honolulu, HI', timeZone: 'Pacific/Honolulu' },
  { id: 'houston', label: 'Houston, TX', timeZone: 'America/Chicago' },
  { id: 'las-vegas', label: 'Las Vegas, NV', timeZone: 'America/Los_Angeles' },
  { id: 'los-angeles', label: 'Los Angeles, CA', timeZone: 'America/Los_Angeles' },
  { id: 'miami', label: 'Miami, FL', timeZone: 'America/New_York' },
  { id: 'minneapolis', label: 'Minneapolis, MN', timeZone: 'America/Chicago' },
  { id: 'nashville', label: 'Nashville, TN', timeZone: 'America/Chicago' },
  { id: 'new-orleans', label: 'New Orleans, LA', timeZone: 'America/Chicago' },
  { id: 'orlando', label: 'Orlando, FL', timeZone: 'America/New_York' },
  { id: 'philadelphia', label: 'Philadelphia, PA', timeZone: 'America/New_York' },
  { id: 'phoenix', label: 'Phoenix, AZ', timeZone: 'America/Phoenix' },
  { id: 'portland', label: 'Portland, OR', timeZone: 'America/Los_Angeles' },
  { id: 'salt-lake-city', label: 'Salt Lake City, UT', timeZone: 'America/Denver' },
  { id: 'san-diego', label: 'San Diego, CA', timeZone: 'America/Los_Angeles' },
  { id: 'san-francisco', label: 'San Francisco, CA', timeZone: 'America/Los_Angeles' },
  { id: 'seattle', label: 'Seattle, WA', timeZone: 'America/Los_Angeles' },
  { id: 'washington-dc', label: 'Washington, D.C.', timeZone: 'America/New_York' },
];

export const UK_CITY_OPTIONS: readonly UsCityOption[] = [
  { id: 'london', label: 'London, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'manchester', label: 'Manchester, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'birmingham', label: 'Birmingham, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'leeds', label: 'Leeds, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'glasgow', label: 'Glasgow, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'edinburgh', label: 'Edinburgh, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'liverpool', label: 'Liverpool, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'bristol', label: 'Bristol, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'sheffield', label: 'Sheffield, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'newcastle', label: 'Newcastle upon Tyne, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'cardiff', label: 'Cardiff, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'belfast', label: 'Belfast, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'nottingham', label: 'Nottingham, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'southampton', label: 'Southampton, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'oxford', label: 'Oxford, UK', timeZone: 'Europe/London', region: 'UK' },
  { id: 'cambridge', label: 'Cambridge, UK', timeZone: 'Europe/London', region: 'UK' },
];

export const BOOKING_CITY_OPTIONS: readonly UsCityOption[] = [
  ...US_CITY_OPTIONS.map((city) => ({ ...city, region: 'US' as const })),
  ...UK_CITY_OPTIONS,
];

export function getUsCityById(id: string): UsCityOption {
  return (
    US_CITY_OPTIONS.find((city) => city.id === id) ?? US_CITY_OPTIONS[0]
  );
}

export function getBookingCityById(id: string): UsCityOption {
  return (
    BOOKING_CITY_OPTIONS.find((city) => city.id === id) ?? BOOKING_CITY_OPTIONS[0]
  );
}

export function getUsCityByTimeZone(timeZone: string): UsCityOption | undefined {
  return US_CITY_OPTIONS.find((city) => city.timeZone === timeZone);
}

export function getBookingCityByTimeZone(timeZone: string): UsCityOption | undefined {
  return BOOKING_CITY_OPTIONS.find((city) => city.timeZone === timeZone);
}

export function isValidTimeZone(timeZone: string): boolean {
  if (!timeZone || typeof timeZone !== 'string') return false;
  try {
    new Intl.DateTimeFormat('en-US', { timeZone });
    return true;
  } catch {
    return false;
  }
}

export function getVisitorTimeZone(): string {
  return OWNER_TIME_ZONE;
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function toSlotId(date: Date): string {
  const y = date.getUTCFullYear();
  const m = pad2(date.getUTCMonth() + 1);
  const d = pad2(date.getUTCDate());
  const hh = pad2(date.getUTCHours());
  const mm = pad2(date.getUTCMinutes());
  return `${y}-${m}-${d}T${hh}-${mm}Z`;
}

/**
 * Formats a Date into YYYY-MM-DD in the specified IANA time zone.
 */
export function getDateKeyInZone(date: Date, timeZone: string): string {
  const safeZone = isValidTimeZone(timeZone) ? timeZone : OWNER_TIME_ZONE;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: safeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const year = parts.find((p) => p.type === 'year')?.value ?? '1970';
  const month = parts.find((p) => p.type === 'month')?.value ?? '01';
  const day = parts.find((p) => p.type === 'day')?.value ?? '01';
  return `${year}-${month}-${day}`;
}

/**
 * Returns weekday index (0=Sun..6=Sat) for a YYYY-MM-DD calendar key.
 */
export function getWeekdayFromDateKey(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function getWallClockUtcMs(utcMs: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(new Date(utcMs));

  const getNum = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  const year = getNum('year');
  const month = getNum('month');
  const day = getNum('day');
  const rawHour = getNum('hour');
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = getNum('minute');
  const second = getNum('second');

  return Date.UTC(year, month - 1, day, hour, minute, second, 0);
}

/**
 * Converts a wall-clock dateKey (YYYY-MM-DD) + minutes-from-midnight in any IANA
 * time zone into an exact UTC Date object, handling DST transitions accurately.
 */
export function wallTimeToUtc(
  dateKey: string,
  totalMinutes: number,
  timeZone: string,
): Date {
  const safeZone = isValidTimeZone(timeZone) ? timeZone : OWNER_TIME_ZONE;
  const [y, m, d] = dateKey.split('-').map(Number);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  const targetWallMs = Date.UTC(y, m - 1, d, hours, minutes, 0, 0);
  const offset1 = getWallClockUtcMs(targetWallMs, safeZone) - targetWallMs;
  const candidate = targetWallMs - offset1;
  const offset2 = getWallClockUtcMs(candidate, safeZone) - candidate;

  return new Date(offset2 !== offset1 ? targetWallMs - offset2 : candidate);
}

export function parseHhMmToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
}

export function formatTimeInZone(date: Date, timeZone: string): string {
  const safeZone = isValidTimeZone(timeZone) ? timeZone : OWNER_TIME_ZONE;
  return new Intl.DateTimeFormat('en-US', {
    timeZone: safeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export function formatDateInZone(date: Date, timeZone: string): string {
  const safeZone = isValidTimeZone(timeZone) ? timeZone : OWNER_TIME_ZONE;
  return new Intl.DateTimeFormat('en-US', {
    timeZone: safeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatDateKeyPretty(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(dt);
}

export function getShortUtcOffsetLabel(
  timeZone: string,
  refDate = new Date(),
): string {
  if (!isValidTimeZone(timeZone)) return 'UTC';
  const offsetMinutes = Math.round(
    (getWallClockUtcMs(refDate.getTime(), timeZone) - refDate.getTime()) /
      60000,
  );
  if (offsetMinutes === 0) return 'UTC+0';
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(offsetMinutes);
  const hrs = Math.floor(abs / 60);
  const mins = abs % 60;
  return mins === 0 ? `UTC${sign}${hrs}` : `UTC${sign}${hrs}:${pad2(mins)}`;
}

export function getZoneBadgeLabel(
  timeZone: string,
  refDate = new Date(),
): string {
  if (!isValidTimeZone(timeZone)) return 'EST, UTC-5';
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'short',
  }).formatToParts(refDate);
  const abbr = parts.find((p) => p.type === 'timeZoneName')?.value;
  const offset = getShortUtcOffsetLabel(timeZone, refDate);
  if (!abbr || abbr === offset || abbr.startsWith('GMT')) {
    return offset;
  }
  return `${abbr}, ${offset}`;
}

export function formatZoneDisplayLabel(
  timeZone: string,
  refDate = new Date(),
): string {
  const matchedCity = getBookingCityByTimeZone(timeZone);
  const badge = getZoneBadgeLabel(timeZone, refDate);
  return matchedCity ? `${matchedCity.label} (${badge})` : `${timeZone} (${badge})`;
}

/**
 * Generates all currently bookable slots that fall on `visitorDateKey` in `visitorTimeZone`,
 * derived from the owner's configured availability settings and excluding already-booked slots.
 */
export function getAvailableSlotsForVisitorDate(
  visitorDateKey: string,
  visitorTimeZone: string,
  availability: AvailabilitySettings,
  bookedSlotIds: Set<string>,
  now: Date = new Date(),
): AvailableSlot[] {
  const startMin = parseHhMmToMinutes(availability.startTime);
  const endMin = parseHhMmToMinutes(availability.endTime);
  const step = Math.max(15, availability.slotLength + availability.buffer);

  if (endMin <= startMin || availability.slotLength <= 0) {
    return [];
  }

  const ownerTimeZone = isValidTimeZone(availability.timeZone)
    ? availability.timeZone
    : OWNER_TIME_ZONE;
  const safeVisitorZone = isValidTimeZone(visitorTimeZone)
    ? visitorTimeZone
    : OWNER_TIME_ZONE;

  const minNoticeMs = availability.minNotice * 3600 * 1000;
  const maxAheadMs = availability.maxDaysAhead * 86400 * 1000;
  const earliestAllowed = now.getTime() + minNoticeMs;
  const latestAllowed = now.getTime() + maxAheadMs;

  const blockedSet = new Set(availability.blockedDates);
  const weekdaySet = new Set(availability.weekdays);

  // Check +/- 2 calendar days in owner zone to cover maximum global timezone offset spread
  const candidateOwnerKeys = [
    addDaysToDateKey(visitorDateKey, -2),
    addDaysToDateKey(visitorDateKey, -1),
    visitorDateKey,
    addDaysToDateKey(visitorDateKey, 1),
    addDaysToDateKey(visitorDateKey, 2),
  ];

  const slots: AvailableSlot[] = [];

  for (const ownerKey of candidateOwnerKeys) {
    if (blockedSet.has(ownerKey)) continue;
    const weekday = getWeekdayFromDateKey(ownerKey);
    if (!weekdaySet.has(weekday)) continue;

    for (
      let m = startMin;
      m + availability.slotLength <= endMin;
      m += step
    ) {
      const startUtc = wallTimeToUtc(ownerKey, m, ownerTimeZone);
      const startMs = startUtc.getTime();

      if (startMs < earliestAllowed || startMs > latestAllowed) continue;

      const vDateKey = getDateKeyInZone(startUtc, safeVisitorZone);
      if (vDateKey !== visitorDateKey) continue;

      const slotId = toSlotId(startUtc);
      if (bookedSlotIds.has(slotId)) continue;

      const endUtc = new Date(startMs + availability.slotLength * 60 * 1000);
      slots.push({
        slotId,
        startUtc,
        endUtc,
        visitorDateKey: vDateKey,
        visitorTimeLabel: formatTimeInZone(startUtc, safeVisitorZone),
        ownerTimeLabel: formatTimeInZone(startUtc, ownerTimeZone),
      });
    }
  }

  slots.sort((a, b) => a.startUtc.getTime() - b.startUtc.getTime());
  return slots;
}

/**
 * Generates an RFC 5545 .ics calendar file and triggers browser download.
 */
export function downloadBookingIcs({
  slotId,
  startUtc,
  endUtc,
  visitorName,
  note,
}: {
  slotId: string;
  startUtc: Date;
  endUtc: Date;
  visitorName: string;
  note?: string;
}): void {
  const formatIcsUtc = (d: Date) =>
    `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}T${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}00Z`;

  const escapeText = (val: string) =>
    val.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Abrar Portfolio//Discovery Call//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${slotId}@abrarplus.site`,
    `DTSTAMP:${formatIcsUtc(new Date())}`,
    `DTSTART:${formatIcsUtc(startUtc)}`,
    `DTEND:${formatIcsUtc(endUtc)}`,
    'SUMMARY:Discovery Call with Abrar',
    `DESCRIPTION:${escapeText(
      `Discovery call booked by ${visitorName}.${note ? ` Note: ${note}` : ''}`,
    )}`,
    'STATUS:TENTATIVE',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `abrar-discovery-call-${slotId}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
