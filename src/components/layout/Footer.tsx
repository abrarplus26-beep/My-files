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
  onOpenBook?: () => void;
  onOpenRealEstate?: () => void;
  onNavigate?: (sectionId: string) => void;
}

export function Footer({
  onOpenAdmin,
  onOpenBook,
  onOpenRealEstate,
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
    <footer className="mt-10 border-t border-black/[0.08] bg-[#f5f5f7] px-4 pb-10 pt-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand + Circular Portrait + Tagline */}
          <div className="max-w-sm">
            <a
              href="/#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="inline-flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1d1f]"
            >
              <span className="h-9 w-9 overflow-hidden rounded-full border border-black/10 bg-white shrink-0">
                <PortraitImage
                  className="h-full w-full"
                  imgClassName="h-full w-full grayscale"
                />
              </span>
              <span className="font-[family-name:var(--font-display)] text-[16px] font-bold tracking-[0.06em] text-[#1d1d1f]">
                {SITE_CONFIG.brandName}
              </span>
            </a>
            <p className="mt-3 text-[13px] leading-[1.6] text-[#6e6e73]">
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
                className="text-[13px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/portfolio/real-estate"
              onClick={(e) => {
                if (onOpenRealEstate) {
                  e.preventDefault();
                  onOpenRealEstate();
                }
              }}
              className="text-[13px] font-medium text-[#6e6e73] hover:text-[#1d1d1f] transition-colors whitespace-nowrap"
            >
              Real Estate
            </a>
            <a
              href="/book"
              onClick={(e) => {
                if (onOpenBook) {
                  e.preventDefault();
                  onOpenBook();
                }
              }}
              className="text-[13px] font-semibold text-[#1d1d1f] hover:opacity-75 transition-opacity whitespace-nowrap"
            >
              Book a Meeting
            </a>
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex flex-wrap items-center gap-2.5">
            {FOOTER_DATA.socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target={social.key === 'email' ? undefined : '_blank'}
                rel={social.key === 'email' ? undefined : 'noopener noreferrer'}
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#1d1d1f] hover:border-black/30 hover:bg-black hover:text-white transition-colors"
              >
                <SocialIcon iconKey={social.key} />
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 text-[13px] font-medium text-[#1d1d1f] hover:border-black/30 hover:bg-black hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright + Discreet Admin Link */}
        <div className="mt-8 flex flex-col gap-3 border-t border-black/[0.08] pt-5 text-[12px] text-[#6e6e73] sm:flex-row sm:items-center sm:justify-between">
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
            className="text-[12px] text-[#6e6e73] hover:text-[#1d1d1f] transition-colors self-start sm:self-auto"
          >
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}

