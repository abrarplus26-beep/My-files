import { useState } from 'react';
import heroTechOfficeImg from '../../assets/images/hero_tech_office_1797705453349.jpg';
import { HERO_DATA } from '../../data/landingData';
import { Button } from '../ui/Button';

interface HeroSectionProps {
  onOpenBook: () => void;
}

const HERO_CAPABILITIES = [
  'Custom Website Design',
  'Responsive Web Development',
  'Website Redesign',
  'Mobile-First Polish',
] as const;

export function HeroSection({ onOpenBook }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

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
      className="border-b border-[#111111]/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#0C0C0E] px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-10 lg:pt-20 lg:pb-24 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Airfolio Editorial Typography + Dual CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
            <div>
              <p className="animate-reveal-up font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
                (Web Design Studio)
              </p>

              <h1
                id="hero-heading"
                className="animate-reveal-up mt-4 font-[family-name:var(--font-display)] font-bold tracking-[-0.035em] text-[#111111] dark:text-[#F5F5F3] leading-[1.03]"
                style={{
                  fontSize: 'clamp(2.45rem, 4.5vw, 4rem)',
                  animationDelay: '70ms',
                }}
              >
                {HERO_DATA.headline}
              </h1>

              <p
                className="animate-reveal-up mt-6 max-w-[50ch] text-[16px] leading-[1.68] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[18px]"
                style={{ animationDelay: '130ms' }}
              >
                {HERO_DATA.subtext}
              </p>

              <div
                className="animate-reveal-up mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
                style={{ animationDelay: '180ms' }}
              >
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
                  variant="secondary"
                  href="#how-it-works"
                  className="w-full sm:w-auto"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHowItWorks();
                  }}
                >
                  {HERO_DATA.secondaryCta}
                </Button>
              </div>
            </div>

            {/* Clean unboxed Airfolio discipline row */}
            <div
              className="animate-reveal-up flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#111111]/10 dark:border-white/10 pt-5 text-[13px] font-medium text-[#6B6B6B] dark:text-[#A1A1AA]"
              style={{ animationDelay: '220ms' }}
            >
              {HERO_CAPABILITIES.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3">
                  <span>{item}</span>
                  {idx < HERO_CAPABILITIES.length - 1 && (
                    <span aria-hidden="true" className="text-[#111111]/25 dark:text-white/25">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Equal-height Airfolio Framed Workspace Showcase */}
          <div
            className="animate-reveal-up lg:col-span-6"
            style={{ animationDelay: '140ms' }}
          >
            <div className="group relative h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] w-full overflow-hidden rounded-[14px] border border-[#111111]/10 dark:border-white/12 bg-[#ECECEA] dark:bg-[#141417] shadow-[0_14px_40px_rgba(17,17,17,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              {!imgFailed ? (
                <img
                  src={heroTechOfficeImg}
                  alt="Abrar web design workspace featuring dual studio displays and dark minimal desk setup"
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="animate-hero-bg h-full w-full object-cover object-center transition-transform duration-700 ease-[var(--ease-calm)] motion-safe:group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-8 text-center">
                  <span className="font-[family-name:var(--font-display)] text-[20px] font-bold text-[#111111] dark:text-[#F5F5F3]">
                    Abrar Web Design Studio
                  </span>
                </div>
              )}

              {/* Subtle bottom scrim caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-6 sm:p-7">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-white/75">
                  Abrar Studio
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-[17px] font-semibold text-white">
                  Clean layouts built to stand out on every screen
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
