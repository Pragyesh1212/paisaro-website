/**
 * Indian Rupee (INR) currency formatting and safe-to-spend mathematical helpers.
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

/**
 * Formats an integer or float amount in standard Indian Rupee format (e.g., ₹42,580 or -₹1,200).
 */
export function formatINR(amount: number): string {
  const safeValue = Number.isFinite(amount) ? Math.round(amount) : 0;
  if (safeValue < 0) {
    return `-${inrFormatter.format(Math.abs(safeValue))}`;
  }
  return inrFormatter.format(safeValue);
}

const preciseINRFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/**
 * Formats financial amounts without discarding paise.
 * Used for actual calculator results rather than
 * illustrative whole-rupee product previews.
 */
export function formatPreciseINR(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '—';
  }

  return preciseINRFormatter.format(amount);
}


/**
 * Formats a plain number with Indian comma grouping (e.g., 1,25,000).
 */
export function formatIndianNumber(amount: number): string {
  const safeValue = Number.isFinite(amount) ? Math.round(amount) : 0;
  return numberFormatter.format(safeValue);
}

export interface SafeToSpendInput {
  availableBalance: number;
  upcomingBills: number;
  savingsTarget: number;
  emergencyReserve: number;
  daysUntilIncome: number;
}

export interface SafeToSpendResult {
  reservedTotal: number;
  remainingFunds: number;
  availableSpendingAmount: number;
  dailySafeToSpend: number | null;
  hasShortfall: boolean;
  shortfallAmount: number;
  isPaydayToday: boolean;
}

/**
 * Computes Safe-to-Spend metrics with full mathematical rigor and edge-case handling:
 * - Remaining funds = availableBalance - upcomingBills - savingsTarget - emergencyReserve
 * - Total available spending = max(0, remainingFunds)
 * - Shortfall = max(0, -remainingFunds)
 * - Daily safe-to-spend = totalAvailableSpending / daysUntilIncome when daysUntilIncome > 0
 * - When daysUntilIncome === 0, dailySafeToSpend is null so callers display a clear payday message
 *   instead of dividing by zero or showing a misleading per-day rate.
 */

const MAX_AMOUNT = 100_000_000;
const MAX_DAYS = 365;

/**
 * Converts rupees into integer paise.
 * Monetary values are normalized to two decimal places.
 */
function toPaise(amount: number, allowNegative = false): number {
  if (!Number.isFinite(amount)) {
    return 0;
  }

  const normalized = Math.min(
    MAX_AMOUNT,
    Math.max(allowNegative ? -MAX_AMOUNT : 0, amount)
  );

  const sign = normalized < 0 ? -1 : 1;
  const [rupees, paise] = Math.abs(normalized)
    .toFixed(2)
    .split('.');

  return sign * (Number(rupees) * 100 + Number(paise));
}

/**
 * Calculates available spending using integer-paise arithmetic.
 *
 * Daily allowance is rounded down to a whole rupee
 * so that the displayed spending limit never exceeds
 * the available budget.
 */
export function calculateSafeToSpend(
  input: SafeToSpendInput
): SafeToSpendResult {
  const balance = toPaise(input.availableBalance, true);
  const bills = toPaise(input.upcomingBills);
  const savings = toPaise(input.savingsTarget);
  const reserve = toPaise(input.emergencyReserve);

  const days = Number.isFinite(input.daysUntilIncome)
    ? Math.min(
        MAX_DAYS,
        Math.max(0, Math.floor(input.daysUntilIncome))
      )
    : 0;

  const reservedTotal = bills + savings + reserve;
  const remainingFunds = balance - reservedTotal;

  const availableSpendingAmount = Math.max(0, remainingFunds);
  const shortfallAmount = Math.max(0, -remainingFunds);

  const hasShortfall = remainingFunds < 0;
  const isPaydayToday = days === 0;

  const dailySafeToSpend = isPaydayToday
    ? null
    : Math.floor(availableSpendingAmount / (days * 100));

  return {
    reservedTotal: reservedTotal / 100,
    remainingFunds: remainingFunds / 100,
    availableSpendingAmount: availableSpendingAmount / 100,
    dailySafeToSpend,
    hasShortfall,
    shortfallAmount: shortfallAmount / 100,
    isPaydayToday,
  };
}