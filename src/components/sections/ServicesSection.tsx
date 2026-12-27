import { Code2, Layout, RefreshCw } from 'lucide-react';
import { SERVICES_DATA, type ServiceOffering } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';

function ServiceIcon({ icon }: { icon: ServiceOffering['icon'] }) {
  if (icon === 'design') {
    return <Layout className="h-5 w-5" aria-hidden="true" />;
  }
  if (icon === 'build') {
    return <Code2 className="h-5 w-5" aria-hidden="true" />;
  }
  return <RefreshCw className="h-5 w-5" aria-hidden="true" />;
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-pad scroll-mt-24 border-b border-black/10 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#000000] px-4 sm:px-6 lg:px-8 transition-colors duration-200"
    >
      <div className="w-full">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                id="services-heading"
                className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.06]"
                style={{ fontSize: 'clamp(2.2rem, 4.1vw, 3.5rem)' }}
              >
                {SERVICES_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[17px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[19px]">
                {SERVICES_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Full-Width Monochrome Apple Service Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES_DATA.items.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 90} className="h-full">
              <article
                id={service.id}
                className="group flex h-full flex-col justify-between rounded-[22px] border border-black/10 dark:border-white/12 bg-[#F5F5F7] dark:bg-[#161617] p-7 sm:p-9 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all duration-200 ease-[var(--ease-calm)] hover:-translate-y-1 hover:border-black/30 dark:hover:border-white/30 hover:shadow-[0_18px_36px_rgba(0,0,0,0.07)] dark:hover:shadow-[0_20px_42px_rgba(0,0,0,0.55)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#FFFFFF] dark:bg-[#242426] text-[#1D1D1F] dark:text-[#F5F5F7] transition-colors group-hover:bg-[#000000] group-hover:text-white dark:group-hover:bg-[#FFFFFF] dark:group-hover:text-[#000000]">
                      <ServiceIcon icon={service.icon} />
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[13px] font-semibold tabular-nums text-[#6E6E73] dark:text-[#A1A1A6]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-[26px] sm:text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                    {service.title}
                  </h3>

                  <div className="mt-6 space-y-5">
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#1D1D1F] dark:text-[#F5F5F7]">
                        What it does
                      </p>
                      <p className="mt-1.5 text-[16px] leading-[1.6] text-[#1D1D1F]/90 dark:text-[#F5F5F7]/90 sm:text-[17px]">
                        {service.whatItDoes}
                      </p>
                    </div>

                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#6E6E73] dark:text-[#A1A1A6]">
                        What you get
                      </p>
                      <p className="mt-1.5 text-[16px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[17px]">
                        {service.whatOwnerGets}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Inner Tonal Example Strip */}
                <div className="mt-7 rounded-[14px] border border-black/[0.08] dark:border-white/[0.08] bg-[#FFFFFF] dark:bg-[#000000] p-5">
                  <p className="text-[15px] leading-[1.6] text-[#1D1D1F] dark:text-[#F5F5F7]/90 sm:text-[16px]">
                    {service.example}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
