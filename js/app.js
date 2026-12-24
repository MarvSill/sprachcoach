// Sprachcoach – App-Logik
(() => {
'use strict';
const COURSE = window.COURSE, GRAMMAR = window.GRAMMAR, DIALOGS = window.DIALOGS;
const DAY = 864e5;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const pad = n => String(n).padStart(2, '0');
const dkey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const addDays = (k, n) => { const [y, m, d] = k.split('-').map(Number); return dkey(new Date(y, m - 1, d + n)); };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const fmtTime = s => { s = Math.round(s); if (s < 60) return s + ' s'; const m = Math.round(s / 60); if (m < 60) return m + ' Min'; return Math.floor(m / 60) + ' h ' + (m % 60) + ' Min'; };

// ---------- Icons ----------
const ICONS = {
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chart: 'M4 20V10M10 20V4M16 20v-7M2 20h20',
  cap: 'M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5',
  gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  flame: 'M12 22c4 0 7-3 7-7 0-4-3-6-4-9-1 2-2 3-4 3 0-2-1-4-2-5-1 4-4 6-4 11 0 4 3 7 7 7z',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z',
  speaker: 'M11 5L6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13',
  mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  check: 'M5 12l5 5 9-10',
  x: 'M6 6l12 12M18 6L6 18',
  chev: 'M9 6l6 6-6 6',
  play: 'M7 4l13 8-13 8z',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cards: 'M3 8h13v13H3zM8 3h13v13',
  shuffle: 'M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5',
  pencil: 'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',
  ear: 'M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z',
  chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z',
  trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3',
  sparkle: 'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM19 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1z',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  repeat: 'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',
  letters: 'M3 20l5-14 5 14M5 15h6M15 12h6M15 16h6M15 20h6',
  build: 'M4 6h16M4 12h10M4 18h6',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  cloud: 'M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.5A4 4 0 0 0 6 19z',
  turtle: 'M4 15c0-4 4-7 8-7s8 3 8 7zM2 15h20M7 15v3M17 15v3M20 12h2',
};
const ic = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n].startsWith('<') ? ICONS[n] : `<path d="${ICONS[n]}"/>`}</svg>`;
const FLAGS = {
  en: '<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><rect width="60" height="30" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="2"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>',
  nl: '<svg viewBox="0 0 30 30"><rect width="30" height="10" fill="#AE1C28"/><rect y="10" width="30" height="10" fill="#fff"/><rect y="20" width="30" height="10" fill="#21468B"/></svg>',
};
const LANGS = { en: { name: 'Englisch', own: 'English', tts: 'en-GB', sr: 'en-GB' }, nl: { name: 'Niederländisch', own: 'Nederlands', tts: 'nl', sr: 'nl-NL' } };
const LVL_NAME = { A0: 'Einsteiger', A1: 'Anfänger', A2: 'Grundkenntnisse' };
const LVLS = ['A0', 'A1', 'A2'];
const STAGE_NAME = ['Neu', 'Lernend', 'Vertraut', 'Sicher', 'Gemeistert'];
const STAGE_SCORE = [0, 0.2, 0.5, 0.8, 1];

// ---------- Zustand & Speicherung ----------
const LKEY = 'sprachcoach.v1';
const freshL = () => ({ onb: false, place: null, items: {}, mis: [], exams: [], done: {}, dlg: {}, nd: { d: '', n: 0 }, qs: {}, pr: {}, upd: 0 });
const fresh = () => ({ settings: { lang: null, theme: 'system', goal: 60, newPerDay: 8, examDate: '', autoAudio: true, rate: 1, pron: true }, g: { xp: 0, days: {}, streak: 0, best: 0, last: '', freeze: 1, ach: {}, blitz: 0, fixed: 0 }, L: { en: freshL(), nl: freshL() }, upd: 0 });
let S = fresh();
try { const raw = localStorage.getItem(LKEY); if (raw) S = merge(fresh(), JSON.parse(raw)); } catch (e) { }
function merge(base, d) { if (!d || typeof d !== 'object') return base; for (const k of Object.keys(d)) { if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && d[k] && typeof d[k] === 'object' && !Array.isArray(d[k])) base[k] = merge(base[k], d[k]); else base[k] = d[k]; } return base; }

const Cloud = { db: null, refs: null, ready: false, status: 'local', busy: false, timer: null, dirty: new Set(), saved: 0 };
function save(...parts) {
  const now = Date.now();
  for (const p of parts) { if (p === 'p') S.upd = now; else S.L[p].upd = now; Cloud.dirty.add(p); }
  try { localStorage.setItem(LKEY, JSON.stringify(S)); } catch (e) { }
  clearTimeout(Cloud.timer); Cloud.timer = setTimeout(flush, 1500);
}
const plain = o => JSON.parse(JSON.stringify(o));
async function flush() {
  if (!Cloud.ready || Cloud.busy || !Cloud.dirty.size) return;
  Cloud.busy = true;
  const parts = [...Cloud.dirty]; Cloud.dirty.clear();
  try {
    for (const p of parts) {
      if (p === 'p') await Cloud.refs.p.set(plain({ settings: S.settings, g: S.g, upd: S.upd }));
      else await Cloud.refs[p].set(plain(S.L[p]));
    }
    Cloud.status = 'cloud'; Cloud.saved = Date.now();
  } catch (e) { parts.forEach(p => Cloud.dirty.add(p)); Cloud.status = 'error'; }
  finally { Cloud.busy = false; if (Cloud.dirty.size) Cloud.timer = setTimeout(flush, 4000); }
}
document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
// Gemeinsamer Abgleich: lokal vs. Konto. Jeder Teil (Profil, Englisch, Niederländisch) hat einen eigenen Zeitstempel.
function applyRemote(parts) { // parts: { p, en, nl } je { exists, data, cached }
  let changed = false;
  const sp = parts.p;
  if (sp.exists) { const d = sp.data; if ((d.upd || 0) > (S.upd || 0)) { S.settings = merge(fresh().settings, d.settings); S.g = merge(fresh().g, d.g); S.upd = d.upd; changed = true; } else if ((d.upd || 0) < (S.upd || 0)) Cloud.dirty.add('p'); }
  else if (!sp.cached && S.upd) Cloud.dirty.add('p');
  for (const L of ['en', 'nl']) {
    const sn = parts[L];
    if (sn.exists) { const d = sn.data; if ((d.upd || 0) > (S.L[L].upd || 0)) { S.L[L] = merge(freshL(), d); changed = true; } else if ((d.upd || 0) < (S.L[L].upd || 0)) Cloud.dirty.add(L); }
    else if (!sn.cached && S.L[L].upd) Cloud.dirty.add(L);
  }
  Cloud.ready = !Object.values(parts).every(s => s.cached && !s.exists);
  Cloud.status = Cloud.ready ? 'cloud' : 'error';
  if (changed) { try { localStorage.setItem(LKEY, JSON.stringify(S)); } catch (e) { } applySettings(); if (!$('#player').classList.contains('on')) route(); }
  renderStatus();
  flush();
}
async function cloudInit() {
  if (window.SCNative) return nativeInit();
  if (!window.claude?.use) { Cloud.status = 'local'; return; }
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) { Cloud.status = 'local'; renderAll(); return; }
    const uid = await user.id();
    if (!uid) { Cloud.status = 'local'; return; }
    const base = 'data/users/' + uid + '/';
    Cloud.refs = { p: db.doc(base + 'profile'), en: db.doc(base + 'p_en'), nl: db.doc(base + 'p_nl') };
    Cloud.status = 'sync'; renderStatus();
    const snaps = await withTimeout(Promise.all([Cloud.refs.p.get(), Cloud.refs.en.get(), Cloud.refs.nl.get()]), 10000);
    const conv = s => ({ exists: s.exists, data: s.exists ? s.data() : null, cached: !!s.metadata?.fromCache });
    applyRemote({ p: conv(snaps[0]), en: conv(snaps[1]), nl: conv(snaps[2]) });
  } catch (e) { Cloud.status = 'error'; renderStatus(); setTimeout(() => { if (!Cloud.ready) cloudInit(); }, 30000); }
}
// Android-App: Anmeldung und Speichern über Supabase (siehe js/native.js)
async function nativeInit() {
  const N = window.SCNative;
  const user = await N.ready();
  if (!user) { Cloud.status = 'local'; Cloud.ready = false; renderAll(); return; }
  Cloud.status = 'sync'; renderStatus();
  try {
    const row = await withTimeout(N.load(), 15000);
    const part = k => ({ exists: !!(row && row[k]), data: row ? row[k] : null, cached: false });
    Cloud.refs = { p: { set: d => N.save('profile', d) }, en: { set: d => N.save('p_en', d) }, nl: { set: d => N.save('p_nl', d) } };
    applyRemote({ p: part('profile'), en: part('p_en'), nl: part('p_nl') });
  } catch (e) { Cloud.status = 'error'; renderStatus(); setTimeout(() => { if (!Cloud.ready) nativeInit(); }, 30000); }
}
window.SCOnLogin = () => { Cloud.ready = false; nativeInit(); };

// ---------- Katalog ----------
const lang = () => S.settings.lang || 'en';
const LS = () => S.L[lang()];
const cats = {};
function norm(s) {
  return String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘`´]/g, "'")
    .replace(/\([^)]*\)/g, ' ').replace(/…|\.\.\./g, ' ').replace(/[.,!?¡¿"“”„«»:;()\-–—\/]/g, ' ').replace(/'/g, '').replace(/\s+/g, ' ').trim();
}
function core(s, L) { let x = norm(s); if (L === 'en') x = x.replace(/^(to|the|a|an) /, ''); else x = x.replace(/^(de|het|een) /, ''); return x; }
function artOf(s, L) { if (L !== 'nl') return ''; const m = norm(s).match(/^(de|het) /); return m ? m[1] : ''; }
const speakText = s => String(s).replace(/\([^)]*\)/g, '').replace(/…/g, '').replace(/\s+/g, ' ').trim();

function buildCat(L) {
  const fill = s => (s || '').replace(/\{L\}/g, LANGS[L].name);
  const cards = [], byId = {}, units = [], mods = [], modById = {};
  for (const u of COURSE) {
    const U = { id: u.id, title: u.title, lvl: u.lvl, goal: u.goal, mods: [], dialogs: [], cards: [] };
    for (const l of u.lessons) {
      const M = { id: l.id, kind: 'lesson', title: l.title, goal: l.goal, unit: u.id, lvl: u.lvl, cards: [] };
      l.items.trim().split('\n').forEach((row, i) => {
        const f = row.split('|');
        const T = L === 'en' ? 1 : 2;
        const ans = f[T].split(' / ').map(s => s.trim()).filter(Boolean);
        const c = { id: l.id + '.' + i, k: 'v', unit: u.id, mod: l.id, lvl: u.lvl, de: fill(f[0]), ans, t: ans[0], exDe: fill(f[3]), ex: f[L === 'en' ? 4 : 5] || '', tip: f[L === 'en' ? 6 : 7] || '' };
        c.ansN = new Set(ans.map(a => core(a, L)));
        c.deN = c.de.toLowerCase().replace(/\s+/g, ' ').trim();
        c.words = speakText(c.t).split(/\s+/).length;
        cards.push(c); byId[c.id] = c; M.cards.push(c); U.cards.push(c);
      });
      U.mods.push(M); mods.push(M); modById[M.id] = M;
    }
    units.push(U);
  }
  for (const g of GRAMMAR[L]) {
    const U = units.find(u => u.id === g.unit);
    const M = { id: g.id, kind: 'gram', title: g.title, goal: 'Grammatik', rule: g.rule, unit: g.unit, lvl: g.lvl, cards: [] };
    g.q.forEach((q, i) => {
      const c = { id: g.id + '.' + i, k: 'g', unit: g.unit, mod: g.id, lvl: g.lvl, q: q[0], opts: q[1], a: q[2], why: q[3], de: q[0], t: q[1][q[2]], ans: [q[1][q[2]]], ansN: new Set([norm(q[1][q[2]])]), deN: q[0].toLowerCase(), words: 1, ex: '', tip: '' };
      cards.push(c); byId[c.id] = c; M.cards.push(c); U.cards.push(c);
    });
    U.mods.push(M); modById[M.id] = M;
  }
  // Pfad-Reihenfolge: Lektionen des Themas, danach Grammatik des Themas
  const order = [];
  for (const U of units) { U.mods.sort((a, b) => (a.kind === 'gram') - (b.kind === 'gram')); order.push(...U.mods); }
  for (const d of DIALOGS[L]) units.find(u => u.id === d.unit).dialogs.push(d);
  const ansIndex = new Map();
  for (const c of cards) if (c.k === 'v') for (const a of c.ansN) { if (!ansIndex.has(a)) ansIndex.set(a, new Set()); ansIndex.get(a).add(c.id); }
  return { cards, byId, units, mods: order, modById, vocab: cards.filter(c => c.k === 'v'), ansIndex };
}
const cat = () => (cats[lang()] ||= buildCat(lang()));

// ---------- Wissensmodell (Spaced Repetition) ----------
const rec = c => LS().items[c.id];
const seen = c => !!(rec(c)?.n);
function stage(c) { const r = rec(c); if (!r || !r.n) return 0; return r.s < 1 ? 1 : r.s < 5 ? 2 : r.s < 21 ? 3 : 4; }
function recall(c, now = Date.now()) { const r = rec(c); if (!r || !r.n) return 0; return Math.pow(0.9, Math.max(0, now - r.last) / DAY / Math.max(r.s, 0.01)); }
const isDue = (c, now = Date.now()) => seen(c) && rec(c).due <= now;
function isHard(c) { const r = rec(c); if (!r || !r.n) return false; return (r.l || 0) >= 2 || r.d >= 8 || ((r.bad || 0) >= 2 && r.bad / ((r.ok || 0) + r.bad) > 0.34); }
const isFlag = c => !!rec(c)?.f;
const inMis = c => LS().mis.includes(c.id);

function gradeCard(c, g, qtype) {
  const items = LS().items; const r = items[c.id] ||= { n: 0 };
  const now = Date.now();
  if (!r.n) {
    r.d = [0, 7, 6, 5, 4][g]; r.s = [0, 0.01, 0.25, 1, 3][g];
    const nd = LS().nd; if (nd.d !== dkey()) { nd.d = dkey(); nd.n = 0; } nd.n++;
  } else if (g === 1) {
    r.l = (r.l || 0) + 1; r.d = Math.min(10, r.d + 1.2); r.s = Math.max(0.01, r.s * 0.25);
  } else {
    const el = Math.max(0, (now - (r.last || now)) / DAY);
    const R = Math.pow(0.9, el / Math.max(r.s, 0.01));
    let gain = [0, 0, 0.6, 1.6, 2.6][g] * (11 - r.d) / 6 * (1.25 - R * 0.5);
    if (el < 0.5) gain *= 0.3;
    r.s = Math.min(365, r.s * (1 + Math.max(0.1, gain)) + (g >= 3 && r.s < 0.5 ? 0.3 : 0));
    r.d = clamp(r.d + [0, 0, 0.4, -0.2, -0.6][g], 1, 10);
  }
  r.n++; r.last = now; r.due = now + r.s * DAY;
  if (g > 1) { r.ok = (r.ok || 0) + 1; r.st = (r.st || 0) + 1; } else { r.bad = (r.bad || 0) + 1; r.st = 0; }
  delete r.ph;
  const mis = LS().mis;
  if (g === 1) { const i = mis.indexOf(c.id); if (i >= 0) mis.splice(i, 1); mis.unshift(c.id); if (mis.length > 150) mis.length = 150; }
  else if (r.st >= 2 && mis.includes(c.id)) { mis.splice(mis.indexOf(c.id), 1); S.g.fixed = (S.g.fixed || 0) + 1; }
  if (qtype) { const k = skillOf(qtype); const q = LS().qs[k] ||= [0, 0]; q[g > 1 ? 0 : 1]++; }
}
function skillOf(t) { return { mc_t: 'erkennen', mc_d: 'erkennen', tf: 'erkennen', cloze: 'erkennen', match: 'erkennen', flash: 'erinnern', type: 'schreiben', build: 'schreiben', anagram: 'schreiben', listen: 'hoeren', dict: 'hoeren', speak: 'sprechen', gram: 'grammatik', read: 'lesen' }[t] || 'erkennen'; }
const SKILL_NAME = { erkennen: 'Wörter erkennen', erinnern: 'Karteikarten', schreiben: 'Schreiben', hoeren: 'Hören', sprechen: 'Sprechen', aussprache: 'Aussprache', grammatik: 'Grammatik', lesen: 'Lesen' };
const newToday = () => LS().nd.d === dkey() ? LS().nd.n : 0;
const modScore = M => M.cards.reduce((a, c) => a + STAGE_SCORE[stage(c)], 0) / M.cards.length;
function readiness(cards = cat().cards) { if (!cards.length) return 0; return cards.reduce((a, c) => a + STAGE_SCORE[stage(c)] * (seen(c) ? (recall(c) >= 0.8 ? 1 : 0.85) : 0), 0) / cards.length; }
function unitAcc(U) { let ok = 0, bad = 0; for (const c of U.cards) { const r = rec(c); if (r) { ok += r.ok || 0; bad += r.bad || 0; } } return { ok, bad, acc: ok + bad ? ok / (ok + bad) : null }; }
function nextModule() { return cat().mods.find(M => M.cards.some(c => !seen(c))) || null; }
function curLevel() { const M = nextModule(); return M ? M.lvl : 'A2'; }

function seedPlacement(upTo) { // Karten bis einschliesslich Niveau-Index als "vermutlich bekannt" einplanen
  const now = Date.now(); const items = LS().items;
  for (const c of cat().cards) {
    if (LVLS.indexOf(c.lvl) <= upTo && !items[c.id]?.n) {
      const s = 1.5 + Math.random() * 3; const last = now - Math.random() * s * DAY * 0.8;
      items[c.id] = { n: 1, s, d: 5, last, due: last + s * DAY, ok: 0, bad: 0, ph: 1 };
    }
  }
}

// ---------- Tag, XP, Streak, Erfolge ----------
const day = () => (S.g.days[dkey()] ||= { xp: 0, sec: 0, ok: 0, bad: 0 });
const levelOf = xp => Math.floor((Math.sqrt(1 + 8 * xp / 100) - 1) / 2) + 1;
const xpFor = l => 100 * (l - 1) * l / 2;
function addXP(n) {
  if (n <= 0) return;
  const d = day(); const before = d.xp; S.g.xp += n; d.xp += n;
  if (before < 10 && d.xp >= 10) bumpStreak();
  if (before < S.settings.goal && d.xp >= S.settings.goal) toast(ic('trophy') + ' Tagesziel erreicht!');
  renderHeader();
}
function bumpStreak() {
  const t = dkey(), g = S.g; if (g.last === t) return;
  const y = addDays(t, -1), y2 = addDays(t, -2);
  if (g.last === y) g.streak++;
  else if (g.last === y2 && g.freeze > 0) { g.freeze--; g.streak++; toast('Streak-Schutz eingesetzt – Serie gerettet!'); }
  else g.streak = 1;
  g.last = t; g.best = Math.max(g.best, g.streak);
  if (g.streak % 7 === 0) g.freeze = Math.min(2, (g.freeze || 0) + 1);
  // alte Tage aufräumen
  const keys = Object.keys(g.days).sort(); while (keys.length > 400) delete g.days[keys.shift()];
}
const streakNow = () => { const g = S.g, t = dkey(); return (g.last === t || g.last === addDays(t, -1) || (g.last === addDays(t, -2) && g.freeze > 0)) ? g.streak : 0; };

const ACH = [
  ['first', 'Erster Schritt', 'Erste Lektion gelernt', s => s.anyDone],
  ['s3', 'Dranbleiben', '3 Tage in Folge', s => S.g.best >= 3],
  ['s7', 'Wochenserie', '7 Tage in Folge', s => S.g.best >= 7],
  ['s30', 'Unaufhaltsam', '30 Tage in Folge', s => S.g.best >= 30],
  ['w25', 'Wortsammler', '25 Wörter vertraut', s => s.solid >= 25],
  ['w100', 'Wortschatz', '100 Wörter vertraut', s => s.solid >= 100],
  ['w250', 'Lexikon', '250 Wörter vertraut', s => s.solid >= 250],
  ['perfect', 'Fehlerfrei', '10+ Fragen ohne Fehler', s => s.flags.perfect],
  ['exam', 'Bestanden', 'Prüfung mit Note 4+', s => s.flags.exam],
  ['exam6', 'Bestnote', 'Prüfung mit Note 6', s => s.flags.exam6],
  ['blitz', 'Blitzmerker', '20 Punkte in der Blitz-Runde', s => S.g.blitz >= 20],
  ['fix', 'Comeback', '10 Fehler ausgebessert', s => (S.g.fixed || 0) >= 10],
  ['gram', 'Grammatik-Fan', 'Alle Grammatik-Module begonnen', s => s.gramAll],
  ['dlg', 'Gutes Ohr', 'Alle Dialoge gehört', s => s.dlgAll],
  ['both', 'Zweisprachig', 'Beide Sprachen begonnen', s => S.L.en.onb && S.L.nl.onb],
];
function checkAch(flags = {}) {
  const C = cat();
  const solid = ['en', 'nl'].reduce((a, L) => a + Object.values(S.L[L].items).filter(r => r.n && r.s >= 1 && !r.ph).length, 0);
  const s = { anyDone: Object.keys(S.L.en.done).length + Object.keys(S.L.nl.done).length > 0, solid, flags, gramAll: C.mods.filter(m => m.kind === 'gram').every(m => m.cards.some(seen)), dlgAll: DIALOGS[lang()].every(d => LS().dlg[d.id]) };
  const got = [];
  for (const [id, t, , fn] of ACH) if (!S.g.ach[id] && fn(s)) { S.g.ach[id] = dkey(); got.push(t); }
  if (got.length) setTimeout(() => toast(ic('trophy') + ' Erfolg: ' + esc(got[0])), 900);
}

