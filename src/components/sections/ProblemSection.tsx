import { PROBLEM_DATA } from '../../data/landingData';

export function ProblemSection() {
  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="section-pad scroll-mt-24 border-b border-black/[0.12] dark:border-white/[0.12] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="problem-heading"
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F5F5F5] leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)' }}
            >
              {PROBLEM_DATA.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#59595E] dark:text-[#9C9CA3] sm:text-[16px]">
              {PROBLEM_DATA.subheading}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 border border-black/[0.14] dark:border-white/[0.14] bg-white dark:bg-[#111113] divide-y divide-black/[0.12] dark:divide-white/[0.12] md:grid-cols-3 md:divide-y-0 md:divide-x">
          {PROBLEM_DATA.cards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col justify-between p-7 sm:p-9 transition-colors duration-150 hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
            >
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tabular-nums text-[#59595E] dark:text-[#9C9CA3]">
                  {card.index}
                </p>
                <h3 className="mt-8 font-[family-name:var(--font-display)] text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F5F5F5]">
                  {card.headline}
                </h3>
                <p className="mt-3.5 text-[14px] leading-[1.65] text-[#59595E] dark:text-[#9C9CA3] sm:text-[15px]">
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
