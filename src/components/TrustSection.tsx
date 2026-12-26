import React from 'react';
import { BRAND_ASSETS, PARTNERS } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

export const TrustSection: React.FC = () => {
  const mission = useReveal<HTMLDivElement>(0.18);
  const about = useReveal<HTMLDivElement>(0.18);

  return (
    <section className="trust-section" id="trust">
      <div className="mx-auto max-w-[1180px] px-5 pb-20 pt-10 sm:px-8 md:px-12 lg:pb-24 lg:pt-14">
        {/* Mission Header */}
        <div
          ref={mission.ref}
          className="grid grid-cols-1 items-end gap-8 border-b border-slate-200/80 pb-12 md:grid-cols-[1fr_340px] md:gap-12 md:pb-14"
        >
          <h2
            className={`reveal-up font-display text-[clamp(32px,4vw,52px)] font-bold leading-[1.12] tracking-[-0.025em] text-[#0F172A] ${
              mission.visible ? 'is-visible' : ''
            }`}
          >
            <span className="block">Building A</span>
            <span className="block">Better Earth</span>
            <span className="block">Through</span>
            <span className="block text-[#165B43]">Circular Energy</span>
          </h2>
          <p
            className={`reveal-up max-w-[65ch] text-[15px] leading-[1.68] text-[#475569] sm:text-[15.5px] ${
              mission.visible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '90ms' }}
          >
            We transform agricultural residues into value-added products, including high-calorie
            biocoal comparable to Grade B coal and Coffriendly, a high-antioxidant coffee crafted
            from salak seeds.
          </p>
        </div>

        {/* About Us Split */}
        <div
          id="about"
          ref={about.ref}
          className="grid grid-cols-1 items-center gap-10 border-b border-slate-200/80 py-14 md:grid-cols-[1fr_1.1fr] md:gap-16 md:py-20"
        >
          <div
            className={`reveal-up aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] shadow-[0_14px_36px_rgba(15,23,42,0.08)] ${
              about.visible ? 'is-visible' : ''
            }`}
          >
            <SafeImage
              src={BRAND_ASSETS.aboutImage}
              alt="Enercyle agricultural waste transformation"
              loading="eager"
              className="block h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              fallbackClassName="bg-gradient-to-br from-[#0B3B2B] to-[#165B43] text-white"
              fallbackText="Enercyle Circular Innovation"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h3
              className={`reveal-up font-display text-[clamp(26px,3.2vw,38px)] font-bold leading-[1.16] tracking-[-0.02em] text-[#0F172A] ${
                about.visible ? 'is-visible' : ''
              }`}
            >
              About Us
            </h3>
            <p
              className={`reveal-up max-w-[540px] text-[15.5px] leading-[1.7] text-[#475569] sm:text-[16px] ${
                about.visible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              Enercyle is a climate-tech startup transforming agricultural and agro-industrial waste
              into valuable, sustainable products through circular economy innovation.
            </p>
          </div>
        </div>

        {/* Partner / Ecosystem Marquee */}
        <div className="pt-14 md:pt-16">
          <p className="mb-8 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#475569]">
            Partners &amp; Ecosystem
          </p>
          <div className="marquee-viewport">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
                  aria-hidden={dup === 1 ? 'true' : undefined}
                >
                  {PARTNERS.map((partner, idx) => (
                    <div
                      key={`${dup}-${idx}`}
                      className="flex h-16 w-[148px] shrink-0 select-none items-center justify-center opacity-85 transition-opacity duration-200 hover:opacity-100 sm:w-[160px]"
                    >
                      <SafeImage
                        src={partner.logo}
                        alt={partner.name}
                        className="block max-h-11 w-auto max-w-full object-contain mix-blend-multiply"
                        fallbackClassName="bg-transparent text-[#475569] text-xs font-bold uppercase tracking-wider"
                        fallbackText={partner.name}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
