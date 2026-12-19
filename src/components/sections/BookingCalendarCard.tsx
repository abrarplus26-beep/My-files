import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import {
  AlertCircle,
  Calendar,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Search,
  X,
} from 'lucide-react';
import { isFirebaseConfigured } from '../../config/firebase';
import {
  createAtomicBooking,
  fetchAvailabilitySettings,
  fetchBookedSlotIds,
} from '../../services/firestoreService';
import {
  DEFAULT_AVAILABILITY,
  type AvailabilitySettings,
  type AvailableSlot,
} from '../../types/booking';
import {
  COUNTRY_CODES,
  DEFAULT_COUNTRY_ISO,
  getCountryByIso,
} from '../../data/countryCodes';
import {
  BOOKING_CITY_OPTIONS,
  DEFAULT_US_CITY_ID,
  downloadBookingIcs,
  formatDateInZone,
  formatDateKeyPretty,
  getAvailableSlotsForVisitorDate,
  getBookingCityById,
  getDateKeyInZone,
  getZoneBadgeLabel,
  pad2,
} from '../../utils/timezoneSlots';
import { isValidEmailFormat, VALIDATION_LIMITS } from '../../utils/validation';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';

const WEEKDAY_HEADERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'] as const;

interface ConfirmedBookingSummary {
  slot: AvailableSlot;
  visitorName: string;
  note: string;
  cityLabel: string;
  timeZone: string;
}

