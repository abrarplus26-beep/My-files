import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import {
  NAV_ITEMS,
  SERVICE_DROPDOWN_ITEMS,
  SITE_CONFIG,
} from '../../data/siteConfig';
import { Button } from '../ui/Button';
import { PortraitImage } from '../ui/PortraitImage';

interface NavbarProps {
  activeSection: string;
  isBookPage?: boolean;
  isRealEstatePage?: boolean;
  onNavigate?: (sectionId: string) => void;
  onOpenBook?: () => void;
}

export function Navbar({
  activeSection,
  isBookPage = false,
  isRealEstatePage = false,
  onNavigate,
  onOpenBook,
}: NavbarProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleOpenServices = () => {
    clearCloseTimeout();
    setServicesOpen(true);
  };

  const handleCloseServicesDelayed = () => {
    clearCloseTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      clearCloseTimeout();
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleAnchorClick = (href: string) => {
    const targetId = href.replace('#', '');
    setServicesOpen(false);
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(targetId);
    }
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookClick = () => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    if (onOpenBook) {
      onOpenBook();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/[0.08] bg-white/80 backdrop-blur-xl backdrop-saturate-[180%]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand lockup (single-line) */}
        <a
          href="/#home"
          onClick={(e) => {
            e.preventDefault();
            handleAnchorClick('#home');
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1d1f]"
        >
          <span className="h-8 w-8 overflow-hidden rounded-full border border-black/10 bg-[#f5f5f7] shrink-0">
            <PortraitImage
              eager
              className="h-full w-full"
              imgClassName="h-full w-full grayscale"
            />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[15px] font-bold tracking-[0.06em] text-[#1d1d1f] whitespace-nowrap shrink-0">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Clean single-line Apple-style text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isRealEstatePage
              ? item.id === 'work'
              : !isBookPage && activeSection === item.id;

            if (item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={handleOpenServices}
                  onMouseLeave={handleCloseServicesDelayed}
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={servicesOpen}
                    aria-controls="services-dropdown-menu"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        setServicesOpen(true);
                        window.setTimeout(() => {
                          const firstItem =
                            dropdownRef.current?.querySelector<HTMLElement>(
                              '[role="menuitem"]',
                            );
                          firstItem?.focus();
                        }, 20);
                      }
                    }}
                    className={`inline-flex items-center gap-1 py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer border-b ${
                      isActive
                        ? 'border-[#1d1d1f] text-[#1d1d1f]'
                        : 'border-transparent text-[#6e6e73] hover:text-[#1d1d1f]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {/* Services Dropdown Panel */}
                  <div
                    id="services-dropdown-menu"
                    role="menu"
                    aria-label="Services submenu"
                    className={`glass-surface absolute left-0 top-[calc(100%+14px)] w-64 p-2 transition-all duration-150 origin-top ${
                      servicesOpen
                        ? 'pointer-events-auto translate-y-0 opacity-100'
                        : 'pointer-events-none -translate-y-1.5 opacity-0'
                    }`}
                  >
                    {SERVICE_DROPDOWN_ITEMS.map((service) => (
                      <a
                        key={service.id}
                        role="menuitem"
                        href={service.href}
                        tabIndex={servicesOpen ? 0 : -1}
                        onClick={(e) => {
                          e.preventDefault();
                          handleAnchorClick(service.href);
                        }}
                        className="block rounded-[12px] px-3.5 py-2.5 transition-colors duration-150 hover:bg-[#f5f5f7] focus-visible:bg-[#f5f5f7]"
                      >
                        <span className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[#1d1d1f]">
                          {service.label}
                        </span>
                        <span className="mt-0.5 block text-[12px] text-[#6e6e73]">
                          {service.summary}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(item.href);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border-b ${
                  isActive
                    ? 'border-[#1d1d1f] text-[#1d1d1f]'
                    : 'border-transparent text-[#6e6e73] hover:text-[#1d1d1f]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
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
              {isBookPage ? 'Booking Page' : 'Book a Meeting'}
            </Button>
          </div>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1d1d1f] hover:bg-[#f5f5f7] md:hidden cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-black/[0.08] bg-white/95 px-4 py-4 backdrop-blur-xl md:hidden animate-reveal-up"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = isRealEstatePage
                ? item.id === 'work'
                : !isBookPage && activeSection === item.id;

              if (item.hasDropdown) {
                return (
                  <div key={item.id} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={`flex min-h-[44px] items-center justify-between rounded-[12px] px-3.5 py-2 text-left text-[15px] font-medium cursor-pointer ${
                        isActive
                          ? 'bg-[#f5f5f7] text-[#1d1d1f]'
                          : 'text-[#1d1d1f] hover:bg-[#f5f5f7]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform duration-150 ${
                          mobileServicesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-black/10 pl-3">
                        {SERVICE_DROPDOWN_ITEMS.map((service) => (
                          <a
                            key={service.id}
                            href={service.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleAnchorClick(service.href);
                            }}
                            className="flex min-h-[40px] items-center rounded-[10px] px-3 py-2 text-[14px] font-medium text-[#1d1d1f] hover:bg-[#f5f5f7]"
                          >
                            {service.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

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
                      ? 'bg-[#f5f5f7] text-[#1d1d1f]'
                      : 'text-[#1d1d1f] hover:bg-[#f5f5f7]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="mt-3 pt-3 border-t border-black/[0.08]">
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

