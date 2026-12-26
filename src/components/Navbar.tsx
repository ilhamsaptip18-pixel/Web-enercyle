import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/content';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6"
      aria-label="Primary Navigation"
    >
      <nav
        className={`pointer-events-auto mx-auto flex max-w-[1180px] items-center justify-between gap-6 rounded-full border py-2 pl-5 pr-2.5 transition-all duration-300 sm:pl-6 ${
          scrolled
            ? 'border-slate-200/90 bg-white/95 shadow-[0_12px_32px_rgba(15,23,42,0.12)] backdrop-blur-md'
            : 'border-slate-200/75 bg-white/92 shadow-[0_8px_24px_rgba(15,23,42,0.10)] backdrop-blur-md'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={closeMobile}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[#0B3B2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B43]"
          aria-label="Enercyle Home"
        >
          {logoFailed ? (
            <span className="font-display text-lg font-extrabold uppercase tracking-tight text-[#0F172A]">
              Enercyle
            </span>
          ) : (
            <img
              src={BRAND_ASSETS.logoHeader}
              alt="Enercyle"
              referrerPolicy="no-referrer"
              className="block h-8 w-auto object-contain"
              onError={() => setLogoFailed(true)}
            />
          )}
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 lg:flex">
          <li>
            <a
              href="#about"
              className="whitespace-nowrap py-2 text-[14px] font-semibold text-[#0F172A]/85 transition-colors duration-200 hover:text-[#165B43]"
            >
              About Us
            </a>
          </li>

          <li className="group relative">
            <a
              href="#products"
              className="inline-flex items-center gap-1 whitespace-nowrap py-2 text-[14px] font-semibold text-[#0F172A]/85 transition-colors duration-200 hover:text-[#165B43]"
            >
              <span>Product &amp; Services</span>
              <ChevronDown
                className="h-3.5 w-3.5 text-[#165B43] transition-transform duration-200 group-hover:rotate-180"
                aria-hidden="true"
              />
            </a>
            <div className="invisible absolute left-1/2 top-full mt-2 min-w-[220px] -translate-x-1/2 translate-y-1.5 rounded-2xl border border-slate-200/80 bg-white p-2 opacity-0 shadow-[0_14px_32px_rgba(15,23,42,0.12)] transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <a
                href="#products"
                className="block whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0B3B2B]"
              >
                Enercyle Solutions
              </a>
              <a
                href="#products"
                className="block whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0B3B2B]"
              >
                Enercyle Production
              </a>
              <a
                href="#products"
                className="block whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0B3B2B]"
              >
                Enercyle Innovations
              </a>
            </div>
          </li>

          <li>
            <a
              href="#news"
              className="whitespace-nowrap py-2 text-[14px] font-semibold text-[#0F172A]/85 transition-colors duration-200 hover:text-[#165B43]"
            >
              News
            </a>
          </li>
          <li>
            <a
              href="#calculator"
              className="whitespace-nowrap py-2 text-[14px] font-semibold text-[#0F172A]/85 transition-colors duration-200 hover:text-[#165B43]"
            >
              Calculator
            </a>
          </li>
          <li>
            <a
              href="#faq"
              className="whitespace-nowrap py-2 text-[14px] font-semibold text-[#0F172A]/85 transition-colors duration-200 hover:text-[#165B43]"
            >
              FAQ
            </a>
          </li>
        </ul>

        {/* Primary Action */}
        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <a
            href="https://script.google.com/macros/s/AKfycbzn9sT9PtObXyST4FV2tj5-c1pKAxfTlyTPv5nOTkI-dAoOd5sIyUm9yumJ0S8UBLAhiw/exec"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap px-2 py-2 text-[13.5px] font-bold text-[#0B3B2B] transition-colors duration-200 hover:text-[#165B43]"
          >
            Login
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#0B3B2B] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_4px_12px_rgba(11,59,43,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#165B43] hover:shadow-[0_6px_16px_rgba(11,59,43,0.24)] active:scale-[0.98]"
          >
            <span>Contact Us</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#0B3B2B] transition-colors duration-200 hover:bg-[#F8FAFC] active:scale-95 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-2.5 flex max-w-[1180px] flex-col gap-1 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_14px_34px_rgba(15,23,42,0.14)] lg:hidden">
          {[
            { label: 'About Us', href: '#about' },
            { label: 'Product & Services', href: '#products' },
            { label: 'News', href: '#news' },
            { label: 'Calculator', href: '#calculator' },
            { label: 'FAQ', href: '#faq' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMobile}
              className="rounded-xl px-3.5 py-2.5 text-[14.5px] font-semibold text-[#0F172A] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#0B3B2B]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://script.google.com/macros/s/AKfycbzn9sT9PtObXyST4FV2tj5-c1pKAxfTlyTPv5nOTkI-dAoOd5sIyUm9yumJ0S8UBLAhiw/exec"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobile}
            className="mt-2 inline-flex items-center justify-center rounded-full border border-[#0B3B2B]/25 px-5 py-2.5 text-[14px] font-bold text-[#0B3B2B] transition-colors duration-200 hover:border-[#165B43] hover:bg-[#F8FAFC] hover:text-[#165B43]"
          >
            Login
          </a>
          <a
            href="#contact"
            onClick={closeMobile}
            className="mt-1.5 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3B2B] px-5 py-3 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-[#165B43] active:scale-[0.98]"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
};
