import { useEffect, useState } from 'react';
import { ArrowRight, CalendarCheck2, MessageSquare, PhoneCall } from 'lucide-react';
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
      className="section-pad relative px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Headline, Subtext & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <p className="animate-reveal-up text-[13px] font-medium tracking-[0.01em] text-[#52525B] dark:text-[#B4B4BD] sm:text-[14px]">
            For US beauty salons &amp; med spas
          </p>

          <h1
            id="hero-heading"
            className="animate-reveal-up mt-3 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#121313] dark:text-[#F4F4F5] leading-[1.06]"
            style={{
              fontSize: 'clamp(2.25rem, 4.7vw, 3.85rem)',
              animationDelay: '70ms',
            }}
          >
            {HERO_DATA.headline}
          </h1>

          <p
            className="animate-reveal-up mt-5 max-w-[54ch] text-[16px] leading-[1.65] text-[#52525B] dark:text-[#B4B4BD] sm:text-[18px]"
            style={{ animationDelay: '130ms' }}
          >
            {HERO_DATA.subtext}
          </p>

          <div
            className="animate-reveal-up mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center"
            style={{ animationDelay: '190ms' }}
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

        {/* Right Column: Animated Booking Flow Visual (labeled as an example) */}
        <div
          className="animate-reveal-up lg:col-span-5"
          style={{ animationDelay: '160ms' }}
        >
          <div className="relative overflow-hidden rounded-[26px] border border-[#6A00F4]/25 dark:border-[#6A00F4]/45 bg-[#F3EEFF] dark:bg-gradient-to-br dark:from-[#231144] dark:via-[#191822] dark:to-[#16171C] p-5 sm:p-7 shadow-[0_18px_48px_rgba(106,0,244,0.12)] dark:shadow-[0_24px_60px_rgba(106,0,244,0.22)]">
            <div className="flex items-center justify-between gap-3 border-b border-black/10 dark:border-white/10 pb-4">
              <p className="text-[12px] font-medium text-[#121313] dark:text-[#F4F4F5]">
                {HERO_DATA.flowCaption}
              </p>
            </div>

            <div className="mt-5 space-y-3" aria-live="off">
              {HERO_DATA.flowSteps.map((step, index) => {
                const isActive = activeStep === index;
                const isBookedStep = index === HERO_DATA.flowSteps.length - 1;
                return (
                  <div key={step.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      className={`w-full rounded-[18px] border p-4 text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? isBookedStep
                            ? 'border-[#B6FF2E]/80 bg-[#B6FF2E] text-[#121313] shadow-[0_12px_30px_rgba(182,255,46,0.22)]'
                            : 'border-white/25 bg-[#6A00F4] text-white shadow-[0_12px_28px_rgba(106,0,244,0.3)]'
                          : 'border-black/10 dark:border-white/10 bg-white dark:bg-[#121313]/75 text-[#121313] dark:text-[#F4F4F5] hover:border-black/25 dark:hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${
                              isActive
                                ? isBookedStep
                                  ? 'bg-[#121313] text-[#B6FF2E]'
                                  : 'bg-white/20 text-white'
                                : 'bg-black/[0.06] dark:bg-white/[0.08] text-[#121313] dark:text-[#F4F4F5]'
                            }`}
                          >
                            <FlowIcon index={index} />
                          </span>
                          <div>
                            <span
                              className={`block text-[11px] font-medium ${
                                isActive
                                  ? isBookedStep
                                    ? 'text-[#121313]/75'
                                    : 'text-white/80'
                                  : 'text-[#52525B] dark:text-[#B4B4BD]'
                              }`}
                            >
                              {step.stepNumber} · {step.channel}
                            </span>
                            <h2
                              className={`font-[family-name:var(--font-display)] text-[16px] font-bold ${
                                isActive
                                  ? isBookedStep
                                    ? 'text-[#121313]'
                                    : 'text-white'
                                  : 'text-[#121313] dark:text-[#F4F4F5]'
                              }`}
                            >
                              {step.title}
                            </h2>
                          </div>
                        </div>

                        <ArrowRight
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isActive ? 'translate-x-0.5 opacity-100' : 'opacity-40'
                          }`}
                        />
                      </div>

                      <p
                        className={`mt-2.5 text-[13px] leading-[1.5] ${
                          isActive
                            ? isBookedStep
                              ? 'text-[#121313]/90'
                              : 'text-white/90'
                            : 'text-[#52525B] dark:text-[#B4B4BD]'
                        }`}
                      >
                        {step.detail}
                      </p>
                    </button>

                    {index < HERO_DATA.flowSteps.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="ml-7 h-3 w-px bg-black/15 dark:bg-white/20"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
