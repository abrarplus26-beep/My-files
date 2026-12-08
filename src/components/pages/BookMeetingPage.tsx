import { ArrowLeft, CalendarCheck2, Clock, Globe, Mail } from 'lucide-react';
import { BookingCalendarCard } from '../sections/BookingCalendarCard';

interface BookMeetingPageProps {
  onBackToPortfolio: () => void;
  onGoToContact: () => void;
}

export function BookMeetingPage({
  onBackToPortfolio,
}: BookMeetingPageProps) {
  return (
    <main id="main-content" className="flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-[1160px]">
        {/* Top Back Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToPortfolio();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#191A1F] px-4 py-2 font-[family-name:var(--font-display)] text-[13px] font-medium text-[#121313] dark:text-[#F4F4F5] transition-colors hover:border-black/30 dark:hover:border-white/30 hover:bg-[#F4F4F7] dark:hover:bg-[#22232B] whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <a
            href="mailto:abrarplus26@gmail.com"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52525B] dark:text-[#B4B4BD] hover:text-[#121313] dark:hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Questions? Email Abrar</span>
          </a>
        </div>

        {/* Header */}
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-display)] text-[13px] font-semibold tracking-[-0.01em] text-[#5B00D6] dark:text-[#B6FF2E]">
            Free Discovery Call
          </p>
          <h1
            className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#121313] dark:text-[#F4F4F5] leading-[1.06]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
          >
            Book a Call.
          </h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#52525B] dark:text-[#B4B4BD] sm:text-[17px]">
            Select an available date and time below. Every slot defaults to Eastern Time (EST, UTC-5) and updates instantly for any US or UK city you pick.
          </p>
        </div>

        {/* Highlights Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#18191E] p-5 shadow-xs dark:shadow-none">
            <div className="flex items-center gap-2.5 text-[#121313] dark:text-[#F4F4F5]">
              <Clock className="h-4 w-4 shrink-0 text-[#5B00D6] dark:text-[#B6FF2E]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] text-[14px] font-semibold">
                Focused Session
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.55] text-[#52525B] dark:text-[#B4B4BD]">
              Walk through how clients book with you now and see where calls or DMs may be slipping away.
            </p>
          </div>

          <div className="rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#18191E] p-5 shadow-xs dark:shadow-none">
            <div className="flex items-center gap-2.5 text-[#121313] dark:text-[#F4F4F5]">
              <Globe className="h-4 w-4 shrink-0 text-[#5B00D6] dark:text-[#B6FF2E]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] text-[14px] font-semibold">
                US &amp; UK Cities · EST Default
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.55] text-[#52525B] dark:text-[#B4B4BD]">
              Starts in EST (UTC-5) and adjusts cleanly when you search and pick any major US or UK city.
            </p>
          </div>

          <div className="rounded-[20px] border border-black/10 dark:border-white/10 bg-white dark:bg-[#18191E] p-5 shadow-xs dark:shadow-none">
            <div className="flex items-center gap-2.5 text-[#121313] dark:text-[#F4F4F5]">
              <CalendarCheck2 className="h-4 w-4 shrink-0 text-[#5B00D6] dark:text-[#B6FF2E]" aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] text-[14px] font-semibold">
                Instant Reservation
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.55] text-[#52525B] dark:text-[#B4B4BD]">
              Download an `.ics` invite right away while your meeting link is prepared.
            </p>
          </div>
        </div>

        {/* Live Calendar Connected to Firestore + Admin Panel (untouched) */}
        <div className="mt-8">
          <BookingCalendarCard />
        </div>
      </div>
    </main>
  );
}
