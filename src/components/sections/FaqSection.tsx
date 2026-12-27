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
      className="section-pad scroll-mt-24 border-b border-black/10 dark:border-white/12 bg-[#F5F5F7] dark:bg-[#161617] px-4 sm:px-6 lg:px-8 transition-colors duration-200"
    >
      <div className="w-full">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <h2
              id="faq-heading"
              className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.035em] text-[#1D1D1F] dark:text-[#F5F5F7] leading-[1.06]"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)' }}
            >
              {FAQ_DATA.heading}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[18px]">
              {FAQ_DATA.subheading}
            </p>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-8">
            <div className="rounded-[22px] border border-black/10 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#000000] px-6 sm:px-10 divide-y divide-black/10 dark:divide-white/10">
              {FAQ_DATA.items.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex w-full min-h-[76px] items-center justify-between gap-6 py-6 text-left cursor-pointer transition-opacity hover:opacity-80"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="hidden sm:inline font-[family-name:var(--font-mono)] text-[12px] font-semibold tabular-nums text-[#6E6E73] dark:text-[#A1A1A6]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-[19px] font-bold tracking-[-0.015em] text-[#1D1D1F] dark:text-[#F5F5F7] sm:text-[21px]">
                          {item.question}
                        </span>
                      </div>
                      {isOpen ? (
                        <Minus
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 text-[#1D1D1F] dark:text-[#F5F5F7]"
                        />
                      ) : (
                        <Plus
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0 text-[#6E6E73] dark:text-[#A1A1A6]"
                        />
                      )}
                    </button>

                    {isOpen && (
                      <div
                        id={`${item.id}-panel`}
                        className="animate-accordion pb-7 sm:pl-9 max-w-[68ch] text-[16px] leading-[1.68] text-[#6E6E73] dark:text-[#A1A1A6] sm:text-[18px]"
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
