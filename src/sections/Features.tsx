import React, { useState } from 'react';
import { Home, ShoppingBag, ShoppingBasket, TrainFront } from 'lucide-react';
import { Reveal } from '../components/common/MotionPrimitives';
import {
  DEMO_SAFE_TO_SPEND_BREAKDOWN,
  FEATURE_BUDGETS,
  FEATURE_CALENDAR_BILLS,
  FEATURE_CATEGORIES,
  FEATURE_EXPENSE_FEED,
  FEATURE_GOALS,
} from '../data/paisaroData';
import { formatINR } from '../utils/currency';

function getExpenseIcon(iconKey: (typeof FEATURE_EXPENSE_FEED)[number]['iconKey']) {
  switch (iconKey) {
    case 'food':
      return ShoppingBasket;
    case 'home':
      return Home;
    case 'travel':
      return TrainFront;
    case 'shopping':
      return ShoppingBag;
  }
}

export const Features: React.FC = () => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number>(19);

  const totalSpend = FEATURE_CATEGORIES.reduce((acc, c) => acc + c.amount, 0);
  const activeCalendarBill =
    FEATURE_CALENDAR_BILLS.find((b) => b.day === selectedCalendarDay) ??
    FEATURE_CALENDAR_BILLS[2];

  // Donut SVG geometry
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let accumulatedOffset = 0;

  return (
    <section id="features" className="bg-[#F6F8F4] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <p className="text-xs font-bold tracking-[0.14em] text-[#1B6B5C]">
              Planned core capabilities · Pre-launch preview
            </p>
            <h2 className="mt-3 font-display paisaro-section-title font-extrabold text-[#101C16]">
              Everything your money needs.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A5A51]">
              Less confusion. More clarity. Better decisions.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric 12-column Bento Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 1. Flagship Safe-to-Spend (lg:col-span-7, deep forest green) */}
          <Reveal className="lg:col-span-7 rounded-3xl bg-[#103E30] p-7 sm:p-9 text-white flex flex-col justify-between shadow-[0_18px_48px_rgba(16,62,48,0.16)]">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="max-w-md">
                <p className="text-xs font-semibold text-[#B8F47C]">Flagship planned feature</p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Know what you can spend
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#E4EFEA]">
                  See a realistic daily spending allowance calculated after Paisaro reserves money
                  for upcoming bills, card dues, emergency buffer, and monthly savings goals.
                </p>
              </div>
              <a
                href="#safe-to-spend"
                className="text-xs font-semibold text-[#B8F47C] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8F47C] rounded"
              >
                Try interactive calculator →
              </a>
            </div>

            {/* Rich allowance panel with semicircular arc gauge (always rendered full) */}
            <div className="mt-8 rounded-2xl bg-[#0B2D23] p-5 sm:p-6 border border-white/12">
              <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-6">
                {/* Semicircular allowance arc */}
                <div className="sm:col-span-5 flex flex-col items-center">
                  <svg
                    viewBox="0 0 180 102"
                    className="w-44 h-24 overflow-visible"
                    role="img"
                    aria-label="Daily safe-to-spend allowance gauge showing 850 rupees per day"
                  >
                    <path
                      d="M 18 90 A 72 72 0 0 1 162 90"
                      fill="none"
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 18 90 A 72 72 0 0 1 162 90"
                      fill="none"
                      stroke="#B8F47C"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="226"
                      strokeDashoffset="68"
                    />
                    <text
                      x="90"
                      y="72"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      className="font-display font-extrabold"
                      fontSize="26"
                    >
                      {formatINR(DEMO_SAFE_TO_SPEND_BREAKDOWN.dailyAllowance)}
                    </text>
                    <text
                      x="90"
                      y="91"
                      textAnchor="middle"
                      fill="#B8F47C"
                      fontSize="11"
                      fontWeight="600"
                    >
                      safe per day
                    </text>
                  </svg>
                </div>

                {/* Reconciled Commitments & Free Cash breakdown (sums exactly to ₹42,580) */}
                <div className="sm:col-span-7 space-y-2.5">
                  <div className="flex items-center justify-between text-xs pb-2.5 border-b border-white/12">
                    <span className="text-[#D6E6DF]">Remaining until payday</span>
                    <span className="font-bold text-white tabular-nums">
                      {DEMO_SAFE_TO_SPEND_BREAKDOWN.daysRemaining} days ·{' '}
                      {formatINR(DEMO_SAFE_TO_SPEND_BREAKDOWN.availableToSpend)} free
                    </span>
                  </div>
                  <div className="space-y-2 text-xs tabular-nums">
                    <div className="flex items-center justify-between">
                      <span className="text-[#D6E6DF]">Upcoming bills &amp; card due</span>
                      <span className="font-semibold text-white">
                        {formatINR(DEMO_SAFE_TO_SPEND_BREAKDOWN.upcomingBillsAndCard)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#D6E6DF]">Monthly savings goals</span>
                      <span className="font-semibold text-white">
                        {formatINR(DEMO_SAFE_TO_SPEND_BREAKDOWN.monthlySavingsProtected)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#D6E6DF]">Emergency reserve</span>
                      <span className="font-semibold text-white">
                        {formatINR(DEMO_SAFE_TO_SPEND_BREAKDOWN.emergencyBuffer)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-white/10">
                      <span className="text-[#B8F47C] font-semibold">Available to spend</span>
                      <span className="font-bold text-[#B8F47C]">
                        {formatINR(DEMO_SAFE_TO_SPEND_BREAKDOWN.availableToSpend)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 2. Expense Tracking (lg:col-span-5) */}
          <Reveal
            delay={0.04}
            className="lg:col-span-5 rounded-3xl border border-[#DCE4DC] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#103E30]/35 hover:shadow-[0_14px_34px_rgba(16,28,22,0.06)]"
          >
            <div>
              <p className="text-xs font-bold text-[#4A5A51]">Expense tracking · Planned</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#101C16]">
                Track every paisa
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5A51]">
                Realistic merchant categorization across food, rent, commute, and everyday shopping.
              </p>
            </div>

            <div className="mt-7 divide-y divide-[#DCE4DC] border-t border-[#DCE4DC]">
              {FEATURE_EXPENSE_FEED.map((tx) => {
                const Icon = getExpenseIcon(tx.iconKey);
                return (
                  <div key={tx.merchant} className="flex items-center justify-between py-3.5 gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6F8F4] text-[#103E30]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#101C16] truncate">
                          {tx.merchant}
                        </p>
                        <p className="text-xs text-[#4A5A51] truncate">
                          {tx.category} · {tx.mode} · {tx.date}
                        </p>
                      </div>
                    </div>
                    <span className="font-display text-sm font-extrabold text-[#101C16] tabular-nums shrink-0">
                      {formatINR(tx.amount)}
                    </span>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* 3. Budget Management (lg:col-span-5) */}
          <Reveal
            delay={0.05}
            className="lg:col-span-5 rounded-3xl border border-[#DCE4DC] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#103E30]/35 hover:shadow-[0_14px_34px_rgba(16,28,22,0.06)]"
          >
            <div>
              <p className="text-xs font-bold text-[#4A5A51]">Budget management · Planned</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#101C16]">
                Budget without the stress
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5A51]">
                Clear progress bars show category limits, current pace, and remaining allowance at
                a glance.
              </p>
            </div>

            <div className="mt-7 space-y-5">
              {FEATURE_BUDGETS.map((budget) => {
                const pct = Math.min(100, Math.round((budget.spent / budget.limit) * 100));
                const remaining = Math.max(0, budget.limit - budget.spent);
                const isHigh = pct >= 80;
                return (
                  <div key={budget.category} className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-semibold text-[#101C16]">{budget.category}</span>
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isHigh ? 'text-[#9A5B13]' : 'text-[#1B6B5C]'
                        }`}
                      >
                        {formatINR(remaining)} left
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#EBF0EB] overflow-hidden border border-[#DCE4DC]">
                      <div
                        style={{ width: `${pct}%` }}
                        className={`h-full rounded-full ${
                          isHigh ? 'bg-[#278674]' : 'bg-[#103E30]'
                        }`}
                      />
                    </div>
                    <div className="flex justify-between text-[11.5px] font-medium text-[#4A5A51] tabular-nums">
                      <span>
                        {formatINR(budget.spent)} of {formatINR(budget.limit)}
                      </span>
                      <span>
                        {pct}% · {budget.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* 4. Spending Analytics (lg:col-span-7) */}
          <Reveal
            delay={0.07}
            className="lg:col-span-7 rounded-3xl border border-[#DCE4DC] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#103E30]/35 hover:shadow-[0_14px_34px_rgba(16,28,22,0.06)]"
          >
            <div>
              <p className="text-xs font-bold text-[#4A5A51]">Spending analytics · Planned</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#101C16]">
                Understand your spending
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#4A5A51]">
                Hover or tap any category to see how your monthly outflow divides across essentials
                and discretionary spends.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-12 items-center gap-7">
              {/* Interactive SVG Donut Chart */}
              <div className="sm:col-span-5 flex justify-center">
                <div className="relative h-48 w-48">
                  <svg
                    viewBox="0 0 144 144"
                    className="h-full w-full -rotate-90"
                    role="img"
                    aria-label="Illustrative monthly spending breakdown donut chart"
                  >
                    <circle
                      cx="72"
                      cy="72"
                      r={radius}
                      fill="none"
                      stroke="#EBF0EB"
                      strokeWidth="16"
                    />
                    {FEATURE_CATEGORIES.map((cat) => {
                      const dashLength = (cat.share / 100) * circumference;
                      const strokeDasharray = `${dashLength - 3} ${circumference}`;
                      const strokeDashoffset = -accumulatedOffset;
                      accumulatedOffset += dashLength;
                      const isDimmed = hoveredCategory !== null && hoveredCategory !== cat.name;

                      return (
                        <circle
                          key={cat.name}
                          cx="72"
                          cy="72"
                          r={radius}
                          fill="none"
                          stroke={cat.color}
                          strokeWidth={hoveredCategory === cat.name ? 20 : 16}
                          strokeDasharray={strokeDasharray}
                          strokeDashoffset={strokeDashoffset}
                          className="transition-all duration-200 cursor-pointer"
                          style={{ opacity: isDimmed ? 0.35 : 1 }}
                          onMouseEnter={() => setHoveredCategory(cat.name)}
                          onMouseLeave={() => setHoveredCategory(null)}
                        />
                      );
                    })}
                  </svg>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                    <span className="text-[11px] font-semibold text-[#4A5A51]">
                      {hoveredCategory ?? 'Monthly spend'}
                    </span>
                    <span className="mt-0.5 font-display text-xl font-extrabold text-[#101C16] tabular-nums">
                      {formatINR(
                        hoveredCategory
                          ? FEATURE_CATEGORIES.find((c) => c.name === hoveredCategory)?.amount ??
                              totalSpend
                          : totalSpend
                      )}
                    </span>
                    {hoveredCategory && (
                      <span className="text-[10.5px] font-bold text-[#1B6B5C] tabular-nums">
                        {FEATURE_CATEGORIES.find((c) => c.name === hoveredCategory)?.share}% share
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Interactive Legend */}
              <div className="sm:col-span-7 space-y-2">
                {FEATURE_CATEGORIES.map((cat) => {
                  const isActive = hoveredCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onMouseEnter={() => setHoveredCategory(cat.name)}
                      onMouseLeave={() => setHoveredCategory(null)}
                      onFocus={() => setHoveredCategory(cat.name)}
                      onBlur={() => setHoveredCategory(null)}
                      onClick={() =>
                        setHoveredCategory((prev) => (prev === cat.name ? null : cat.name))
                      }
                      className={`w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#103E30] ${
                        isActive ? 'bg-[#F6F8F4]' : 'hover:bg-[#F6F8F4]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="h-3 w-3 rounded-xs shrink-0 border border-black/15"
                          style={{ backgroundColor: cat.color }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#101C16] truncate">
                            {cat.name}
                          </p>
                          <p className="text-[11.5px] text-[#4A5A51] tabular-nums">
                            {cat.count} entries · {cat.share}%
                          </p>
                        </div>
                      </div>
                      <span className="font-display text-sm font-extrabold text-[#101C16] tabular-nums shrink-0 ml-3">
                        {formatINR(cat.amount)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* 5. Savings Goals (lg:col-span-6) */}
          <Reveal
            delay={0.08}
            className="lg:col-span-6 rounded-3xl border border-[#DCE4DC] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#103E30]/35 hover:shadow-[0_14px_34px_rgba(16,28,22,0.06)]"
          >
            <div>
              <p className="text-xs font-bold text-[#4A5A51]">Savings goals · Planned</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#101C16]">
                Make your goals happen
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5A51]">
                Ring-fence progress toward an emergency buffer, a new laptop, or travel milestones
                with clear completion percentages.
              </p>
            </div>

            <div className="mt-7 space-y-3.5">
              {FEATURE_GOALS.map((goal) => {
                const pct = Math.round((goal.saved / goal.target) * 100);
                return (
                  <div
                    key={goal.name}
                    className="rounded-2xl bg-[#F6F8F4] p-4 border border-[#DCE4DC]"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[#101C16]">{goal.name}</p>
                        <p className="text-[11.5px] font-medium text-[#4A5A51]">{goal.eta}</p>
                      </div>
                      <p className="font-display text-base font-extrabold text-[#103E30] tabular-nums">
                        {pct}%
                      </p>
                    </div>
                    <div className="mt-2.5 h-2 w-full rounded-full bg-[#DCE4DC] overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className="h-full rounded-full bg-[#278674]"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-[#4A5A51] tabular-nums">
                      <span>
                        <strong className="text-[#101C16]">{formatINR(goal.saved)}</strong> of{' '}
                        {formatINR(goal.target)}
                      </span>
                      <span className="font-semibold text-[#1B6B5C]">
                        +{formatINR(goal.monthly)}/mo
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* 6. Financial Calendar (lg:col-span-6, interactive bill inspection) */}
          <Reveal
            delay={0.1}
            className="lg:col-span-6 rounded-3xl border border-[#DCE4DC] bg-white p-7 sm:p-8 flex flex-col justify-between transition-all duration-200 hover:border-[#103E30]/35 hover:shadow-[0_14px_34px_rgba(16,28,22,0.06)]"
          >
            <div>
              <p className="text-xs font-bold text-[#4A5A51]">Financial calendar · Planned</p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#101C16]">
                Never miss a bill
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5A51]">
                Spot recurring rent, broadband, electricity, and postpaid due dates on a clean
                monthly calendar. Tap a highlighted bill below.
              </p>
            </div>

            <div className="mt-7 space-y-3.5">
              {/* Interactive bill date buttons */}
              <div className="grid grid-cols-4 gap-2 rounded-2xl bg-[#F6F8F4] p-2.5 border border-[#DCE4DC]">
                {FEATURE_CALENDAR_BILLS.map((bill) => {
                  const isSelected = bill.day === selectedCalendarDay;
                  return (
                    <button
                      key={bill.day}
                      type="button"
                      onClick={() => setSelectedCalendarDay(bill.day)}
                      aria-pressed={isSelected}
                      className={`min-h-[54px] rounded-xl py-2 px-2 text-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30] ${
                        isSelected
                          ? 'bg-[#103E30] text-white shadow-xs'
                          : 'bg-white text-[#101C16] border border-[#DCE4DC] hover:border-[#103E30]/50'
                      }`}
                    >
                      <p
                        className={`text-[10.5px] font-semibold ${
                          isSelected ? 'text-[#B8F47C]' : 'text-[#4A5A51]'
                        }`}
                      >
                        Nov
                      </p>
                      <p className="font-display text-base font-extrabold tabular-nums">
                        {bill.day}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active selected bill spotlight */}
              <div className="rounded-2xl bg-[#103E30] px-5 py-4 text-white flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11.5px] text-[#B8F47C] font-semibold">
                    {activeCalendarBill.day} November · {activeCalendarBill.status}
                  </p>
                  <p className="mt-0.5 font-display text-base font-bold text-white">
                    {activeCalendarBill.label}
                  </p>
                </div>
                <p className="font-display text-xl font-extrabold tabular-nums shrink-0 text-white">
                  {formatINR(activeCalendarBill.amount)}
                </p>
              </div>

              {/* Complete list */}
              <div className="divide-y divide-[#DCE4DC] rounded-2xl border border-[#DCE4DC] bg-white overflow-hidden">
                {FEATURE_CALENDAR_BILLS.map((bill) => (
                  <button
                    key={bill.label}
                    type="button"
                    onClick={() => setSelectedCalendarDay(bill.day)}
                    className={`w-full min-h-[44px] flex items-center justify-between px-4 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#103E30] ${
                      bill.day === selectedCalendarDay
                        ? 'bg-[#F6F8F4] text-[#103E30]'
                        : 'hover:bg-[#F6F8F4]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-display text-xs font-bold text-[#1B6B5C] w-11 shrink-0 tabular-nums">
                        {bill.day} Nov
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#101C16] truncate">
                        {bill.label}
                      </span>
                    </div>
                    <span className="font-display text-xs sm:text-sm font-bold text-[#101C16] tabular-nums shrink-0 ml-3">
                      {formatINR(bill.amount)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <p className="mt-8 text-xs font-medium text-[#4A5A51]">
          Note: Interfaces and figures shown above illustrate planned capabilities in active
          pre-launch development using fictional November demo data.
        </p>
      </div>
    </section>
  );
};
