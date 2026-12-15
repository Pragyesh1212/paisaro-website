import React from 'react';

interface PaisaroLogoProps {
  variant?: 'dark' | 'light' | 'emerald';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  className?: string;
}

/** Shared official Paisaro artwork; variants only control wordmark contrast. */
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

  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-[#101C16]';

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <img
        src="/brand-logo.png"
        alt=""
        width={512}
        height={512}
        className={`${iconDimensions} shrink-0 rounded-[27.5%]`}
        aria-hidden="true"
      />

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
