import { ABOUT_DATA } from '../../data/portfolioData';
import { GlassCard } from '../ui/GlassCard';
import { PortraitImage } from '../ui/PortraitImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Portrait in glass card with subtle tilt on hover */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="group relative w-full max-w-[380px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[32px] opacity-55 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 45% 50%, rgba(115, 179, 217, 0.5), rgba(234, 244, 250, 0.2) 70%, transparent 100%)',
              }}
            />

            <GlassCard className="p-3 sm:p-4 transition-transform duration-300 ease-[var(--ease-calm)] motion-safe:group-hover:-rotate-1 motion-safe:group-hover:scale-[1.015] group-hover:border-[var(--sky)]">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[var(--light-blue)]">
                <PortraitImage
                  className="h-full w-full transition-transform duration-300 ease-[var(--ease-calm)] motion-safe:group-hover:scale-[1.02]"
                  imgClassName="h-full w-full"
                />
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Right: Heading, editable bio, and 4 capability chips */}
        <div className="lg:col-span-7">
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

          <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.75] text-[var(--text-secondary)] sm:text-[16px]">
            {ABOUT_DATA.bio}
          </p>

          <div
            className="mt-8 flex flex-wrap gap-3"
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
    </section>
  );
}
