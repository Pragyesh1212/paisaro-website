// A cold React navigation may miss the browser's native fragment scroll before
// the waitlist exists. Correct it only for initial visits with this exact hash.
export function restoreInitialWaitlistAnchor(
  win: Window & typeof globalThis = window,
  doc: Document = document,
): (() => void) | undefined {
  if (win.location.pathname !== '/' || win.location.hash !== '#early-access') return;
  const navigation = win.performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  if (navigation?.type === 'back_forward') return; // Preserve browser scroll restoration.

  let active = true;
  let frame: number | undefined;
  let observer: ResizeObserver | undefined;
  const timers: number[] = [];
  const interactionEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'hashchange', 'pagehide'] as const;

  function stop() {
    if (!active) return;
    active = false;
    if (frame !== undefined) win.cancelAnimationFrame(frame);
    timers.forEach(timer => win.clearTimeout(timer));
    observer?.disconnect();
    interactionEvents.forEach(event => win.removeEventListener(event, stop));
    win.removeEventListener('load', schedule);
  }

  function schedule() {
    if (!active || frame !== undefined) return;
    frame = win.requestAnimationFrame(() => {
      frame = undefined;
      if (!active) return;
      if (win.location.pathname !== '/' || win.location.hash !== '#early-access') {
        stop();
        return;
      }
      const target = doc.getElementById('early-access');
      if (!target) return;
      const margin = parseFloat(win.getComputedStyle(target).scrollMarginTop) || 0;
      if (Math.abs(target.getBoundingClientRect().top - margin) > 2) {
        // Honor the existing sticky header's scroll-margin and avoid competing
        // smooth animations while the page is settling.
        target.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    });
  }

  interactionEvents.forEach(event => win.addEventListener(event, stop, { passive: true }));
  win.addEventListener('load', schedule);
  const main = doc.getElementById('main-content');
  if (main && typeof win.ResizeObserver !== 'undefined') {
    observer = new win.ResizeObserver(schedule);
    observer.observe(main);
  }
  schedule();
  // Recheck briefly when fonts, CMS sections or images shift the initial layout.
  // Stop immediately on user interaction, navigation, or component unmount.
  for (const delay of [100, 350, 1000, 2500, 5000, 8000]) {
    timers.push(win.setTimeout(schedule, delay));
  }
  timers.push(win.setTimeout(stop, 8200));
  return stop;
}
