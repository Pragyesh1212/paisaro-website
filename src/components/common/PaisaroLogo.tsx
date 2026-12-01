import React from 'react';

interface PaisaroLogoProps {
  variant?: 'dark' | 'light' | 'emerald';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  className?: string;
}

/**
 * Refined signature Paisaro geometric vector mark uniting:
 * - Solid architectural "P" vertical spine and sculpted bowl
 * - Twin Indian Rupee (₹) horizontal balance strokes integrated through the stem
 * - Crisp upward financial progress arrow in signature lime (#B8F47C)
 *
 * Engineered with bold stroke geometry and clean negative space to remain
 * immediately recognizable at 16px favicon, 24px mobile bar, and 48px+ icon scales.
 */
export const PaisaroLogo: React.FC<PaisaroLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showWordmark = true,
  className = '',
}) => {
  const iconDimensions =
    size === 'xs'
      ? 'h-6 w-6'
      : size === 'sm'
      ? 'h-7 w-7'
      : size === 'lg'
      ? 'h-12 w-12'
      : size === 'xl'
      ? 'h-14 w-14'
      : 'h-9 w-9';

  const textSize =
    size === 'xs'
      ? 'text-[15px]'
      : size === 'sm'
      ? 'text-[1.12rem]'
      : size === 'lg'
      ? 'text-[1.65rem]'
      : size === 'xl'
      ? 'text-[1.9rem]'
      : 'text-[1.42rem]';

  const bgFill =
    variant === 'light' ? '#B8F47C' : variant === 'emerald' ? '#278674' : '#103E30';
  const primaryMark = variant === 'light' ? '#103E30' : '#FFFFFF';
  const progressAccent = variant === 'light' ? '#103E30' : '#B8F47C';
  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-[#101C16]';

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        {/* Squircle brand container */}
        <rect width="40" height="40" rx="11" fill={bgFill} />

        {/* Architectural P vertical pillar */}
        <path
          d="M13 10.5V30"
          stroke={primaryMark}
          strokeWidth="3.6"
          strokeLinecap="round"
        />

        {/* P sculpted bowl extending left to form top Rupee bar */}
        <path
          d="M9.5 10.5H21.6C25.3 10.5 28 12.9 28 16.3C28 19.7 25.3 22.1 21.6 22.1H13"
          stroke={primaryMark}
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Parallel Indian Rupee (₹) middle balance bar */}
        <path
          d="M9.5 16.3H23.2"
          stroke={primaryMark}
          strokeWidth="3.1"
          strokeLinecap="round"
        />

        {/* Positive financial progress rising arrow in negative space */}
        <path
          d="M21 30L29.5 21.5"
          stroke={progressAccent}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M24.4 21.5H29.5V26.6"
          stroke={progressAccent}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-extrabold tracking-[-0.048em] leading-none ${textSize} ${wordmarkColor}`}
        >
          paisaro
        </span>
      )}
    </span>
  );
};
