/* Single-engine calc.js backed 100% by calculator-kit (calc-kit.js + calc-descriptor.js).
 * Preserves legacy public exports for app.js and tools/verify.mjs with zero duplicate formula logic.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.vnGrossNetCalc = api;
  if (typeof module === 'undefined') {
    root.LAW_META = api.LAW_META;
    root.MAX_GROSS = api.MAX_GROSS;
    root.policy = api.policy;
    root.normalizeConfig = api.normalizeConfig;
    root.computePit = api.computePit;
    root.grossToNet = api.grossToNet;
    root.netToGross = api.netToGross;
    root.calculateSalary = api.calculateSalary;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module !== 'undefined' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module !== 'undefined' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('vn-gross-net: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    region: DESC.LAW_META.region,
    taxYear: DESC.LAW_META.taxYear,
    effectiveFrom: DESC.LAW_META.effectiveFrom,
    reviewDue: DESC.LAW_META.reviewDue,
    authority: DESC.LAW_META.authority,
    officialUrl: DESC.LAW_META.officialUrl
  });

  const MAX_GROSS = Number(DESC.params.vn2026h2.maxGross);

  const PERIOD_MAP = Object.freeze({
    '2025': Object.freeze({ paramsKey: 'vn2025', evalDate: '2025-06-01' }),
    '2026H1': Object.freeze({ paramsKey: 'vn2026h1', evalDate: '2026-03-01' }),
    '2026H2': Object.freeze({ paramsKey: 'vn2026h2', evalDate: '2026-08-01' })
  });

  const POLICY_CACHE = Object.create(null);
  function resolvePeriodMeta(period) {
    return Object.hasOwn(PERIOD_MAP, period) ? PERIOD_MAP[period] : PERIOD_MAP['2026H2'];
  }

  function policy(period) {
    const key = Object.hasOwn(PERIOD_MAP, period) ? period : '2026H2';
    if (!POLICY_CACHE[key]) {
      const p = DESC.params[PERIOD_MAP[key].paramsKey];
      POLICY_CACHE[key] = Object.freeze({
        personal: Number(p.personal),
        dependent: Number(p.dependent),
        cap: Number(p.bhxhCap),
        regional: Object.freeze([
          0,
          Number(p.regionalMin['1'].minWage),
          Number(p.regionalMin['2'].minWage),
          Number(p.regionalMin['3'].minWage),
          Number(p.regionalMin['4'].minWage)
        ]),
        brackets: Object.freeze(p.pitBrackets.map((b, i) => Object.freeze({
          tier: i + 1,
          limit: b.upTo === null ? Infinity : Number(b.upTo),
          rate: Number(b.rateNum) / 1000
        })))
      });
    }
    return POLICY_CACHE[key];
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

  function normalizeConfig(input = {}) {
    const direction = input.direction === 'net-to-gross' ? 'net-to-gross' : 'gross-to-net';
    const period = Object.hasOwn(PERIOD_MAP, input.period) ? input.period : '2026H2';
    const salary = numeric(input.salary, 30000000);
    const dependents = numeric(input.dependents, 0);
    const regionNum = Number(input.region);
    const region = [1, 2, 3, 4].includes(regionNum) ? regionNum : 1;
    const insBaseMode = input.insBaseMode === 'custom' ? 'custom' : 'full';
    const customInsBase = numeric(input.customInsBase, 5500000);
    return { period, direction, salary, dependents, region, insBaseMode, customInsBase };
  }

  function mapPitTiers(breakdown) {
    if (!Array.isArray(breakdown)) return [];
    return breakdown.map((b, i) => ({
      tier: i + 1,
      from: Number(b.from),
      to: b.upTo === null ? Infinity : Number(b.upTo),
      rate: Number(b.rateNum) / 1000,
      taxableSlice: Number(b.taxable),
      tax: Number(b.charge)
    }));
  }

  function mapOutputs(res, region) {
    const o = res.snapshot.outputs;
    const gross = Number(o.gross);
    const net = Number(o.net);
    return {
      gross,
      net,
      region,
      minWage: Number(o.minWage),
      bhxhBhyTCap: Number(o.bhxhBhyTCap),
      bhtnCap: Number(o.bhtnCap),
      insBase: Number(o.insBase),
      bhxh: Number(o.bhxh),
      bhyt: Number(o.bhyt),
      bhtn: Number(o.bhtn),
      totalInsurance: Number(o.totalInsurance),
      preTaxIncome: Number(o.preTaxIncome),
      personalDeduction: Number(o.personalDeduction),
      dependentDeduction: Number(o.dependentDeduction),
      totalDeduction: Number(o.totalDeduction),
      taxableIncome: Number(o.taxableIncome),
      pit: Number(o.pit),
      pitTiers: mapPitTiers(res.outputs.pit.breakdown),
      employerBhxh: Number(o.employerBhxh),
      employerBhyt: Number(o.employerBhyt),
      employerBhtn: Number(o.employerBhtn),
      employerInsurance: Number(o.employerInsurance),
      employerTotalCost: Number(o.employerTotalCost),
      netRatio: gross > 0 ? net / gross : 1
    };
  }

  function evaluateViaKit(direction, salary, options = {}) {
    const periodMeta = resolvePeriodMeta(options.period);
    const region = [1, 2, 3, 4].includes(Number(options.region)) ? Number(options.region) : 1;
    const dependents = Math.min(20, Math.max(0, Math.round(Number(options.dependents) || 0)));
    const insBaseMode = options.insBaseMode === 'custom' ? 'custom' : 'full';
    const customInsBase = insBaseMode === 'custom'
      ? Math.min(MAX_GROSS, Math.max(0, Math.round(Number(options.customInsBase) || 0)))
      : 5500000;
    const salaryInt = Math.max(0, Math.round(Number(salary) || 0));

    const res = engine.evaluate({
      direction,
      salary: String(salaryInt),
      dependents: String(dependents),
      region: String(region),
      insBaseMode,
      customInsBase: String(customInsBase)
    }, { evaluationDate: periodMeta.evalDate });

    if (!res.actionsAllowed) {
      if (direction === 'net-to-gross' && res.errorField === 'salary' && res.reason === 'above-hard-max') {
        const maxNet = res.outputs.maxNet?.status === 'ok' ? Number(res.outputs.maxNet.value) : 0;
        return { error: 'unreachable', maxNet };
      }
      return { error: res.errorField || 'salary' };
    }
    return mapOutputs(res, region);
  }

  function computePit(taxableIncome, period) {
    const ti = Math.max(0, Math.round(Number(taxableIncome) || 0));
    const p = policy(period);
    const syntheticGross = Math.min(MAX_GROSS, ti + p.personal);
    const res = evaluateViaKit('gross-to-net', syntheticGross, {
      period,
      region: 1,
      dependents: 0,
      insBaseMode: 'custom',
      customInsBase: 0
    });
    return {
      taxableIncome: ti,
      totalTax: res.pit,
      tiers: res.pitTiers
    };
  }

  function grossToNet(grossAmount, options = {}) {
    const gross = Math.min(MAX_GROSS, Math.max(0, Math.round(Number(grossAmount) || 0)));
    return evaluateViaKit('gross-to-net', gross, options);
  }

  function netToGross(targetNetAmount, options = {}) {
    const targetNet = Math.max(0, Math.round(Number(targetNetAmount) || 0));
    if (targetNet === 0) return grossToNet(0, options);
    return evaluateViaKit('net-to-gross', targetNet, options);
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

  return Object.freeze({
    LAW_META,
    MAX_GROSS,
    policy,
    normalizeConfig,
    computePit,
    grossToNet,
    netToGross,
    calculateSalary
  });
});
