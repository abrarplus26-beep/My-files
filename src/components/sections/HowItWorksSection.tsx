import { HOW_IT_WORKS_DATA } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="section-pad scroll-mt-24 border-b border-white/[0.12] bg-[#000000] text-[#FFFFFF] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
                Process
              </p>
              <h2
                id="how-it-works-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#FFFFFF] leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                {HOW_IT_WORKS_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-white/65 sm:text-[16px]">
                {HOW_IT_WORKS_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 rounded-[4px] border border-white/[0.14] divide-y divide-white/[0.14] sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0 lg:divide-x overflow-hidden">
          {HOW_IT_WORKS_DATA.steps.map((step, idx) => {
            const isFinalStep = idx === HOW_IT_WORKS_DATA.steps.length - 1;
            return (
              <Reveal key={step.id} delayMs={idx * 85} className="h-full">
                <div
                  className={`flex h-full flex-col justify-between p-7 sm:p-8 transition-colors duration-200 ${
                    isFinalStep
                      ? 'bg-[#FC5102] text-[#FFFFFF]'
                      : 'bg-[#0D0D0D] text-[#FFFFFF] hover:bg-[#141414]'
                  }`}
                >
                  <div>
                    <span
                      className={`font-[family-name:var(--font-mono)] text-[12px] font-semibold tabular-nums ${
                        isFinalStep ? 'text-white/90' : 'text-[#FC5102]'
                      }`}
                    >
                      ({step.stepNumber})
                    </span>
                    <h3 className="mt-10 font-[family-name:var(--font-display)] text-[26px] font-bold tracking-[-0.02em] text-[#FFFFFF]">
                      {step.title}
                    </h3>
                    <p
                      className={`mt-3 text-[14px] leading-[1.65] ${
                        isFinalStep ? 'text-white/95' : 'text-white/70'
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
