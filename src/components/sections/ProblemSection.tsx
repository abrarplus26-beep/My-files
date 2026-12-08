import { PROBLEM_DATA } from '../../data/landingData';

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-2xl">
          <h2
            id="problem-heading"
            className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#121313] dark:text-[#F4F4F5]"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
          >
            {PROBLEM_DATA.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#B4B4BD] sm:text-[17px]">
            {PROBLEM_DATA.subheading}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PROBLEM_DATA.cards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between rounded-[22px] border border-black/[0.09] dark:border-white/10 bg-white dark:bg-[#18191E] p-6 sm:p-7 transition-colors duration-200 hover:border-[#6A00F4]/60"
            >
              <div>
                <p className="font-mono text-[12px] font-semibold tabular-nums text-[#52525B] dark:text-[#B4B4BD]">
                  {card.index}
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-[20px] font-bold leading-[1.3] tracking-[-0.015em] text-[#121313] dark:text-[#F4F4F5]">
                  {card.headline}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.65] text-[#52525B] dark:text-[#B4B4BD] sm:text-[15px]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
