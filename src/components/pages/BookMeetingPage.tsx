import { ArrowLeft, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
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
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52525B] dark:text-[#B4B4BD] hover:text-[#121313] dark:hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Questions? Email {SITE_CONFIG.contactEmail}</span>
          </a>
        </div>

        {/* Header */}
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-display)] text-[13px] font-semibold tracking-[-0.01em] text-[#5B00D6] dark:text-[#B6FF2E]">
            Free Discovery Meeting
          </p>
          <h1
            className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#121313] dark:text-[#F4F4F5] leading-[1.06]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
          >
            Book a Meeting.
          </h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#52525B] dark:text-[#B4B4BD] sm:text-[17px]">
            Select an available date and time below. Every slot defaults to Eastern Time (EST, UTC-5) and updates instantly for any US or UK city you pick.
          </p>
        </div>

        {/* Live Calendar Connected to Firestore + Admin Panel */}
        <div className="mt-8">
          <BookingCalendarCard />
        </div>
      </div>
    </main>
  );
}
