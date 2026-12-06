import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Coffee,
  CreditCard,
  Landmark,
  ReceiptText,
  ShoppingBasket,
  TrainFront,
  Wallet,
  Zap,
} from 'lucide-react';
import {
  DEMO_ACCOUNTS,
  FEATURE_BUDGETS,
  FEATURE_CALENDAR_BILLS,
  FEATURE_GOALS,
  HERO_PREVIEW_DATA,
  SHOWCASE_TRANSACTIONS,
  ShowcaseTabId,
} from '../../data/paisaroData';
import { formatINR } from '../../utils/currency';
import { EASE_OUT_EXPO } from '../common/MotionPrimitives';
import { PaisaroLogo } from '../common/PaisaroLogo';
import { MobileDeviceFrame } from './MobileDeviceFrame';
import { DeviceDepth } from './DeviceDepth';

interface InteractivePhoneShowcaseProps {
  activeTab: ShowcaseTabId;
  onTabChange: (tab: ShowcaseTabId) => void;
}

function renderTxIcon(key: (typeof SHOWCASE_TRANSACTIONS)[number]['iconKey']) {
  switch (key) {
    case 'food':
      return ShoppingBasket;
    case 'bill':
      return Zap;
    case 'coffee':
      return Coffee;
    case 'travel':
      return TrainFront;
    case 'income':
      return ArrowDownLeft;
    default:
      return ReceiptText;
  }
}

