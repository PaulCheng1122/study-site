// 课程页：做题、错题本、背词三个入口 + 每一章。

import { h, crumbs, empty } from '../dom.js';
import { course as loadCourse, chapterLabel } from '../content.js';
import * as store from '../store.js';
import { courseStats } from './home.js';

export default async function course(root, [cid]) {
  const c = await loadCourse(cid);
  const s = courseStats(c);
  crumbs([[c.code]]);

  root.append(h('div', null,
    h('h1', null, c.code, ' ', h('span', { style: 'font-weight:400' }, c.zh)),
    c.en ? h('p', { class: 'lead en' }, c.en) : null,
    c.exam ? h('p', { class: 'small muted', style: 'margin-top:.3rem' }, `考试形式：${c.exam}`) : null));

  if (!c.chapters.length) {
    root.append(empty('这门课还没有内容', '内容是一章一章加进来的。'));
    return;
  }

  root.append(h('div', { class: 'tiles' },
    h('a', { class: 'tile', href: `#/c/${cid}/quiz` }, h('b', null, '做题'), h('span', null, `共 ${s.total} 题，做过 ${s.done} 题`)),
    h('a', { class: 'tile', href: `#/c/${cid}/review` }, h('b', null, '错题本'), h('span', null, s.book ? `${s.book} 题等重测` : '现在是空的')),
    h('a', { class: 'tile', href: `#/c/${cid}/vocab` }, h('b', null, '背词'), h('span', null, `${s.words} 个词` + (s.due ? `，${s.due} 个到期` : s.fresh ? `，${s.fresh} 个没背过` : '')))));

  root.append(h('section', { class: 'stack' }, h('h2', null, '章节'), c.chapters.map(ch => {
    const done = ch.questions.filter(q => store.qrec(q.key)).length;
    const pct = ch.questions.length ? Math.round(done / ch.questions.length * 100) : 0;
    return h('div', { class: 'card chap' },
      h('div', { class: 'no' }, chapterLabel(ch), ch.source ? ` · ${ch.source}` : ''),
      h('h3', { class: 'en', style: 'font-size:1.15rem' }, ch.en),
      h('div', { class: 'zh' }, ch.zh),
      ch.questions.length ? h('div', { class: 'row small muted', style: 'margin-top:.6rem' }, h('div', { class: 'bar', style: 'flex:1' }, h('i', { style: `width:${pct}%` })), `做过 ${done}/${ch.questions.length} 题`) : null,
      h('div', { class: 'acts' },
        ch.notes.length ? h('a', { class: 'btn', href: `#/c/${cid}/notes/${ch.id}` }, `讲解（${ch.notes.length} 张）`) : null,
        ch.questions.length ? h('a', { class: 'btn', href: `#/c/${cid}/quiz?ch=${ch.id}` }, `做题（${ch.questions.length}）`) : null,
        ch.vocab.length ? h('a', { class: 'btn', href: `#/c/${cid}/vocab?ch=${ch.id}` }, `背词（${ch.vocab.length}）`) : null));
  })));
}
