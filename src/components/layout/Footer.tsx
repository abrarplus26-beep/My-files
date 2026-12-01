import { ArrowUp, Instagram, Linkedin, Mail } from 'lucide-react';
import { FOOTER_DATA } from '../../data/portfolioData';
import { NAV_ITEMS, SITE_CONFIG } from '../../data/siteConfig';
import { PortraitImage } from '../ui/PortraitImage';

function SocialIcon({
  iconKey,
}: {
  iconKey: 'email' | 'linkedin' | 'instagram';
}) {
  if (iconKey === 'email') {
    return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
  if (iconKey === 'linkedin') {
    return <Linkedin className="h-4 w-4" aria-hidden="true" />;
  }
  return <Instagram className="h-4 w-4" aria-hidden="true" />;
}

interface FooterProps {
  onOpenAdmin?: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-8 px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      <div className="glass-surface mx-auto max-w-[1200px] p-6 sm:p-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand + Circular Portrait + Tagline */}
          <div className="max-w-sm">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)]"
            >
              <span className="h-10 w-10 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--light-blue)] shrink-0">
                <PortraitImage className="h-full w-full" imgClassName="h-full w-full" />
              </span>
              <span className="font-[family-name:var(--font-display)] text-[18px] font-bold tracking-[0.06em] text-[var(--navy)]">
                {SITE_CONFIG.brandName}
              </span>
            </a>
            <p className="mt-3 text-[13px] leading-[1.6] text-[var(--text-secondary)]">
              {FOOTER_DATA.tagline}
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
                className="text-[14px] font-medium text-[var(--text-primary)] hover:text-[var(--navy)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-3">
            {FOOTER_DATA.socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target={social.key === 'email' ? undefined : '_blank'}
                rel={social.key === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--white)] text-[var(--navy)] hover:border-[var(--sky)] hover:bg-[var(--light-blue)] transition-colors"
              >
                <SocialIcon iconKey={social.key} />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--white)] px-3.5 text-[13px] font-medium text-[var(--navy)] hover:border-[var(--sky)] hover:bg-[var(--light-blue)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright + Discreet Admin Link */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[var(--border)] pt-5 text-[12px] text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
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
            className="text-[12px] text-[var(--text-secondary)]/80 hover:text-[var(--navy)] transition-colors self-start sm:self-auto"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
