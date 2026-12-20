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
      className="section-pad scroll-mt-24 border-b border-[#111111]/10 dark:border-white/10 bg-[#ECECEA] dark:bg-[#141417] px-4 sm:px-6 lg:px-10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
                (Contact)
              </p>
              <h2
                id="contact-section-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F3] leading-[1.08]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.95rem)' }}
              >
                {CONTACT_SECTION_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[16px]">
                {CONTACT_SECTION_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels + Book a Meeting Card */}
          <Reveal delayMs={80} className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="rounded-[12px] border border-[#111111]/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#0C0C0E] px-6 divide-y divide-[#111111]/10 dark:divide-white/10">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="group flex items-center justify-between gap-4 py-5 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#0071E3] dark:text-[#2997FF]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-mono)] text-[11px] text-[#6B6B6B] dark:text-[#A1A1AA]">
                      Email
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#111111] dark:text-[#F5F5F3] group-hover:text-[#0071E3] dark:group-hover:text-[#2997FF] transition-colors">
                      {SITE_CONFIG.contactEmail}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B6B6B] dark:text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0071E3] dark:group-hover:text-[#2997FF]" aria-hidden="true" />
              </a>

              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Instagram className="h-4 w-4 shrink-0 text-[#0071E3] dark:text-[#2997FF]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-mono)] text-[11px] text-[#6B6B6B] dark:text-[#A1A1AA]">
                      Instagram
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#111111] dark:text-[#F5F5F3] group-hover:text-[#0071E3] dark:group-hover:text-[#2997FF] transition-colors">
                      @abrar1.designer
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B6B6B] dark:text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0071E3] dark:group-hover:text-[#2997FF]" aria-hidden="true" />
              </a>

              <a
                href={xLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5 shrink-0 text-[#0071E3] dark:text-[#2997FF]"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <div className="min-w-0">
                    <span className="block font-[family-name:var(--font-mono)] text-[11px] text-[#6B6B6B] dark:text-[#A1A1AA]">
                      X
                    </span>
                    <span className="block truncate font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#111111] dark:text-[#F5F5F3] group-hover:text-[#0071E3] dark:group-hover:text-[#2997FF] transition-colors">
                      @abrarshl6
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6B6B6B] dark:text-[#A1A1AA] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0071E3] dark:group-hover:text-[#2997FF]" aria-hidden="true" />
              </a>
            </div>

            {/* Live Calendar Callout */}
            <div className="flex flex-1 flex-col justify-between rounded-[12px] border border-[#111111]/10 dark:border-white/10 bg-[#111111] dark:bg-[#0C0C0E] p-6 sm:p-7 text-[#FFFFFF]">
              <div>
                <Calendar className="h-5 w-5 text-[#2997FF]" aria-hidden="true" />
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
                  className="w-full !bg-[#FFFFFF] !text-[#111111] !border-[#FFFFFF] hover:!bg-[#0071E3] hover:!text-[#FFFFFF] hover:!border-[#0071E3]"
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
