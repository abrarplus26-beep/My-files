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
    const duration = 840;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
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
      className={`fixed inset-0 z-[60] flex flex-col justify-between bg-[#F5F5F7] dark:bg-[#000000] px-4 py-8 text-[#1D1D1F] dark:text-[#F5F5F7] transition-all duration-300 ease-[var(--ease-calm)] sm:px-8 sm:py-10 ${
        isExiting
          ? 'pointer-events-none opacity-0 -translate-y-4'
          : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-black/10 dark:border-white/15 pb-4">
        <span className="font-[family-name:var(--font-mono)] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#A1A1A6]">
          Web Design Studio
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[13px] font-semibold tabular-nums text-[#1D1D1F] dark:text-[#F5F5F7]">
          {String(progress).padStart(3, '0')}%
        </span>
      </div>

      {/* Center Brand Reveal */}
      <div className="flex w-full flex-col items-start">
        <p
          className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.04em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-none"
          style={{ fontSize: 'clamp(3.25rem, 11vw, 8rem)' }}
        >
          {SITE_CONFIG.fullName}
          <span className="text-[#6E6E73] dark:text-[#A1A1A6]">.</span>
        </p>

        <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
          <div
            className="h-full bg-[#000000] dark:bg-[#FFFFFF] origin-left transition-transform duration-100 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>

      {/* Bottom Caption */}
      <div className="flex items-center justify-between text-[14px] text-[#6E6E73] dark:text-[#A1A1A6]">
        <span>Preparing studio portfolio</span>
        <span className="font-[family-name:var(--font-mono)] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
          {SITE_CONFIG.brandName}
        </span>
      </div>
    </div>
  );
}
