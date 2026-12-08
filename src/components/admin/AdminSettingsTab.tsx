import { useState } from 'react';
import type { User } from 'firebase/auth';
import { Download, LogOut, ShieldCheck, Trash2 } from 'lucide-react';
import { clearAllPortfolioData } from '../../services/adminService';
import type {
  AvailabilitySettings,
  BookingRecord,
  MessageRecord,
} from '../../types/booking';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';
import { ConfirmDialog } from './AdminUiPrimitives';

interface AdminSettingsTabProps {
  user: User;
  messages: MessageRecord[];
  bookings: BookingRecord[];
  availability: AvailabilitySettings;
  onSignOut: () => void;
  onNotify: (text: string, tone?: 'info' | 'success' | 'danger') => void;
}

function downloadBlob(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function csvEscape(val: string): string {
  const safe = val.replace(/"/g, '""');
  return `"${safe}"`;
}

export function AdminSettingsTab({
  user,
  messages,
  bookings,
  availability,
  onSignOut,
  onNotify,
}: AdminSettingsTabProps) {
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      availability,
      messages: messages.map((m) => ({
        ...m,
        createdAt: m.createdAt ? m.createdAt.toDate().toISOString() : null,
      })),
      bookings: bookings.map((b) => ({
        ...b,
        startUtc: b.startUtc ? b.startUtc.toDate().toISOString() : null,
        createdAt: b.createdAt ? b.createdAt.toDate().toISOString() : null,
      })),
    };
    downloadBlob(
      JSON.stringify(payload, null, 2),
      `abrar-portfolio-export-${new Date().toISOString().slice(0, 10)}.json`,
      'application/json;charset=utf-8',
    );
    onNotify('Exported portfolio data as JSON.', 'success');
  };

  const handleExportCsv = () => {
    const header = [
      'Type',
      'Name',
      'Email',
      'PhoneOrTimeZone',
      'ServiceOrSlot',
      'Status',
      'Details',
      'TimestampUTC',
    ].join(',');

    const msgRows = messages.map((m) =>
      [
        'Message',
        csvEscape(m.name),
        csvEscape(m.email),
        csvEscape(m.phone),
        csvEscape(m.service),
        csvEscape(m.status),
        csvEscape(m.message),
        csvEscape(m.createdAt ? m.createdAt.toDate().toISOString() : ''),
      ].join(','),
    );

    const bookingRows = bookings.map((b) =>
      [
        'Booking',
        csvEscape(b.name),
        csvEscape(b.email),
        csvEscape(b.phone ? `${b.phone} (${b.visitorTimeZone})` : b.visitorTimeZone),
        csvEscape(b.slotId),
        csvEscape(b.status),
        csvEscape(b.note || b.meetingLink),
        csvEscape(b.startUtc ? b.startUtc.toDate().toISOString() : ''),
      ].join(','),
    );

    downloadBlob(
      [header, ...msgRows, ...bookingRows].join('\n'),
      `abrar-portfolio-export-${new Date().toISOString().slice(0, 10)}.csv`,
      'text/csv;charset=utf-8',
    );
    onNotify('Exported messages & bookings as CSV.', 'success');
  };

  const handleClearAll = async () => {
    setIsClearing(true);
    try {
      await clearAllPortfolioData(messages, bookings);
      onNotify('All messages, bookings, and booked slots cleared.', 'info');
      setConfirmClearOpen(false);
    } catch {
      onNotify('Failed to clear all data.', 'danger');
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-[22px] font-bold text-[var(--text-primary)]">
          Settings
        </h2>
        <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
          Manage your admin session, export records, or reset stored data.
        </p>
      </div>

      {/* Signed-in Admin Account */}
      <GlassCard className="p-6">
        <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[var(--text-primary)]">
          Signed-in Admin Account
        </h3>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName ?? 'Admin avatar'}
                referrerPolicy="no-referrer"
                className="h-12 w-12 rounded-full border border-[var(--border)] object-cover"
              />
            ) : (
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--light-blue)] text-[var(--navy)] font-bold">
                A
              </div>
            )}
            <div>
              <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--text-primary)]">
                {user.displayName || 'Abrar'}
              </p>
              <p className="text-[13px] text-[var(--text-secondary)]">
                {user.email}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-[12px] font-medium text-[var(--navy)]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verified Owner</span>
              </span>
            </div>
          </div>

          <Button variant="outline" onClick={onSignOut}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign out</span>
          </Button>
        </div>
      </GlassCard>

      {/* Data Export */}
      <GlassCard className="p-6">
        <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[var(--text-primary)]">
          Export Data
        </h3>
        <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
          Download a backup of all {messages.length} messages, {bookings.length} bookings, and your availability schedule.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={handleExportJson}>
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export JSON</span>
          </Button>
          <Button variant="outline" onClick={handleExportCsv}>
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export CSV</span>
          </Button>
        </div>
      </GlassCard>

      {/* Clear All Data */}
      <GlassCard className="p-6 border-red-500/35">
        <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-[var(--danger-muted)]">
          Clear Stored Data
        </h3>
        <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
          Permanently delete all messages, bookings, and booked slot locks. Your availability settings are preserved.
        </p>

        <div className="mt-4">
          <button
            type="button"
            disabled={messages.length === 0 && bookings.length === 0}
            onClick={() => setConfirmClearOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[13px] border border-red-500/35 bg-red-500/12 px-5 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-semibold text-[var(--danger-muted)] hover:bg-red-500/20 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Clear All Data</span>
          </button>
        </div>
      </GlassCard>

      <ConfirmDialog
        open={confirmClearOpen}
        title="Clear all messages & bookings?"
        description="This action permanently deletes all contact messages, discovery call bookings, and slot locks from Firestore and cannot be undone."
        confirmLabel="Delete Everything"
        destructive
        requiredPhrase="CLEAR"
        isBusy={isClearing}
        onCancel={() => setConfirmClearOpen(false)}
        onConfirm={() => void handleClearAll()}
      />
    </div>
  );
}
