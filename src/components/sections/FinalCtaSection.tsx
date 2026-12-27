import { Mail } from 'lucide-react';
import { FINAL_CTA_DATA } from '../../data/landingData';
import { SITE_CONFIG } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

interface FinalCtaSectionProps {
  onOpenBook: () => void;
}

export function FinalCtaSection({ onOpenBook }: FinalCtaSectionProps) {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="bg-[#FFFFFF] dark:bg-[#000000] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 transition-colors duration-200"
    >
      <div className="w-full">
        <Reveal>
          <div className="rounded-[24px] border border-black/10 dark:border-white/15 bg-[#F5F5F7] dark:bg-[#161617] px-6 py-12 text-[#1D1D1F] dark:text-[#F5F5F7] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-4xl">
                <h2
                  id="final-cta-heading"
                  className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.04]"
                  style={{ fontSize: 'clamp(2.35rem, 4.5vw, 4rem)' }}
                >
                  {FINAL_CTA_DATA.heading}
                </h2>
                <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[20px]">
                  {FINAL_CTA_DATA.subtext}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center shrink-0">
                <Button
                  variant="primary"
                  withArrow
                  href={SITE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  {FINAL_CTA_DATA.ctaLabel}
                </Button>

                <a
                  href="mailto:info@abrar1.site"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-black/20 dark:border-white/25 bg-[#FFFFFF] dark:bg-transparent px-6 py-3 font-[family-name:var(--font-display)] text-[15px] sm:text-[16px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#000000] dark:hover:border-[#FFFFFF] hover:bg-[#FFFFFF] dark:hover:bg-[#242426] transition-colors whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Abrar</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
