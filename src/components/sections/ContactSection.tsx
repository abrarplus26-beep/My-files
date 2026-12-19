import { ArrowUpRight, Calendar, Instagram, Mail } from 'lucide-react';
import { CONTACT_SECTION_DATA } from '../../data/landingData';
import { CONTACT_LINKS, SITE_CONFIG } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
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
      className="section-pad scroll-mt-24 border-b border-black/[0.12] bg-[#FFFFFF] text-[#0D0D0D] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
                Contact
              </p>
              <h2
                id="contact-section-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0D0D0D] leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                {CONTACT_SECTION_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#52525B] sm:text-[16px]">
                {CONTACT_SECTION_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels + Book a Meeting Dark Contrast Card */}
          <Reveal delayMs={80} className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="border-t border-black/[0.12] divide-y divide-black/[0.12]">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-[#FC5102]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#FC5102]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-mono)] text-[11px] text-[#52525B]">
                      Email
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#0D0D0D] group-hover:text-[#FC5102] transition-colors">
                      {SITE_CONFIG.contactEmail}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FC5102]" aria-hidden="true" />
              </a>

              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-[#FC5102]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Instagram className="h-4 w-4 shrink-0 text-[#FC5102]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-mono)] text-[11px] text-[#52525B]">
                      Instagram
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#0D0D0D] group-hover:text-[#FC5102] transition-colors">
                      @abrar1.designer
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FC5102]" aria-hidden="true" />
              </a>

              <a
                href={xLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors hover:text-[#FC5102]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5 shrink-0 text-[#FC5102]"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-mono)] text-[11px] text-[#52525B]">
                      X
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#0D0D0D] group-hover:text-[#FC5102] transition-colors">
                      @abrarshl6
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FC5102]" aria-hidden="true" />
              </a>
            </div>

            {/* Live Calendar Callout */}
            <div className="flex flex-1 flex-col justify-between rounded-[4px] bg-[#0D0D0D] p-6 sm:p-7 text-[#FFFFFF]">
              <div>
                <Calendar className="h-5 w-5 text-[#FC5102]" aria-hidden="true" />
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[22px] font-bold tracking-[-0.02em] text-[#FFFFFF]">
                  {CONTACT_SECTION_DATA.bookPromptTitle}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-white/75">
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
          </Reveal>

          {/* Right Column: Live Firestore Contact Form */}
          <Reveal delayMs={150} className="lg:col-span-7">
            <ContactFormCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
