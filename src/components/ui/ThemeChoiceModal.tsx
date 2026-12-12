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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-lg rounded-[26px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#191A1F] p-6 sm:p-8 shadow-2xl animate-reveal-up"
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Keep default dark version and close"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/15 text-[#52525B] dark:text-[#B4B4BD] hover:bg-black/5 dark:hover:bg-white/10 hover:text-[#121313] dark:hover:text-[#F4F4F5] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="pr-8">
          <p className="font-[family-name:var(--font-display)] text-[12px] font-semibold tracking-wide uppercase text-[#5B00D6] dark:text-[#B6FF2E]">
            Display Preference
          </p>
          <h2
            id="theme-choice-title"
            className="mt-1.5 font-[family-name:var(--font-display)] text-[22px] font-bold tracking-[-0.02em] text-[#121313] dark:text-[#F4F4F5] sm:text-[24px]"
          >
            Choose Light or Dark version
          </h2>
          <p
            id="theme-choice-desc"
            className="mt-2 text-[14px] leading-[1.6] text-[#52525B] dark:text-[#B4B4BD]"
          >
            Pick the look you prefer for browsing. You can switch anytime from the top bar.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {/* Dark Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('dark')}
            className={`group flex flex-col items-start rounded-[18px] border p-4 text-left transition-all cursor-pointer ${
              currentTheme === 'dark'
                ? 'border-[#B6FF2E] bg-[#121313] text-[#F4F4F5] ring-2 ring-[#B6FF2E]/40'
                : 'border-white/15 bg-[#121313] text-[#F4F4F5] hover:border-[#B6FF2E]/70'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#251A40] text-[#B6FF2E]">
                <Moon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-6 rounded-full bg-[#6A00F4]" />
                <span className="h-2.5 w-6 rounded-full bg-[#B6FF2E]" />
              </div>
            </div>
            <span className="mt-4 font-[family-name:var(--font-display)] text-[16px] font-bold text-[#F4F4F5]">
              Dark Version
            </span>
            <span className="mt-1 text-[12px] leading-[1.45] text-[#B4B4BD]">
              Charcoal canvas with violet panels and lime actions.
            </span>
          </button>

          {/* Light Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('light')}
            className={`group flex flex-col items-start rounded-[18px] border p-4 text-left transition-all cursor-pointer ${
              currentTheme === 'light'
                ? 'border-[#6A00F4] bg-[#F9FAFB] text-[#121313] ring-2 ring-[#6A00F4]/35'
                : 'border-black/15 bg-[#F9FAFB] text-[#121313] hover:border-[#6A00F4]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE8FF] text-[#5B00D6]">
                <Sun className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-6 rounded-full bg-[#6A00F4]" />
                <span className="h-2.5 w-6 rounded-full bg-[#B6FF2E] border border-black/15" />
              </div>
            </div>
            <span className="mt-4 font-[family-name:var(--font-display)] text-[16px] font-bold text-[#121313]">
              Light Version
            </span>
            <span className="mt-1 text-[12px] leading-[1.45] text-[#52525B]">
              Bright daylight surface with crisp dark typography.
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
