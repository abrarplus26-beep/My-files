import { useEffect, useState } from 'react';
import { ArrowUpRight, CalendarCheck2, MessageSquare, PhoneCall } from 'lucide-react';
import heroSalonImg from '../../assets/images/hero_salon_studio_1797700415983.jpg';
import { HERO_DATA } from '../../data/landingData';
import { Button } from '../ui/Button';

interface HeroSectionProps {
  onOpenBook: () => void;
}

const HERO_IMAGE_SRC = heroSalonImg;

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
  const [bgFailed, setBgFailed] = useState(false);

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
      className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-[#000000] text-[#FFFFFF] flex items-end px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-10 lg:pb-20"
    >
      {/* Full-bleed atmospheric salon photography + dark Operator.X scrim */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {!bgFailed && (
          <img
            src={HERO_IMAGE_SRC}
            alt=""
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="h-full w-full object-cover object-center opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/75 to-[#000000]/65" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        {/* Oversized Operator.X Display Headline */}
        <div className="max-w-5xl">
          <p className="animate-reveal-up font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.06em] uppercase text-[#FC5102]">
            US Beauty Salons &amp; Med Spas
          </p>

          <h1
            id="hero-heading"
            className="animate-reveal-up mt-4 font-[family-name:var(--font-display)] font-semibold tracking-[-0.04em] text-[#FFFFFF] leading-[0.94]"
            style={{
              fontSize: 'clamp(2.65rem, 6.4vw, 5.4rem)',
              animationDelay: '60ms',
            }}
          >
            {HERO_DATA.headline}
          </h1>
        </div>

        {/* Lower Split: Lead statement & CTAs on left, 3-step animated booking flow on right */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.16] pt-8 lg:mt-14 lg:grid-cols-12 lg:gap-10 lg:pt-10">
          <div
            className="animate-reveal-up lg:col-span-5 flex flex-col justify-between gap-7"
            style={{ animationDelay: '120ms' }}
          >
            <p className="max-w-[46ch] text-[16px] leading-[1.65] text-white/75 sm:text-[18px]">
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

          {/* Right Column: Dark Stone 3-Step Example Flow with Blaze Orange active highlight */}
          <div
            className="animate-reveal-up lg:col-span-7"
            style={{ animationDelay: '180ms' }}
          >
            <div className="rounded-[4px] border border-white/[0.16] bg-[#0D0D0D]/90 backdrop-blur-md overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.14] px-5 py-3">
                <p className="font-[family-name:var(--font-mono)] text-[11px] tracking-[0.04em] text-white/65">
                  {HERO_DATA.flowCaption}
                </p>
              </div>

              <div
                className="grid grid-cols-1 divide-y divide-white/[0.14] sm:grid-cols-3 sm:divide-y-0 sm:divide-x"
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
                          ? 'bg-[#FC5102] text-[#FFFFFF]'
                          : 'bg-transparent text-[#FFFFFF] hover:bg-white/[0.04]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-[family-name:var(--font-mono)] text-[11px] font-medium tabular-nums ${
                              isActive ? 'text-white/90' : 'text-[#FC5102]'
                            }`}
                          >
                            {step.stepNumber}
                          </span>
                          <FlowIcon index={index} />
                        </div>

                        <h2 className="mt-5 font-[family-name:var(--font-display)] text-[19px] font-semibold tracking-[-0.02em] text-[#FFFFFF]">
                          {step.title}
                        </h2>

                        <p
                          className={`mt-2 text-[13px] leading-[1.55] ${
                            isActive ? 'text-white/95' : 'text-white/65'
                          }`}
                        >
                          {step.detail}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between pt-3 border-t border-white/15">
                        <span
                          className={`text-[11px] font-medium ${
                            isActive ? 'text-white/90' : 'text-white/60'
                          }`}
                        >
                          {step.channel}
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-opacity ${
                            isActive ? 'opacity-100' : 'opacity-40'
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
