// “今天这一轮”考什么：挑旧题、挑新的点、排出一步一步的顺序。只管挑，不管画（画在 views/round.js）。
//
// 一轮约 20 分钟：
//   旧的   到期的点，最多 OLD 个，每个点考一题
//   新的   NEW 个点，每个点走四步：guess 先猜一题 → card 看那一张卡 → recall 收起来自己打 → test 再考一题
//   混着考 今天的新点 + 以前学过、内容相近的点，3–5 题
//   again  这一轮答错的，最后再出一次（做的时候才加进来）
// 隔几天再考的规则在 store.js（grade）。

import { shuffle } from './dom.js';
import { chapterLabel } from './content.js';
import * as store from './store.js';

export const LEVEL = { must: '必会', should: '应会', extra: '有空再看' };
export const OLD = 6;
const NEW = 3, MIX = 5, MIX_OLD = 2;

const started = p => !!store.point(p.key);
const isDue = p => store.point(p.key)?.due <= store.today();
export const kept = p => !!store.point(p.key)?.keep; // 隔了一天以上，最近一次还是有把握地答对

// 首页和这一轮从哪些点里挑。目录里给这门课写了 only（比如 ["ch07", "ch08"]），就只从这几章挑；没写就是全部。
// 别的章学过的点照样记着哪天到期，只是先不出；去掉 only 就回来了。
const inRound = c => (c.only ? c.points.filter(p => c.only.includes(p.group)) : c.points);

export const due = c => inRound(c).filter(isDue);
export const dueTomorrow = c => inRound(c).filter(p => store.point(p.key)?.due === store.today() + 1);
export const mustOf = c => c.points.filter(p => p.level === 'must');

// 下面几个新的点。先把必会过完，再应会，再有空再看。
// 同一级里，先学“过得最少的那一周”：这样几周齐头并进，就算没学完，也不会整块整块地空着。
export function fresh(c, n = NEW) {
  const out = [];
  for (const level of Object.keys(LEVEL)) {
    const pool = inRound(c).filter(p => p.level === level);
    const left = new Map(); // group → 还没学的点，按课件顺序
    for (const p of pool) if (!started(p)) left.set(p.group, [...(left.get(p.group) || []), p]);
    const share = g => { const all = pool.filter(p => p.group === g); return all.filter(started).length / all.length; };
    for (const [, list] of [...left].sort((a, b) => share(a[0]) - share(b[0]))) {
      out.push(...list.slice(0, n - out.length));
      if (out.length === n) return out;
    }
  }
  return out;
}

// 复习一个点时出哪种问法：上次答错、猜的那题先出；不然出最久没出过的
function pickForm(p, avoid = new Set()) {
  const seen = store.point(p.key)?.seen || {};
  const pool = p.forms.filter(f => !avoid.has(f.id));
  return [...(pool.length ? pool : p.forms)].sort((a, b) => (store.need(b.q) > 0) - (store.need(a.q) > 0) || (seen[a.id] || 0) - (seen[b.id] || 0))[0];
}
const step = (k, p, f) => ({ k, p: p.key, ...(f ? { q: f.q, fi: f.fi } : {}) });

