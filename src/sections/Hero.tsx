import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HeroPhoneMockup } from '../components/product-preview/HeroPhoneMockup';
import { PaisaroFlowBackdrop } from '../components/common/PaisaroMotif';

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-x-clip bg-[#F6F8F4] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Signature Paisaro light radial wash & financial flow contour backdrop */}
      <PaisaroFlowBackdrop tone="light" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Flagship editorial proposition */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <p className="text-xs font-bold tracking-[0.16em] text-[#1B6B5C]">
              YOUR MONEY. YOUR CONTROL.
            </p>

            <h1 className="font-display paisaro-hero-title font-extrabold text-[#101C16]">
              Make every
              <br />
              <span className="relative inline-block text-[#278674] pb-1">
                paisa
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 12"
                  fill="none"
                  className="absolute bottom-0 left-0 w-full h-2.5"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8.5 C 48 2.5, 132 2.5, 178 7.5"
                    stroke="#B8F47C"
                    strokeWidth="4.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              count.
            </h1>

            <p className="max-w-[34rem] text-[16.5px] sm:text-[18.5px] leading-[1.68] text-[#4A5A51]">
              Understand where your money goes, plan what comes next and build better financial
              habits — all in one intelligent money management app.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
              <a
                href="#early-access"
                className="group inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-xl bg-[#103E30] px-8 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_14px_30px_rgba(16,62,48,0.24),inset_0_1px_0_rgba(255,255,255,0.14)] transition-all duration-150 hover:bg-[#17513F] hover:shadow-[0_18px_36px_rgba(16,62,48,0.3)] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30]"
              >
                Get early access
                <ArrowRight
                  className="h-4 w-4 text-[#B8F47C] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#features"
                className="inline-flex min-h-[54px] items-center justify-center rounded-xl border border-[#C3D0C3] bg-white px-7 py-3.5 text-[15.5px] font-semibold text-[#101C16] shadow-[0_2px_8px_rgba(16,28,22,0.04)] transition-all duration-150 hover:border-[#103E30] hover:bg-[#F6F8F4] active:scale-[0.99] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30]"
              >
                Explore Paisaro
              </a>
            </div>

            {/* Clean unboxed trust line with typographic separators */}
            <div className="pt-5 border-t border-[#D7E0D7] space-y-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13.5px] font-medium text-[#4A5A51]">
                <span>Built for everyday India</span>
                <span aria-hidden="true" className="text-[#1B6B5C] font-bold">
                  ·
                </span>
                <span>Privacy-focused design</span>
                <span aria-hidden="true" className="text-[#1B6B5C] font-bold">
                  ·
                </span>
                <span>Your money, your decisions</span>
              </div>
              <p className="text-xs font-medium text-[#4A5A51]">
                <span className="font-hindi text-[#103E30] font-semibold">पैसारो</span> · Har paise
                ka hisaab · Manage money. Live better.
              </p>
            </div>
          </div>

          {/* Right column: Complete unobstructed flagship smartphone presentation */}
          <div className="lg:col-span-6">
            <HeroPhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
};
