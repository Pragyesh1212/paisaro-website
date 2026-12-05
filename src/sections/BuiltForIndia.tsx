import React from 'react';
import {
  ArrowDownLeft,
  Coffee,
  Home,
  ShoppingBasket,
  TrainFront,
  Zap,
} from 'lucide-react';
import { Reveal } from '../components/common/MotionPrimitives';
import { INDIA_DAILY_MOMENTS, INDIA_PILLARS } from '../data/paisaroData';
import { formatINR } from '../utils/currency';

const MOMENT_ICONS = [Coffee, TrainFront, ShoppingBasket, Zap, Home, ArrowDownLeft];

export const BuiltForIndia: React.FC = () => {
  return (
    <section id="built-for-india" className="bg-[#F6F8F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left editorial cultural narrative */}
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
              India-first personal finance · <span className="font-hindi">पैसारो</span>
            </p>
            <h2 className="font-display paisaro-section-title font-extrabold text-[#101C16]">
              Made for the way India manages money.
            </h2>

            <p className="font-display text-xl font-extrabold text-[#103E30]">
              Har paise ka hisaab.
            </p>

            <p className="text-base leading-relaxed text-[#4A5A51]">
              Everyday money in India moves across ₹20 roadside chai in cash, ₹60 metro rides,
              ₹850 UPI grocery runs, monthly salaries, rent, and supporting family back home.
              Paisaro is being shaped specifically for that real rhythm—not borrowed Western
              templates.
            </p>

            {/* Family responsibilities & Monthly savings editorial callouts */}
            <div className="pt-2 space-y-4">
              {INDIA_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#DCE4DC] bg-white p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-extrabold text-[#101C16]">
                      {pillar.title}
                    </h3>
                    <span className="font-hindi text-xs font-semibold text-[#1B6B5C]">
                      {pillar.hindi}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4A5A51]">{pillar.description}</p>
                  <p className="text-xs font-bold text-[#103E30] tabular-nums pt-1">
                    {pillar.highlight}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right: Miniature Indian everyday transaction stream */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-3xl border border-[#DCE4DC] bg-white p-6 sm:p-8 shadow-[0_14px_38px_rgba(16,28,22,0.04)]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#DCE4DC]">
                <div>
                  <p className="font-display text-base font-extrabold text-[#101C16]">
                    Everyday India, in one ledger
                  </p>
                  <p className="text-xs font-medium text-[#4A5A51] mt-0.5">
                    Standalone illustrative moments — from ₹20 cash chai to ₹45,000 monthly salary
                  </p>
                </div>
                <span className="font-display text-xs font-bold text-[#1B6B5C]">INR (₹)</span>
              </div>

              {/* 6 signature Indian transaction cards */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {INDIA_DAILY_MOMENTS.map((moment, idx) => {
                  const Icon = MOMENT_ICONS[idx % MOMENT_ICONS.length] ?? ShoppingBasket;
                  const isIncome = moment.amount > 0;
                  return (
                    <div
                      key={moment.title}
                      className={`rounded-2xl p-4 border transition-colors ${
                        isIncome
                          ? 'bg-[#103E30] border-[#103E30] text-white'
                          : 'bg-[#F6F8F4] border-[#DCE4DC] text-[#101C16] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            isIncome
                              ? 'bg-white/12 text-[#B8F47C]'
                              : 'bg-white border border-[#DCE4DC] text-[#103E30]'
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span
                          className={`font-display text-lg font-extrabold tabular-nums ${
                            isIncome ? 'text-[#B8F47C]' : 'text-[#101C16]'
                          }`}
                        >
                          {isIncome
                            ? `+${formatINR(moment.amount)}`
                            : formatINR(Math.abs(moment.amount))}
                        </span>
                      </div>

                      <div className="mt-4">
                        <p className="font-display text-sm font-bold">{moment.title}</p>
                        <p
                          className={`text-xs mt-0.5 ${
                            isIncome ? 'text-[#D6E6DF]' : 'text-[#4A5A51]'
                          }`}
                        >
                          {moment.mode} · {moment.time}
                        </p>
                        <p
                          className={`font-hindi text-[11.5px] font-medium mt-2 ${
                            isIncome ? 'text-[#B8F47C]' : 'text-[#1B6B5C]'
                          }`}
                        >
                          {moment.hindi}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-6 pt-4 border-t border-[#DCE4DC] text-xs leading-relaxed text-[#4A5A51]">
                Note: Paisaro is an independent personal money management application in pre-launch
                development and does not currently connect directly to UPI payment rails or banking
                networks.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
