import { CalendarCheck2, Instagram, PhoneCall } from 'lucide-react';
import { SERVICES_DATA, type ServiceOffering } from '../../data/landingData';

function ServiceIcon({ icon }: { icon: ServiceOffering['icon'] }) {
  if (icon === 'booking') {
    return <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />;
  }
  if (icon === 'voice') {
    return <PhoneCall className="h-5 w-5" aria-hidden="true" />;
  }
  return <Instagram className="h-5 w-5" aria-hidden="true" />;
}

export function ServicesSection() {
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
            className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#121313] dark:text-[#F4F4F5]"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
          >
            {SERVICES_DATA.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#B4B4BD] sm:text-[17px]">
            {SERVICES_DATA.subheading}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES_DATA.items.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="flex flex-col justify-between rounded-[24px] border border-black/[0.09] dark:border-white/10 bg-white dark:bg-[#18191E] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6A00F4] text-white">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className="font-mono text-[12px] font-semibold tabular-nums text-[#52525B] dark:text-[#B4B4BD]">
                    {service.index}
                  </span>
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-display)] text-[21px] font-bold tracking-[-0.015em] text-[#121313] dark:text-[#F4F4F5]">
                  {service.title}
                </h3>

                <div className="mt-4 space-y-4">
                  <div>
                    <p className="text-[12px] font-semibold text-[#5B00D6] dark:text-[#B6FF2E]">
                      What it does
                    </p>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#121313] dark:text-[#F4F4F5]">
                      {service.whatItDoes}
                    </p>
                  </div>

                  <div>
                    <p className="text-[12px] font-semibold text-[#5B00D6] dark:text-[#B6FF2E]">
                      What you get
                    </p>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#52525B] dark:text-[#B4B4BD]">
                      {service.whatOwnerGets}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-[16px] bg-[#6A00F4] p-4 text-white">
                <p className="text-[13px] leading-[1.55] text-white">
                  {service.example}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
