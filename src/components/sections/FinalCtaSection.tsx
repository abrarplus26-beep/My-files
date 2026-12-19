import { Mail } from 'lucide-react';
import { FINAL_CTA_DATA } from '../../data/landingData';
import { Button } from '../ui/Button';

interface FinalCtaSectionProps {
  onOpenBook: () => void;
}

export function FinalCtaSection({ onOpenBook }: FinalCtaSectionProps) {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="px-4 py-10 sm:px-6 sm:py-14 lg:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="bg-[#0A0A0A] dark:bg-[#F5F5F5] px-6 py-12 text-[#FAFAFA] dark:text-[#0A0A0A] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h2
                id="final-cta-heading"
                className="font-[family-name:var(--font-display)] font-bold tracking-[-0.035em] text-[#FAFAFA] dark:text-[#0A0A0A] leading-[1.02]"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.75rem)' }}
              >
                {FINAL_CTA_DATA.heading}
              </h2>
              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-[#FAFAFA]/75 dark:text-[#0A0A0A]/75 sm:text-[17px]">
                {FINAL_CTA_DATA.subtext}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center shrink-0">
              <Button
                variant="primary"
                withArrow
                href="/book"
                className="w-full sm:w-auto !bg-[#FAFAFA] !text-[#0A0A0A] !border-[#FAFAFA] hover:!bg-[#E5E5E7] dark:!bg-[#0A0A0A] dark:!text-[#FAFAFA] dark:!border-[#0A0A0A] dark:hover:!bg-[#26262A]"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenBook();
                }}
              >
                {FINAL_CTA_DATA.ctaLabel}
              </Button>

              <a
                href="mailto:info@abrar1.site"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] border border-[#FAFAFA]/30 dark:border-[#0A0A0A]/30 px-5 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-medium text-[#FAFAFA] dark:text-[#0A0A0A] hover:bg-[#FAFAFA]/10 dark:hover:bg-[#0A0A0A]/10 transition-colors whitespace-nowrap"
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
