// 错题本：答错的、猜对的题。要有把握地连续答对 2 次才移出。
// #/review 是所有课的，#/c/课/review 是一门课的，样子一样。

import { h, crumbs, empty } from '../dom.js';
import { course as loadCourse } from '../content.js';
import { allCourses } from '../nav.js';
import * as store from '../store.js';
import { rich } from '../gloss.js';
import { rightText, pickText } from '../qtypes.js';

const booked = c => c.questions.filter(q => store.need(q.key) > 0).sort((a, b) => store.qrec(b.key).t - store.qrec(a.key).t);

export default async function review(root, [cid]) {
  const one = cid ? await loadCourse(cid) : null;
  crumbs(one ? [[one.zh, `#/c/${cid}`], ['错题本']] : [['错题本']]);
  const parts = (one ? [one] : await allCourses()).map(c => ({ c, list: booked(c) })).filter(x => x.list.length);
  const total = parts.reduce((n, x) => n + x.list.length, 0);

  root.append(h('div', null, h('h1', null, '错题本'),
    total ? h('p', { class: 'lead' }, `${total} 题。有把握地连续答对 2 次才移出去。`) : null));
  if (!total) {
    root.append(empty('现在是空的', '答错的题、答对但说是猜的题，会自动进这里。', h('a', { class: 'btn', href: one ? `#/c/${cid}/quiz` : '#/' }, one ? '去做题' : '回到今天')));
    return;
  }
  for (const { c, list } of parts) root.append(
    h('section', { class: 'group' },
      one ? null : h('h2', null, c.zh, h('span', null, `${list.length} 题`)),
      h('div', { class: 'go', style: one ? null : 'padding-top:1rem' }, h('a', { class: 'btn primary', href: `#/c/${c.id}/quiz?src=book&go=1` }, `重测这 ${list.length} 题`)),
      h('ul', { class: 'lines', style: 'margin-top:1rem' }, list.map(q => h('li', null, item(c, q))))));
}

function item(c, q) {
  const opt = { gloss: c.gloss };
  const r = store.qrec(q.key);
  const right = rightText(q);
  const lastPick = [...r.hist].reverse().find(x => x.r === 'wrong' && x.pick != null);
  return h('details', { class: 'fold' },
    h('summary', null, h('span', { class: 'en' }, q.stem.en), h('span', { class: 'r' }, { wrong: '答错', guess: '猜对', ok: '还差 1 次' }[r.last])),
    h('div', { class: 'stack' },
      q.stem.zh ? h('p', { class: 'zh' }, q.stem.zh) : null,
      h('p', null, h('strong', null, '正确答案：'), h('span', { class: 'en' }, rich(right.en, opt)), right.zh ? `（${right.zh}）` : ''),
      lastPick && !q.variants && pickText(q, lastPick.pick) ? h('p', { class: 'zh' }, `我上次答的：${pickText(q, lastPick.pick)}`) : null,
      h('div', { class: 'rich' }, rich(q.explain, opt)),
      q.trap ? h('div', { class: 'trap rich' }, rich(q.trap, opt)) : null,
      q.pages ? h('p', { class: 'small muted' }, `课件第 ${q.pages} 页`) : null));
}
