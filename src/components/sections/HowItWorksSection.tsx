import { HOW_IT_WORKS_DATA } from '../../data/landingData';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section-pad scroll-mt-24 border-b border-black/[0.12] dark:border-white/[0.12] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="how-it-works-heading"
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F5F5F5] leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)' }}
            >
              {HOW_IT_WORKS_DATA.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#59595E] dark:text-[#9C9CA3] sm:text-[16px]">
              {HOW_IT_WORKS_DATA.subheading}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 border border-black/[0.14] dark:border-white/[0.14] divide-y divide-black/[0.12] dark:divide-white/[0.12] sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
          {HOW_IT_WORKS_DATA.steps.map((step, idx) => {
            const isFinalStep = idx === HOW_IT_WORKS_DATA.steps.length - 1;
            return (
              <div
                key={step.id}
                className={`flex flex-col justify-between p-7 sm:p-8 ${
                  isFinalStep
                    ? 'bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#0A0A0A]'
                    : 'bg-white dark:bg-[#111113] text-[#0A0A0A] dark:text-[#F5F5F5]'
                }`}
              >
                <div>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-[12px] font-medium tabular-nums ${
                      isFinalStep
                        ? 'text-[#FAFAFA]/65 dark:text-[#0A0A0A]/65'
                        : 'text-[#59595E] dark:text-[#9C9CA3]'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <h3
                    className={`mt-10 font-[family-name:var(--font-display)] text-[26px] font-bold tracking-[-0.025em] ${
                      isFinalStep
                        ? 'text-[#FAFAFA] dark:text-[#0A0A0A]'
                        : 'text-[#0A0A0A] dark:text-[#F5F5F5]'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 text-[14px] leading-[1.65] ${
                      isFinalStep
                        ? 'text-[#FAFAFA]/85 dark:text-[#0A0A0A]/80'
                        : 'text-[#59595E] dark:text-[#9C9CA3]'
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
    </section>
  );
}
