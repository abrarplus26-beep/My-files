import { PROBLEM_DATA } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="section-pad scroll-mt-24 border-b border-black/[0.12] bg-[#FFFFFF] text-[#0D0D0D] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
                The Bottleneck
              </p>
              <h2
                id="problem-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0D0D0D] leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                {PROBLEM_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#52525B] sm:text-[16px]">
                {PROBLEM_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 rounded-[4px] border border-black/[0.12] bg-[#F5F5F5] divide-y divide-black/[0.12] md:grid-cols-3 md:divide-y-0 md:divide-x overflow-hidden">
          {PROBLEM_DATA.cards.map((card, index) => (
            <Reveal key={card.id} delayMs={index * 90} className="h-full">
              <article className="flex h-full flex-col justify-between p-7 sm:p-9 transition-colors duration-200 hover:bg-[#FFFFFF]">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[12px] font-semibold tabular-nums text-[#FC5102]">
                    ({card.index})
                  </p>
                  <h3 className="mt-8 font-[family-name:var(--font-display)] text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0D0D0D]">
                    {card.headline}
                  </h3>
                  <p className="mt-3.5 text-[14px] leading-[1.65] text-[#52525B] sm:text-[15px]">
                    {card.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
