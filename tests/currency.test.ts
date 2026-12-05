
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  calculateSafeToSpend,
  formatINR,
  formatPreciseINR,
  formatIndianNumber,
  type SafeToSpendInput,
} from '../src/utils/currency.ts';

const defaults: SafeToSpendInput = {
  availableBalance: 0,
  upcomingBills: 0,
  savingsTarget: 0,
  emergencyReserve: 0,
  daysUntilIncome: 10,
};

function calculate(overrides: Partial<SafeToSpendInput> = {}) {
  return calculateSafeToSpend({
    ...defaults,
    ...overrides,
  });
}

// ==========================================
// 1. Existing calculator presets
// ==========================================

test('CAL-001: Mid-month salaried scenario', () => {
  const result = calculate({
    availableBalance: 48000,
    upcomingBills: 18500,
    savingsTarget: 10000,
    emergencyReserve: 5000,
    daysUntilIncome: 17,
  });

  assert.equal(result.reservedTotal, 33500);
  assert.equal(result.availableSpendingAmount, 14500);
  assert.equal(result.dailySafeToSpend, 852);
  assert.equal(result.hasShortfall, false);
});

test('CAL-002: Student budget scenario', () => {
  const result = calculate({
    availableBalance: 9500,
    upcomingBills: 2400,
    savingsTarget: 1500,
    emergencyReserve: 1000,
    daysUntilIncome: 14,
  });

  assert.equal(result.reservedTotal, 4900);
  assert.equal(result.availableSpendingAmount, 4600);
  assert.equal(result.dailySafeToSpend, 328);
});

test('CAL-003: Tight before payday scenario', () => {
  const result = calculate({
    availableBalance: 16000,
    upcomingBills: 12500,
    savingsTarget: 4000,
    emergencyReserve: 2500,
    daysUntilIncome: 9,
  });

  assert.equal(result.reservedTotal, 19000);
  assert.equal(result.remainingFunds, -3000);
  assert.equal(result.availableSpendingAmount, 0);
  assert.equal(result.dailySafeToSpend, 0);
  assert.equal(result.hasShortfall, true);
  assert.equal(result.shortfallAmount, 3000);
});

// ==========================================
// 2. Standard financial calculations
// ==========================================

test('CAL-004: Normal budget calculation', () => {
  const result = calculate({
    availableBalance: 30000,
    upcomingBills: 12000,
    savingsTarget: 5000,
    emergencyReserve: 3000,
  });

  assert.equal(result.reservedTotal, 20000);
  assert.equal(result.availableSpendingAmount, 10000);
  assert.equal(result.dailySafeToSpend, 1000);
});

test('CAL-005: Zero balance', () => {
  const result = calculate();

  assert.equal(result.dailySafeToSpend, 0);
  assert.equal(result.availableSpendingAmount, 0);
  assert.equal(result.hasShortfall, false);
});

test('CAL-006: Exact allocation of available balance', () => {
  const result = calculate({
    availableBalance: 10000,
    upcomingBills: 5000,
    savingsTarget: 3000,
    emergencyReserve: 2000,
  });

  assert.equal(result.remainingFunds, 0);
  assert.equal(result.dailySafeToSpend, 0);
  assert.equal(result.hasShortfall, false);
});

test('CAL-007: Negative available balance', () => {
  const result = calculate({
    availableBalance: -5000,
    upcomingBills: 2000,
    savingsTarget: 1000,
    emergencyReserve: 1000,
  });

  assert.equal(result.remainingFunds, -9000);
  assert.equal(result.shortfallAmount, 9000);
  assert.equal(result.dailySafeToSpend, 0);
  assert.equal(result.hasShortfall, true);
});

// ==========================================
// 3. Date and income-cycle scenarios
// ==========================================

test('CAL-008: Payday today avoids division by zero', () => {
  const result = calculate({
    availableBalance: 10000,
    upcomingBills: 2000,
    savingsTarget: 1000,
    emergencyReserve: 1000,
    daysUntilIncome: 0,
  });

  assert.equal(result.isPaydayToday, true);
  assert.equal(result.dailySafeToSpend, null);
  assert.equal(result.availableSpendingAmount, 6000);
});

