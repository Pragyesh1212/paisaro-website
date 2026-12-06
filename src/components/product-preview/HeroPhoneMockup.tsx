import React from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Coffee,
  ShoppingBasket,
  TrainFront,
  Zap,
} from 'lucide-react';
import { HERO_PREVIEW_DATA, HeroTransaction } from '../../data/paisaroData';
import { formatINR } from '../../utils/currency';
import { PaisaroLogo } from '../common/PaisaroLogo';
import { MobileDeviceFrame } from './MobileDeviceFrame';
import { DeviceDepth } from './DeviceDepth';

function getTxIcon(category: HeroTransaction['category']) {
  switch (category) {
    case 'Groceries':
      return ShoppingBasket;
    case 'Commute':
      return TrainFront;
    case 'Food':
      return Coffee;
    default:
      return Zap;
  }
}

function buildSmoothPath(pts: { x: number; y: number }[]): string {
  const firstPoint = pts[0];

  if (!firstPoint) return '';

  let d = `M ${firstPoint.x.toFixed(1)} ${firstPoint.y.toFixed(1)}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];

    if (!p0 || !p1) continue;

    const cpX = (p0.x + p1.x) / 2;

    d += ` C ${cpX.toFixed(1)} ${p0.y.toFixed(1)}, ${cpX.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
  }

  return d;
}

