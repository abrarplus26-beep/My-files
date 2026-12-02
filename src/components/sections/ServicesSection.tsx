import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA, type ServiceItem } from '../../data/portfolioData';

function ServiceIcon({ icon }: { icon: ServiceItem['icon'] }) {
  if (icon === 'web-design') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="15" rx="2.5" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <line x1="9" y1="9" x2="9" y2="19" />
      </svg>
    );
  }

  if (icon === 'ai-automation') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="6" height="6" rx="1.5" />
        <rect x="14" y="14" width="6" height="6" rx="1.5" />
        <path d="M10 7h4a3 3 0 0 1 3 3v4" />
        <path d="M7 10v4a3 3 0 0 0 3 3h4" />
      </svg>
    );
  }

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="4" />
      <line x1="12" y1="20" x2="12" y2="22" />
      <line x1="2" y1="12" x2="4" y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
    </svg>
  );
}

interface ServicesSectionProps {
  onOpenBook: () => void;
}

export function ServicesSection({ onOpenBook }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-2xl">
          <h2
            id="services-heading"
            className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#1d1d1f]"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
          >
            What I Do
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#6e6e73] sm:text-[17px]">
            Focused capabilities designed to sharpen your digital presence and book more qualified conversations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SERVICES_DATA.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              style={{ animationDelay: `${index * 90}ms` }}
              className="animate-reveal-up scroll-mt-28 flex flex-col justify-between rounded-[24px] border border-black/[0.08] bg-white p-7 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)] sm:p-8"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5f5f7] text-[#1d1d1f] border border-black/[0.05]">
                  <ServiceIcon icon={service.icon} />
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-display)] text-[21px] font-bold tracking-[-0.015em] text-[#1d1d1f]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#6e6e73] sm:text-[15px]">
                  {service.description}
                </p>
              </div>

              <div className="mt-7 pt-2">
                <a
                  href="/book"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenBook();
                  }}
                  className="group inline-flex items-center gap-1.5 font-[family-name:var(--font-display)] text-[14px] font-semibold text-[#1d1d1f] hover:opacity-75 transition-opacity whitespace-nowrap"
                >
                  <span>Book a meeting</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-calm)] group-hover:translate-x-1"
                  />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

