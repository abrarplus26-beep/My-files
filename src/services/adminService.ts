import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
} from '../config/firebase';
import {
  DEFAULT_AVAILABILITY,
  type AvailabilitySettings,
  type BookingRecord,
  type MessageRecord,
  type MessageStatus,
} from '../types/booking';
import { isValidTimeZone, OWNER_TIME_ZONE } from '../utils/timezoneSlots';
import { VALIDATION_LIMITS } from '../utils/validation';

export function subscribeAdminMessages(
  onData: (messages: MessageRecord[]) => void,
  onError: (err: unknown) => void,
): Unsubscribe {
  const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: MessageRecord[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          name: String(d.name ?? ''),
          email: String(d.email ?? ''),
          phone: String(d.phone ?? ''),
          service: d.service ?? 'Other',
          message: String(d.message ?? ''),
          status: d.status ?? 'New',
          createdAt: d.createdAt ?? null,
        };
      });
      onData(items);
    },
    (error) => {
      onError(error);
      handleFirestoreError(error, OperationType.LIST, 'messages');
    },
  );
}

export function subscribeAdminBookings(
  onData: (bookings: BookingRecord[]) => void,
  onError: (err: unknown) => void,
): Unsubscribe {
  const q = query(collection(db, 'bookings'), orderBy('startUtc', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items: BookingRecord[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          name: String(d.name ?? ''),
          email: String(d.email ?? ''),
          phone: String(d.phone ?? ''),
          note: String(d.note ?? ''),
          startUtc: d.startUtc,
          slotId: String(d.slotId ?? ''),
          visitorTimeZone: String(d.visitorTimeZone ?? 'UTC'),
          status: d.status ?? 'Pending',
          meetingLink: String(d.meetingLink ?? ''),
          createdAt: d.createdAt ?? null,
        };
      });
      onData(items);
    },
    (error) => {
      onError(error);
      handleFirestoreError(error, OperationType.LIST, 'bookings');
    },
  );
}

export function subscribeAdminAvailability(
  onData: (settings: AvailabilitySettings) => void,
  onError: (err: unknown) => void,
): Unsubscribe {
  return onSnapshot(
    doc(db, 'settings', 'availability'),
    (docSnap) => {
      if (!docSnap.exists()) {
        onData(DEFAULT_AVAILABILITY);
        return;
      }
      const d = docSnap.data() as Partial<AvailabilitySettings>;
      onData({
        weekdays: Array.isArray(d.weekdays)
          ? d.weekdays
          : DEFAULT_AVAILABILITY.weekdays,
        startTime:
          typeof d.startTime === 'string'
            ? d.startTime
            : DEFAULT_AVAILABILITY.startTime,
        endTime:
          typeof d.endTime === 'string'
            ? d.endTime
            : DEFAULT_AVAILABILITY.endTime,
        slotLength: d.slotLength === 60 ? 60 : 30,
        buffer:
          typeof d.buffer === 'number'
            ? d.buffer
            : DEFAULT_AVAILABILITY.buffer,
        minNotice:
          typeof d.minNotice === 'number'
            ? d.minNotice
            : DEFAULT_AVAILABILITY.minNotice,
        maxDaysAhead:
          typeof d.maxDaysAhead === 'number'
            ? d.maxDaysAhead
            : DEFAULT_AVAILABILITY.maxDaysAhead,
        blockedDates: Array.isArray(d.blockedDates)
          ? d.blockedDates
          : DEFAULT_AVAILABILITY.blockedDates,
        timeZone:
          typeof d.timeZone === 'string'
            ? d.timeZone
            : DEFAULT_AVAILABILITY.timeZone,
      });
    },
    (error) => {
      onError(error);
      handleFirestoreError(
        error,
        OperationType.GET,
        'settings/availability',
      );
    },
  );
}

export async function updateMessageStatus(
  id: string,
  status: MessageStatus,
): Promise<void> {
  try {
    await updateDoc(doc(db, 'messages', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `messages/${id}`);
  }
}

export async function deleteMessageById(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'messages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `messages/${id}`);
  }
}

export async function confirmBookingWithLink(
  booking: BookingRecord,
  meetingLink: string,
): Promise<void> {
  const cleanLink = meetingLink.trim().slice(0, VALIDATION_LIMITS.meetingLinkMax);
  try {
    await updateDoc(doc(db, 'bookings', booking.id), {
      status: 'Confirmed',
      meetingLink: cleanLink,
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `bookings/${booking.id}`);
  }
}

export async function cancelBookingAndFreeSlot(
  booking: BookingRecord,
): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.update(doc(db, 'bookings', booking.id), {
      status: 'Cancelled',
    });
    if (booking.slotId) {
      batch.delete(doc(db, 'bookedSlots', booking.slotId));
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `bookings/${booking.id}`);
  }
}

export async function deleteBookingAndFreeSlot(
  booking: BookingRecord,
): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'bookings', booking.id));
    if (booking.slotId) {
      batch.delete(doc(db, 'bookedSlots', booking.slotId));
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `bookings/${booking.id}`);
  }
}

export async function saveAvailabilitySettings(
  settings: AvailabilitySettings,
): Promise<void> {
  const payload: AvailabilitySettings = {
    weekdays: Array.from(new Set(settings.weekdays))
      .filter((d) => Number.isInteger(d) && d >= 0 && d <= 6)
      .sort((a, b) => a - b),
    startTime: settings.startTime.slice(0, 5),
    endTime: settings.endTime.slice(0, 5),
    slotLength: settings.slotLength === 60 ? 60 : 30,
    buffer: Math.min(60, Math.max(0, Math.round(settings.buffer))),
    minNotice: Math.min(168, Math.max(0, Math.round(settings.minNotice))),
    maxDaysAhead: Math.min(365, Math.max(1, Math.round(settings.maxDaysAhead))),
    blockedDates: Array.from(new Set(settings.blockedDates))
      .filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))
      .sort()
      .slice(0, 365),
    timeZone:
      settings.timeZone &&
      settings.timeZone.length <= 40 &&
      isValidTimeZone(settings.timeZone)
        ? settings.timeZone
        : OWNER_TIME_ZONE,
  };

  try {
    await setDoc(doc(db, 'settings', 'availability'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/availability');
  }
}

export async function clearAllPortfolioData(
  messages: MessageRecord[],
  bookings: BookingRecord[],
): Promise<void> {
  const refs = [
    ...messages.map((m) => doc(db, 'messages', m.id)),
    ...bookings.map((b) => doc(db, 'bookings', b.id)),
    ...bookings
      .filter((b) => Boolean(b.slotId))
      .map((b) => doc(db, 'bookedSlots', b.slotId)),
  ];

  // Firestore batch limit is 500 writes
  const chunkSize = 450;
  try {
    for (let i = 0; i < refs.length; i += chunkSize) {
      const batch = writeBatch(db);
      for (const ref of refs.slice(i, i + chunkSize)) {
        batch.delete(ref);
      }
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, 'messages+bookings+bookedSlots');
  }
}
