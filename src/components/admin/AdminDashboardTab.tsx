import { useMemo } from 'react';
import { Calendar, Clock, Inbox, Sparkles } from 'lucide-react';
import type { BookingRecord, MessageRecord } from '../../types/booking';
import {
  formatDateInZone,
  formatTimeInZone,
  formatZoneDisplayLabel,
  getDateKeyInZone,
  getZoneBadgeLabel,
  OWNER_TIME_ZONE,
} from '../../utils/timezoneSlots';
import { GlassCard } from '../ui/GlassCard';
import { StatusBadge } from './AdminUiPrimitives';

interface AdminDashboardTabProps {
  messages: MessageRecord[];
  bookings: BookingRecord[];
  ownerTimeZone?: string;
  onSwitchTab: (tab: 'messages' | 'bookings') => void;
}

export function AdminDashboardTab({
  messages,
  bookings,
  ownerTimeZone = OWNER_TIME_ZONE,
  onSwitchTab,
}: AdminDashboardTabProps) {
  const stats = useMemo(() => {
    const nowMs = Date.now();
    const todayOwnerKey = getDateKeyInZone(new Date(), ownerTimeZone);

    const newMessagesCount = messages.filter((m) => m.status === 'New').length;
    const pendingBookingsCount = bookings.filter(
      (b) => b.status === 'Pending',
    ).length;
    const upcomingBookingsCount = bookings.filter(
      (b) =>
        b.status !== 'Cancelled' &&
        b.startUtc &&
        b.startUtc.toDate().getTime() >= nowMs,
    ).length;
    const todayBookingsCount = bookings.filter(
      (b) =>
        b.status !== 'Cancelled' &&
        b.startUtc &&
        getDateKeyInZone(b.startUtc.toDate(), ownerTimeZone) === todayOwnerKey,
    ).length;

    return {
      newMessagesCount,
      pendingBookingsCount,
      upcomingBookingsCount,
      todayBookingsCount,
    };
  }, [messages, bookings]);

  const recentActivity = useMemo(() => {
    const messageItems = messages.map((m) => ({
      id: `msg-${m.id}`,
      kind: 'message' as const,
      title: `${m.name} sent a ${m.service} inquiry`,
      subtitle: m.message,
      timestampMs: m.createdAt ? m.createdAt.toDate().getTime() : 0,
      status: m.status,
      dateLabel: m.createdAt
        ? `${formatDateInZone(m.createdAt.toDate(), ownerTimeZone)} · ${formatTimeInZone(m.createdAt.toDate(), ownerTimeZone)}`
        : 'Just now',
    }));

    const bookingItems = bookings.map((b) => ({
      id: `bk-${b.id}`,
      kind: 'booking' as const,
      title: `${b.name} booked a discovery call`,
      subtitle: `Slot: ${formatDateInZone(b.startUtc.toDate(), ownerTimeZone)} at ${formatTimeInZone(b.startUtc.toDate(), ownerTimeZone)} (${getZoneBadgeLabel(ownerTimeZone)})`,
      timestampMs: b.createdAt ? b.createdAt.toDate().getTime() : b.startUtc.toDate().getTime(),
      status: b.status,
      dateLabel: b.createdAt
        ? `${formatDateInZone(b.createdAt.toDate(), ownerTimeZone)} · ${formatTimeInZone(b.createdAt.toDate(), ownerTimeZone)}`
        : 'Recent',
    }));

    return [...messageItems, ...bookingItems]
      .sort((a, b) => b.timestampMs - a.timestampMs)
      .slice(0, 8);
  }, [messages, bookings, ownerTimeZone]);

  const kpis = [
    {
      label: 'New Messages',
      value: stats.newMessagesCount,
      icon: Inbox,
      target: 'messages' as const,
    },
    {
      label: 'Pending Bookings',
      value: stats.pendingBookingsCount,
      icon: Clock,
      target: 'bookings' as const,
    },
    {
      label: 'Upcoming Bookings',
      value: stats.upcomingBookingsCount,
      icon: Calendar,
      target: 'bookings' as const,
    },
    {
      label: "Today's Bookings",
      value: stats.todayBookingsCount,
      icon: Sparkles,
      target: 'bookings' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-[22px] font-bold text-[var(--text-primary)]">
          Dashboard
        </h2>
        <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
          Live overview across incoming messages and discovery calls ({formatZoneDisplayLabel(ownerTimeZone)}).
        </p>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={() => onSwitchTab(kpi.target)}
              className="text-left cursor-pointer rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)]"
            >
              <GlassCard interactive className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-[var(--text-secondary)]">
                    {kpi.label}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--light-blue)] text-[var(--navy)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-[family-name:var(--font-display)] text-[30px] font-bold text-[var(--navy)] tabular-nums">
                  {kpi.value}
                </p>
              </GlassCard>
            </button>
          );
        })}
      </div>

      {/* Recent Activity */}
      <GlassCard className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
          <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[var(--text-primary)]">
            Recent Activity
          </h3>
          <span className="text-[12px] text-[var(--text-secondary)]">
            Live Firestore stream
          </span>
        </div>

        {recentActivity.length === 0 ? (
          <p className="py-8 text-center text-[14px] text-[var(--text-secondary)]">
            No messages or bookings yet. New submissions will appear here automatically.
          </p>
        ) : (
          <ul className="divide-y divide-[var(--border)]">
            {recentActivity.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() =>
                    onSwitchTab(item.kind === 'message' ? 'messages' : 'bookings')
                  }
                  className="flex w-full flex-col gap-2 py-3.5 text-left hover:bg-[var(--pale-blue)]/60 rounded-[10px] px-2 -mx-2 transition-colors sm:flex-row sm:items-center sm:justify-between cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-[family-name:var(--font-display)] text-[14px] font-semibold text-[var(--text-primary)] truncate">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[var(--text-secondary)] truncate">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[12px] text-[var(--text-secondary)] tabular-nums">
                      {item.dateLabel}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>
    </div>
  );
}
