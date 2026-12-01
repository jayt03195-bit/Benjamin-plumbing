import React, { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/plumbingData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  onOpenQuote: (serviceName?: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

export const Header: React.FC<HeaderProps> = ({ onOpenQuote }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-[#2A0B5C] text-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-xs font-medium sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-white/90">
            <span>Serving New York &amp; Surrounding Areas</span>
            <span aria-hidden="true" className="text-white/45">
              ·
            </span>
            <span className="font-semibold text-[#F4B400]">24/7 Emergency Service</span>
          </div>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-[#F4B400] whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="h-3.5 w-3.5 text-[#F4B400]" aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main 3-Zone Navigation Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3 sm:px-6">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A0B5C]"
            aria-label="Benjamin Plumbing and Heating Home"
          >
            <BrandMark variant="dark" />
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-[#140826] transition-colors hover:text-[#E3262E] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#E3262E] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c51e25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3262E] whitespace-nowrap shrink-0 sm:px-5 sm:text-sm tabular-nums"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-slate-200 text-[#140826] transition-colors hover:bg-[#F4F4F7] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-semibold text-[#140826] transition-colors hover:bg-[#F4F4F7] hover:text-[#E3262E]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#2A0B5C] px-4 py-2.5 font-display text-sm font-bold uppercase tracking-wider text-[#2A0B5C] transition-colors hover:bg-[#2A0B5C] hover:text-white cursor-pointer"
              >
                Get a Free Quote
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
