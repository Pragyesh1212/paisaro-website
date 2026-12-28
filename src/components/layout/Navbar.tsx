import { useGlobalCopy, safeContentLink } from '../content/GlobalCopy';
import { useIsHomepagePreview } from '../content/HomeCopyContext';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PaisaroLogo } from '../common/PaisaroLogo';
import { useScrolled } from '../../hooks/useScrolled';
import { useActiveSection } from '../../hooks/useActiveSection';
import { EASE_OUT_EXPO } from '../common/MotionPrimitives';

const defaultNavItems = [
  { id: 'features', href: '#features', label: 'Features' },
  { id: 'how-it-works', href: '#how-it-works', label: 'How it works' },
  { id: 'safe-to-spend', href: '#safe-to-spend', label: 'Tools' },
  { id: 'about', href: '/about/', label: 'About' },
  { id: 'team', href: '/team', label: 'Team' },
  { id: 'blog', href: '/blog', label: 'Blog' },
];

export const Navbar: React.FC = () => {
  const copy = useGlobalCopy('global-header');
  const navCopy = useGlobalCopy('global-navigation');
  const extendedNavItems = useMemo(() => defaultNavItems.map((item,i) => ({...item,label:navCopy([["f0","f1"],["f2","f3"],["f4","f5"],["f6","f7"],["f8","f9"],["f10","f11"]][i]?.[0] ?? ""),href:safeContentLink(navCopy([["f0","f1"],["f2","f3"],["f4","f5"],["f6","f7"],["f8","f9"],["f10","f11"]][i]?.[1] ?? ""))})), [navCopy]);
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const isPreview = useIsHomepagePreview();
  const onHome = pathname === '/' || isPreview;
  const siteHref = (href: string) => !onHome && href.startsWith('#') ? '/' + href : href;
  const isCurrent = (id: string) => (!onHome && id === 'team' && pathname.startsWith('/team')) || (!onHome && id === 'blog' && pathname.startsWith('/blog'));
  const scrolled = useScrolled(16);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton=useRef<HTMLButtonElement>(null);
  const prefersReduced = useReducedMotion();

  const sectionIds = useMemo(() => extendedNavItems.filter(item=>item.href.startsWith('#')).map(item=>item.id), [extendedNavItems]);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);menuButton.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white border-b border-[#DCE4DC] shadow-[0_1px_10px_rgba(16,28,22,0.04)]'
          : 'bg-white border-b border-[#E1E7E1]'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href={siteHref("#top")}
          aria-label="Paisaro home"
          className="rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103E30] shrink-0"
        >
          <PaisaroLogo variant="dark" size="md" />
        </a>

        {/* Zone 2: 5 concise single-line text links with active scroll-spy indicator */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5">
          {extendedNavItems.map((item) => {
            const isActive = (onHome && activeId === item.id) || isCurrent(item.id);
            return (
              <a
                key={item.href}
                href={siteHref(item.href)}
                aria-current={isActive ? (onHome ? 'location' : 'page') : undefined}
                className={`relative py-3 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103E30] rounded ${
                  isActive
                    ? 'text-[#103E30] font-semibold'
                    : 'text-[#334b3c] hover:text-[#101C16]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#278674]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={siteHref("#early-access")}
            className="hidden min-[420px]:inline-flex items-center justify-center rounded-lg bg-[#103E30] px-4.5 py-2.5 text-[14px] font-semibold text-white  transition-all duration-150 hover:bg-[#17513F]  active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30]"
          >{copy("f0")}</a>

          <button
            type="button"
            ref={menuButton}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-[#E1E7E1] bg-white text-[#101C16] transition-colors hover:bg-[#F6F8F4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Accessible mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="lg:hidden max-h-[calc(100dvh_-_72px)] overflow-y-auto border-b border-[#E1E7E1] bg-white px-5 pb-6 pt-3 shadow-[0_14px_32px_rgba(16,28,22,0.08)]"
          >
            <div className="flex flex-col space-y-1">
              {extendedNavItems.map((item) => {
                const isActive = (onHome && activeId === item.id) || isCurrent(item.id);
                return (
                  <a
                    key={item.href}
                    href={siteHref(item.href)}
                    onClick={handleNavClick}
                    aria-current={isActive ? (onHome ? 'location' : 'page') : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F6F8F4] text-[#103E30] font-semibold'
                        : 'text-[#101C16] hover:bg-[#F6F8F4]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-[#E1E7E1]">
              <a
                href={siteHref("#early-access")}
                onClick={handleNavClick}
                className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#103E30] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#17513F]"
              >{copy("f1")}</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
