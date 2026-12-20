import { TALK_TO_ME_DATA } from '../../data/landingData';
import { Button } from '../ui/Button';
import { PortraitImage } from '../ui/PortraitImage';
import { Reveal } from '../ui/Reveal';

interface TalkToMeSectionProps {
  onOpenBook: () => void;
}

export function TalkToMeSection({ onOpenBook }: TalkToMeSectionProps) {
  return (
    <section
      id="talk-to-me"
      aria-labelledby="talk-to-me-heading"
      className="section-pad scroll-mt-24 border-b border-[#111111]/10 dark:border-white/10 bg-[#ECECEA] dark:bg-[#141417] px-4 sm:px-6 lg:px-10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <Reveal className="lg:col-span-5">
            <div className="aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[14px] border border-[#111111]/10 dark:border-white/12 bg-[#ECECEA] dark:bg-[#141417] shadow-[0_14px_38px_rgba(17,17,17,0.06)] dark:shadow-[0_20px_44px_rgba(0,0,0,0.45)]">
              <PortraitImage
                className="h-full w-full"
                imgClassName="h-full w-full transition-transform duration-700 ease-[var(--ease-calm)] hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* First-person Airfolio Who Am I editorial statement */}
          <Reveal delayMs={120} className="lg:col-span-7 flex flex-col items-start">
            <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
              (Who I Am)
            </p>
            <h2
              id="talk-to-me-heading"
              className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F3] leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3rem)' }}
            >
              {TALK_TO_ME_DATA.heading}
            </h2>

            <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.7] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[18px]">
              {TALK_TO_ME_DATA.intro}
            </p>

            <blockquote className="mt-8 w-full border-t border-b border-[#111111]/12 dark:border-white/12 py-6 font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.4] tracking-[-0.015em] text-[#111111] dark:text-[#F5F5F3] sm:text-[23px]">
              &ldquo;{TALK_TO_ME_DATA.promptLine}&rdquo;
            </blockquote>

            <div className="mt-8 w-full sm:w-auto">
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
                {TALK_TO_ME_DATA.ctaLabel}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
