import { ABOUT_DATA } from '../../data/portfolioData';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="rounded-[28px] border border-black/[0.07] bg-[#f5f5f7] p-7 sm:p-11 lg:p-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Section Heading & Lead */}
            <div className="lg:col-span-5">
              <h2
                id="about-heading"
                className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#1d1d1f]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                {ABOUT_DATA.heading}
              </h2>

              <p className="mt-4 font-[family-name:var(--font-display)] text-[18px] font-medium leading-[1.45] tracking-[-0.01em] text-[#1d1d1f] sm:text-[21px]">
                {ABOUT_DATA.lead}
              </p>
            </div>

            {/* Right: Bio & Clean Monochrome Capabilities */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="max-w-[65ch] text-[15px] leading-[1.75] text-[#6e6e73] sm:text-[16px]">
                {ABOUT_DATA.bio}
              </p>

              <div
                className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-black/[0.08] pt-6 text-[13px] font-medium text-[#1d1d1f]"
                aria-label="Core capabilities"
              >
                {ABOUT_DATA.skills.map((skill, idx) => (
                  <span key={skill.id} className="inline-flex items-center gap-4">
                    <span>{skill.label}</span>
                    {idx < ABOUT_DATA.skills.length - 1 && (
                      <span aria-hidden="true" className="text-[#6e6e73]/60">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


