'use strict';

const el = id => document.getElementById(id);
const storageKey = 'vn-gross-net.language';
const stateKey = 'vn-gross-net.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  direction: 'gross-to-net',
  salary: 30000000,
  dependents: 0,
  region: 1,
  insBaseMode: 'full',
  customInsBase: 5500000
});

let savedValue = null;
let legacyPeriod = false;
let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    savedValue = raw;
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    legacyPeriod = !parsed.period || parsed.legacyPeriod === true;
    return normalizeConfig({ ...parsed, period: parsed.period || '2025' });
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  const value = JSON.stringify({ ...state, schemaVersion: 2, legacyPeriod });
  const store = () => {
    try {
      if (localStorage.getItem(stateKey) !== savedValue) {
        el('saveError').hidden = false;
        return;
      }
      localStorage.setItem(stateKey, value);
      savedValue = value;
      el('saveError').hidden = true;
    } catch {
      el('saveError').hidden = false;
    }
  };
  if (navigator.locks) {
    navigator.locks.request(stateKey, store).catch(() => { el('saveError').hidden = false; });
  } else store();
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatVnd(amount) {
  return Math.round(amount).toLocaleString('en-US') + ' ₫';
}

function formatNegVnd(amount) {
  const val = Math.round(amount);
  return val > 0 ? '−' + val.toLocaleString('en-US') + ' ₫' : '0 ₫';
}

function formatMillion(amount) {
  const m = amount / 1000000;
  return Number.isInteger(m) ? String(m) : m.toFixed(1);
}

function renderBoldText(node, text) {
  const parts = String(text ?? '').split(/\*\*([^*]+)\*\*/g);
  const frag = document.createDocumentFragment();
  for (let i = 0; i < parts.length; i++) {
    if (!parts[i]) continue;
    if (i % 2 === 1) {
      const strong = document.createElement('strong');
      strong.textContent = parts[i];
      frag.append(strong);
    } else {
      frag.append(document.createTextNode(parts[i]));
    }
  }
  node.replaceChildren(frag);
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (!Object.hasOwn(t, key)) continue;
    if (node.dataset.bold === 'true') renderBoldText(node, t[key]);
    else node.textContent = t[key];
  }
  const more = el('moreApps');
  if (more && t.moreAppsAria) more.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'vn-gross-net', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function renderCompositionBar(res) {
  const svg = el('compSvg');
  if (!svg) return;
  const W = 600;
  const H = 18;
  const total = res.gross > 0 ? res.gross : 1;
  const netW = res.gross > 0 ? (res.net / total) * W : W;
  const insW = res.gross > 0 ? (res.totalInsurance / total) * W : 0;
  const pitW = Math.max(0, W - netW - insW);

  const nodes = [
    svgEl('rect', { x: 0, y: 0, width: netW.toFixed(1), height: H, fill: '#2f5746' }),
    svgEl('rect', { x: netW.toFixed(1), y: 0, width: insW.toFixed(1), height: H, fill: '#c88a2e' }),
    svgEl('rect', { x: (netW + insW).toFixed(1), y: 0, width: pitW.toFixed(1), height: H, fill: '#a63429' })
  ];
  svg.replaceChildren(...nodes);
}

