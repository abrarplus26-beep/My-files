import { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarCheck2, MessageSquare, PhoneCall } from 'lucide-react';
import { HERO_DATA } from '../../data/landingData';
import { Button } from '../ui/Button';

interface HeroSectionProps {
  onOpenBook: () => void;
}

function FlowIcon({ index }: { index: number }) {
  if (index === 0) {
    return <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  if (index === 1) {
    return <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />;
  }
  return <CalendarCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
}

export function HeroSection({ onOpenBook }: HeroSectionProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      setActiveStep(2);
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % HERO_DATA.flowSteps.length);
    }, 2200);

    return () => window.clearInterval(intervalId);
  }, []);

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
      className="relative border-b border-black/[0.12] dark:border-white/[0.12] px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-10 lg:pt-24 lg:pb-28"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Top Monumental Editorial Headline */}
        <div className="max-w-5xl">
          <p className="animate-reveal-up font-[family-name:var(--font-mono)] text-[12px] tracking-[0.04em] text-[#59595E] dark:text-[#9C9CA3]">
            For US beauty salons &amp; med spas
          </p>

          <h1
            id="hero-heading"
            className="animate-reveal-up mt-4 font-[family-name:var(--font-display)] font-bold tracking-[-0.04em] text-[#0A0A0A] dark:text-[#F5F5F5] leading-[0.98]"
            style={{
              fontSize: 'clamp(2.5rem, 6.2vw, 5.15rem)',
              animationDelay: '60ms',
            }}
          >
            {HERO_DATA.headline}
          </h1>
        </div>

        {/* Hairline Split Grid: Statement & CTAs on left, Editorial Flow on right */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-black/[0.12] dark:border-white/[0.12] pt-8 lg:mt-16 lg:grid-cols-12 lg:gap-12 lg:pt-10">
          <div
            className="animate-reveal-up lg:col-span-5 flex flex-col justify-between gap-8"
            style={{ animationDelay: '120ms' }}
          >
            <p className="max-w-[46ch] text-[16px] leading-[1.65] text-[#59595E] dark:text-[#9C9CA3] sm:text-[18px]">
              {HERO_DATA.subtext}
            </p>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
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

          {/* Right Column: Sharp Monochrome 3-Step Example Flow */}
          <div
            className="animate-reveal-up lg:col-span-7"
            style={{ animationDelay: '180ms' }}
          >
            <div className="border border-black/[0.14] dark:border-white/[0.14] bg-white dark:bg-[#111113]">
              <div className="flex items-center justify-between gap-3 border-b border-black/[0.12] dark:border-white/[0.12] px-5 py-3">
                <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.02em] text-[#59595E] dark:text-[#9C9CA3]">
                  {HERO_DATA.flowCaption}
                </p>
              </div>

              <div
                className="grid grid-cols-1 divide-y divide-black/[0.12] dark:divide-white/[0.12] sm:grid-cols-3 sm:divide-y-0 sm:divide-x"
                aria-live="off"
              >
                {HERO_DATA.flowSteps.map((step, index) => {
                  const isActive = activeStep === index;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStep(index)}
                      className={`flex flex-col justify-between p-5 text-left transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#F5F5F5] dark:text-[#0A0A0A]'
                          : 'bg-transparent text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-[family-name:var(--font-mono)] text-[11px] font-medium tabular-nums ${
                              isActive
                                ? 'text-[#FAFAFA]/70 dark:text-[#0A0A0A]/70'
                                : 'text-[#59595E] dark:text-[#9C9CA3]'
                            }`}
                          >
                            {step.stepNumber}
                          </span>
                          <FlowIcon index={index} />
                        </div>

                        <h2
                          className={`mt-5 font-[family-name:var(--font-display)] text-[18px] font-bold tracking-[-0.02em] ${
                            isActive
                              ? 'text-[#FAFAFA] dark:text-[#0A0A0A]'
                              : 'text-[#0A0A0A] dark:text-[#F5F5F5]'
                          }`}
                        >
                          {step.title}
                        </h2>

                        <p
                          className={`mt-2 text-[13px] leading-[1.55] ${
                            isActive
                              ? 'text-[#FAFAFA]/85 dark:text-[#0A0A0A]/80'
                              : 'text-[#59595E] dark:text-[#9C9CA3]'
                          }`}
                        >
                          {step.detail}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between pt-3 border-t border-current/15">
                        <span
                          className={`text-[11px] font-medium ${
                            isActive
                              ? 'text-[#FAFAFA]/75 dark:text-[#0A0A0A]/75'
                              : 'text-[#59595E] dark:text-[#9C9CA3]'
                          }`}
                        >
                          {step.channel}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-opacity ${
                            isActive ? 'opacity-100' : 'opacity-30'
                          }`}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
