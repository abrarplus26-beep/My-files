import { Calendar, Clock, Globe } from 'lucide-react';
import { Button } from '../ui/Button';
import { ContactFormCard } from './ContactFormCard';

interface ContactBookingSectionProps {
  onOpenBook: () => void;
}

export function ContactBookingSection({ onOpenBook }: ContactBookingSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-section-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-2xl">
          <h2
            id="contact-section-heading"
            className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#1d1d1f]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            Start a Conversation
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#6e6e73] sm:text-[17px]">
            Send a project inquiry directly below or reserve a dedicated discovery call slot on the booking page.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Dedicated Meeting Booking Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[26px] bg-[#1d1d1f] p-7 text-white shadow-[0_14px_38px_rgba(0,0,0,0.12)] sm:p-9">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white border border-white/15">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-6 font-[family-name:var(--font-display)] text-[24px] font-bold tracking-[-0.02em] text-white">
                Book a Discovery Call
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-[#a1a1a6] sm:text-[15px]">
                Pick a convenient time on my live calendar. We will map out your site architecture, AI automation workflows, and lead generation funnel.
              </p>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-6 text-[13px] text-[#f5f5f7]">
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[#a1a1a6] shrink-0" aria-hidden="true" />
                  <span>30-minute or 60-minute focused consultation</span>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="h-4 w-4 text-[#a1a1a6] shrink-0" aria-hidden="true" />
                  <span>Automatic local time zone conversion</span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button
                variant="secondary"
                withArrow
                href="/book"
                className="w-full !bg-white !text-[#1d1d1f] hover:!bg-[#f5f5f7]"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenBook();
                }}
              >
                Open Booking Calendar
              </Button>
            </div>
          </div>

          {/* Right: Written Brief Form */}
          <div className="lg:col-span-7">
            <ContactFormCard />
          </div>
        </div>
      </div>
    </section>
  );
}

