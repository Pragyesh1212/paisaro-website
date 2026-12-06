import { useEffect, useState } from 'react';
import { findActiveSection } from './activeSection';

/** Keep explicit anchor navigation stable while the browser scrolls smoothly. */
export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    let destination: string | null = null;
    let settled = false;
    let settledY = window.scrollY;

    const update = () => {
      frame = 0;
      if (destination !== null) return;
      setActiveId(findActiveSection(elements.map((el) => ({
        id: el.id,
        top: el.getBoundingClientRect().top,
        scrollMarginTop: parseFloat(getComputedStyle(el).scrollMarginTop) || 0,
      })), window.scrollY, window.innerHeight));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const finish = () => {
      settled = true;
      settledY = window.scrollY;
    };
    const release = () => {
      destination = null;
      schedule();
    };
    const select = (hash: string) => {
      const id = hash.slice(1);
      if (!sectionIds.includes(id) && id !== 'top' && id !== 'early-access') {
        release();
        return;
      }
      destination = sectionIds.includes(id) ? id : '';
      settled = false;
      setActiveId(destination);
      settledY = window.scrollY;
    };
    const onScroll = () => {
      if (destination !== null) {
        if (settled && Math.abs(window.scrollY - settledY) > 2) release();
      }
      schedule();
    };
    const onHash = () => select(window.location.hash);
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(link instanceof HTMLAnchorElement) || link.download ||
          (link.target && link.target !== '_self')) return;
      const url = new URL(link.href);
      if (url.origin === location.origin && url.pathname === location.pathname &&
          url.search === location.search && url.hash) select(url.hash);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.target instanceof HTMLElement &&
          (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(event.target.tagName))) return;
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) release();
    };
    const onPointer = (event: PointerEvent) => {
      if (event.clientX >= document.documentElement.clientWidth) release();
    };

    document.addEventListener('click', onClick, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', finish);
    window.addEventListener('wheel', release, { passive: true });
    window.addEventListener('touchstart', release, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', onHash);
    window.addEventListener('pageshow', schedule);
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    const main = document.getElementById('main-content');
    if (main) observer?.observe(main);
    elements.forEach((el) => observer?.observe(el));
    onHash();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', finish);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchstart', release);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('pageshow', schedule);
    };
  }, [sectionIds]);

  return activeId;
}
