// 学习进度，存在这台设备的浏览器里（localStorage）。换设备要在"设置"里导出再导入。
//
// q[题的 key]  = { n 做过几次, need 还要连续"有把握地答对"几次才离开错题本, last 上次结果, t 时间, hist 最近几次 }
// w[词的 key]  = { box 熟练度 0–5, due 哪天该再复习（日序号）, n, miss }；默写单独记在 key + '#s'
// days[日序号] = { q 当天做了几题, w 当天练了几个词, r 当天做完几轮“今天这一轮” }
// places[课程/章] = 讲解看到哪一张卡的 id
//
// “今天这一轮”用的（12 月加的字段，老存档里没有也照常读得进来）：
// p[课程/章/卡 id] = { box 0–4, due 哪天再考, d 上次考是哪天, keep 隔了一天以上还答得对没有, seen {问法: 上次出的时间} }
//   一张卡是一个“点”。隔几天再出是按点算的，不是按题算：同一个点每次换一道题、换一种问法考，免得背答案。
// e[大题的 key] = { n 写过几次, box, due, d 同上, was 这一次之前的 box 和 due, last { at 开始的时间, text 写的, hit 写到了哪几点, ok }, draft 写到一半的 }
// round = 没做完的那一轮（见 plan.js），今天之内可以接着做
// adopted[课程] = 1：这门课的老做题记录已经换算成点了（见 adopt）

const KEY = 'study-site/v1';
const fresh = () => ({ v: 1, settings: { scale: 'm', mode: 'learn', theme: 'dark', voice: 'us' }, q: {}, w: {}, days: {}, places: {}, p: {}, e: {}, round: null, adopted: {} });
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

// 本地日期的日序号，用来算"今天""哪天到期"。凌晨 4 点才换天：熬夜到一两点做的还算前一天，不会刚学完就说"到期了"。
const dayOf = t => Math.floor((t - new Date(t).getTimezoneOffset() * 60000 - 4 * 3600000) / 86400000);
export const today = () => dayOf(Date.now());

function bump(kind) {
  const d = today();
  const day = state.days[d] || (state.days[d] = { q: 0, w: 0 });
  day[kind] = (day[kind] || 0) + 1;
}

export const settings = () => state.settings;
export function setSetting(k, v) { state.settings[k] = v; write(); }

// ---- 题 ----
// 答错、或者答对但说是猜的：need 设成 2，进错题本。之后每"有把握地答对"一次减 1，减到 0 才离开。
// point、form：这道题属于哪个点、出的是哪种问法（没标过点的课不传）。传了就顺便排这个点哪天再考。
export function answer(key, { ok, guess, pick, why, point, form }) {
  const r = state.q[key] || (state.q[key] = { n: 0, need: 0, hist: [] });
  const res = !ok ? 'wrong' : guess ? 'guess' : 'ok';
  r.n++;
  r.need = res === 'ok' ? Math.max(0, r.need - 1) : 2;
  r.last = res;
  r.t = Date.now();
  r.hist.push({ t: r.t, r: res, pick, ...(why ? { why } : {}) });
  if (r.hist.length > 8) r.hist.shift();
  if (point) {
    const p = state.p[point] || (state.p[point] = blank());
    grade(p, res, today());
    p.seen[form] = r.t;
  }
  bump('q');
  write();
  return r;
}
export const qrec = key => state.q[key];
export const need = key => state.q[key]?.need || 0;

// ---- 点：隔几天再考 ----
// 有把握地答对：隔 1、3、7、14 天再考。答错或猜的：退回 0，明天就考。
// 没到期就又答对（比如同一轮里再考一次）不往上升，因为刚看过，不算记住。
const SPACE = [1, 1, 3, 7, 14];
const blank = () => ({ box: 0, due: 0, d: null, keep: false, seen: {} });
function grade(p, res, day) {
  if (res === 'ok') {
    if (p.due <= day) { p.box = Math.min(SPACE.length - 1, p.box + 1); p.due = day + SPACE[p.box]; }
    if (p.d != null && p.d < day) p.keep = true;
  } else { p.box = 0; p.due = day + 1; p.keep = false; }
  p.d = day;
}
export const point = key => state.p[key];
// 新的点学完了（看过卡、合上想过一遍）：明天来考。forms：刚才先猜的那题，下次先出别的
export function learned(key, forms) {
  const p = state.p[key] || (state.p[key] = { ...blank(), box: 1, due: today() + 1 });
  p.d = today();
  forms.forEach(f => { p.seen[f] = Date.now(); });
  write();
}
// 老存档换算：把一门课以前的做题记录，按时间顺序照上面的规则重算一遍，得出每个点现在该哪天考。
// 所以以前答错的、猜的，第二天就算到期；答对的，隔一天算到期。只做一次，不动原来的题目记录。
// points: [{ key, forms: [{ id 问法, q 题的 key, fi 第几种问法, of 这题一共几种 }] }]
export function adopt(cid, points) {
  if (state.adopted[cid]) return;
  for (const pt of points) {
    if (state.p[pt.key]) continue;
    const past = pt.forms.flatMap(f => {
      const r = state.q[f.q];
      // 以前每次做同一题，问法是按做过几次轮着出的，所以能推出那次是哪种问法
      return r ? r.hist.filter((x, j) => (r.n - r.hist.length + j) % f.of === f.fi).map(x => ({ ...x, form: f.id })) : [];
    }).sort((a, b) => a.t - b.t);
    if (!past.length) continue;
    const p = state.p[pt.key] = blank();
    for (const x of past) { grade(p, x.r, dayOf(x.t)); p.seen[x.form] = x.t; }
  }
  state.adopted[cid] = 1;
  write();
}

// ---- 大题 ----
// 不看提示、每一点都写到：隔 3、7、14 天再写。漏了、看了英文词、看完再补的：明天再写。
// 同一次（at 一样）可以存好几回：自己把“漏了”改成“写到了”，就从这一次之前的样子重算。
export const essay = key => state.e[key];
export function essayDraft(key, text) {
  const r = state.e[key] || (state.e[key] = { n: 0, box: 0, due: 0, d: null });
  if (text) r.draft = text; else delete r.draft;
  write();
}
export function essayDone(key, { at, text, hit, ok }) {
  const r = state.e[key] || (state.e[key] = { n: 0, box: 0, due: 0, d: null }), day = today();
  if (r.last?.at !== at) { r.was = { box: r.box, due: r.due }; r.n++; bump('q'); }
  Object.assign(r, r.was);
  if (!ok) { r.box = 0; r.due = day + 1; }
  else if (r.due <= day) { r.box = Math.min(SPACE.length - 1, Math.max(2, r.box + 1)); r.due = day + SPACE[r.box]; }
  r.d = day;
  r.last = { at, text, hit, ok };
  delete r.draft;
  write();
  return r;
}

// ---- 没做完的一轮 ----
export const round = () => state.round;
export function setRound(r) { state.round = r; write(); }
export function endRound() { state.round = null; bump('r'); write(); }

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
  return { q: t.q, w: t.w, rounds: t.r || 0, streak };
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
