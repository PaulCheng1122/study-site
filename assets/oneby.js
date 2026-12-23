// 没有图的卡，“今天这一轮”里一条一条出：一次只读一条，读过的收成一行（英文和中文名），点一下能再打开。
// 一整张长清单摆出来，累的时候一眼就不想看了（2026-12-22）。讲解页照旧整张显示，那里是用来查的。
// 用法和 player() 一样：给 { top, ctl, listen }。sheet 是 sheetOf() 做好的那张卡，done：{ label, go } 最后一步的按钮

import { h, put } from './dom.js';

const ITEM = '.trow, .says > li, tbody > tr, .defx, .callout, .flow, .blocks > p';

export function oneByOne(sheet, done) {
  const items = [...sheet.querySelectorAll(ITEM)];
  const holders = [...sheet.querySelectorAll('.tgroup, .blocks > *')].filter(x => !items.includes(x)); // 里面一条都还没出的，标题也先不出
  const end = items.length - 1;
  let i = 0;
  sheet.classList.add('oneby');
  const where = h('span', { class: 'step-no' });
  const back = h('button', { type: 'button', class: 'btn', onclick: () => go(i - 1) }, '上一条');
  const next = h('button', { type: 'button', class: 'btn primary', onclick: () => (i < end ? go(i + 1) : done.go()) });
  const all = h('button', { type: 'button', class: 'btn ghost', onclick: () => { go(end); items.forEach(x => x.classList.remove('past')); } }, '一次看完');
  const ctl = h('div', { class: 'qfoot' });

  function go(j) {
    i = Math.max(0, Math.min(end, j));
    items.forEach((x, k) => { x.hidden = k > i; x.classList.toggle('past', k < i); x.classList.toggle('now', k === i); });
    holders.forEach(x => { x.hidden = !items.some(y => !y.hidden && x.contains(y)); });
    where.textContent = `第 ${i + 1}/${end + 1} 条`;
    back.disabled = !i;
    next.textContent = i >= end ? done.label : '下一条';
    put(ctl, back, next, i < end ? all : null);
    if (sheet.isConnected) items[i]?.scrollIntoView({ block: 'nearest' });
  }
  const onKey = e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing || e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight' || (e.key === 'Enter' && !e.target.closest('button, a, summary, .g, .trow'))) { e.preventDefault(); next.click(); }
    else if (e.key === 'ArrowLeft' && i) { e.preventDefault(); go(i - 1); }
  };
  sheet.querySelector('.sheet-meta').append(where);
  go(0);
  return {
    top: sheet, ctl,
    listen() { document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey); },
  };
}