// ---------- Audio, Diktat, KI ----------
let TTS = null, DICT = null, AI = null;
// Vorlesen: Jede Ansage bekommt eine Nummer. Nur die neueste darf sprechen – alte, unterbrochene Ansagen
// werden nie nachgeholt (sonst hört man Wörter von früheren Aufgaben).
let speakSeq = 0;
function stopSpeak() {
  speakSeq++;
  try { TTS?.stop?.(); } catch (e) { }
  try { window.SCNative?.stop?.(); } catch (e) { }
  try { window.speechSynthesis?.cancel(); } catch (e) { }
}
async function speak(text, opt = {}) {
  text = speakText(text); if (!text) return;
  if (HEAR) stopHear(true);
  const id = ++speakSeq;
  const rate = opt.slow ? 0.75 : S.settings.rate;
  const L = LANGS[opt.lang || lang()];
  if (TTS) {
    try { await TTS.speak(text, { language: L.tts, rate, ...(opt.voice ? { voice: opt.voice } : {}) }); return; }
    catch (e) {
      if (e?.code === 'not_granted') TTS = null;
      // Unterbrochen oder veraltet: nichts nachholen. Nur wenn Claude-Vorlesen gar nicht geht, Ersatz nutzen.
      if (id !== speakSeq || TTS) return;
    }
  }
  if (id !== speakSeq) return;
  if (window.SCNative) { try { await window.SCNative.speak(text, L.sr, rate, !!opt.tap); } catch (e) { } return; }
  if (!('speechSynthesis' in window)) return;
  const ss = window.speechSynthesis;
  try { ss.cancel(); } catch (e) { }
  await new Promise(r => setTimeout(r, 60)); // iOS/Safari: cancel() braucht einen Moment, sonst bleibt die Warteschlange
  if (id !== speakSeq) return;
  return new Promise(res => {
    try {
      if (ss.speaking || ss.pending) ss.cancel();
      const u = new SpeechSynthesisUtterance(text); u.lang = L.sr; u.rate = rate;
      const v = ss.getVoices().find(v => v.lang.replace('_', '-').toLowerCase().startsWith(u.lang.slice(0, 2)));
      if (v) u.voice = v;
      u.onstart = () => { if (id !== speakSeq) ss.cancel(); };
      u.onend = res; u.onerror = res;
      ss.speak(u);
      setTimeout(res, 8000);
    } catch (e) { res(); }
  });
}
const audioOK = () => !!TTS || !!window.SCNative || ('speechSynthesis' in window);

// ---------- Zuhören (Spracherkennung) ----------
// Android-App: Spracherkennung des Handys (bis zu 5 Vorschläge, in der Lernsprache).
// Claude: Diktat-Funktion. Sonst: Spracherkennung des Browsers (z. B. Chrome).
const WebSR = window.SpeechRecognition || window.webkitSpeechRecognition;
const hearKind = () => window.SCNative?.canHear ? 'native' : DICT ? 'claude' : WebSR ? 'web' : '';
const hearOK = () => !!hearKind();
const hearBeta = () => hearKind() !== 'native'; // ausserhalb der App ist die Erkennung ungenauer
let HEAR = null;
function stopHear(abort) {
  const h = HEAR; if (!h) return; HEAR = null;
  if (abort) h.aborted = true;
  try { h.stop(); } catch (e) { }
  if (abort) h.fin?.({ err: 'aborted' });
}
let dictBound = false;
function bindDict() { // Diktat-Ereignisse nur einmal anmelden und an die laufende Aufnahme weiterreichen
  if (dictBound || !DICT) return; dictBound = true;
  DICT.onPartial?.(({ text }) => HEAR?.partial?.(text));
  DICT.onFinal?.(({ text }) => HEAR?.final?.(text));
  DICT.onState?.(({ state }) => HEAR?.state?.(state));
}
const HEAR_ERR = {
  not_granted: 'Mikrofon nicht erlaubt. Erlaube es in den Einstellungen deines Geräts (bei der App bzw. beim Browser).',
  none: 'Ich habe nichts verstanden. Tippe nochmal aufs Mikrofon und sprich deutlich.',
  unavailable: 'Auf diesem Gerät ist keine Spracherkennung verfügbar.',
  net: 'Die Spracherkennung braucht gerade Internet. Bitte Verbindung prüfen.',
  busy: 'Die Spracherkennung ist noch beschäftigt. Kurz warten und nochmal tippen.',
  error: 'Das hat nicht geklappt. Bitte nochmal versuchen.',
};
// Direkt aus dem Klick aufrufen (Diktat und Browser verlangen das). Ergebnis: { alts: [...] } oder { err }
function hear({ onListening, onPartial } = {}) {
  stopSpeak(); stopHear(true);
  const L = LANGS[lang()], kind = hearKind();
  return new Promise(resolve => {
    const h = { stop: () => { } };
    let done = false, guard = 0;
    h.fin = r => { if (done) return; done = true; clearTimeout(guard); if (HEAR === h) HEAR = null; resolve(h.aborted ? { err: 'aborted' } : r); };
    HEAR = h;
    // Sicherheitsnetz: nach 12 s Aufnahme beenden
    guard = setTimeout(() => { try { h.stop(); } catch (e) { } setTimeout(() => h.fin({ err: 'none' }), 2500); }, 12000);
    if (kind === 'native') {
      h.stop = () => window.SCNative.stopHear();
      window.SCNative.hear(L.sr, () => { if (!done) onListening?.(); })
        .then(alts => h.fin(alts.length ? { alts } : { err: 'none' }), e => h.fin({ err: HEAR_ERR[e?.code] ? e.code : 'error' }));
    } else if (kind === 'claude') {
      bindDict(); let txt = '', quiet = 0;
      h.partial = t => onPartial?.(t);
      // nach einer kurzen Pause automatisch beenden
      h.final = t => { txt += ' ' + t; clearTimeout(quiet); quiet = setTimeout(() => { try { DICT.stop().catch(() => { }); } catch (e) { } }, 1200); };
      h.state = s => { if (s === 'listening') onListening?.(); if (s === 'idle') h.fin(txt.trim() ? { alts: [txt.trim()] } : { err: 'none' }); };
      h.stop = () => { try { DICT.stop().catch(() => { }); } catch (e) { } };
      try { DICT.start().catch(e => h.fin({ err: e?.code === 'not_granted' ? 'not_granted' : 'error' })); } catch (e) { h.fin({ err: 'error' }); }
    } else if (kind === 'web') {
      let alts = [], err = '';
      try {
        const r = new WebSR(); r.lang = L.sr; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
        r.onstart = () => onListening?.();
        r.onresult = e => {
          const rs = [...e.results];
          if (!rs.every(x => x.isFinal)) { onPartial?.(rs.map(x => x[0].transcript).join(' ')); return; }
          alts = rs.length === 1 ? [...rs[0]].map(a => a.transcript) : [rs.map(x => x[0].transcript).join(' ')];
        };
        r.onerror = e => { err = /not-allowed|service-not-allowed/.test(e.error) ? 'not_granted' : e.error === 'network' ? 'net' : e.error === 'no-speech' ? 'none' : 'error'; };
        r.onend = () => h.fin(alts.length ? { alts } : { err: err || 'none' });
        h.stop = () => r.stop();
        r.start();
      } catch (e) { h.fin({ err: 'error' }); }
    } else h.fin({ err: 'unavailable' });
  });
}

