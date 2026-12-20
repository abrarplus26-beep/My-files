import { PROBLEM_DATA } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="section-pad scroll-mt-24 border-b border-[#111111]/10 dark:border-white/10 bg-[#ECECEA] dark:bg-[#141417] px-4 sm:px-6 lg:px-10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
                (Why Clarity Matters)
              </p>
              <h2
                id="problem-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F3] leading-[1.08]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.95rem)' }}
              >
                {PROBLEM_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[16px]">
                {PROBLEM_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {PROBLEM_DATA.cards.map((card, index) => (
            <Reveal key={card.id} delayMs={index * 90} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-[12px] border border-[#111111]/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#0C0C0E] p-7 sm:p-8 shadow-[0_1px_3px_rgba(17,17,17,0.03)] transition-all duration-200 ease-[var(--ease-calm)] hover:-translate-y-0.5 hover:border-[#0071E3]/50 dark:hover:border-[#2997FF]/50">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[12px] font-semibold tabular-nums text-[#0071E3] dark:text-[#2997FF]">
                    {card.index}
                  </p>
                  <h3 className="mt-7 font-[family-name:var(--font-display)] text-[21px] font-bold leading-[1.22] tracking-[-0.02em] text-[#111111] dark:text-[#F5F5F3]">
                    {card.headline}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.68] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[15px]">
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
