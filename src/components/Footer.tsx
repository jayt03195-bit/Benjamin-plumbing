import React from 'react';
import { Clock, Mail, MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_AREAS, SERVICES } from '../data/plumbingData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenQuote: (service?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenQuote }) => {
  return (
    <footer className="bg-[#140826] pb-20 text-white md:pb-8">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand + Description + Review Badges */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label="Benjamin Plumbing and Heating">
              <BrandMark variant="light" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Licensed residential and commercial plumbing and heating contractor serving New York
              24/7. Talk directly to the engineers—flat NY pricing with our written quote beat
              guarantee.
            </p>

            {/* Review Platform Badges */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-white/90">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold">Google</span>
                <span className="flex text-[#F4B400]" aria-label="5 stars on Google">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </span>
              </div>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold">Facebook</span>
                <span className="flex text-[#F4B400]" aria-label="5 stars on Facebook">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </span>
              </div>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold">Yelp</span>
                <span className="flex text-[#F4B400]" aria-label="5 stars on Yelp">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#reviews"
                aria-label="Read customer reviews"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:border-[#E3262E] hover:bg-[#E3262E]"
              >
                G
              </a>
              <a
                href="#reviews"
                aria-label="Facebook reviews"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:border-[#E3262E] hover:bg-[#E3262E]"
              >
                f
              </a>
              <a
                href="#contact"
                aria-label="Contact us"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:border-[#E3262E] hover:bg-[#E3262E]"
              >
                in
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links & Boroughs Served */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-[#F4B400]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-white">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact &amp; Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services List */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-[#F4B400]">
              NYC Plumbing &amp; Heating
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {SERVICES.slice(0, 7).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(item.title)}
                    className="text-left transition-colors hover:text-white cursor-pointer"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Consistent NAP + Embedded NYC Map */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.08em] text-[#F4B400]">
              Contact &amp; Hours
            </h3>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-white/85">
              <p className="font-bold text-white">{BUSINESS_INFO.name}</p>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E3262E]" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#E3262E]" aria-hidden="true" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-bold text-white transition-colors hover:text-[#F4B400] tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#E3262E]" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="transition-colors hover:text-white"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="flex items-center gap-2 font-semibold text-[#F4B400]">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.hours}</span>
              </p>
            </address>

            <div className="mt-4 overflow-hidden rounded-lg border border-white/15 bg-[#2A0B5C]">
              <iframe
                title="Benjamin Plumbing and Heating New York City Service Map"
                src="https://maps.google.com/maps?q=New+York,+NY&t=&z=10&ie=UTF8&iwloc=&output=embed"
                className="h-32 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        {/* Boroughs & Neighborhoods Served Row */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs leading-relaxed text-white/70">
            <span className="font-semibold uppercase tracking-[0.08em] text-white/90">
              Areas Served (Flat NY Pricing):{' '}
            </span>
            {SERVICE_AREAS.map((area) => `${area.name} (${area.region})`).join(' · ')}
          </p>
        </div>

        {/* Copyright Row */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <a href="#contact" className="transition-colors hover:text-white">
              Request Estimate
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