// ---------- Aussprache auswerten ----------
// Vergleicht Wort für Wort, was die Spracherkennung verstanden hat, mit dem Zieltext.
// Zahlen, Kurzformen und gleich klingende Wörter werden vorher angeglichen.
const NUMW = {
  en: (() => { const o = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), t = ',,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(','); return n => n === 100 ? 'one hundred' : n < 20 ? o[n] : t[Math.floor(n / 10)] + (n % 10 ? ' ' + o[n % 10] : ''); })(),
  nl: (() => { const o = 'nul een twee drie vier vijf zes zeven acht negen tien elf twaalf dertien veertien vijftien zestien zeventien achttien negentien'.split(' '), t = ',,twintig,dertig,veertig,vijftig,zestig,zeventig,tachtig,negentig'.split(','); return n => n === 100 ? 'honderd' : n < 20 ? o[n] : (n % 10 ? o[n % 10] + 'en' : '') + t[Math.floor(n / 10)]; })(),
};
const CONTR = {
  en: { "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is', "what's": 'what is', "where's": 'where is', "there's": 'there is', "who's": 'who is', "how's": 'how is', "here's": 'here is', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not', "can't": 'can not', cannot: 'can not', "won't": 'will not', "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "they'll": 'they will', "he'll": 'he will', "she'll": 'she will', "it'll": 'it will', "i'd": 'i would', "you'd": 'you would', "we'd": 'we would', "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have', "let's": 'let us', "couldn't": 'could not', "shouldn't": 'should not', "wouldn't": 'would not', "haven't": 'have not', "hasn't": 'has not', ok: 'okay' },
  nl: { "z'n": 'zijn', "m'n": 'mijn', "'t": 'het', "'k": 'ik', ok: 'oke', okay: 'oke' },
};
// Gleich klingende englische Wörter (Spracherkennung schreibt oft das andere)
const HOMO_EN = (() => {
  const m = {};
  ['to too two', 'there their', 'here hear', 'right write', 'by buy bye', 'for four', 'no know', 'new knew', 'one won', 'see sea', 'son sun', 'week weak', 'eight ate', 'our hour', 'meet meat', 'pair pear', 'where wear', 'which witch', 'would wood', 'i eye', 'be bee', 'blue blew', 'dear deer', 'mail male', 'piece peace', 'plane plain', 'wait weight', 'whole hole', 'not knot', 'night knight', 'way weigh', 'break brake', 'board bored', 'fair fare', 'heard herd', 'made maid', 'passed past', 'rain reign', 'roll role', 'through threw', 'waste waist', 'road rode', 'sale sail', 'tale tail', 'flower flour', 'cent sent scent', 'mister mr', 'missus mrs', 'colour color', 'favourite favorite', 'centre center', 'theatre theater', 'grey gray', 'mum mom']
    .forEach(g => { const w = g.split(' '); w.forEach(x => m[x] = w[0]); });
  return m;
})();
function pronWords(s, lg) {
  s = speakText(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’`´‘]/g, "'");
  s = s.replace(/\d+/g, d => +d <= 100 ? ' ' + NUMW[lg](+d) + ' ' : ' ' + d + ' ');
  s = s.replace(/[-–—/]/g, ' ');
  return s.replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean)
    .flatMap(x => { const e = CONTR[lg][x] || CONTR[lg][x.replace(/^'+|'+$/g, '')]; return e ? e.split(' ') : [x.replace(/'/g, '')]; }).filter(Boolean);
}
// Schreibweisen, die gleich klingen, angleichen
const canonW = (w, lg) => lg === 'en' ? (HOMO_EN[w] || w) : w.replace(/ij/g, 'ei').replace(/ou/g, 'au').replace(/dt$/, 't').replace(/(.)d$/, '$1t');
function wSim(a, b, lg) {
  if (a === b) return 1;
  const A = canonW(a, lg), B = canonW(b, lg); if (A === B) return 1;
  const m = Math.max(A.length, B.length); if (m < 3) return 0;
  return 1 - lev(A, B) / m >= 0.6 ? 0.5 : 0;
}
function alignWords(T, H, lg) {
  // getrennt erkannte Teile wieder zusammensetzen („goede morgen“ → „goedemorgen“)
  const tset = new Set(T.map(w => canonW(w, lg))); const H2 = [];
  for (let j = 0; j < H.length; j++) { if (j + 1 < H.length && tset.has(canonW(H[j] + H[j + 1], lg)) && !tset.has(canonW(H[j], lg))) { H2.push(H[j] + H[j + 1]); j++; } else H2.push(H[j]); }
  H = H2;
  const n = T.length, m = H.length;
  if (n && T.map(w => canonW(w, lg)).join('') === H.map(w => canonW(w, lg)).join('')) return { score: 1, st: T.map(() => 'ok'), hw: T.slice() };
  const D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.max(D[i - 1][j], D[i][j - 1], D[i - 1][j - 1] + wSim(T[i - 1], H[j - 1], lg));
  const st = new Array(n).fill('miss'), hw = new Array(n).fill('');
  let i = n, j = m;
  while (i > 0 && j > 0) {
    const s = wSim(T[i - 1], H[j - 1], lg);
    if (s > 0 && D[i][j] === D[i - 1][j - 1] + s) { st[i - 1] = s === 1 ? 'ok' : 'near'; hw[i - 1] = H[j - 1]; i--; j--; }
    else if (D[i][j] === D[i - 1][j]) i--; else j--;
  }
  return { score: n ? D[n][m] / n : 0, st, hw };
}
// Ergebnis pro angezeigtem Wort (tok) und bester Vorschlag der Spracherkennung
function evalPron(text, alts, lg) {
  const toks = speakText(text).split(/\s+/).filter(Boolean);
  const map = [], T = [];
  toks.forEach((t, k) => pronWords(t, lg).forEach(w => { T.push(w); map.push(k); }));
  let best = null;
  for (const a of alts) { const r = alignWords(T, pronWords(a, lg), lg); if (!best || r.score > best.score) best = { ...r, alt: a }; }
  if (!best) best = { score: 0, st: T.map(() => 'miss'), hw: T.map(() => ''), alt: '' };
  const tok = toks.map(() => ''), heard = toks.map(() => []);
  map.forEach((k, i) => {
    const s = best.st[i];
    tok[k] = s === 'miss' || tok[k] === 'miss' ? 'miss' : s === 'near' || tok[k] === 'near' ? 'near' : 'ok';
    if (s !== 'ok' && best.hw[i]) heard[k].push(best.hw[i]);
  });
  return { toks, tok, heard: heard.map(h => h.join(' ')), score: best.score, alt: best.alt };
}
// Aussprachetipps für Deutschsprachige – nach Buchstabenmustern im Wort
const PRON_TIPS = {
  en: [
    ['th', /th/, '„th“: Zungenspitze leicht zwischen die Zähne legen und Luft ausströmen lassen – nicht „s“, „d“ oder „f“ sagen.'],
    ['w', /^w(?!r|ho)/, '„w“ mit runden Lippen sprechen, wie ein kurzes „u“ – nicht wie das deutsche „w“ (sonst klingt „west“ wie „vest“).'],
    ['v', /v/, 'Englisches „v“ klingt wie das deutsche „w“ (obere Zähne auf der Unterlippe) – nicht wie „f“.'],
    ['kn', /^kn/, 'Bei „kn“ am Wortanfang ist das „k“ stumm: „know“ klingt wie „no“.'],
    ['wr', /^wr/, 'Bei „wr“ ist das „w“ stumm: „write“ klingt wie „right“.'],
    ['igh', /(?<![ea])igh/, '„igh“ spricht man wie „ai“, das „gh“ ist stumm: „night“ ≈ „nait“.'],
    ['mb', /mb$/, 'Bei „mb“ am Wortende ist das „b“ stumm.'],
    ['sp', /^s[pt]/, '„sp“ und „st“ als „s-p“ und „s-t“ sprechen – nicht „schp“ oder „scht“.'],
    ['s', /^s(?!ure|ugar)[aeiouy]/, '„s“ am Wortanfang scharf und stimmlos wie in „Fluss“ – nicht weich wie im deutschen „Sonne“.'],
    ['end', /^(?!.*(?:sh|ch|ss|[kpfx]|ce|gh)ed$)[a-z]*[a-z]{2}(?<!n)[bdg]$/, 'Am Wortende „b“, „d“, „g“ weich lassen – im Deutschen werden sie hart. „bed“ soll nicht wie „bet“ klingen.'],
  ],
  nl: [
    ['sch', /^sch/, '„sch“ spricht man „s“ + „ch“ (wie in „Bach“), nicht wie das deutsche „sch“: „school“ ≈ „s-chool“.'],
    ['g', /(?<!n)g|(?<!s)ch/, '„g“ und „ch“ sind ein rauer Reibelaut hinten im Rachen, wie „ch“ in „Bach“ – kein deutsches „g“ wie in „gut“.'],
    ['ui', /ui/, '„ui“ gibt es im Deutschen nicht: ungefähr wie „öi“ mit runden Lippen. Hör dir das Vorbild genau an.'],
    ['ij', /ij|(?<!o)ei/, '„ij“ und „ei“ klingen gleich: ungefähr wie „äi“ – heller und offener als das deutsche „ei“.'],
    ['oe', /oe/, '„oe“ spricht man wie das deutsche „u“: „goed“ ≈ „chut“.'],
    ['uu', /uu/, '„uu“ klingt wie ein langes deutsches „ü“.'],
    ['eu', /(?<![ie])eu(?!m$)/, '„eu“ klingt wie ein langes deutsches „ö“: „deur“ ≈ „döör“.'],
    ['ou', /ou|au(?![tr])/, '„ou“ und „au“ klingen gleich – ähnlich wie das deutsche „au“, mit etwas runderem Mund.'],
    ['w', /(^|[^uo])w/, 'Niederländisches „w“ ist weicher als das deutsche: Die Unterlippe berührt die oberen Zähne nur ganz leicht.'],
    ['v', /^v/, '„v“ am Wortanfang klingt fast wie ein weiches „f“.'],
    ['en', /[a-z][^aeiou]en$/, 'Bei „-en“ am Wortende wird das „n“ im Alltag oft kaum gesprochen: „lopen“ ≈ „lope“.'],
  ],
};
function pronTips(words, lg, max = 2) {
  const out = [], seenK = new Set();
  for (const w0 of words) {
    const w = w0.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
    const hit = PRON_TIPS[lg].find(([k, re]) => re.test(w) && !seenK.has(k));
    if (hit) { seenK.add(hit[0]); out.push({ w: w0, t: hit[2] }); }
    if (out.length >= max) break;
  }
  return out;
}
const PRON_NOTE = 'Hinweis: Die App prüft mit der Spracherkennung deines Geräts, ob du verstanden wirst. Das ist eine gute Annäherung, aber keine Laut-für-Laut-Analyse wie bei einer Lehrperson.';
async function aiAsk(input, el, opts = {}) {
  if (!AI) { el.textContent = 'Der KI-Coach ist hier nicht verfügbar.'; return null; }
  el.textContent = 'Denke nach …';
  try {
    const r = await AI(input, { cache: false, onText: ({ text }) => { el.textContent = text; }, ...opts });
    el.textContent = r.text; return r.text;
  } catch (e) {
    el.textContent = e?.code === 'rate_limited' ? 'Gerade zu viele Anfragen – bitte gleich nochmal versuchen.' : e?.code === 'not_granted' ? 'Der KI-Coach wurde nicht erlaubt.' : 'Der KI-Coach ist gerade nicht erreichbar.';
    if (e?.code === 'not_granted') AI = null; return null;
  }
}
function initCaps() {
  if (window.SCNative) { cloudInit(); return; }
  if (!window.claude?.use) return;
  claude.use('tts').then(t => { TTS = t; }).catch(() => { });
  claude.use('dictation').then(d => { DICT = d; if (d) renderAll(); }).catch(() => { });
  claude.use('sample').then(s => { AI = s; if (s) renderAll(); }).catch(() => { });
  cloudInit();
}

// ---------- Prüfen von Antworten ----------
function lev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const q = [i]; for (let j = 1; j <= n; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[n]; }
function checkTyped(input, c) {
  const L = lang(); const u = norm(input); if (!u) return { r: 'wrong', a: c.t };
  for (const a of c.ans) if (norm(a) === u) return { r: 'ok', a };
  for (const a of c.ans) if (core(a, L) === core(u, L)) { const A = artOf(a, L), U = artOf(u, L); if (A && U !== A) return { r: 'article', a }; return { r: 'ok', a }; }
  // Eingabe ist ein anderes Lernwort → falsch (keine Tippfehler-Toleranz)
  const other = cat().ansIndex.get(core(u, L)); if (other && !other.has(c.id)) return { r: 'wrong', a: c.t };
  for (const a of c.ans) if (/…/.test(a)) { const pre = norm(a); if (pre && (u === pre || u.startsWith(pre + ' '))) return { r: 'ok', a }; }
  for (const a of c.ans) { const x = core(a, L), y = core(u, L); const tol = x.length >= 9 ? 2 : x.length >= 4 ? 1 : 0; if (lev(x, y) <= tol) return { r: 'typo', a }; }
  return { r: 'wrong', a: c.t };
}
function distract(c, n, field) {
  const C = cat(); const L = lang();
  const key = x => field === 't' ? core(x.t, L) : x.deN;
  const used = new Set([key(c)]);
  const ok = x => x !== c && x.k === 'v' && !used.has(key(x)) && ![...x.ansN].some(a => c.ansN.has(a)) && x.deN !== c.deN;
  const sameShape = x => (x.words > 2) === (c.words > 2);
  const tiers = [
    shuffle(C.vocab.filter(x => x.mod === c.mod && sameShape(x))),
    shuffle(C.vocab.filter(x => x.unit === c.unit && sameShape(x))),
    shuffle(C.vocab.filter(x => x.lvl === c.lvl && sameShape(x))),
    shuffle(C.vocab),
  ];
  const out = [];
  for (const t of tiers) for (const x of t) { if (out.length >= n) break; if (ok(x)) { used.add(key(x)); out.push(x); } }
  return out;
}
function clozeOf(c) {
  if (c.k !== 'v' || !c.ex) return null;
  const L = lang();
  for (const a of c.ans) {
    const w = speakText(a).replace(L === 'en' ? /^(to|the|a|an) /i : /^(de|het|een) /i, '').replace(/[.,!?]/g, '').trim();
    if (!w || w.split(' ').length > 3) continue;
    const re = new RegExp('(^|[^\\p{L}])(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=[^\\p{L}]|$)', 'iu');
    const m = c.ex.match(re);
    if (m) { const i = m.index + m[1].length; return { before: c.ex.slice(0, i), word: m[2], after: c.ex.slice(i + m[2].length), base: w }; }
  }
  return null;
}
function buildOf(c) {
  if (c.k !== 'v') return null;
  const tok = s => speakText(s).replace(/[.,!?;:“”„"]/g, '').split(/\s+/).filter(Boolean);
  if (c.words >= 3 && !/…/.test(c.t)) return { tokens: tok(c.t), prompt: c.de, alts: c.ans };
  if (c.ex) { const t = tok(c.ex); if (t.length >= 3 && t.length <= 9) return { tokens: t, prompt: c.exDe, alts: [c.ex] }; }
  return null;
}
function anagramOf(c) { if (c.k !== 'v') return null; const w = core(c.t, lang()); return /^[a-z]{3,11}$/.test(w) ? w : null; }

// ---------- Fragen erzeugen ----------
function qFor(c, mode = 'adaptive') {
  if (c.k === 'g') return { type: 'gram', c };
  const st = stage(c), au = audioOK();
  let pool;
  switch (mode) {
    case 'type': pool = ['type']; break;
    case 'listen': pool = au ? ['listen', 'dict'] : ['mc_d']; break;
    case 'speak': pool = hearOK() ? ['speak'] : ['type']; break;
    case 'flash': pool = ['flash']; break;
    case 'build': pool = ['build']; break;
    case 'mix': pool = ['mc_t', 'mc_d', 'tf', 'type', 'cloze', 'build', ...(au ? ['listen', 'dict'] : [])]; break;
    case 'exam': pool = ['mc_t', 'mc_d', 'type', 'cloze']; break;
    default:
      if (st <= 1) pool = ['mc_t', 'mc_t', 'mc_d', 'tf', au ? 'listen' : 'mc_d'];
      else if (st === 2) pool = ['type', 'type', 'mc_d', 'cloze', 'build', au ? 'listen' : 'type', au ? 'dict' : 'cloze'];
      else pool = ['type', 'type', 'build', 'cloze', au ? 'dict' : 'type', 'mc_d'];
  }
  const feasible = pool.filter(t => (t !== 'cloze' || clozeOf(c)) && (t !== 'build' || buildOf(c)));
  return { type: pick(feasible.length ? feasible : ['mc_t']), c };
}
function easierQ(c) { if (c.k === 'g') return { type: 'gram', c }; return { type: pick(['mc_t', 'mc_d']), c }; }
function introQ(c, seenRules) {
  if (c.k === 'g') { if (seenRules.has(c.mod)) return null; seenRules.add(c.mod); return { type: 'rule', m: cat().modById[c.mod] }; }
  return { type: 'intro', c };
}
function nextNew(n) {
  const out = [];
  for (const M of cat().mods) { for (const c of M.cards) { if (out.length >= n) return out; if (!seen(c)) out.push(c); } }
  return out;
}
function learnQueue(fresh, reviews = []) {
  const out = [], rules = new Set();
  const revQ = shuffle(reviews).map(c => qFor(c));
  for (let i = 0; i < fresh.length; i += 3) {
    const ch = fresh.slice(i, i + 3);
    ch.forEach(c => { const q = introQ(c, rules); if (q) out.push(q); });
    out.push(...revQ.splice(0, 2));
    shuffle(ch).forEach(c => out.push(c.k === 'g' ? { type: 'gram', c } : { type: 'mc_t', c }));
    out.push(...revQ.splice(0, 2));
  }
  out.push(...revQ);
  const v = fresh.filter(c => c.k === 'v');
  shuffle(v).forEach(c => out.push({ type: pick(['mc_d', 'tf', audioOK() ? 'listen' : 'mc_d']), c }));
  if (v.length >= 4) out.push({ type: 'match', cards: shuffle(v).slice(0, 5) });
  return out;
}
function buildDaily() {
  const C = cat(), now = Date.now();
  let due = C.cards.filter(c => isDue(c, now)).sort((a, b) => recall(a, now) - recall(b, now)).slice(0, 14);
  const mis = LS().mis.map(id => C.byId[id]).filter(c => c && !due.includes(c)).slice(0, 3);
  let room = Math.max(0, S.settings.newPerDay - newToday());
  if (due.length >= 12) room = Math.min(room, 2);
  const fresh = nextNew(Math.min(room, 6));
  return { due, mis, fresh };
}
function startDaily() {
  const { due, mis, fresh } = buildDaily();
  let queue = learnQueue(fresh, [...due, ...mis]);
  if (!queue.length) {
    const pool = cat().cards.filter(seen).sort((a, b) => recall(a) - recall(b)).slice(0, 10);
    if (!pool.length) { toast('Alles erledigt! Morgen geht es weiter.'); return; }
    queue = shuffle(pool).map(c => qFor(c, 'mix'));
    toast('Alles Fällige erledigt – hier eine Extra-Runde.');
  }
  if (hearOK() && S.settings.pron && queue.length >= 5) {
    const idx = queue.map((q, i) => i).filter(i => queue[i].c && queue[i].c.k === 'v' && queue[i].type !== 'intro' && pronQ(queue[i].c));
    if (idx.length) { const i = idx[Math.min(idx.length - 1, Math.floor(idx.length / 2))]; queue.splice(i + 1, 0, { ...pronQ(queue[i].c, false), tries: 0, best: 0 }); }
  }
  startSession({ title: 'Tagestraining', queue, kind: 'daily' });
}
function learnModule(M) {
  if (M.kind === 'gram') {
    const queue = [{ type: 'rule', m: M }, ...shuffle(M.cards).map(c => ({ type: 'gram', c }))];
    return startSession({ title: M.title, queue, kind: 'learn', mod: M.id });
  }
  const unseen = M.cards.filter(c => !seen(c)).slice(0, 8);
  if (!unseen.length) return practice({ scope: 'm:' + M.id, filter: 'all', title: M.title });
  startSession({ title: M.title, queue: learnQueue(unseen), kind: 'learn', mod: M.id });
}

// Filter & Bereiche
function scopeCards(scope) { const C = cat(); if (!scope || scope === 'all') return C.cards; if (scope.startsWith('u:')) return C.units.find(u => u.id === scope.slice(2))?.cards || []; if (scope.startsWith('m:')) return C.modById[scope.slice(2)]?.cards || []; return C.cards; }
const FILTERS = [['all', 'Alles'], ['new', 'Noch nicht gelernt'], ['learn', 'Noch nicht beherrscht'], ['mis', 'Fehler'], ['hard', 'Schwierig'], ['flag', 'Markiert']];
function filterCards(scope, filter) {
  const now = Date.now();
  return scopeCards(scope).filter(c => {
    switch (filter) {
      case 'new': return !seen(c);
      case 'learn': return stage(c) < 3;
      case 'mis': return inMis(c);
      case 'hard': return isHard(c);
      case 'flag': return isFlag(c);
      default: return true;
    }
  });
}
function prioritize(cards) {
  const now = Date.now();
  return cards.map(c => ({ c, p: (seen(c) ? (1 - recall(c, now)) + (isDue(c, now) ? 0.6 : 0) + (isHard(c) ? 0.5 : 0) + (inMis(c) ? 0.4 : 0) : 0.35) + Math.random() * 0.35 }))
    .sort((a, b) => b.p - a.p).map(x => x.c);
}
function practice({ scope = 'all', filter = 'all', mode = 'adaptive', n = 15, title = 'Training', kind = 'practice' }) {
  let pool = filterCards(scope, filter);
  if (mode === 'build') pool = pool.filter(c => buildOf(c));
  if (mode === 'listen' || mode === 'speak' || mode === 'type' || mode === 'build') pool = pool.filter(c => c.k === 'v');
  if (!pool.length) { toast('Keine passenden Inhalte für diese Auswahl.'); return; }
  const sel = prioritize(pool).slice(0, n);
  const queue = [], rules = new Set();
  for (const c of sel) {
    if (!seen(c) && mode !== 'flash') { const q = introQ(c, rules); if (q) queue.push(q); queue.push(c.k === 'g' ? { type: 'gram', c } : { type: 'mc_t', c }); }
    else queue.push(qFor(c, mode));
  }
  startSession({ title, queue, kind });
}
function quickQuiz(min) {
  const C = cat(); const now = Date.now();
  let pool = prioritize(C.cards.filter(seen));
  const fresh = nextNew(4);
  let k = 0; const rules = new Set(); const pending = [];
  startSession({
    title: min + '-Minuten-Quiz', kind: 'quick', time: min * 60,
    gen: () => {
      if (pending.length) return pending.shift();
      if (pool.length >= 4) { const c = pool[k++ % pool.length]; return qFor(c, Math.random() < 0.3 ? 'mix' : 'adaptive'); }
      const c = fresh.shift() || pick(C.vocab);
      if (!seen(c)) { const q = introQ(c, rules); pending.push(c.k === 'g' ? { type: 'gram', c } : { type: 'mc_t', c }); pool.push(c); return q || pending.shift(); }
      return qFor(c);
    }
  });
}
function gamePool(min = 6) {
  const C = cat();
  let pool = C.vocab.filter(seen);
  if (pool.length < min) pool = [...pool, ...nextNew(40).filter(c => c.k === 'v')];
  if (pool.length < min) pool = C.vocab.filter(c => c.lvl === 'A0');
  return pool;
}
function startMatch() {
  const pool = gamePool(15).filter(c => c.words <= 4);
  const rounds = [0, 1, 2].map(() => ({ type: 'match', cards: [] }));
  const sh = shuffle(pool);
  rounds.forEach((r, i) => { const used = new Set(); for (const c of sh.slice(i * 5)) { if (r.cards.length >= 5) break; const k = core(c.t, lang()); if (!used.has(k) && !used.has(c.deN)) { used.add(k); used.add(c.deN); r.cards.push(c); } } });
  startSession({ title: 'Paare finden', queue: rounds.filter(r => r.cards.length >= 3), kind: 'game' });
}
function startBlitz() {
  const pool = gamePool(8);
  startSession({ title: 'Blitz-Runde', kind: 'blitz', time: 60, noReinsert: true, gen: () => ({ type: 'tf', c: pick(pool), blitz: true }) });
}
function startAnagram() {
  const pool = shuffle(gamePool(8).filter(anagramOf)).slice(0, 8);
  if (pool.length < 3) { toast('Lerne zuerst ein paar Wörter.'); return; }
  startSession({ title: 'Buchstabensalat', queue: pool.map(c => ({ type: 'anagram', c })), kind: 'game' });
}

// ---------- Prüfungen ----------
function buildExam({ scope = 'learned', units = [], n = 20 }) {
  const C = cat();
  let U = scope === 'all' ? C.units : scope === 'units' ? C.units.filter(u => units.includes(u.id)) : C.units.filter(u => u.cards.some(seen));
  if (!U.length) U = C.units.slice(0, 2);
  const cards = U.flatMap(u => u.cards);
  const vocab = shuffle(cards.filter(c => c.k === 'v')), gram = shuffle(cards.filter(c => c.k === 'g'));
  const dialogs = U.flatMap(u => u.dialogs);
  const plan = { wortschatz: Math.round(n * 0.35), schreiben: Math.round(n * 0.25), grammatik: gram.length ? Math.round(n * 0.2) : 0, hoeren: audioOK() ? Math.round(n * 0.1) : 0, lesen: dialogs.length ? Math.round(n * 0.1) : 0 };
  const sum = Object.values(plan).reduce((a, b) => a + b, 0); plan.wortschatz += n - sum;
  const q = []; let vi = 0;
  const nextV = () => vocab[vi++ % Math.max(1, vocab.length)];
  for (let i = 0; i < plan.wortschatz; i++) { const c = nextV(); const t = pick(['mc_t', 'mc_d', 'cloze']); q.push({ type: t === 'cloze' && !clozeOf(c) ? 'mc_t' : t, c, sec: 'wortschatz' }); }
  for (let i = 0; i < plan.schreiben; i++) { const c = nextV(); q.push({ type: buildOf(c) && Math.random() < 0.4 ? 'build' : 'type', c, sec: 'schreiben' }); }
  for (let i = 0; i < plan.grammatik; i++) q.push({ type: 'gram', c: gram[i % gram.length], sec: 'grammatik' });
  for (let i = 0; i < plan.hoeren; i++) { const c = nextV(); q.push({ type: Math.random() < 0.5 ? 'listen' : 'dict', c, sec: 'hoeren' }); }
  const dq = shuffle(dialogs.flatMap(d => d.q.map((_, qi) => ({ d, qi }))));
  for (let i = 0; i < Math.min(plan.lesen, dq.length); i++) q.push({ type: 'read', d: dq[i].d, qi: dq[i].qi, sec: 'lesen' });
  return shuffle(q);
}
const SEC_NAME = { wortschatz: 'Wortschatz', schreiben: 'Schreiben', grammatik: 'Grammatik', hoeren: 'Hören', lesen: 'Lesen' };
const swissGrade = p => Math.round((1 + 5 * p) * 2) / 2;

// ---------- Einstufungstest ----------
function startPlacement(startIdx) {
  const C = cat();
  const st = { lvl: startIdx, asked: { A0: [0, 0], A1: [0, 0], A2: [0, 0] }, block: [], n: 0, used: new Set(), hist: [] };
  startSession({
    title: 'Einstufungstest', kind: 'placement', noReinsert: true, noGrade: true, exam: true, total: 15,
    gen: () => {
      if (st.n >= 15) return null;
      if (st.n >= 6 && st.lvl === 0 && st.asked.A0[0] / Math.max(1, st.asked.A0[0] + st.asked.A0[1]) < 0.4) return null;
      const L = LVLS[st.lvl];
      const pool = C.cards.filter(c => c.lvl === L && !st.used.has(c.id));
      const g = pool.filter(c => c.k === 'g'), v = pool.filter(c => c.k === 'v' && c.words <= 4);
      const c = (g.length && Math.random() < 0.3) ? pick(g) : pick(v.length ? v : pool);
      st.used.add(c.id); st.n++;
      const type = c.k === 'g' ? 'gram' : st.lvl === 0 ? pick(['mc_t', 'mc_d']) : st.lvl === 1 ? pick(['mc_t', 'type']) : pick(['type', 'type', 'mc_t']);
      return { type, c, place: L };
    },
    onAnswer: (q, ok) => {
      const a = st.asked[q.place]; a[ok ? 0 : 1]++; st.block.push(ok);
      if (st.block.length === 3) {
        const k = st.block.filter(Boolean).length;
        if (k >= 2 && st.lvl < 2) st.lvl++; else if (k <= 1 && st.lvl > 0) st.lvl--;
        st.block = [];
      }
    },
    onEnd: () => {
      let r = -1;
      for (let i = 0; i < 3; i++) { const [o, b] = st.asked[LVLS[i]]; if (o + b >= 3 && o / (o + b) >= 0.6) r = i; else if (o + b >= 3) break; }
      LS().place = r < 0 ? 'A0' : r === 0 ? 'A1' : 'A2';
      if (r >= 0) seedPlacement(r);
      LS().onb = true; save(lang(), 'p');
      return placementResult(r, st);
    }
  });
}
function placementResult(r, st) {
  const txt = [
    ['Einsteiger (A0)', 'Wir starten ganz vorne mit Begrüssungen und den ersten Wörtern. Perfekt, um sauber aufzubauen.'],
    ['Anfänger (A1)', 'Die Grundwörter (A0) kennst du schon. Sie kommen als kurze Wiederholungen – neu lernst du ab A1.'],
    ['Grundkenntnisse (A2)', 'Du hast eine gute Basis. A0 und A1 werden nur noch gefestigt, neu lernst du A2.'],
    ['Fortgeschritten (über A2)', 'Stark! Du kennst fast alles. Die App festigt jetzt den ganzen Stoff und bereitet dich auf die Prüfung vor.'],
  ][r + 1];
  const rows = LVLS.map(L => { const [o, b] = st.asked[L]; return o + b ? `<div><span>${L} · ${LVL_NAME[L]}</span><b>${o}/${o + b}</b></div>` : ''; }).join('');
  return `<div class="res"><p class="mute">Dein Einstieg</p><h1 style="margin:6px 0 12px">${esc(txt[0])}</h1><p>${esc(txt[1])}</p>
  <div class="wlist" style="margin-top:20px;text-align:left">${rows}</div>
  <p class="tiny mute" style="margin-top:14px">Die App passt sich weiter an: Was du nicht weisst, kommt automatisch öfter.</p></div>`;
}

// ---------- Player (Lernsession) ----------
const P = {};
function startSession(cfg) {
  closeSheet();
  Object.assign(P, { cfg, q: cfg.queue ? cfg.queue.slice() : [], i: 0, res: [], xp: 0, combo: 0, maxCombo: 0, t0: Date.now(), reins: {}, known: new Set(), ended: false, timeLeft: cfg.time || 0, score: 0 });
  $('#player').classList.add('on'); document.body.style.overflow = 'hidden';
  clearInterval(P.tick);
  if (cfg.time) { P.end = Date.now() + cfg.time * 1000; P.tick = setInterval(tickTimer, 250); }
  $('#plTimer').textContent = ''; $('#plCombo').textContent = '';
  next();
}
function tickTimer() {
  const left = Math.max(0, Math.ceil((P.end - Date.now()) / 1000));
  const el = $('#plTimer'); el.textContent = Math.floor(left / 60) + ':' + pad(left % 60); el.classList.toggle('low', left <= 10);
  if (!left && !P.ended) finish();
}
function next() {
  if (P.ended) return;
  if (P.cfg.gen && P.i >= P.q.length) { const nq = P.cfg.gen(); if (nq) P.q.push(nq); }
  while (P.i < P.q.length && P.q[P.i].c && P.known.has(P.q[P.i].c.id) && P.q[P.i].type !== 'intro') P.i++;
  if (P.i >= P.q.length) return finish();
  stopSpeak(); stopHear(true);
  P.cur = P.q[P.i]; P.qT = Date.now(); P.done = false; P.hint = false;
  const total = P.cfg.total || (P.cfg.gen ? 0 : P.q.length);
  $('#plProg').style.width = (P.cfg.time ? (1 - (P.end - Date.now()) / (P.cfg.time * 1000)) * 100 : pct(P.i, total)) + '%';
  $('#plCombo').innerHTML = P.combo >= 3 ? ic('flame') + P.combo : '';
  render(P.cur);
  $('#plBody').scrollTop = 0;
}
const isProd = t => ['type', 'dict', 'build', 'speak', 'anagram'].includes(t);
function submit(ok, grade, user = '', extra = {}) {
  if (P.done) return; P.done = true;
  const q = P.cur, dt = (Date.now() - P.qT) / 1000;
  const d = day(); d.sec += Math.min(dt, 60); d[ok ? 'ok' : 'bad']++;
  if (q.c && !P.cfg.noGrade && q.type !== 'pron') {
    let g = grade;
    if (g == null) g = !ok ? 1 : isProd(q.type) ? (dt < 6 && !P.hint ? 4 : 3) : (stage(q.c) >= 2 ? 2 : 3);
    gradeCard(q.c, g, q.type);
  }
  if (P.cfg.onAnswer) P.cfg.onAnswer(q, ok);
  if (ok) { P.combo++; P.maxCombo = Math.max(P.maxCombo, P.combo); const x = P.cfg.kind === 'blitz' ? 2 : (isProd(q.type) ? 15 : 10) + (P.combo % 5 === 0 ? 5 : 0); P.xp += x; if (!P.cfg.noXP) addXP(x); P.score++; }
  else P.combo = 0;
  P.res.push({ q, ok, user, extra });
  if (!ok && q.c && !P.cfg.exam && !P.cfg.noReinsert && (P.reins[q.c.id] || 0) < 2 && q.type !== 'intro' && q.type !== 'pron') {
    P.reins[q.c.id] = (P.reins[q.c.id] || 0) + 1;
    P.q.splice(Math.min(P.q.length, P.i + 3), 0, P.reins[q.c.id] > 1 ? easierQ(q.c) : qFor(q.c, 'adaptive'));
  }
  save('p', lang());
  if (P.cfg.kind === 'blitz') { flashColor(ok); P.i++; setTimeout(next, 120); return; }
  if (P.cfg.exam) { P.i++; setTimeout(next, 350); return; }
  if (q.type === 'flash' || q.type === 'pron') { P.i++; next(); return; }
  showFeedback(q, ok, extra);
}
function flashColor(ok) { const f = $('#bflash'); f.style.background = ok ? 'var(--ok)' : 'var(--bad)'; f.style.opacity = '.18'; setTimeout(() => f.style.opacity = '0', 150); }
const PRAISE = ['Richtig!', 'Super!', 'Genau!', 'Stark!', 'Perfekt!', 'Sehr gut!'];
function showFeedback(q, ok, extra) {
  const c = q.c; const foot = $('#plFoot');
  let body = '';
  if (q.type === 'match') { body = `<h3>${ic(ok ? 'check' : 'x')} ${ok ? 'Alle Paare ohne Fehler!' : 'Geschafft – mit ' + extra.err + ' Fehler' + (extra.err > 1 ? 'n' : '') + '.'}</h3>`; }
  else if (q.type === 'read') {
    const d = q.d, Q = d.q[q.qi];
    body = `<h3>${ic(ok ? 'check' : 'x')} ${ok ? pick(PRAISE) : 'Nicht ganz'}</h3>${ok ? '' : `<div class="sol">${esc(Q[1][Q[2]])}</div>`}`;
  } else if (c) {
    const sol = c.k === 'g' ? c.q.replace('___', c.t) : c.t;
    const title = ok ? (extra.r === 'say' ? 'Richtig – fast genau verstanden' : extra.r === 'typo' ? 'Fast perfekt – kleiner Tippfehler' : extra.r === 'article' ? 'Richtig – aber achte auf den Artikel' : pick(PRAISE)) : 'Nicht ganz';
    const showSol = !ok || extra.r === 'typo' || extra.r === 'article' || extra.r === 'say';
    body = `<h3>${ic(ok ? 'check' : 'x')} ${esc(title)}</h3>`;
    if (showSol) body += `<div class="sol">${esc(sol)}</div>`;
    if (c.k === 'v') {
      body += `<div class="small">${esc(c.de)} = <b>${esc(c.ans.join(' · '))}</b></div>`;
      if (!ok && c.ex) body += `<div class="ex">${esc(c.ex)}<span>${esc(c.exDe)}</span></div>`;
      if ((!ok || extra.r) && c.tip) body += `<div class="tip">${ic('sparkle')}<span>${esc(c.tip)}</span></div>`;
      if (!ok && extra.user) body += `<div class="tiny mute">Deine Antwort: ${esc(extra.user)}</div>`;
    } else if (c.k === 'g') {
      body += `<div class="tip">${ic('sparkle')}<span>${esc(c.why)}</span></div>`;
    }
    const acts = [];
    if (c.k === 'v') acts.push(`<button data-act="say" data-text="${esc(c.t)}">${ic('speaker')} Anhören</button>`);
    acts.push(`<button data-act="flag" data-id="${c.id}" class="${isFlag(c) ? 'on' : ''}">${ic('star')} ${isFlag(c) ? 'Markiert' : 'Merken'}</button>`);
    if (AI && !ok) acts.push(`<button data-act="explain">${ic('sparkle')} Erklär's mir</button>`);
    body += `<div class="acts">${acts.join('')}</div><div id="aiOut" class="aibox hide"></div>`;
    if (S.settings.autoAudio && c.k === 'v' && !['mc_d', 'listen', 'dict'].includes(q.type)) speak(c.t);
  }
  foot.innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}">${body}</div><button class="btn block ${ok ? 'okb' : 'badb'}" data-act="next" id="nextBtn">Weiter</button>`;
  $('#nextBtn').focus({ preventScroll: true });
}
function explainAI() {
  const q = P.cur, c = q.c, last = P.res[P.res.length - 1];
  const box = $('#aiOut'); box.classList.remove('hide');
  const L = LANGS[lang()].name, lv = curLevel();
  const prompt = c.k === 'g'
    ? `Du bist ein freundlicher Sprachlehrer für deutschsprachige Anfänger (Niveau ${lv}), die ${L} lernen. Aufgabe: „${c.q}“. Richtig ist „${c.t}“. Gewählt wurde „${last?.user || '?'}“. Die Regel lautet kurz: ${c.why}\nErkläre auf Deutsch in höchstens 3 kurzen Sätzen, warum, und gib 2 weitere einfache Beispielsätze auf ${L} mit deutscher Übersetzung. Keine Überschriften, kein Markdown. Wenn du dir bei etwas nicht sicher bist, sag das ehrlich.`
    : `Du bist ein freundlicher Sprachlehrer für deutschsprachige Anfänger (Niveau ${lv}), die ${L} lernen. Gesucht war die Übersetzung von „${c.de}“. Richtig ist „${c.ans.join('“ oder „')}“. Die Antwort war „${last?.user || '(keine)'}“.\nErkläre auf Deutsch in höchstens 3 kurzen Sätzen den Unterschied bzw. warum, gib eine einprägsame Eselsbrücke und einen weiteren einfachen Beispielsatz auf ${L} mit deutscher Übersetzung. Keine Überschriften, kein Markdown. Wenn du dir bei etwas nicht sicher bist, sag das ehrlich.`;
  aiAsk(prompt, box).then(t => { if (t) { const s = document.createElement('small'); s.textContent = 'KI-Erklärung – kann Fehler enthalten.'; box.appendChild(s); } });
}

// Fragetypen rendern
function render(q) {
  const body = $('#plBody'), foot = $('#plFoot');
  foot.innerHTML = '';
  const L = LANGS[lang()].name;
  const c = q.c;
  const label = (icon, t) => `<div class="qlabel">${ic(icon)} ${esc(t)}</div>`;
  const sayBtn = (t, slow) => `<button class="say" data-act="say" data-text="${esc(t)}">${ic('speaker')} Anhören</button>${slow ? ` <button class="say" data-act="say" data-slow="1" data-text="${esc(t)}">${ic('turtle')} Langsam</button>` : ''}`;
  const optsHtml = (arr) => `<div class="opts" id="opts">${arr.map((o, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o)}</span></button>`).join('')}</div>`;
  const bindOpts = (arr, correct, onPick) => {
    $$('#opts .opt').forEach(b => b.onclick = () => {
      if (P.done) return;
      const i = +b.dataset.i; const ok = i === correct;
      $('#opts').classList.add('locked');
      if (!P.cfg.exam || P.cfg.kind === 'placement') { b.classList.add(ok ? 'ok' : 'bad'); if (!ok && !P.cfg.exam) $(`#opts .opt[data-i="${correct}"]`).classList.add('ok'); }
      else b.classList.add('sel');
      onPick ? onPick(ok, arr[i]) : submit(ok, null, arr[i]);
    });
  };
  switch (q.type) {
    case 'intro': {
      body.innerHTML = `${label('sparkle', 'Neues Wort')}<div class="intro"><div class="mute">${esc(c.de)}</div><div class="big">${esc(c.t)}</div>
        ${c.ans.length > 1 ? `<div class="small mute">Auch richtig: ${esc(c.ans.slice(1).join(' · '))}</div>` : ''}
        <div class="row wrap">${sayBtn(c.t, true)}</div>
        ${c.ex ? `<div class="ex">${esc(c.ex)}<span>${esc(c.exDe)}</span></div>` : ''}
        ${c.tip ? `<div class="tip">${ic('sparkle')}<span>${esc(c.tip)}</span></div>` : ''}
        ${AI ? `<button class="say" data-act="mnemo">${ic('sparkle')} Merkhilfe vom KI-Coach</button><div id="aiOut" class="aibox hide"></div>` : ''}</div>`;
      foot.innerHTML = `<div class="row"><button class="btn line" data-act="known" style="flex:1;font-size:15px;padding:0 10px;white-space:nowrap">Kenne ich schon</button><button class="btn" data-act="introNext" style="flex:1.4" id="nextBtn">Weiter</button></div>`;
      if (S.settings.autoAudio) speak(c.t);
      break;
    }
    case 'rule': {
      const M = q.m;
      body.innerHTML = `${label('pencil', 'Grammatik · ' + M.lvl)}<h2 style="margin-bottom:12px">${esc(M.title)}</h2><div class="rule">${M.rule}</div>`;
      foot.innerHTML = `<button class="btn block" data-act="introNext" id="nextBtn">Verstanden – üben</button>`;
      break;
    }
    case 'mc_t': {
      const ds = distract(c, 3, 't'); const arr = shuffle([c, ...ds]);
      body.innerHTML = `${label('target', 'Wie heisst das auf ' + L + '?')}<div class="prompt">${esc(c.de)}</div>${optsHtml(arr.map(x => x.t))}`;
      bindOpts(arr.map(x => x.t), arr.indexOf(c));
      break;
    }
    case 'mc_d': {
      const ds = distract(c, 3, 'de'); const arr = shuffle([c, ...ds]);
      body.innerHTML = `${label('target', 'Was bedeutet das?')}<div class="prompt">${esc(c.t)}</div>${audioOK() ? sayBtn(c.t) : ''}${optsHtml(arr.map(x => x.de))}`;
      bindOpts(arr.map(x => x.de), arr.indexOf(c));
      if (S.settings.autoAudio) speak(c.t);
      break;
    }
    case 'listen': {
      const ds = distract(c, 3, 'de'); const arr = shuffle([c, ...ds]);
      body.innerHTML = `${label('ear', 'Hör zu: Was bedeutet das?')}<div class="row" style="justify-content:center;gap:12px;margin:18px 0"><button class="btn" data-act="say" data-text="${esc(c.t)}" style="width:96px;height:96px;border-radius:28px">${ic('speaker')}</button><button class="btn ghost" data-act="say" data-slow="1" data-text="${esc(c.t)}" style="width:64px;height:64px;border-radius:20px" aria-label="Langsam">${ic('turtle')}</button></div>${optsHtml(arr.map(x => x.de))}`;
      bindOpts(arr.map(x => x.de), arr.indexOf(c));
      { const q0 = P.cur; setTimeout(() => { if (P.cur === q0 && !P.done && $("#player").classList.contains("on")) speak(c.t); }, 250); }
      break;
    }
    case 'tf': {
      const truth = Math.random() < 0.5; const other = truth ? c : (distract(c, 1, 'de')[0] || c);
      const isTrue = other === c;
      body.innerHTML = `${label('check', 'Stimmt die Übersetzung?')}<div class="tfbox"><div class="prompt">${esc(c.t)}</div><div class="eq">bedeutet</div><div class="prompt md">${esc(other.de)}</div></div>
        <div class="tf" id="opts"><button class="opt" data-v="0"><kbd>1</kbd>Stimmt nicht</button><button class="opt" data-v="1"><kbd>2</kbd>Stimmt</button></div>`;
      $$('#opts .opt').forEach(b => b.onclick = () => { if (P.done) return; const v = b.dataset.v === '1'; const ok = v === isTrue; $('#opts').classList.add('locked'); b.classList.add(ok ? 'ok' : 'bad'); submit(ok, null, v ? 'Stimmt' : 'Stimmt nicht'); });
      break;
    }
    case 'type': case 'dict': {
      const dict = q.type === 'dict';
      const isNoun = lang() === 'nl' && /^(de|het) /.test(c.t);
      body.innerHTML = dict
        ? `${label('ear', 'Hördiktat: Schreib, was du hörst')}<div class="row" style="justify-content:center;gap:12px;margin:14px 0"><button class="btn" data-act="say" data-text="${esc(c.t)}" style="width:84px;height:84px;border-radius:26px">${ic('speaker')}</button><button class="btn ghost" data-act="say" data-slow="1" data-text="${esc(c.t)}" style="width:60px;height:60px;border-radius:18px" aria-label="Langsam">${ic('turtle')}</button></div>`
        : `${label('pencil', 'Schreib auf ' + L)}<div class="prompt">${esc(c.de)}</div>${isNoun ? '<div class="small mute">Mit Artikel (de/het)</div>' : ''}`;
      body.innerHTML += `<input class="answer" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Antwort" placeholder="Antwort eingeben">
        ${lang() === 'nl' ? `<div class="accents">${['é', 'ë', 'ï', 'ó', "'"].map(a => `<button data-act="acc" data-a="${a}">${a}</button>`).join('')}</div>` : ''}
        <div class="hintrow"><button data-act="hint">Tipp: erster Buchstabe</button><button data-act="giveup">Weiss ich nicht</button></div>`;
      foot.innerHTML = `<button class="btn block" data-act="check" id="checkBtn">Prüfen</button>`;
      const inp = $('#ans'); setTimeout(() => inp.focus(), 60);
      inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); checkType(); } };
      if (dict) { const q0 = P.cur; setTimeout(() => { if (P.cur === q0 && !P.done && $("#player").classList.contains("on")) speak(c.t); }, 250); }
      break;
    }
    case 'cloze': {
      const cz = clozeOf(c); const ds = distract(c, 3, 't').map(x => core(x.t, lang()).split(' ').slice(0, 3).join(' '));
      const arr = shuffle([...new Map([cz.word, ...ds].map(x => [norm(x), x])).values()].slice(0, 4));
      body.innerHTML = `${label('build', 'Ergänze den Satz')}<div class="prompt md">${esc(cz.before)}<span style="color:var(--acc)">_____</span>${esc(cz.after)}</div><div class="small mute">${esc(c.exDe)}</div>${optsHtml(arr)}`;
      bindOpts(arr, arr.findIndex(x => norm(x) === norm(cz.word)));
      break;
    }
    case 'build': {
      const b = buildOf(c);
      const extras = shuffle(cat().vocab.filter(x => x !== c && x.ex)).slice(0, 6).flatMap(x => speakText(x.ex).replace(/[.,!?]/g, '').split(' ')).filter(w => !b.tokens.map(norm).includes(norm(w)));
      const toks = shuffle([...b.tokens, ...shuffle(extras).slice(0, 2)]);
      P.build = { toks, line: [], b };
      body.innerHTML = `${label('build', 'Bilde den Satz auf ' + L)}<div class="prompt md">${esc(b.prompt)}</div><div class="bline" id="bline"></div><div class="bank" id="bank">${toks.map((t, i) => `<button class="tok" data-i="${i}">${esc(t)}</button>`).join('')}</div>`;
      foot.innerHTML = `<button class="btn block" data-act="checkBuild" id="checkBtn" disabled>Prüfen</button>`;
      $$('#bank .tok').forEach(el => el.onclick = () => { if (P.done) return; el.classList.add('used'); P.build.line.push(+el.dataset.i); drawLine(); });
      break;
    }
    case 'speak': {
      body.innerHTML = `${label('mic', 'Sag es auf ' + L + (hearBeta() ? ' (Beta)' : ''))}<div class="prompt">${esc(c.de)}</div>
        <div style="text-align:center;margin:10px 0"><button class="micbig" id="micBtn" aria-label="Sprechen">${ic('mic')}</button><p class="small mute" id="micTxt" style="margin-top:4px">Tippen und sprechen</p></div>`;
      foot.innerHTML = `<div class="row"><button class="btn line" data-act="skip" style="flex:1">Gerade nicht</button><button class="btn ghost" data-act="giveup" style="flex:1">Lösung zeigen</button></div>`;
      $('#micBtn').onclick = () => startMic(c);
      break;
    }
    case 'flash': {
      const rev = Math.random() < 0.35;
      const front = rev ? `<div class="prompt">${esc(c.t)}</div><div class="small mute">Was bedeutet das?</div>` : `<div class="prompt">${esc(c.de)}</div><div class="small mute">Wie heisst das auf ${L}?</div>`;
      body.innerHTML = `${label('cards', 'Karteikarte')}<div class="flash" id="flash"><div class="flash-in"><div class="face">${front}</div>
        <div class="face back"><div class="mute small">${esc(c.de)}</div><div class="prompt" style="color:var(--acc)">${esc(c.t)}</div>${c.ex ? `<div class="ex" style="text-align:left">${esc(c.ex)}<span>${esc(c.exDe)}</span></div>` : ''}</div></div></div>`;
      foot.innerHTML = `<button class="btn block" data-act="flip" id="nextBtn">Umdrehen</button>`;
      if (rev && S.settings.autoAudio) speak(c.t);
      break;
    }
    case 'gram': {
      body.innerHTML = `${label('pencil', 'Grammatik · ' + cat().modById[c.mod].title)}<div class="prompt md">${esc(c.q).replace('___', '<span style="color:var(--acc)">_____</span>')}</div>${optsHtml(c.opts)}`;
      bindOpts(c.opts, c.a);
      break;
    }
    case 'read': {
      const d = q.d, Q = d.q[q.qi];
      body.innerHTML = `${label('book', 'Lesen: ' + d.title)}<div class="dlg">${d.lines.map(l => `<button tabindex="-1"><span class="who ${l[0] === 'B' ? 'b' : ''}">${l[0]}</span><span class="bub">${esc(l[1])}</span></button>`).join('')}</div><div class="prompt md">${esc(Q[0])}</div>${optsHtml(Q[1])}`;
      bindOpts(Q[1], Q[2]);
      break;
    }
    case 'match': renderMatch(q); break;
    case 'anagram': renderAnagram(q); break;
    case 'pron': renderPron(q); break;
  }
}
function drawLine() {
  const B = P.build; $('#bline').innerHTML = B.line.map((ti, k) => `<button class="tok" data-k="${k}">${esc(B.toks[ti])}</button>`).join('');
  $$('#bline .tok').forEach(el => el.onclick = () => { if (P.done) return; const k = +el.dataset.k; const ti = B.line.splice(k, 1)[0]; $(`#bank .tok[data-i="${ti}"]`).classList.remove('used'); drawLine(); });
  $('#checkBtn').disabled = !B.line.length;
}
function checkBuild() {
  const B = P.build; const u = B.line.map(i => B.toks[i]).join(' ');
  const ok = B.b.alts.some(a => norm(a) === norm(u)) || norm(B.b.tokens.join(' ')) === norm(u);
  $('#bline').classList.add(ok ? 'okline' : 'shake');
  submit(ok, null, u, { user: u });
}
function checkType() {
  if (P.done) return;
  const inp = $('#ans'); const v = inp.value;
  if (!v.trim()) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 500); return; }
  const r = checkTyped(v, P.cur.c);
  const ok = r.r !== 'wrong';
  if (!P.cfg.exam || P.cfg.kind === 'placement') inp.classList.add(ok ? 'ok' : 'bad'); inp.readOnly = true;
  submit(ok, r.r === 'typo' || r.r === 'article' ? 2 : null, v, { r: r.r === 'ok' ? '' : r.r, user: v });
}
function micListen(cur, onResult) {
  const btn = $('#micBtn'), txt = $('#micTxt');
  if (HEAR) { stopHear(); txt.textContent = 'Einen Moment …'; return; } // zweites Tippen = fertig gesprochen
  btn.classList.add('rec'); txt.textContent = 'Einen Moment …';
  hear({
    onListening: () => { if (P.cur === cur) txt.textContent = 'Ich höre zu – sprich jetzt. (Nochmal tippen = fertig)'; },
    onPartial: t => { if (P.cur === cur) txt.textContent = '„' + t + '“'; },
  }).then(r => {
    if (P.cur !== cur || P.ended || !$('#micBtn')) return;
    $('#micBtn').classList.remove('rec');
    if (r.err === 'aborted') { $('#micTxt').textContent = 'Tippe aufs Mikrofon und sprich.'; return; }
    if (r.err) { $('#micTxt').textContent = HEAR_ERR[r.err] || HEAR_ERR.error; return; }
    onResult(r.alts);
  });
}
function startMic(c) {
  const cur = P.cur;
  if (P.done) return;
  micListen(cur, alts => {
    if (P.done) return;
    const lg = lang(); let best = 0, said = alts[0];
    for (const h of alts) for (const a of c.ans) {
      const x = core(a, lg), y = core(h, lg); const s = 1 - lev(x, y) / Math.max(x.length, y.length, 1);
      if (s > best) { best = s; said = h; }
      const e = evalPron(a, [h], lg); if (e.score > best) { best = e.score; said = h; }
    }
    const ok = best >= 0.75; $('#micTxt').textContent = 'Verstanden: „' + said + '“';
    submit(ok, ok ? (best > 0.95 ? 3 : 2) : 1, said, { user: said, r: ok && best <= 0.95 ? 'say' : '' });
  });
}

