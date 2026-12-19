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
      className="section-pad scroll-mt-24 border-b border-white/[0.12] bg-[#0D0D0D] text-[#FFFFFF] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <Reveal className="lg:col-span-5">
            <div className="aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[4px] border border-white/[0.16] bg-[#191715]">
              <PortraitImage
                className="h-full w-full"
                imgClassName="h-full w-full transition-transform duration-700 ease-[var(--ease-calm)] hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          {/* First-person editorial statement */}
          <Reveal delayMs={120} className="lg:col-span-7 flex flex-col items-start">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
              About Abrar
            </p>
            <h2
              id="talk-to-me-heading"
              className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#FFFFFF] leading-[1.06]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}
            >
              {TALK_TO_ME_DATA.heading}
            </h2>

            <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.7] text-white/75 sm:text-[18px]">
              {TALK_TO_ME_DATA.intro}
            </p>

            <blockquote className="mt-8 w-full border-t border-b border-white/[0.14] py-6 font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.4] tracking-[-0.015em] text-[#FFFFFF] sm:text-[24px]">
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
