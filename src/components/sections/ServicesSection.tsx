import { Code2, Layout, RefreshCw } from 'lucide-react';
import { SERVICES_DATA, type ServiceOffering } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';

function ServiceIcon({ icon }: { icon: ServiceOffering['icon'] }) {
  if (icon === 'design') {
    return <Layout className="h-4 w-4 text-[#FC5102]" aria-hidden="true" />;
  }
  if (icon === 'build') {
    return <Code2 className="h-4 w-4 text-[#FC5102]" aria-hidden="true" />;
  }
  return <RefreshCw className="h-4 w-4 text-[#FC5102]" aria-hidden="true" />;
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-pad scroll-mt-24 border-b border-black/[0.12] bg-[#FFFFFF] text-[#0D0D0D] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
                Services
              </p>
              <h2
                id="services-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0D0D0D] leading-[1.06]"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
              >
                {SERVICES_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#52525B] sm:text-[16px]">
                {SERVICES_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Operator.X-inspired Editorial Service Rows */}
        <div className="mt-12 border-t border-black/[0.12] divide-y divide-black/[0.12]">
          {SERVICES_DATA.items.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 90}>
              <article
                id={service.id}
                className="group grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:gap-10 lg:py-12"
              >
                {/* Index & Display Title */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-[12px] font-semibold tabular-nums text-[#FC5102]">
                      ({service.index})
                    </span>
                    <span className="h-px w-6 bg-black/20 transition-all duration-200 group-hover:w-10 group-hover:bg-[#FC5102]" aria-hidden="true" />
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0D0D0D] sm:text-[32px]">
                    {service.title}
                  </h3>
                </div>

                {/* What it does & What you get */}
                <div className="lg:col-span-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.05em] text-[#52525B]">
                      What it does
                    </p>
                    <p className="mt-1.5 text-[15px] leading-[1.65] text-[#0D0D0D]">
                      {service.whatItDoes}
                    </p>
                  </div>

                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.05em] text-[#52525B]">
                      What you get
                    </p>
                    <p className="mt-1.5 text-[14px] leading-[1.65] text-[#52525B] sm:text-[15px]">
                      {service.whatOwnerGets}
                    </p>
                  </div>
                </div>

                {/* Contrast Dark Example Card (#0D0D0D) */}
                <div className="lg:col-span-3 flex items-start">
                  <div className="w-full rounded-[4px] bg-[#0D0D0D] p-5 text-[#FFFFFF] transition-transform duration-200 ease-[var(--ease-calm)] motion-safe:group-hover:-translate-y-1">
                    <span className="block font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.06em] text-[#FC5102]">
                      In Action
                    </span>
                    <p className="mt-2 text-[13px] leading-[1.6] text-white/85">
                      {service.example}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
