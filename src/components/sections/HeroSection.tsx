import { useState } from 'react';
import heroTechOfficeImg from '../../assets/images/hero_tech_office_1797705453349.jpg';
import { HERO_DATA } from '../../data/landingData';
import { SITE_CONFIG } from '../../data/siteConfig';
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
      className="border-b border-black/10 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#000000] px-4 pt-10 pb-14 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-20 transition-colors duration-200"
    >
      <div className="w-full">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Oversized Apple Display Headline + Bigger Body Copy */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
            <div>
              <h1
                id="hero-heading"
                className="animate-reveal-up font-[family-name:var(--font-display)] font-extrabold tracking-[-0.04em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.01]"
                style={{
                  fontSize: 'clamp(2.85rem, 5.4vw, 5.1rem)',
                  animationDelay: '70ms',
                }}
              >
                {HERO_DATA.headline}
              </h1>

              <p
                className="animate-reveal-up mt-6 max-w-[54ch] text-[18px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[21px]"
                style={{ animationDelay: '130ms' }}
              >
                {HERO_DATA.subtext}
              </p>

              <div
                className="animate-reveal-up mt-9 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
                style={{ animationDelay: '180ms' }}
              >
                <Button
                  variant="primary"
                  withArrow
                  href={SITE_CONFIG.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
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

            {/* Clean unboxed Apple discipline row */}
            <div
              className="animate-reveal-up flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-black/10 dark:border-white/12 pt-5 text-[15px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6]"
              style={{ animationDelay: '220ms' }}
            >
              {HERO_CAPABILITIES.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3.5">
                  <span>{item}</span>
                  {idx < HERO_CAPABILITIES.length - 1 && (
                    <span aria-hidden="true" className="text-black/25 dark:text-white/25">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Edge-to-Edge Apple Workspace Frame */}
          <div
            className="animate-reveal-up lg:col-span-6"
            style={{ animationDelay: '140ms' }}
          >
            <div className="group relative h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] w-full overflow-hidden rounded-[20px] sm:rounded-[24px] border border-black/10 dark:border-white/12 bg-[#F5F5F7] dark:bg-[#161617] shadow-[0_18px_48px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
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
                  <span className="font-[family-name:var(--font-display)] text-[22px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Abrar Web Design Studio
                  </span>
                </div>
              )}

              {/* Subtle monochrome bottom scrim caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 sm:p-8">
                <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium uppercase tracking-[0.06em] text-white/75">
                  Abrar Studio
                </p>
                <p className="mt-1 font-[family-name:var(--font-display)] text-[19px] sm:text-[21px] font-bold text-white">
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