// ---------- Aussprache-Trainer ----------
function pronQ(c, preferEx) {
  if (!c || c.k !== 'v') return null;
  const exOk = c.ex && c.ex.split(/\s+/).length <= 9;
  const tOk = !/…/.test(c.t) && !!speakText(c.t);
  const useEx = exOk && (!tOk || preferEx);
  if (!useEx && !tOk) return null;
  return { type: 'pron', c, text: useEx ? speakText(c.ex) : speakText(c.t), de: useEx ? c.exDe : c.de, key: c.id + (useEx ? ':x' : '') };
}
function startPron({ scope = 'all', filter = 'all', n = 8, items, title = 'Aussprache-Trainer' } = {}) {
  if (!hearOK()) { toast('Spracherkennung ist hier nicht verfügbar.'); return; }
  let queue = items;
  if (!queue) {
    let pool = filterCards(scope, filter).filter(c => c.k === 'v');
    const s = pool.filter(seen); pool = s.length >= 4 ? s : pool.slice(0, 24); // Gelerntes zuerst
    const pr = LS().pr || {};
    pool = pool.map(c => ({ c, p: Math.random() * 0.5 + (pr[c.id] ? 1 - (pr[c.id].best || 0) / 100 : 0.6) })).sort((a, b) => b.p - a.p).map(x => x.c);
    queue = [];
    for (const c of pool) { if (queue.length >= n) break; const q = pronQ(c, Math.random() < (c.words >= 3 ? 0.2 : 0.4)); if (q) queue.push(q); }
  }
  if (!queue.length) { toast('Keine passenden Inhalte für diese Auswahl.'); return; }
  startSession({ title, queue: queue.map(q => ({ ...q, tries: 0, best: 0 })), kind: 'pron', noGrade: true });
}
function renderPron(q) {
  const sayB = (slow) => `<button class="say" data-act="say" ${slow ? 'data-slow="1"' : ''} data-text="${esc(q.text)}">${ic(slow ? 'turtle' : 'speaker')} ${slow ? 'Langsam' : 'Vorbild anhören'}</button>`;
  $('#plBody').innerHTML = `<div class="qlabel">${ic('mic')} Aussprache üben${hearBeta() ? ' (Beta)' : ''}</div>
    <div class="pron"><div class="small mute">${esc(q.de)}</div>
    <div class="ptext" id="pText">${speakText(q.text).split(/\s+/).map(t => `<span>${esc(t)}</span>`).join(' ')}</div>
    <div class="row wrap" style="justify-content:center;gap:8px">${audioOK() ? sayB(false) + sayB(true) : ''}</div>
    <button class="micbig" id="micBtn" aria-label="Nachsprechen">${ic('mic')}</button>
    <p class="small mute" id="micTxt">${audioOK() ? 'Hör dir das Vorbild an. Dann tippe aufs Mikrofon und sprich nach.' : 'Tippe aufs Mikrofon und sprich den Text.'}</p>
    <div id="pRes"></div></div>`;
  $('#plFoot').innerHTML = `<div class="row"><button class="btn line" data-act="skip" style="flex:1">Gerade nicht</button><button class="btn" data-act="pronDone" id="nextBtn" style="flex:1" disabled>Weiter</button></div>`;
  $('#micBtn').onclick = () => micListen(q, alts => pronResult(q, alts));
  if (S.settings.autoAudio && audioOK()) speak(q.text);
}
function pronResult(q, alts) {
  const lg = lang(), r = evalPron(q.text, alts, lg);
  q.tries++; q.best = Math.max(q.best, r.score);
  const p = Math.round(r.score * 100);
  // Statistik: bestes und letztes Ergebnis pro Wort/Satz
  const pr = LS().pr ||= {}; const o = pr[q.key] ||= { n: 0, best: 0, last: 0, tx: q.text };
  o.n++; o.last = p; o.best = Math.max(o.best, p); o.tx = q.text; o.d = dkey();
  save('p', lang());
  $$('#pText span').forEach((s, i) => { s.className = r.tok[i] || ''; });
  const good = r.score >= 0.85, mid = !good && r.score >= 0.5;
  const head = good ? pick(['Sehr gut ausgesprochen!', 'Klingt gut – gut verständlich!', 'Super, das sitzt!']) : mid ? 'Fast! Achte auf die markierten Wörter.' : 'Das wurde noch nicht richtig erkannt.';
  const bad = r.toks.map((t, i) => ({ t, s: r.tok[i], h: r.heard[i] })).filter(x => x.s && x.s !== 'ok');
  const diffs = bad.slice(0, 4).map(x => `<div class="small">${x.h ? `„${esc(x.t)}“ – verstanden wurde „${esc(x.h)}“` : `„${esc(x.t)}“ wurde nicht erkannt`}</div>`).join('');
  const tips = good ? [] : pronTips(bad.map(x => x.t), lg);
  const tipHtml = tips.length ? tips.map(t => `<div class="tip">${ic('sparkle')}<span><b>${esc(t.w)}:</b> ${esc(t.t)}</span></div>`).join('')
    : good ? '' : `<div class="tip">${ic('sparkle')}<span>Sprich in normalem Tempo und deutlich, ohne Pausen zwischen den Silben. Hör dir das Vorbild zuerst langsam an.</span></div>`;
  $('#pRes').innerHTML = `<div class="fb ${good ? 'ok' : mid ? 'mid' : 'bad'}" style="text-align:left;margin-top:14px"><h3>${ic(good ? 'check' : 'repeat')} ${esc(head)} <span class="pscore">${p} %</span></h3>
    <div class="small mute">Verstanden: „${esc(r.alt)}“</div>${good ? '' : diffs}${tipHtml}</div>`;
  $('#micTxt').textContent = good ? 'Nochmal? Tippe aufs Mikrofon – oder weiter.' : 'Hör nochmal hin und versuch es erneut.';
  const nb = $('#nextBtn'); nb.disabled = false; nb.classList.toggle('okb', good);
  if (!good && S.settings.autoAudio && audioOK()) setTimeout(() => { if (P.cur === q && !HEAR) speak(q.text, { slow: true }); }, 900);
}
function renderMatch(q) {
  const cards = q.cards; const left = shuffle(cards), right = shuffle(cards);
  const st = { sel: null, done: 0, err: 0, errIds: new Set() };
  $('#plBody').innerHTML = `<div class="qlabel">${ic('grid')} Finde die Paare</div><div class="match" id="match">
    ${left.map(c => `<button class="opt" data-side="l" data-id="${c.id}">${esc(c.de)}</button>`).join('')}
    ${right.map(c => `<button class="opt" data-side="r" data-id="${c.id}">${esc(c.t)}</button>`).join('')}</div>`;
  // Reihenfolge: links/rechts abwechselnd im Grid
  const m = $('#match'); const L = $$('[data-side=l]', m), R = $$('[data-side=r]', m); m.innerHTML = ''; for (let i = 0; i < L.length; i++) { m.append(L[i], R[i]); }
  $$('#match .opt').forEach(b => b.onclick = () => {
    if (b.classList.contains('gone')) return;
    if (!st.sel) { st.sel = b; b.classList.add('sel'); return; }
    if (st.sel === b) { b.classList.remove('sel'); st.sel = null; return; }
    if (st.sel.dataset.side === b.dataset.side) { st.sel.classList.remove('sel'); st.sel = b; b.classList.add('sel'); return; }
    const a = st.sel; st.sel = null; a.classList.remove('sel');
    if (a.dataset.id === b.dataset.id) {
      const c = cat().byId[b.dataset.id];
      [a, b].forEach(x => { x.classList.add('ok'); setTimeout(() => x.classList.add('gone'), 260); });
      if (!P.cfg.noGrade) gradeCard(c, st.errIds.has(c.id) ? 2 : 3, 'match');
      addXP(5); P.xp += 5; st.done++;
      if (S.settings.autoAudio) speak(c.t);
      if (st.done === cards.length) setTimeout(() => submit(st.err === 0, 0, '', { err: st.err }), 350);
    } else {
      st.err++; [a, b].forEach(x => { x.classList.add('bad', 'shake'); setTimeout(() => x.classList.remove('bad', 'shake'), 500); });
      st.errIds.add((a.dataset.side === 'l' ? a : b).dataset.id);
    }
  });
}
function renderAnagram(q) {
  const c = q.c; const w = anagramOf(c); let letters = shuffle(w.split('')); if (letters.join('') === w) letters = letters.reverse();
  const st = { picked: [] };
  $('#plBody').innerHTML = `<div class="qlabel">${ic('letters')} Buchstabensalat</div><div class="prompt">${esc(c.de)}</div><div class="slots" id="slots">${w.split('').map(() => '<i></i>').join('')}</div><div class="letters" id="letters">${letters.map((l, i) => `<button class="tok" data-i="${i}">${esc(l)}</button>`).join('')}</div>`;
  $('#plFoot').innerHTML = `<div class="row"><button class="btn line" data-act="anaBack" style="flex:1">Zurück</button><button class="btn ghost" data-act="giveup" style="flex:1">Lösung</button></div>`;
  const draw = () => { const s = $$('#slots i'); s.forEach((el, i) => el.textContent = st.picked[i] != null ? letters[st.picked[i]] : ''); };
  P.ana = { st, draw, letters, w };
  $$('#letters .tok').forEach(b => b.onclick = () => {
    if (P.done) return; b.classList.add('used'); st.picked.push(+b.dataset.i); draw();
    if (st.picked.length === w.length) { const u = st.picked.map(i => letters[i]).join(''); submit(u === w, null, u, { user: u }); }
  });
}
function finish() {
  if (P.ended) return; P.ended = true; clearInterval(P.tick);
  const cfg = P.cfg; const graded = P.res.filter(r => r.q.type !== 'intro');
  const ok = graded.filter(r => r.ok).length, n = graded.length; const acc = n ? ok / n : 0;
  const secs = (Date.now() - P.t0) / 1000;
  const flags = {};
  if (cfg.mod && cfg.kind === 'learn') LS().done[cfg.mod] = dkey();
  if (n >= 10 && ok === n) flags.perfect = true;
  if (cfg.kind === 'blitz') { const best = S.g.blitz || 0; if (P.score > best) S.g.blitz = P.score; }
  let extra = '';
  if (cfg.kind === 'exam') {
    const secs2 = {}; for (const r of P.res) { const s = r.q.sec || 'wortschatz'; (secs2[s] ||= [0, 0])[r.ok ? 0 : 1]++; }
    const totalQ = P.q.length; const p = ok / Math.max(1, totalQ); const grade = swissGrade(p);
    LS().exams.unshift({ d: dkey(), t: cfg.title, p: Math.round(p * 100), g: grade, n: totalQ }); LS().exams.length = Math.min(LS().exams.length, 30);
    if (grade >= 4) flags.exam = true; if (grade >= 6) flags.exam6 = true;
    extra = `<div class="card" style="margin-top:14px;text-align:left"><h3 style="margin-bottom:10px">Auswertung nach Bereich</h3>${Object.entries(secs2).map(([k, [o, b]]) => `<div class="mrow"><b>${SEC_NAME[k]}</b><span>${o}/${o + b}</span><div class="stackbar"><i class="s4" style="width:${pct(o, o + b)}%"></i></div></div>`).join('')}
      ${totalQ > n ? `<p class="small mute">${totalQ - n} Fragen nicht beantwortet (Zeit abgelaufen).</p>` : ''}</div>`;
    P.examGrade = grade; P.examPct = p;
  }
  checkAch(flags);
  save('p', lang());
  const wrong = P.res.filter(r => !r.ok && (r.q.c || r.q.type === 'read'));
  const wrongList = wrong.length ? `<h3 style="margin-top:22px;text-align:left">Zum Wiederholen</h3><div class="reslist">${[...new Map(wrong.map(r => [r.q.c ? r.q.c.id : r.q.d.id + r.q.qi, r])).values()].slice(0, 12).map(r => r.q.c ? `<div>${esc(r.q.c.k === 'g' ? r.q.c.q.replace('___', '…') : r.q.c.de)} → <b>${esc(r.q.c.t)}</b>${r.user ? `<br><span class="mute tiny">Deine Antwort: ${esc(r.user)}</span>` : ''}</div>` : `<div>${esc(r.q.d.q[r.q.qi][0])} → <b>${esc(r.q.d.q[r.q.qi][1][r.q.d.q[r.q.qi][2]])}</b></div>`).join('')}</div>` : '';
  let html;
  if (cfg.kind === 'placement') html = cfg.onEnd();
  else if (cfg.kind === 'exam') {
    html = `<div class="res"><p class="mute">${esc(cfg.title)}</p><div class="ring" style="--p:${Math.round(P.examPct * 100)}"><b>${P.examGrade.toFixed(1)}<small style="color:var(--mute)">Note</small></b></div>
      <h2>${P.examGrade >= 5.5 ? 'Ausgezeichnet!' : P.examGrade >= 4 ? 'Bestanden!' : 'Noch nicht bestanden – aber du weisst jetzt, woran du arbeiten musst.'}</h2>
      <div class="res-kpi"><div><b>${pct(ok, P.q.length)}%</b><span>richtig</span></div><div><b>${ok}/${P.q.length}</b><span>Punkte</span></div><div><b>${fmtTime(secs)}</b><span>Zeit</span></div></div>${extra}${wrongList}
      ${wrong.length ? '<p class="small mute" style="margin-top:12px">Deine Fehler kommen automatisch in deine nächsten Wiederholungen.</p>' : ''}</div>`;
  } else if (cfg.kind === 'pron') {
    const rs = P.res.filter(r => r.q.type === 'pron');
    const avg = rs.length ? rs.reduce((s, r) => s + (r.extra.pron || 0), 0) / rs.length : 0;
    const weakP = rs.filter(r => (r.extra.pron || 0) < 0.85);
    P.pronRedo = weakP.map(r => ({ type: 'pron', c: r.q.c, text: r.q.text, de: r.q.de, key: r.q.key }));
    html = `<div class="res"><p class="mute">${esc(cfg.title)}</p><div class="ring" style="--p:${Math.round(avg * 100)}"><b>${Math.round(avg * 100)}%<small style="color:var(--mute)">verstanden</small></b></div>
      <h2>${!rs.length ? 'Diesmal nichts aufgenommen.' : avg >= 0.85 ? 'Sehr gut verständlich!' : avg >= 0.6 ? 'Gut – ein paar Wörter noch üben.' : 'Dranbleiben – Nachsprechen macht den Unterschied.'}</h2>
      <div class="res-kpi"><div><b>${rs.length}</b><span>geübt</span></div><div><b>+${P.xp}</b><span>XP</span></div><div><b>${fmtTime(secs)}</b><span>Zeit</span></div></div>
      ${weakP.length ? `<h3 style="margin-top:22px;text-align:left">Noch üben</h3><div class="reslist">${weakP.map(r => `<div><b>${esc(r.q.text)}</b> <span class="mute tiny">· ${Math.round((r.extra.pron || 0) * 100)} %</span><br><span class="mute tiny">${esc(r.q.de)}</span></div>`).join('')}</div>` : ''}
      <p class="tiny mute" style="margin-top:16px;text-align:left">${PRON_NOTE}</p></div>`;
  } else if (cfg.kind === 'blitz') {
    html = `<div class="res"><p class="mute">Blitz-Runde</p><div class="ring" style="--p:${Math.min(100, P.score * 4)}"><b>${P.score}<small style="color:var(--mute)">Punkte</small></b></div>
      <h2>${P.score >= (S.g.blitz || 0) && P.score > 0 ? 'Neuer Rekord!' : 'Rekord: ' + S.g.blitz}</h2><div class="res-kpi"><div><b>${pct(ok, n)}%</b><span>richtig</span></div><div><b>${P.maxCombo}</b><span>beste Serie</span></div><div><b>+${P.xp}</b><span>XP</span></div></div>${wrongList}</div>`;
  } else {
    const msg = acc >= 0.9 ? 'Hervorragend!' : acc >= 0.7 ? 'Gut gemacht!' : acc >= 0.5 ? 'Weiter so – Fehler sind Lernchancen.' : 'Dranbleiben! Schwierige Wörter kommen jetzt öfter.';
    html = `<div class="res"><p class="mute">${esc(cfg.title)}</p><div class="ring" style="--p:${Math.round(acc * 100)}"><b>${Math.round(acc * 100)}%<small style="color:var(--mute)">richtig</small></b></div><h2>${msg}</h2>
      <div class="res-kpi"><div><b>+${P.xp}</b><span>XP</span></div><div><b>${P.maxCombo}</b><span>beste Serie</span></div><div><b>${fmtTime(secs)}</b><span>Lernzeit</span></div></div>
      <div class="card small" style="text-align:left">${ic('cal')} ${nextReviewText()}</div>${wrongList}</div>`;
  }
  $('#plBody').innerHTML = html; $('#plProg').style.width = '100%'; $('#plTimer').textContent = ''; $('#plCombo').innerHTML = '';
  const wrongCards = cfg.kind === 'pron' ? P.pronRedo : [...new Set(wrong.map(r => r.q.c).filter(Boolean))];
  P.wrongCards = wrongCards;
  $('#plFoot').innerHTML = `<div class="stack">${wrongCards.length && cfg.kind !== 'placement' ? `<button class="btn ghost block" data-act="redoWrong">${ic('repeat')} ${cfg.kind === 'pron' ? 'Diese nochmal üben' : 'Fehler jetzt üben'} (${wrongCards.length})</button>` : ''}<button class="btn block" data-act="closePlayer">${cfg.kind === 'placement' ? 'Los geht’s' : 'Fertig'}</button></div>`;
}
function nextReviewText() {
  const C = cat(); const now = Date.now(); const tom = C.cards.filter(c => seen(c) && rec(c).due <= now + DAY).length;
  return tom ? `Bis morgen werden <b>${tom}</b> Karten zur Wiederholung fällig – ich erinnere dich im Tagestraining.` : 'Alles gefestigt. Die nächsten Wiederholungen plane ich automatisch.';
}
function closePlayer() {
  clearInterval(P.tick); P.ended = true;
  stopSpeak(); stopHear(true);
  $('#player').classList.remove('on'); document.body.style.overflow = '';
  route();
}

