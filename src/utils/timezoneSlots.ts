import type { AvailabilitySettings, AvailableSlot } from '../types/booking';

export const OWNER_TIME_ZONE = 'Asia/Dhaka';

export function getVisitorTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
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
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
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

/**
 * Converts an Asia/Dhaka (UTC+6, no DST) dateKey (YYYY-MM-DD) + minutes-from-midnight
 * into an exact UTC Date object, using Intl offset resolution for accuracy.
 */
export function dhakaWallTimeToUtc(
  dhakaDateKey: string,
  totalMinutes: number,
): Date {
  const [y, m, d] = dhakaDateKey.split('-').map(Number);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  // Asia/Dhaka is permanently UTC+06:00 (no DST)
  return new Date(Date.UTC(y, m - 1, d, hours - 6, minutes, 0, 0));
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
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export function formatDateInZone(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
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

/**
 * Generates all currently bookable slots that fall on `visitorDateKey` in `visitorTimeZone`,
 * derived from Abrar's Asia/Dhaka availability settings and excluding already-booked slots.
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

  const minNoticeMs = availability.minNotice * 3600 * 1000;
  const maxAheadMs = availability.maxDaysAhead * 86400 * 1000;
  const earliestAllowed = now.getTime() + minNoticeMs;
  const latestAllowed = now.getTime() + maxAheadMs;

  const blockedSet = new Set(availability.blockedDates);
  const weekdaySet = new Set(availability.weekdays);

  // Check adjacent Asia/Dhaka calendar days because time-zone shifts can cross midnight
  const candidateDhakaKeys = [
    addDaysToDateKey(visitorDateKey, -1),
    visitorDateKey,
    addDaysToDateKey(visitorDateKey, 1),
  ];

  const slots: AvailableSlot[] = [];

  for (const dhakaKey of candidateDhakaKeys) {
    if (blockedSet.has(dhakaKey)) continue;
    const weekday = getWeekdayFromDateKey(dhakaKey);
    if (!weekdaySet.has(weekday)) continue;

    for (
      let m = startMin;
      m + availability.slotLength <= endMin;
      m += step
    ) {
      const startUtc = dhakaWallTimeToUtc(dhakaKey, m);
      const startMs = startUtc.getTime();

      if (startMs < earliestAllowed || startMs > latestAllowed) continue;

      const vDateKey = getDateKeyInZone(startUtc, visitorTimeZone);
      if (vDateKey !== visitorDateKey) continue;

      const slotId = toSlotId(startUtc);
      if (bookedSlotIds.has(slotId)) continue;

      const endUtc = new Date(startMs + availability.slotLength * 60 * 1000);
      slots.push({
        slotId,
        startUtc,
        endUtc,
        visitorDateKey: vDateKey,
        visitorTimeLabel: formatTimeInZone(startUtc, visitorTimeZone),
        dhakaTimeLabel: formatTimeInZone(startUtc, OWNER_TIME_ZONE),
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
      `30-minute discovery call booked by ${visitorName}.${note ? ` Note: ${note}` : ''}`,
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
