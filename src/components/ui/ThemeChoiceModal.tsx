import { useRef } from 'react';
import { Moon, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../../App';
import { useFocusTrap } from '../../utils/useFocusTrap';

interface ThemeChoiceModalProps {
  open: boolean;
  currentTheme: ThemeMode;
  onSelectTheme: (theme: ThemeMode) => void;
  onDismiss: () => void;
}

export function ThemeChoiceModal({
  open,
  currentTheme,
  onSelectTheme,
  onDismiss,
}: ThemeChoiceModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useFocusTrap(open, dialogRef, onDismiss);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-choice-title"
      aria-describedby="theme-choice-desc"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-xl rounded-[22px] border border-black/12 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#161617] p-7 sm:p-9 shadow-2xl animate-reveal-up"
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Keep default dark version and close"
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 dark:border-white/20 text-[#6E6E73] dark:text-[#A1A1A6] hover:border-[#000000] hover:text-[#000000] dark:hover:border-[#FFFFFF] dark:hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="pr-8">
          <p className="font-[family-name:var(--font-mono)] text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73] dark:text-[#A1A1A6]">
            Display Preference
          </p>
          <h2
            id="theme-choice-title"
            className="mt-2 font-[family-name:var(--font-display)] text-[26px] font-extrabold tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7] sm:text-[28px]"
          >
            Choose Light or Dark version
          </h2>
          <p
            id="theme-choice-desc"
            className="mt-2 text-[16px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6]"
          >
            Pick the look you prefer for browsing. You can switch anytime from the top bar.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Dark Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('dark')}
            className={`group flex flex-col items-start rounded-[16px] border p-5 text-left transition-all cursor-pointer ${
              currentTheme === 'dark'
                ? 'border-[#FFFFFF] bg-[#000000] text-[#F5F5F7] ring-1 ring-[#FFFFFF]'
                : 'border-black/12 dark:border-white/15 bg-[#000000] text-[#F5F5F7] hover:border-[#FFFFFF]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <Moon className="h-5 w-5 text-[#F5F5F7]" aria-hidden="true" />
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-4 rounded-full bg-[#2C2C2E]" />
                <span className="h-2.5 w-4 rounded-full bg-[#FFFFFF]" />
              </div>
            </div>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[18px] font-bold text-[#F5F5F7]">
              Dark Version
            </span>
            <span className="mt-1.5 text-[14px] leading-[1.5] text-[#A1A1A6]">
              Pure black canvas with crisp white headlines and matte slate cards.
            </span>
          </button>

          {/* Light Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('light')}
            className={`group flex flex-col items-start rounded-[16px] border p-5 text-left transition-all cursor-pointer ${
              currentTheme === 'light'
                ? 'border-[#000000] bg-[#F5F5F7] text-[#1D1D1F] ring-1 ring-[#000000]'
                : 'border-black/12 dark:border-white/15 bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#000000]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <Sun className="h-5 w-5 text-[#1D1D1F]" aria-hidden="true" />
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-4 rounded-full bg-[#FFFFFF]" />
                <span className="h-2.5 w-4 rounded-full bg-[#000000]" />
              </div>
            </div>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[18px] font-bold text-[#1D1D1F]">
              Light Version
            </span>
            <span className="mt-1.5 text-[14px] leading-[1.5] text-[#6E6E73]">
              Bright Apple white and soft silver stone with deep black ink.
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
