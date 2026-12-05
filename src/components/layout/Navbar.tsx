import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PaisaroLogo } from '../common/PaisaroLogo';
import { NAV_ITEMS } from '../../data/paisaroData';
import { useScrolled } from '../../hooks/useScrolled';
import { useActiveSection } from '../../hooks/useActiveSection';
import { EASE_OUT_EXPO } from '../common/MotionPrimitives';

export const Navbar: React.FC = () => {
  const scrolled = useScrolled(16);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#F6F8F4]/90 backdrop-blur-md border-b border-[#E1E7E1] shadow-[0_1px_12px_rgba(16,28,22,0.04)]'
          : 'bg-[#F6F8F4] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#top"
          aria-label="Paisaro home"
          className="rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103E30] shrink-0"
        >
          <PaisaroLogo variant="dark" size="md" />
        </a>

        {/* Zone 2: 5 concise single-line text links with active scroll-spy indicator */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'true' : undefined}
                className={`relative py-2 text-[14px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#103E30] rounded ${
                  isActive
                    ? 'text-[#103E30] font-semibold'
                    : 'text-[#4A5A51] hover:text-[#101C16]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    {...(prefersReduced ? {} : { layoutId: 'nav-active-underline' })}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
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
            href="#early-access"
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#103E30] px-4.5 py-2.5 text-[14px] font-semibold text-white shadow-[0_2px_10px_rgba(16,62,48,0.16)] transition-all duration-150 hover:bg-[#17513F] hover:shadow-[0_4px_14px_rgba(16,62,48,0.22)] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30]"
          >
            Get early access
          </a>

          <button
            type="button"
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
            className="lg:hidden border-b border-[#E1E7E1] bg-white px-5 pb-6 pt-3 shadow-[0_14px_32px_rgba(16,28,22,0.08)]"
          >
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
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
                href="#early-access"
                onClick={handleNavClick}
                className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#103E30] px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#17513F]"
              >
                Get early access
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