// ---------- Ansichten ----------
function renderHeader() {
  document.body.dataset.lang = lang();
  $('#flag').innerHTML = FLAGS[lang()]; $('#langName').textContent = LANGS[lang()].name;
  $('#streakChip').innerHTML = ic('flame') + streakNow();
  $('#xpChip').innerHTML = ic('bolt') + (day().xp || 0) + '/' + S.settings.goal;
  $('#setBtn').innerHTML = ic('gear');
  $('meta[name=theme-color]').content = lang() === 'nl' ? '#f26300' : '#2b5cff';
}
function renderStatus() { const el = $('#syncState'); if (el) el.innerHTML = statusText(); const b = $('#localBanner'); if (b) b.classList.toggle('hide', Cloud.status === 'cloud' || Cloud.status === 'sync'); }
function statusText() {
  const N = window.SCNative;
  if (N) return { cloud: `${ic('cloud')} In deinem Konto gespeichert${N.email() ? ' (' + esc(N.email()) + ')' : ''} – auf allen Geräten verfügbar.`, sync: `${ic('cloud')} Verbinde mit deinem Konto …`, error: `${ic('cloud')} Gerade keine Verbindung – Fortschritt wird auf dem Handy gesichert und später übertragen.`, local: `${ic('cloud')} ${N.canLogin ? 'Ohne Konto – Fortschritt nur auf diesem Handy. <button data-act="login" style="color:var(--acc);font-weight:800;text-decoration:underline;min-height:32px">Jetzt anmelden</button>' : 'Fortschritt wird auf diesem Handy gespeichert. Tipp: In den Einstellungen kannst du einen Sicherungscode kopieren.'}` }[Cloud.status];
  return { cloud: `${ic('cloud')} In deinem Konto gespeichert – auf allen Geräten verfügbar.`, sync: `${ic('cloud')} Verbinde mit deinem Konto …`, error: `${ic('cloud')} Konto gerade nicht erreichbar – Fortschritt wird lokal gesichert und später übertragen.`, local: `${ic('cloud')} Nicht angemeldet – Fortschritt nur auf diesem Gerät. Öffne die App in Claude mit deinem Konto, um ihn überall zu speichern.` }[Cloud.status];
}
function greeting() { const h = new Date().getHours(); return h < 11 ? 'Guten Morgen' : h < 18 ? 'Hallo' : 'Guten Abend'; }

