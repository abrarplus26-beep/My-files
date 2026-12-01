import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { PortraitImage } from '../ui/PortraitImage';

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    let timeoutId: number | undefined;
    const intervalId = window.setInterval(() => {
      setIsVisible(false);
      timeoutId = window.setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % SITE_CONFIG.rotatingRoles.length);
        setIsVisible(true);
      }, 220);
    }, 3200);

    return () => {
      window.clearInterval(intervalId);
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="section-pad relative px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Intro, Fluid Headline, Sub-line & Actions */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Script Tagline (used once in the hero as specified) */}
          <p
            className="animate-reveal-up font-[family-name:var(--font-script)] text-[28px] leading-none text-[var(--navy)] sm:text-[32px]"
            style={{ animationDelay: '40ms' }}
          >
            {SITE_CONFIG.scriptTagline}
          </p>

          {/* Animated Intro + Rotating Role */}
          <p
            className="animate-reveal-up mt-4 font-[family-name:var(--font-display)] text-[18px] font-medium text-[var(--text-primary)] sm:text-[20px]"
            style={{ animationDelay: '100ms' }}
          >
            <span>Hi! I&apos;m </span>
            <span className="font-bold text-[var(--navy)]">
              {SITE_CONFIG.brandName}
            </span>
            <span>, a </span>
            <span
              className="inline-block font-semibold text-[var(--navy)] underline decoration-[var(--sky)] decoration-2 underline-offset-4 transition-all duration-200"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(4px)',
              }}
            >
              {SITE_CONFIG.rotatingRoles[roleIndex]}
            </span>
            <span>.</span>
          </p>

          {/* Main Fluid Headline */}
          <h1
            id="hero-heading"
            className="animate-reveal-up mt-4 font-[family-name:var(--font-display)] font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-[1.08]"
            style={{
              fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)',
              animationDelay: '160ms',
            }}
          >
            Designing{' '}
            <span className="text-[var(--navy)]">Digital Experiences.</span>
          </h1>

          {/* Sub-line + Concise Freelance Copy */}
          <p
            className="animate-reveal-up mt-4 font-[family-name:var(--font-display)] font-medium text-[var(--navy)] leading-[1.35]"
            style={{
              fontSize: 'clamp(1.125rem, 1.8vw, 1.375rem)',
              animationDelay: '220ms',
            }}
          >
            {SITE_CONFIG.heroSubline}
          </p>

          <p
            className="animate-reveal-up mt-3 max-w-[54ch] text-[15px] leading-[1.7] text-[var(--text-secondary)] sm:text-[16px]"
            style={{ animationDelay: '260ms' }}
          >
            {SITE_CONFIG.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div
            className="animate-reveal-up mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '320ms' }}
          >
            <Button
              variant="secondary"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('work');
              }}
            >
              View Projects
            </Button>

            <Button
              variant="primary"
              withArrow
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
            >
              Let&apos;s Talk
            </Button>

            <Button
              variant="outline"
              href={SITE_CONFIG.cvUrl}
              download="Abrar-CV.pdf"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </Button>
          </div>
        </div>

        {/* Right Column: Large Rounded Glass Portrait Frame with Soft Sky Glow */}
        <div
          className="animate-reveal-up lg:col-span-5 flex justify-center lg:justify-end"
          style={{ animationDelay: '200ms' }}
        >
          <div className="relative w-full max-w-[420px]">
            {/* Soft Sky-Blue Glow Behind Glass Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 -z-10 rounded-[36px] opacity-65 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(115, 179, 217, 0.58), rgba(234, 244, 250, 0.25) 65%, transparent 100%)',
              }}
            />

            <div className="glass-frame animate-hero-float p-3 sm:p-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[var(--light-blue)]">
                <PortraitImage
                  eager
                  className="h-full w-full"
                  imgClassName="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
