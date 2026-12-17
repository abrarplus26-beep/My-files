import { Calendar, Instagram, Mail } from 'lucide-react';
import { CONTACT_SECTION_DATA } from '../../data/landingData';
import { CONTACT_LINKS, SITE_CONFIG } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { ContactFormCard } from './ContactFormCard';

interface ContactSectionProps {
  onOpenBook: () => void;
}

export function ContactSection({ onOpenBook }: ContactSectionProps) {
  const instagramLink =
    CONTACT_LINKS.socials.find((item) => item.key === 'instagram')?.href ??
    'https://www.instagram.com/abrar1.designer/';
  const xLink =
    CONTACT_LINKS.socials.find((item) => item.key === 'x')?.href ??
    'https://x.com/abrarshl6';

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
            className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#121313] dark:text-[#F4F4F5]"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
          >
            {CONTACT_SECTION_DATA.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#B4B4BD] sm:text-[17px]">
            {CONTACT_SECTION_DATA.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Direct Channels + Book a Meeting Card */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-[24px] border border-black/[0.09] dark:border-white/10 bg-white dark:bg-[#18191E] p-6 sm:p-7">
              <p className="font-[family-name:var(--font-display)] text-[13px] font-semibold uppercase tracking-wide text-[#5B00D6] dark:text-[#B6FF2E]">
                Direct Channels
              </p>

              <div className="mt-5 space-y-3.5">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="flex items-center gap-3.5 rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F9FAFB] dark:bg-[#121313] p-4 transition-colors hover:border-[#6A00F4] dark:hover:border-[#B6FF2E]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE8FF] dark:bg-[#251A40] text-[#5B00D6] dark:text-[#B6FF2E]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[12px] text-[#52525B] dark:text-[#B4B4BD]">
                      Email
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[15px] font-semibold text-[#121313] dark:text-[#F4F4F5]">
                      {SITE_CONFIG.contactEmail}
                    </span>
                  </div>
                </a>

                <a
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F9FAFB] dark:bg-[#121313] p-4 transition-colors hover:border-[#6A00F4] dark:hover:border-[#B6FF2E]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE8FF] dark:bg-[#251A40] text-[#5B00D6] dark:text-[#B6FF2E]">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[12px] text-[#52525B] dark:text-[#B4B4BD]">
                      Instagram
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[15px] font-semibold text-[#121313] dark:text-[#F4F4F5]">
                      @abrar1.designer
                    </span>
                  </div>
                </a>

                <a
                  href={xLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-[16px] border border-black/10 dark:border-white/10 bg-[#F9FAFB] dark:bg-[#121313] p-4 transition-colors hover:border-[#6A00F4] dark:hover:border-[#B6FF2E]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE8FF] dark:bg-[#251A40] text-[#5B00D6] dark:text-[#B6FF2E]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[12px] text-[#52525B] dark:text-[#B4B4BD]">
                      X
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[15px] font-semibold text-[#121313] dark:text-[#F4F4F5]">
                      @abrarshl6
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Secondary Live Calendar Card */}
            <div className="flex flex-1 flex-col justify-between rounded-[24px] bg-[#6A00F4] p-6 text-white sm:p-7">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[20px] font-bold text-white">
                  {CONTACT_SECTION_DATA.bookPromptTitle}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-white/90">
                  {CONTACT_SECTION_DATA.bookPromptText}
                </p>
              </div>

              <div className="mt-6">
                <Button
                  variant="primary"
                  withArrow
                  href="/book"
                  className="w-full"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBook();
                  }}
                >
                  {CONTACT_SECTION_DATA.bookCtaLabel}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Firestore Contact Form */}
          <div className="lg:col-span-7">
            <ContactFormCard />
          </div>
        </div>
      </div>
    </section>
  );
}
