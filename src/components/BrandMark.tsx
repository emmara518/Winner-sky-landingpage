import React from 'react';

interface BrandMarkProps {
  inverted?: boolean;
  compact?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ inverted = false, compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* Winner Sky winged geometric emblem */}
      <svg
        width={compact ? 30 : 34}
        height={compact ? 20 : 22}
        viewBox="0 0 64 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Left wing */}
        <path
          d="M2 6L26 15L22 21L6 14L2 6ZM8 17L24 23L21 28L11 24L8 17ZM14 27L25 31L23 35L16 32L14 27Z"
          fill="#E11D2E"
        />
        {/* Right wing */}
        <path
          d="M62 6L38 15L42 21L58 14L62 6ZM56 17L40 23L43 28L53 24L56 17ZM50 27L39 31L41 35L48 32L50 27Z"
          fill="#E11D2E"
        />
        {/* Center W / crest */}
        <path
          d="M27 12L32 25L37 12L41 13L34.5 34H29.5L23 13L27 12Z"
          fill={inverted ? '#FFFFFF' : '#171717'}
        />
      </svg>

      <span
        dir="ltr"
        className={`font-latin font-extrabold tracking-tight text-base sm:text-lg leading-none ${
          inverted ? 'text-white' : 'text-[#171717]'
        }`}
      >
        WINNER <span className="text-[#E11D2E]">SKY</span>
      </span>
    </span>
  );
};