function coach() {
  const C = cat(); const now = Date.now();
  const due = C.cards.filter(c => isDue(c, now)).length; const mis = LS().mis.length;
  const nm = nextModule();
  const totalSeen = C.cards.filter(seen).length;
  if (!totalSeen) return { t: `Willkommen! Starte mit dem <b>Tagestraining</b>. Ich wähle die Aufgaben passend zu deinem Niveau aus und plane Wiederholungen genau dann, wenn du kurz vor dem Vergessen bist.`, a: 'daily', b: 'Jetzt starten' };
  if (day().xp >= S.settings.goal) return { t: `Tagesziel geschafft – stark! Willst du zum Abschluss noch eine <b>Blitz-Runde</b>? 60 Sekunden, kein Druck.`, a: 'blitz', b: 'Blitz-Runde' };
  if (due >= 15) return { t: `<b>${due} Karten</b> sind fällig. Wiederhole zuerst – das bringt jetzt am meisten, weil du diese Wörter sonst bald vergisst.`, a: 'daily', b: 'Wiederholen' };
  if (mis >= 5) return { t: `<b>${mis} Fehler</b> warten auf eine zweite Chance. Wer Fehler gezielt wiederholt, lernt schneller.`, a: 'mistakes', b: 'Fehler üben' };
  const weak = C.units.map(u => ({ u, ...unitAcc(u) })).filter(x => x.acc != null && x.ok + x.bad >= 12 && x.acc < 0.7).sort((a, b) => a.acc - b.acc)[0];
  if (weak) return { t: `Das Thema <b>${esc(weak.u.title)}</b> sitzt noch nicht (${Math.round(weak.acc * 100)} % richtig). Eine kurze, gezielte Übung hilft.`, a: 'unit', id: weak.u.id, b: 'Gezielt üben' };
  if (S.settings.examDate) { const left = Math.ceil((new Date(S.settings.examDate) - now) / DAY); const unseen = C.cards.filter(c => !seen(c)).length; if (left > 0 && unseen) { const need = Math.ceil(unseen / Math.max(1, left - 5)); if (need > S.settings.newPerDay) return { t: `Noch <b>${left} Tage</b> bis zur Prüfung. Für den ganzen Stoff brauchst du etwa <b>${need} neue Inhalte pro Tag</b> (aktuell ${S.settings.newPerDay}).`, a: 'setNew', n: need, b: 'Auf ' + need + ' erhöhen' }; } }
  if (nm) return { t: `Weiter geht's mit <b>${esc(nm.title)}</b>. ${esc(nm.goal || '')}`, a: 'mod', id: nm.id, b: 'Lektion starten' };
  return { t: `Du hast den ganzen Stoff gesehen! Jetzt heisst es festigen – und eine <b>Prüfungssimulation</b> zeigt dir, wo du stehst.`, a: 'examSim', b: 'Prüfung simulieren' };
}
function renderLernen() {
  const C = cat(); const now = Date.now();
  const { due, mis, fresh } = buildDaily();
  const d = day(); const goalP = Math.min(100, pct(d.xp, S.settings.goal));
  const nm = nextModule();
  const mins = Math.max(2, Math.round((due.length + mis.length) * 0.25 + fresh.length * 0.7));
  const mastered = C.cards.filter(c => stage(c) >= 3).length;
  const co = coach();
  const v = $('#v-lernen');
  v.innerHTML = `<div class="hero"><p class="sub">${greeting()} · Niveau ${esc(curLevel())} · ${esc(LVL_NAME[curLevel()])}</p><h1>Dein Tag mit ${esc(LANGS[lang()].name)}</h1>
    <div class="today"><div class="ring" style="--p:${goalP}"><b>${d.xp}<small>/${S.settings.goal} XP</small></b></div>
      <div><h3 style="font-size:19px">Tagestraining</h3><p class="small" style="opacity:.9;margin:2px 0 10px">${due.length + mis.length ? (due.length + mis.length) + ' Wiederholungen' : 'Keine Wiederholungen fällig'}${fresh.length ? ' · ' + fresh.length + ' neue' : ''} · ca. ${mins} Min</p>
      <button class="btn white" data-act="daily">${ic('play')} Starten</button></div></div>
    <div class="plan"><div><b>${C.cards.filter(c => isDue(c, now)).length}</b><span>fällig</span></div><div><b>${newToday()}/${S.settings.newPerDay}</b><span>neu heute</span></div><div><b>${mastered}</b><span>sicher</span></div></div></div>
    <div class="card coach"><div class="av">${ic('sparkle')}</div><div style="flex:1"><p>${co.t}</p><div class="act row wrap"><button class="btn" style="min-height:44px;font-size:15px;padding:0 16px" data-act="coach">${esc(co.b)}</button>${AI ? `<button class="btn ghost" style="min-height:44px;font-size:15px;padding:0 14px" data-act="chat">${ic('chat')} Gespräch üben</button>` : ''}</div></div></div>
    <div class="banner ${Cloud.status === 'cloud' || Cloud.status === 'sync' ? 'hide' : ''}" id="localBanner">${statusText()}</div>
    <div class="sechead"><h2>Dein Lernpfad</h2><span class="small mute">${Math.round(readiness() * 100)} % Prüfungsreife</span></div>
    ${C.units.map(U => `<div class="unit"><div class="unit-h"><span class="lvl">${U.lvl}</span><h3>${esc(U.title)}</h3><span class="small mute">${Math.round(U.mods.reduce((a, m) => a + modScore(m), 0) / U.mods.length * 100)} %</span></div>
      ${U.mods.map(M => { const p = Math.round(modScore(M) * 100); const nNew = M.cards.filter(c => !seen(c)).length; const nDue = M.cards.filter(c => isDue(c, now)).length;
        return `<button class="lesson ${nm && nm.id === M.id ? 'next' : ''}" data-act="openMod" data-id="${M.id}"><span class="mini" style="--p:${p}">${ic(M.kind === 'gram' ? 'pencil' : p >= 80 ? 'check' : 'book')}</span><span class="t">${nm && nm.id === M.id ? '<span class="tag">ALS NÄCHSTES</span>' : ''}<b>${M.kind === 'gram' ? 'Grammatik: ' : ''}${esc(M.title)}</b><span>${M.cards.length} ${M.kind === 'gram' ? 'Aufgaben' : 'Wörter & Sätze'}${nNew ? ' · ' + nNew + ' neu' : ''}${nDue ? ' · ' + nDue + ' fällig' : ''}</span></span>${ic('chev')}</button>`; }).join('')}
      ${U.dialogs.map(D => `<button class="lesson" data-act="openDlg" data-id="${D.id}"><span class="mini" style="--p:${LS().dlg[D.id] ? 100 : 0}">${ic('ear')}</span><span class="t"><b>Hören: ${esc(D.title)}</b><span>Dialog · ${D.lines.length} Sätze · Verständnisfragen</span></span>${ic('chev')}</button>`).join('')}
    </div>`).join('')}`;
}
let practiceSel = { scope: 'all', filter: 'all' };
function renderUeben() {
  const C = cat(); const n = filterCards(practiceSel.scope, practiceSel.filter).length;
  const scopeOpts = `<option value="all">Gesamter Stoff</option>${C.units.map(U => `<optgroup label="${esc(U.lvl + ' · ' + U.title)}"><option value="u:${U.id}">Ganzes Thema: ${esc(U.title)}</option>${U.mods.map(M => `<option value="m:${M.id}">${M.kind === 'gram' ? 'Grammatik: ' : ''}${esc(M.title)}</option>`).join('')}</optgroup>`).join('')}`;
  const cnt = f => filterCards('all', f).length;
  $('#v-ueben').innerHTML = `<div style="padding-top:20px"><h1>Üben</h1><p class="mute" style="margin-top:4px">Wähle, was und wie du üben willst. Die Fragen passen sich deinem Wissensstand an.</p></div>
    <div class="filterbox" style="margin-top:18px"><div><label for="scopeSel">Bereich</label><select id="scopeSel">${scopeOpts}</select></div>
      <div><label>Filter</label><div class="seg" id="filterSeg">${FILTERS.map(([k, t]) => `<button class="${practiceSel.filter === k ? 'on' : ''}" data-act="filter" data-f="${k}">${t}</button>`).join('')}</div></div>
      <div class="count" id="selCount">${n} Inhalte ausgewählt</div></div>
    <div class="grid2" style="margin-top:12px">
      <button class="tile big" data-act="mode" data-m="adaptive"><span class="ic">${ic('target')}</span><span style="flex:1"><b>Adaptives Training</b><br><span>Fragetypen werden mit deinem Können schwieriger</span></span>${ic('chev')}</button>
      ${hearOK() ? `<button class="tile big alt" data-act="pron"><span class="ic">${ic('mic')}</span><span style="flex:1"><b>Aussprache-Trainer${hearBeta() ? ' (Beta)' : ''}</b><br><span>Nachsprechen – die App hört zu, zeigt Wort für Wort, was noch nicht klappt, und gibt Tipps</span></span>${ic('chev')}</button>` : ''}
      <button class="tile" data-act="mode" data-m="flash"><span class="ic">${ic('cards')}</span><b>Karteikarten</b><span>Selbst einschätzen, klug wiederholen</span></button>
      <button class="tile" data-act="mode" data-m="type"><span class="ic">${ic('pencil')}</span><b>Schreiben</b><span>Aktiv abrufen – der stärkste Lerneffekt</span></button>
      <button class="tile" data-act="mode" data-m="listen"><span class="ic">${ic('ear')}</span><b>Hören</b><span>Verstehen & Hördiktat</span></button>
      <button class="tile" data-act="mode" data-m="build"><span class="ic">${ic('build')}</span><b>Satzbau</b><span>Ganze Sätze zusammensetzen</span></button>
      ${hearOK() ? `<button class="tile" data-act="mode" data-m="speak"><span class="ic">${ic('chat')}</span><b>Sprechen</b><span>Übersetzen – laut sagen statt tippen${hearBeta() ? ' (Beta)' : ''}</span></button>` : ''}
      <button class="tile" data-act="mode" data-m="mix"><span class="ic">${ic('shuffle')}</span><b>Zufallsmix</b><span>Alles gemischt, jede Runde anders</span></button>
    </div>
    <div class="sechead"><h2>Schnell-Quiz</h2><span class="small mute">für zwischendurch</span></div>
    <div class="quick">${[1, 2, 3].map(m => `<button data-act="quick" data-min="${m}">${m}<span>Minute${m > 1 ? 'n' : ''}</span></button>`).join('')}</div>
    <div class="sechead"><h2>Gezielt wiederholen</h2></div>
    <div class="grid2">
      <button class="tile" data-act="target" data-f="mis"><span class="ic">${ic('repeat')}</span><b>Fehler (${cnt('mis')})</b><span>Zuletzt falsch beantwortet</span></button>
      <button class="tile" data-act="target" data-f="hard"><span class="ic">${ic('flame')}</span><b>Schwierig (${cnt('hard')})</b><span>Was dir oft schwerfällt</span></button>
      <button class="tile" data-act="target" data-f="flag"><span class="ic">${ic('star')}</span><b>Markiert (${cnt('flag')})</b><span>Deine gemerkten Inhalte</span></button>
      <button class="tile" data-act="target" data-f="due"><span class="ic">${ic('clock')}</span><b>Fällig (${C.cards.filter(c => isDue(c)).length})</b><span>Kurz vor dem Vergessen</span></button>
    </div>
    <div class="sechead"><h2>Lernspiele</h2></div>
    <div class="grid2">
      <button class="tile" data-act="game" data-g="match"><span class="ic">${ic('grid')}</span><b>Paare finden</b><span>Wort und Bedeutung verbinden</span></button>
      <button class="tile" data-act="game" data-g="blitz"><span class="ic">${ic('bolt')}</span><b>Blitz-Runde</b><span>60 Sekunden · Rekord: ${S.g.blitz || 0}</span></button>
      <button class="tile" data-act="game" data-g="anagram"><span class="ic">${ic('letters')}</span><b>Buchstabensalat</b><span>Wörter richtig zusammensetzen</span></button>
      ${AI ? `<button class="tile" data-act="chat"><span class="ic">${ic('chat')}</span><b>Gespräch mit KI</b><span>Rollenspiel auf deinem Niveau</span></button>` : `<button class="tile" data-act="openDlgList"><span class="ic">${ic('ear')}</span><b>Dialoge</b><span>Hören & verstehen</span></button>`}
    </div>`;
  $('#scopeSel').value = practiceSel.scope;
  $('#scopeSel').onchange = e => { practiceSel.scope = e.target.value; $('#selCount').textContent = filterCards(practiceSel.scope, practiceSel.filter).length + ' Inhalte ausgewählt'; };
}
function renderFortschritt() {
  const C = cat(); const now = Date.now(); const g = S.g;
  const lvl = levelOf(g.xp), a = xpFor(lvl), b = xpFor(lvl + 1);
  const all = Object.values(LS().items).filter(r => r.n && !r.ph); const ok = all.reduce((s, r) => s + (r.ok || 0), 0), bad = all.reduce((s, r) => s + (r.bad || 0), 0);
  const totalSec = Object.values(g.days).reduce((s, d) => s + (d.sec || 0), 0);
  const st = [0, 0, 0, 0, 0]; C.cards.forEach(c => st[stage(c)]++);
  // Woche
  const week = Array.from({ length: 7 }, (_, i) => { const k = addDays(dkey(), i - 6); return { k, xp: g.days[k]?.xp || 0, wd: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][new Date(k + 'T12:00').getDay()] }; });
  const maxXp = Math.max(S.settings.goal, ...week.map(w => w.xp));
  // Heatmap 17 Wochen
  const start = (() => { const d = new Date(); d.setDate(d.getDate() - d.getDay() - 16 * 7 + 1); return dkey(d); })();
  const heat = Array.from({ length: 17 * 7 }, (_, i) => { const k = addDays(start, i); const x = g.days[k]?.xp || 0; const lv = !x ? '' : x < S.settings.goal / 2 ? 'h1' : x < S.settings.goal ? 'h2' : 'h3'; return k > dkey() ? '<i style="visibility:hidden"></i>' : `<i class="${lv}" title="${k}: ${x} XP"></i>`; }).join('');
  // Prognose
  const fc = Array.from({ length: 7 }, (_, i) => { const end = new Date(); end.setHours(23, 59, 59, 999); end.setDate(end.getDate() + i); const startT = i ? new Date(end.getTime() - DAY + 1).getTime() : 0; return { n: C.cards.filter(c => seen(c) && rec(c).due > startT && rec(c).due <= end.getTime()).length, wd: i === 0 ? 'Heute' : ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][end.getDay()] }; });
  const maxFc = Math.max(1, ...fc.map(f => f.n));
  // Stärken/Schwächen
  const ua = C.units.map(u => ({ u, ...unitAcc(u), m: u.cards.reduce((s, c) => s + STAGE_SCORE[stage(c)], 0) / u.cards.length })).filter(x => x.ok + x.bad >= 6);
  const strong = [...ua].sort((a, b) => b.acc - a.acc).slice(0, 3), weak = [...ua].sort((a, b) => a.acc - b.acc).filter(x => x.acc < 0.85).slice(0, 3);
  const hard = C.cards.filter(c => seen(c) && ((rec(c).bad || 0) > 0)).sort((a, b) => ((rec(b).l || 0) * 2 + (rec(b).bad || 0) + rec(b).d / 3) - ((rec(a).l || 0) * 2 + (rec(a).bad || 0) + rec(a).d / 3)).slice(0, 8);
  const skills = Object.entries(LS().qs).filter(([, v]) => v[0] + v[1] >= 3);
  $('#v-fortschritt').innerHTML = `<div class="hero"><p class="sub">Level ${lvl} · ${g.xp} XP gesamt</p><h1>Dein Fortschritt</h1>
      <div class="prog" style="background:rgba(255,255,255,.25);margin-top:10px"><i style="width:${pct(g.xp - a, b - a)}%;background:#fff"></i></div><p class="tiny" style="opacity:.85;margin-top:6px">Noch ${b - g.xp} XP bis Level ${lvl + 1}</p>
      <div class="kpis"><div class="kpi"><b>${streakNow()} ${streakNow() === 1 ? 'Tag' : 'Tage'}</b><span>Serie · Rekord ${g.best} · ${g.freeze} Schutz</span></div><div class="kpi"><b>${ok + bad ? Math.round(ok / (ok + bad) * 100) : 0} %</b><span>Genauigkeit (${ok + bad} Antworten)</span></div>
      <div class="kpi"><b>${fmtTime(totalSec)}</b><span>Lernzeit gesamt</span></div><div class="kpi"><b>${st[3] + st[4]}/${C.cards.length}</b><span>sicher beherrscht</span></div></div></div>
    <div class="sechead"><h2>Diese Woche</h2><span class="small mute">Tagesziel ${S.settings.goal} XP</span></div>
    <div class="card"><div class="bars">${week.map(w => `<div><em>${w.xp || ''}</em><i class="${!w.xp ? 'zero' : w.xp >= S.settings.goal ? 'goal' : ''}" style="height:${Math.max(4, w.xp / maxXp * 100)}%"></i><span>${w.wd}</span></div>`).join('')}</div></div>
    <div class="sechead"><h2>Aktivität</h2><span class="small mute">letzte 17 Wochen</span></div>
    <div class="card"><div class="heat">${heat}</div></div>
    <div class="sechead"><h2>Wissensstand nach Thema</h2></div>
    <div class="card"><div class="legend">${[1, 2, 3, 4].map(s => `<span><i class="s${s}"></i>${STAGE_NAME[s]}</span>`).join('')}</div>
      ${C.units.map(U => { const s = [0, 0, 0, 0, 0]; U.cards.forEach(c => s[stage(c)]++); const ac = unitAcc(U); return `<div class="mrow"><b>${esc(U.title)}</b><span class="mute">${ac.acc == null ? '–' : Math.round(ac.acc * 100) + ' % richtig'}</span><div class="stackbar">${[4, 3, 2, 1].map(k => s[k] ? `<i class="s${k}" style="width:${s[k] / U.cards.length * 100}%"></i>` : '').join('')}</div></div>`; }).join('')}</div>
    <div class="sechead"><h2>Stärken & Schwächen</h2></div>
    ${ua.length ? `<div class="grid2"><div class="card"><h3 style="color:var(--ok);margin-bottom:8px">Stark</h3>${strong.map(x => `<p class="small">${esc(x.u.title)} · <b>${Math.round(x.acc * 100)} %</b></p>`).join('')}</div>
      <div class="card"><h3 style="color:var(--bad);margin-bottom:8px">Ausbaufähig</h3>${weak.length ? weak.map(x => `<button class="small" style="display:block;text-align:left;text-decoration:underline;min-height:32px" data-act="unit" data-id="${x.u.id}">${esc(x.u.title)} · <b>${Math.round(x.acc * 100)} %</b></button>`).join('') : '<p class="small mute">Nichts Auffälliges – stark!</p>'}</div></div>` : '<div class="card small mute">Nach ein paar Übungen siehst du hier, was dir leicht- und was dir schwerfällt.</div>'}
    ${skills.length ? `<div class="card" style="margin-top:10px"><h3 style="margin-bottom:10px">Fertigkeiten</h3>${skills.map(([k, [o, b2]]) => `<div class="mrow"><b>${SKILL_NAME[k] || k}</b><span>${pct(o, o + b2)} %</span><div class="stackbar"><i class="s4" style="width:${pct(o, o + b2)}%"></i></div></div>`).join('')}</div>` : ''}
    ${hard.length ? `<div class="sechead"><h2>Schwierigste Inhalte</h2><button class="small" style="color:var(--acc);font-weight:700;min-height:40px" data-act="target" data-f="hard">Üben</button></div><div class="card"><div class="wlist">${hard.map(c => `<div><span>${esc(c.k === 'g' ? c.q.replace('___', '…') : c.de)}</span><b>${esc(c.t)}</b></div>`).join('')}</div></div>` : ''}
    ${(() => {
      const prE = Object.values(LS().pr || {}); if (!prE.length) return '';
      const avg = Math.round(prE.reduce((s, v) => s + (v.best || 0), 0) / prE.length);
      const weakP = prE.filter(v => v.best < 85).sort((a, b) => a.best - b.best).slice(0, 6);
      return `<div class="sechead"><h2>Aussprache</h2>${hearOK() ? `<button class="small" style="color:var(--acc);font-weight:700;min-height:40px" data-act="pron">Üben</button>` : ''}</div>
        <div class="card"><div class="mrow"><b>${prE.length} ${prE.length === 1 ? 'Wort/Satz' : 'Wörter & Sätze'} geübt</b><span>Ø ${avg} % verstanden</span><div class="stackbar" style="grid-column:1/-1"><i class="s4" style="width:${avg}%"></i></div></div>
        ${weakP.length ? `<p class="small mute" style="margin:6px 0 8px">Noch üben:</p><div class="wlist">${weakP.map(v => `<div><span>${esc(v.tx)}</span><b>${v.best} %</b></div>`).join('')}</div>` : '<p class="small mute">Alles gut verständlich – stark!</p>'}</div>`;
    })()}
    <div class="sechead"><h2>Lernplan: nächste 7 Tage</h2><span class="small mute">fällige Wiederholungen</span></div>
    <div class="card"><div class="bars">${fc.map(f => `<div><em>${f.n || ''}</em><i class="${f.n ? '' : 'zero'}" style="height:${Math.max(4, f.n / maxFc * 100)}%"></i><span>${f.wd}</span></div>`).join('')}</div>
      <p class="small mute" style="margin-top:10px">Ich plane jede Wiederholung so, dass sie kurz vor dem Vergessen kommt (Spaced Repetition). Gut Gekonntes kommt seltener, Schwieriges öfter.</p></div>
    ${AI ? `<div class="sechead"><h2>Analyse vom KI-Coach</h2></div><div class="card"><p class="small">Lass deine Daten auswerten und bekomme drei konkrete nächste Schritte.</p><button class="btn" style="margin-top:12px;min-height:46px;font-size:15px" data-act="aiReport">${ic('sparkle')} Analyse erstellen</button><div id="aiReport" class="aibox hide" style="margin-top:12px"></div></div>` : ''}
    <div class="sechead"><h2>Erfolge</h2><span class="small mute">${Object.keys(g.ach).length}/${ACH.length}</span></div>
    <div class="ach">${ACH.map(([id, t, d]) => `<div class="${g.ach[id] ? 'got' : ''}">${ic('trophy')}<b>${esc(t)}</b>${esc(d)}</div>`).join('')}</div>`;
}
function renderPruefung() {
  const C = cat(); const r = readiness(); const ex = LS().exams;
  const left = S.settings.examDate ? Math.ceil((new Date(S.settings.examDate + 'T09:00') - Date.now()) / DAY) : null;
  $('#v-pruefung').innerHTML = `<div class="hero"><p class="sub">${esc(LANGS[lang()].name)} · Gesamter Stoff A0–A2</p><h1>Prüfung</h1>
    <div class="today"><div class="ring" style="--p:${Math.round(r * 100)}"><b>${Math.round(r * 100)}%<small>bereit</small></b></div>
    <div><h3 style="font-size:18px">Prüfungsreife</h3><p class="small" style="opacity:.9;margin:4px 0 10px">${r < 0.3 ? 'Du baust gerade dein Fundament auf.' : r < 0.6 ? 'Gute Basis – weiter festigen.' : r < 0.85 ? 'Fast prüfungsreif!' : 'Prüfungsreif – halte das Niveau.'}${left != null ? `<br>${left > 0 ? 'Noch ' + left + ' Tage bis zur Prüfung' : left === 0 ? 'Prüfung ist heute – viel Erfolg!' : 'Prüfungsdatum vorbei'}` : ''}</p>
    <button class="btn white" style="min-height:44px;font-size:15px" data-act="settings">${ic('cal')} ${left != null ? 'Datum ändern' : 'Prüfungsdatum festlegen'}</button></div></div></div>
    <div style="margin-top:20px">
    <button class="examcard" data-act="examSetup" data-k="sim"><span class="ic">${ic('cap')}</span><span style="flex:1"><b>Simulierte Abschlussprüfung</b><span>30 Fragen · 15 Min · Wortschatz, Schreiben, Grammatik, Hören, Lesen · Note 1–6</span></span>${ic('chev')}</button>
    <button class="examcard" data-act="examSetup" data-k="mix"><span class="ic">${ic('shuffle')}</span><span style="flex:1"><b>Gemischte Prüfung</b><span>Themen frei kombinieren, mit Zeitlimit</span></span>${ic('chev')}</button>
    <button class="examcard" data-act="examSetup" data-k="unit"><span class="ic">${ic('target')}</span><span style="flex:1"><b>Kapiteltest</b><span>Ein Thema gezielt prüfen</span></span>${ic('chev')}</button>
    <button class="examcard" data-act="placement"><span class="ic">${ic('chart')}</span><span style="flex:1"><b>Einstufungstest</b><span>Niveau neu bestimmen (${esc(LS().place || '–')})</span></span>${ic('chev')}</button>
    </div>
    <div class="sechead"><h2>Verlauf</h2></div>
    ${ex.length ? `<div class="card hist">${ex.slice(0, 10).map(e => `<div><span>${esc(e.d.split('-').reverse().join('.'))} · ${esc(e.t)}</span><span>${e.p} % <span class="grade ${e.g >= 4 ? 'pass' : 'fail'}">${e.g.toFixed(1)}</span></span></div>`).join('')}</div>` : '<div class="card small mute">Noch keine Prüfung abgelegt. Tipp: Mach früh eine Probeprüfung – das Abrufen unter Zeitdruck ist selbst eine sehr wirksame Lernmethode.</div>'}`;
}

