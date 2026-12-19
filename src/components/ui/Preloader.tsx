import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../../data/siteConfig';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      setProgress(100);
      const quickTimer = window.setTimeout(() => {
        onComplete();
      }, 120);
      return () => window.clearTimeout(quickTimer);
    }

    const start = performance.now();
    const duration = 860;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth easeOutQuart progression
      const eased = 1 - Math.pow(1 - ratio, 4);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setIsExiting(true);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
    }, duration + 60);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, duration + 380);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading ABRAR studio"
      className={`fixed inset-0 z-[60] flex flex-col justify-between bg-[#000000] px-6 py-8 text-[#FFFFFF] transition-all duration-300 ease-[var(--ease-calm)] sm:px-10 sm:py-10 ${
        isExiting
          ? 'pointer-events-none opacity-0 -translate-y-4'
          : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.08em] text-[#FC5102]">
          Web Design Studio
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[12px] font-medium tabular-nums text-white/75">
          {String(progress).padStart(3, '0')}%
        </span>
      </div>

      {/* Center Brand Reveal */}
      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-start">
        <p
          className="font-[family-name:var(--font-display)] font-bold uppercase tracking-[-0.04em] text-[#FFFFFF] leading-none"
          style={{ fontSize: 'clamp(3rem, 11vw, 7.5rem)' }}
        >
          {SITE_CONFIG.brandName.toLowerCase()}
          <span className="text-[#FC5102]">.</span>
        </p>

        <div className="mt-6 h-[2px] w-full overflow-hidden bg-white/15">
          <div
            className="h-full bg-[#FC5102] origin-left transition-transform duration-100 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>

      {/* Bottom Tagline */}
      <div className="flex items-center justify-between text-[12px] text-white/55">
        <span>Preparing experience</span>
        <span className="font-[family-name:var(--font-mono)] text-[#FC5102]">
          ABRAR
        </span>
      </div>
    </div>
  );
}
