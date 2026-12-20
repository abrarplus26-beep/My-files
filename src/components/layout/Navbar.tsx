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
    <header className="sticky top-0 z-40 w-full border-b border-[#111111]/[0.1] dark:border-white/[0.1] bg-[#EFEFF0]/85 dark:bg-[#0C0C0E]/82 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Circular Profile Picture + Wordmark */}
        <a
          href="/#home"
          onClick={(e) => {
            e.preventDefault();
            handleAnchorClick('#home');
          }}
          className="group inline-flex items-center gap-2.5 font-[family-name:var(--font-display)] text-[17px] font-bold tracking-[-0.02em] text-[#111111] dark:text-[#F5F5F3] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#111111]/15 dark:border-white/20 bg-[#ECECEA] dark:bg-[#1E1E22]">
            {avatarError ? (
              <User
                className="h-4 w-4 text-[#111111] dark:text-[#F5F5F3]"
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

        {/* Zone 2: Minimal Airfolio Navigation Links */}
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
                className={`py-1 text-[13px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 border-b ${
                  isActive
                    ? 'border-[#0071E3] dark:border-[#2997FF] text-[#111111] dark:text-[#F5F5F3]'
                    : 'border-transparent text-[#6B6B6B] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-[#F5F5F3]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={!isDark}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/15 dark:border-white/15 bg-[#FFFFFF]/70 dark:bg-[#141417]/80 text-[#111111] dark:text-[#F5F5F3] hover:border-[#0071E3] hover:text-[#0071E3] dark:hover:border-[#2997FF] dark:hover:text-[#2997FF] transition-colors cursor-pointer shrink-0"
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
              className="!px-4 !py-1.5 !min-h-[36px] !text-[13px]"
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/15 dark:border-white/15 text-[#111111] dark:text-[#F5F5F3] hover:border-[#0071E3] md:hidden cursor-pointer shrink-0"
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
          className="border-t border-[#111111]/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#0C0C0E] px-4 py-4 md:hidden animate-reveal-up"
        >
          <div className="mx-auto flex max-w-[1280px] flex-col">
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
                  className={`flex min-h-[46px] items-center justify-between border-b border-[#111111]/[0.08] dark:border-white/[0.08] px-2 text-[15px] font-medium ${
                    isActive
                      ? 'text-[#0071E3] dark:text-[#2997FF]'
                      : 'text-[#111111] dark:text-[#F5F5F3]/85'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#0071E3] dark:text-[#2997FF]">
                      Current
                    </span>
                  )}
                </a>
              );
            })}

            <div className="mt-4">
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
