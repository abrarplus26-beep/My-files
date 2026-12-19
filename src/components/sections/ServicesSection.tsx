import { CalendarCheck2, Instagram, PhoneCall } from 'lucide-react';
import { SERVICES_DATA, type ServiceOffering } from '../../data/landingData';

function ServiceIcon({ icon }: { icon: ServiceOffering['icon'] }) {
  if (icon === 'booking') {
    return <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />;
  }
  if (icon === 'voice') {
    return <PhoneCall className="h-4 w-4" aria-hidden="true" />;
  }
  return <Instagram className="h-4 w-4" aria-hidden="true" />;
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-pad scroll-mt-24 border-b border-black/[0.12] dark:border-white/[0.12] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="services-heading"
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F5F5F5] leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3.8vw, 3rem)' }}
            >
              {SERVICES_DATA.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#59595E] dark:text-[#9C9CA3] sm:text-[16px]">
              {SERVICES_DATA.subheading}
            </p>
          </div>
        </div>

        {/* Full-width Editorial Index Rows */}
        <div className="mt-12 border-t border-black/[0.14] dark:border-white/[0.14] divide-y divide-black/[0.14] dark:divide-white/[0.14]">
          {SERVICES_DATA.items.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:gap-10 lg:py-12"
            >
              {/* Index & Title */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                <div className="flex items-center gap-3 text-[#59595E] dark:text-[#9C9CA3]">
                  <span className="font-[family-name:var(--font-mono)] text-[12px] font-medium tabular-nums">
                    {service.index}
                  </span>
                  <span className="h-px w-6 bg-black/20 dark:bg-white/20" aria-hidden="true" />
                  <ServiceIcon icon={service.icon} />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0A0A0A] dark:text-[#F5F5F5] sm:text-[30px]">
                  {service.title}
                </h3>
              </div>

              {/* What it does & What you get */}
              <div className="lg:col-span-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.04em] text-[#59595E] dark:text-[#9C9CA3]">
                    What it does
                  </p>
                  <p className="mt-1.5 text-[15px] leading-[1.65] text-[#0A0A0A] dark:text-[#F5F5F5]">
                    {service.whatItDoes}
                  </p>
                </div>

                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.04em] text-[#59595E] dark:text-[#9C9CA3]">
                    What you get
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.65] text-[#59595E] dark:text-[#9C9CA3] sm:text-[15px]">
                    {service.whatOwnerGets}
                  </p>
                </div>
              </div>

              {/* Minimal Example Note */}
              <div className="lg:col-span-3 flex items-start">
                <div className="w-full border border-black/[0.12] dark:border-white/[0.12] bg-[#F3F3F5] dark:bg-[#141417] p-5">
                  <p className="text-[13px] leading-[1.6] text-[#0A0A0A] dark:text-[#E5E5E7]">
                    {service.example}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
