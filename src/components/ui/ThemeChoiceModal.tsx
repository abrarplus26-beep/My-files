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
        className="relative w-full max-w-lg rounded-[14px] border border-[#111111]/12 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#141417] p-6 sm:p-8 shadow-2xl animate-reveal-up"
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Keep default dark version and close"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/15 dark:border-white/15 text-[#6B6B6B] dark:text-[#A1A1AA] hover:border-[#0071E3] hover:text-[#0071E3] dark:hover:border-[#2997FF] dark:hover:text-[#2997FF] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="pr-8">
          <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#0071E3] dark:text-[#2997FF]">
            Display Preference
          </p>
          <h2
            id="theme-choice-title"
            className="mt-1.5 font-[family-name:var(--font-display)] text-[24px] font-bold tracking-[-0.025em] text-[#111111] dark:text-[#F5F5F3] sm:text-[26px]"
          >
            Choose Light or Dark version
          </h2>
          <p
            id="theme-choice-desc"
            className="mt-2 text-[14px] leading-[1.6] text-[#6B6B6B] dark:text-[#A1A1AA]"
          >
            Pick the look you prefer for browsing. You can switch anytime from the top bar.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Dark Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('dark')}
            className={`group flex flex-col items-start rounded-[12px] border p-5 text-left transition-all cursor-pointer ${
              currentTheme === 'dark'
                ? 'border-[#2997FF] bg-[#0C0C0E] text-[#F5F5F3] ring-1 ring-[#2997FF]'
                : 'border-[#111111]/12 dark:border-white/15 bg-[#0C0C0E] text-[#F5F5F3] hover:border-[#2997FF]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <Moon className="h-4 w-4 text-[#2997FF]" aria-hidden="true" />
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2.5 w-4 rounded-full bg-[#27272C]" />
                <span className="h-2.5 w-4 rounded-full bg-[#2997FF]" />
              </div>
            </div>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[16px] font-bold text-[#F5F5F3]">
              Dark Version
            </span>
            <span className="mt-1 text-[12px] leading-[1.45] text-[#A1A1AA]">
              Obsidian studio canvas with soft white type and cobalt highlights.
            </span>
          </button>

          {/* Light Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('light')}
            className={`group flex flex-col items-start rounded-[12px] border p-5 text-left transition-all cursor-pointer ${
              currentTheme === 'light'
                ? 'border-[#0071E3] bg-[#ECECEA] text-[#111111] ring-1 ring-[#0071E3]'
                : 'border-[#111111]/12 dark:border-white/15 bg-[#ECECEA] text-[#111111] hover:border-[#0071E3]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <Sun className="h-4 w-4 text-[#0071E3]" aria-hidden="true" />
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2.5 w-4 rounded-full bg-[#FFFFFF]" />
                <span className="h-2.5 w-4 rounded-full bg-[#0071E3]" />
              </div>
            </div>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[16px] font-bold text-[#111111]">
              Light Version
            </span>
            <span className="mt-1 text-[12px] leading-[1.45] text-[#6B6B6B]">
              Airfolio gallery white and warm stone with crisp black ink.
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
