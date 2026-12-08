import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '../../data/landingData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_DATA.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-pad scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[900px]">
        <div className="max-w-2xl">
          <h2
            id="faq-heading"
            className="font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] text-[#F4F4F5]"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)' }}
          >
            {FAQ_DATA.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#B4B4BD] sm:text-[17px]">
            {FAQ_DATA.subheading}
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_DATA.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-[20px] border transition-colors ${
                  isOpen
                    ? 'border-[#6A00F4]/70 bg-[#1B1926]'
                    : 'border-white/10 bg-[#18191E] hover:border-white/20'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full min-h-[56px] items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer sm:px-6"
                >
                  <span className="font-[family-name:var(--font-display)] text-[16px] font-semibold text-[#F4F4F5] sm:text-[17px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-[#B4B4BD] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#B6FF2E]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="border-t border-white/[0.08] px-5 pb-5 pt-4 text-[14px] leading-[1.7] text-[#B4B4BD] sm:px-6 sm:text-[15px]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
