import { BookingCalendarCard } from './BookingCalendarCard';
import { ContactFormCard } from './ContactFormCard';

export function ContactBookingSection() {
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
            className="font-[family-name:var(--font-display)] font-bold tracking-[-0.015em] text-[var(--text-primary)]"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            Start a Conversation
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[var(--text-secondary)] sm:text-[16px]">
            Send a project inquiry or book a 30-minute discovery call directly on my calendar.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ContactFormCard />
          </div>
          <div className="lg:col-span-7">
            <BookingCalendarCard />
          </div>
        </div>
      </div>
    </section>
  );
}
