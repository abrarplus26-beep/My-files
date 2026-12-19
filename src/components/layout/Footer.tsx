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
    <footer className="mt-8 border-t border-black/[0.12] dark:border-white/[0.12] bg-[#FAFAFA] dark:bg-[#0A0A0A] px-4 pb-10 pt-12 sm:px-6 lg:px-10 transition-colors duration-200">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand + Tagline */}
          <div className="max-w-sm">
            <a
              href="/#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-flex items-center font-[family-name:var(--font-display)] text-[17px] font-bold tracking-[0.06em] text-[#0A0A0A] dark:text-[#F5F5F5] transition-opacity hover:opacity-75"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-2.5 text-[13px] leading-[1.6] text-[#59595E] dark:text-[#9C9CA3]">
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
                className="text-[13px] font-medium text-[#59595E] dark:text-[#9C9CA3] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] transition-colors whitespace-nowrap"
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
              className="text-[13px] font-semibold text-[#0A0A0A] dark:text-[#F5F5F5] underline underline-offset-4 transition-opacity hover:opacity-75 whitespace-nowrap"
            >
              Book a Meeting
            </a>
          </nav>

          {/* Contact Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-2">
            {CONTACT_LINKS.socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target={social.key === 'email' ? undefined : '_blank'}
                rel={social.key === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-black/15 dark:border-white/15 bg-transparent text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:hover:bg-[#F5F5F5] dark:hover:text-[#0A0A0A] transition-colors"
              >
                <SocialIcon iconKey={social.key} />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-black/15 dark:border-white/15 bg-transparent px-3.5 text-[13px] font-medium text-[#0A0A0A] dark:text-[#F5F5F5] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright + Discreet Admin Link */}
        <div className="mt-10 flex flex-col gap-3 border-t border-black/[0.1] dark:border-white/[0.1] pt-6 text-[12px] text-[#59595E] dark:text-[#9C9CA3] sm:flex-row sm:items-center sm:justify-between">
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
            className="text-[12px] text-[#59595E] dark:text-[#9C9CA3] hover:text-[#0A0A0A] dark:hover:text-[#F5F5F5] transition-colors self-start sm:self-auto"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
