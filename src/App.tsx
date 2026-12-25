import { HomeCopyProvider } from './components/content/HomeCopyContext';
import { MotionConfig, motion, useScroll } from 'motion/react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/Hero';
import { Problem } from './sections/Problem';
import { Features } from './sections/Features';
import { SafeToSpend } from './sections/SafeToSpend';
import { ScrollJourney } from './components/experience/ScrollJourney';
import { HowItWorks } from './sections/HowItWorks';
import { PaisaroAI } from './sections/PaisaroAI';
import { Privacy } from './sections/Privacy';
import { BuiltForIndia } from './sections/BuiltForIndia';
import { FutureVision } from './sections/FutureVision';
import { TeamSection, BlogSection, HomeCmsSections } from './sections/PublicCmsSections';
import PublicCmsPage from './pages/PublicCmsPage';
import { FAQ } from './sections/FAQ';
import { EarlyAccess } from './sections/EarlyAccess';

import { PrivacyPolicy } from './pages/legal/PrivacyPolicy';
import { TermsOfUse } from './pages/legal/TermsOfUse';

export default function App() {
  const pathname =
    window.location.pathname.replace(/\/+$/, '') || '/';

  if (/^\/(team|blog|pages)(\/|$)/.test(pathname)) {
    return <PublicCmsPage pathname={pathname} />;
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
  const { scrollYProgress } = useScroll();
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F8F4] text-[#101C16]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-[#103E30] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <motion.div aria-hidden="true" className="experience-progress" style={{scaleX:scrollYProgress}} />
        <Navbar />

        <main id="main-content" className="premium-page">
          <Hero />
          <Problem />
          <ScrollJourney />
          <Features />
          <SafeToSpend />
          <HowItWorks />
          <PaisaroAI />
          <Privacy />
          <BuiltForIndia />
          <FutureVision />
          <TeamSection />
          <HomeCmsSections />
          <BlogSection />
          <FAQ />
          <EarlyAccess />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