function formatBracketRange(tier) {
  const toM = v => (v / 1000000) + 'M';
  if (tier.to === Infinity) return '> ' + toM(tier.from);
  if (tier.from === 0) return '0 – ' + toM(tier.to);
  return toM(tier.from) + ' – ' + toM(tier.to);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = calculateSalary(state);
  state = res.config;

  const isNetToGross = state.direction === 'net-to-gross';
  const policyData = policy(state.period);
  el('period').value = state.period;
  el('expiry').hidden = Date.now() <= Date.parse(LAW_META.reviewDue + 'T23:59:59.999+07:00');
  el('legacy').hidden = !legacyPeriod;
  el('heroLabel').textContent = isNetToGross ? t.heroLabelGross : t.heroLabelNet;
  renderBoldText(document.querySelector('[data-text="rulesInsurance"]'), t.rulesInsurance
    .replace('{cap}', formatVnd(policyData.cap))
    .replace('{ui}', formatVnd(policyData.regional[state.region] * 20)));
  renderBoldText(document.querySelector('[data-text="rulesPit"]'), t.rulesPit
    .replace('{personal}', formatVnd(policyData.personal))
    .replace('{dep}', formatVnd(policyData.dependent))
    .replace('{count}', policyData.brackets.length));
  el('salaryLabel').textContent = isNetToGross ? t.salaryLabelNet : t.salaryLabelGross;

  for (const btn of document.querySelectorAll('[data-dir]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.dir === state.direction));
  }
  for (const btn of document.querySelectorAll('[data-preset]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.preset) === state.salary));
  }
  for (const btn of document.querySelectorAll('[data-region-tier]')) {
    btn.querySelector('small').textContent = (policyData.regional[btn.dataset.regionTier] / 1000000).toFixed(2) + 'M';
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.regionTier) === state.region));
  }
  for (const btn of document.querySelectorAll('[data-ins-base]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.insBase === state.insBaseMode));
  }

  const salaryInput = el('salary');
  if (document.activeElement !== salaryInput) salaryInput.value = String(state.salary);
  el('salaryEquiv').textContent = res.error ? '' : t.millionUnit.replace('{m}', formatMillion(state.salary));

  const depInput = el('dependents');
  if (document.activeElement !== depInput) depInput.value = String(state.dependents);
  el('depEquiv').textContent = res.error ? '' : t.depEquiv
    .replace('{unit}', formatVnd(policyData.dependent))
    .replace('{n}', String(state.dependents))
    .replace('{amt}', formatVnd(res.dependentDeduction));

  const customRow = el('customInsRow');
  customRow.hidden = state.insBaseMode !== 'custom';
  const customInput = el('customIns');
  if (document.activeElement !== customInput) customInput.value = String(state.customInsBase);

  el('shareBtn').disabled = Boolean(res.error);
  el('problem').hidden = !res.error;
  for (const [input, name] of [[salaryInput, 'salary'], [depInput, 'dependents'], [customInput, 'customInsBase']]) {
    const bad = name === res.error || (name === 'salary' && res.error === 'unreachable');
    input.setAttribute('aria-invalid', String(bad));
    if (bad) input.setAttribute('aria-describedby', 'problem');
    else input.removeAttribute('aria-describedby');
  }
  if (res.error) {
    el('problem').textContent = res.error === 'unreachable'
      ? t.unreachable.replace('{max}', formatVnd(res.maxNet))
      : res.error === 'dependents' ? t.invalidDep : t.invalidMoney;
    for (const id of ['rowGross','rowBhxh','rowBhyt','rowBhtn','rowInsTotal','rowPreTax','rowPersonalDed',
      'rowDepDed','rowTaxable','rowPit','rowNet','empGross','empIns','empTotal','heroValue','heroSub','effRatePill']) {
      el(id).textContent = '—';
    }
    for (const id of ['bhxhCapNote', 'bhytCapNote', 'bhtnCapNote']) el(id).hidden = true;
    el('compSvg').replaceChildren();
    el('pitTbody').replaceChildren();
    return;
  }
  el('problem').textContent = '';
  const totalDed = res.totalInsurance + res.pit;
  const pct = res.gross > 0 ? (res.netRatio * 100).toFixed(1) : null;

  el('effRatePill').textContent = pct !== null ? t.effRateText.replace('{pct}', pct) : '—';
  el('heroValue').textContent = formatVnd(isNetToGross ? res.gross : res.net);
  el('heroSub').textContent = (isNetToGross ? t.heroSubNetToGross : t.heroSubGrossToNet)
    .replace('{gross}', formatVnd(res.gross))
    .replace('{net}', formatVnd(res.net))
    .replace('{ded}', formatVnd(totalDed));

  // Breakdown rows
  el('rowGross').textContent = formatVnd(res.gross);
  el('rowBhxh').textContent = formatNegVnd(res.bhxh);
  el('rowBhyt').textContent = formatNegVnd(res.bhyt);
  el('rowBhtn').textContent = formatNegVnd(res.bhtn);
  el('bhxhCapNote').hidden = res.insBase <= res.bhxhBhyTCap;
  el('bhytCapNote').hidden = res.insBase <= res.bhxhBhyTCap;
  el('bhtnCapNote').hidden = res.insBase <= res.bhtnCap;

  el('rowInsTotal').textContent = formatNegVnd(res.totalInsurance);
  el('rowPreTax').textContent = formatVnd(res.preTaxIncome);
  el('rowPersonalDed').textContent = formatNegVnd(res.personalDeduction);
  el('rowDepDed').textContent = formatNegVnd(res.dependentDeduction);
  el('rowTaxable').textContent = formatVnd(res.taxableIncome);
  el('rowPit').textContent = formatNegVnd(res.pit);
  el('rowNet').textContent = formatVnd(res.net);

  // PIT table for the selected salary period
  const tbody = el('pitTbody');
  const rowsFrag = document.createDocumentFragment();
  for (const tier of res.pitTiers) {
    const tr = document.createElement('tr');
    if (tier.taxableSlice > 0) tr.className = 'is-active';
    const tdRange = document.createElement('td');
    tdRange.textContent = formatBracketRange(tier);
    const tdRate = document.createElement('td');
    tdRate.textContent = Math.round(tier.rate * 100) + '%';
    const tdSlice = document.createElement('td');
    tdSlice.textContent = formatVnd(tier.taxableSlice);
    const tdTax = document.createElement('td');
    tdTax.textContent = formatVnd(tier.tax);
    tr.append(tdRange, tdRate, tdSlice, tdTax);
    rowsFrag.append(tr);
  }
  tbody.replaceChildren(rowsFrag);

  // Employer cost strip
  el('empGross').textContent = formatVnd(res.gross);
  el('empIns').textContent = formatVnd(res.employerInsurance);
  el('empTotal').textContent = formatVnd(res.employerTotalCost);

  renderCompositionBar(res);
}

