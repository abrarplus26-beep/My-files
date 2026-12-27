import { HOW_IT_WORKS_DATA } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section-pad scroll-mt-24 border-b border-black/10 dark:border-white/12 bg-[#F5F5F7] dark:bg-[#161617] px-4 sm:px-6 lg:px-8 transition-colors duration-200"
    >
      <div className="w-full">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                id="how-it-works-heading"
                className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.06]"
                style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.5rem)' }}
              >
                {HOW_IT_WORKS_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[19px]">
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
                  className={`flex h-full flex-col justify-between rounded-[20px] border p-7 sm:p-8 transition-all duration-200 ${
                    isFinalStep
                      ? 'border-[#000000] dark:border-[#FFFFFF] bg-[#000000] dark:bg-[#FFFFFF] text-[#FFFFFF] dark:text-[#000000]'
                      : 'border-black/10 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#000000] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-black/30 dark:hover:border-white/30'
                  }`}
                >
                  <div>
                    <span
                      className={`font-[family-name:var(--font-mono)] text-[13px] font-semibold tabular-nums ${
                        isFinalStep
                          ? 'text-white/70 dark:text-black/70'
                          : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <h3
                      className={`mt-8 font-[family-name:var(--font-display)] text-[26px] sm:text-[28px] font-bold tracking-[-0.025em] ${
                        isFinalStep
                          ? 'text-[#FFFFFF] dark:text-[#000000]'
                          : 'text-[#1D1D1F] dark:text-[#F5F5F7]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-4 text-[16px] leading-[1.6] sm:text-[17px] ${
                        isFinalStep
                          ? 'text-white/85 dark:text-black/80'
                          : 'text-[#6E6E73] dark:text-[#A1A1A6]'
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
