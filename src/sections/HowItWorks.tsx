import React from 'react';
import { CreditCard, Landmark, Wallet } from 'lucide-react';
import { Reveal } from '../components/common/MotionPrimitives';
import {
  DEMO_ACCOUNTS,
  DEMO_SAFE_TO_SPEND_BREAKDOWN,
  FEATURE_CATEGORIES,
} from '../data/paisaroData';
import { formatINR } from '../utils/currency';

export const HowItWorks: React.FC = () => {
  const topCategories = [
    { label: FEATURE_CATEGORIES[0].name, pct: 78, amount: FEATURE_CATEGORIES[0].amount },
    { label: FEATURE_CATEGORIES[1].name, pct: 52, amount: FEATURE_CATEGORIES[1].amount },
    { label: FEATURE_CATEGORIES[3].name, pct: 24, amount: FEATURE_CATEGORIES[3].amount },
  ];

  return (
    <section
      id="how-it-works"
      className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#DCE4DC]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
            Three clear steps
          </p>
          <h2 className="mt-3 font-display paisaro-section-title font-extrabold text-[#101C16]">
            Better money habits start here.
          </h2>
        </Reveal>

        <div className="relative mt-12 sm:mt-14">
          {/* Subtle desktop step connector line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-12 right-12 h-px bg-[#DCE4DC]"
          />

          <div className="grid grid-cols-1 gap-6 lg:gap-8 lg:grid-cols-3">
            {/* Step 01: Organize your money */}
            <Reveal className="relative flex flex-col justify-between rounded-3xl border border-[#DCE4DC] bg-[#F6F8F4] p-7">
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#103E30] font-display text-base font-extrabold text-[#B8F47C] tabular-nums relative z-10">
                  01
                </div>
                <h3 className="mt-6 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#101C16]">
                  Organize your money
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A51]">
                  Bring your bank accounts, pocket cash, and credit cards into one calm workspace —
                  with zero banking passwords or UPI PINs.
                </p>
              </div>

              {/* Miniature product demonstration: Account stack */}
              <div className="mt-7 rounded-2xl border border-[#DCE4DC] bg-white p-4 space-y-2.5">
                {[
                  { label: 'Salary Account', amount: DEMO_ACCOUNTS.salaryAccount, Icon: Landmark },
                  { label: 'Cash Wallet', amount: DEMO_ACCOUNTS.cashWallet, Icon: Wallet },
                  { label: 'Credit Card', amount: DEMO_ACCOUNTS.creditCardUnbilled, Icon: CreditCard },
                ].map(({ label, amount, Icon }) => (
                  <div key={label} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-semibold text-[#101C16]">
                      <Icon className="h-3.5 w-3.5 text-[#1B6B5C]" aria-hidden="true" />
                      {label}
                    </span>
                    <span className="font-bold text-[#101C16] tabular-nums">
                      {formatINR(amount)}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Step 02: Understand your spending */}
            <Reveal
              delay={0.05}
              className="relative flex flex-col justify-between rounded-3xl border border-[#DCE4DC] bg-[#F6F8F4] p-7"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#103E30] font-display text-base font-extrabold text-[#B8F47C] tabular-nums relative z-10">
                  02
                </div>
                <h3 className="mt-6 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#101C16]">
                  Understand your spending
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A51]">
                  Categorize everyday transactions and immediately spot monthly patterns across
                  groceries, rent, travel, and bills.
                </p>
              </div>

              {/* Miniature product demonstration: Reconciled category bars */}
              <div className="mt-7 rounded-2xl border border-[#DCE4DC] bg-white p-4 space-y-3">
                {topCategories.map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between text-[11.5px]">
                      <span className="font-semibold text-[#101C16]">{bar.label}</span>
                      <span className="font-bold text-[#103E30] tabular-nums">
                        {formatINR(bar.amount)}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#EBF0EB] overflow-hidden">
                      <div
                        style={{ width: `${bar.pct}%` }}
                        className="h-full rounded-full bg-[#278674]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Step 03: Plan your next move */}
            <Reveal
              delay={0.1}
              className="relative flex flex-col justify-between rounded-3xl border border-[#DCE4DC] bg-[#F6F8F4] p-7"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#103E30] font-display text-base font-extrabold text-[#B8F47C] tabular-nums relative z-10">
                  03
                </div>
                <h3 className="mt-6 font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#101C16]">
                  Plan your next move
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A51]">
                  Set realistic budgets, grow savings goals, and rely on your daily safe-to-spend
                  number before every purchase.
                </p>
              </div>

              {/* Miniature product demonstration: Safe-to-spend + Goal milestone */}
              <div className="mt-7 rounded-2xl bg-[#103E30] p-4 text-white space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11.5px] font-medium text-[#D6E6DF]">
                    Daily safe-to-spend
                  </span>
                  <span className="font-display text-lg font-extrabold text-[#B8F47C] tabular-nums">
                    {formatINR(DEMO_SAFE_TO_SPEND_BREAKDOWN.dailyAllowance)}/day
                  </span>
                </div>
                <div className="pt-2.5 border-t border-white/15 flex items-center justify-between text-[11.5px]">
                  <span className="text-[#E4EFEA]">Emergency fund pace</span>
                  <span className="font-semibold text-white tabular-nums">68% · On track</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