export const InteractivePhoneShowcase: React.FC<InteractivePhoneShowcaseProps> = ({
  activeTab,
  onTabChange,
}) => {
  const prefersReduced = useReducedMotion();
  const [txFilter, setTxFilter] = useState<'All' | 'UPI' | 'Cash' | 'Card'>('All');
  const [selectedBillDay, setSelectedBillDay] = useState<number>(19);

  const filteredTransactions =
    txFilter === 'All'
      ? SHOWCASE_TRANSACTIONS
      : SHOWCASE_TRANSACTIONS.filter((t) => t.mode === txFilter);

  const activeBill =
    FEATURE_CALENDAR_BILLS.find((b) => b.day === selectedBillDay) ?? FEATURE_CALENDAR_BILLS[2];

  const totalGoalSavings = FEATURE_GOALS.reduce((sum, goal) => sum + goal.saved, 0);
  const budgetSpentPct = Math.round(
    (HERO_PREVIEW_DATA.budgetSpent / HERO_PREVIEW_DATA.budgetLimit) * 100
  );

  return (
    <div className="mx-auto w-full max-w-[356px]">
      <DeviceDepth interactive>
        <MobileDeviceFrame
        activeNav={activeTab}
        onSelectNav={onTabChange}
        statusBarTheme="light"
        ariaLabel="Interactive Paisaro mobile application preview"
        contentClassName="h-[494px] overflow-y-auto px-4 py-4"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={prefersReduced ? false : { y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="space-y-3.5"
          >
            {activeTab === 'overview' && (
              <>
                <div className="flex items-center justify-between px-0.5">
                  <PaisaroLogo variant="dark" size="xs" />
                  <span className="text-[10.5px] font-semibold text-[#4A5A51]">Nov · Demo</span>
                </div>

                <div className="rounded-2xl bg-[#103E30] p-4 text-white">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium text-[#D6E6DF]">Combined balance</p>
                      <p className="mt-1 font-display text-[27px] font-extrabold tracking-tight leading-none tabular-nums">
                        {formatINR(HERO_PREVIEW_DATA.totalBalance)}
                      </p>
                    </div>
                    <svg viewBox="0 0 64 24" className="h-6 w-16 shrink-0" aria-hidden="true">
                      <path
                        d="M2 18 C12 16, 18 9, 28 11 C38 13, 46 5, 62 4"
                        fill="none"
                        stroke="#B8F47C"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between rounded-xl bg-[#0B2D23] border border-white/15 px-3 py-2">
                    <span className="text-[11px] font-medium text-[#E4EFEA]">
                      Safe to spend today
                    </span>
                    <span className="font-display text-sm font-extrabold text-[#B8F47C] tabular-nums">
                      {formatINR(HERO_PREVIEW_DATA.safeToSpendDaily)}/day
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl border border-[#DCE4DC] bg-white p-3">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#4A5A51]">
                      <ArrowDownLeft className="h-3.5 w-3.5 text-[#1B6B5C]" aria-hidden="true" />
                      <span>Income</span>
                    </div>
                    <p className="mt-1 font-display text-base font-extrabold text-[#101C16] tabular-nums">
                      {formatINR(HERO_PREVIEW_DATA.monthlyIncome)}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#DCE4DC] bg-white p-3">
                    <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#4A5A51]">
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#101C16]" aria-hidden="true" />
                      <span>Expenses</span>
                    </div>
                    <p className="mt-1 font-display text-base font-extrabold text-[#101C16] tabular-nums">
                      {formatINR(HERO_PREVIEW_DATA.monthlyExpenses)}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#DCE4DC] bg-white p-3.5">
                  <div className="flex items-baseline justify-between mb-3">
                    <p className="text-xs font-bold text-[#101C16]">Accounts organized</p>
                    <span className="text-[10.5px] font-semibold text-[#4A5A51] tabular-nums">
                      Liquid {formatINR(DEMO_ACCOUNTS.liquidTotal)}
                    </span>
                  </div>
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2.5 text-[#101C16] font-medium">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F6F8F4] text-[#103E30]">
                          <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        Salary Account
                      </span>
                      <span className="font-bold text-[#101C16] tabular-nums">
                        {formatINR(DEMO_ACCOUNTS.salaryAccount)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2.5 text-[#101C16] font-medium">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F6F8F4] text-[#1B6B5C]">
                          <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        Cash Wallet
                      </span>
                      <span className="font-bold text-[#101C16] tabular-nums">
                        {formatINR(DEMO_ACCOUNTS.cashWallet)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2.5 text-[#101C16] font-medium">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F6F8F4] text-[#4A5A51]">
                          <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        Card Unbilled
                      </span>
                      <span className="font-bold text-[#4A5A51] tabular-nums">
                        {formatINR(DEMO_ACCOUNTS.creditCardUnbilled)}
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'transactions' && (
              <>
                <div className="flex items-baseline justify-between">
                  <h4 className="font-display text-[15px] font-extrabold text-[#101C16]">
                    November Ledger
                  </h4>
                  <span className="text-[11px] font-semibold text-[#4A5A51] tabular-nums">
                    {filteredTransactions.length} entries
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1 rounded-xl bg-[#E1E7E1] p-1">
                  {(['All', 'UPI', 'Cash', 'Card'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTxFilter(mode)}
                      aria-pressed={txFilter === mode}
                      className={`min-h-[34px] rounded-lg py-1.5 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#103E30] ${
                        txFilter === mode
                          ? 'bg-white text-[#103E30] shadow-xs'
                          : 'text-[#4A5A51] hover:text-[#101C16]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl border border-[#DCE4DC] bg-white divide-y divide-[#DCE4DC]/80">
                  {filteredTransactions.map((tx) => {
                    const Icon = renderTxIcon(tx.iconKey);
                    return (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between px-3.5 py-2.5 gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                              tx.amount > 0
                                ? 'bg-[#B8F47C]/55 text-[#103E30]'
                                : 'bg-[#F6F8F4] text-[#103E30]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#101C16]">
                              {tx.merchant}
                            </p>
                            <p className="text-[10.5px] text-[#4A5A51]">
                              {tx.category} · {tx.mode} · {tx.date}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-bold tabular-nums shrink-0 ${
                            tx.amount > 0 ? 'text-[#1B6B5C]' : 'text-[#101C16]'
                          }`}
                        >
                          {tx.amount > 0 ? `+${formatINR(tx.amount)}` : formatINR(tx.amount)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {activeTab === 'budgets' && (
              <>
                <div className="rounded-2xl bg-[#103E30] p-4 text-white">
                  <p className="text-[11px] font-medium text-[#D6E6DF]">
                    Monthly discretionary budget
                  </p>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <span className="font-display text-2xl font-extrabold text-[#B8F47C] tabular-nums">
                      {formatINR(HERO_PREVIEW_DATA.budgetRemaining)}
                    </span>
                    <span className="text-[11px] text-[#E4EFEA] tabular-nums">
                      left of {formatINR(HERO_PREVIEW_DATA.budgetLimit)}
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full rounded-full bg-white/18 overflow-hidden">
                    <div
                      style={{ width: `${budgetSpentPct}%` }}
                      className="h-full rounded-full bg-[#B8F47C]"
                    />
                  </div>
                </div>

                <div className="space-y-2.5">
                  {FEATURE_BUDGETS.map((b) => {
                    const pct = Math.min(100, Math.round((b.spent / b.limit) * 100));
                    const left = Math.max(0, b.limit - b.spent);
                    return (
                      <div
                        key={b.category}
                        className="rounded-2xl border border-[#DCE4DC] bg-white p-3.5"
                      >
                        <div className="flex items-baseline justify-between">
                          <p className="text-xs font-bold text-[#101C16]">{b.category}</p>
                          <span className="text-[11px] text-[#1B6B5C] font-semibold tabular-nums">
                            {formatINR(left)} left
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full rounded-full bg-[#EBF0EB] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#103E30]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="mt-1.5 flex justify-between text-[10.5px] font-medium text-[#4A5A51] tabular-nums">
                          <span>Spent {formatINR(b.spent)}</span>
                          <span>
                            {pct}% of {formatINR(b.limit)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {activeTab === 'goals' && (
              <>
                <div className="flex items-baseline justify-between">
                  <h4 className="font-display text-[15px] font-extrabold text-[#101C16]">
                    Active Savings Goals
                  </h4>
                  <span className="text-[11px] font-bold text-[#1B6B5C] tabular-nums">
                    {formatINR(totalGoalSavings)} saved
                  </span>
                </div>

                <div className="space-y-3">
                  {FEATURE_GOALS.map((goal) => {
                    const pct = Math.round((goal.saved / goal.target) * 100);
                    const r = 17;
                    const c = 2 * Math.PI * r;
                    const dash = (pct / 100) * c;

                    return (
                      <div
                        key={goal.name}
                        className="rounded-2xl border border-[#DCE4DC] bg-white p-3.5 flex items-center gap-3.5"
                      >
                        <div className="relative h-12 w-12 shrink-0">
                          <svg viewBox="0 0 44 44" className="h-full w-full -rotate-90">
                            <circle
                              cx="22"
                              cy="22"
                              r={r}
                              fill="none"
                              stroke="#EBF0EB"
                              strokeWidth="4.5"
                            />
                            <circle
                              cx="22"
                              cy="22"
                              r={r}
                              fill="none"
                              stroke="#278674"
                              strokeWidth="4.5"
                              strokeLinecap="round"
                              strokeDasharray={`${dash} ${c}`}
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center font-display text-[10px] font-extrabold text-[#103E30] tabular-nums">
                            {pct}%
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-xs font-bold text-[#101C16] truncate">
                              {goal.name}
                            </p>
                            <span className="text-[10.5px] font-medium text-[#4A5A51] shrink-0">
                              {goal.eta}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] font-semibold text-[#103E30] tabular-nums">
                            {formatINR(goal.saved)}{' '}
                            <span className="font-normal text-[#4A5A51]">
                              / {formatINR(goal.target)}
                            </span>
                          </p>
                          <p className="mt-0.5 text-[10.5px] text-[#1B6B5C] font-semibold tabular-nums">
                            +{formatINR(goal.monthly)} planned monthly
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {activeTab === 'calendar' && (
              <>
                <div className="flex items-baseline justify-between">
                  <h4 className="font-display text-[15px] font-extrabold text-[#101C16]">
                    November Bill Calendar
                  </h4>
                  <span className="text-[10.5px] font-semibold text-[#1B6B5C]">
                    Tap highlighted date
                  </span>
                </div>

                <div className="rounded-2xl border border-[#DCE4DC] bg-white p-3">
                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-[#4A5A51] mb-2">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                      <span key={`${d}-${i}`}>{d}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => {
                      const bill = FEATURE_CALENDAR_BILLS.find((b) => b.day === day);
                      const isSelected = selectedBillDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          disabled={!bill}
                          onClick={() => bill && setSelectedBillDay(day)}
                          aria-label={bill ? `${day} November: ${bill.label}` : `${day} November`}
                          className={`h-8 w-full rounded-lg text-[11px] tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-[#103E30] ${
                            isSelected
                              ? 'bg-[#103E30] text-[#B8F47C] font-bold'
                              : bill
                              ? 'bg-[#B8F47C]/60 text-[#103E30] font-bold hover:bg-[#B8F47C]'
                              : 'text-[#4A5A51] cursor-default'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#103E30] p-4 text-white">
                  <div className="flex items-center justify-between text-[11px] text-[#D6E6DF]">
                    <span>
                      {activeBill.day} November · {activeBill.cadence}
                    </span>
                    <span className="text-[#B8F47C] font-semibold">{activeBill.status}</span>
                  </div>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <p className="font-display text-sm font-bold">{activeBill.label}</p>
                    <p className="font-display text-lg font-extrabold tabular-nums">
                      {formatINR(activeBill.amount)}
                    </p>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </MobileDeviceFrame>
        </DeviceDepth>

      <p className="mt-4 text-center text-xs font-medium text-[#4A5A51]">
        Interactive preview · Illustrative November demo data
      </p>
    </div>
  );
};
