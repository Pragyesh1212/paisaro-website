import React from 'react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/**
 * Static content wrapper ensuring all essential sections and cards remain
 * 100% visible at their true layout coordinates without depending on
 * scroll-triggered animations or IntersectionObserver timing.
 */
export const Reveal: React.FC<RevealProps> = ({ children, className = '' }) => {
  return <div className={className}>{children}</div>;
};
