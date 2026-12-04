import { ArrowLeft, CalendarCheck2, Clock, Globe, MessageSquare } from 'lucide-react';
import { BookingCalendarCard } from '../sections/BookingCalendarCard';
import { Button } from '../ui/Button';

interface BookMeetingPageProps {
  onBackToPortfolio: () => void;
  onGoToContact: () => void;
}

export function BookMeetingPage({
  onBackToPortfolio,
  onGoToContact,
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
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 font-[family-name:var(--font-display)] text-[13px] font-medium text-[#1d1d1f] shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-colors hover:bg-[#f5f5f7] whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </a>

          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onGoToContact();
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-colors whitespace-nowrap"
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prefer to send a written brief?</span>
          </a>
        </div>

        {/* Apple-Style Monochrome Header */}
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-display)] text-[13px] font-semibold tracking-[-0.01em] text-[#6e6e73]">
            Discovery Call Scheduling
          </p>
          <h1
            className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#1d1d1f] leading-[1.06]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
          >
            Book a Meeting.
          </h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#6e6e73] sm:text-[17px]">
            Select an available date and time below. Every slot defaults to Eastern Time (EST, UTC-5) and updates instantly for any US city you pick.
          </p>
        </div>

        {/* Highlights Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[20px] border border-black/[0.08] bg-[#f5f5f7] p-5">
            <div className="flex items-center gap-2.5 text-[#1d1d1f]">
              <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] text-[14px] font-semibold">
                Focused Session
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.55] text-[#6e6e73]">
              Review your website goals, AI automation bottlenecks, and ideal launch timeline.
            </p>
          </div>

          <div className="rounded-[20px] border border-black/[0.08] bg-[#f5f5f7] p-5">
            <div className="flex items-center gap-2.5 text-[#1d1d1f]">
              <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] text-[14px] font-semibold">
                US Cities &amp; EST Default
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.55] text-[#6e6e73]">
              Starts in EST (UTC-5) and adjusts cleanly when you select any major US city.
            </p>
          </div>

          <div className="rounded-[20px] border border-black/[0.08] bg-[#f5f5f7] p-5">
            <div className="flex items-center gap-2.5 text-[#1d1d1f]">
              <CalendarCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="font-[family-name:var(--font-display)] text-[14px] font-semibold">
                Instant Reservation
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-[1.55] text-[#6e6e73]">
              Download an `.ics` invite right away while your meeting link is prepared.
            </p>
          </div>
        </div>

        {/* Live Calendar Connected to Firestore + Admin Panel */}
        <div className="mt-8">
          <BookingCalendarCard />
        </div>

        {/* Secondary Brief Option */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[24px] border border-black/[0.08] bg-[#f5f5f7] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[18px] font-bold tracking-[-0.015em] text-[#1d1d1f]">
              Not ready for a live call yet?
            </h2>
            <p className="mt-1 text-[14px] text-[#6e6e73]">
              Send over your project details using the contact form and I will reply by email.
            </p>
          </div>
          <Button
            variant="outline"
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onGoToContact();
            }}
          >
            Send a Message
          </Button>
        </div>
      </div>
    </main>
  );
}
