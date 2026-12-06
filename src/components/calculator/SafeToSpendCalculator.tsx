import { trackCalculatorUse, trackEvent } from '../../services/analytics';
import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CalendarCheck2, Coffee, RotateCcw } from 'lucide-react';
import {
  calculateSafeToSpend,
  formatPreciseINR,
} from '../../utils/currency';

interface Preset {
  label: string;
  availableBalance: number;
  upcomingBills: number;
  savingsTarget: number;
  emergencyReserve: number;
  daysUntilIncome: number;
}

const PRESETS: readonly [Preset, ...Preset[]] = [
  {
    label: 'Mid-month salaried',
    availableBalance: 48000,
    upcomingBills: 18500,
    savingsTarget: 10000,
    emergencyReserve: 5000,
    daysUntilIncome: 17,
  },
  {
    label: 'Student budget',
    availableBalance: 9500,
    upcomingBills: 2400,
    savingsTarget: 1500,
    emergencyReserve: 1000,
    daysUntilIncome: 14,
  },
  {
    label: 'Tight before payday',
    availableBalance: 16000,
    upcomingBills: 12500,
    savingsTarget: 4000,
    emergencyReserve: 2500,
    daysUntilIncome: 9,
  },
];

interface ControlFieldProps {
  id: string;
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: 'currency' | 'days';
  allowNegative?: boolean;
  resetVersion: number;
  onChange: (val: number) => void;
}

const MAX_MONETARY_INPUT = 100000000; // ₹10 Cr safe ceiling

const ControlField: React.FC<ControlFieldProps> = ({
  id,
  label,
  hint,
  value,
  min,
  max,
  step,
  unit = 'currency',
  allowNegative = false,
  resetVersion,
  onChange,
}) => {
  const [draft, setDraft] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    setDraft(null);
    setNotice(null);
  }, [resetVersion]);


const handleNumericChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const raw = e.target.value;
  setDraft(raw);

  const trimmed = raw.trim();

  if (trimmed === '' || trimmed === '-') {
    setNotice(
      'Enter a complete value. The last valid amount is retained.'
    );
    return;
  }

  const validPattern =
    unit === 'days'
      ? /^\d+$/
      : allowNegative
        ? /^-?\d+(?:\.\d{0,2})?$/
        : /^\d+(?:\.\d{0,2})?$/;

  if (!validPattern.test(trimmed)) {
    setNotice(
      unit === 'days'
        ? 'Enter a whole number of days between 0 and 365.'
        : 'Enter a valid amount with up to two decimal places.'
    );
    return;
  }

  const parsed = Number(trimmed);

  if (!Number.isFinite(parsed)) {
    setNotice('Please enter a valid number.');
    return;
  }

  if (unit === 'days') {
    if (parsed < 0 || parsed > 365) {
      setNotice('Remaining days must be between 0 and 365.');
      return;
    }
  } else {
    const minimum = allowNegative
      ? -MAX_MONETARY_INPUT
      : 0;

    if (parsed < minimum || parsed > MAX_MONETARY_INPUT) {
      setNotice(
        allowNegative
          ? 'Balance must be between -₹10 crore and ₹10 crore.'
          : 'Amount must be between ₹0 and ₹10 crore.'
      );
      return;
    }
  }

  setNotice(null);
  onChange(parsed);
};


const handleBlur = () => {
  setDraft(null);
  setNotice(null);
};

  const sliderValue = Math.min(max, Math.max(min, value));
  const pct = max > min ? Math.round(((sliderValue - min) / (max - min)) * 100) : 0;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-start justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          <label htmlFor={id} className="block text-sm font-semibold text-[#101C16]">
            {label}
          </label>
          <p className="text-xs text-[#4A5A51] mt-0.5 leading-snug">{hint}</p>
        </div>
        <div className="flex items-center rounded-xl border border-[#C8D4C8] bg-[#F6F8F4] px-2.5 sm:px-3 py-2 focus-within:border-[#103E30] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#103E30]/15 transition-all shrink-0">
          {unit === 'currency' && (
            <span className="text-xs font-semibold text-[#4A5A51] mr-1" aria-hidden="true">
              ₹
            </span>
          )}
          <input
            id={id}
            type="text"
