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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-lg border border-black/15 dark:border-white/20 bg-white dark:bg-[#111113] p-6 sm:p-8 shadow-2xl animate-reveal-up"
      >
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Keep default dark version and close"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-black/15 dark:border-white/20 text-[#59595E] dark:text-[#9C9CA3] hover:border-[#0A0A0A] dark:hover:border-[#F5F5F5] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="pr-8">
          <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.04em] text-[#59595E] dark:text-[#9C9CA3]">
            Display Preference
          </p>
          <h2
            id="theme-choice-title"
            className="mt-1.5 font-[family-name:var(--font-display)] text-[22px] font-bold tracking-[-0.025em] text-[#0A0A0A] dark:text-[#F5F5F5] sm:text-[26px]"
          >
            Choose Light or Dark version
          </h2>
          <p
            id="theme-choice-desc"
            className="mt-2 text-[14px] leading-[1.6] text-[#59595E] dark:text-[#9C9CA3]"
          >
            Pick the look you prefer for browsing. You can switch anytime from the top bar.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Dark Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('dark')}
            className={`group flex flex-col items-start border p-5 text-left transition-all cursor-pointer ${
              currentTheme === 'dark'
                ? 'border-[#F5F5F5] bg-[#0A0A0A] text-[#F5F5F5] ring-1 ring-[#F5F5F5]'
                : 'border-white/15 bg-[#0A0A0A] text-[#F5F5F5] hover:border-[#F5F5F5]/70'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <Moon className="h-4 w-4 text-[#F5F5F5]" aria-hidden="true" />
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2.5 w-5 bg-[#27272C]" />
                <span className="h-2.5 w-5 bg-[#F5F5F5]" />
              </div>
            </div>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[16px] font-bold text-[#F5F5F5]">
              Dark Version
            </span>
            <span className="mt-1 text-[12px] leading-[1.45] text-[#9C9CA3]">
              Deep obsidian canvas with stark white typography.
            </span>
          </button>

          {/* Light Version Option */}
          <button
            type="button"
            onClick={() => onSelectTheme('light')}
            className={`group flex flex-col items-start border p-5 text-left transition-all cursor-pointer ${
              currentTheme === 'light'
                ? 'border-[#0A0A0A] bg-[#FAFAFA] text-[#0A0A0A] ring-1 ring-[#0A0A0A]'
                : 'border-black/15 bg-[#FAFAFA] text-[#0A0A0A] hover:border-[#0A0A0A]'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <Sun className="h-4 w-4 text-[#0A0A0A]" aria-hidden="true" />
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-2.5 w-5 bg-[#E4E4E8]" />
                <span className="h-2.5 w-5 bg-[#0A0A0A]" />
              </div>
            </div>
            <span className="mt-5 font-[family-name:var(--font-display)] text-[16px] font-bold text-[#0A0A0A]">
              Light Version
            </span>
            <span className="mt-1 text-[12px] leading-[1.45] text-[#59595E]">
              Crisp gallery white surface with high-contrast black ink.
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
