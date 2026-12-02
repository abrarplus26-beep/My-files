import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { PortraitImage } from '../ui/PortraitImage';

interface HeroSectionProps {
  onOpenBook: () => void;
}

export function HeroSection({ onOpenBook }: HeroSectionProps) {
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
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Clean Apple-style Typographic Hierarchy & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Quiet Kicker */}
          <p
            className="animate-reveal-up font-[family-name:var(--font-display)] text-[14px] font-medium tracking-[-0.01em] text-[#6e6e73] sm:text-[15px]"
            style={{ animationDelay: '60ms' }}
          >
            <span>Hi, I&apos;m </span>
            <span className="font-semibold text-[#1d1d1f]">
              {SITE_CONFIG.fullName}
            </span>
            <span> — </span>
            <span
              className="inline-block font-semibold text-[#1d1d1f] transition-all duration-200"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(3px)',
              }}
            >
              {SITE_CONFIG.rotatingRoles[roleIndex]}
            </span>
          </p>

          {/* Main Fluid Headline */}
          <h1
            id="hero-heading"
            className="animate-reveal-up mt-4 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#1d1d1f] leading-[1.04]"
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
              animationDelay: '120ms',
            }}
          >
            Designing Digital Experiences.
          </h1>

          {/* Sub-line + Concise Freelance Copy */}
          <p
            className="animate-reveal-up mt-5 font-[family-name:var(--font-display)] font-medium tracking-[-0.015em] text-[#1d1d1f] leading-[1.35]"
            style={{
              fontSize: 'clamp(1.125rem, 1.9vw, 1.5rem)',
              animationDelay: '180ms',
            }}
          >
            {SITE_CONFIG.heroSubline}
          </p>

          <p
            className="animate-reveal-up mt-3 max-w-[52ch] text-[15px] leading-[1.7] text-[#6e6e73] sm:text-[17px]"
            style={{ animationDelay: '220ms' }}
          >
            {SITE_CONFIG.heroDescription}
          </p>

          {/* CTA Buttons (Download CV removed) */}
          <div
            className="animate-reveal-up mt-8 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: '280ms' }}
          >
            <Button
              variant="primary"
              withArrow
              href="/book"
              onClick={(e) => {
                e.preventDefault();
                onOpenBook();
              }}
            >
              Book a Meeting
            </Button>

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
          </div>
        </div>

        {/* Right Column: Large Monochrome Hardware-Inspired Portrait Frame */}
        <div
          className="animate-reveal-up lg:col-span-5 flex justify-center lg:justify-end"
          style={{ animationDelay: '180ms' }}
        >
          <div className="relative w-full max-w-[420px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] opacity-65 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(0, 0, 0, 0.12), rgba(245, 245, 247, 0.4) 65%, transparent 100%)',
              }}
            />

            <div className="glass-frame animate-hero-float p-3 sm:p-4">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[#f5f5f7]">
                <PortraitImage
                  eager
                  className="h-full w-full"
                  imgClassName="h-full w-full grayscale contrast-[1.06]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

