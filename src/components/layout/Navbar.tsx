import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, User, X } from 'lucide-react';
import type { ThemeMode } from '../../App';
import { NAV_ITEMS, SITE_CONFIG } from '../../data/siteConfig';
import { Button } from '../ui/Button';

interface NavbarProps {
  activeSection: string;
  isBookPage?: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate?: (sectionId: string) => void;
  onOpenBook?: () => void;
}

export function Navbar({
  activeSection,
  isBookPage = false,
  theme,
  onToggleTheme,
  onNavigate,
  onOpenBook,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAnchorClick = (href: string) => {
    const targetId = href.replace('#', '');
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(targetId);
      return;
    }
    document.getElementById(targetId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    if (onOpenBook) {
      onOpenBook();
    }
  };

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/[0.08] dark:border-white/[0.08] bg-white/90 dark:bg-[#121313]/90 backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Circular Avatar + Single-line Brand Wordmark */}
        <a
          href="/#home"
          onClick={(e) => {
            e.preventDefault();
            handleAnchorClick('#home');
          }}
          className="group inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-[17px] font-bold tracking-[0.08em] text-[#121313] dark:text-[#F4F4F5] whitespace-nowrap shrink-0 hover:text-[#6A00F4] dark:hover:text-[#B6FF2E] transition-colors"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-black/15 dark:border-white/20 bg-[#EFE8FF] dark:bg-[#251A40] transition-colors group-hover:border-[#6A00F4] dark:group-hover:border-[#B6FF2E]">
            {avatarError ? (
              <User
                className="h-4 w-4 text-[#121313] dark:text-[#F4F4F5]"
                aria-hidden="true"
              />
            ) : (
              <img
                src={SITE_CONFIG.portraitSrc}
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="async"
                onError={() => setAvatarError(true)}
                className="h-full w-full object-cover object-top"
              />
            )}
          </span>
          <span>{SITE_CONFIG.brandName}</span>
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !isBookPage && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(item.href);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border-b ${
                  isActive
                    ? 'border-[#6A00F4] dark:border-[#B6FF2E] text-[#121313] dark:text-[#F4F4F5]'
                    : 'border-transparent text-[#52525B] dark:text-[#B4B4BD] hover:text-[#121313] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={!isDark}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 dark:border-white/15 bg-[#F4F4F6] dark:bg-[#191A1F] text-[#121313] dark:text-[#F4F4F5] hover:border-[#6A00F4] dark:hover:border-[#B6FF2E] transition-colors cursor-pointer shrink-0"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div className="hidden md:block">
            <Button
              variant={isBookPage ? 'outline' : 'primary'}
              withArrow={!isBookPage}
              href="/book"
              className="!px-4 !py-2 !min-h-[38px] !text-[13px]"
              onClick={(e) => {
                e.preventDefault();
                handleBookClick();
              }}
            >
              Book a Meeting
            </Button>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#121313] dark:text-[#F4F4F5] hover:bg-black/5 dark:hover:bg-white/10 md:hidden cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-black/[0.08] dark:border-white/[0.08] bg-white/98 dark:bg-[#121313]/98 px-4 py-4 backdrop-blur-xl md:hidden animate-reveal-up"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = !isBookPage && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick(item.href);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-[12px] px-3.5 py-2 text-[15px] font-medium ${
                    isActive
                      ? 'bg-[#EFE8FF] dark:bg-[#251A40] text-[#121313] dark:text-[#F4F4F5]'
                      : 'text-[#121313] dark:text-[#F4F4F5] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="mt-3 border-t border-black/[0.08] dark:border-white/[0.08] pt-3">
              <Button
                variant="primary"
                withArrow
                href="/book"
                className="w-full"
                onClick={(e) => {
                  e.preventDefault();
                  handleBookClick();
                }}
              >
                Book a Meeting
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
