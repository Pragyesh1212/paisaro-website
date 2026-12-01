import React from 'react';
import { ArrowRight, Coffee, CreditCard, Landmark, ReceiptText, TrainFront, Wallet } from 'lucide-react';
import { Reveal } from '../components/common/MotionPrimitives';
import { DEMO_ACCOUNTS } from '../data/paisaroData';
import { formatINR } from '../utils/currency';

export const Problem: React.FC = () => {
  return (
    <section
      id="why-paisaro"
      className="bg-white py-20 sm:py-24 lg:py-28 border-y border-[#DCE4DC]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
              Everyday financial friction
            </p>
            <h2 className="mt-3 font-display paisaro-section-title font-extrabold text-[#101C16]">
              Money shouldn&apos;t be complicated.
            </h2>
          </Reveal>

          <Reveal delay={0.04} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#4A5A51]">
              From UPI payments and cash expenses to monthly bills and savings goals, managing
              everyday money often feels like piecing together a puzzle every single week.
            </p>
          </Reveal>
        </div>

        {/* Three distinct visual micro-stories */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Story 1: Where did my salary go? */}
          <Reveal className="flex flex-col justify-between rounded-3xl border border-[#DCE4DC] bg-[#F6F8F4] p-7">
            <div>
              <span className="font-display text-xs font-extrabold text-[#1B6B5C] tabular-nums">
                01
              </span>
              <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#101C16]">
                Where did my salary go?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5A51]">
                Small daily UPI scans and pocket cash spends disappear silently until half your
                monthly balance feels unaccounted for.
              </p>
            </div>

            {/* Mini transaction drip illustration */}
            <div className="mt-7 rounded-2xl border border-[#DCE4DC] bg-white p-4 space-y-2.5">
              {[
                { label: 'Chai & snacks', mode: 'Cash', amount: -40, Icon: Coffee },
                { label: 'Auto & metro', mode: 'UPI', amount: -180, Icon: TrainFront },
                { label: 'Quick groceries', mode: 'UPI', amount: -340, Icon: ReceiptText },
              ].map(({ label, mode, amount, Icon }) => (
                <div key={label} className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex items-center gap-2 text-[#101C16] font-medium min-w-0">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#F6F8F4] text-[#103E30]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="truncate">{label}</span>
                    <span className="text-[#4A5A51] font-normal shrink-0">· {mode}</span>
                  </span>
                  <span className="font-bold text-[#101C16] tabular-nums shrink-0">
                    {formatINR(amount)}
                  </span>
                </div>
              ))}
              <div className="pt-2.5 mt-2.5 border-t border-[#DCE4DC] flex items-center justify-between text-xs">
                <span className="font-medium text-[#4A5A51]">47 small spends by 18th</span>
                <span className="font-display font-extrabold text-[#103E30] tabular-nums">
                  {formatINR(11840)}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Story 2: Can I afford this before payday? */}
          <Reveal
            delay={0.05}
            className="flex flex-col justify-between rounded-3xl border border-[#DCE4DC] bg-[#F6F8F4] p-7"
          >
            <div>
              <span className="font-display text-xs font-extrabold text-[#1B6B5C] tabular-nums">
                02
              </span>
              <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#101C16]">
                Can I afford this before payday?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5A51]">
                Your bank balance looks healthy—until rent, electricity, and a forgotten renewal
                claim most of it days later.
              </p>
            </div>

            {/* Balance vs Hidden commitments visual */}
            <div className="mt-7 rounded-2xl border border-[#DCE4DC] bg-white p-4 space-y-3.5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-[#4A5A51]">Bank screen shows</span>
                <span className="font-display text-base font-extrabold text-[#101C16] tabular-nums">
                  {formatINR(19400)}
                </span>
              </div>

              {/* Split bar: Committed vs Truly free */}
              <div className="space-y-1.5">
                <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#EBF0EB]">
                  <div className="w-[77%] bg-[#103E30]" />
                  <div className="w-[23%] bg-[#B8F47C]" />
                </div>
                <div className="flex justify-between text-[11px] tabular-nums">
                  <span className="font-medium text-[#4A5A51]">
                    Already due: {formatINR(14950)}
                  </span>
                  <span className="font-bold text-[#1B6B5C]">Free: {formatINR(4450)}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#DCE4DC] flex items-center justify-between text-xs text-[#4A5A51]">
                <span>Rent + Electricity + Wi-Fi</span>
                <span className="font-semibold text-[#101C16]">Due in 6 days</span>
              </div>
            </div>
          </Reveal>

          {/* Story 3: How much am I actually saving? */}
          <Reveal
            delay={0.1}
            className="flex flex-col justify-between rounded-3xl border border-[#DCE4DC] bg-[#F6F8F4] p-7"
          >
            <div>
              <span className="font-display text-xs font-extrabold text-[#1B6B5C] tabular-nums">
                03
              </span>
              <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[#101C16]">
                How much am I actually saving?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5A51]">
                With money split across salary accounts, cash in your wallet, and credit cards, it
                is hard to know your real net progress.
              </p>
            </div>

            {/* Fragmented accounts visual (reconciled with centralized DEMO_ACCOUNTS) */}
            <div className="mt-7 rounded-2xl border border-[#DCE4DC] bg-white p-4 space-y-2.5">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#F6F8F4] p-2.5">
                  <Landmark className="mx-auto h-4 w-4 text-[#103E30]" aria-hidden="true" />
                  <p className="mt-1 text-[10.5px] font-medium text-[#4A5A51]">Bank</p>
                  <p className="text-[11.5px] font-bold text-[#101C16] tabular-nums">
                    {formatINR(DEMO_ACCOUNTS.salaryAccount)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F6F8F4] p-2.5">
                  <Wallet className="mx-auto h-4 w-4 text-[#1B6B5C]" aria-hidden="true" />
                  <p className="mt-1 text-[10.5px] font-medium text-[#4A5A51]">Cash</p>
                  <p className="text-[11.5px] font-bold text-[#101C16] tabular-nums">
                    {formatINR(DEMO_ACCOUNTS.cashWallet)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F6F8F4] p-2.5">
                  <CreditCard className="mx-auto h-4 w-4 text-[#4A5A51]" aria-hidden="true" />
                  <p className="mt-1 text-[10.5px] font-medium text-[#4A5A51]">Card due</p>
                  <p className="text-[11.5px] font-bold text-[#4A5A51] tabular-nums">
                    {formatINR(DEMO_ACCOUNTS.creditCardUnbilled)}
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-[#DCE4DC] flex items-center justify-between text-xs">
                <span className="font-medium text-[#4A5A51]">Scattered across 3+ places</span>
                <span className="font-semibold text-[#103E30]">Net savings unclear</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Transition from confusion to clarity */}
        <Reveal delay={0.1} className="mt-10 sm:mt-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between rounded-3xl bg-[#103E30] px-7 py-8 sm:px-10 sm:py-9 text-white">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#B8F47C]">
                From scattered numbers to one clear picture
              </p>
              <p className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-white">
                Paisaro brings clarity to your everyday money.
              </p>
            </div>
            <a
              href="#features"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-white/12 px-5 py-2.5 text-sm font-semibold text-[#B8F47C] hover:bg-white/18 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C]"
            >
              See how it works
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
