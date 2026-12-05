import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { Reveal, EASE_OUT_EXPO } from '../components/common/MotionPrimitives';
import { InteractivePhoneShowcase } from '../components/product-preview/InteractivePhoneShowcase';
import { SHOWCASE_TABS, ShowcaseTabId } from '../data/paisaroData';

export const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>('overview');
  const prefersReduced = useReducedMotion();

  const currentTab = SHOWCASE_TABS.find((t) => t.id === activeTab) ?? SHOWCASE_TABS[0];

  return (
    <section id="product-preview" className="bg-[#F6F8F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
              Interactive application preview · Pre-launch concept
            </p>
            <h2 className="mt-3 font-display paisaro-section-title font-extrabold text-[#101C16]">
              Your entire financial life, beautifully organized.
            </h2>
          </Reveal>
        </div>

        {/* Accessible segmented tab bar with sliding active indicator */}
        <div
          role="tablist"
          aria-label="Paisaro product preview screens"
          className="mt-10 flex flex-wrap gap-2 border-b border-[#DCE4DC] pb-4"
        >
          {SHOWCASE_TABS.map((tab) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[44px] rounded-xl px-4.5 py-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30] ${
                  isSelected
                    ? 'text-white'
                    : 'bg-white text-[#4A5A51] border border-[#DCE4DC] hover:text-[#101C16] hover:border-[#103E30]/45'
                }`}
              >
                {isSelected && (
                  <motion.span
                    {...(prefersReduced ? {} : { layoutId: 'showcase-active-tab' })}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0 rounded-xl bg-[#103E30]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Split showcase content with desktop-only sticky alignment */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Synced editorial explanation */}
          <div
            role="tabpanel"
            id={`panel-${currentTab.id}`}
            aria-labelledby={`tab-${currentTab.id}`}
            className="lg:col-span-6 lg:pt-8"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentTab.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                className="space-y-6"
              >
                <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
                  {currentTab.eyebrow}
                </p>
                <h3 className="font-display text-2xl sm:text-[2rem] font-extrabold tracking-tight leading-tight text-[#101C16]">
                  {currentTab.title}
                </h3>
                <p className="text-base leading-relaxed text-[#4A5A51] max-w-xl">
                  {currentTab.description}
                </p>

                <ul className="space-y-3.5 pt-2">
                  {currentTab.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#101C16]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B8F47C] text-[#103E30]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="pt-5 border-t border-[#DCE4DC] text-xs font-medium text-[#4A5A51]">
                  Interactive tip: Tap tabs inside the phone frame, filter transactions by UPI or
                  Cash, or tap highlighted bill dates on the calendar screen.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Realistic interactive mobile mockup */}
          <div className="lg:col-span-6">
            <InteractivePhoneShowcase activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        </div>
      </div>
    </section>
  );
};
