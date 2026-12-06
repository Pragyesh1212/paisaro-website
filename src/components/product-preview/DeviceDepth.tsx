import React, { useRef } from 'react';
import './device-depth.css';

/** Pointer-driven perspective; keeps the real HTML screen interactive. */
export function DeviceDepth({ children, interactive = false }: {
  children: React.ReactNode;
  interactive?: boolean;
}) {
  const stage = useRef<HTMLDivElement>(null);
  function reset() {
    stage.current?.style.removeProperty('--tilt-x');
    stage.current?.style.removeProperty('--tilt-y');
  }
  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    if (interactive && (event.target as Element).closest('button, a, input, select, textarea')) { reset(); return; }
    const rect = event.currentTarget.getBoundingClientRect();
    const limit = interactive ? 3 : 9;
    const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
    stage.current?.style.setProperty('--tilt-x', `${-y * limit}deg`);
    stage.current?.style.setProperty('--tilt-y', `${x * limit}deg`);
  }
  return (
    <div ref={stage} className={`paisaro-depth ${interactive ? 'paisaro-depth--interactive' : ''}`}
      onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}>
      <div className="paisaro-depth__rings" aria-hidden="true"><i /><i /><i /></div>
      <div className="paisaro-depth__device">{children}</div>
    </div>
  );
}
