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
    <main id="main-content" className="flex-1 bg-[#FFFFFF] dark:bg-[#0C0C0E] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 transition-colors duration-200">
      <div className="mx-auto max-w-[1160px]">
        {/* Top Back Navigation */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#111111]/10 dark:border-white/10 pb-5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToPortfolio();
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#111111]/15 dark:border-white/15 bg-transparent px-4 py-2 font-[family-name:var(--font-display)] text-[13px] font-medium text-[#111111] dark:text-[#F5F5F3] transition-colors hover:border-[#0071E3] hover:text-[#0071E3] dark:hover:border-[#2997FF] dark:hover:text-[#2997FF] whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6B6B6B] dark:text-[#A1A1AA] hover:text-[#0071E3] dark:hover:text-[#2997FF] transition-colors whitespace-nowrap"
          >
            <Mail className="h-3.5 w-3.5 text-[#0071E3] dark:text-[#2997FF]" aria-hidden="true" />
            <span>Questions? Email {SITE_CONFIG.contactEmail}</span>
          </a>
        </div>

        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
            (Free Discovery Meeting)
          </p>
          <h1
            className="mt-3 font-[family-name:var(--font-display)] font-bold tracking-[-0.035em] text-[#111111] dark:text-[#F5F5F3] leading-[1.03]"
            style={{ fontSize: 'clamp(2.4rem, 4.8vw, 3.8rem)' }}
          >
            Book a Meeting.
          </h1>
          <p className="mt-4 max-w-[56ch] text-[15px] leading-[1.7] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[17px]">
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
