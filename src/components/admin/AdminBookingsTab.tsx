import { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Link as LinkIcon,
  Mail,
  Trash2,
  XCircle,
} from 'lucide-react';
import {
  cancelBookingAndFreeSlot,
  confirmBookingWithLink,
  deleteBookingAndFreeSlot,
} from '../../services/adminService';
import type { BookingRecord, BookingStatus } from '../../types/booking';
import {
  formatDateInZone,
  formatTimeInZone,
  formatZoneDisplayLabel,
  getDateKeyInZone,
  OWNER_TIME_ZONE,
  pad2,
} from '../../utils/timezoneSlots';
import { useFocusTrap } from '../../utils/useFocusTrap';
import { VALIDATION_LIMITS } from '../../utils/validation';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';
import { ConfirmDialog, StatusBadge } from './AdminUiPrimitives';

interface AdminBookingsTabProps {
  bookings: BookingRecord[];
  ownerTimeZone?: string;
  onNotify: (text: string, tone?: 'info' | 'success' | 'danger') => void;
}

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function AdminBookingsTab({
  bookings,
  ownerTimeZone = OWNER_TIME_ZONE,
  onNotify,
}: AdminBookingsTabProps) {
  const [timeframeFilter, setTimeframeFilter] = useState<
    'Upcoming' | 'Past' | 'All'
  >('Upcoming');
  const [statusFilter, setStatusFilter] = useState<'All' | BookingStatus>('All');
  const [selectedDayFilter, setSelectedDayFilter] = useState<string | null>(
    null,
  );

  // Month calendar state (in configured owner time zone)
  const initialDateKey = getDateKeyInZone(new Date(), ownerTimeZone);
  const [calYear, setCalYear] = useState(() => Number(initialDateKey.slice(0, 4)));
  const [calMonth, setCalMonth] = useState(
    () => Number(initialDateKey.slice(5, 7)) - 1,
  );

  // Modals
  const [confirmingBooking, setConfirmingBooking] =
    useState<BookingRecord | null>(null);
  const [meetingLinkInput, setMeetingLinkInput] = useState('');
  const [cancellingBooking, setCancellingBooking] =
    useState<BookingRecord | null>(null);
  const [deletingBooking, setDeletingBooking] =
    useState<BookingRecord | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const confirmModalRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(Boolean(confirmingBooking), confirmModalRef, () => {
    if (!isBusy) setConfirmingBooking(null);
  });

  const bookedDaysMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const b of bookings) {
      if (b.status === 'Cancelled' || !b.startUtc) continue;
      const key = getDateKeyInZone(b.startUtc.toDate(), ownerTimeZone);
      map.set(key, (map.get(key) ?? 0) + 1);
    }
    return map;
  }, [bookings, ownerTimeZone]);

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(Date.UTC(calYear, calMonth, 1)).getUTCDay();
    const totalDays = new Date(Date.UTC(calYear, calMonth + 1, 0)).getUTCDate();
    const list: Array<{ dateKey: string; dayNum: number; count: number } | null> =
      [];

    for (let i = 0; i < firstWeekday; i += 1) {
      list.push(null);
    }
    for (let d = 1; d <= totalDays; d += 1) {
      const dateKey = `${calYear}-${pad2(calMonth + 1)}-${pad2(d)}`;
      list.push({
        dateKey,
        dayNum: d,
        count: bookedDaysMap.get(dateKey) ?? 0,
      });
    }
    return list;
  }, [calYear, calMonth, bookedDaysMap]);

  const calMonthLabel = useMemo(() => {
    const dt = new Date(Date.UTC(calYear, calMonth, 15));
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'UTC',
      month: 'long',
      year: 'numeric',
    }).format(dt);
  }, [calYear, calMonth]);

  const filteredBookings = useMemo(() => {
    const nowMs = Date.now();
    return bookings.filter((b) => {
      if (!b.startUtc) return false;
      const startMs = b.startUtc.toDate().getTime();

      if (selectedDayFilter) {
        const key = getDateKeyInZone(b.startUtc.toDate(), ownerTimeZone);
        if (key !== selectedDayFilter) return false;
      } else {
        if (timeframeFilter === 'Upcoming' && startMs < nowMs) return false;
        if (timeframeFilter === 'Past' && startMs >= nowMs) return false;
      }

      if (statusFilter !== 'All' && b.status !== statusFilter) return false;
      return true;
    });
  }, [bookings, selectedDayFilter, timeframeFilter, statusFilter, ownerTimeZone]);

  const handleOpenConfirmModal = (booking: BookingRecord) => {
    setConfirmingBooking(booking);
    setMeetingLinkInput(booking.meetingLink || '');
  };

  const handleConfirmSubmit = async () => {
    if (!confirmingBooking) return;
    setIsBusy(true);
    try {
      await confirmBookingWithLink(confirmingBooking, meetingLinkInput);
      onNotify(
        `Confirmed meeting with ${confirmingBooking.name}.`,
        'success',
      );
      setConfirmingBooking(null);
      setMeetingLinkInput('');
    } catch {
      onNotify('Failed to confirm booking.', 'danger');
    } finally {
      setIsBusy(false);
    }
  };

  const handleCancelConfirmed = async () => {
    if (!cancellingBooking) return;
    setIsBusy(true);
    try {
      await cancelBookingAndFreeSlot(cancellingBooking);
      onNotify(
        `Cancelled booking for ${cancellingBooking.name} and freed the slot.`,
        'info',
      );
      setCancellingBooking(null);
    } catch {
      onNotify('Failed to cancel booking.', 'danger');
    } finally {
      setIsBusy(false);
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!deletingBooking) return;
    setIsBusy(true);
    try {
      await deleteBookingAndFreeSlot(deletingBooking);
      onNotify(
        `Deleted booking for ${deletingBooking.name}.`,
        'info',
      );
      setDeletingBooking(null);
    } catch {
      onNotify('Failed to delete booking.', 'danger');
    } finally {
      setIsBusy(false);
    }
  };

  const copyMeetingLink = async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      onNotify('Meeting link copied to clipboard.', 'success');
    } catch {
      onNotify('Could not copy automatically — please select and copy.', 'info');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-[22px] font-bold text-[var(--text-primary)]">
          Bookings
        </h2>
        <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
          Review scheduled discovery calls in both {formatZoneDisplayLabel(ownerTimeZone)} and visitor destination time. Cancelling or deleting frees the slot automatically.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 items-start">
        {/* Left: Bookings Calendar Marking Booked Days */}
        <GlassCard className="xl:col-span-4 p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-[family-name:var(--font-display)] text-[16px] font-bold text-[var(--text-primary)]">
              {calMonthLabel}
            </h3>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (calMonth === 0) {
                    setCalYear((y) => y - 1);
                    setCalMonth(11);
                  } else {
                    setCalMonth((m) => m - 1);
                  }
                }}
                aria-label="Previous month"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-[var(--border)] bg-[var(--white)] text-[var(--navy)] hover:bg-[var(--light-blue)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (calMonth === 11) {
                    setCalYear((y) => y + 1);
                    setCalMonth(0);
                  } else {
                    setCalMonth((m) => m + 1);
                  }
                }}
                aria-label="Next month"
                className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-[var(--border)] bg-[var(--white)] text-[var(--navy)] hover:bg-[var(--light-blue)] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[var(--text-secondary)]">
            {WEEKDAY_LABELS.map((w, i) => (
              <div key={`${w}-${i}`} className="py-1">
                {w}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-1">
            {calendarCells.map((cell, idx) => {
              if (!cell) return <div key={`empty-${idx}`} />;
              const isSelected = selectedDayFilter === cell.dateKey;
              const hasBookings = cell.count > 0;

              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  onClick={() =>
                    setSelectedDayFilter((prev) =>
                      prev === cell.dateKey ? null : cell.dateKey,
                    )
                  }
                  className={`relative flex h-9 flex-col items-center justify-center rounded-[9px] text-[12px] font-medium tabular-nums cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[var(--navy)] text-[var(--white)]'
                      : hasBookings
                        ? 'bg-[var(--light-blue)] text-[var(--navy)] font-bold hover:bg-black/10'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--pale-blue)]'
                  }`}
                >
                  <span>{cell.dayNum}</span>
                  {hasBookings && (
                    <span
                      className={`h-1 w-3 rounded-full ${
                        isSelected ? 'bg-[var(--white)]' : 'bg-[var(--navy)]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {selectedDayFilter && (
            <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[12px]">
              <span className="font-medium text-[var(--navy)] tabular-nums">
                Filtered: {selectedDayFilter}
              </span>
              <button
                type="button"
                onClick={() => setSelectedDayFilter(null)}
                className="font-semibold text-[var(--navy)] underline cursor-pointer"
              >
                Clear day
              </button>
            </div>
          )}
        </GlassCard>

        {/* Right: Filters + Booking List */}
        <div className="xl:col-span-8 space-y-4">
          <GlassCard className="p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 rounded-[12px] border border-[var(--border)] bg-[var(--pale-blue)] p-1">
              {(['Upcoming', 'Past', 'All'] as const).map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => {
                    setSelectedDayFilter(null);
                    setTimeframeFilter(tf);
                  }}
                  className={`rounded-[9px] px-3 py-1.5 text-[12px] font-semibold cursor-pointer transition-colors ${
                    !selectedDayFilter && timeframeFilter === tf
                      ? 'bg-[var(--navy)] text-[var(--white)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--light-blue)]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-[12px] border border-[var(--border)] bg-[var(--pale-blue)] p-1">
              {(['All', 'Pending', 'Confirmed', 'Cancelled'] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-[9px] px-3 py-1.5 text-[12px] font-semibold cursor-pointer transition-colors ${
                      statusFilter === st
                        ? 'bg-[var(--navy)] text-[var(--white)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--light-blue)]'
                    }`}
                  >
                    {st}
                  </button>
                ),
              )}
            </div>
          </GlassCard>

          {filteredBookings.length === 0 ? (
            <GlassCard className="p-10 text-center text-[14px] text-[var(--text-secondary)]">
              No bookings match the selected filters.
            </GlassCard>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => {
                const startDate = booking.startUtc.toDate();
                const ownerDate = formatDateInZone(startDate, ownerTimeZone);
                const ownerTime = formatTimeInZone(startDate, ownerTimeZone);
                const visitorDate = formatDateInZone(
                  startDate,
                  booking.visitorTimeZone,
                );
                const visitorTime = formatTimeInZone(
                  startDate,
                  booking.visitorTimeZone,
                );

                const mailtoBody = [
                  `Hi ${booking.name},`,
                  '',
                  `Your discovery call with Abrar is confirmed for ${visitorDate} at ${visitorTime} (${booking.visitorTimeZone}).`,
                  booking.meetingLink
                    ? `Meeting link: ${booking.meetingLink}`
                    : '',
                  '',
                  'Looking forward to speaking with you!',
                ]
                  .filter(Boolean)
                  .join('\n');

                return (
                  <GlassCard key={booking.id} className="p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h4 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[var(--text-primary)]">
                            {booking.name}
                          </h4>
                          <StatusBadge status={booking.status} />
                        </div>
                        <p className="text-[13px] text-[var(--text-secondary)]">
                          {booking.email}
                          {booking.phone ? ` · ${booking.phone}` : ''}
                        </p>

                        <div className="mt-2 grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2 text-[12px]">
                          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--pale-blue)] px-3 py-2">
                            <span className="block font-semibold text-[var(--navy)]">
                              Your time ({formatZoneDisplayLabel(ownerTimeZone)})
                            </span>
                            <span className="mt-0.5 block text-[var(--text-primary)] tabular-nums">
                              {ownerDate} · {ownerTime}
                            </span>
                          </div>
                          <div className="rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-3 py-2">
                            <span className="block font-semibold text-[var(--text-secondary)]">
                              Visitor ({formatZoneDisplayLabel(booking.visitorTimeZone)})
                            </span>
                            <span className="mt-0.5 block text-[var(--text-primary)] tabular-nums">
                              {visitorDate} · {visitorTime}
                            </span>
                          </div>
                        </div>

                        {booking.note && (
                          <p className="mt-2 text-[13px] text-[var(--text-secondary)]">
                            <span className="font-semibold text-[var(--text-primary)]">
                              Note:{' '}
                            </span>
                            {booking.note}
                          </p>
                        )}

                        {booking.meetingLink && (
                          <div className="mt-2 flex flex-wrap items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--light-blue)]/65 px-3 py-2 text-[12px]">
                            <LinkIcon
                              className="h-3.5 w-3.5 text-[var(--navy)] shrink-0"
                              aria-hidden="true"
                            />
                            <a
                              href={booking.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="truncate max-w-[260px] font-medium text-[var(--navy)] underline"
                            >
                              {booking.meetingLink}
                            </a>
                            <button
                              type="button"
                              onClick={() =>
                                void copyMeetingLink(booking.meetingLink)
                              }
                              className="ml-auto inline-flex items-center gap-1 font-semibold text-[var(--navy)] hover:underline cursor-pointer"
                            >
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>Copy</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {booking.status !== 'Confirmed' && (
                          <button
                            type="button"
                            onClick={() => handleOpenConfirmModal(booking)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-[6px] bg-[var(--accent-lime)] px-3 text-[12px] font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-lime-hover)] cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Confirm</span>
                          </button>
                        )}

                        {booking.status === 'Confirmed' && (
                          <button
                            type="button"
                            onClick={() => handleOpenConfirmModal(booking)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-3 text-[12px] font-semibold text-[var(--navy)] hover:bg-[var(--light-blue)] cursor-pointer"
                          >
                            <LinkIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit Link</span>
                          </button>
                        )}

                        <a
                          href={`mailto:${encodeURIComponent(booking.email)}?subject=${encodeURIComponent('Discovery Call Confirmation — Abrar')}&body=${encodeURIComponent(mailtoBody)}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-3 text-[12px] font-semibold text-[var(--navy)] hover:bg-[var(--light-blue)]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Email</span>
                        </a>

                        {booking.status !== 'Cancelled' && (
                          <button
                            type="button"
                            onClick={() => setCancellingBooking(booking)}
                            className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-red-500/35 bg-red-500/12 px-3 text-[12px] font-semibold text-[var(--danger-muted)] hover:bg-red-500/20 cursor-pointer"
                          >
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Cancel</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setDeletingBooking(booking)}
                          aria-label={`Delete booking for ${booking.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--white)] text-[var(--danger-muted)] hover:bg-red-500/15 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Confirm Booking & Optional Meeting Link Modal */}
      {confirmingBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => !isBusy && setConfirmingBooking(null)}
        >
          <div
            ref={confirmModalRef}
            className="glass-surface w-full max-w-md bg-[var(--white)]/95 p-6 animate-reveal-up"
            onClick={(e) => e.stopPropagation()}
          >
            <h3
              id="confirm-booking-modal-title"
              className="font-[family-name:var(--font-display)] text-[19px] font-bold text-[var(--text-primary)]"
            >
              Confirm Booking
            </h3>
            <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
              Optionally attach a Google Meet or video call link for{' '}
              <strong className="text-[var(--text-primary)]">
                {confirmingBooking.name}
              </strong>
              .
            </p>

            <div className="mt-4">
              <label
                htmlFor="admin-meeting-link"
                className="block font-[family-name:var(--font-display)] text-[12px] font-semibold text-[var(--text-primary)]"
              >
                Meeting Link (optional)
              </label>
              <input
                id="admin-meeting-link"
                type="url"
                maxLength={VALIDATION_LIMITS.meetingLinkMax}
                value={meetingLinkInput}
                onChange={(e) => setMeetingLinkInput(e.target.value)}
                placeholder="https://meet.google.com/xxx-xxxx-xxx"
                className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[13px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <Button
                variant="outline"
                disabled={isBusy}
                onClick={() => setConfirmingBooking(null)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                disabled={isBusy}
                onClick={() => void handleConfirmSubmit()}
              >
                {isBusy ? 'Saving...' : 'Confirm Booking'}
              </Button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(cancellingBooking)}
        title="Cancel this booking?"
        description={`Cancelling ${cancellingBooking?.name ?? 'this visitor'}'s booking will also release the slot so other visitors can book it again.`}
        confirmLabel="Cancel Booking"
        destructive
        isBusy={isBusy}
        onCancel={() => setCancellingBooking(null)}
        onConfirm={() => void handleCancelConfirmed()}
      />

      <ConfirmDialog
        open={Boolean(deletingBooking)}
        title="Delete booking permanently?"
        description={`This will permanently remove ${deletingBooking?.name ?? 'this visitor'}'s booking record and free the reserved time slot.`}
        confirmLabel="Delete Booking"
        destructive
        isBusy={isBusy}
        onCancel={() => setDeletingBooking(null)}
        onConfirm={() => void handleDeleteConfirmed()}
      />
    </div>
  );
}
