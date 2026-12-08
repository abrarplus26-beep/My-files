import { useMemo, useRef, useState } from 'react';
import { Mail, Search, Trash2, X } from 'lucide-react';
import {
  deleteMessageById,
  updateMessageStatus,
} from '../../services/adminService';
import type { MessageRecord, MessageStatus } from '../../types/booking';
import {
  formatDateInZone,
  formatTimeInZone,
  OWNER_TIME_ZONE,
} from '../../utils/timezoneSlots';
import { useFocusTrap } from '../../utils/useFocusTrap';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';
import { ConfirmDialog, StatusBadge } from './AdminUiPrimitives';

interface AdminMessagesTabProps {
  messages: MessageRecord[];
  ownerTimeZone?: string;
  onNotify: (text: string, tone?: 'info' | 'success' | 'danger') => void;
}

const STATUS_FILTERS: Array<'All' | MessageStatus> = [
  'All',
  'New',
  'Read',
  'Replied',
];

export function AdminMessagesTab({
  messages,
  ownerTimeZone = OWNER_TIME_ZONE,
  onNotify,
}: AdminMessagesTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | MessageStatus>('All');
  const [selectedMessage, setSelectedMessage] = useState<MessageRecord | null>(
    null,
  );
  const [messageToDelete, setMessageToDelete] = useState<MessageRecord | null>(
    null,
  );
  const [isBusy, setIsBusy] = useState(false);
  const modalRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(Boolean(selectedMessage) && !messageToDelete, modalRef, () =>
    setSelectedMessage(null),
  );

  const filteredMessages = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return messages.filter((msg) => {
      if (statusFilter !== 'All' && msg.status !== statusFilter) return false;
      if (!q) return true;
      return (
        msg.name.toLowerCase().includes(q) ||
        msg.email.toLowerCase().includes(q) ||
        msg.service.toLowerCase().includes(q) ||
        msg.message.toLowerCase().includes(q)
      );
    });
  }, [messages, searchTerm, statusFilter]);

  const handleOpenMessage = async (msg: MessageRecord) => {
    setSelectedMessage(msg);
    if (msg.status === 'New') {
      try {
        await updateMessageStatus(msg.id, 'Read');
        setSelectedMessage({ ...msg, status: 'Read' });
      } catch {
        onNotify('Could not mark message as Read.', 'danger');
      }
    }
  };

  const handleChangeStatus = async (msg: MessageRecord, next: MessageStatus) => {
    try {
      await updateMessageStatus(msg.id, next);
      if (selectedMessage?.id === msg.id) {
        setSelectedMessage({ ...msg, status: next });
      }
      onNotify(`Marked message from ${msg.name} as ${next}.`, 'success');
    } catch {
      onNotify('Failed to update message status.', 'danger');
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!messageToDelete) return;
    setIsBusy(true);
    try {
      await deleteMessageById(messageToDelete.id);
      if (selectedMessage?.id === messageToDelete.id) {
        setSelectedMessage(null);
      }
      onNotify(`Deleted message from ${messageToDelete.name}.`, 'info');
      setMessageToDelete(null);
    } catch {
      onNotify('Failed to delete message.', 'danger');
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-[22px] font-bold text-[var(--text-primary)]">
          Messages
        </h2>
        <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
          Click any message to read the full brief and reply via email.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <GlassCard className="p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, email, service, or keyword..."
            aria-label="Search messages"
            className="w-full rounded-[12px] border border-[var(--border)] bg-[var(--white)] py-2 pl-9 pr-3 text-[13px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
          />
        </div>

        <div
          role="group"
          aria-label="Filter messages by status"
          className="flex flex-wrap items-center gap-1.5 rounded-[12px] bg-[var(--pale-blue)] p-1 border border-[var(--border)]"
        >
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-[9px] px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                statusFilter === status
                  ? 'bg-[var(--navy)] text-[var(--white)]'
                  : 'text-[var(--text-primary)] hover:bg-[var(--light-blue)]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Messages Table / List */}
      <GlassCard className="overflow-hidden">
        {filteredMessages.length === 0 ? (
          <div className="p-10 text-center text-[14px] text-[var(--text-secondary)]">
            No messages match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--pale-blue)]/70 text-[12px] font-semibold text-[var(--text-secondary)]">
                  <th className="px-4 py-3">Sender</th>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[13px]">
                {filteredMessages.map((msg) => (
                  <tr
                    key={msg.id}
                    onClick={() => void handleOpenMessage(msg)}
                    className="hover:bg-[var(--pale-blue)]/65 cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3.5 align-top">
                      <p className="font-[family-name:var(--font-display)] font-semibold text-[var(--text-primary)]">
                        {msg.name}
                      </p>
                      <p className="text-[12px] text-[var(--text-secondary)]">
                        {msg.email}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 align-top whitespace-nowrap text-[var(--navy)] font-medium">
                      {msg.service}
                    </td>
                    <td className="px-4 py-3.5 align-top max-w-xs">
                      <p className="line-clamp-2 text-[var(--text-secondary)]">
                        {msg.message}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 align-top whitespace-nowrap text-[12px] text-[var(--text-secondary)] tabular-nums">
                      {msg.createdAt
                        ? formatDateInZone(
                            msg.createdAt.toDate(),
                            ownerTimeZone,
                          )
                        : 'Recent'}
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      <StatusBadge status={msg.status} />
                    </td>
                    <td
                      className="px-4 py-3.5 align-top text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <a
                          href={`mailto:${encodeURIComponent(msg.email)}?subject=${encodeURIComponent(`Re: ${msg.service} inquiry`)}`}
                          aria-label={`Reply by email to ${msg.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-[var(--border)] bg-[var(--white)] text-[var(--navy)] hover:bg-[var(--light-blue)]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setMessageToDelete(msg)}
                          aria-label={`Delete message from ${msg.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] border border-[var(--border)] bg-[var(--white)] text-[var(--danger-muted)] hover:bg-red-500/15 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="message-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            ref={modalRef}
            className="glass-surface w-full max-w-lg bg-[var(--white)]/95 p-6 animate-reveal-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <StatusBadge status={selectedMessage.status} />
                  <span className="text-[12px] font-medium text-[var(--navy)]">
                    {selectedMessage.service}
                  </span>
                </div>
                <h3
                  id="message-modal-title"
                  className="mt-2 font-[family-name:var(--font-display)] text-[20px] font-bold text-[var(--text-primary)]"
                >
                  {selectedMessage.name}
                </h3>
                <p className="text-[13px] text-[var(--text-secondary)]">
                  {selectedMessage.email}
                  {selectedMessage.phone ? ` · ${selectedMessage.phone}` : ''}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                aria-label="Close message details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--white)] text-[var(--navy)] hover:bg-[var(--light-blue)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {selectedMessage.createdAt && (
              <p className="mt-2 text-[12px] text-[var(--text-secondary)] tabular-nums">
                Received:{' '}
                {formatDateInZone(
                  selectedMessage.createdAt.toDate(),
                  ownerTimeZone,
                )}{' '}
                at{' '}
                {formatTimeInZone(
                  selectedMessage.createdAt.toDate(),
                  ownerTimeZone,
                )}{' '}
                ({ownerTimeZone})
              </p>
            )}

            <div className="mt-4 rounded-[14px] border border-[var(--border)] bg-[var(--pale-blue)] p-4 text-[14px] leading-[1.65] text-[var(--text-primary)] whitespace-pre-wrap">
              {selectedMessage.message}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="modal-message-status"
                  className="text-[12px] font-semibold text-[var(--text-secondary)]"
                >
                  Status:
                </label>
                <select
                  id="modal-message-status"
                  value={selectedMessage.status}
                  onChange={(e) =>
                    void handleChangeStatus(
                      selectedMessage,
                      e.target.value as MessageStatus,
                    )
                  }
                  className="rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-2.5 py-1.5 text-[13px] font-medium text-[var(--text-primary)]"
                >
                  <option value="New">New</option>
                  <option value="Read">Read</option>
                  <option value="Replied">Replied</option>
                </select>
              </div>

              <div className="flex items-center gap-2.5">
                <Button
                  variant="outline"
                  onClick={() => setMessageToDelete(selectedMessage)}
                >
                  <Trash2 className="h-4 w-4 text-[var(--danger-muted)]" aria-hidden="true" />
                  <span>Delete</span>
                </Button>
                <Button
                  variant="primary"
                  href={`mailto:${encodeURIComponent(selectedMessage.email)}?subject=${encodeURIComponent(`Re: ${selectedMessage.service} inquiry with Abrar`)}`}
                  onClick={() => {
                    if (selectedMessage.status !== 'Replied') {
                      void handleChangeStatus(selectedMessage, 'Replied');
                    }
                  }}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Reply by email</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(messageToDelete)}
        title="Delete message?"
        description={`This will permanently remove the inquiry from ${messageToDelete?.name ?? 'this visitor'}.`}
        confirmLabel="Delete Message"
        destructive
        isBusy={isBusy}
        onCancel={() => setMessageToDelete(null)}
        onConfirm={() => void handleDeleteConfirmed()}
      />
    </div>
  );
}
