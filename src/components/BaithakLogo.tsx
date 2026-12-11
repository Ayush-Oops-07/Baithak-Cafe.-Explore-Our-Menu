import React from 'react';

interface BaithakLogoProps {
  className?: string;
  compact?: boolean;
  tone?: 'light' | 'dark';
}

export const BaithakLogo: React.FC<BaithakLogoProps> = ({
  className = '',
  compact = false,
  tone = 'light',
}) => {
  const isLightBg = tone === 'light';
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`relative flex h-10 w-10 items-center justify-center border transition-colors duration-300 ${
          isLightBg
            ? 'border-[#70452D]/35 bg-[#FFFAF2] group-hover:border-[#70452D]'
            : 'border-[#C89B66]/45 bg-[#211812]/80 group-hover:border-[#C89B66]'
        }`}
      >
        <svg
          viewBox="0 0 40 40"
          className={`h-6 w-6 ${isLightBg ? 'text-[#70452D]' : 'text-[#C89B66]'}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 5L31 16L20 27L9 16L20 5Z" />
          <path d="M20 13L31 24L20 35L9 24L20 13Z" />
          <circle cx="20" cy="20" r="2" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
            compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
          } ${isLightBg ? 'text-[#211812]' : 'text-[#FFFAF2]'}`}
        >
          Baithak Cafe
        </span>
        <span
          className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] ${
            isLightBg ? 'text-[#70452D]' : 'text-[#C89B66]'
          }`}
        >
          Rath • Hangout & Brews
        </span>
      </div>
    </div>
  );
};
