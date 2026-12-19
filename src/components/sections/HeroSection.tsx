import { useState } from 'react';
import heroTechOfficeImg from '../../assets/images/hero_tech_office_1797705453349.jpg';
import { HERO_DATA } from '../../data/landingData';
import { Button } from '../ui/Button';

interface HeroSectionProps {
  onOpenBook: () => void;
}

const HERO_IMAGE_SRC = heroTechOfficeImg;

export function HeroSection({ onOpenBook }: HeroSectionProps) {
  const [bgFailed, setBgFailed] = useState(false);

  const scrollToHowItWorks = () => {
    document.getElementById('how-it-works')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-[#000000] text-[#FFFFFF] flex items-end px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20 lg:px-10 lg:pb-24"
    >
      {/* Full-bleed dark moody tech office photography + calibrated dark Operator.X scrim */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {!bgFailed && (
          <img
            src={HERO_IMAGE_SRC}
            alt=""
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="animate-hero-bg h-full w-full object-cover object-center opacity-58"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/65 to-[#000000]/50" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        {/* Oversized Display Headline */}
        <div className="max-w-5xl">
          <p className="animate-reveal-up font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.06em] uppercase text-[#FC5102]">
            Web Design Studio
          </p>

          <h1
            id="hero-heading"
            className="animate-reveal-up mt-4 font-[family-name:var(--font-display)] font-bold tracking-[-0.035em] text-[#FFFFFF] leading-[0.98]"
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 5.15rem)',
              animationDelay: '80ms',
            }}
          >
            {HERO_DATA.headline}
          </h1>
        </div>

        {/* Lower Bar: Lead statement & primary CTAs */}
        <div
          className="animate-reveal-up mt-12 flex flex-col justify-between gap-7 border-t border-white/[0.16] pt-8 md:flex-row md:items-end lg:mt-14 lg:pt-10"
          style={{ animationDelay: '160ms' }}
        >
          <p className="max-w-[52ch] text-[16px] leading-[1.65] text-white/80 sm:text-[18px]">
            {HERO_DATA.subtext}
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center shrink-0">
            <Button
              variant="primary"
              withArrow
              href="/book"
              className="w-full sm:w-auto"
              onClick={(e) => {
                e.preventDefault();
                onOpenBook();
              }}
            >
              {HERO_DATA.primaryCta}
            </Button>

            <Button
              variant="outline"
              href="#how-it-works"
              className="w-full sm:w-auto !border-white/30 !text-[#FFFFFF] hover:!border-[#FC5102] hover:!text-[#FC5102]"
              onClick={(e) => {
                e.preventDefault();
                scrollToHowItWorks();
              }}
            >
              {HERO_DATA.secondaryCta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