export const HeroPhoneMockup: React.FC = () => {
  const chartWidth = 246;
  const chartHeight = 70;
  const maxVal = 66;
  const points = HERO_PREVIEW_DATA.trendPoints.map((pt, idx) => {
    const x = (idx / (HERO_PREVIEW_DATA.trendPoints.length - 1)) * chartWidth;
    const y = chartHeight - (pt.value / maxVal) * (chartHeight - 16) - 6;
    return { x, y, ...pt };
  });

  const smoothLine = buildSmoothPath(points);
  const smoothArea = `${smoothLine} L ${chartWidth} ${chartHeight} L 0 ${chartHeight} Z`;

  return (
    <div className="relative mx-auto w-full max-w-[460px] xl:max-w-[580px] py-2">
      {/* Subtle architectural backing plate behind the device */}
      <div
        aria-hidden="true"
        className="hero-backing pointer-events-none absolute inset-x-3 sm:inset-x-8 top-8 bottom-12 rounded-[40px] border border-[#DCE4DC] bg-white/85 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset] overflow-hidden"
      >
        <svg
          viewBox="0 0 480 540"
          fill="none"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-30 430 C 110 385, 220 265, 345 190 C 410 150, 460 128, 520 96"
            stroke="#278674"
            strokeOpacity="0.15"
            strokeWidth="1.25"
          />
          <path
            d="M-20 485 C 140 430, 260 320, 390 250 C 445 220, 485 202, 530 175"
            stroke="#103E30"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>
      </div>

      {/* Floating insight cards: shown on xl+ where column width guarantees zero screen clipping */}
      <div className="hero-float hero-float--savings hidden xl:block absolute -left-4 top-12 z-30 w-[178px] rounded-2xl border border-[#DCE4DC] bg-white p-3.5 shadow-[0_16px_36px_rgba(16,28,22,0.09),0_2px_6px_rgba(16,28,22,0.04)]">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold text-[#4A5A51]">Monthly savings</p>
          <span className="text-[11px] font-bold text-[#1B6B5C] tabular-nums">
            {HERO_PREVIEW_DATA.monthlySavingsPct}%
          </span>
        </div>
        <p className="mt-1 font-display text-[20px] font-extrabold text-[#103E30] tracking-tight tabular-nums">
          {formatINR(HERO_PREVIEW_DATA.monthlySavings)}
        </p>
        <div className="mt-2 h-1.5 w-full rounded-full bg-[#EBF0EB] overflow-hidden">
          <div
            style={{ width: `${HERO_PREVIEW_DATA.monthlySavingsPct}%` }}
            className="h-full rounded-full bg-[#278674]"
          />
        </div>
        <p className="mt-1.5 text-[10.5px] font-medium text-[#4A5A51] tabular-nums">
          Target {formatINR(HERO_PREVIEW_DATA.monthlySavingsTarget)} / mo
        </p>
      </div>

      <div className="hero-float hero-float--budget hidden xl:block absolute -right-4 top-44 z-30 w-[178px] rounded-2xl border border-white/15 bg-[#103E30] p-3.5 text-white shadow-[0_20px_44px_rgba(16,62,48,0.24)]">
        <p className="text-[11px] font-medium text-[#D6E6DF]">Budget remaining</p>
        <p className="mt-1 font-display text-[20px] font-extrabold text-[#B8F47C] tracking-tight tabular-nums">
          {formatINR(HERO_PREVIEW_DATA.budgetRemaining)}
        </p>
        <div className="mt-2.5 pt-2 border-t border-white/15 flex items-center justify-between text-[10.5px] text-[#D6E6DF]">
          <span>3 categories</span>
          <span className="text-[#B8F47C] font-semibold">On pace</span>
        </div>
      </div>

      <div className="hero-float hero-float--bill hidden xl:block absolute -left-3 bottom-16 z-30 w-[206px] rounded-2xl border border-[#DCE4DC] bg-white p-3.5 shadow-[0_16px_36px_rgba(16,28,22,0.09),0_2px_6px_rgba(16,28,22,0.04)]">
        <div className="flex items-start gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F6F8F4] border border-[#DCE4DC] text-[#103E30]">
            <Zap className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-[#4A5A51]">Electricity bill</p>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="font-display text-sm font-extrabold text-[#101C16] tabular-nums">
                {formatINR(HERO_PREVIEW_DATA.upcomingBillAmount)}
              </span>
              <span className="text-[10.5px] font-semibold text-[#1B6B5C]">
                {HERO_PREVIEW_DATA.upcomingBillDue}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Flagship Smartphone Shell at full natural height & proportion */}
      <div className="relative z-20">
        <DeviceDepth>
        <MobileDeviceFrame
          activeNav="overview"
          statusBarTheme="dark-forest"
          ariaLabel="Illustrative Paisaro mobile app dashboard preview"
        >
          {/* Forest-Green Balance Header inside the unified app shell */}
          <div className="relative overflow-hidden bg-[#103E30] px-5 pt-2 pb-4.5 text-white">
            {/* Subtle rupee-flow contour line inside the balance card */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 140"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
            >
              <path
                d="M-10 112 C 80 98, 150 54, 240 42 C 275 37, 305 26, 330 14"
                stroke="#B8F47C"
                strokeWidth="1.2"
              />
            </svg>

            <div className="relative flex items-center justify-between mb-3.5">
              <PaisaroLogo variant="light" size="xs" />
              <span className="text-[10.5px] font-medium text-[#D6E6DF]">November · Demo</span>
            </div>

            <div className="relative flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[10.5px] font-medium text-[#D6E6DF]">Total balance</p>
                <p className="mt-0.5 font-display text-[28px] sm:text-[31px] font-extrabold tracking-[-0.035em] leading-none tabular-nums">
                  {formatINR(HERO_PREVIEW_DATA.totalBalance)}
                </p>
              </div>
              <div className="rounded-xl bg-[#0B2D23] border border-white/15 px-2.5 py-1.5 text-right">
                <p className="text-[10px] font-medium text-[#D6E6DF]">Safe to spend</p>
                <p className="font-display text-[13.5px] font-extrabold text-[#B8F47C] tabular-nums">
                  {formatINR(HERO_PREVIEW_DATA.safeToSpendDaily)}/day
                </p>
              </div>
            </div>

            {/* Income & Expense balance strip */}
            <div className="relative mt-4 grid grid-cols-2 gap-2.5 pt-3 border-t border-white/15">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/12 text-[#B8F47C]">
                  <ArrowDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] text-[#D6E6DF]">Monthly income</p>
                  <p className="text-xs font-bold tabular-nums text-white">
                    {formatINR(HERO_PREVIEW_DATA.monthlyIncome)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/12 text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] text-[#D6E6DF]">Monthly expenses</p>
                  <p className="text-xs font-bold tabular-nums text-white">
                    {formatINR(HERO_PREVIEW_DATA.monthlyExpenses)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* App Body */}
          <div className="px-4 py-3.5 space-y-3 bg-[#F6F8F4]">
            {/* Smooth Spending Trend Line Chart */}
            <div className="rounded-2xl border border-[#DCE4DC] bg-white p-3.5">
              <div className="flex items-baseline justify-between mb-2">
                <p className="text-[11.5px] font-bold text-[#101C16]">Spending trend</p>
                <p className="text-[10.5px] font-semibold text-[#1B6B5C] tabular-nums">
                  -12% vs last week
                </p>
              </div>

              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="w-full h-[66px] overflow-visible"
                role="img"
                aria-label="Illustrative monthly spending trend smooth line chart"
              >
                <defs>
                  <linearGradient id="heroSmoothFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#278674" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#278674" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1={chartHeight * 0.35}
                  x2={chartWidth}
                  y2={chartHeight * 0.35}
                  stroke="#DCE4DC"
                  strokeDasharray="3 3"
                  strokeWidth="0.9"
                />
                <line
                  x1="0"
                  y1={chartHeight * 0.7}
                  x2={chartWidth}
                  y2={chartHeight * 0.7}
                  stroke="#DCE4DC"
                  strokeDasharray="3 3"
                  strokeWidth="0.9"
                />
                <path d={smoothArea} fill="url(#heroSmoothFill)" />
                <path
                  d={smoothLine}
                  fill="none"
                  stroke="#103E30"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {points.map((p, i) => {
                  const isLast = i === points.length - 1;
                  return (
                    <circle
                      key={p.day}
                      cx={p.x}
                      cy={p.y}
                      r={isLast ? 4.2 : 2.2}
                      fill={isLast ? '#B8F47C' : '#103E30'}
                      stroke={isLast ? '#103E30' : 'none'}
                      strokeWidth={isLast ? 2 : 0}
                    />
                  );
                })}
              </svg>

              <div className="mt-1.5 flex justify-between text-[10px] font-medium text-[#4A5A51] tabular-nums">
                <span>1 Nov</span>
                <span>13 Nov</span>
                <span>25 Nov</span>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="rounded-2xl border border-[#DCE4DC] bg-white p-3.5">
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-[11.5px] font-bold text-[#101C16]">Recent transactions</p>
                <span className="text-[10.5px] font-medium text-[#4A5A51]">Latest 3</span>
              </div>
              <div className="divide-y divide-[#DCE4DC]/80">
                {HERO_PREVIEW_DATA.recentTransactions.map((tx) => {
                  const Icon = getTxIcon(tx.category);
                  return (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between py-2 first:pt-0 last:pb-0 gap-2.5"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F6F8F4] text-[#103E30]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[11.5px] font-semibold text-[#101C16]">
                            {tx.merchant}
                          </p>
                          <p className="text-[10px] text-[#4A5A51]">
                            {tx.category} · {tx.method}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11.5px] font-bold text-[#101C16] tabular-nums shrink-0">
                        {formatINR(tx.amount)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </MobileDeviceFrame>
        </DeviceDepth>
      </div>

      {/* Compact insight summary row below phone on viewports < xl (320px–1279px) to prevent any screen overlap */}
      <div className="mt-5 grid grid-cols-3 gap-2.5 xl:hidden">
        <div className="rounded-xl border border-[#DCE4DC] bg-white p-3">
          <p className="text-[10.5px] font-semibold text-[#4A5A51]">Savings</p>
          <p className="mt-0.5 font-display text-sm font-extrabold text-[#103E30] tabular-nums">
            {formatINR(HERO_PREVIEW_DATA.monthlySavings)}
          </p>
        </div>
        <div className="rounded-xl bg-[#103E30] p-3 text-white">
          <p className="text-[10.5px] font-medium text-[#D6E6DF]">Budget left</p>
          <p className="mt-0.5 font-display text-sm font-extrabold text-[#B8F47C] tabular-nums">
            {formatINR(HERO_PREVIEW_DATA.budgetRemaining)}
          </p>
        </div>
        <div className="rounded-xl border border-[#DCE4DC] bg-white p-3">
          <p className="text-[10.5px] font-semibold text-[#4A5A51]">Power bill</p>
          <p className="mt-0.5 font-display text-sm font-extrabold text-[#101C16] tabular-nums">
            {formatINR(HERO_PREVIEW_DATA.upcomingBillAmount)}
          </p>
        </div>
      </div>

      {/* Explicit pre-launch preview label */}
      <p className="hero-demo-caption mt-4 text-center text-xs font-medium text-[#4A5A51]">
        Illustrative product preview · Fictional November demo ledger
      </p>
    </div>
  );
};
