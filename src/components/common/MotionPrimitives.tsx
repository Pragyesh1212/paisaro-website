import React, { useEffect, useRef } from 'react';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/** Entry movement never hides content, even when JavaScript or observation fails. */
export const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0, y = 12 }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      if (typeof el.animate === 'function') el.animate(
        [{transform:'translateY(' + Math.min(16, Math.max(0,y)) + 'px)'},{transform:'translateY(0)'}],
        {duration:520,delay:Math.min(120, Math.max(0,delay*1000)),easing:'cubic-bezier(.16,1,.3,1)'}
      );
    }, {threshold:.12});
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay,y]);
  return <div ref={ref} className={className}>{children}</div>;
};
