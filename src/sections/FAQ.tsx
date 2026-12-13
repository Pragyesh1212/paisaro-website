import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Reveal, EASE_OUT_EXPO } from '../components/common/MotionPrimitives';
import { FAQ_ITEMS } from '../data/paisaroData';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="bg-[#F6F8F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        <Reveal className="text-left sm:text-center max-w-2xl sm:mx-auto">
          <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
            Frequently asked questions
          </p>
          <h2 className="mt-3 font-display paisaro-section-title font-extrabold text-[#101C16]">
            Straightforward answers before launch.
          </h2>
          <p className="mt-4 text-base text-[#4A5A51]">
            Everything you should know about what Paisaro is building—and what it is not.
          </p>
        </Reveal>

        <div className="mt-12 divide-y divide-[#DCE4DC] rounded-3xl border border-[#DCE4DC] bg-white px-5 sm:px-9 shadow-[0_10px_32px_rgba(16,28,22,0.03)]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.question} className="py-1.5">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="flex w-full min-h-[58px] items-center justify-between gap-4 py-4 text-left font-display text-base sm:text-[17.5px] font-bold text-[#101C16] hover:text-[#103E30] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30] rounded-lg"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen ? 'bg-[#103E30] text-[#B8F47C]' : 'bg-[#F6F8F4] text-[#4A5A51]'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-4 sm:pr-8 text-[15px] leading-[1.7] text-[#4A5A51]">
                        {item.answer}
                        {item.link && (
                          <>{' '}<a href={item.link.href} className="font-semibold text-[#103E30] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30] rounded">{item.link.label}</a></>
                        )}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
