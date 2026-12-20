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
      className="section-pad scroll-mt-24 border-b border-[#111111]/10 dark:border-white/10 bg-[#FFFFFF] dark:bg-[#0C0C0E] px-4 sm:px-6 lg:px-10 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-[12px] font-medium tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
                (Services)
              </p>
              <h2
                id="services-heading"
                className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#111111] dark:text-[#F5F5F3] leading-[1.08]"
                style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.95rem)' }}
              >
                {SERVICES_DATA.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15px] leading-[1.65] text-[#6B6B6B] dark:text-[#A1A1AA] sm:text-[16px]">
                {SERVICES_DATA.subheading}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Airfolio Bento-Style Service Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES_DATA.items.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 90} className="h-full">
              <article
                id={service.id}
                className="group flex h-full flex-col justify-between rounded-[14px] border border-[#111111]/12 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#141417] p-7 sm:p-8 shadow-[0_2px_10px_rgba(17,17,17,0.03)] transition-all duration-200 ease-[var(--ease-calm)] hover:-translate-y-1 hover:border-[#0071E3]/60 dark:hover:border-[#2997FF]/60 hover:shadow-[0_18px_36px_rgba(17,17,17,0.07)] dark:hover:shadow-[0_20px_42px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#ECECEA] dark:bg-[#1E1E22] text-[#111111] dark:text-[#F5F5F3] transition-colors group-hover:bg-[#0071E3] group-hover:text-white dark:group-hover:bg-[#2997FF] dark:group-hover:text-[#0C0C0E]">
                      <ServiceIcon icon={service.icon} />
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[12px] font-semibold tabular-nums text-[#6B6B6B] dark:text-[#A1A1AA]">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-[24px] font-bold leading-[1.18] tracking-[-0.025em] text-[#111111] dark:text-[#F5F5F3]">
                    {service.title}
                  </h3>

                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.04em] text-[#0071E3] dark:text-[#2997FF]">
                        What it does
                      </p>
                      <p className="mt-1 text-[14px] leading-[1.65] text-[#111111] dark:text-[#F5F5F3]/90 sm:text-[15px]">
                        {service.whatItDoes}
                      </p>
                    </div>

                    <div>
                      <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.04em] text-[#6B6B6B] dark:text-[#A1A1AA]">
                        What you get
                      </p>
                      <p className="mt-1 text-[14px] leading-[1.65] text-[#6B6B6B] dark:text-[#A1A1AA]">
                        {service.whatOwnerGets}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Inner Tonal Example Strip */}
                <div className="mt-7 rounded-[10px] border border-[#111111]/[0.08] dark:border-white/[0.08] bg-[#ECECEA] dark:bg-[#1A1A1E] p-4">
                  <p className="text-[13px] leading-[1.6] text-[#111111] dark:text-[#E4E4E7]">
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
