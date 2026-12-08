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
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[28px] border border-black/[0.09] dark:border-white/10 bg-white dark:bg-[#18191E] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          {/* Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[360px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[32px] opacity-25 dark:opacity-55 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(106, 0, 244, 0.45), transparent 72%)',
                }}
              />
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-black/10 dark:border-white/12 bg-[#EFE8FF] dark:bg-[#251A40]">
                <PortraitImage
                  className="h-full w-full"
                  imgClassName="h-full w-full"
                />
              </div>
            </div>
          </div>

          {/* First-person copy & direct CTA */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <h2
              id="talk-to-me-heading"
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#121313] dark:text-[#F4F4F5]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
            >
              {TALK_TO_ME_DATA.heading}
            </h2>

            <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-[#52525B] dark:text-[#B4B4BD] sm:text-[17px]">
              {TALK_TO_ME_DATA.intro}
            </p>

            <div className="mt-6 w-full rounded-[18px] bg-[#6A00F4] p-5 text-white sm:p-6">
              <p className="font-[family-name:var(--font-display)] text-[17px] font-semibold leading-[1.5] text-white sm:text-[19px]">
                &ldquo;{TALK_TO_ME_DATA.promptLine}&rdquo;
              </p>
            </div>

            <div className="mt-7 w-full sm:w-auto">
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