inputMode={unit === 'days' ? 'numeric' : 'decimal'}
aria-invalid={notice !== null}
            value={draft !== null ? draft : value}
            onChange={handleNumericChange}
            onBlur={handleBlur}
            aria-describedby={notice ? `${id}-notice` : undefined}
            className="w-20 sm:w-24 bg-transparent text-right text-sm font-bold text-[#101C16] tabular-nums focus:outline-none"
          />
          {unit === 'days' && (
            <span className="text-xs font-medium text-[#4A5A51] ml-1.5">days</span>
          )}
        </div>
      </div>

      {notice && (
        <p id={`${id}-notice`} role="status" className="text-xs font-medium text-[#9A3412]">
          {notice} Results use the last accepted value.
        </p>
      )}

      <input
        type="range"
        aria-label={`${label} slider`}
        min={min}
        max={max}
        step={step}
        value={sliderValue}
        onChange={(e) => {
          setDraft(null);
          setNotice(null);
          onChange(Number(e.target.value));
        }}
        style={{ '--slider-pct': `${pct}%` } as React.CSSProperties}
        className="paisaro-slider"
      />
    </div>
  );
};

export const SafeToSpendCalculator: React.FC = () => {
  const [availableBalance, setAvailableBalance] = useState(PRESETS[0].availableBalance);
  const [upcomingBills, setUpcomingBills] = useState(PRESETS[0].upcomingBills);
  const [savingsTarget, setSavingsTarget] = useState(PRESETS[0].savingsTarget);
  const [emergencyReserve, setEmergencyReserve] = useState(PRESETS[0].emergencyReserve);
  const [daysUntilIncome, setDaysUntilIncome] = useState(PRESETS[0].daysUntilIncome);
  const [activePreset, setActivePreset] = useState<string>(PRESETS[0].label);
  const [resetVersion, setResetVersion] = useState(0);

  const result = useMemo(
    () =>
      calculateSafeToSpend({
        availableBalance,
        upcomingBills,
        savingsTarget,
        emergencyReserve,
        daysUntilIncome,
      }),
    [availableBalance, upcomingBills, savingsTarget, emergencyReserve, daysUntilIncome]
  );

  const applyPreset = (preset: Preset) => {
    setAvailableBalance(preset.availableBalance);
    setUpcomingBills(preset.upcomingBills);
    setSavingsTarget(preset.savingsTarget);
    setEmergencyReserve(preset.emergencyReserve);
    setDaysUntilIncome(preset.daysUntilIncome);
    setActivePreset(preset.label);
    setResetVersion((v) => v + 1);
  };

  const resetDefaults = () => {
    applyPreset(PRESETS[0]);
    trackCalculatorUse();
    trackEvent('calculator_reset');
  };

  const positiveBalance = Math.max(0, availableBalance);
  const totalDenominator = Math.max(1, positiveBalance, result.reservedTotal);
  const billsPct = (Math.max(0, upcomingBills) / totalDenominator) * 100;
  const savingsPct = (Math.max(0, savingsTarget) / totalDenominator) * 100;
  const reservePct = (Math.max(0, emergencyReserve) / totalDenominator) * 100;
  const freePct = (result.availableSpendingAmount / totalDenominator) * 100;

  const extraCoffeeCost = 220;
  const dailyAllowanceValue = result.dailySafeToSpend ?? 0;
  const canAffordCoffee =
    !result.hasShortfall && !result.isPaydayToday && dailyAllowanceValue >= extraCoffeeCost;

  return (
    <div className="rounded-3xl border border-[#DCE4DC] bg-white p-5 sm:p-8 lg:p-10 shadow-[0_16px_44px_rgba(16,28,22,0.05)]">
      {/* Preset scenario bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-[#DCE4DC]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#4A5A51] mr-1">Example scenarios:</span>
          {PRESETS.map((preset) => {
            const isSelected = activePreset === preset.label;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => { applyPreset(preset); trackCalculatorUse(); trackEvent('calculator_preset_selected'); }}
                className={`min-h-[42px] rounded-xl px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30] ${
                  isSelected
                    ? 'bg-[#103E30] text-white'
                    : 'border border-[#DCE4DC] bg-[#F6F8F4] text-[#101C16] hover:border-[#103E30]/50 hover:bg-white'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={resetDefaults}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-[#4A5A51] hover:text-[#103E30] hover:bg-[#F6F8F4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103E30]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset values
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive sliders & editable inputs */}
        <div className="lg:col-span-6 space-y-6">
          <ControlField
            id="calc-balance"
            label="Available balance"
            hint="Combined bank & cash available right now"
            value={availableBalance}
            min={0}
            max={250000}
            step={500}
            allowNegative
            resetVersion={resetVersion}
            onChange={(v) => {
              setAvailableBalance(v);
              setActivePreset('');
              trackCalculatorUse();
            }}
          />
          <ControlField
            id="calc-bills"
            label="Upcoming bills"
            hint="Rent, electricity, broadband, EMIs due before payday"
            value={upcomingBills}
            min={0}
            max={120000}
            step={500}
            resetVersion={resetVersion}
            onChange={(v) => {
              setUpcomingBills(v);
              setActivePreset('');
              trackCalculatorUse();
            }}
          />
          <ControlField
            id="calc-savings"
            label="Savings allocation"
            hint="Monthly amount set aside for goals"
            value={savingsTarget}
            min={0}
            max={80000}
            step={500}
            resetVersion={resetVersion}
            onChange={(v) => {
              setSavingsTarget(v);
              setActivePreset('');
              trackCalculatorUse();
            }}
          />
          <ControlField
            id="calc-reserve"
            label="Emergency reserve"
            hint="Untouched rainy-day safety buffer"
            value={emergencyReserve}
            min={0}
            max={50000}
            step={500}
            resetVersion={resetVersion}
            onChange={(v) => {
              setEmergencyReserve(v);
              setActivePreset('');
              trackCalculatorUse();
            }}
          />
          <ControlField
            id="calc-days"
            label="Days until next income"
            hint="Days remaining until your next salary or payout"
            value={daysUntilIncome}
            min={0}
            max={31}
            step={1}
            unit="days"
            resetVersion={resetVersion}
            onChange={(v) => {
              setDaysUntilIncome(Math.max(0, Math.floor(v)));
              setActivePreset('');
              trackCalculatorUse();
            }}
          />
        </div>

        {/* Right: Flagship live calculation readout */}
        <div className="lg:col-span-6 space-y-5">
          <div className="relative overflow-hidden rounded-3xl bg-[#103E30] p-6 sm:p-8 text-white shadow-[0_20px_48px_rgba(16,62,48,0.2)]">
            {/* Subtle contour accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 220"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
              preserveAspectRatio="none"
            >
              <path
                d="M-20 190 C 110 165, 220 90, 440 45"
                stroke="#B8F47C"
                strokeWidth="1.5"
              />
            </svg>

            <div className="relative flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#D6E6DF]">
                  {result.isPaydayToday
                    ? 'No daily split needed (0 days remaining)'
                    : 'Daily safe-to-spend amount'}
                </p>

                {result.isPaydayToday ? (
                  <p
                    className="mt-2.5 font-display text-3xl sm:text-[2.6rem] font-extrabold tracking-[-0.035em] leading-tight text-[#B8F47C]"
                    aria-live="polite"
                  >
                    {result.hasShortfall ? 'Shortfall today' : 'Payday today'}
                  </p>
                ) : (
                  <p
                    className="mt-2.5 font-display text-4xl sm:text-[3.5rem] font-extrabold tracking-[-0.038em] leading-none text-[#B8F47C]"
                    aria-live="polite"
                  >
                    {formatPreciseINR(dailyAllowanceValue)}
                    <span className="text-lg sm:text-xl font-semibold text-[#E4EFEA]"> / day</span>
                  </p>
                )}
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#B8F47C]">
                {result.isPaydayToday ? (
                  <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Coffee className="h-5 w-5" aria-hidden="true" />
                )}
              </div>
            </div>

            <p className="relative mt-5 text-sm text-[#E4EFEA] leading-relaxed">
              {result.hasShortfall ? (
                <>
                  Your planned bills, savings, and emergency reserve exceed your entered balance by{' '}
                  <strong className="text-white tabular-nums">
                    {formatPreciseINR(result.shortfallAmount)}
                  </strong>
                  .{' '}
                  {result.isPaydayToday
                    ? 'Total available spending stays at ₹0 until balance or commitments are adjusted.'
                    : 'Daily safe-to-spend stays at ₹0 until commitments or balance are adjusted.'}
                </>
              ) : result.isPaydayToday ? (
                <>
                  With 0 days remaining until income, no daily division is needed. Your total
                  available spending after all commitments is{' '}
                  <strong className="text-[#B8F47C] tabular-nums">
                    {formatPreciseINR(result.availableSpendingAmount)}
                  </strong>
                  .
                </>

) : canAffordCoffee ? (
  <>
    Based on your entered budget, a ₹220 coffee fits
    within your estimated daily allowance of{' '}
    <strong className="text-[#B8F47C] tabular-nums">
      {formatPreciseINR(dailyAllowanceValue)}
    </strong>
    , leaving{' '}
    <strong className="text-[#B8F47C] tabular-nums">
      {formatPreciseINR(
        dailyAllowanceValue - extraCoffeeCost
      )}
    </strong>{' '}
    of that allowance for other spending.
  </>
) : (
  <>
    Your estimated daily allowance is{' '}
    <strong className="text-[#B8F47C] tabular-nums">
      {formatPreciseINR(dailyAllowanceValue)}
    </strong>
    . A ₹220 coffee would exceed this allowance.
    Consider adjusting your spending plans.
  </>
)}

            </p>

            {/* Primary totals row */}
            <div className="relative mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-white/15">
              <div>
                <p className="text-xs font-medium text-[#D6E6DF]">Total available spending</p>
                <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-white">
                 {formatPreciseINR(result.availableSpendingAmount)}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#D6E6DF]">Total reserved money</p>
                <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold text-white">
                  {formatPreciseINR(result.reservedTotal)}
                </p>
              </div>
            </div>
          </div>

          {/* Shortfall warning banner */}
          {result.hasShortfall && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-2xl border border-[#B91C1C]/30 bg-[#FEF2F2] p-4 text-[#7F1D1D]"
            >
              <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-[#B91C1C]" aria-hidden="true" />
              <div className="text-sm leading-relaxed">
                <p className="font-bold">
                  Insufficient funds warning: {formatPreciseINR(result.shortfallAmount)} shortfall
                </p>
                <p className="mt-0.5 text-xs text-[#7F1D1D]">
                  Your planned commitments exceed your entered balance.
No additional spending is available under this plan.
                </p>
              </div>
            </div>
          )}

          {/* Financial Allocation Visualization */}
          <div className="rounded-2xl border border-[#DCE4DC] bg-[#F6F8F4] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#101C16] mb-3">
              <span>Financial allocation breakdown</span>
              <span className="text-[#4A5A51] tabular-nums">
                Balance: {formatPreciseINR(availableBalance)}
              </span>
            </div>

            <div
              className="flex h-4 w-full overflow-hidden rounded-full bg-[#DCE4DC]"
              role="img"
              aria-label="Proportional allocation bar for upcoming bills, savings allocation, emergency reserve, and available spending"
            >
              {billsPct > 0 && (
                <div
                  style={{ width: `${Math.min(100, billsPct)}%` }}
                  className="bg-[#103E30] transition-all duration-300"
                  title={`Upcoming commitments: ${formatPreciseINR(upcomingBills)}`}
                />
              )}
              {savingsPct > 0 && (
                <div
                  style={{ width: `${Math.min(100, savingsPct)}%` }}
                  className="bg-[#278674] transition-all duration-300"
                  title={`Savings allocation: ${formatPreciseINR(savingsTarget)}`}
                />
              )}
              {reservePct > 0 && (
                <div
                  style={{ width: `${Math.min(100, reservePct)}%` }}
                  className="bg-[#589C81] transition-all duration-300"
                  title={`Emergency reserve: ${formatPreciseINR(emergencyReserve)}`}
                />
              )}
              {freePct > 0 && (
                <div
                  style={{ width: `${Math.min(100, freePct)}%` }}
                  className="bg-[#B8F47C] transition-all duration-300"
                  title={`Available spending: ${formatPreciseINR(result.availableSpendingAmount)}`}
                />
              )}
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-medium text-[#4A5A51]">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#103E30]" aria-hidden="true" />
                  Upcoming commitments
                </span>
                <span className="font-bold text-[#101C16] tabular-nums">
                  {formatPreciseINR(upcomingBills)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-medium text-[#4A5A51]">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#278674]" aria-hidden="true" />
                  Savings allocation
                </span>
                <span className="font-bold text-[#101C16] tabular-nums">
                  {formatPreciseINR(savingsTarget)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-medium text-[#4A5A51]">
                  <span className="h-2.5 w-2.5 rounded-xs bg-[#589C81]" aria-hidden="true" />
                  Emergency reserve
                </span>
                <span className="font-bold text-[#101C16] tabular-nums">
                  {formatPreciseINR(emergencyReserve)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-medium text-[#4A5A51]">
                  <span
                    className="h-2.5 w-2.5 rounded-xs bg-[#B8F47C] border border-[#103E30]/25"
                    aria-hidden="true"
                  />
                  Free to spend
                </span>
                <span className="font-bold text-[#103E30] tabular-nums">
                  {formatPreciseINR(result.availableSpendingAmount)}
                </span>
              </div>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[#4A5A51]">
            Illustrative planning tool only. Calculations reflect your entered numbers and are not a
            guarantee of financial affordability or personalized financial advice.
          </p>
        </div>
      </div>
    </div>
  );
};
