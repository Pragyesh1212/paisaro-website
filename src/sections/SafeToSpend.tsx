import React from 'react';
import { Reveal } from '../components/common/MotionPrimitives';
import { SafeToSpendCalculator } from '../components/calculator/SafeToSpendCalculator';

export const SafeToSpend: React.FC = () => {
  return (
    <section
      id="safe-to-spend"
      className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#DCE4DC]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
            Interactive planned-feature demonstration
          </p>
          <h2 className="mt-3 font-display paisaro-section-title font-extrabold text-[#101C16]">
            Can you afford that extra coffee?
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4A5A51]">
            Know how much you can comfortably spend without compromising upcoming bills or savings
            goals. Adjust the values below to experience Paisaro&apos;s safe-to-spend logic live.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-10 sm:mt-12">
          <SafeToSpendCalculator />
        </Reveal>
      </div>
    </section>
  );
};
