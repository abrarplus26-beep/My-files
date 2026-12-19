import { Mail } from 'lucide-react';
import { FINAL_CTA_DATA } from '../../data/landingData';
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
      className="bg-[#000000] px-4 py-12 sm:px-6 sm:py-16 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="rounded-[4px] border border-white/[0.14] bg-[#0D0D0D] px-6 py-12 text-[#FFFFFF] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
                  Let&apos;s Start
                </p>
                <h2
                  id="final-cta-heading"
                  className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#FFFFFF] leading-[1.04]"
                  style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)' }}
                >
                  {FINAL_CTA_DATA.heading}
                </h2>
                <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-white/75 sm:text-[17px]">
                  {FINAL_CTA_DATA.subtext}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center shrink-0">
                <Button
                  variant="primary"
                  withArrow
                  href="/book"
                  className="w-full sm:w-auto"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBook();
                  }}
                >
                  {FINAL_CTA_DATA.ctaLabel}
                </Button>

                <a
                  href="mailto:info@abrar1.site"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-white/25 px-5 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-medium text-[#FFFFFF] hover:border-[#FC5102] hover:text-[#FC5102] transition-colors whitespace-nowrap"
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
