import { lazy, Suspense, useEffect } from 'react';
import { restoreInitialWaitlistAnchor } from './hooks/initialWaitlistAnchor';
import { HomeCopyProvider } from './components/content/HomeCopyContext';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import HybridHomepage from './sections/HybridHomepage';
const PublicCmsPage = lazy(() => import('./pages/PublicCmsPage'));

import { PrivacyPolicy } from './pages/legal/PrivacyPolicy';
import { TermsOfUse } from './pages/legal/TermsOfUse';

export default function App() {
  const pathname =
    window.location.pathname.replace(/\/+$/, '') || '/';

  useEffect(() => { if (pathname === '/' && window.location.hash === '#team') window.location.replace('/team'); }, [pathname]);
  useEffect(() => restoreInitialWaitlistAnchor(), [pathname]);

  if (/^\/(team|blog|pages)(\/|$)/.test(pathname)) {
    return <Suspense fallback={<main className="min-h-screen grid place-items-center" role="status">Loading Paisaro…</main>}><PublicCmsPage pathname={pathname} /></Suspense>;
  }

  if (pathname === '/privacy') {
    return <PrivacyPolicy />;
  }

  if (pathname === '/terms') {
    return <TermsOfUse />;
  }

  return <HomeCopyProvider><HomepageLayout /></HomeCopyProvider>;
}

// Shared by the public route and the private, in-memory draft preview.
export function HomepageLayout() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F8F4] text-[#101C16]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-[#103E30] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="hybrid-page">
          <HybridHomepage />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
