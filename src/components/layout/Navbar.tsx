import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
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
  const [logoError, setLogoError] = useState(false);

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
    <header className="sticky top-0 z-40 w-full border-b border-black/10 dark:border-white/12 bg-[#FFFFFF]/82 dark:bg-[#000000]/82 backdrop-blur-xl transition-colors duration-200">
      <div className="flex h-[72px] w-full items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Uploaded abrar1 Logo */}
        <a
          href="/#home"
          onClick={(e) => {
            e.preventDefault();
            handleAnchorClick('#home');
          }}
          aria-label="abrar1 Home"
          className="inline-flex items-center shrink-0 transition-opacity hover:opacity-75"
        >
          {logoError ? (
            <span className="font-[family-name:var(--font-display)] text-[22px] font-extrabold tracking-[-0.03em] text-[#1D1D1F] dark:text-[#F5F5F7] whitespace-nowrap">
              abrar1
            </span>
          ) : (
            <img
              src={SITE_CONFIG.logoSrc}
              alt="abrar1"
              loading="eager"
              decoding="async"
              onError={() => setLogoError(true)}
              className="h-7 sm:h-8 w-auto object-contain invert mix-blend-multiply dark:invert-0 dark:mix-blend-screen"
            />
          )}
        </a>

        {/* Zone 2: Bigger, Bolder Monochrome Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:gap-9 md:flex"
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
                className={`py-1.5 font-[family-name:var(--font-display)] text-[15px] lg:text-[16px] font-bold tracking-[-0.015em] whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 ${
                  isActive
                    ? 'border-[#000000] dark:border-[#FFFFFF] text-[#000000] dark:text-[#FFFFFF]'
                    : 'border-transparent text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#000000] dark:hover:text-[#FFFFFF]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={!isDark}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 dark:border-white/20 bg-[#F5F5F7] dark:bg-[#161617] text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#000000] dark:hover:border-[#FFFFFF] transition-colors cursor-pointer shrink-0"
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
              href="/#contact"
              className="!px-5 !py-2 !min-h-[42px] !text-[15px] !font-bold"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 dark:border-white/20 text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#000000] dark:hover:border-[#FFFFFF] md:hidden cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-black/10 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#000000] px-4 py-5 md:hidden animate-reveal-up"
        >
          <div className="flex w-full flex-col">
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
                  className={`flex min-h-[50px] items-center justify-between border-b border-black/10 dark:border-white/10 px-2 font-[family-name:var(--font-display)] text-[17px] font-bold ${
                    isActive
                      ? 'text-[#000000] dark:text-[#FFFFFF]'
                      : 'text-[#6E6E73] dark:text-[#A1A1A6]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="font-[family-name:var(--font-mono)] text-[12px] text-[#1D1D1F] dark:text-[#F5F5F7]">
                      Current
                    </span>
                  )}
                </a>
              );
            })}

            <div className="mt-5">
              <Button
                variant="primary"
                withArrow
                href="/#contact"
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
