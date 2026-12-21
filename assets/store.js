// 学习进度，存在这台设备的浏览器里（localStorage）。换设备要在"设置"里导出再导入。
//
// q[题的 key]  = { n 做过几次, need 还要连续"有把握地答对"几次才离开错题本, last 上次结果, t 时间, hist 最近几次 }
// w[词的 key]  = { box 熟练度 0–5, due 哪天该再复习（日序号）, n, miss }；默写单独记在 key + '#s'
// days[日序号] = { q 当天做了几题, w 当天练了几个词 }
// places[课程/章] = 讲解看到哪一张卡的 id

const KEY = 'study-site/v1';
const fresh = () => ({ v: 1, settings: { scale: 'm', mode: 'learn' }, q: {}, w: {}, days: {}, places: {} });
let state = read();

function read() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && s.v === 1) return { ...fresh(), ...s, settings: { ...fresh().settings, ...(s.settings || {}) } };
  } catch { /* 存档读不出来就从头开始 */ }
  return fresh();
}

function write() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* 存不进去（比如无痕模式）也照常能用，只是关掉就没了 */ }
}

// 本地日期的日序号，用来算"今天""哪天到期"
export const today = () => {
  const d = new Date();
  return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
};

function bump(kind) {
  const d = today();
  const day = state.days[d] || (state.days[d] = { q: 0, w: 0 });
  day[kind]++;
}

export const settings = () => state.settings;
export function setSetting(k, v) { state.settings[k] = v; write(); }

// ---- 题 ----
// 答错、或者答对但说是猜的：need 设成 2，进错题本。之后每"有把握地答对"一次减 1，减到 0 才离开。
export function answer(key, { ok, guess, pick, why }) {
  const r = state.q[key] || (state.q[key] = { n: 0, need: 0, hist: [] });
  const res = !ok ? 'wrong' : guess ? 'guess' : 'ok';
  r.n++;
  r.need = res === 'ok' ? Math.max(0, r.need - 1) : 2;
  r.last = res;
  r.t = Date.now();
  r.hist.push({ t: r.t, r: res, pick, ...(why ? { why } : {}) });
  if (r.hist.length > 8) r.hist.shift();
  bump('q');
  write();
  return r;
}
export const qrec = key => state.q[key];
export const need = key => state.q[key]?.need || 0;

// ---- 词 ----
// 答对升一级，隔更久再出现；答错回到 0，当天还会再出现。
const GAP = [0, 1, 3, 7, 14, 30];
export const BOXES = GAP.length - 1;
export function word(key, ok) {
  const r = state.w[key] || (state.w[key] = { box: 0, due: 0, n: 0, miss: 0 });
  r.n++;
  if (ok) r.box = Math.min(BOXES, r.box + 1);
  else { r.box = 0; r.miss++; }
  r.due = today() + GAP[r.box];
  bump('w');
  write();
  return r;
}
export function weaken(key) {
  const r = state.w[key] || (state.w[key] = { box: 0, due: 0, n: 0, miss: 0 });
  r.box = 0;
  r.due = today();
  write();
}
export const wrec = key => state.w[key];
export const wordDue = key => { const r = state.w[key]; return !!r && r.due <= today(); };
export const wordNew = key => !state.w[key];

// ---- 讲解看到哪一张 ----
export const place = key => state.places[key];
export function setPlace(key, id) {
  if (state.places[key] === id) return;
  state.places[key] = id;
  write();
}

// ---- 今天、连续几天 ----
export function dayStats() {
  const d = today();
  const t = state.days[d] || { q: 0, w: 0 };
  let streak = 0;
  for (let i = d; state.days[i] && state.days[i].q + state.days[i].w > 0; i--) streak++;
  if (!streak) for (let i = d - 1; state.days[i] && state.days[i].q + state.days[i].w > 0; i--) streak++;
  return { q: t.q, w: t.w, streak };
}

// ---- 备份 ----
export const dump = () => JSON.stringify(state, null, 1);
export function restore(text) {
  const s = JSON.parse(text);
  if (!s || s.v !== 1 || typeof s.q !== 'object' || typeof s.w !== 'object') throw new Error('这不是复习站的进度文件');
  state = { ...fresh(), ...s, settings: { ...fresh().settings, ...(s.settings || {}) } };
  write();
}
export function reset() { const keep = state.settings; state = fresh(); state.settings = keep; write(); }
