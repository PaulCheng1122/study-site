// 点词看中文：把正文里出现的词表词（课程术语 term、普通英语难词 word）标出来，点一下弹出中文和读音。

import { h, icon, put } from './dom.js';
import { say } from './voice.js';
import * as store from './store.js';

const registry = new Map(); // 词的 key → 词条
const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// 把一门课的词表编成一个正则。长的词优先（organizational behavior 先于 organization），允许复数 s / es。
export function buildGloss(vocab) {
  const map = new Map();
  for (const v of vocab) {
    registry.set(v.key, v);
    for (const f of [v.en, ...(v.forms || [])]) if (!map.has(norm(f))) map.set(norm(f), v);
  }
  if (!map.size) return null;
  const alts = [...map.keys()].sort((a, b) => b.length - a.length)
    .map(k => esc(k).replace(/ /g, '\\s+').replace(/'/g, "['’]"));
  return { map, re: new RegExp(`\\b(?:${alts.join('|')})(?:es|s)?\\b`, 'gi') };
}

function lookup(g, text) {
  const n = norm(text);
  return g.map.get(n) || g.map.get(n.replace(/s$/, '')) || g.map.get(n.replace(/es$/, ''));
}

// 把一段文字变成 DOM：**粗体**，再把词表里的词包成可点的 span。
// gloss：课程的词表索引（不传就不标词）；kinds：只标哪几类词，比如考试模式作答前只标 ['word']；
// once：传同一个 Set 进来，同一个词只在第一次出现时标（讲解页用，免得满屏虚线）。
export function rich(text, { gloss = null, kinds = null, once = null } = {}) {
  const frag = document.createDocumentFragment();
  if (text == null) return frag;
  for (const part of String(text).split(/(\*\*[^*]+\*\*)/)) {
    if (!part) continue;
    const bold = part.length > 4 && part.startsWith('**') && part.endsWith('**');
    const into = bold ? frag.appendChild(document.createElement('strong')) : frag;
    mark(into, bold ? part.slice(2, -2) : part, gloss, kinds, once);
  }
  return frag;
}

function mark(node, text, g, kinds, once) {
  if (!g) { node.append(text); return; }
  let last = 0;
  g.re.lastIndex = 0;
  for (let m; (m = g.re.exec(text));) {
    const v = lookup(g, m[0]);
    if (!v || (kinds && !kinds.includes(v.kind))) continue;
    if (once) { if (once.has(v.key)) continue; once.add(v.key); }
    if (m.index > last) node.append(text.slice(last, m.index));
    node.append(h('span', { class: `g g-${v.kind}`, 'data-g': v.key, tabindex: '0', role: 'button' }, m[0]));
    last = m.index + m[0].length;
  }
  if (last < text.length) node.append(text.slice(last));
}

// ---- 读音 ----
export function sayButton(text) {
  return h('button', { type: 'button', class: 'say', 'aria-label': `读一遍 ${text}`, title: '读一遍', onclick: e => { e.stopPropagation(); say(text); } }, icon('sound', 18));
}

// ---- 弹出的词义卡 ----
const pop = document.getElementById('pop');
let anchor = null;

export function closePop() {
  if (anchor) anchor.classList.remove('on');
  anchor = null;
  pop.hidden = true;
  if (pop.parentNode !== document.body) document.body.append(pop); // 排在题目里的，收回来
  pop.classList.remove('inline');
}

// 词义框放哪。题目里的词：右边有空就放右边；没空（手机）就排在这一句、这一项的下面，把后面的推开。都是为了不盖住题目
function place(el) {
  const q = el.closest('.q');
  if (!pop.isConnected) document.body.append(pop); // 上次排在题目里，那一页已经换掉了
  const r = el.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
  let left = Math.max(12, Math.min(r.left + r.width / 2 - pw / 2, innerWidth - pw - 12));
  let top = r.bottom + 8;
  if (top + ph > innerHeight - 8 && r.top - ph - 8 > 8) top = r.top - ph - 8;
  if (q) {
    let edge = 0;
    for (const x of q.querySelectorAll('.stem, .stem-zh, .opt .en, .opt .zh, .why')) { const t = document.createRange(); t.selectNodeContents(x); edge = Math.max(edge, t.getBoundingClientRect().right); }
    if (edge + 18 + pw < innerWidth - 12) { left = edge + 18; top = Math.max(8, Math.min(r.top - 14, innerHeight - ph - 8)); }
    else {
      const stem = el.closest('.stem'), zh = stem?.nextElementSibling;
      const at = stem ? (zh?.matches('.stem-zh') ? zh : stem) : el.closest('.opt') || el.closest('.explain > *') || el.parentElement;
      pop.classList.add('inline');
      at.after(pop);
      pop.scrollIntoView({ block: 'nearest' });
      return;
    }
  }
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

function openPop(el) {
  const v = registry.get(el.dataset.g);
  if (!v) return;
  closePop();
  anchor = el;
  el.classList.add('on');
  const weak = h('button', { type: 'button', class: 'link', onclick: () => { store.weaken(v.key); weak.replaceWith(h('span', { class: 'muted' }, '好，背词时会先出它')); } }, '不熟，多练几次');
  put(pop, 
    h('div', { class: 'pop-head' }, h('span', { class: 'pop-en en' }, v.en, v.abbr ? `（${v.abbr}）` : ''), sayButton(v.en)),
    h('div', { class: 'pop-zh' }, v.zh),
    v.note ? h('div', { class: 'pop-note' }, v.note) : null,
    h('div', { class: 'pop-foot' }, h('span', { class: 'tag' }, v.kind === 'word' ? '英语词' : '课程术语'), weak),
  );
  pop.hidden = false;
  place(el);
  document.dispatchEvent(new CustomEvent('gloss', { detail: v }));
}

document.addEventListener('click', e => {
  const g = e.target.closest ? e.target.closest('.g') : null;
  if (g) { anchor === g ? closePop() : openPop(g); return; }
  if (!pop.hidden && !pop.contains(e.target)) closePop();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePop();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('g')) { e.preventDefault(); e.stopPropagation(); openPop(e.target); }
}, true);
const floating = () => !pop.hidden && !pop.classList.contains('inline'); // 排在题目里的跟着一起滚，不用关
addEventListener('scroll', () => { if (floating()) closePop(); }, { passive: true });
let wide = innerWidth;
addEventListener('resize', () => { if (floating() || innerWidth !== wide) closePop(); wide = innerWidth; }); // 手机一滚动，地址栏收起来也算改大小
addEventListener('hashchange', closePop);
