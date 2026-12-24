// 看图：一步一句，图占大头，下面一句中文、一行英文关键词。讲解页和“今天这一轮”都用它。
// 图的内容在 content/<课>/scenes/<章>.js，写法见 CLAUDE.md。画图的零件在 stage.js、draw.js。

import { h, put, icon } from './dom.js';
import { stage, view } from './stage.js';
import { rich } from './gloss.js';

// 一句话里的 **粗体** 和 [a:有颜色的字]
const words = (s, opt) => s.split(/(\*\*.+?\*\*|\[\w+:.+?\])/).filter(Boolean).map(t => {
  if (t.startsWith('**')) return h('strong', null, words(t.slice(2, -2), opt));
  const m = t.match(/^\[(\w+):(.+)\]$/);
  return m ? h('strong', { class: `t-${m[1]}` }, rich(m[2], opt)) : rich(t, opt);
});
const plain = s => s.replace(/\*\*/g, '').replace(/\[\w+:(.+?)\]/g, '$1');

// 一步的两行字
const saying = (f, gloss) => [h('div', null, words(f.say)), f.en ? h('div', { class: 'en' }, words(f.en, { gloss })) : null];

// 不动的一张：第 i 步。part：只看画布的哪一块
export function still(sc, i, part) {
  const s = stage(plain(sc.frames[i].say), { still: true, view: part || view([sc.frames[i]]) });
  s.show(sc.frames[i].draw, true);
  return s.svg;
}
// 首页清单左边的小图
export const thumb = sc => { const s = still(sc, ...sc.cover); s.setAttribute('aria-hidden', 'true'); s.classList.add('thumb'); return s; };

// 答完题以后给的那一步。form 是题的问法（q14.1），scenes 文件里用 at 指定，没指定就用 after。大题自己写了第几步（step）就用它
export function answerPic(sc, form, gloss, step) {
  if (!sc) return null;
  const i = step ?? sc.at?.[form] ?? sc.at?.[form.split('.')[0]] ?? sc.after;
  return h('figure', { class: 'told-pic' }, still(sc, i), h('figcaption', { class: 'say2' }, saying(sc.frames[i], gloss)));
}

// title、en：这个点的名字。done：{ label, go } 最后一步的按钮；first：在第一步再往回走去哪（没有就停住）
// side：按钮那一行右边再放什么，at(是不是最后一步) → 节点
export function player(sc, { title, en, gloss, done, first = null, side = () => null }) {
  let i = -1, auto = false, timer = 0;
  const end = sc.frames.length - 1;
  const st = stage(title, { view: view(sc.frames) });
  const say = h('div', { class: 'say2', 'aria-live': 'polite' });
  const step = j => { setAuto(false); go(j); };
  const segs = sc.frames.map((_, j) => h('button', { type: 'button', 'aria-label': `第 ${j + 1} 步`, onclick: () => step(j) }));
  const back = h('button', { type: 'button', class: 'btn', onclick: () => (i ? step(i - 1) : first && first()) }, '上一步');
  const next = h('button', { type: 'button', class: 'btn primary', onclick: () => { if (i < end) step(i + 1); else { setAuto(false); done.go(); } } });
  const autoBtn = h('button', { type: 'button', class: 'btn small auto', onclick: () => { if (!auto && i === end) go(0); setAuto(!auto); } });
  const where = h('span', { class: 'step-no' });
  const ctl = h('div', { class: 'qfoot' });

  function go(j) {
    const far = i < 0 || Math.abs(j - i) > 1; // 第一步直接在那里；跳着点也不慢慢移
    i = j;
    const f = sc.frames[i];
    st.show(f.draw, far);
    st.svg.setAttribute('aria-label', plain(f.say));
    put(say, saying(f, gloss));
    segs.forEach((b, k) => b.classList.toggle('on', k <= i));
    where.textContent = `第 ${i + 1}/${end + 1} 步`;
    back.disabled = !i;
    next.textContent = i === end ? done.label : '下一步';
    put(ctl, back, next, side(i === end));
    if (auto) follow();
  }
  // 自动放：安静地一步一步走，每一步停够看完那句话的时间。不念出来，原因见 voice.js。
  // 放到一半去了设置（图不在页面上了）就停下
  function follow() {
    clearTimeout(timer);
    timer = setTimeout(() => { if (!auto) return; if (i < end && st.svg.isConnected) go(i + 1); else setAuto(false); }, 1800 + plain(sc.frames[i].say).length * 130);
  }
  function setAuto(on) {
    auto = on;
    put(autoBtn, icon(on ? 'pause' : 'play', 15), on ? '停' : '自动放');
    clearTimeout(timer);
    if (on) follow();
  }

  const onKey = e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || e.target.closest('input, textarea')) return;
    const enter = e.key === 'Enter' && !e.target.closest('button, a, summary, .g, .trow');
    if (e.key === 'ArrowRight' || enter) { e.preventDefault(); next.click(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (i) back.click(); else if (first) first(); }
  };
  setAuto(false);
  go(0);
  return {
    top: h('div', { class: 'show' },
      h('div', { class: 'show-top' }, h('div', null, h('h1', null, title), en ? h('div', { class: 'en' }, rich(en, { gloss })) : null), h('div', { class: 'show-ctl' }, where, autoBtn)),
      h('div', { class: 'segs' }, segs),
      st.svg, say),
    ctl,
    listen() {
      document.addEventListener('keydown', onKey);
      return () => { setAuto(false); document.removeEventListener('keydown', onKey); };
    },
  };
}