el('period').onchange = event => {
  state.period = event.target.value;
  legacyPeriod = false;
  saveState();
  render();
};
for (const btn of document.querySelectorAll('[data-dir]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, direction: btn.dataset.dir });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-preset]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, salary: Number(btn.dataset.preset) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-region-tier]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, region: Number(btn.dataset.regionTier) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-ins-base]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, insBaseMode: btn.dataset.insBase });
    saveState();
    render();
  };
}

function updateSalary(next) {
  state = normalizeConfig({ ...state, salary: next });
  saveState();
  render();
}

el('salaryDown').onclick = () => {
  const n = state.salary;
  if (!Number.isInteger(n)) return;
  updateSalary(Math.max(0, state.salary - 1000000));
};
el('salaryUp').onclick = () => {
  const n = state.salary;
  if (!Number.isInteger(n)) return;
  updateSalary(Number(state.salary) + 1000000);
};
el('salary').oninput = () => {
  updateSalary(el('salary').value);
};
el('salary').onblur = () => { el('salary').value = String(state.salary); };

function updateDependents(next) {
  state = normalizeConfig({ ...state, dependents: next });
  saveState();
  render();
}

el('dependentsDown').onclick = () => {
  const n = state.dependents;
  if (!Number.isInteger(n)) return;
  updateDependents(Math.max(0, state.dependents - 1));
};
el('dependentsUp').onclick = () => {
  const n = state.dependents;
  if (!Number.isInteger(n)) return;
  updateDependents(Math.min(20, Number(state.dependents) + 1));
};
el('dependents').oninput = () => {
  updateDependents(el('dependents').value);
};
el('dependents').onblur = () => { el('dependents').value = String(state.dependents); };

function updateCustomIns(next) {
  state = normalizeConfig({ ...state, customInsBase: next });
  saveState();
  render();
}

el('customInsDown').onclick = () => {
  const n = state.customInsBase;
  if (!Number.isInteger(n)) return;
  updateCustomIns(Math.max(0, state.customInsBase - 500000));
};
el('customInsUp').onclick = () => {
  const n = state.customInsBase;
  if (!Number.isInteger(n)) return;
  updateCustomIns(Number(state.customInsBase) + 500000);
};
el('customIns').oninput = () => {
  updateCustomIns(el('customIns').value);
};
el('customIns').onblur = () => { el('customIns').value = String(state.customInsBase); };

el('shareBtn').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = calculateSalary(state);
  if (res.error) return;
  const romans = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };
  const text = t.period + ' · ' + el('period').selectedOptions[0].textContent + '\n' + t.summaryTemplate
    .replace('{dir}', state.direction === 'net-to-gross' ? t.dirNetToGross : t.dirGrossToNet)
    .replace('{reg}', romans[state.region])
    .replace('{gross}', formatVnd(res.gross))
    .replace('{net}', formatVnd(res.net))
    .replace('{ins}', formatVnd(res.totalInsurance))
    .replace('{pit}', formatVnd(res.pit))
    .replace('{dep}', String(state.dependents))
    .replace('{emp}', formatVnd(res.employerTotalCost));

  if (navigator.share && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: t.shareTitle, text });
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast(t.copied);
  } catch {
    const scratch = document.createElement('textarea');
    scratch.value = text;
    scratch.setAttribute('readonly', '');
    document.body.append(scratch);
    scratch.select();
    try {
      showToast(document.execCommand('copy') ? t.copied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    } finally {
      scratch.remove();
      el('shareBtn').focus();
    }
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state, legacyPeriod };
  legacyPeriod = false;
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  legacyPeriod = lastUndoSnapshot.legacyPeriod;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const t = messages[currentLang()];
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try {
      await navigator.clipboard.writeText(u);
      showToast(t.copied);
    } catch {
      const scratch = document.createElement('textarea');
      scratch.value = u;
      scratch.setAttribute('readonly', '');
      document.body.append(scratch);
      scratch.select();
      try {
        showToast(document.execCommand('copy') ? t.copied : t.shareFailed);
      } catch {
        showToast(t.shareFailed);
      } finally {
        scratch.remove();
        b.focus();
      }
    }
  });
})();
