import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, EASE_OUT_EXPO } from '../components/common/MotionPrimitives';
import { AI_CONVERSATIONS } from '../data/paisaroData';
import { PaisaroLogo } from '../components/common/PaisaroLogo';
import { PaisaroFlowBackdrop } from '../components/common/PaisaroMotif';

export const PaisaroAI: React.FC = () => {
  const [selectedId, setSelectedId] = useState(AI_CONVERSATIONS[0].id);
  const prefersReduced = useReducedMotion();

  const activeConversation =
    AI_CONVERSATIONS.find((c) => c.id === selectedId) ?? AI_CONVERSATIONS[0];

  return (
    <section
      id="paisaro-ai"
      className="relative overflow-hidden bg-[#103E30] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* Unified Paisaro dark financial-flow backdrop */}
      <PaisaroFlowBackdrop tone="dark" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: Expressive narrative & selectable questions */}
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="text-xs font-bold tracking-[0.14em] text-[#B8F47C]">
              Future feature concept · Coming in a later release
            </p>
            <h2 className="font-display paisaro-section-title font-extrabold text-white">
              Meet the future of smarter money management.
            </h2>
            <p className="text-base leading-relaxed text-[#E4EFEA]">
              Instead of sorting through rows of raw statements, future versions of Paisaro aim to
              answer plain-language questions about your spending patterns, upcoming bills, and
              savings pace.
            </p>

            {/* Interactive prompt selector */}
            <div className="pt-2 space-y-2.5" role="group" aria-label="Sample Paisaro AI questions">
              <p className="text-xs font-semibold text-[#D6E6DF]">
                Choose a question to preview an illustrative answer:
              </p>
              {AI_CONVERSATIONS.map((item) => {
                const isSelected = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={isSelected}
                    className={`w-full min-h-[48px] flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] ${
                      isSelected
                        ? 'bg-[#B8F47C] text-[#103E30] font-bold shadow-[0_10px_24px_rgba(0,0,0,0.16)]'
                        : 'bg-white/[0.08] text-white border border-white/15 hover:bg-white/[0.14]'
                    }`}
                  >
                    <span>{item.question}</span>
                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[#103E30]' : 'text-[#D6E6DF]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right column: Realistic Financial Assistant Interface */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-3xl border border-white/15 bg-[#0B2D23] p-6 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.28)]">
              {/* Assistant window header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/12">
                <div className="flex items-center gap-3">
                  <PaisaroLogo variant="light" size="sm" showWordmark={false} />
                  <div>
                    <p className="font-display text-sm font-extrabold text-white">Paisaro AI</p>
                    <p className="text-[11.5px] font-medium text-[#B8F47C]">
                      Coming in a future release · Conceptual preview
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#D6E6DF]">Fictional November ledger</span>
              </div>

              {/* Dynamic conversation body */}
              <div className="mt-5 min-h-[385px]" aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeConversation.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                    className="space-y-5"
                  >
                    {/* User message bubble */}
                    <div className="flex justify-end">
                      <div className="max-w-md rounded-2xl rounded-tr-xs bg-[#17513F] px-5 py-3.5 text-sm font-semibold text-white border border-white/15">
                        {activeConversation.question}
                      </div>
                    </div>

                    {/* Assistant response bubble */}
                    <div className="space-y-5 rounded-2xl bg-white/[0.06] p-5 sm:p-6 border border-white/12">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-xs font-bold text-[#B8F47C]">
                          {activeConversation.summary}
                        </p>
                        <span className="text-[11.5px] font-medium text-[#D6E6DF]">
                          Illustrative insight
                        </span>
                      </div>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-white">
                        {activeConversation.answer}
                      </p>

                      {/* Contextual spending / progress bar visualization */}
                      <div className="rounded-xl bg-[#0B2D23] border border-white/12 p-4 space-y-3">
                        {activeConversation.bars.map((bar) => (
                          <div key={bar.label} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-[#E4EFEA] font-medium">{bar.label}</span>
                              <span className="font-display font-bold text-white tabular-nums">
                                {bar.amount}
                              </span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-white/14 overflow-hidden">
                              <div
                                style={{ width: `${bar.percent}%` }}
                                className={`h-full rounded-full transition-all duration-300 ${
                                  bar.accent ? 'bg-[#B8F47C]' : 'bg-[#278674]'
                                }`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* 3-part insight metrics */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {activeConversation.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl bg-[#0B2D23] border border-white/12 p-3.5"
                          >
                            <p className="text-[11.5px] font-medium text-[#D6E6DF]">
                              {metric.label}
                            </p>
                            <p className="mt-1 font-display text-sm font-extrabold text-white tabular-nums">
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Illustrative budget recommendation */}
                      <div className="rounded-xl bg-[#17513F]/75 border border-[#B8F47C]/30 px-4 py-3 text-xs leading-relaxed text-[#F2F9F6]">
                        {activeConversation.recommendation}
                      </div>

                      <p className="text-[11.5px] font-medium text-[#D6E6DF]">
                        {activeConversation.note}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 pt-5 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#D6E6DF]">
                <span>Predefined interactive preview — no live AI API or personal data sent.</span>
                <span className="text-[#B8F47C] font-semibold">Future release concept</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
