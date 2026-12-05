import React from 'react';
import { Compass, MessageSquareText, Users } from 'lucide-react';
import { Reveal } from '../components/common/MotionPrimitives';
import { ROADMAP_MODULES } from '../data/paisaroData';
import { PaisaroLogo } from '../components/common/PaisaroLogo';

const FUTURE_ICONS = [MessageSquareText, Users, Compass];

export const FutureVision: React.FC = () => {
  const primaryModule = ROADMAP_MODULES[0];
  const futureModules = ROADMAP_MODULES.slice(1);

  return (
    <section
      id="vision"
      className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#DCE4DC]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
              Long-term Paisaro ecosystem
            </p>
            <h2 className="mt-3 font-display paisaro-section-title font-extrabold text-[#101C16]">
              Money is just the beginning.
            </h2>
          </Reveal>
          <Reveal delay={0.04} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#4A5A51]">
              Our immediate focus is crafting a dependable personal money management app. Over
              time, we envision Paisaro growing into a calm Personal Life Operating System.
            </p>
          </Reveal>
        </div>

        {/* Dominant Primary Product Anchor + Connected Future Concepts */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Flagship Initial Product: Paisaro Money */}
          <Reveal className="lg:col-span-5 rounded-3xl bg-[#103E30] p-8 sm:p-9 text-white flex flex-col justify-between shadow-[0_18px_48px_rgba(16,62,48,0.16)]">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <PaisaroLogo variant="light" size="lg" showWordmark={false} />
                <span className="font-display text-xs font-bold text-[#B8F47C] tabular-nums">
                  Stage {primaryModule.phase}
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#B8F47C]">{primaryModule.status}</p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {primaryModule.name}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#E4EFEA]">
                  {primaryModule.description}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 space-y-2.5">
              <p className="text-[11.5px] font-semibold text-[#D6E6DF]">
                Primary launch foundation
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs font-semibold text-[#B8F47C]">
                {primaryModule.capabilities.map((cap, idx) => (
                  <span key={cap} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span className="text-white/40" aria-hidden="true">
                        ·
                      </span>
                    )}
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Future Concept Modules connected visually */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {futureModules.map((mod, idx) => {
              const Icon = FUTURE_ICONS[idx % FUTURE_ICONS.length] ?? MessageSquareText;
              return (
                <Reveal
                  key={mod.name}
                  delay={0.04 + idx * 0.03}
                  className="rounded-3xl border border-[#DCE4DC] bg-[#F6F8F4] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:bg-white"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#DCE4DC] text-[#103E30]">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-extrabold text-[#1B6B5C] tabular-nums">
                        {mod.phase}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-[#101C16]">
                      {mod.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A51]">
                      {mod.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#DCE4DC]">
                    <p className="text-xs font-semibold text-[#4A5A51]">{mod.status}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <p className="mt-8 text-xs font-medium text-[#4A5A51]">
          Paisaro AI, Paisaro Family, and Paisaro Life are future ecosystem concepts—not released
          products. Personal money management remains our core focus.
        </p>
      </div>
    </section>
  );
};
