import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  Timestamp,
  writeBatch,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  isFirebaseConfigured,
  OperationType,
} from '../config/firebase';
import {
  DEFAULT_AVAILABILITY,
  type AvailabilitySettings,
  type ServiceCategory,
} from '../types/booking';
import { VALIDATION_LIMITS } from '../utils/validation';

export interface CreateMessageInput {
  name: string;
  email: string;
  phone: string;
  service: ServiceCategory;
  message: string;
}

export async function submitContactMessage(
  input: CreateMessageInput,
): Promise<void> {
  if (!isFirebaseConfigured()) {
    throw new Error(
      'Firebase configuration is missing. Please check firebase-applet-config.json.',
    );
  }

  const payload = {
    name: input.name.trim().slice(0, VALIDATION_LIMITS.nameMax),
    email: input.email.trim().slice(0, VALIDATION_LIMITS.emailMax),
    phone: input.phone.trim().slice(0, VALIDATION_LIMITS.phoneMax),
    service: input.service,
    message: input.message.trim().slice(0, VALIDATION_LIMITS.messageMax),
    status: 'New' as const,
    createdAt: serverTimestamp(),
  };

  try {
    await addDoc(collection(db, 'messages'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'messages');
  }
}

export async function fetchAvailabilitySettings(): Promise<AvailabilitySettings> {
  if (!isFirebaseConfigured()) {
    return DEFAULT_AVAILABILITY;
  }

  try {
    const snap = await getDoc(doc(db, 'settings', 'availability'));
    if (!snap.exists()) {
      return DEFAULT_AVAILABILITY;
    }
    const data = snap.data() as Partial<AvailabilitySettings>;
    return {
      weekdays: Array.isArray(data.weekdays)
        ? data.weekdays
        : DEFAULT_AVAILABILITY.weekdays,
      startTime:
        typeof data.startTime === 'string'
          ? data.startTime
          : DEFAULT_AVAILABILITY.startTime,
      endTime:
        typeof data.endTime === 'string'
          ? data.endTime
          : DEFAULT_AVAILABILITY.endTime,
      slotLength: data.slotLength === 60 ? 60 : 30,
      buffer:
        typeof data.buffer === 'number'
          ? data.buffer
          : DEFAULT_AVAILABILITY.buffer,
      minNotice:
        typeof data.minNotice === 'number'
          ? data.minNotice
          : DEFAULT_AVAILABILITY.minNotice,
      maxDaysAhead:
        typeof data.maxDaysAhead === 'number'
          ? data.maxDaysAhead
          : DEFAULT_AVAILABILITY.maxDaysAhead,
      blockedDates: Array.isArray(data.blockedDates)
        ? data.blockedDates
        : DEFAULT_AVAILABILITY.blockedDates,
      timeZone:
        typeof data.timeZone === 'string'
          ? data.timeZone
          : DEFAULT_AVAILABILITY.timeZone,
    };
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.GET,
      'settings/availability',
    );
  }
}

export async function fetchBookedSlotIds(): Promise<Set<string>> {
  if (!isFirebaseConfigured()) {
    return new Set();
  }

  try {
    const snap = await getDocs(collection(db, 'bookedSlots'));
    const ids = new Set<string>();
    snap.forEach((docSnap) => {
      ids.add(docSnap.id);
    });
    return ids;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'bookedSlots');
  }
}

export interface CreateBookingInput {
  name: string;
  email: string;
  phone: string;
  note: string;
  startUtc: Date;
  slotId: string;
  visitorTimeZone: string;
}

export type CreateBookingResult =
  | { ok: true; bookingId: string }
  | { ok: false; reason: 'slot_taken' };

export async function createAtomicBooking(
  input: CreateBookingInput,
): Promise<CreateBookingResult> {
  if (!isFirebaseConfigured()) {
    throw new Error(
      'Firebase configuration is missing. Please check firebase-applet-config.json.',
    );
  }

  const slotRef = doc(db, 'bookedSlots', input.slotId);
  const bookingRef = doc(collection(db, 'bookings'));
  const startTimestamp = Timestamp.fromDate(input.startUtc);

  const batch = writeBatch(db);
  batch.set(slotRef, {
    startUtc: startTimestamp,
  });
  batch.set(bookingRef, {
    name: input.name.trim().slice(0, VALIDATION_LIMITS.nameMax),
    email: input.email.trim().slice(0, VALIDATION_LIMITS.emailMax),
    phone: input.phone.trim().slice(0, VALIDATION_LIMITS.phoneMax),
    note: input.note.trim().slice(0, VALIDATION_LIMITS.noteMax),
    startUtc: startTimestamp,
    slotId: input.slotId,
    visitorTimeZone: input.visitorTimeZone
      .trim()
      .slice(0, VALIDATION_LIMITS.visitorTimeZoneMax),
    status: 'Pending' as const,
    meetingLink: '',
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return { ok: true, bookingId: bookingRef.id };
  } catch (error) {
    // Check if the slot was claimed concurrently by another visitor
    try {
      const existingSlot = await getDoc(slotRef);
      if (existingSlot.exists()) {
        return { ok: false, reason: 'slot_taken' };
      }
    } catch {
      // Fall through to structured error handler
    }
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `bookings/${bookingRef.id} + bookedSlots/${input.slotId}`,
    );
  }
}
