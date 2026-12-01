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
  onNavigate?: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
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

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 md:gap-8">
        {/* LEFT ZONE: Single glass pill containing circular photo + ABRAR + nav links */}
        <nav
          aria-label="Primary navigation"
          className="glass-pill flex h-14 min-w-0 items-center justify-between gap-4 px-3 sm:px-4 md:h-[60px] md:justify-start md:gap-6 flex-1 md:flex-initial"
        >
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('#home');
            }}
            className="flex shrink-0 items-center gap-2.5 rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)]"
          >
            <span className="h-9 w-9 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--light-blue)] shrink-0">
              <PortraitImage
                eager
                className="h-full w-full"
                imgClassName="h-full w-full"
              />
            </span>
            <span className="font-[family-name:var(--font-display)] text-[16px] font-bold tracking-[0.06em] text-[var(--navy)] whitespace-nowrap shrink-0">
              {SITE_CONFIG.brandName}
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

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
                            const firstItem = dropdownRef.current?.querySelector<HTMLElement>(
                              '[role="menuitem"]',
                            );
                            firstItem?.focus();
                          }, 20);
                        }
                      }}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[var(--light-blue)] text-[var(--navy)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--pale-blue)] hover:text-[var(--navy)]'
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
                      className={`glass-surface absolute left-0 top-[calc(100%+10px)] w-64 p-2 transition-all duration-150 origin-top ${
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
                          className="block rounded-[12px] px-3.5 py-2.5 transition-colors duration-150 hover:bg-[var(--light-blue)] focus-visible:bg-[var(--light-blue)]"
                        >
                          <span className="block font-[family-name:var(--font-display)] text-[14px] font-semibold text-[var(--navy)]">
                            {service.label}
                          </span>
                          <span className="mt-0.5 block text-[12px] text-[var(--text-secondary)]">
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
                  className={`rounded-full px-3.5 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-[var(--light-blue)] text-[var(--navy)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--pale-blue)] hover:text-[var(--navy)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle inside pill */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--navy)] hover:bg-[var(--light-blue)] md:hidden cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* RIGHT ZONE: Primary "Let's Talk" CTA */}
        <div className="hidden shrink-0 md:block">
          <Button
            variant="primary"
            withArrow
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('#contact');
            }}
          >
            Let&apos;s Talk
          </Button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="glass-surface mx-auto mt-3 max-w-[1200px] p-4 md:hidden animate-reveal-up"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              if (item.hasDropdown) {
                return (
                  <div key={item.id} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={`flex min-h-[44px] items-center justify-between rounded-[12px] px-3.5 py-2 text-left text-[15px] font-medium cursor-pointer ${
                        isActive
                          ? 'bg-[var(--light-blue)] text-[var(--navy)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--pale-blue)]'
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
                      <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-[var(--border)] pl-3">
                        {SERVICE_DROPDOWN_ITEMS.map((service) => (
                          <a
                            key={service.id}
                            href={service.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleAnchorClick(service.href);
                            }}
                            className="flex min-h-[40px] items-center rounded-[10px] px-3 py-2 text-[14px] font-medium text-[var(--navy)] hover:bg-[var(--light-blue)]"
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
                      ? 'bg-[var(--light-blue)] text-[var(--navy)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--pale-blue)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="mt-3 pt-3 border-t border-[var(--border)]">
              <Button
                variant="primary"
                withArrow
                href="#contact"
                className="w-full"
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick('#contact');
                }}
              >
                Let&apos;s Talk
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
