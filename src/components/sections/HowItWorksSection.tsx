import { HOW_IT_WORKS_DATA } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section-pad scroll-mt-24 border-b border-[#111111]/10 dark:border-white/10 bg-[#ECECEA] dark:bg-[#141417] px-4 sm:px-6 lg:px-10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
                (Process)
              </p>
              <h2
                id="how-it-works-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F3] leading-[1.08]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.95rem)' }}
              >
                {HOW_IT_WORKS_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[16px]">
                {HOW_IT_WORKS_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_DATA.steps.map((step, idx) => {
            const isFinalStep = idx === HOW_IT_WORKS_DATA.steps.length - 1;
            return (
              <Reveal key={step.id} delayMs={idx * 85} className="h-full">
                <div
                  className={`flex h-full flex-col justify-between rounded-[12px] border p-7 transition-all duration-200 ${
                    isFinalStep
                      ? 'border-[#111111] dark:border-[#2997FF] bg-[#111111] dark:bg-[#2997FF] text-[#FFFFFF] dark:text-[#0C0C0E]'
                      : 'border-[#111111]/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#0C0C0E] text-[#111111] dark:text-[#F5F5F3] hover:border-[#0071E3]/45 dark:hover:border-[#2997FF]/45'
                  }`}
                >
                  <div>
                    <span
                      className={`font-[family-name:var(--font-mono)] text-[12px] font-semibold tabular-nums ${
                        isFinalStep
                          ? 'text-white/75 dark:text-[#0C0C0E]/75'
                          : 'text-[#0071E3] dark:text-[#2997FF]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <h3
                      className={`mt-8 font-[family-name:var(--font-display)] text-[24px] font-bold tracking-[-0.02em] ${
                        isFinalStep
                          ? 'text-[#FFFFFF] dark:text-[#0C0C0E]'
                          : 'text-[#111111] dark:text-[#F5F5F3]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-3 text-[14px] leading-[1.65] ${
                        isFinalStep
                          ? 'text-white/85 dark:text-[#0C0C0E]/85'
                          : 'text-[#6B6B6B] dark:text-[#A1A1AA]'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
