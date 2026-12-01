import React, { useEffect, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { formatINR } from '../../utils/currency';

interface AnimatedINRProps {
  value: number;
  className?: string;
}

/**
 * Smoothly interpolates displayed INR currency figures when calculator inputs change,
 * snapping immediately under prefers-reduced-motion and settling on the exact rounded value.
 */
export const AnimatedINR: React.FC<AnimatedINRProps> = ({ value, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const safeTarget = Number.isFinite(value) ? Math.round(value) : 0;
  const [displayValue, setDisplayValue] = useState(safeTarget);
  const currentRef = useRef(safeTarget);

  useEffect(() => {
    if (prefersReduced || currentRef.current === safeTarget) {
      currentRef.current = safeTarget;
      setDisplayValue(safeTarget);
      return;
    }

    const controls = animate(currentRef.current, safeTarget, {
      duration: 0.24,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        currentRef.current = rounded;
        setDisplayValue(rounded);
      },
      onComplete: () => {
        currentRef.current = safeTarget;
        setDisplayValue(safeTarget);
      },
    });

    return () => controls.stop();
  }, [safeTarget, prefersReduced]);

  return <span className={`tabular-nums ${className}`}>{formatINR(displayValue)}</span>;
};
