import { useEffect, useRef, useState, lazy, Suspense, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import './experience.css';
const MoneyScene = lazy(() => import('./MoneyScene'));

export function ImmersiveStage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [webgl, setWebgl] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const query = matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    const sync = () => setWebgl(query.matches);
    sync(); query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    const el = stage.current;
    if (!el || reduced) return;
    let frame = 0, x = 0, y = 0;
    const render = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (innerHeight / 2 - rect.top - rect.height / 2) / innerHeight));
      el.style.setProperty('--scene-y', String(progress));
      el.style.setProperty('--scene-x', String(x));
      el.style.setProperty('--scene-pointer-y', String(y));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(render); };
    const pointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width * 2 - 1;
      y = (e.clientY - r.top) / r.height * 2 - 1;
      queue();
    };
    const reset = () => { x = y = 0; queue(); };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    el.addEventListener('pointermove', pointer);
    el.addEventListener('pointerleave', reset);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue);
      el.removeEventListener('pointermove', pointer); el.removeEventListener('pointerleave', reset);
    };
  }, [reduced]);
  return <div ref={stage} className="immersive-stage premium-stage">
    <div className="premium-stage-glow" aria-hidden="true"/>
    <div className="premium-stage-ring" aria-hidden="true"/>
    {webgl && <Suspense fallback={null}><MoneyScene /></Suspense>}
    <div className="premium-stage-label"><span/> PAISARO / PRODUCT CONCEPT</div>
    <div className="scene-product">{children}</div>
    <div className="premium-stage-footer"><span>DESIGNED FOR CLARITY</span><span>01 — 05</span></div>
  </div>;
}
