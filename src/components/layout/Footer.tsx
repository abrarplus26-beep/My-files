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
    <footer className="border-t border-[#111111]/10 dark:border-white/10 bg-[#ECECEA] dark:bg-[#141417] text-[#111111] dark:text-[#F5F5F3] px-4 pt-14 pb-10 sm:px-6 lg:px-10 transition-colors duration-200">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-12">
          {/* Column 1: Brand + Tagline */}
          <div className="md:col-span-5 max-w-sm">
            <a
              href="/#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-flex items-center font-[family-name:var(--font-display)] text-[19px] font-bold tracking-[-0.02em] text-[#111111] dark:text-[#F5F5F3] transition-colors hover:text-[#0071E3] dark:hover:text-[#2997FF]"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="mt-3 text-[14px] leading-[1.65] text-[#6B6B6B] dark:text-[#A1A1AA]">
              {CONTACT_LINKS.tagline}
            </p>
          </div>

          {/* Column 2: Menu */}
          <div className="md:col-span-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#0071E3] dark:text-[#2997FF]">
              Menu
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
                  className="text-[14px] font-medium text-[#6B6B6B] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-[#F5F5F3] transition-colors self-start"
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
                className="text-[14px] font-semibold text-[#0071E3] dark:text-[#2997FF] hover:underline underline-offset-4 transition-opacity self-start"
              >
                Book a Meeting
              </a>
            </nav>
          </div>

          {/* Column 3: Socials & Direct Email */}
          <div className="md:col-span-2">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#0071E3] dark:text-[#2997FF]">
              Socials
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {CONTACT_LINKS.socials.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target={social.key === 'email' ? undefined : '_blank'}
                  rel={social.key === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/15 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#0C0C0E] text-[#111111] dark:text-[#F5F5F3] hover:border-[#0071E3] hover:bg-[#0071E3] hover:text-white dark:hover:border-[#2997FF] dark:hover:bg-[#2997FF] dark:hover:text-[#0C0C0E] transition-colors"
                >
                  <SocialIcon iconKey={social.key} />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="mt-4 block text-[13px] font-medium text-[#6B6B6B] dark:text-[#A1A1AA] hover:text-[#111111] dark:hover:text-[#F5F5F3] transition-colors"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>

          {/* Column 4: Back to Top */}
          <div className="md:col-span-2 flex flex-col justify-between gap-4 md:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#111111]/15 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#0C0C0E] px-4 text-[13px] font-medium text-[#111111] dark:text-[#F5F5F3] hover:border-[#0071E3] hover:text-[#0071E3] dark:hover:border-[#2997FF] dark:hover:text-[#2997FF] transition-colors cursor-pointer whitespace-nowrap self-start md:self-end"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright + Discreet Admin Link */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#111111]/10 dark:border-white/10 pt-6 text-[12px] text-[#6B6B6B] dark:text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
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
            className="text-[12px] text-[#6B6B6B] dark:text-[#A1A1AA] hover:text-[#0071E3] dark:hover:text-[#2997FF] transition-colors self-start sm:self-auto"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
