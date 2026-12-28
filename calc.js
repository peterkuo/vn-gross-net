'use strict';

// Resident employees, monthly VND. See docs/KNOWLEDGE.md for effective dates.
const LAW_META = Object.freeze({
  region: 'VN', taxYear: 2026, effectiveFrom: '2026-01-01', reviewDue: '2026-12-31',
  authority: 'Quốc hội Việt Nam',
  officialUrl: 'https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/5/112-vbhn-vpqh.pdf'
});
const MAX_GROSS = 1000000000;
const LEGACY_BRACKETS = Object.freeze([
  { tier: 1, limit: 5000000, rate: 0.05 },
  { tier: 2, limit: 10000000, rate: 0.10 },
  { tier: 3, limit: 18000000, rate: 0.15 },
  { tier: 4, limit: 32000000, rate: 0.20 },
  { tier: 5, limit: 52000000, rate: 0.25 },
  { tier: 6, limit: 80000000, rate: 0.30 },
  { tier: 7, limit: Infinity, rate: 0.35 }
]);

const CURRENT_BRACKETS = Object.freeze([
  { tier: 1, limit: 10000000, rate: 0.05 },
  { tier: 2, limit: 30000000, rate: 0.10 },
  { tier: 3, limit: 60000000, rate: 0.20 },
  { tier: 4, limit: 100000000, rate: 0.30 },
  { tier: 5, limit: Infinity, rate: 0.35 }
]);

const current = {
  personal: 15500000, dependent: 6200000, brackets: CURRENT_BRACKETS,
  regional: [0, 5310000, 4730000, 4140000, 3700000]
};
const PERIODS = {
  '2025': {
    personal: 11000000, dependent: 4400000, brackets: LEGACY_BRACKETS,
    regional: [0, 4960000, 4410000, 3860000, 3450000], cap: 46800000
  },
  '2026H1': { ...current, cap: 46800000 },
  '2026H2': { ...current, cap: 50600000 }
};
function policy(period) {
  return Object.hasOwn(PERIODS, period) ? PERIODS[period] : PERIODS['2026H2'];
}

function numeric(value, fallback) {
  if (value === undefined) return fallback;
  if (typeof value === 'string') {
    // Keep invalid drafts visible. Browsers can silently drop commas in number fields.
    if (!/^[0-9]+$/.test(value)) return value;
    if (Number.isSafeInteger(Number(value))) return Number(value);
    return value;
  }
  return Number.isFinite(value) ? value : '';
}

// Independent contributions are rounded to the nearest dong (half up).
const contribution = (base, permille) => Math.floor((base * permille + 500) / 1000);

function normalizeConfig(input = {}) {
  const direction = input.direction === 'net-to-gross' ? 'net-to-gross' : 'gross-to-net';
  const period = Object.hasOwn(PERIODS, input.period) ? input.period : '2026H2';
  const salary = numeric(input.salary, 30000000);
  const dependents = numeric(input.dependents, 0);
  const regionNum = Number(input.region);
  const region = [1, 2, 3, 4].includes(regionNum) ? regionNum : 1;
  const insBaseMode = input.insBaseMode === 'custom' ? 'custom' : 'full';
  const customInsBase = numeric(input.customInsBase, 5500000);
  return { period, direction, salary, dependents, region, insBaseMode, customInsBase };
}

function computePit(taxableIncome, period) {
  const ti = Math.max(0, Math.round(Number(taxableIncome) || 0));
  let prevLimit = 0;
  let totalTax = 0;
  const tiers = [];

  for (const b of policy(period).brackets) {
    const span = b.limit === Infinity ? Infinity : b.limit - prevLimit;
    const taxableSlice = ti > prevLimit ? Math.min(ti - prevLimit, span) : 0;
    const tax = contribution(taxableSlice, Math.round(b.rate * 1000));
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

  const rules = policy(options.period);
  const minWage = rules.regional[region];
  const bhtnCap = minWage * 20;
  const rawInsBase = insBaseMode === 'custom' ? Math.min(gross, customInsBase) : gross;

  const bhxhBase = Math.min(rawInsBase, rules.cap);
  const bhytBase = Math.min(rawInsBase, rules.cap);
  const bhtnBase = Math.min(rawInsBase, bhtnCap);

  const bhxh = contribution(bhxhBase, 80);
  const bhyt = contribution(bhytBase, 15);
  const bhtn = contribution(bhtnBase, 10);
  const totalInsurance = bhxh + bhyt + bhtn;

  const preTaxIncome = Math.max(0, gross - totalInsurance);
  const personalDeduction = rules.personal;
  const dependentDeduction = dependents * rules.dependent;
  const totalDeduction = personalDeduction + dependentDeduction;
  const taxableIncome = Math.max(0, preTaxIncome - totalDeduction);

  const pitResult = computePit(taxableIncome, options.period);
  const pit = pitResult.totalTax;
  const net = Math.max(0, preTaxIncome - pit);

  // Employer contributions (for employer cost transparency)
  const empBhxh = contribution(bhxhBase, 175);
  const empBhyt = contribution(bhytBase, 30);
  const empBhtn = contribution(bhtnBase, 10);
  const employerInsurance = empBhxh + empBhyt + empBhtn;
  const employerTotalCost = gross + employerInsurance;

  return {
    gross,
    net,
    region,
    minWage,
    bhxhBhyTCap: rules.cap,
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
  let hi = MAX_GROSS;
  const maxNet = grossToNet(hi, options).net;
  if (targetNet > maxNet) return { error: 'unreachable', maxNet };
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const res = grossToNet(mid, options);
    if (res.net < targetNet) lo = mid + 1;
    else hi = mid;
  }

  // Refine within +-2 VND to match exact integer targetNet when rounding steps occur.
  let best = grossToNet(lo, options);
  let bestDiff = Math.abs(best.net - targetNet);
  for (let candidate = Math.max(0, lo - 2); candidate <= Math.min(MAX_GROSS, lo + 2); candidate++) {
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
  const fields = ['salary', 'dependents'];
  if (cfg.insBaseMode === 'custom') fields.push('customInsBase');
  for (const key of fields) {
    const n = cfg[key];
    if (!Number.isInteger(n) || n < 0 || n > (key === 'dependents' ? 20 : MAX_GROSS)) {
      return { config: cfg, error: key };
    }
  }
  const breakdown = cfg.direction === 'net-to-gross'
    ? netToGross(cfg.salary, cfg)
    : grossToNet(cfg.salary, cfg);
  return { config: cfg, ...breakdown };
}

if (typeof module !== 'undefined') {
  module.exports = {
    LAW_META, MAX_GROSS, policy,
    normalizeConfig,
    computePit,
    grossToNet,
    netToGross,
    calculateSalary
  };
}
