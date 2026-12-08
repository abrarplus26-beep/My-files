import { Mail } from 'lucide-react';
import { FINAL_CTA_DATA } from '../../data/landingData';
import { Button } from '../ui/Button';

interface FinalCtaSectionProps {
  onOpenBook: () => void;
}

export function FinalCtaSection({ onOpenBook }: FinalCtaSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="final-cta-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="rounded-[28px] bg-[#6A00F4] px-6 py-10 text-white shadow-[0_24px_64px_rgba(106,0,244,0.32)] sm:px-10 sm:py-14 lg:px-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2
                id="final-cta-heading"
                className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-white leading-[1.12]"
                style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)' }}
              >
                {FINAL_CTA_DATA.heading}
              </h2>
              <p className="mt-3.5 max-w-[54ch] text-[15px] leading-[1.65] text-white/90 sm:text-[17px]">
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
                href="mailto:abrarplus26@gmail.com"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Abrar</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
