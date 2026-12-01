import React from 'react';

interface PaisaroFlowBackdropProps {
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Subtle radial lighting and gentle diagonal financial trajectory backdrop.
 * Horizontal full-width lines are intentionally omitted to avoid stray seam
 * artifacts across section headers.
 */
export const PaisaroFlowBackdrop: React.FC<PaisaroFlowBackdropProps> = ({
  tone = 'light',
  className = '',
}) => {
  const isDark = tone === 'dark';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Soft radial lighting wash */}
      <div
        className="absolute inset-0"
        style={{
          background: isDark
            ? 'radial-gradient(62% 58% at 78% 24%, rgba(184, 244, 124, 0.1) 0%, rgba(39, 134, 116, 0.07) 42%, transparent 72%)'
            : 'radial-gradient(56% 52% at 74% 38%, rgba(184, 244, 124, 0.14) 0%, rgba(39, 134, 116, 0.05) 45%, transparent 74%)',
        }}
      />

      {/* Restrained ascending trajectory contours */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-80 590 C 260 545, 490 420, 760 315 C 1010 218, 1210 172, 1520 96"
          stroke={isDark ? '#B8F47C' : '#278674'}
          strokeOpacity={isDark ? '0.13' : '0.12'}
          strokeWidth="1.25"
        />
        <path
          d="M-60 650 C 310 605, 570 475, 835 370 C 1085 272, 1280 220, 1540 160"
          stroke={isDark ? '#FFFFFF' : '#103E30'}
          strokeOpacity={isDark ? '0.07' : '0.06'}
          strokeWidth="1"
          strokeDasharray="5 7"
        />
      </svg>
    </div>
  );
};
