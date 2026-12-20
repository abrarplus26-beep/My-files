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
      className="bg-[#FFFFFF] dark:bg-[#0C0C0E] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="rounded-[16px] border border-[#111111]/10 dark:border-white/12 bg-[#ECECEA] dark:bg-[#141417] px-6 py-12 text-[#111111] dark:text-[#F5F5F3] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
                  (Let&apos;s Talk)
                </p>
                <h2
                  id="final-cta-heading"
                  className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F3] leading-[1.05]"
                  style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.5rem)' }}
                >
                  {FINAL_CTA_DATA.heading}
                </h2>
                <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.65] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[17px]">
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
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#111111]/20 dark:border-white/25 bg-[#FFFFFF]/70 dark:bg-transparent px-5 py-2.5 font-[family-name:var(--font-display)] text-[14px] font-medium text-[#111111] dark:text-[#F5F5F3] hover:border-[#0071E3] hover:text-[#0071E3] dark:hover:border-[#2997FF] dark:hover:text-[#2997FF] transition-colors whitespace-nowrap"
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
