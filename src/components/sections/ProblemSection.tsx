import { PROBLEM_DATA } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="section-pad scroll-mt-24 border-b border-black/10 dark:border-white/12 bg-[#F5F5F7] dark:bg-[#161617] px-4 sm:px-6 lg:px-8 transition-colors duration-200"
    >
      <div className="w-full">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                id="problem-heading"
                className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.06]"
                style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.5rem)' }}
              >
                {PROBLEM_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[19px]">
                {PROBLEM_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {PROBLEM_DATA.cards.map((card, index) => (
            <Reveal key={card.id} delayMs={index * 90} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-[20px] border border-black/10 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#000000] p-7 sm:p-9 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all duration-200 ease-[var(--ease-calm)] hover:-translate-y-0.5 hover:border-black/30 dark:hover:border-white/30">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[13px] font-semibold tabular-nums text-[#6E6E73] dark:text-[#A1A1A6]">
                    {card.index}
                  </p>
                  <h3 className="mt-7 font-[family-name:var(--font-display)] text-[24px] sm:text-[26px] font-bold leading-[1.2] tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {card.headline}
                  </h3>
                  <p className="mt-4 text-[16px] leading-[1.65] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[17px]">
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
