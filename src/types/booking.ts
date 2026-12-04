import type { Timestamp } from 'firebase/firestore';

export type MessageStatus = 'New' | 'Read' | 'Replied';
export type ServiceCategory =
  | 'Web Design'
  | 'AI Automation'
  | 'Lead Generation'
  | 'Other';

export interface MessageRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: ServiceCategory;
  message: string;
  status: MessageStatus;
  createdAt: Timestamp | null;
}

export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled';

export interface BookingRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  note: string;
  startUtc: Timestamp;
  slotId: string;
  visitorTimeZone: string;
  status: BookingStatus;
  meetingLink: string;
  createdAt: Timestamp | null;
}

export interface AvailabilitySettings {
  weekdays: number[]; // 0 = Sun ... 6 = Sat
  startTime: string; // HH:mm in configured owner timeZone
  endTime: string; // HH:mm in configured owner timeZone
  slotLength: 30 | 60;
  buffer: number; // minutes
  minNotice: number; // hours
  maxDaysAhead: number; // days
  blockedDates: string[]; // YYYY-MM-DD in configured owner timeZone
  timeZone: string; // IANA time zone (default 'America/New_York')
}

export const DEFAULT_AVAILABILITY: AvailabilitySettings = {
  weekdays: [1, 2, 3, 4, 5], // Mon–Fri
  startTime: '10:00',
  endTime: '18:00',
  slotLength: 30,
  buffer: 15,
  minNotice: 12,
  maxDaysAhead: 60,
  blockedDates: [],
  timeZone: 'America/New_York',
};

export interface AvailableSlot {
  slotId: string;
  startUtc: Date;
  endUtc: Date;
  visitorDateKey: string;
  visitorTimeLabel: string;
  ownerTimeLabel: string;
}
