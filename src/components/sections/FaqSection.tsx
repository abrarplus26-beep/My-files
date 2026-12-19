import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_DATA } from '../../data/landingData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-pad scroll-mt-24 border-b border-black/[0.12] dark:border-white/[0.12] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F5F5F5] leading-[1.08]"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)' }}
            >
              {FAQ_DATA.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#59595E] dark:text-[#9C9CA3] sm:text-[16px]">
              {FAQ_DATA.subheading}
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-black/[0.14] dark:border-white/[0.14] divide-y divide-black/[0.14] dark:divide-white/[0.14]">
            {FAQ_DATA.items.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full min-h-[68px] items-center justify-between gap-6 py-5 text-left cursor-pointer transition-opacity hover:opacity-80"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="hidden sm:inline font-[family-name:var(--font-mono)] text-[11px] font-medium tabular-nums text-[#59595E] dark:text-[#9C9CA3]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-[-0.01em] text-[#0A0A0A] dark:text-[#F5F5F5] sm:text-[19px]">
                        {item.question}
                      </span>
                    </div>
                    {isOpen ? (
                      <Minus
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#0A0A0A] dark:text-[#F5F5F5]"
                      />
                    ) : (
                      <Plus
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#59595E] dark:text-[#9C9CA3]"
                      />
                    )}
                  </button>

                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      className="pb-6 sm:pl-9 max-w-[66ch] text-[14px] leading-[1.7] text-[#59595E] dark:text-[#9C9CA3] sm:text-[15px]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