export function BookingCalendarCard() {
  const [selectedCityId, setSelectedCityId] = useState(DEFAULT_US_CITY_ID);
  const selectedCity = useMemo(
    () => getBookingCityById(selectedCityId),
    [selectedCityId],
  );
  const visitorTimeZone = selectedCity.timeZone;
  const activeZoneBadge = useMemo(
    () => getZoneBadgeLabel(visitorTimeZone),
    [visitorTimeZone],
  );
  const [isCityPickerOpen, setIsCityPickerOpen] = useState(false);
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const cityPickerRef = useRef<HTMLDivElement | null>(null);
  const citySearchInputRef = useRef<HTMLInputElement | null>(null);

  const cityOptionsWithBadges = useMemo(
    () =>
      BOOKING_CITY_OPTIONS.map((city) => ({
        ...city,
        zoneBadge: getZoneBadgeLabel(city.timeZone),
      })),
    [],
  );

  const { filteredUsCities, filteredUkCities } = useMemo(() => {
    const q = citySearchQuery.trim().toLowerCase();
    const matches = (city: (typeof cityOptionsWithBadges)[number]) => {
      if (!q) return true;
      const regionKeywords =
        city.region === 'UK'
          ? 'united kingdom uk britain england scotland wales'
          : 'united states us usa america';
      return (
        city.label.toLowerCase().includes(q) ||
        city.zoneBadge.toLowerCase().includes(q) ||
        city.timeZone.toLowerCase().includes(q) ||
        regionKeywords.includes(q)
      );
    };

    const matched = cityOptionsWithBadges.filter(matches);
    return {
      filteredUsCities: matched.filter((city) => city.region !== 'UK'),
      filteredUkCities: matched.filter((city) => city.region === 'UK'),
    };
  }, [cityOptionsWithBadges, citySearchQuery]);

  useEffect(() => {
    if (!isCityPickerOpen) return;

    const timer = window.setTimeout(() => {
      citySearchInputRef.current?.focus();
    }, 10);

    const handlePointerDown = (event: MouseEvent) => {
      if (
        cityPickerRef.current &&
        !cityPickerRef.current.contains(event.target as Node)
      ) {
        setIsCityPickerOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCityPickerOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCityPickerOpen]);
  const firebaseReady = isFirebaseConfigured();

  const [availability, setAvailability] =
    useState<AvailabilitySettings>(DEFAULT_AVAILABILITY);
  const [bookedSlotIds, setBookedSlotIds] = useState<Set<string>>(new Set());
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const todayVisitorKey = useMemo(
    () => getDateKeyInZone(new Date(), visitorTimeZone),
    [visitorTimeZone],
  );

  const initialYearMonth = useMemo(() => {
    const [y, m] = todayVisitorKey.split('-').map(Number);
    return { year: y, month: m - 1 };
  }, [todayVisitorKey]);

  const [viewYear, setViewYear] = useState(initialYearMonth.year);
  const [viewMonth, setViewMonth] = useState(initialYearMonth.month);
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);

  // Booking form state
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [countryIso, setCountryIso] = useState(DEFAULT_COUNTRY_ISO);
  const [visitorPhone, setVisitorPhone] = useState('');
  const [visitorNote, setVisitorNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [slotTakenNotice, setSlotTakenNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] =
    useState<ConfirmedBookingSummary | null>(null);

  const loadScheduleData = useCallback(async () => {
    if (!firebaseReady) {
      setIsLoadingData(false);
      setLoadError(
        'Firebase configuration is missing. Live slot booking is unavailable.',
      );
      return;
    }

    setIsLoadingData(true);
    setLoadError(null);
    try {
      const [avail, slots] = await Promise.all([
        fetchAvailabilitySettings(),
        fetchBookedSlotIds(),
      ]);
      setAvailability(avail);
      setBookedSlotIds(slots);
    } catch {
      setLoadError(
        'Could not load live availability right now. Please try refreshing.',
      );
    } finally {
      setIsLoadingData(false);
    }
  }, [firebaseReady]);

  useEffect(() => {
    void loadScheduleData();
  }, [loadScheduleData]);

  // Build calendar cells for current viewMonth
  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(Date.UTC(viewYear, viewMonth, 1));
    const startWeekday = firstDayOfMonth.getUTCDay();
    const daysInMonth = new Date(Date.UTC(viewYear, viewMonth + 1, 0)).getUTCDate();
    const now = new Date();

    const cells: Array<{
      dateKey: string;
      dayNum: number;
      slots: AvailableSlot[];
      isPast: boolean;
      isToday: boolean;
    } | null> = [];

    for (let i = 0; i < startWeekday; i += 1) {
      cells.push(null);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = `${viewYear}-${pad2(viewMonth + 1)}-${pad2(day)}`;
      const isPast = dateKey < todayVisitorKey;
      const slots = isPast
        ? []
        : getAvailableSlotsForVisitorDate(
            dateKey,
            visitorTimeZone,
            availability,
            bookedSlotIds,
            now,
          );
      cells.push({
        dateKey,
        dayNum: day,
        slots,
        isPast,
        isToday: dateKey === todayVisitorKey,
      });
    }

    return cells;
  }, [
    viewYear,
    viewMonth,
    todayVisitorKey,
    visitorTimeZone,
    availability,
    bookedSlotIds,
  ]);

  // Auto-select the first available date on initial load if nothing is chosen yet
  useEffect(() => {
    if (isLoadingData || selectedDateKey || confirmedBooking) return;
    const firstAvailable = calendarCells.find(
      (cell) => cell !== null && !cell.isPast && cell.slots.length > 0,
    );
    if (firstAvailable) {
      setSelectedDateKey(firstAvailable.dateKey);
    }
  }, [isLoadingData, selectedDateKey, confirmedBooking, calendarCells]);

  const selectedDaySlots = useMemo(() => {
    if (!selectedDateKey) return [];
    return getAvailableSlotsForVisitorDate(
      selectedDateKey,
      visitorTimeZone,
      availability,
      bookedSlotIds,
      new Date(),
    );
  }, [selectedDateKey, visitorTimeZone, availability, bookedSlotIds]);

  const monthLabel = useMemo(() => {
    const dt = new Date(Date.UTC(viewYear, viewMonth, 15));
    return new Intl.DateTimeFormat('en-US', {
      timeZone: 'UTC',
      month: 'long',
      year: 'numeric',
    }).format(dt);
  }, [viewYear, viewMonth]);

  const isPrevMonthDisabled =
    viewYear < initialYearMonth.year ||
    (viewYear === initialYearMonth.year && viewMonth <= initialYearMonth.month);

  const handlePrevMonth = () => {
    if (isPrevMonthDisabled) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
    setSelectedSlot(null);
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
    setSelectedSlot(null);
  };

  const handleConfirmBooking = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedSlot) return;

    setFormError(null);
    setSlotTakenNotice(null);

    if (visitorName.trim().length < VALIDATION_LIMITS.nameMin) {
      setFormError('Please enter your name.');
      return;
    }
    if (!isValidEmailFormat(visitorEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const trimmedPhone = visitorPhone.trim();
    const selectedCountry = getCountryByIso(countryIso);
    const fullPhone = trimmedPhone
      ? `${selectedCountry.dialCode} ${trimmedPhone}`.slice(
          0,
          VALIDATION_LIMITS.phoneMax,
        )
      : '';

    setIsSubmitting(true);
    try {
      const result = await createAtomicBooking({
        name: visitorName,
        email: visitorEmail,
        phone: fullPhone,
        note: visitorNote,
        startUtc: selectedSlot.startUtc,
        slotId: selectedSlot.slotId,
        visitorTimeZone,
      });

      if (!result.ok && result.reason === 'slot_taken') {
        const refreshed = await fetchBookedSlotIds();
        setBookedSlotIds(refreshed);
        setSelectedSlot(null);
        setSlotTakenNotice(
          'That time was just taken, please choose another.',
        );
        return;
      }

      // Booking succeeded — mark locally as taken too and display confirmation
      setBookedSlotIds((prev) => {
        const next = new Set(prev);
        next.add(selectedSlot.slotId);
        return next;
      });
      setConfirmedBooking({
        slot: selectedSlot,
        visitorName: visitorName.trim(),
        note: visitorNote.trim(),
        cityLabel: selectedCity.label,
        timeZone: visitorTimeZone,
      });
      setSelectedSlot(null);
      setVisitorName('');
      setVisitorEmail('');
      setVisitorPhone('');
      setVisitorNote('');
    } catch {
      setFormError(
        'Unable to confirm your booking right now. Please try again in a moment.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForAnotherBooking = () => {
    setConfirmedBooking(null);
    setSelectedSlot(null);
    setFormError(null);
    setSlotTakenNotice(null);
    void loadScheduleData();
  };

  const handleCityChange = (nextCityId: string) => {
    const nextCity = getBookingCityById(nextCityId);
    setSelectedCityId(nextCity.id);
    setIsCityPickerOpen(false);
    setCitySearchQuery('');
    setSelectedSlot(null);
    setSelectedDateKey(null);
    setSlotTakenNotice(null);
    setFormError(null);
    const nextTodayKey = getDateKeyInZone(new Date(), nextCity.timeZone);
    const [y, m] = nextTodayKey.split('-').map(Number);
    setViewYear(y);
    setViewMonth(m - 1);
  };

  return (
    <GlassCard className="p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--light-blue)] text-[var(--navy)]">
            <Calendar className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-[22px] font-bold text-[var(--text-primary)]">
              Book a meeting
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-[14px] text-[var(--text-secondary)]">
              <Clock className="h-3.5 w-3.5 text-[var(--navy)]" aria-hidden="true" />
              <span>{availability.slotLength}-minute discovery call</span>
            </p>
          </div>
        </div>

        <div
          ref={cityPickerRef}
          className="relative flex flex-col items-start sm:items-end gap-1 self-start sm:self-auto"
        >
          <button
            id="booking-city-select"
            type="button"
            aria-haspopup="listbox"
            aria-expanded={isCityPickerOpen}
            aria-label={`Select city timezone, currently ${selectedCity.label} (${activeZoneBadge})`}
            onClick={() => setIsCityPickerOpen((prev) => !prev)}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--pale-blue)] px-3 py-1.5 text-[12px] font-medium text-[var(--navy)] hover:border-black/25 dark:hover:border-white/25 transition-colors cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="max-w-[165px] truncate font-semibold">
              {selectedCity.label}
            </span>
            <span className="shrink-0 text-[11px] font-medium text-[var(--text-secondary)] tabular-nums">
              ({activeZoneBadge})
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)] transition-transform duration-150 ${
                isCityPickerOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {isCityPickerOpen && (
            <div className="absolute left-0 sm:left-auto sm:right-0 top-full z-40 mt-2 w-[min(320px,calc(100vw-3rem))] overflow-hidden rounded-[14px] border border-[var(--border)] bg-[var(--white)] shadow-xl animate-reveal-up">
              <div className="flex items-center gap-2 border-b border-[var(--border)] px-3 py-2.5">
                <Search
                  className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]"
                  aria-hidden="true"
                />
                <input
                  ref={citySearchInputRef}
                  type="text"
                  value={citySearchQuery}
                  onChange={(e) => setCitySearchQuery(e.target.value)}
                  placeholder="Search US or UK city..."
                  aria-label="Search US or UK city"
                  className="min-w-0 flex-1 bg-transparent text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
                />
                {citySearchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setCitySearchQuery('');
                      citySearchInputRef.current?.focus();
                    }}
                    aria-label="Clear city search"
                    className="rounded-full p-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div
                role="listbox"
                aria-label="US and UK cities"
                className="max-h-[260px] overflow-y-auto p-1.5"
              >
                {filteredUsCities.length === 0 && filteredUkCities.length === 0 ? (
                  <p className="px-3 py-6 text-center text-[12px] text-[var(--text-secondary)]">
                    No matching US or UK city found.
                  </p>
                ) : (
                  <>
                    {filteredUsCities.length > 0 && (
                      <div>
                        <p className="px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[var(--text-secondary)]">
                          United States
                        </p>
                        <div className="space-y-0.5">
                          {filteredUsCities.map((city) => {
                            const isSelected = city.id === selectedCity.id;
                            return (
                              <button
                                key={city.id}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => handleCityChange(city.id)}
                                className={`flex w-full items-center justify-between gap-2 rounded-[10px] px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[var(--light-blue)] font-semibold text-[var(--navy)]'
                                    : 'text-[var(--text-primary)] hover:bg-[var(--pale-blue)]'
                                }`}
                              >
                                <span className="truncate">{city.label}</span>
                                <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-[var(--text-secondary)] tabular-nums">
                                  <span>{city.zoneBadge}</span>
                                  {isSelected && (
                                    <Check
                                      className="h-3.5 w-3.5 text-[var(--navy)]"
                                      aria-hidden="true"
                                    />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {filteredUkCities.length > 0 && (
                      <div className={filteredUsCities.length > 0 ? 'mt-2 pt-2 border-t border-[var(--border)]' : ''}>
                        <p className="px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[var(--text-secondary)]">
                          United Kingdom
                        </p>
                        <div className="space-y-0.5">
                          {filteredUkCities.map((city) => {
                            const isSelected = city.id === selectedCity.id;
                            return (
                              <button
                                key={city.id}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => handleCityChange(city.id)}
                                className={`flex w-full items-center justify-between gap-2 rounded-[10px] px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[var(--light-blue)] font-semibold text-[var(--navy)]'
                                    : 'text-[var(--text-primary)] hover:bg-[var(--pale-blue)]'
                                }`}
                              >
                                <span className="truncate">{city.label}</span>
                                <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-[var(--text-secondary)] tabular-nums">
                                  <span>{city.zoneBadge}</span>
                                  {isSelected && (
                                    <Check
                                      className="h-3.5 w-3.5 text-[var(--navy)]"
                                      aria-hidden="true"
                                    />
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          {selectedCity.id !== DEFAULT_US_CITY_ID && (
            <button
              type="button"
              onClick={() => handleCityChange(DEFAULT_US_CITY_ID)}
              className="text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--navy)] underline cursor-pointer"
            >
              Reset to New York, NY (EST, UTC-5)
            </button>
          )}
        </div>
      </div>

      {loadError && (
        <div
          role="alert"
          className="mt-5 flex items-start justify-between gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--pale-blue)] p-3.5 text-[13px] text-[var(--navy)]"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{loadError}</span>
          </div>
          <button
            type="button"
            onClick={() => void loadScheduleData()}
            className="shrink-0 font-semibold underline cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {slotTakenNotice && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-[12px] border border-black/20 bg-[var(--light-blue)] p-3.5 text-[13px] font-medium text-[var(--navy)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{slotTakenNotice}</span>
        </div>
      )}

      {confirmedBooking ? (
        <div
          role="status"
          className="mt-6 rounded-[18px] border border-[var(--border)] bg-[var(--pale-blue)] p-6 sm:p-7 animate-reveal-up"
        >
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--light-blue)] text-[var(--navy)]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[12px] font-semibold text-[var(--navy)]">
                Status: Pending confirmation
              </p>
              <h4 className="mt-1 font-[family-name:var(--font-display)] text-[20px] font-bold text-[var(--text-primary)]">
                Discovery Call Requested
              </h4>
              <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
                We&apos;ve reserved this time for {confirmedBooking.visitorName}. Abrar will confirm and send the meeting link shortly.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 rounded-[14px] border border-[var(--border)] bg-[var(--white)]/90 p-4 sm:grid-cols-2">
            <div>
              <span className="block text-[12px] text-[var(--text-secondary)]">
                Date
              </span>
              <span className="mt-0.5 block font-[family-name:var(--font-display)] text-[15px] font-semibold text-[var(--text-primary)] tabular-nums">
                {formatDateInZone(
                  confirmedBooking.slot.startUtc,
                  confirmedBooking.timeZone,
                )}
              </span>
            </div>
            <div>
              <span className="block text-[12px] text-[var(--text-secondary)]">
                Time ({confirmedBooking.cityLabel} · {getZoneBadgeLabel(confirmedBooking.timeZone)})
              </span>
              <span className="mt-0.5 block font-[family-name:var(--font-display)] text-[15px] font-semibold text-[var(--navy)] tabular-nums">
                {confirmedBooking.slot.visitorTimeLabel} ({availability.slotLength} min)
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={() =>
                downloadBookingIcs({
                  slotId: confirmedBooking.slot.slotId,
                  startUtc: confirmedBooking.slot.startUtc,
                  endUtc: confirmedBooking.slot.endUtc,
                  visitorName: confirmedBooking.visitorName,
                  note: confirmedBooking.note,
                })
              }
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>Add to calendar</span>
            </Button>

            <Button variant="outline" onClick={resetForAnotherBooking}>
              Book another call
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Calendar Grid */}
          <div className="md:col-span-7 rounded-[16px] border border-[var(--border)] bg-[var(--white)]/75 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-[family-name:var(--font-display)] text-[16px] font-bold text-[var(--text-primary)]">
                {monthLabel}
              </h4>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  disabled={isPrevMonthDisabled}
                  aria-label="Previous month"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--white)] text-[var(--navy)] hover:bg-[var(--light-blue)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Next month"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--white)] text-[var(--navy)] hover:bg-[var(--light-blue)] cursor-pointer transition-colors"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* S M T W T F S Header + Day Grid */}
            <div
              role="grid"
              aria-label={`Availability calendar for ${monthLabel}`}
              className="mt-4"
            >
              <div
                role="row"
                className="grid grid-cols-7 gap-1 text-center text-[12px] font-semibold text-[var(--text-secondary)]"
              >
                {WEEKDAY_HEADERS.map((day, idx) => (
                  <div
                    key={`${day}-${idx}`}
                    role="columnheader"
                    className="py-1"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="mt-1 space-y-1.5">
                {Array.from(
                  { length: Math.ceil(calendarCells.length / 7) },
                  (_, rowIdx) => {
                    const weekSlice = calendarCells.slice(
                      rowIdx * 7,
                      rowIdx * 7 + 7,
                    );
                    return (
                      <div
                        key={`week-${rowIdx}`}
                        role="row"
                        className="grid grid-cols-7 gap-1.5"
                      >
                        {weekSlice.map((cell, idx) => {
                          if (!cell) {
                            return (
                              <div
                                key={`empty-${rowIdx}-${idx}`}
                                role="gridcell"
                                aria-hidden="true"
                              />
                            );
                          }

                          const isAvailable =
                            !cell.isPast && cell.slots.length > 0;
                          const isSelected = selectedDateKey === cell.dateKey;

                          return (
                            <button
                              key={cell.dateKey}
                              type="button"
                              role="gridcell"
                              aria-selected={isSelected}
                              aria-label={`${cell.dateKey}${isAvailable ? `, ${cell.slots.length} slots available` : ', unavailable'}`}
                              disabled={!isAvailable || isLoadingData}
                              onClick={() => {
                                setSelectedDateKey(cell.dateKey);
                                setSelectedSlot(null);
                                setSlotTakenNotice(null);
                                setFormError(null);
                              }}
                              className={`relative flex h-10 w-full items-center justify-center rounded-[10px] text-[13px] font-medium tabular-nums transition-colors ${
                                isSelected
                                  ? 'bg-[var(--navy)] text-[var(--on-accent)] shadow-sm cursor-pointer'
                                  : isAvailable
                                    ? 'bg-[var(--light-blue)] text-[var(--navy)] hover:bg-black/10 dark:hover:bg-white/15 cursor-pointer'
                                    : 'text-[var(--text-secondary)]/45 cursor-not-allowed'
                              } ${cell.isToday && !isSelected ? 'ring-1 ring-black/35 dark:ring-white/35' : ''}`}
                            >
                              {cell.dayNum}
                            </button>
                          );
                        })}
                      </div>
                    );
                  },
                )}
              </div>
            </div>
          </div>

          {/* Time-Slot Panel + Inline Details Form */}
          <div className="md:col-span-5 flex flex-col rounded-[16px] border border-[var(--border)] bg-[var(--white)]/75 p-4 sm:p-5">
            {isLoadingData ? (
              <div className="flex flex-1 items-center justify-center py-10 text-[13px] text-[var(--text-secondary)]">
                Loading open times...
              </div>
            ) : !selectedDateKey ? (
              <div className="flex flex-1 items-center justify-center py-10 text-center text-[13px] text-[var(--text-secondary)]">
                Select a highlighted date to view available times.
              </div>
            ) : selectedSlot ? (
              <form
                onSubmit={handleConfirmBooking}
                noValidate
                className="flex flex-1 flex-col justify-between space-y-3 animate-reveal-up"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                    <div>
                      <p className="text-[12px] text-[var(--text-secondary)]">
                        {formatDateKeyPretty(selectedSlot.visitorDateKey)}
                      </p>
                      <p className="font-[family-name:var(--font-display)] text-[16px] font-bold text-[var(--navy)] tabular-nums">
                        {selectedSlot.visitorTimeLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSlot(null);
                        setFormError(null);
                      }}
                      className="text-[12px] font-semibold text-[var(--navy)] hover:underline cursor-pointer"
                    >
                      Change
                    </button>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="mt-2.5 text-[12px] text-[var(--danger-muted)]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="mt-3 space-y-3">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block font-[family-name:var(--font-display)] text-[12px] font-semibold text-[var(--text-primary)]"
                      >
                        Name <span className="text-[var(--navy)]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        maxLength={VALIDATION_LIMITS.nameMax}
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1 w-full rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block font-[family-name:var(--font-display)] text-[12px] font-semibold text-[var(--text-primary)]"
                      >
                        Email <span className="text-[var(--navy)]">*</span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        maxLength={VALIDATION_LIMITS.emailMax}
                        value={visitorEmail}
                        onChange={(e) => setVisitorEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1 w-full rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block font-[family-name:var(--font-display)] text-[12px] font-semibold text-[var(--text-primary)]"
                      >
                        Phone{' '}
                        <span className="font-normal text-[var(--text-secondary)]">
                          (optional)
                        </span>
                      </label>
                      <div className="mt-1 flex items-stretch gap-2">
                        <label htmlFor="booking-country-code" className="sr-only">
                          Country code
                        </label>
                        <select
                          id="booking-country-code"
                          value={countryIso}
                          onChange={(e) => setCountryIso(e.target.value)}
                          className="w-[138px] shrink-0 rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-2.5 py-2 text-[12px] font-medium text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none cursor-pointer"
                        >
                          {COUNTRY_CODES.map((country) => (
                            <option key={country.iso} value={country.iso}>
                              {country.name} ({country.dialCode})
                            </option>
                          ))}
                        </select>
                        <input
                          id="booking-phone"
                          type="tel"
                          maxLength={28}
                          value={visitorPhone}
                          onChange={(e) => setVisitorPhone(e.target.value)}
                          placeholder="(555) 019-2834"
                          className="min-w-0 flex-1 rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-note"
                        className="block font-[family-name:var(--font-display)] text-[12px] font-semibold text-[var(--text-primary)]"
                      >
                        Note{' '}
                        <span className="font-normal text-[var(--text-secondary)]">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        id="booking-note"
                        rows={2}
                        maxLength={VALIDATION_LIMITS.noteMax}
                        value={visitorNote}
                        onChange={(e) => setVisitorNote(e.target.value)}
                        placeholder="Project goals or meeting topic..."
                        className="mt-1 w-full resize-none rounded-[10px] border border-[var(--border)] bg-[var(--white)] px-3 py-2 text-[13px] text-[var(--text-primary)] focus:border-[#1d1d1f] focus:ring-2 focus:ring-black/10 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting || !firebaseReady}
                  className="mt-3 w-full"
                >
                  {isSubmitting ? 'Confirming...' : 'Confirm'}
                </Button>
              </form>
            ) : (
              <div className="flex flex-1 flex-col">
                <h4 className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--text-primary)]">
                  {formatDateKeyPretty(selectedDateKey)}
                </h4>
                <p className="mt-0.5 text-[12px] text-[var(--text-secondary)]">
                  Select a {availability.slotLength}-min time slot
                </p>

                {selectedDaySlots.length === 0 ? (
                  <div className="mt-6 flex-1 flex items-center justify-center text-center text-[13px] text-[var(--text-secondary)]">
                    No open slots left on this date. Please pick another day.
                  </div>
                ) : (
                  <div className="mt-4 grid max-h-[260px] grid-cols-2 gap-2 overflow-y-auto pr-1 md:grid-cols-1">
                    {selectedDaySlots.map((slot) => (
                      <button
                        key={slot.slotId}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot);
                          setSlotTakenNotice(null);
                        }}
                        className="flex min-h-[42px] items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--white)] px-3 py-2 font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--navy)] tabular-nums transition-all duration-150 hover:border-black/35 hover:bg-[var(--light-blue)] cursor-pointer"
                      >
                        {slot.visitorTimeLabel}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </GlassCard>
  );
}
