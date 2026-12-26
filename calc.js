'use strict';

// Vietnam Gross <-> Net Salary engine (2025-2026 statutory rates, VND/month).
// - Base salary (Luong co so, Decree 73/2024/ND-CP): 2,340,000 VND -> BHXH/BHYT cap = 46,800,000 VND
// - Regional minimum wages (Decree 74/2024/ND-CP): I: 4.96M, II: 4.41M, III: 3.86M, IV: 3.45M -> BHTN cap = 20x
// - Employee insurance: BHXH 8%, BHYT 1.5%, BHTN 1% (total 10.5%)
// - Employer insurance: BHXH 17.5%, BHYT 3%, BHTN 1% (total 21.5%)
// - Family deductions: 11,000,000 VND personal + 4,400,000 VND per dependent
// - 7-tier progressive PIT: 5%, 10%, 15%, 20%, 25%, 30%, 35%

const BASE_SALARY = 2340000;
const BHXH_BHYT_CAP = BASE_SALARY * 20; // 46,800,000 VND
const PERSONAL_DEDUCTION = 11000000;
const DEPENDENT_DEDUCTION = 4400000;

const REGIONAL_MIN_WAGE = Object.freeze({
  1: 4960000,
  2: 4410000,
  3: 3860000,
  4: 3450000
});

const PIT_BRACKETS = Object.freeze([
  { tier: 1, limit: 5000000, rate: 0.05 },
  { tier: 2, limit: 10000000, rate: 0.10 },
  { tier: 3, limit: 18000000, rate: 0.15 },
  { tier: 4, limit: 32000000, rate: 0.20 },
  { tier: 5, limit: 52000000, rate: 0.25 },
  { tier: 6, limit: 80000000, rate: 0.30 },
  { tier: 7, limit: Infinity, rate: 0.35 }
]);

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const direction = input.direction === 'net-to-gross' ? 'net-to-gross' : 'gross-to-net';
  const salary = Math.round(clampNumber(input.salary, 0, 1000000000, 30000000));
  const dependents = Math.round(clampNumber(input.dependents, 0, 20, 0));
  const regionNum = Number(input.region);
  const region = [1, 2, 3, 4].includes(regionNum) ? regionNum : 1;
  const insBaseMode = input.insBaseMode === 'custom' ? 'custom' : 'full';
  const customInsBase = Math.round(clampNumber(input.customInsBase, 0, 1000000000, 5500000));
  return { direction, salary, dependents, region, insBaseMode, customInsBase };
}

function computePit(taxableIncome) {
  const ti = Math.max(0, Math.round(Number(taxableIncome) || 0));
  let prevLimit = 0;
  let totalTax = 0;
  const tiers = [];

  for (const b of PIT_BRACKETS) {
    const span = b.limit === Infinity ? Infinity : b.limit - prevLimit;
    const taxableSlice = ti > prevLimit ? Math.min(ti - prevLimit, span) : 0;
    const tax = Math.round(taxableSlice * b.rate);
    totalTax += tax;
    tiers.push({
      tier: b.tier,
      from: prevLimit,
      to: b.limit,
      rate: b.rate,
      taxableSlice,
      tax
    });
    prevLimit = b.limit;
  }

  return { taxableIncome: ti, totalTax, tiers };
}

function grossToNet(grossAmount, options = {}) {
  const gross = Math.max(0, Math.round(Number(grossAmount) || 0));
  const region = [1, 2, 3, 4].includes(Number(options.region)) ? Number(options.region) : 1;
  const dependents = Math.max(0, Math.round(Number(options.dependents) || 0));
  const insBaseMode = options.insBaseMode === 'custom' ? 'custom' : 'full';
  const customInsBase = Math.max(0, Math.round(Number(options.customInsBase) || 0));

  const minWage = REGIONAL_MIN_WAGE[region];
  const bhtnCap = minWage * 20;
  const rawInsBase = insBaseMode === 'custom' ? Math.min(gross, customInsBase) : gross;

  const bhxhBase = Math.min(rawInsBase, BHXH_BHYT_CAP);
  const bhytBase = Math.min(rawInsBase, BHXH_BHYT_CAP);
  const bhtnBase = Math.min(rawInsBase, bhtnCap);

  const bhxh = Math.round(bhxhBase * 0.08);
  const bhyt = Math.round(bhytBase * 0.015);
  const bhtn = Math.round(bhtnBase * 0.01);
  const totalInsurance = bhxh + bhyt + bhtn;

  const preTaxIncome = Math.max(0, gross - totalInsurance);
  const personalDeduction = PERSONAL_DEDUCTION;
  const dependentDeduction = dependents * DEPENDENT_DEDUCTION;
  const totalDeduction = personalDeduction + dependentDeduction;
  const taxableIncome = Math.max(0, preTaxIncome - totalDeduction);

  const pitResult = computePit(taxableIncome);
  const pit = pitResult.totalTax;
  const net = Math.max(0, preTaxIncome - pit);

  // Employer contributions (for employer cost transparency)
  const empBhxh = Math.round(bhxhBase * 0.175);
  const empBhyt = Math.round(bhytBase * 0.03);
  const empBhtn = Math.round(bhtnBase * 0.01);
  const employerInsurance = empBhxh + empBhyt + empBhtn;
  const employerTotalCost = gross + employerInsurance;

  return {
    gross,
    net,
    region,
    minWage,
    bhxhBhyTCap: BHXH_BHYT_CAP,
    bhtnCap,
    insBase: rawInsBase,
    bhxh,
    bhyt,
    bhtn,
    totalInsurance,
    preTaxIncome,
    personalDeduction,
    dependentDeduction,
    totalDeduction,
    taxableIncome,
    pit,
    pitTiers: pitResult.tiers,
    employerBhxh: empBhxh,
    employerBhyt: empBhyt,
    employerBhtn: empBhtn,
    employerInsurance,
    employerTotalCost,
    netRatio: gross > 0 ? net / gross : 1
  };
}

function netToGross(targetNetAmount, options = {}) {
  const targetNet = Math.max(0, Math.round(Number(targetNetAmount) || 0));
  if (targetNet === 0) return grossToNet(0, options);

  let lo = targetNet;
  let hi = Math.max(targetNet * 2 + 50000000, 100000000);
  while (grossToNet(hi, options).net < targetNet && hi < 5000000000) {
    hi *= 2;
  }

  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const res = grossToNet(mid, options);
    if (res.net < targetNet) lo = mid + 1;
    else hi = mid;
  }

  // Refine within +-2 VND to match exact integer targetNet when rounding steps occur.
  let best = grossToNet(lo, options);
  let bestDiff = Math.abs(best.net - targetNet);
  for (let candidate = Math.max(0, lo - 2); candidate <= lo + 2; candidate++) {
    const probe = grossToNet(candidate, options);
    const diff = Math.abs(probe.net - targetNet);
    if (diff < bestDiff) {
      best = probe;
      bestDiff = diff;
    }
  }
  return best;
}

function calculateSalary(config) {
  const cfg = normalizeConfig(config);
  const breakdown = cfg.direction === 'net-to-gross'
    ? netToGross(cfg.salary, cfg)
    : grossToNet(cfg.salary, cfg);
  return { config: cfg, ...breakdown };
}

if (typeof module !== 'undefined') {
  module.exports = {
    BASE_SALARY,
    BHXH_BHYT_CAP,
    PERSONAL_DEDUCTION,
    DEPENDENT_DEDUCTION,
    REGIONAL_MIN_WAGE,
    PIT_BRACKETS,
    normalizeConfig,
    computePit,
    grossToNet,
    netToGross,
    calculateSalary
  };
}
