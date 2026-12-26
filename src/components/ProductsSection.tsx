import React, { useEffect, useRef, useState } from 'react';
import { PRODUCT_CARDS } from '../data/content';
import { ProductCardItem } from '../types';
import { SafeImage } from './SafeImage';

const HEADLINE_WORDS = ['Product', 'and', 'services', 'for', 'circular', 'economy'];

const ProductIcon: React.FC<{ id: ProductCardItem['id'] }> = ({ id }) => {
  if (id === 'solutions') {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="h-full w-full">
        <circle cx="18" cy="18" r="6" stroke="#FFFFFF" strokeWidth="1.6" />
        <path
          d="M18 4V8.5M18 27.5V32M4 18H8.5M27.5 18H32M8.1 8.1L11.3 11.3M24.7 24.7L27.9 27.9M27.9 8.1L24.7 11.3M11.3 24.7L8.1 27.9"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'production') {
    return (
      <svg viewBox="0 0 36 36" fill="none" className="h-full w-full">
        <path
          d="M27.5 14A10.5 10.5 0 0 0 9.6 11.2"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M27.5 9V14.5H22"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 22A10.5 10.5 0 0 0 26.4 24.8"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M8.5 27V21.5H14"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" fill="none" className="h-full w-full">
      <path
        d="M14 6H22M15.5 6V14.2L8.8 25.4C7.9 26.9 9 29 10.8 29H25.2C27 29 28.1 26.9 27.2 25.4L20.5 14.2V6"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M11.6 22H24.4" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
};

export const ProductsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      aria-labelledby="ec-products-title"
      className="relative z-[4] overflow-hidden bg-white px-5 py-20 text-[#0F172A] sm:px-6 lg:py-24"
    >
      <div className="mx-auto flex max-w-[1180px] flex-col items-center">
        {/* Header */}
        <div className="mx-auto max-w-[780px] text-center">
          <h2
            id="ec-products-title"
            className="mb-4 flex flex-wrap justify-center gap-x-[0.28em] gap-y-[0.06em] text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0F172A]"
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <span
                key={word}
                className={`inline-block transition-all duration-700 ${
                  visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                {word}
              </span>
            ))}
          </h2>
          <p
            className={`mx-auto max-w-[640px] text-[15px] font-normal leading-[1.65] text-[#475569] transition-all duration-700 sm:text-[16px] ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
            }`}
            style={{ transitionDelay: '220ms' }}
          >
            Our products and solutions work together to drive innovation, create sustainable impact,
            and build a better world.
          </p>
        </div>

        {/* Center divider */}
        <div
          aria-hidden="true"
          className={`my-10 h-px w-full max-w-[200px] origin-center bg-slate-200 transition-transform duration-700 sm:my-12 ${
            visible ? 'scale-x-100' : 'scale-x-0'
          }`}
          style={{ transitionDelay: '300ms' }}
        />

        {/* Cards Grid */}
        <div className="grid w-full grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {PRODUCT_CARDS.map((card, idx) => (
            <article
              key={card.id}
              className={`group ec-card-group relative flex h-full min-h-[470px] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-6 text-white shadow-[0_12px_32px_rgba(11,59,43,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(11,59,43,0.22)] sm:min-h-[500px] sm:p-7 ${
                card.gradientClass
              } ${visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              style={{
                transitionDelay: visible ? `${idx * 80 + 220}ms` : '0ms',
              }}
            >
              <div className="relative z-10">
                <div className="mb-3.5 flex items-start justify-between gap-4">
                  <h3 className="text-[21px] font-semibold leading-[1.25] tracking-[-0.015em] text-white">
                    {card.titleLines[0]}
                    <br />
                    {card.titleLines[1]}
                  </h3>
                  <div className="h-[34px] w-[34px] shrink-0 opacity-90" aria-hidden="true">
                    <ProductIcon id={card.id} />
                  </div>
                </div>

                <p className="mb-6 text-[14.5px] font-normal leading-[1.6] text-[#CBD5E1]">
                  {card.description}
                </p>

                <div className="mb-7 grid grid-cols-2 gap-4 border-t border-white/20 pt-4.5">
                  {card.stats.map((stat) => (
                    <div key={stat.label}>
                      <p className="mb-1 text-[19px] font-semibold leading-tight text-white tabular-nums">
                        {stat.value}
                      </p>
                      <p className="text-[12.5px] leading-[1.45] text-[#CBD5E1]">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Photo with Stacked Paper Effect */}
              <div className="relative z-10 mt-auto pt-2.5">
                <div className="ec-paper ec-paper--back" aria-hidden="true" />
                <div className="ec-paper ec-paper--mid" aria-hidden="true" />
                <div className="relative z-10 aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/20 bg-[#07261C]/35">
                  <SafeImage
                    src={card.image}
                    alt={card.alt}
                    className="block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackClassName={`bg-gradient-to-br ${card.fallbackBg} text-white text-sm font-semibold`}
                    fallbackText={`${card.titleLines[0]} ${card.titleLines[1]}`}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Button */}
        <div
          className={`mt-12 text-center transition-all duration-700 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
          style={{ transitionDelay: '480ms' }}
        >
          <a
            href="#calculator"
            className="inline-flex items-center justify-center rounded-full border border-[#0B3B2B]/25 bg-white px-8 py-3.5 text-[14.5px] font-semibold text-[#0B3B2B] shadow-[0_4px_14px_rgba(15,23,42,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B3B2B] hover:bg-[#0B3B2B] hover:text-white hover:shadow-[0_10px_24px_rgba(11,59,43,0.16)] active:scale-[0.98]"
          >
            Explore our solutions
          </a>
        </div>
      </div>
    </section>
  );
};
