import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { CalendarOff, Globe, Plus, Save, X } from 'lucide-react';
import { saveAvailabilitySettings } from '../../services/adminService';
import type { AvailabilitySettings } from '../../types/booking';
import {
  DEFAULT_US_CITY_ID,
  getUsCityById,
  getUsCityByTimeZone,
  getZoneBadgeLabel,
  OWNER_TIME_ZONE,
  US_CITY_OPTIONS,
} from '../../utils/timezoneSlots';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';

interface AdminAvailabilityTabProps {
  availability: AvailabilitySettings;
  onNotify: (text: string, tone?: 'info' | 'success' | 'danger') => void;
}

const WEEKDAYS = [
  { value: 0, label: 'Sun' },
  { value: 1, label: 'Mon' },
  { value: 2, label: 'Tue' },
  { value: 3, label: 'Wed' },
  { value: 4, label: 'Thu' },
  { value: 5, label: 'Fri' },
  { value: 6, label: 'Sat' },
];

export function AdminAvailabilityTab({
  availability,
  onNotify,
}: AdminAvailabilityTabProps) {
  const [draft, setDraft] = useState<AvailabilitySettings>(availability);
  const [selectedCityId, setSelectedCityId] = useState<string>(() => {
    const matched = getUsCityByTimeZone(availability.timeZone || OWNER_TIME_ZONE);
    return matched ? matched.id : '';
  });
  const [newBlockedDate, setNewBlockedDate] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const activeZone = draft.timeZone || OWNER_TIME_ZONE;
  const activeZoneBadge = useMemo(
    () => getZoneBadgeLabel(activeZone),
    [activeZone],
  );
  const matchedCity = useMemo(
    () => (selectedCityId ? getUsCityById(selectedCityId) : undefined),
    [selectedCityId],
  );

  useEffect(() => {
    setDraft(availability);
    const matched = getUsCityByTimeZone(availability.timeZone || OWNER_TIME_ZONE);
    setSelectedCityId(matched ? matched.id : '');
  }, [availability]);

  const toggleWeekday = (day: number) => {
    setDraft((prev) => {
      const exists = prev.weekdays.includes(day);
      const next = exists
        ? prev.weekdays.filter((w) => w !== day)
        : [...prev.weekdays, day].sort((a, b) => a - b);
      return { ...prev, weekdays: next };
    });
  };

  const handleAddBlockedDate = () => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(newBlockedDate)) return;
    if (draft.blockedDates.includes(newBlockedDate)) {
      setNewBlockedDate('');
      return;
    }
    setDraft((prev) => ({
      ...prev,
      blockedDates: [...prev.blockedDates, newBlockedDate].sort(),
    }));
    setNewBlockedDate('');
  };

  const handleRemoveBlockedDate = (dateStr: string) => {
    setDraft((prev) => ({
      ...prev,
      blockedDates: prev.blockedDates.filter((d) => d !== dateStr),
    }));
  };

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    if (draft.endTime <= draft.startTime) {
      onNotify('End time must be after start time.', 'danger');
      return;
    }
    setIsSaving(true);
    try {
      await saveAvailabilitySettings(draft);
      onNotify('Availability settings saved.', 'success');
    } catch {
      onNotify('Failed to save availability settings.', 'danger');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-[22px] font-bold text-[var(--text-primary)]">
          Availability
        </h2>
        <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
          Define your weekly schedule in {matchedCity ? `${matchedCity.label} (${activeZoneBadge})` : `${activeZone} (${activeZoneBadge})`}. Visitors see slots starting in EST (UTC-5) and can switch between major US cities.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <GlassCard className="p-6 space-y-6">
          {/* Schedule City (EST Default) */}
          <div className="pb-5 border-b border-[var(--border)]">
            <label
              htmlFor="avail-city"
              className="flex items-center gap-1.5 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
            >
              <Globe className="h-4 w-4 text-[var(--navy)]" aria-hidden="true" />
              <span>Schedule Location ({activeZoneBadge})</span>
            </label>
            <div className="mt-2 flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <select
                id="avail-city"
                value={selectedCityId}
                onChange={(e) => {
                  const city = getUsCityById(e.target.value);
                  setSelectedCityId(city.id);
                  setDraft((prev) => ({ ...prev, timeZone: city.timeZone }));
                }}
                className="w-full sm:max-w-md rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
              >
                {!selectedCityId && (
                  <option value="" disabled>
                    Current saved zone: {activeZone} — choose a US city
                  </option>
                )}
                {US_CITY_OPTIONS.map((city) => (
                  <option key={city.id} value={city.id}>
                    {city.label}
                  </option>
                ))}
              </select>

              {activeZone !== OWNER_TIME_ZONE && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setSelectedCityId(DEFAULT_US_CITY_ID);
                    setDraft((prev) => ({ ...prev, timeZone: OWNER_TIME_ZONE }));
                  }}
                >
                  Use New York, NY (EST, UTC-5)
                </Button>
              )}
            </div>
          </div>

          {/* Working Weekdays */}
          <div>
            <span className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]">
              Working Days ({activeZoneBadge})
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {WEEKDAYS.map((day) => {
                const active = draft.weekdays.includes(day.value);
                return (
                  <button
                    key={day.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleWeekday(day.value)}
                    className={`min-h-[42px] min-w-[54px] rounded-[12px] border px-3.5 py-2 font-[family-name:var(--font-display)] text-[13px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-transparent bg-[var(--navy)] text-[var(--white)]'
                        : 'border-[var(--border)] bg-[var(--white)] text-[var(--text-primary)] hover:bg-[var(--light-blue)]'
                    }`}
                  >
                    {day.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Start & End Time + Slot Length */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="avail-start-time"
                className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
              >
                Start Time ({activeZoneBadge})
              </label>
              <input
                id="avail-start-time"
                type="time"
                value={draft.startTime}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, startTime: e.target.value }))
                }
                className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] tabular-nums focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="avail-end-time"
                className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
              >
                End Time ({activeZoneBadge})
              </label>
              <input
                id="avail-end-time"
                type="time"
                value={draft.endTime}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, endTime: e.target.value }))
                }
                className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] tabular-nums focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="avail-slot-length"
                className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
              >
                Slot Length
              </label>
              <select
                id="avail-slot-length"
                value={draft.slotLength}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    slotLength: Number(e.target.value) === 60 ? 60 : 30,
                  }))
                }
                className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
              >
                <option value={30}>30 minutes</option>
                <option value={60}>60 minutes</option>
              </select>
            </div>
          </div>

          {/* Buffer, Min Notice, Max Days Ahead */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="avail-buffer"
                className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
              >
                Buffer Between Calls (min)
              </label>
              <input
                id="avail-buffer"
                type="number"
                min={0}
                max={60}
                value={draft.buffer}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    buffer: Number(e.target.value) || 0,
                  }))
                }
                className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] tabular-nums focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="avail-min-notice"
                className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
              >
                Minimum Notice (hours)
              </label>
              <input
                id="avail-min-notice"
                type="number"
                min={0}
                max={168}
                value={draft.minNotice}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    minNotice: Number(e.target.value) || 0,
                  }))
                }
                className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] tabular-nums focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="avail-max-ahead"
                className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
              >
                Max Booking Window (days)
              </label>
              <input
                id="avail-max-ahead"
                type="number"
                min={1}
                max={365}
                value={draft.maxDaysAhead}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    maxDaysAhead: Math.max(1, Number(e.target.value) || 1),
                  }))
                }
                className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] tabular-nums focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
              />
            </div>
          </div>

          {/* Blocked Dates */}
          <div className="pt-2 border-t border-[var(--border)]">
            <label
              htmlFor="avail-block-date"
              className="flex items-center gap-1.5 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
            >
              <CalendarOff className="h-4 w-4 text-[var(--navy)]" aria-hidden="true" />
              <span>Blocked Dates ({activeZoneBadge})</span>
            </label>

            <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
              <input
                id="avail-block-date"
                type="date"
                value={newBlockedDate}
                onChange={(e) => setNewBlockedDate(e.target.value)}
                className="rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2 text-[14px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
              />
              <Button
                type="button"
                variant="secondary"
                onClick={handleAddBlockedDate}
                disabled={!newBlockedDate}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Block Date</span>
              </Button>
            </div>

            {draft.blockedDates.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {draft.blockedDates.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--border)] bg-[var(--pale-blue)] px-3 py-1.5 text-[13px] font-medium text-[var(--navy)] tabular-nums"
                  >
                    <span>{d}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveBlockedDate(d)}
                      aria-label={`Unblock ${d}`}
                      className="rounded-full p-0.5 hover:bg-[var(--light-blue)] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
                No specific dates blocked.
              </p>
            )}
          </div>
        </GlassCard>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" disabled={isSaving}>
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{isSaving ? 'Saving...' : 'Save Availability'}</span>
          </Button>
        </div>
      </form>
    </div>
  );
}
