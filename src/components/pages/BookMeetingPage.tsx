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
    <main id="main-content" className="flex-1 bg-[#FFFFFF] dark:bg-[#000000] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 transition-colors duration-200">
      <div className="w-full">
        {/* Top Back Navigation */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 dark:border-white/12 pb-5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToPortfolio();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-white/20 bg-[#F5F5F7] dark:bg-[#161617] px-5 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] transition-colors hover:border-[#000000] dark:hover:border-[#FFFFFF] whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#000000] dark:hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
          >
            <Mail className="h-4 w-4 text-[#1D1D1F] dark:text-[#F5F5F7]" aria-hidden="true" />
            <span>Questions? Email {SITE_CONFIG.contactEmail}</span>
          </a>
        </div>

        {/* Header */}
        <div className="max-w-4xl">
          <h1
            className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.03]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Book a Meeting.
          </h1>
          <p className="mt-4 max-w-[58ch] text-[17px] leading-[1.65] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[19px]">
            Select an available date and time below. Every slot defaults to Eastern Time (EST, UTC-5) and updates instantly for any US or UK city you pick.
          </p>
        </div>

        {/* Live Calendar Connected to Firestore + Admin Panel */}
        <div className="mt-10">
          <BookingCalendarCard />
        </div>
      </div>
    </main>
  );
}