// ---------- Onboarding ----------
let onbStep = 0, onbLang = null;
function renderOnb() {
  const v = $('#v-onb');
  if (!S.settings.lang || onbStep === 0) {
    v.innerHTML = `<div class="onb"><h1>Welche Sprache willst du lernen?</h1><p class="mute">Du lernst von Deutsch aus. Du kannst jederzeit wechseln – dein Fortschritt bleibt pro Sprache erhalten.</p>
      <div class="pickl">${['en', 'nl'].map(L => `<button data-act="onbLang" data-l="${L}" class="${onbLang === L ? 'on' : ''}"><span class="flag">${FLAGS[L]}</span><span>${LANGS[L].name}<small>${LANGS[L].own}</small></span></button>`).join('')}</div>
      <h3 style="margin-top:8px">Wie viel Zeit hast du pro Tag?</h3>
      <div class="pickl">${[[30, 'Locker', 'ca. 5 Minuten'], [60, 'Normal', 'ca. 10 Minuten'], [120, 'Intensiv', 'ca. 20 Minuten']].map(([x, t, d]) => `<button data-act="onbGoal" data-x="${x}" class="${S.settings.goal === x ? 'on' : ''}"><span>${t}<small>${d} · ${x} XP</small></span></button>`).join('')}</div>
      <button class="btn block" data-act="onbNext" ${onbLang ? '' : 'disabled'}>Weiter</button></div>`;
  } else {
    v.innerHTML = `<div class="onb"><div class="flag" style="width:56px;height:56px">${FLAGS[lang()]}</div><h1>Was kannst du schon auf ${esc(LANGS[lang()].name)}?</h1><p class="mute">Ein kurzer Einstufungstest (ca. 3 Minuten) findet heraus, wo du stehst. So verschwendest du keine Zeit mit Bekanntem.</p>
      <div class="pickl">
        <button data-act="onbPlace" data-s="-1"><span>Gar nichts<small>Ich starte bei Null – ohne Test</small></span></button>
        <button data-act="onbPlace" data-s="0"><span>Ein paar Wörter<small>Test ab Einsteiger-Niveau</small></span></button>
        <button data-act="onbPlace" data-s="1"><span>Grundkenntnisse<small>Test ab Anfänger-Niveau</small></span></button>
      </div><p class="tiny mute">${Cloud.status === 'local' ? 'Ohne Konto bleibt dein Fortschritt nur auf diesem Gerät.' : 'Fortschritt wird automatisch in deinem Konto gespeichert.'}</p></div>`;
  }
}

