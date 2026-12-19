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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-lg rounded-[4px] border border-black/15 dark:border-white/20 bg-[#FFFFFF] dark:bg-[#0D0D0D] p-6 sm:p-8 shadow-2xl animate-reveal-up"
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Keep default dark version and close"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-black/15 dark:border-white/20 text-[#52525B] dark:text-white/65 hover:border-[#FC5102] hover:text-[#FC5102] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="pr-8">
          <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
            Display Preference
          </p>
          <h2
            id="theme-choice-title"
            className="mt-1.5 font-[family-name:var(--font-display)] text-[24px] font-semibold tracking-[-0.025em] text-[#0D0D0D] dark:text-[#FFFFFF] sm:text-[28px]"
          >
            Choose Light or Dark version
          </h2>
          <p
            id="theme-choice-desc"
            className="mt-2 text-[14px] leading-[1.6] text-[#52525B] dark:text-white/70"
          >
            Pick the look you prefer for browsing. You can switch anytime from the top bar.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Dark Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('dark')}
            className={`group flex flex-col items-start rounded-[4px] border p-5 text-left transition-all cursor-pointer ${
              currentTheme === 'dark'
                ? 'border-[#FC5102] bg-[#000000] text-[#FFFFFF] ring-1 ring-[#FC5102]'
                : 'border-black/15 dark:border-white/20 bg-[#000000] text-[#FFFFFF] hover:border-[#FC5102]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <Moon className="h-4 w-4 text-[#FC5102]" aria-hidden="true" />
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2.5 w-4 bg-[#191715]" />
                <span className="h-2.5 w-4 bg-[#FC5102]" />
              </div>
            </div>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[17px] font-semibold text-[#FFFFFF]">
              Dark Version
            </span>
            <span className="mt-1 text-[12px] leading-[1.45] text-white/65">
              Pure black canvas with bold white type and Blaze Orange actions.
            </span>
          </button>

          {/* Light Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('light')}
            className={`group flex flex-col items-start rounded-[4px] border p-5 text-left transition-all cursor-pointer ${
              currentTheme === 'light'
                ? 'border-[#FC5102] bg-[#FFFFFF] text-[#0D0D0D] ring-1 ring-[#FC5102]'
                : 'border-black/15 dark:border-white/20 bg-[#FFFFFF] text-[#0D0D0D] hover:border-[#FC5102]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <Sun className="h-4 w-4 text-[#FC5102]" aria-hidden="true" />
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2.5 w-4 bg-[#F5F5F5] border border-black/10" />
                <span className="h-2.5 w-4 bg-[#FC5102]" />
              </div>
            </div>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[17px] font-semibold text-[#0D0D0D]">
              Light Version
            </span>
            <span className="mt-1 text-[12px] leading-[1.45] text-[#52525B]">
              Clean gallery white chrome with sharp black ink and orange highlights.
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
