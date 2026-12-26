import React, { useEffect, useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import { NEWS_ITEMS } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { NewsItem } from '../types';
import { SafeImage } from './SafeImage';

export const NewsSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);
  const header = useReveal<HTMLDivElement>(0.18);
  const grid = useReveal<HTMLDivElement>(0.08);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="news"
      aria-label="Enercyle News"
      className="relative z-[4] border-t border-slate-200/80 bg-[#F8FAFC] px-5 py-20 text-[#0F172A] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-[1180px]">
        <div ref={header.ref} className="mb-12 text-center">
          <h2
            className={`reveal-up text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0F172A] ${
              header.visible ? 'is-visible' : ''
            }`}
          >
            Latest Updates
          </h2>
        </div>

        <div
          ref={grid.ref}
          className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {NEWS_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className={`group reveal-up flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#165B43]/30 hover:shadow-[0_14px_32px_rgba(11,59,43,0.09)] ${
                grid.visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: grid.visible ? `${Math.min(idx, 5) * 55}ms` : '0ms' }}
            >
              <div className="relative h-[188px] w-full overflow-hidden bg-gradient-to-br from-[#07261C] to-[#165B43]">
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  fallbackClassName="bg-gradient-to-br from-[#07261C] to-[#165B43] text-white/90 text-xs font-semibold"
                  fallbackText={item.caption}
                />
                <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#07261C]/80 via-[#07261C]/15 to-transparent p-4 text-right">
                  <span className="max-w-[72%] text-[13px] font-semibold leading-snug text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
                    {item.caption}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="mb-2.5 text-[12px] font-medium tracking-wide text-[#475569]">
                  <span>{item.badge}</span>
                  <span className="mx-1.5 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span>{item.date}</span>
                </p>

                <h3 className="mb-2.5 text-[17px] font-semibold leading-[1.35] tracking-[-0.01em] text-[#0F172A]">
                  {item.title}
                </h3>

                <p className="mb-5 line-clamp-2 flex-1 text-[14.5px] leading-[1.6] text-[#475569]">
                  {item.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="inline-flex cursor-pointer items-center gap-1 self-start rounded-full bg-[#0B3B2B] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:gap-2 hover:bg-[#165B43] active:scale-[0.98]"
                >
                  <span>Read more</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07261C]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ec-news-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-[#07261C] to-[#165B43]">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                loading="eager"
                className="h-full w-full object-cover"
                fallbackClassName="bg-gradient-to-br from-[#07261C] to-[#165B43] text-white text-sm font-semibold"
                fallbackText={selectedItem.caption}
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close detail"
                className="absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-black/75 active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <p className="mb-2 text-xs font-semibold text-[#165B43]">
                <span>{selectedItem.badge}</span>
                <span className="mx-1.5 text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-[#475569]">{selectedItem.date}</span>
              </p>

              <h3
                id="ec-news-modal-title"
                className="mb-3 text-xl font-bold leading-snug tracking-[-0.015em] text-[#0F172A]"
              >
                {selectedItem.title}
              </h3>

              <p className="mb-6 text-[15px] leading-[1.65] text-[#475569]">
                {selectedItem.details}
              </p>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="cursor-pointer rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] active:scale-[0.98]"
                >
                  Close
                </button>
                <a
                  href="#contact"
                  onClick={() => setSelectedItem(null)}
                  className="rounded-full bg-[#0B3B2B] px-5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#165B43] active:scale-[0.98]"
                >
                  Contact Team
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
