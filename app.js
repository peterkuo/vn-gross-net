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
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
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
  const totalDed = res.totalInsurance + res.pit;
  const pct = res.gross > 0 ? (res.netRatio * 100).toFixed(1) : '100.0';

  el('effRatePill').textContent = t.effRateText.replace('{pct}', pct);
  el('heroLabel').textContent = isNetToGross ? t.heroLabelGross : t.heroLabelNet;
  el('heroValue').textContent = formatVnd(isNetToGross ? res.gross : res.net);
  el('heroSub').textContent = (isNetToGross ? t.heroSubNetToGross : t.heroSubGrossToNet)
    .replace('{gross}', formatVnd(res.gross))
    .replace('{net}', formatVnd(res.net))
    .replace('{ded}', formatVnd(totalDed));

  el('salaryLabel').textContent = isNetToGross ? t.salaryLabelNet : t.salaryLabelGross;

  for (const btn of document.querySelectorAll('[data-dir]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.dir === state.direction));
  }
  for (const btn of document.querySelectorAll('[data-preset]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.preset) === state.salary));
  }
  for (const btn of document.querySelectorAll('[data-region-tier]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.regionTier) === state.region));
  }
  for (const btn of document.querySelectorAll('[data-ins-base]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.insBase === state.insBaseMode));
  }

  const salaryInput = el('salary');
  if (document.activeElement !== salaryInput) salaryInput.value = String(state.salary);
  el('salaryEquiv').textContent = t.millionUnit.replace('{m}', formatMillion(state.salary));

  const depInput = el('dependents');
  if (document.activeElement !== depInput) depInput.value = String(state.dependents);
  el('depEquiv').textContent = t.depEquiv
    .replace('{n}', String(state.dependents))
    .replace('{amt}', formatVnd(res.dependentDeduction));

  const customRow = el('customInsRow');
  customRow.hidden = state.insBaseMode !== 'custom';
  const customInput = el('customIns');
  if (document.activeElement !== customInput) customInput.value = String(state.customInsBase);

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

  // 7-tier PIT table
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

// Event wiring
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

el('salaryDown').onclick = () => updateSalary(Math.max(0, state.salary - 1000000));
el('salaryUp').onclick = () => updateSalary(state.salary + 1000000);
el('salary').oninput = () => {
  const v = Number(el('salary').value);
  if (Number.isFinite(v) && v >= 0) updateSalary(v);
};
el('salary').onblur = () => { el('salary').value = String(state.salary); };

function updateDependents(next) {
  state = normalizeConfig({ ...state, dependents: next });
  saveState();
  render();
}

el('dependentsDown').onclick = () => updateDependents(Math.max(0, state.dependents - 1));
el('dependentsUp').onclick = () => updateDependents(Math.min(20, state.dependents + 1));
el('dependents').oninput = () => {
  const v = Number(el('dependents').value);
  if (Number.isFinite(v) && v >= 0) updateDependents(v);
};
el('dependents').onblur = () => { el('dependents').value = String(state.dependents); };

function updateCustomIns(next) {
  state = normalizeConfig({ ...state, customInsBase: next });
  saveState();
  render();
}

el('customInsDown').onclick = () => updateCustomIns(Math.max(0, state.customInsBase - 500000));
el('customInsUp').onclick = () => updateCustomIns(state.customInsBase + 500000);
el('customIns').oninput = () => {
  const v = Number(el('customIns').value);
  if (Number.isFinite(v) && v >= 0) updateCustomIns(v);
};
el('customIns').onblur = () => { el('customIns').value = String(state.customInsBase); };

el('shareBtn').onclick = async () => {
  const code = currentLang();
  const t = messages[code];
  const res = calculateSalary(state);
  const romans = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV' };
  const text = t.summaryTemplate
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
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.shareFailed);
    }
  } catch {
    showToast(t.shareFailed);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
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
