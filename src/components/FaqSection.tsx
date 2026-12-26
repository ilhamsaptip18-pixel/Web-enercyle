import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';
import { useReveal } from '../hooks/useReveal';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const header = useReveal<HTMLElement>(0.18);
  const list = useReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="faq"
      aria-labelledby="ec-faq-heading"
      className="relative z-[4] border-t border-slate-200/80 bg-[#F8FAFC] px-5 py-20 text-[#0F172A] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-[920px]">
        <header ref={header.ref} className="mb-12 text-center">
          <h2
            id="ec-faq-heading"
            className={`reveal-up text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0F172A] ${
              header.visible ? 'is-visible' : ''
            }`}
          >
            Frequently Asked Questions
          </h2>
        </header>

        <div ref={list.ref} className="flex flex-col gap-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.number}
                className={`reveal-up overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                  list.visible ? 'is-visible' : ''
                } ${
                  isOpen
                    ? 'border-[#165B43] shadow-[0_10px_28px_rgba(11,59,43,0.08)]'
                    : 'border-slate-200/80 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:border-[#165B43]/35'
                }`}
                style={{ transitionDelay: list.visible ? `${idx * 45}ms` : '0ms' }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`ec-faq-panel-${item.number}`}
                  className="flex w-full cursor-pointer items-center gap-3.5 px-5 py-5 text-left text-[#0F172A] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#165B43] sm:gap-4.5 sm:px-6.5 sm:py-5.5"
                >
                  <span className="min-w-[26px] shrink-0 text-[13px] font-bold tracking-[0.04em] text-[#165B43] tabular-nums">
                    {item.number}
                  </span>
                  <span className="flex-1 text-[15px] font-semibold leading-[1.45] text-[#0F172A] sm:text-[16px]">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#165B43]' : 'text-[#475569]'
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`ec-faq-panel-${item.number}`}
                    role="region"
                    className="px-5 pb-5 pl-[54px] sm:px-6.5 sm:pb-6 sm:pl-[70px]"
                  >
                    <p className="max-w-[65ch] text-[15px] leading-[1.68] text-[#475569]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-[15px] text-[#475569]">
          Have other questions?{' '}
          <a
            href="#contact"
            className="border-b border-[#165B43]/40 pb-0.5 font-semibold text-[#0B3B2B] transition-colors hover:border-[#0B3B2B] hover:text-[#165B43]"
          >
            Contact our team
          </a>
        </p>
      </div>
    </section>
  );
};
