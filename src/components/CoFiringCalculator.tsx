import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CALC_PRESETS, CONTACT_INFO } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { CalcPreset } from '../types';

function formatRupiah(num: number): string {
  const rounded = Math.round(num);
  const abs = Math.abs(rounded).toLocaleString('en-US');
  return rounded < 0 ? `-IDR ${abs}` : `IDR ${abs}`;
}

export const CoFiringCalculator: React.FC = () => {
  const header = useReveal<HTMLElement>(0.16);
  const grid = useReveal<HTMLDivElement>(0.12);

  const [activePreset, setActivePreset] = useState<CalcPreset['id']>('ukm');
  const [consumption, setConsumption] = useState<number>(100);
  const [ratioPct, setRatioPct] = useState<number>(20);
  const [coalKcal, setCoalKcal] = useState<number>(5300);
  const [coalPrice, setCoalPrice] = useState<number>(4500000);
  const [bioKcal, setBioKcal] = useState<number>(5566);
  const [bioPrice, setBioPrice] = useState<number>(3800000);

  const handlePreset = (preset: CalcPreset) => {
    setActivePreset(preset.id);
    setConsumption(preset.consumption);
    setRatioPct(preset.ratio);
  };

  const results = useMemo(() => {
    const safeConsumption = Math.max(0, consumption || 0);
    const safeRatio = Math.max(0, Math.min(100, ratioPct || 0));
    const safeCoalKcal = Math.max(1, coalKcal || 5300);
    const safeCoalPrice = Math.max(0, coalPrice || 0);
    const safeBioKcal = Math.max(1, bioKcal || 5566);
    const safeBioPrice = Math.max(0, bioPrice || 0);

    const replacedCoalTons = safeConsumption * (safeRatio / 100);
    const neededBioTons = replacedCoalTons * (safeCoalKcal / safeBioKcal);

    const replacedCoalCost = replacedCoalTons * safeCoalPrice;
    const neededBioCost = neededBioTons * safeBioPrice;
    const monthlySavings = replacedCoalCost - neededBioCost;
    const annualSavings = monthlySavings * 12;

    const totalBaselineCost = safeConsumption * safeCoalPrice;
    const efficiencyPct = totalBaselineCost > 0 ? (monthlySavings / totalBaselineCost) * 100 : 0;

    // Estimated CO2 reduction (2.42 tCO2e per ton of coal displaced)
    const co2Month = replacedCoalTons * 2.42;
    const co2Year = co2Month * 12;

    const msg = [
      'Hello Enercyle Team, I just ran a simulation on the Co-Firing Calculator:',
      `- Coal consumption: ${safeConsumption} tons/month`,
      `- Co-firing ratio: ${safeRatio}%`,
      `- Estimated biocoal required: ${neededBioTons.toFixed(1)} tons/month`,
      `- Estimated annual savings: ${formatRupiah(annualSavings)}`,
      `- Estimated annual CO₂ reduction: ${co2Year.toFixed(1)} tCO₂e`,
      'Please share more information about running a co-firing trial.',
    ].join('\n');

    return {
      neededBioTons,
      monthlySavings,
      annualSavings,
      efficiencyPct,
      co2Month,
      co2Year,
      waHref: `https://wa.me/${CONTACT_INFO.waNumber}?text=${encodeURIComponent(msg)}`,
    };
  }, [consumption, ratioPct, coalKcal, coalPrice, bioKcal, bioPrice]);

  return (
    <section
      id="calculator"
      aria-labelledby="ec-calc-heading"
      className="relative z-[4] border-t border-slate-200/80 bg-white px-5 py-20 text-[#0F172A] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-[1180px]">
        <header ref={header.ref} className="mx-auto mb-12 max-w-[700px] text-center">
          <h2
            id="ec-calc-heading"
            className={`reveal-up mb-4 text-[clamp(28px,3.6vw,42px)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0F172A] ${
              header.visible ? 'is-visible' : ''
            }`}
          >
            Enercyle Co-Firing Calculator
          </h2>
          <p
            className={`reveal-up mx-auto max-w-[65ch] text-[15px] leading-[1.65] text-[#475569] sm:text-[16px] ${
              header.visible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '80ms' }}
          >
            Simulate estimated fuel cost savings and CO₂ emission reductions by substituting coal
            with Enercyle high-calorie biocoal in your industrial boiler.
          </p>
        </header>

        <div
          ref={grid.ref}
          className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.15fr_0.85fr]"
        >
          {/* Input Panel */}
          <div
            className={`reveal-up rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_24px_rgba(15,23,42,0.05)] sm:p-8 ${
              grid.visible ? 'is-visible' : ''
            }`}
          >
            {/* Step 1: Presets */}
            <div className="mb-7">
              <h3 className="mb-3.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0B3B2B]">
                1. Select Industrial Scale Preset
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {CALC_PRESETS.map((preset) => {
                  const isActive = activePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handlePreset(preset)}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-[12.5px] font-semibold transition-all duration-200 active:scale-[0.98] ${
                        isActive
                          ? 'border-[#0B3B2B] bg-[#0B3B2B] text-white shadow-[0_4px_12px_rgba(11,59,43,0.18)]'
                          : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-[#165B43] hover:text-[#0B3B2B]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Consumption & Ratio */}
            <div className="mb-7 space-y-4">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0B3B2B]">
                2. Consumption Profile &amp; Co-Firing Ratio
              </h3>
              <div>
                <label
                  htmlFor="ec-consumption"
                  className="mb-1.5 flex items-center justify-between text-[13.5px] font-semibold text-[#0F172A]"
                >
                  <span>Current Coal Consumption (tons/month)</span>
                </label>
                <input
                  id="ec-consumption"
                  type="number"
                  min={1}
                  step={10}
                  value={consumption}
                  onChange={(e) => setConsumption(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[14.5px] font-semibold text-[#0F172A] outline-none transition-colors tabular-nums focus:border-[#165B43] focus:bg-white focus:ring-2 focus:ring-[#10B981]/20"
                />
              </div>
              <div>
                <label
                  htmlFor="ec-ratio"
                  className="mb-2 flex items-center justify-between text-[13.5px] font-semibold text-[#0F172A]"
                >
                  <span>Biocoal Co-Firing Substitution Ratio</span>
                  <span className="font-bold text-[#165B43] tabular-nums">{ratioPct}%</span>
                </label>
                <input
                  id="ec-ratio"
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={ratioPct}
                  onChange={(e) => setRatioPct(Number(e.target.value))}
                  className="w-full cursor-pointer accent-[#0B3B2B]"
                />
              </div>
            </div>

            {/* Step 3: Calorific & Pricing */}
            <div>
              <h3 className="mb-3.5 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0B3B2B]">
                3. Calorific Value &amp; Pricing (Ex-Works)
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ec-coal-kcal"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0F172A]"
                  >
                    Coal Calorific Value (kcal/kg)
                  </label>
                  <input
                    id="ec-coal-kcal"
                    type="number"
                    min={1000}
                    step={100}
                    value={coalKcal}
                    onChange={(e) => setCoalKcal(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[14.5px] font-semibold text-[#0F172A] outline-none transition-colors tabular-nums focus:border-[#165B43] focus:bg-white focus:ring-2 focus:ring-[#10B981]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ec-coal-price"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0F172A]"
                  >
                    Coal Price (IDR/ton)
                  </label>
                  <input
                    id="ec-coal-price"
                    type="number"
                    min={100000}
                    step={100000}
                    value={coalPrice}
                    onChange={(e) => setCoalPrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[14.5px] font-semibold text-[#0F172A] outline-none transition-colors tabular-nums focus:border-[#165B43] focus:bg-white focus:ring-2 focus:ring-[#10B981]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ec-bio-kcal"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0F172A]"
                  >
                    Enercyle Biocoal Calorific Value (kcal/kg)
                  </label>
                  <input
                    id="ec-bio-kcal"
                    type="number"
                    min={1000}
                    step={100}
                    value={bioKcal}
                    onChange={(e) => setBioKcal(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[14.5px] font-semibold text-[#0F172A] outline-none transition-colors tabular-nums focus:border-[#165B43] focus:bg-white focus:ring-2 focus:ring-[#10B981]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ec-bio-price"
                    className="mb-1.5 block text-[13px] font-semibold text-[#0F172A]"
                  >
                    Enercyle Biocoal Price (IDR/ton)
                  </label>
                  <input
                    id="ec-bio-price"
                    type="number"
                    min={100000}
                    step={100000}
                    value={bioPrice}
                    onChange={(e) => setBioPrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-[14.5px] font-semibold text-[#0F172A] outline-none transition-colors tabular-nums focus:border-[#165B43] focus:bg-white focus:ring-2 focus:ring-[#10B981]/20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Result Panel */}
          <div
            className={`reveal-up rounded-2xl border border-white/10 bg-[linear-gradient(155deg,#07261C_0%,#0B3B2B_60%,#165B43_100%)] p-6 text-white shadow-[0_16px_40px_rgba(11,59,43,0.18)] sm:p-8 lg:sticky lg:top-24 ${
              grid.visible ? 'is-visible' : ''
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
              Estimated Annual Savings
            </p>
            <p className="mb-1.5 text-[clamp(26px,3vw,36px)] font-extrabold leading-tight tracking-[-0.02em] text-white tabular-nums">
              {formatRupiah(results.annualSavings)}
            </p>
            <p className="mb-6 text-[13.5px] text-[#CBD5E1] tabular-nums">
              Monthly savings: {formatRupiah(results.monthlySavings)}
            </p>

            <div className="mb-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="rounded-xl border border-white/12 bg-white/7 p-4">
                <p className="mb-1.5 text-[11.5px] font-medium text-[#CBD5E1]">
                  Biocoal Required / Mo
                </p>
                <p className="text-[17px] font-bold text-white tabular-nums">
                  {results.neededBioTons.toLocaleString('en-US', { maximumFractionDigits: 1 })} tons
                </p>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/7 p-4">
                <p className="mb-1.5 text-[11.5px] font-medium text-[#CBD5E1]">
                  Energy Cost Efficiency
                </p>
                <p className="text-[17px] font-bold text-white tabular-nums">
                  {results.efficiencyPct.toFixed(1)}%
                </p>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/7 p-4">
                <p className="mb-1.5 text-[11.5px] font-medium text-[#CBD5E1]">
                  CO₂ Reduction / Mo
                </p>
                <p className="text-[17px] font-bold text-white tabular-nums">
                  {results.co2Month.toLocaleString('en-US', { maximumFractionDigits: 1 })} tCO₂e
                </p>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/7 p-4">
                <p className="mb-1.5 text-[11.5px] font-medium text-[#CBD5E1]">
                  CO₂ Reduction / Yr
                </p>
                <p className="text-[17px] font-bold text-white tabular-nums">
                  {results.co2Year.toLocaleString('en-US', { maximumFractionDigits: 1 })} tCO₂e
                </p>
              </div>
            </div>

            <a
              href={results.waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#10B981] px-5 py-3.5 text-[14.5px] font-bold text-[#052E1E] shadow-[0_6px_18px_rgba(16,185,129,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#34D399] active:scale-[0.98]"
            >
              <span>Discuss Results via WhatsApp</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <p className="mt-4 text-center text-[12px] leading-[1.55] text-[#CBD5E1]/85">
              *Calculations use energy equivalence (kcal/kg) and an estimated industrial-standard
              coal emission factor (≈ 2.42 tCO₂e per ton of coal displaced).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
