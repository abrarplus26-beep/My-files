import { TALK_TO_ME_DATA } from '../../data/landingData';
import { Button } from '../ui/Button';
import { PortraitImage } from '../ui/PortraitImage';

interface TalkToMeSectionProps {
  onOpenBook: () => void;
}

export function TalkToMeSection({ onOpenBook }: TalkToMeSectionProps) {
  return (
    <section
      id="talk-to-me"
      aria-labelledby="talk-to-me-heading"
      className="section-pad scroll-mt-24 border-b border-black/[0.12] dark:border-white/[0.12] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] w-full max-w-[420px] overflow-hidden border border-black/[0.14] dark:border-white/[0.14] bg-[#F0F0F2] dark:bg-[#141416]">
              <PortraitImage
                className="h-full w-full"
                imgClassName="h-full w-full"
              />
            </div>
          </div>

          {/* First-person editorial statement */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="font-[family-name:var(--font-mono)] text-[12px] tracking-[0.04em] text-[#59595E] dark:text-[#9C9CA3]">
              About Abrar
            </p>
            <h2
              id="talk-to-me-heading"
              className="mt-3 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F5F5F5] leading-[1.06]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.1rem)' }}
            >
              {TALK_TO_ME_DATA.heading}
            </h2>

            <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.7] text-[#59595E] dark:text-[#9C9CA3] sm:text-[18px]">
              {TALK_TO_ME_DATA.intro}
            </p>

            <blockquote className="mt-8 w-full border-t border-b border-black/[0.14] dark:border-white/[0.14] py-6 font-[family-name:var(--font-display)] text-[20px] font-semibold leading-[1.4] tracking-[-0.015em] text-[#0A0A0A] dark:text-[#F5F5F5] sm:text-[23px]">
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
          </div>
        </div>
      </div>
    </section>
  );
}
