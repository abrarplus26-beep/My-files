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
      className="section-pad scroll-mt-24 border-b border-black/10 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#000000] px-4 sm:px-6 lg:px-8 transition-colors duration-200"
    >
      <div className="w-full">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                id="contact-section-heading"
                className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.06]"
                style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.5rem)' }}
              >
                {CONTACT_SECTION_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[19px]">
                {CONTACT_SECTION_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Direct Channels + Book Meeting Card alongside Inline Web3Forms Contact Form */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
          <Reveal delayMs={80} className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-[22px] border border-black/10 dark:border-white/15 bg-[#F5F5F7] dark:bg-[#161617] px-7 divide-y divide-black/10 dark:divide-white/12">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="group flex items-center justify-between gap-4 py-6 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Mail className="h-5 w-5 shrink-0 text-[#1D1D1F] dark:text-[#F5F5F7]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-mono)] text-[12px] text-[#6E6E73] dark:text-[#A1A1A6]">
                      Email
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[18px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] transition-opacity group-hover:opacity-75">
                      {SITE_CONFIG.contactEmail}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#6E6E73] dark:text-[#A1A1A6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#000000] dark:group-hover:text-[#FFFFFF]" aria-hidden="true" />
              </a>

              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-6 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Instagram className="h-5 w-5 shrink-0 text-[#1D1D1F] dark:text-[#F5F5F7]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-mono)] text-[12px] text-[#6E6E73] dark:text-[#A1A1A6]">
                      Instagram
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[18px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] transition-opacity group-hover:opacity-75">
                      @abrar1.designer
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#6E6E73] dark:text-[#A1A1A6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#000000] dark:group-hover:text-[#FFFFFF]" aria-hidden="true" />
              </a>

              <a
                href={xLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-6 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 shrink-0 text-[#1D1D1F] dark:text-[#F5F5F7]"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-mono)] text-[12px] text-[#6E6E73] dark:text-[#A1A1A6]">
                      X
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[18px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7] transition-opacity group-hover:opacity-75">
                      @abrarshl6
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#6E6E73] dark:text-[#A1A1A6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#000000] dark:group-hover:text-[#FFFFFF]" aria-hidden="true" />
              </a>
            </div>

            {/* Prefer to talk live? -> Book Meeting Card */}
            <div className="flex flex-1 flex-col justify-between rounded-[22px] border border-black/10 dark:border-white/15 bg-[#000000] dark:bg-[#FFFFFF] p-7 sm:p-8 text-[#FFFFFF] dark:text-[#000000]">
              <div>
                <Calendar className="h-6 w-6 text-white dark:text-black" aria-hidden="true" />
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-[24px] font-bold tracking-[-0.02em] text-white dark:text-black">
                  {CONTACT_SECTION_DATA.bookPromptTitle}
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.6] text-white/80 dark:text-black/75">
                  {CONTACT_SECTION_DATA.bookPromptText}
                </p>
              </div>

              <div className="mt-6">
                <Button
                  variant="primary"
                  withArrow
                  href="/book"
                  className="w-full !bg-[#FFFFFF] !text-[#000000] !border-[#FFFFFF] dark:!bg-[#000000] dark:!text-[#FFFFFF] dark:!border-[#000000] hover:opacity-85"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBook();
                  }}
                >
                  Book Meeting
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Live Web3Forms Contact Form */}
          <Reveal delayMs={140} className="lg:col-span-7">
            <ContactFormCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
