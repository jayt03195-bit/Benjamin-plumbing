import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'dark', compact = false }) => {
  const titleColor = variant === 'light' ? 'text-white' : 'text-[#140826]';
  const subColor = variant === 'light' ? 'text-white/75' : 'text-[#2A0B5C]';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="8" fill="#2A0B5C" />
        <rect x="2" y="2" width="36" height="36" rx="6" stroke="#F4B400" strokeWidth="1.5" strokeOpacity="0.85" />
        {/* Stylized pipe wrench + water/heating flame crest */}
        <path
          d="M12.5 27.5L22.5 17.5M22.5 17.5C21.6 15.2 22.3 12.4 24.3 10.8C26.1 9.4 28.6 9.4 30.3 10.7L26.8 14.2L28.8 16.2L32.3 12.7C33.4 14.5 33.2 16.9 31.6 18.6C29.8 20.5 27.1 21 24.9 19.9L14.9 29.9C14.2 30.6 13.1 30.6 12.4 29.9L10.1 27.6C9.4 26.9 9.4 25.8 10.1 25.1L12.5 27.5Z"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 10.5C13.5 10.5 17 14 17 16.3C17 18.2 15.4 19.7 13.5 19.7C11.6 19.7 10 18.2 10 16.3C10 14 13.5 10.5 13.5 10.5Z"
          fill="#E3262E"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight uppercase whitespace-nowrap ${
            compact ? 'text-base' : 'text-lg'
          } ${titleColor}`}
        >
          Benjamin
        </span>
        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap mt-0.5 ${subColor}`}
        >
          Plumbing &amp; Heating
        </span>
      </span>
    </span>
  );
};
