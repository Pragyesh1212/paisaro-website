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
export function calculateSafeToSpend(input: SafeToSpendInput): SafeToSpendResult {
  const balance = Number.isFinite(input.availableBalance) ? input.availableBalance : 0;
  const bills = Math.max(0, Number.isFinite(input.upcomingBills) ? input.upcomingBills : 0);
  const savings = Math.max(0, Number.isFinite(input.savingsTarget) ? input.savingsTarget : 0);
  const reserve = Math.max(0, Number.isFinite(input.emergencyReserve) ? input.emergencyReserve : 0);
  const days = Math.max(
    0,
    Math.floor(Number.isFinite(input.daysUntilIncome) ? input.daysUntilIncome : 0)
  );

  const reservedTotal = bills + savings + reserve;
  const remainingFunds = balance - reservedTotal;
  const availableSpendingAmount = Math.max(0, remainingFunds);
  const hasShortfall = remainingFunds < 0;
  const shortfallAmount = Math.max(0, -remainingFunds);
  const isPaydayToday = days === 0;

  const dailySafeToSpend = isPaydayToday ? null : availableSpendingAmount / days;

  return {
    reservedTotal,
    remainingFunds,
    availableSpendingAmount,
    dailySafeToSpend,
    hasShortfall,
    shortfallAmount,
    isPaydayToday,
  };
}
