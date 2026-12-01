import { ABOUT_DATA } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <GlassCard className="p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Section Heading & Lead */}
            <div className="lg:col-span-5">
              <h2
                id="about-heading"
                className="font-[family-name:var(--font-display)] font-bold tracking-[-0.015em] text-[var(--text-primary)]"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
              >
                {ABOUT_DATA.heading}
              </h2>

              <p className="mt-4 font-[family-name:var(--font-display)] text-[18px] font-medium leading-[1.5] text-[var(--navy)] sm:text-[20px]">
                {ABOUT_DATA.lead}
              </p>
            </div>

            {/* Right: Bio & 4 Capability Chips */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="max-w-[65ch] text-[15px] leading-[1.75] text-[var(--text-secondary)] sm:text-[16px]">
                {ABOUT_DATA.bio}
              </p>

              <div
                className="mt-7 flex flex-wrap gap-3"
                aria-label="Core capabilities"
              >
                {ABOUT_DATA.skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center rounded-[12px] border border-[var(--border)] bg-[var(--light-blue)] px-4 py-2 font-[family-name:var(--font-display)] text-[14px] font-medium text-[var(--navy)] whitespace-nowrap"
                  >
                    {skill.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

