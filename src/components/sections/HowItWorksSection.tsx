import { HOW_IT_WORKS_DATA } from '../../data/landingData';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="rounded-[28px] border border-[#6A00F4]/25 dark:border-[#6A00F4]/40 bg-[#F3EEFF] dark:bg-gradient-to-br dark:from-[#231043] dark:via-[#17161E] dark:to-[#141519] p-6 sm:p-10 lg:p-12">
          <div className="max-w-2xl">
            <h2
              id="how-it-works-heading"
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#121313] dark:text-[#F4F4F5]"
              style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
            >
              {HOW_IT_WORKS_DATA.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#B4B4BD] sm:text-[17px]">
              {HOW_IT_WORKS_DATA.subheading}
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_DATA.steps.map((step, idx) => {
              const isFinalStep = idx === HOW_IT_WORKS_DATA.steps.length - 1;
              return (
                <div
                  key={step.id}
                  className={`flex flex-col justify-between rounded-[20px] border p-5 sm:p-6 ${
                    isFinalStep
                      ? 'border-[#B6FF2E]/70 bg-[#B6FF2E] text-[#121313]'
                      : 'border-black/[0.08] dark:border-white/12 bg-white dark:bg-[#121313]/85 text-[#121313] dark:text-[#F4F4F5]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-[12px] font-semibold tabular-nums ${
                        isFinalStep
                          ? 'text-[#121313]/75'
                          : 'text-[#52525B] dark:text-[#B4B4BD]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <h3
                      className={`mt-2 font-[family-name:var(--font-display)] text-[22px] font-bold tracking-[-0.015em] ${
                        isFinalStep
                          ? 'text-[#121313]'
                          : 'text-[#121313] dark:text-[#F4F4F5]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-[14px] leading-[1.6] ${
                        isFinalStep
                          ? 'text-[#121313]/90'
                          : 'text-[#52525B] dark:text-[#B4B4BD]'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
