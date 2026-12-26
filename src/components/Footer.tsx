import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/content';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please enter a brief message.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  const waInquiryHref = `https://wa.me/${CONTACT_INFO.waNumber}?text=${encodeURIComponent(
    `Hello Enercyle Team,\nEmail: ${email.trim()}\nMessage: ${message.trim()}`
  )}`;

  return (
    <footer
      id="contact"
      aria-label="Enercyle Footer"
      className="relative z-[4] bg-[linear-gradient(135deg,#07261C_0%,#0B3B2B_60%,#165B43_100%)] px-5 pb-10 pt-20 text-white sm:px-6"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-start gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_0.75fr_1.2fr_1.35fr] lg:gap-8 xl:gap-10">
          {/* Brand */}
          <div>
            <a href="#home" className="mb-5 inline-flex items-center" aria-label="Enercyle Home">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_33f22cf8435ad16e_4f7525a5.png"
                alt="Enercyle Logo"
                loading="lazy"
                className="block h-12 w-auto max-w-full object-contain object-left sm:h-14"
              />
            </a>
            <p className="mb-5 max-w-[300px] text-[14.5px] leading-[1.68] text-[#CBD5E1]">
              Enercyle transforms agricultural residues and used cooking oil into high-calorie
              biocoal and Coffriendly salak seed coffee building a better earth through circular
              economy.
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
              Available for Consultation
            </p>
          </div>

          {/* Products and Service */}
          <div>
            <h4 className="mb-5 mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
              PRODUCTS AND SERVICE
            </h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="#products"
                  className="text-[14.5px] text-white/90 transition-colors duration-200 hover:text-[#34D399]"
                >
                  Enercyle Solutions
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="text-[14.5px] text-white/90 transition-colors duration-200 hover:text-[#34D399]"
                >
                  Enercyle Production
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="text-[14.5px] text-white/90 transition-colors duration-200 hover:text-[#34D399]"
                >
                  Enercyle Innovation
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-5 mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'News', href: '#news' },
                { label: 'Product', href: '#products' },
                { label: 'Calculator', href: '#calculator' },
                { label: 'FAQ', href: '#faq' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14.5px] text-white/90 transition-colors duration-200 hover:text-[#34D399]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
              Contact
            </h4>
            <address className="mb-5 text-[14.5px] not-italic leading-[1.68] text-[#CBD5E1]">
              <strong className="font-semibold text-white">{CONTACT_INFO.officeName}</strong>
              {CONTACT_INFO.addressLines.map((line) => (
                <React.Fragment key={line}>
                  <br />
                  {line}
                </React.Fragment>
              ))}
            </address>
            <div className="flex flex-col gap-2.5">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="break-words text-[14.5px] text-white/90 transition-colors duration-200 hover:text-[#34D399]"
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={`https://wa.me/${CONTACT_INFO.waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14.5px] text-white/90 transition-colors duration-200 hover:text-[#34D399]"
              >
                {CONTACT_INFO.waDisplay}
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14.5px] text-white/90 transition-colors duration-200 hover:text-[#34D399]"
              >
                Instagram: {CONTACT_INFO.instagramHandle}
              </a>
              <a
                href={CONTACT_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14.5px] text-white/90 transition-colors duration-200 hover:text-[#34D399]"
              >
                {CONTACT_INFO.websiteDisplay}
              </a>
            </div>
          </div>

          {/* Short Contact / Partnership Form */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="mb-5 mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6EE7B7]">
              Partnership &amp; Inquiry
            </h4>

            {submitted ? (
              <div className="rounded-2xl border border-[#10B981]/30 bg-white/6 p-5 text-[14px] leading-[1.6] text-white">
                <div className="mb-2 flex items-center gap-2 font-semibold text-[#6EE7B7]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Message ready to send</span>
                </div>
                <p className="mb-4 text-[13.5px] text-[#CBD5E1]">
                  Thank you! Continue sending your message to the Enercyle team via WhatsApp or
                  write a new message.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={waInquiryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-[#10B981] px-4 py-2 text-xs font-bold text-[#052E1E] transition-colors hover:bg-[#34D399] active:scale-[0.98]"
                  >
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#34D399] hover:text-[#34D399] active:scale-[0.98]"
                  >
                    Write Again
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-3 rounded-2xl border border-white/12 bg-white/6 p-4.5 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
              >
                <div>
                  <label htmlFor="footer-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Your email"
                    className="w-full rounded-xl border border-white/15 bg-[#07261C]/65 px-3.5 py-2.5 text-[14px] text-white placeholder-[#94A3B8] outline-none transition-colors focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/25"
                  />
                </div>

                <div>
                  <label htmlFor="footer-message" className="sr-only">
                    Short Message
                  </label>
                  <textarea
                    id="footer-message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Write a brief message or partnership inquiry..."
                    className="w-full resize-none rounded-xl border border-white/15 bg-[#07261C]/65 px-3.5 py-2.5 text-[14px] text-white placeholder-[#94A3B8] outline-none transition-colors focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/25"
                  />
                </div>

                {error && <p className="text-[12.5px] font-medium text-[#FCD34D]">{error}</p>}

                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#10B981] px-4 py-2.5 text-[14px] font-bold text-[#052E1E] shadow-[0_4px_14px_rgba(16,185,129,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#34D399] active:scale-[0.98]"
                >
                  <span>Send</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <hr className="mb-6 mt-14 border-t border-white/12" />
        <p className="text-center text-[13px] text-[#CBD5E1]/75">
          © 2026 Enercyle. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
