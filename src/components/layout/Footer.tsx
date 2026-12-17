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
    <footer className="mt-8 border-t border-black/[0.08] dark:border-white/[0.08] bg-[#F3F4F6] dark:bg-[#16171B] px-4 pb-10 pt-10 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand + Tagline */}
          <div className="max-w-sm">
            <a
              href="/#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-flex items-center font-[family-name:var(--font-display)] text-[17px] font-bold tracking-[0.08em] text-[#121313] dark:text-[#F4F4F5] hover:text-[#6A00F4] dark:hover:text-[#B6FF2E] transition-colors"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-2.5 text-[13px] leading-[1.6] text-[#52525B] dark:text-[#B4B4BD]">
              {CONTACT_LINKS.tagline}
            </p>
          </div>

          {/* Nav Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="text-[13px] font-medium text-[#52525B] dark:text-[#B4B4BD] hover:text-[#121313] dark:hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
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
              className="text-[13px] font-semibold text-[#5B00D6] dark:text-[#B6FF2E] hover:underline transition-colors whitespace-nowrap"
            >
              Book a Meeting
            </a>
          </nav>

          {/* Existing Contact Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-2.5">
            {CONTACT_LINKS.socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target={social.key === 'email' ? undefined : '_blank'}
                rel={social.key === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/12 dark:border-white/12 bg-white dark:bg-[#121313] text-[#121313] dark:text-[#F4F4F5] hover:border-[#B6FF2E] hover:bg-[#B6FF2E] hover:text-[#121313] transition-colors"
              >
                <SocialIcon iconKey={social.key} />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/12 dark:border-white/12 bg-white dark:bg-[#121313] px-3.5 text-[13px] font-medium text-[#121313] dark:text-[#F4F4F5] hover:border-black/30 dark:hover:border-white/30 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright + Discreet Admin Link */}
        <div className="mt-8 flex flex-col gap-3 border-t border-black/[0.08] dark:border-white/[0.08] pt-5 text-[12px] text-[#52525B] dark:text-[#B4B4BD] sm:flex-row sm:items-center sm:justify-between">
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
            className="text-[12px] text-[#52525B] dark:text-[#B4B4BD] hover:text-[#121313] dark:hover:text-[#F4F4F5] transition-colors self-start sm:self-auto"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