// ---------- Sheets ----------
function openSheet(html) { const s = $('#sheet'); s.innerHTML = '<div class="grab"></div>' + html; s.scrollTop = 0; $('#scrim').classList.add('on'); requestAnimationFrame(() => s.classList.add('on')); }
function closeSheet() { if ($('#sheet').classList.contains('on')) stopSpeak(); $('#sheet').classList.remove('on'); $('#scrim').classList.remove('on'); }
function dots(c) { const s = stage(c); return `<span class="dots" title="${STAGE_NAME[s]}">${[1, 2, 3, 4].map(k => `<i class="${s >= k ? 'f' : ''}"></i>`).join('')}</span>`; }
function openMod(id) {
  const M = cat().modById[id]; if (!M) return;
  const nNew = M.cards.filter(c => !seen(c)).length;
  if (M.kind === 'gram') {
    openSheet(`<p class="tag">GRAMMATIK · ${M.lvl}</p><h2>${esc(M.title)}</h2><div class="rule" style="margin:14px 0">${M.rule}</div>
      <div class="row"><button class="btn" style="flex:1" data-act="learnMod" data-id="${M.id}">${ic('play')} ${nNew ? 'Lernen' : 'Wiederholen'}</button></div>
      <p class="small mute" style="margin-top:12px">${M.cards.length} Aufgaben · ${M.cards.filter(c => stage(c) >= 3).length} sicher</p>`);
    return;
  }
  openSheet(`<p class="tag">${M.lvl} · ${esc(cat().units.find(u => u.id === M.unit).title)}</p><h2>${esc(M.title)}</h2><p class="mute small" style="margin-top:4px">${ic('target')} Lernziel: ${esc(M.goal)}</p>
    <div class="row" style="margin-top:16px"><button class="btn" style="flex:1.3" data-act="learnMod" data-id="${M.id}">${ic('play')} ${nNew ? 'Lernen (' + Math.min(8, nNew) + ' neu)' : 'Üben'}</button><button class="btn ghost" style="flex:1" data-act="flashMod" data-id="${M.id}">${ic('cards')} Karten</button></div>
    <div class="words">${M.cards.map(c => `<div class="word"><button class="iconbtn" data-act="say" data-text="${esc(c.t)}" aria-label="Anhören">${ic('speaker')}</button><div class="w"><b>${esc(c.t)}</b><span class="mute">${esc(c.de)}</span></div>${dots(c)}<button class="starbtn ${isFlag(c) ? 'on' : ''}" data-act="flagList" data-id="${c.id}" aria-label="Markieren">${ic('star')}</button></div>`).join('')}</div>`);
}
function openDlg(id) {
  const D = DIALOGS[lang()].find(d => d.id === id); if (!D) return;
  openSheet(`<p class="tag">HÖREN · ${D.lvl}</p><h2>${esc(D.title)}</h2><p class="small mute" style="margin-top:4px">Hör zuerst zu, ohne mitzulesen. Tippe auf einen Satz für die Übersetzung.</p>
    <div class="row wrap" style="margin-top:14px"><button class="btn" data-act="dlgPlay" data-id="${D.id}">${ic('play')} Abspielen</button><button class="btn ghost" data-act="dlgTr">Übersetzung</button></div>
    <div class="dlg" id="dlg">${D.lines.map((l, i) => `<button data-act="dlgLine" data-i="${i}" data-id="${D.id}"><span class="who ${l[0] === 'B' ? 'b' : ''}">${l[0]}</span><span class="bub">${esc(l[1])}<span>${esc(l[2])}</span></span></button>`).join('')}</div>
    <h3 style="margin-top:10px">Hast du's verstanden?</h3>
    ${D.q.map((q, qi) => `<div style="margin-top:12px"><p class="small"><b>${esc(q[0])}</b></p><div class="opts" style="margin-top:8px" data-q="${qi}">${q[1].map((o, oi) => `<button class="opt" data-act="dlgAns" data-id="${D.id}" data-q="${qi}" data-o="${oi}">${esc(o)}</button>`).join('')}</div></div>`).join('')}`);
}
async function playDialog(D) {
  const run = playDialog.run = (playDialog.run || 0) + 1;
  const lines = $$('#dlg button');
  for (let i = 0; i < D.lines.length; i++) {
    if (!$('#sheet').classList.contains('on')) return;
    lines.forEach(l => l.classList.remove('speaking')); lines[i]?.classList.add('speaking');
    await speak(D.lines[i][1], { voice: D.lines[i][0] === 'A' ? 'airy' : 'rounded' });
    if (playDialog.run !== run) return;
  }
  lines.forEach(l => l.classList.remove('speaking'));
  LS().dlg[D.id] = dkey(); save(lang()); checkAch();
}
function openSettings() {
  const s = S.settings;
  const sw = (k, on) => `<button class="switch ${on ? 'on' : ''}" data-act="toggle" data-k="${k}" role="switch" aria-checked="${on}" aria-label="${k}"></button>`;
  openSheet(`<h2>Einstellungen</h2>
    <div class="banner" id="syncState" style="margin:12px 0">${statusText()}</div>
    ${window.SCNative && window.SCNative.email() ? `<div class="setrow"><div><b>Konto</b><small>${esc(window.SCNative.email())}</small></div><button class="btn ghost" style="min-height:44px;font-size:15px" data-act="logoutAsk">Abmelden</button></div><div id="logoutBox" class="hide card" style="margin-top:10px"><p class="small">Abmelden? Dein Fortschritt bleibt in deinem Konto gespeichert und ist nach dem Anmelden wieder da.</p><div class="row" style="margin-top:10px"><button class="btn" style="min-height:44px;font-size:15px" data-act="logout">Abmelden</button><button class="btn ghost" style="min-height:44px;font-size:15px" data-act="logoutNo">Abbrechen</button></div></div>` : ''}
    <div class="setrow"><div><b>Sprache</b><small>Fortschritt bleibt pro Sprache gespeichert</small></div><select id="setLang"><option value="en">Englisch</option><option value="nl">Niederländisch</option></select></div>
    <div class="setrow"><div><b>Tagesziel</b><small>XP pro Tag</small></div><select id="setGoal">${[30, 60, 120, 200].map(x => `<option value="${x}">${x} XP</option>`).join('')}</select></div>
    <div class="setrow"><div><b>Neue Inhalte pro Tag</b><small>Mehr = schneller, aber mehr Wiederholungen</small></div><select id="setNew">${[3, 5, 8, 10, 12, 15, 20, 25].map(x => `<option value="${x}">${x}</option>`).join('')}</select></div>
    <div class="setrow"><div><b>Prüfungsdatum</b><small>Der Coach plant dein Tempo danach</small></div><input type="date" id="setExam" value="${esc(s.examDate)}"></div>
    <div class="setrow"><div><b>Automatisch vorlesen</b><small>Wörter beim Lernen anhören</small></div>${sw('autoAudio', s.autoAudio)}</div>
    ${hearOK() ? `<div class="setrow"><div><b>Aussprache im Tagestraining</b><small>Eine Nachsprech-Übung pro Training</small></div>${sw('pron', s.pron)}</div>` : ''}
    <div class="setrow"><div><b>Sprechtempo</b></div><select id="setRate"><option value="0.8">Langsam</option><option value="1">Normal</option><option value="1.15">Schnell</option></select></div>
    <div class="setrow"><div><b>Darstellung</b></div><select id="setTheme"><option value="system">Wie System</option><option value="light">Hell</option><option value="dark">Dunkel</option></select></div>
    <div class="setrow"><div><b>Einstufungstest</b><small>Niveau neu bestimmen</small></div><button class="btn ghost" style="min-height:44px;font-size:15px" data-act="placement">Starten</button></div>
    <h3 style="margin-top:22px">Sicherung</h3>
    <p class="small mute" style="margin:4px 0 10px">Zusätzlich zur Konto-Speicherung kannst du einen Sicherungscode kopieren und später wieder einfügen.</p>
    <div class="row wrap"><button class="btn ghost" style="min-height:44px;font-size:15px" data-act="backup">Code kopieren</button><button class="btn ghost" style="min-height:44px;font-size:15px" data-act="restoreOpen">Code einfügen</button></div>
    <div id="restoreBox" class="hide" style="margin-top:10px"><textarea id="restoreTxt" rows="3" style="width:100%;border-radius:12px;border:2px solid var(--line);background:var(--bg);padding:10px;font-size:16px" aria-label="Sicherungscode"></textarea><button class="btn" style="margin-top:8px;min-height:44px;font-size:15px" data-act="restore">Wiederherstellen</button></div>
    <h3 style="margin-top:22px">Zurücksetzen</h3>
    <button class="btn line" style="margin-top:8px;min-height:44px;font-size:15px;color:var(--bad)" data-act="resetAsk">Fortschritt in ${esc(LANGS[lang()].name)} löschen</button>
    <div id="resetBox" class="hide card" style="margin-top:10px"><p class="small">Wirklich alles in ${esc(LANGS[lang()].name)} löschen? Das kann nicht rückgängig gemacht werden.</p><div class="row" style="margin-top:10px"><button class="btn badb" style="min-height:44px;font-size:15px" data-act="reset">Ja, löschen</button><button class="btn ghost" style="min-height:44px;font-size:15px" data-act="resetNo">Abbrechen</button></div></div>
    <p class="tiny mute" style="margin-top:22px">Sprachcoach · Lernstoff A0–A2 · Wiederholungen nach Spaced-Repetition-Prinzip</p>`);
  $('#setLang').value = lang(); $('#setGoal').value = s.goal; $('#setNew').value = s.newPerDay; $('#setRate').value = String(s.rate); $('#setTheme').value = s.theme;
  $('#setLang').onchange = e => { switchLang(e.target.value); };
  $('#setGoal').onchange = e => { s.goal = +e.target.value; save('p'); renderAll(); };
  $('#setNew').onchange = e => { s.newPerDay = +e.target.value; save('p'); renderAll(); };
  $('#setExam').onchange = e => { s.examDate = e.target.value; save('p'); renderAll(); };
  $('#setRate').onchange = e => { s.rate = +e.target.value; save('p'); };
  $('#setTheme').onchange = e => { s.theme = e.target.value; save('p'); applySettings(); };
}
function openLang() {
  openSheet(`<h2>Sprache wählen</h2><p class="small mute" style="margin-top:4px">Dein Fortschritt bleibt pro Sprache gespeichert.</p><div class="pickl">${['en', 'nl'].map(L => { const items = Object.values(S.L[L].items).filter(r => r.n && !r.ph).length; return `<button data-act="pickLang" data-l="${L}" class="${lang() === L ? 'on' : ''}"><span class="flag">${FLAGS[L]}</span><span>${LANGS[L].name}<small>${S.L[L].onb ? items + ' Inhalte gelernt · Niveau ' + (S.L[L].place || 'A0') : 'Noch nicht begonnen'}</small></span></button>`; }).join('')}</div>`);
}
function switchLang(L) { S.settings.lang = L; save('p'); closeSheet(); applySettings(); if (!LS().onb) { onbStep = 1; } route(); }
function openExamSetup(kind) {
  const C = cat();
  const units = C.units;
  const preset = kind === 'sim' ? { n: 30, t: 15, scope: 'learned' } : kind === 'unit' ? { n: 12, t: 6, scope: 'units' } : { n: 20, t: 10, scope: 'units' };
  openSheet(`<h2>${kind === 'sim' ? 'Simulierte Abschlussprüfung' : kind === 'unit' ? 'Kapiteltest' : 'Gemischte Prüfung'}</h2>
    <p class="small mute" style="margin-top:4px">Während der Prüfung gibt es kein Feedback – die Auswertung mit Note (1–6) kommt am Schluss.</p>
    ${kind === 'sim' ? `<div class="filterbox" style="margin-top:14px"><label>Umfang</label><div class="seg" id="exScope"><button class="on" data-v="learned" data-act="exSeg">Bisher gelernter Stoff</button><button data-v="all" data-act="exSeg">Gesamter Stoff</button></div></div>`
      : `<div class="filterbox" style="margin-top:14px"><label>${kind === 'unit' ? 'Thema wählen' : 'Themen wählen (mehrere möglich)'}</label><div class="seg wrap" id="exUnits" style="flex-wrap:wrap">${units.map((u, i) => `<button data-v="${u.id}" data-act="exUnit" data-multi="${kind !== 'unit'}" class="${i === 0 ? 'on' : ''}">${esc(u.title)}</button>`).join('')}</div></div>`}
    <div class="filterbox" style="margin-top:10px"><label for="exN">Anzahl Fragen</label><select id="exN">${[10, 12, 20, 30, 40].map(x => `<option ${x === preset.n ? 'selected' : ''}>${x}</option>`).join('')}</select>
      <label for="exT">Zeitlimit</label><select id="exT">${[0, 5, 6, 10, 15, 20, 30].map(x => `<option value="${x}" ${x === preset.t ? 'selected' : ''}>${x ? x + ' Minuten' : 'ohne Zeitlimit'}</option>`).join('')}</select></div>
    <button class="btn block" style="margin-top:16px" data-act="examGo" data-k="${kind}">${ic('play')} Prüfung starten</button>`);
}
function openChat() {
  if (!AI) return;
  const L = LANGS[lang()].name;
  const scen = ['Sich vorstellen', 'Im Café bestellen', 'Nach dem Weg fragen', 'Über Hobbys reden', 'Einkaufen', 'Freies Gespräch'];
  openSheet(`<h2>Gesprächstraining</h2><p class="small mute" style="margin-top:4px">Schreib mit dem KI-Coach auf ${esc(L)}. Er antwortet einfach, korrigiert Fehler und übersetzt. KI kann Fehler machen.</p>
    <div class="seg" style="margin-top:12px" id="scen">${scen.map((s, i) => `<button class="${i === 0 ? 'on' : ''}" data-act="scen" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>
    <div class="chat" id="chat"></div>
    <form class="chatin" id="chatForm"><input id="chatIn" autocomplete="off" placeholder="Schreib auf ${esc(L)} …" aria-label="Nachricht"><button class="btn" style="min-height:50px;padding:0 16px" aria-label="Senden">${ic('chev')}</button></form>`);
  CHAT.msgs = []; CHAT.scen = scen[0]; chatStart();
  $('#chatForm').onsubmit = e => { e.preventDefault(); const v = $('#chatIn').value.trim(); if (!v) return; $('#chatIn').value = ''; chatSend(v); };
}
const CHAT = { msgs: [], scen: '', busy: false, run: 0 };
function chatSys() {
  const L = LANGS[lang()].name, lv = curLevel();
  return `Du bist ein geduldiger, freundlicher Gesprächspartner für eine deutschsprachige Person, die ${L} auf Niveau ${lv} (Anfänger) lernt. Rollenspiel-Szenario: „${CHAT.scen}“. Regeln für JEDE Antwort: Antworte zuerst in sehr einfachem ${L} (höchstens 2 kurze Sätze, einfache Wörter) und stelle am Ende eine einfache Frage, damit das Gespräch weitergeht. Wenn die letzte Nachricht der Person Fehler enthält, schreibe danach eine neue Zeile „Korrektur: …“ mit der richtigen Form und einer sehr kurzen Erklärung auf Deutsch. Schreibe zuletzt eine Zeile „Deutsch: …“ mit der Übersetzung deiner ${L}-Sätze. Kein Markdown.`;
}
function chatDraw() { const el = $('#chat'); if (!el) return; el.innerHTML = ''; for (const m of CHAT.msgs) { const d = document.createElement('div'); d.className = 'msg ' + (m.role === 'user' ? 'me' : 'ai'); d.textContent = m.content; el.appendChild(d); } el.scrollTop = el.scrollHeight; }
function chatStart() { CHAT.msgs = []; CHAT.run++; chatReply(); }
function chatSend(t) { if (CHAT.busy) return; CHAT.msgs.push({ role: 'user', content: t }); chatReply(); }
async function chatReply() {
  const run = CHAT.run; CHAT.busy = true; chatDraw();
  const el = $('#chat'); if (!el) return; const d = document.createElement('div'); d.className = 'msg ai'; el.appendChild(d); el.scrollTop = el.scrollHeight;
  const input = [{ role: 'user', content: chatSys() + '\n\nBeginne jetzt das Gespräch mit einer kurzen Begrüssung und einer ersten Frage.' }, ...CHAT.msgs.map(m => ({ role: m.role, content: m.content }))];
  const txt = await aiAsk(input, d);
  CHAT.busy = false;
  if (run !== CHAT.run) return;
  if (txt) { CHAT.msgs.push({ role: 'assistant', content: txt }); const first = txt.split('\n')[0]; if (S.settings.autoAudio && first) speak(first.replace(/^(Korrektur|Deutsch):.*/, '')); }
  else if (CHAT.msgs.length && CHAT.msgs[CHAT.msgs.length - 1].role === 'user') CHAT.msgs.pop();
  chatDraw();
}
function aiReport() {
  const box = $('#aiReport'); box.classList.remove('hide');
  const C = cat(); const L = LANGS[lang()].name;
  const units = C.units.map(u => { const a = unitAcc(u); const m = Math.round(u.cards.reduce((s, c) => s + STAGE_SCORE[stage(c)], 0) / u.cards.length * 100); return `${u.title}: Wissensstand ${m} %, Genauigkeit ${a.acc == null ? 'noch keine Daten' : Math.round(a.acc * 100) + ' %'}`; }).join('\n');
  const hard = C.cards.filter(c => seen(c) && (rec(c).bad || 0) > 0).sort((a, b) => (rec(b).bad || 0) - (rec(a).bad || 0)).slice(0, 8).map(c => `${c.k === 'g' ? c.q : c.de} → ${c.t} (${rec(c).bad}× falsch)`).join('\n');
  const skills = Object.entries(LS().qs).map(([k, [o, b]]) => `${SKILL_NAME[k] || k}: ${pct(o, o + b)} % (${o + b} Antworten)`).join('\n');
  const prompt = `Du bist ein motivierender Sprach-Lerncoach. Analysiere die Lerndaten einer deutschsprachigen Person, die ${L} (Anfänger, aktuelles Niveau ${curLevel()}) lernt. Nutze NUR diese Daten, erfinde nichts.\n\nSerie: ${streakNow()} Tage. Tagesziel ${S.settings.goal} XP. Prüfungsreife: ${Math.round(readiness() * 100)} %.${S.settings.examDate ? ' Prüfungsdatum: ' + S.settings.examDate + '.' : ''}\n\nThemen:\n${units}\n\nFertigkeiten:\n${skills || 'noch keine'}\n\nHäufige Fehler:\n${hard || 'noch keine'}\n\nSchreibe auf Deutsch, höchstens 130 Wörter, ohne Markdown: 1 Satz Lob (konkret), 1 Satz zur grössten Schwäche, dann genau 3 nummerierte, konkrete nächste Schritte (z. B. welches Thema, welcher Übungsmodus in der App: Adaptives Training, Karteikarten, Schreiben, Hören, Satzbau, Fehler wiederholen, Prüfungssimulation). Wenn es noch zu wenig Daten gibt, sag das und empfiehl das Tagestraining.`;
  aiAsk(prompt, box).then(t => { if (t) { const s = document.createElement('small'); s.textContent = 'KI-Analyse – kann Fehler enthalten.'; box.appendChild(s); } });
}

// ---------- Aktionen ----------
const ACT = {
  daily: () => startDaily(),
  coach: () => { const co = coach(); ({ daily: startDaily, blitz: startBlitz, mistakes: () => practice({ filter: 'mis', title: 'Fehler wiederholen', mode: 'adaptive' }), unit: () => practice({ scope: 'u:' + co.id, title: 'Gezielt üben', n: 12 }), mod: () => learnModule(cat().modById[co.id]), examSim: () => openExamSetup('sim'), setNew: () => { S.settings.newPerDay = Math.min(25, co.n); save('p'); toast('Neue Inhalte pro Tag: ' + S.settings.newPerDay); renderAll(); } })[co.a]?.(); },
  unit: el => practice({ scope: 'u:' + el.dataset.id, title: 'Gezielt üben', n: 12 }),
  openMod: el => openMod(el.dataset.id),
  openDlg: el => openDlg(el.dataset.id),
  openDlgList: () => { const ds = DIALOGS[lang()]; openSheet(`<h2>Dialoge</h2><div style="margin-top:12px">${ds.map(D => `<button class="lesson" data-act="openDlg" data-id="${D.id}"><span class="mini" style="--p:${LS().dlg[D.id] ? 100 : 0}">${ic('ear')}</span><span class="t"><b>${esc(D.title)}</b><span>${D.lvl}</span></span>${ic('chev')}</button>`).join('')}</div>`); },
  learnMod: el => learnModule(cat().modById[el.dataset.id]),
  flashMod: el => practice({ scope: 'm:' + el.dataset.id, mode: 'flash', title: 'Karteikarten', n: 20 }),
  say: el => speak(el.dataset.text, { slow: !!el.dataset.slow, tap: true }),
  flag: el => { const c = cat().byId[el.dataset.id]; const r = LS().items[c.id] ||= { n: 0 }; r.f = r.f ? 0 : 1; save(lang()); el.classList.toggle('on', !!r.f); el.innerHTML = ic('star') + (r.f ? ' Markiert' : ' Merken'); },
  flagList: el => { const c = cat().byId[el.dataset.id]; const r = LS().items[c.id] ||= { n: 0 }; r.f = r.f ? 0 : 1; save(lang()); el.classList.toggle('on', !!r.f); },
  explain: () => explainAI(),
  mnemo: () => { const c = P.cur.c; const box = $('#aiOut'); box.classList.remove('hide'); aiAsk(`Gib einer deutschsprachigen Person, die ${LANGS[lang()].name} lernt, eine kurze, einprägsame Eselsbrücke (1–2 Sätze, Deutsch, kein Markdown), um sich zu merken: „${c.de}“ heisst „${c.t}“. Nutze z. B. Klangähnlichkeit oder ein lustiges Bild. Erfinde keine falschen Wortherkünfte.`, box).then(t => { if (t) { const s = document.createElement('small'); s.textContent = 'KI-Merkhilfe – kann Fehler enthalten.'; box.appendChild(s); } }); },
  next: () => { P.i++; next(); },
  introNext: () => { P.i++; next(); },
  known: () => { const c = P.cur.c; gradeCard(c, 4, null); P.known.add(c.id); save(lang()); toast('Gut – ich frage es später zur Kontrolle nochmal ab.'); P.i++; next(); },
  check: () => checkType(),
  checkBuild: () => checkBuild(),
  hint: () => { const c = P.cur.c; P.hint = true; const inp = $('#ans'); const w = c.t; inp.placeholder = 'Beginnt mit „' + w.slice(0, lang() === 'nl' && /^(de|het) /.test(w) ? w.indexOf(' ') + 2 : 1) + '…“'; inp.focus(); },
  acc: el => { const inp = $('#ans'); inp.value += el.dataset.a; inp.focus(); },
  giveup: () => { if (P.done) return; const inp = $('#ans'); if (inp) { inp.value = P.cur.c.t; inp.classList.add('bad'); inp.readOnly = true; } submit(false, 1, '', { user: '' }); },
  skip: () => { P.i++; next(); },
  pronDone: () => {
    const q = P.cur; if (!q || q.type !== 'pron' || !q.tries || P.done) return;
    const ok = q.best >= 0.85; const k = LS().qs.aussprache ||= [0, 0]; k[ok ? 0 : 1]++;
    submit(ok, null, '', { pron: q.best });
  },
  pron: () => startPron({ ...practiceSel }),
  flip: () => { $('#flash').classList.add('flip'); if (S.settings.autoAudio) speak(P.cur.c.t); $('#plFoot').innerHTML = `<div class="rate"><button class="r1" data-act="rate" data-g="1">Nochmal<span>&lt; 10 Min</span></button><button data-act="rate" data-g="2">Schwer<span>bald</span></button><button data-act="rate" data-g="3">Gut<span>später</span></button><button class="r4" data-act="rate" data-g="4">Einfach<span>viel später</span></button></div>`; },
  rate: el => { if (P.done) return; const g = +el.dataset.g; submit(g > 1, g, '', {}); },
  anaBack: () => { const A = P.ana; if (!A || P.done || !A.st.picked.length) return; const i = A.st.picked.pop(); $(`#letters .tok[data-i="${i}"]`).classList.remove('used'); A.draw(); },
  closePlayer: () => closePlayer(),
  redoWrong: () => {
    if (P.cfg.kind === 'pron') { const items = P.pronRedo; closePlayer(); return startPron({ items, title: 'Aussprache: nochmal' }); }
    const cs = P.wrongCards; closePlayer(); startSession({ title: 'Fehler üben', queue: shuffle(cs).map(c => qFor(c)), kind: 'practice' }); },
  filter: el => { practiceSel.filter = el.dataset.f; $$('#filterSeg button').forEach(b => b.classList.toggle('on', b === el)); $('#selCount').textContent = filterCards(practiceSel.scope, practiceSel.filter).length + ' Inhalte ausgewählt'; },
  mode: el => { const m = el.dataset.m; const T = { adaptive: 'Adaptives Training', flash: 'Karteikarten', type: 'Schreiben', listen: 'Hören', build: 'Satzbau', speak: 'Sprechen', mix: 'Zufallsmix' }; if (m === 'listen' && !audioOK()) { toast('Audio ist hier nicht verfügbar.'); return; } practice({ ...practiceSel, mode: m, title: T[m], n: m === 'flash' ? 20 : 15 }); },
  quick: el => quickQuiz(+el.dataset.min),
  target: el => { const f = el.dataset.f; if (f === 'due') { const cs = cat().cards.filter(c => isDue(c)); if (!cs.length) { toast('Gerade ist nichts fällig.'); return; } startSession({ title: 'Fällige Wiederholungen', queue: prioritize(cs).slice(0, 20).map(c => qFor(c)), kind: 'practice' }); return; } practice({ scope: 'all', filter: f, title: { mis: 'Fehler wiederholen', hard: 'Schwierige Inhalte', flag: 'Markierte Inhalte' }[f] }); },
  game: el => ({ match: startMatch, blitz: startBlitz, anagram: startAnagram })[el.dataset.g](),
  chat: () => openChat(),
  scen: el => { $$('#scen button').forEach(b => b.classList.toggle('on', b === el)); CHAT.scen = el.dataset.s; chatStart(); },
  aiReport: () => aiReport(),
  settings: () => openSettings(),
  placement: () => { closeSheet(); openSheet(`<h2>Einstufungstest</h2><p class="small mute" style="margin-top:6px">15 Fragen, ca. 3 Minuten. Er passt sich deinen Antworten an. Bereits Gelerntes bleibt erhalten.</p><div class="pickl"><button data-act="onbPlace" data-s="0"><span>Ab Einsteiger-Niveau</span></button><button data-act="onbPlace" data-s="1"><span>Ab Anfänger-Niveau</span></button></div>`); },
  examSetup: el => openExamSetup(el.dataset.k),
  exSeg: el => { $$('#exScope button').forEach(b => b.classList.toggle('on', b === el)); },
  exUnit: el => { if (el.dataset.multi !== 'true') $$('#exUnits button').forEach(b => b.classList.remove('on')); el.classList.toggle('on', el.dataset.multi === 'true' ? !el.classList.contains('on') : true); },
  examGo: el => {
    const k = el.dataset.k; const n = +$('#exN').value, t = +$('#exT').value;
    const scope = k === 'sim' ? $('#exScope .on').dataset.v : 'units';
    const units = k === 'sim' ? [] : $$('#exUnits .on').map(b => b.dataset.v);
    if (k !== 'sim' && !units.length) { toast('Bitte mindestens ein Thema wählen.'); return; }
    const queue = buildExam({ scope, units, n });
    const title = k === 'sim' ? 'Abschlussprüfung' : k === 'unit' ? 'Kapiteltest: ' + cat().units.find(u => u.id === units[0]).title : 'Gemischte Prüfung';
    startSession({ title, queue, kind: 'exam', exam: true, time: t ? t * 60 : 0, noReinsert: true, noXP: false });
  },
  backup: async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); try { await navigator.clipboard.writeText(code); toast('Sicherungscode kopiert.'); } catch (e) { $('#restoreBox').classList.remove('hide'); $('#restoreTxt').value = code; $('#restoreTxt').select(); toast('Kopieren nicht erlaubt – Code markiert.'); } },
  restoreOpen: () => $('#restoreBox').classList.toggle('hide'),
  restore: () => { try { const d = JSON.parse(decodeURIComponent(escape(atob($('#restoreTxt').value.trim())))); if (!d.L || !d.g) throw 0; S = merge(fresh(), d); save('p', 'en', 'nl'); closeSheet(); applySettings(); route(); toast('Fortschritt wiederhergestellt.'); } catch (e) { toast('Ungültiger Code.'); } },
  resetAsk: () => $('#resetBox').classList.remove('hide'),
  resetNo: () => $('#resetBox').classList.add('hide'),
  reset: () => { const keepOnb = false; S.L[lang()] = freshL(); S.L[lang()].onb = keepOnb; save(lang()); closeSheet(); onbStep = 1; route(); toast('Fortschritt gelöscht.'); },
  toggle: el => { const k = el.dataset.k; S.settings[k] = !S.settings[k]; el.classList.toggle('on', S.settings[k]); el.setAttribute('aria-checked', S.settings[k]); save('p'); },
  pickLang: el => switchLang(el.dataset.l),
  login: () => { closeSheet(); window.SCNative?.showLogin(); },
  logoutAsk: () => $('#logoutBox').classList.remove('hide'),
  logoutNo: () => $('#logoutBox').classList.add('hide'),
  logout: async () => { await flush(); try { localStorage.removeItem(LKEY); } catch (e) { } await window.SCNative.logout(); location.reload(); },
  onbLang: el => { onbLang = el.dataset.l; renderOnb(); },
  onbGoal: el => { S.settings.goal = +el.dataset.x; renderOnb(); },
  onbNext: () => { if (!onbLang) return; S.settings.lang = onbLang; save('p'); applySettings(); onbStep = 1; if (S.L[onbLang].onb) route(); else renderOnb(); },
  onbPlace: el => { const s = +el.dataset.s; closeSheet(); if (s < 0) { LS().onb = true; LS().place = 'A0'; save(lang(), 'p'); checkAch(); location.hash = '#lernen'; route(); toast('Los geht’s! Starte mit dem Tagestraining.'); return; } startPlacement(s); },
  dlgPlay: el => playDialog(DIALOGS[lang()].find(d => d.id === el.dataset.id)),
  dlgTr: () => $('#dlg').classList.toggle('tr'),
  dlgLine: el => { playDialog.run = (playDialog.run || 0) + 1; el.classList.toggle('show'); const D = DIALOGS[lang()].find(d => d.id === el.dataset.id); speak(D.lines[+el.dataset.i][1], { tap: true, voice: D.lines[+el.dataset.i][0] === 'A' ? 'airy' : 'rounded' }); },
  dlgAns: el => { const D = DIALOGS[lang()].find(d => d.id === el.dataset.id); const qi = +el.dataset.q, oi = +el.dataset.o; const box = el.parentElement; if (box.classList.contains('locked')) return; box.classList.add('locked'); const ok = oi === D.q[qi][2]; el.classList.add(ok ? 'ok' : 'bad'); if (!ok) box.children[D.q[qi][2]].classList.add('ok'); const d = day(); d[ok ? 'ok' : 'bad']++; if (ok) addXP(10); const q = LS().qs.lesen ||= [0, 0]; q[ok ? 0 : 1]++; LS().dlg[D.id] = dkey(); save('p', lang()); checkAch(); },
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const f = ACT[el.dataset.act]; if (f) { e.preventDefault(); f(el); }
});
$('#scrim').onclick = closeSheet;
$('#langBtn').onclick = openLang;
$('#setBtn').onclick = openSettings;
$('#plClose').onclick = () => { if (P.cfg?.kind === 'exam' && !P.ended) toast('Prüfung abgebrochen.'); else if (!P.ended && P.res.length) toast('Fortschritt gespeichert.'); closePlayer(); };
document.addEventListener('keydown', e => {
  if (!$('#player').classList.contains('on')) { if (e.key === 'Escape') closeSheet(); return; }
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (/^[1-4]$/.test(e.key)) { const b = $$('#opts .opt')[+e.key - 1]; if (b) { b.click(); return; } const r = $$('.rate button')[+e.key - 1]; if (r) r.click(); }
  if (e.key === 'Enter') { const b = $('#nextBtn') || $('#checkBtn'); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  if (e.key === 'Escape') $('#plClose').click();
});

// ---------- Routing & Start ----------
const TABS = [['lernen', 'Lernen', 'book'], ['ueben', 'Üben', 'target'], ['fortschritt', 'Fortschritt', 'chart'], ['pruefung', 'Prüfung', 'cap']];
$$('#tabs a').forEach((a, i) => a.innerHTML = ic(TABS[i][2]) + TABS[i][1]);
$('#plClose').innerHTML = ic('x');
function applySettings() {
  const t = S.settings.theme; if (t === 'system') delete document.documentElement.dataset.mode; else document.documentElement.dataset.mode = t;
  renderHeader();
}
function route() {
  const needOnb = !S.settings.lang || !LS().onb;
  $('#tabs').classList.toggle('hide', needOnb); $('#top').classList.toggle('hide', needOnb);
  $$('section.view').forEach(s => s.classList.remove('on'));
  if (needOnb) { if (!S.settings.lang) onbStep = 0; else onbStep = 1; $('#v-onb').classList.add('on'); renderOnb(); return; }
  let t = location.hash.slice(1); if (!TABS.some(x => x[0] === t)) t = 'lernen';
  $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === t));
  $('#v-' + t).classList.add('on');
  renderHeader();
  ({ lernen: renderLernen, ueben: renderUeben, fortschritt: renderFortschritt, pruefung: renderPruefung })[t]();
}
function renderAll() { if (!$('#player').classList.contains('on')) route(); else renderHeader(); }
// Android-Zurück-Taste: zuerst Fenster schliessen, dann zur Startseite
window.SCBack = () => {
  if ($('#player').classList.contains('on')) { $('#plClose').click(); return true; }
  if ($('#sheet').classList.contains('on')) { closeSheet(); return true; }
  if (location.hash && location.hash !== '#lernen' && !$('#v-onb').classList.contains('on')) { location.hash = '#lernen'; return true; }
  return false;
};
let toastT;
function toast(html) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });
window.claude?.hot?.snapshot?.(() => ({ tab: location.hash }));
applySettings();
route();
initCaps();
if (window.__SC_TEST) window.__T = { cur: () => P.cur, pq: () => P.q.map(q => q.type), evalPron, pronQ, pronTips, pronWords, cat, checkTyped, clozeOf, buildOf, distract, anagramOf, core, norm, qFor, setLang: l => { S.settings.lang = l; }, cats };
})();
