import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_DATA } from '../../data/landingData';
import { Reveal } from '../ui/Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-pad scroll-mt-24 border-b border-white/[0.12] bg-[#000000] text-[#FFFFFF] px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className="font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.06em] text-[#FC5102]">
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-[family-name:var(--font-display)] font-bold tracking-[-0.03em] text-[#FFFFFF] leading-[1.06]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              {FAQ_DATA.heading}
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-white/65 sm:text-[16px]">
              {FAQ_DATA.subheading}
            </p>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-8">
            <div className="border-t border-white/[0.14] divide-y divide-white/[0.14]">
              {FAQ_DATA.items.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full min-h-[68px] items-center justify-between gap-6 py-5 text-left cursor-pointer transition-opacity hover:opacity-85"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="hidden sm:inline font-[family-name:var(--font-mono)] text-[11px] font-semibold tabular-nums text-[#FC5102]">
                          ({String(idx + 1).padStart(2, '0')})
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-[17px] font-semibold tracking-[-0.01em] text-[#FFFFFF] sm:text-[19px]">
                          {item.question}
                        </span>
                      </div>
                      {isOpen ? (
                        <Minus
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-[#FC5102]"
                        />
                      ) : (
                        <Plus
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-white/65"
                        />
                      )}
                    </button>

                    {isOpen && (
                      <div
                        id={`${item.id}-panel`}
                        className="animate-accordion pb-6 sm:pl-11 max-w-[66ch] text-[14px] leading-[1.7] text-white/75 sm:text-[15px]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