// 排一轮。only = 'old'：累的时候只做旧题
export function build(c, only) {
  const rank = p => [p.level === 'must' ? 0 : 1, store.point(p.key).box ? 1 : 0, store.point(p.key).due];
  const old = due(c).sort((a, b) => { const x = rank(a), y = rank(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; }).slice(0, OLD);
  const steps = shuffle(old).map(p => step('old', p, pickForm(p)));
  if (only === 'old') return { c: c.id, day: store.today(), only, i: 0, steps, out: [] };

  const news = fresh(c);
  const mix = [];
  for (const p of news) {
    const guess = p.forms[0];
    const test = p.forms.find(f => f.q !== guess.q) || p.forms[1]; // 能换一题就换一题，不能就换个问法
    steps.push(step('guess', p, guess), step('card', p), step('recall', p));
    // 只有一道题、又没有别的问法：刚看过答案，马上再考没意思，留到明天
    if (!test) continue;
    steps.push(step('test', p, test));
    const third = p.forms.find(f => f.q !== guess.q && f.q !== test.q) || p.forms.find(f => f !== guess && f !== test) || guess;
    mix.push(step('mix', p, third));
  }
  if (news.length) {
    const near = p => (news.some(n => n.ch === p.ch) ? 0 : news.some(n => n.group === p.group) ? 1 : 2);
    const last = p => Math.max(0, ...Object.values(store.point(p.key).seen));
    const alike = inRound(c).filter(p => started(p) && !old.includes(p)).sort((a, b) => near(a) - near(b) || last(a) - last(b));
    mix.push(...alike.slice(0, Math.min(MIX_OLD, MIX - mix.length)).map(p => step('mix', p, pickForm(p))));
  }
  steps.push(...shuffle(mix));
  return { c: c.id, day: store.today(), only: null, i: 0, steps, out: [] };
}

// 答错以后，最后再出一次：同一题有别的问法就换一种
export function again(c, s) {
  const p = c.points.find(x => x.key === s.p);
  const other = p.forms.find(f => f.q === s.q && f.fi !== s.fi);
  return { ...s, k: 'again', fi: other ? other.fi : s.fi };
}

// 今天没做完的那一轮。隔天就不接了：没学完的点还算新的，学完的点今天正好到期，重新排一轮不会丢东西。
export function current(c) {
  const r = store.round();
  if (!r || r.c !== c.id || r.day !== store.today() || r.i >= r.steps.length) return null;
  const ok = r.steps.every(s => c.points.some(p => p.key === s.p && (!s.q || p.forms.some(f => f.q === s.q && f.fi === s.fi))));
  return ok ? r : null; // 内容改过、对不上了就不要了
}

// 今天这张清单：首页照着它列，左边栏照着它数。
// old 要考的旧点、news 要学的新点：[{ p, done }]；rest 混着考和重来的还剩几题；did 今天已经弄完的点
export function list(c) {
  const at = key => c.points.find(p => p.key === key);
  const did = c.points.filter(p => store.point(p.key)?.d === store.today());
  const r = current(c);
  if (!r) return { doing: false, old: due(c).slice(0, OLD).map(p => ({ p, done: false })), news: fresh(c).map(p => ({ p, done: false })), rest: 0, did };
  const left = r.steps.slice(r.i);
  const pick = (first, kinds) => r.steps.filter(s => s.k === first).map(s => ({ p: at(s.p), done: !left.some(x => x.p === s.p && kinds.includes(x.k)) }));
  return { doing: true, old: pick('old', ['old']), news: pick('guess', ['guess', 'card', 'recall', 'test']), rest: left.filter(s => s.k === 'mix' || s.k === 'again').length, did };
}
// 左边栏“今天”后面的数。做完过一轮就只数还没考的旧点：新的学不学随意，不催
export const todo = l => [...l.old, ...(l.doing || !store.dayStats().rounds ? l.news : [])].filter(x => !x.done).length;

// 第 9 周 ② → 第 9 周
export const weekOf = (c, p) => chapterLabel(c.chapters.find(ch => ch.id === p.ch)).replace(/\s*[①-⑳]$/, '');

export function byGroup(c, points) {
  const out = new Map();
  for (const p of points) {
    const name = weekOf(c, p);
    out.set(name, [...(out.get(name) || []), p]);
  }
  return [...out];
}

// 合上想的那一步要问什么。必会的卡写了 recall；别的卡就拿标题问，参考用开头那句话，关键词从术语里取前两个
export function recallOf(note) {
  if (note.recall) return note.recall;
  const items = (note.blocks || []).flatMap(b => (b.type === 'terms' ? b.items : b.type === 'groups' ? b.groups.flatMap(g => g.items) : []));
  return {
    ask: `${note.title}。用自己的话说一遍。`,
    zh: note.gist,
    keys: items.filter(x => x.name && x.term.split(' ').length <= 4).slice(0, 2).map(x => ({ zh: x.name, en: x.term })),
  };
}