test('CAL-009: One day remaining until income', () => {
  const result = calculate({
    availableBalance: 10000,
    upcomingBills: 2000,
    savingsTarget: 1000,
    emergencyReserve: 1000,
    daysUntilIncome: 1,
  });

  assert.equal(result.dailySafeToSpend, 6000);
  assert.equal(result.isPaydayToday, false);
});

test('CAL-010: Maximum supported day limit', () => {
  const result = calculate({
    availableBalance: 36500,
    daysUntilIncome: 365,
  });

  assert.equal(result.dailySafeToSpend, 100);
});

// ==========================================
// 4. Financial precision and rounding
// ==========================================

test('CAL-011: Decimal monetary precision', () => {
  const result = calculate({
    availableBalance: 100.50,
    upcomingBills: 20.25,
    savingsTarget: 10.10,
    emergencyReserve: 5.15,
    daysUntilIncome: 3,
  });

  assert.equal(result.reservedTotal, 35.50);
  assert.equal(result.remainingFunds, 65);
  assert.equal(result.dailySafeToSpend, 21);
});

test('CAL-012: Floating-point arithmetic protection', () => {
  const result = calculate({
    availableBalance: 0.30,
    upcomingBills: 0.10,
    savingsTarget: 0.20,
  });

  assert.equal(result.remainingFunds, 0);
  assert.equal(result.hasShortfall, false);
});

test('CAL-013: Conservative daily allowance rounding', () => {
  const result = calculate({
    availableBalance: 100,
    daysUntilIncome: 3,
  });

  assert.equal(result.dailySafeToSpend, 33);
});

test('CAL-014: Fractional rupee shortfall is preserved', () => {
  const result = calculate({
    availableBalance: 100.25,
    upcomingBills: 100.50,
  });

  assert.equal(result.shortfallAmount, 0.25);
  assert.equal(result.hasShortfall, true);
  assert.equal(result.dailySafeToSpend, 0);
});

test('CAL-015: Daily allowance never exceeds total funds', () => {
  for (let days = 1; days <= 365; days++) {
    const result = calculate({
      availableBalance: 14500.75,
      daysUntilIncome: days,
    });

    assert.ok(result.dailySafeToSpend !== null);

    assert.ok(
      result.dailySafeToSpend * days <=
      result.availableSpendingAmount
    );
  }
});

// ==========================================
// 5. Monetary boundaries
// ==========================================

test('CAL-016: Maximum supported monetary amount', () => {
  const result = calculate({
    availableBalance: 100000000,
    daysUntilIncome: 1,
  });

  assert.equal(result.dailySafeToSpend, 100000000);
});

test('CAL-017: Commitments exceed maximum available balance', () => {
  const result = calculate({
    availableBalance: 100000000,
    upcomingBills: 100000000,
    savingsTarget: 100000000,
    emergencyReserve: 100000000,
  });

  assert.equal(result.reservedTotal, 300000000);
  assert.equal(result.shortfallAmount, 200000000);
  assert.equal(result.dailySafeToSpend, 0);
});

// ==========================================
// 6. Currency formatting regression tests
// ==========================================

test('CAL-018: Indian currency formatting', () => {
  assert.equal(formatINR(100000), '₹1,00,000');
});

test('CAL-019: Negative currency formatting', () => {
  assert.equal(formatINR(-5000), '-₹5,000');
});

test('CAL-020: Indian number grouping', () => {
  assert.equal(formatIndianNumber(1234567), '12,34,567');
});

test('CAL-021: Preserve fractional rupee amounts', () => {
  assert.equal(formatPreciseINR(100.25), '₹100.25');
});

test('CAL-022: Preserve small monetary shortfalls', () => {
  assert.equal(formatPreciseINR(0.25), '₹0.25');
});

test('CAL-023: Preserve negative decimal amounts', () => {
  assert.equal(formatPreciseINR(-500.75), '-₹500.75');
});

test('CAL-024: Preserve Indian currency grouping', () => {
  assert.equal(
    formatPreciseINR(125000.75),
    '₹1,25,000.75'
  );
});

test('CAL-025: Avoid unnecessary decimal zeros', () => {
  assert.equal(formatPreciseINR(1000), '₹1,000');
});

test('CAL-026: Invalid currency display', () => {
  assert.equal(formatPreciseINR(NaN), '—');
  assert.equal(formatPreciseINR(Infinity), '—');
  assert.equal(formatPreciseINR(-Infinity), '—');
});
