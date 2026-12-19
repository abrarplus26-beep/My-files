import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import type { BookingStatus, MessageStatus } from '../../types/booking';
import { useFocusTrap } from '../../utils/useFocusTrap';
import { Button } from '../ui/Button';

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'info' | 'success' | 'danger';
}

export function ToastStack({
  toasts,
  onDismiss,
}: {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      {toasts.map((toast) => {
        const isDanger = toast.tone === 'danger';
        const isSuccess = toast.tone === 'success';
        return (
          <div
            key={toast.id}
            className={`glass-surface flex items-center justify-between gap-3 px-4 py-3 text-[13px] font-medium shadow-lg animate-reveal-up ${
              isDanger
                ? 'border-red-500/35 bg-red-50 dark:bg-[#2A1519]/95 text-[var(--danger-muted)]'
                : 'bg-[var(--white)]/95 text-[var(--navy)]'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {isDanger ? (
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : isSuccess ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--navy)]" aria-hidden="true" />
              ) : (
                <Info className="h-4 w-4 shrink-0 text-[var(--navy)]" aria-hidden="true" />
              )}
              <span>{toast.text}</span>
            </div>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-full p-1 hover:bg-[var(--light-blue)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function StatusBadge({
  status,
}: {
  status: MessageStatus | BookingStatus;
}) {
  // Status colors strictly use monochrome carbon/platinum tints plus muted red only for Cancelled
  const styles: Record<MessageStatus | BookingStatus, string> = {
    New: 'bg-[var(--navy)] text-[var(--on-accent)] border-transparent',
    Pending: 'bg-[var(--light-blue)] text-[var(--navy)] border-[var(--border)]',
    Confirmed: 'bg-[var(--navy)] text-[var(--on-accent)] border-transparent',
    Read: 'bg-[var(--pale-blue)] text-[var(--text-primary)] border-[var(--border)]',
    Replied: 'bg-[var(--light-blue)] text-[var(--navy)] border-[var(--border)]',
    Cancelled: 'bg-red-500/15 text-[var(--danger-muted)] border-red-500/35',
  };

  return (
    <span
      className={`inline-flex items-center rounded-[8px] border px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[12px] font-semibold whitespace-nowrap ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  destructive = false,
  requiredPhrase,
  isBusy = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  destructive?: boolean;
  requiredPhrase?: string;
  isBusy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const [typedPhrase, setTypedPhrase] = useState('');

  useEffect(() => {
    if (!open) {
      setTypedPhrase('');
    }
  }, [open]);

  useFocusTrap(open, dialogRef, () => {
    if (!isBusy) onCancel();
  });

  if (!open) return null;

  const phraseSatisfied =
    !requiredPhrase || typedPhrase.trim() === requiredPhrase;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onClick={() => !isBusy && onCancel()}
    >
      <div
        ref={dialogRef}
        className="glass-surface w-full max-w-md bg-[var(--white)]/95 p-6 animate-reveal-up"
        onClick={(e) => e.stopPropagation()}
      >
        <h3
          id="confirm-dialog-title"
          className="font-[family-name:var(--font-display)] text-[19px] font-bold text-[var(--text-primary)]"
        >
          {title}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
          {description}
        </p>

        {requiredPhrase && (
          <div className="mt-4">
            <label
              htmlFor="confirm-phrase-input"
              className="block text-[12px] font-semibold text-[var(--text-primary)]"
            >
              Type <span className="font-mono text-[var(--danger-muted)]">{requiredPhrase}</span> to confirm:
            </label>
            <input
              id="confirm-phrase-input"
              type="text"
              value={typedPhrase}
              onChange={(e) => setTypedPhrase(e.target.value)}
              placeholder={requiredPhrase}
              className="mt-1.5 w-full rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-3 py-2 text-[14px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
            />
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-3">
          <Button variant="outline" onClick={onCancel} disabled={isBusy}>
            Cancel
          </Button>
          <button
            type="button"
            disabled={!phraseSatisfied || isBusy}
            onClick={onConfirm}
            className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-semibold transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
              destructive
                ? 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
                : 'bg-[var(--accent-lime)] text-[var(--on-accent)] hover:bg-[var(--accent-lime-hover)]'
            }`}
          >
            {isBusy ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
