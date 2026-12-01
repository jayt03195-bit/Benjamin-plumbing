import React, { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_AREAS } from '../data/plumbingData';

interface ServiceAreaMapSectionProps {
  onOpenQuote: (service?: string) => void;
}

export const ServiceAreaMapSection: React.FC<ServiceAreaMapSectionProps> = ({ onOpenQuote }) => {
  const [activeArea, setActiveArea] = useState(SERVICE_AREAS[0]);

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeArea.mapQuery
  )}&t=&z=11&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      aria-labelledby="service-areas-heading"
      className="relative border-y border-slate-200 bg-[#F4F4F7]"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
          {/* Dark Plum Service Areas Panel */}
          <div className="flex flex-col justify-between bg-[#3B0A1E] p-7 text-white sm:p-9 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F4B400]">
                Zero Travel Surcharges Anywhere in NY
              </p>
              <h3
                id="service-areas-heading"
                className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-white sm:text-3xl"
              >
                Our New York Service Areas
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Select a borough or region to inspect our dispatch coverage. You pay the exact same
                flat rate everywhere we serve.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2" role="tablist" aria-label="NYC Service Areas">
                {SERVICE_AREAS.map((area) => {
                  const isActive = activeArea.name === area.name;
                  return (
                    <button
                      key={area.name}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveArea(area)}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap truncate ${
                        isActive
                          ? 'border-[#E3262E] bg-[#E3262E] text-white'
                          : 'border-white/20 bg-white/5 text-white/90 hover:border-white/40 hover:bg-white/10'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{area.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-lg border border-white/15 bg-black/20 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F4B400]">
                  {activeArea.name} · {activeArea.region}
                </p>
                <p className="mt-1 text-sm text-white/90">{activeArea.note}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#E3262E] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c51e25] whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {BUSINESS_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/35 px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#3B0A1E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Get Free Quote
              </button>
            </div>
          </div>

          {/* Interactive NYC Google Map */}
          <div className="relative min-h-[340px] bg-slate-200 lg:col-span-7 lg:min-h-[460px]">
            <iframe
              title={`Benjamin Plumbing and Heating service map for ${activeArea.name}`}
              src={mapSrc}
              className="h-full min-h-[340px] w-full border-0 lg:min-h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
