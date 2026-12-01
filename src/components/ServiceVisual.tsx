import React, { useState } from 'react';
import { Wrench } from 'lucide-react';
import type { ServiceItem } from '../data/plumbingData';

interface ServiceVisualProps {
  service: ServiceItem;
}

export const ServiceVisual: React.FC<ServiceVisualProps> = ({ service }) => {
  const [imgError, setImgError] = useState(false);

  if (service.image && !imgError) {
    return (
      <div className="relative h-52 w-full overflow-hidden bg-[#2A0B5C]">
        <img
          src={service.image}
          alt={service.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#140826]/45 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-52 w-full items-center justify-center overflow-hidden bg-[#2A0B5C] p-6"
      role="img"
      aria-label={service.alt}
    >
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#2A0B5C]/40 via-transparent to-[#3B0A1E]/80"
      />

      <div className="relative z-10 flex w-full items-center justify-between gap-4">
        <SchematicGraphic type={service.visualType} />
        <div className="text-right">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F4B400]">
            NYC Code Spec
          </span>
          <span className="mt-1 block font-display text-sm font-bold uppercase tracking-wide text-white/90">
            24/7 Dispatch
          </span>
        </div>
      </div>
    </div>
  );
};

const SchematicGraphic: React.FC<{ type: ServiceItem['visualType'] }> = ({ type }) => {
  switch (type) {
    case 'emergency-valve':
      return (
        <svg width="116" height="96" viewBox="0 0 116 96" fill="none" aria-hidden="true">
          <path d="M12 56H104" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <path d="M58 56V26" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <rect x="44" y="46" width="28" height="20" rx="3" fill="#3B0A1E" stroke="#F4B400" strokeWidth="2" />
          <path d="M36 22H80" stroke="#E3262E" strokeWidth="5" strokeLinecap="round" />
          <circle cx="58" cy="22" r="5" fill="#F4B400" />
          <path d="M22 44V68M94 44V68" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="2.5" />
        </svg>
      );
    case 'fixtures-faucet':
      return (
        <svg width="116" height="96" viewBox="0 0 116 96" fill="none" aria-hidden="true">
          <path
            d="M36 74V40C36 27 46 18 58 18C70 18 78 26 78 38V44"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <rect x="24" y="72" width="68" height="8" rx="2" fill="#FFFFFF" fillOpacity="0.2" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M78 52C78 52 84 60 84 64C84 67.3 81.3 70 78 70C74.7 70 72 67.3 72 64C72 60 78 52 78 52Z" fill="#E3262E" />
          <path d="M26 60H46" stroke="#F4B400" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'heating-boiler':
      return (
        <svg width="116" height="96" viewBox="0 0 116 96" fill="none" aria-hidden="true">
          <rect x="28" y="18" width="60" height="62" rx="4" fill="#140826" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="58" cy="44" r="14" stroke="#F4B400" strokeWidth="2.5" />
          <path d="M58 44L66 36" stroke="#E3262E" strokeWidth="3" strokeLinecap="round" />
          <path d="M40 18V10M76 18V10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M42 68H74" stroke="#E3262E" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cooling-ac':
      return (
        <svg width="116" height="96" viewBox="0 0 116 96" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="76" height="40" rx="4" fill="#140826" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M30 48H86" stroke="#F4B400" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M38 68C38 74 34 78 34 82M58 68C58 74 54 78 54 82M78 68C78 74 74 78 74 82" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="78" cy="34" r="4" fill="#E3262E" />
        </svg>
      );
    case 'remodel-blueprint':
      return (
        <svg width="116" height="96" viewBox="0 0 116 96" fill="none" aria-hidden="true">
          <rect x="22" y="18" width="72" height="60" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M22 48H62V78" stroke="#F4B400" strokeWidth="3" />
          <path d="M54 18V48H94" stroke="#E3262E" strokeWidth="3" />
          <circle cx="62" cy="48" r="5" fill="#FFFFFF" />
        </svg>
      );
    case 'renewable-heatpump':
      return (
        <svg width="116" height="96" viewBox="0 0 116 96" fill="none" aria-hidden="true">
          <circle cx="58" cy="48" r="28" stroke="#F4B400" strokeWidth="2.5" />
          <path d="M44 52C44 42 52 32 62 30C62 42 56 54 44 52Z" fill="#E3262E" />
          <path d="M58 66V38M58 38L51 45M58 38L65 45" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return <Wrench className="h-12 w-12 text-white" />;
  }
};
