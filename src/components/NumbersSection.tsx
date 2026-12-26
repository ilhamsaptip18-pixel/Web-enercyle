import React, { useEffect, useRef, useState } from 'react';
import { METRICS } from '../data/content';

export const NumbersSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [values, setValues] = useState<number[]>(() => METRICS.map(() => 0));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const runCount = () => {
      setVisible(true);
      if (prefersReduced) {
        setValues(METRICS.map((m) => m.target));
        return;
      }

      const duration = 1400;
      const startTime = performance.now();

      const update = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValues(METRICS.map((m) => Math.round(m.target * eased)));

        if (progress < 1) {
          rafId = requestAnimationFrame(update);
        } else {
          setValues(METRICS.map((m) => m.target));
        }
      };

      rafId = requestAnimationFrame(update);
    };

    if (!('IntersectionObserver' in window)) {
      runCount();
      return () => cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCount();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="numbers"
      ref={sectionRef}
      aria-label="Enercyle by Number"
      className="relative z-[4] border-y border-slate-200/80 bg-[#F8FAFC] px-5 py-14 text-[#0F172A] sm:px-6 lg:py-16"
    >
      <div className="mx-auto max-w-[1180px] text-center">
        <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#475569]">
          Enercyle by Number
        </p>

        <div className="grid grid-cols-2 items-center gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {METRICS.map((metric, idx) => {
            const displayVal =
              metric.format === 'comma'
                ? values[idx].toLocaleString('en-US')
                : String(values[idx]);

            return (
              <div
                key={metric.id}
                className={`px-2 py-2 text-center transition-all duration-500 ${
                  visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                }`}
                style={{ transitionDelay: `${idx * 65}ms` }}
              >
                <div className="mb-1.5 whitespace-nowrap text-[clamp(22px,2vw,28px)] font-extrabold leading-tight tracking-[-0.025em] text-[#0F172A] tabular-nums">
                  {metric.prefix && (
                    <span className="text-[0.76em] font-bold text-[#165B43]">{metric.prefix}</span>
                  )}
                  <span>
                    {displayVal}
                    {metric.suffix}
                  </span>
                </div>
                <p className="text-[12px] font-medium leading-snug text-[#475569]">
                  {metric.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
