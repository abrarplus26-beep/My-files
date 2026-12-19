import { ArrowUp, Instagram, Mail } from 'lucide-react';
import { CONTACT_LINKS, NAV_ITEMS, SITE_CONFIG } from '../../data/siteConfig';

function SocialIcon({
  iconKey,
}: {
  iconKey: 'email' | 'x' | 'instagram';
}) {
  if (iconKey === 'email') {
    return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
  if (iconKey === 'x') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-3.5 w-3.5"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return <Instagram className="h-4 w-4" aria-hidden="true" />;
}

interface FooterProps {
  onOpenAdmin?: () => void;
  onOpenBook?: () => void;
  onNavigate?: (sectionId: string) => void;
}

export function Footer({
  onOpenAdmin,
  onOpenBook,
  onNavigate,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.12] bg-[#000000] text-[#FFFFFF] px-4 pt-14 pb-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand + Tagline */}
          <div className="md:col-span-5 max-w-sm">
            <a
              href="/#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-flex items-center font-[family-name:var(--font-display)] text-[18px] font-semibold tracking-[0.06em] text-[#FFFFFF] transition-opacity hover:text-[#FC5102]"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-3 text-[14px] leading-[1.65] text-white/65">
              {CONTACT_LINKS.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
              Navigation
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col gap-2.5"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className="text-[14px] font-medium text-white/70 hover:text-[#FC5102] transition-colors self-start"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/book"
                onClick={(e) => {
                  if (onOpenBook) {
                    e.preventDefault();
                    onOpenBook();
                  }
                }}
                className="text-[14px] font-semibold text-[#FC5102] hover:underline underline-offset-4 transition-opacity self-start"
              >
                Book a Meeting
              </a>
            </nav>
          </div>

          {/* Connect Column & Top Button */}
          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
                Connect
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {CONTACT_LINKS.socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target={social.key === 'email' ? undefined : '_blank'}
                    rel={social.key === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/15 bg-transparent text-[#FFFFFF] hover:border-[#FC5102] hover:bg-[#FC5102] hover:text-[#FFFFFF] transition-colors"
                  >
                    <SocialIcon iconKey={social.key} />
                  </a>
                ))}

                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Back to top"
                  className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-white/15 bg-transparent px-3.5 text-[13px] font-medium text-[#FFFFFF] hover:border-[#FC5102] hover:text-[#FC5102] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Top</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Discreet Admin Link */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.12] pt-6 text-[12px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {SITE_CONFIG.fullName}. All rights reserved.
          </p>

          <a
            href="/admin"
            onClick={(e) => {
              if (onOpenAdmin) {
                e.preventDefault();
                onOpenAdmin();
              }
            }}
            className="text-[12px] text-white/55 hover:text-[#FC5102] transition-colors self-start sm:self-auto"
          >
            Admin
          </a>
        </div>

        {/* Signature Oversized Operator.X Bottom Brand Lockup */}
        <div className="mt-10 overflow-hidden border-t border-white/[0.08] pt-6">
          <div className="animate-reveal-up">
            <p
              aria-hidden="true"
              className="font-[family-name:var(--font-display)] font-bold uppercase tracking-[-0.04em] text-[#FFFFFF] leading-[0.88] select-none"
              style={{ fontSize: 'clamp(3.25rem, 13vw, 11rem)' }}
            >
              abrar<span className="text-[#FC5102]">.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
