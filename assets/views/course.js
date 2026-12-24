// 课程页：这门课有哪几周（章），每一周讲什么。一周一张图，下面是这一周的几份，点名字看讲解。
// 不写“3/22”“错题 42”这种数字：第一眼看到的应该是内容，不是还差多少。

import { h, crumbs, empty, mark } from '../dom.js';
import { course as loadCourse, groupsOf, scenesOf } from '../content.js';
import { thumb } from '../player.js';
import * as plan from '../plan.js';
import { courseStats } from '../nav.js';

export default async function course(root, [cid]) {
  const c = await loadCourse(cid);
  const s = courseStats(c);
  crumbs([[c.zh]]);

  root.append(h('div', null,
    h('h1', null, c.zh),
    h('p', { class: 'lead' }, [c.code, c.en].filter(Boolean).join(' · ')),
    c.exam ? h('p', { class: 'muted' }, c.exam) : null));

  if (!c.chapters.length) {
    root.append(empty('这门课还没有内容', '内容是一章一章加进来的。'));
    return;
  }

  root.append(h('div', { class: 'row' },
    c.questions.length ? h('a', { class: 'btn primary', href: `#/c/${cid}/quiz` }, '做题') : null,
    c.essays ? h('a', { class: 'btn', href: `#/c/${cid}/write` }, '写大题') : null,
    s.book ? h('a', { class: 'btn', href: `#/c/${cid}/review` }, '错题') : null,
    c.vocab.length ? h('a', { class: 'btn', href: `#/c/${cid}/vocab` }, s.due ? `背词 ${s.due}` : '背词') : null));

  const groups = groupsOf(c);
  const pics = await scenesOf(c, groups.filter(g => g.pic).map(g => `${cid}/${g.pic}`));
  for (const g of groups) root.append(week(g));
  if (c.points.length) root.append(must(c));

  function week(g) {
    const pic = g.pic && pics.get(`${cid}/${g.pic}`), one = g.chs.length === 1 && !g.zh;
    return h('section', { class: `week${pic ? '' : ' plain'}` },
      pic ? h('a', { href: to(g.chs[0]), 'aria-label': `${g.name} ${g.zh}，从第一张卡看起` }, thumb(pic)) : null,
      h('div', null,
        h('span', { class: 'no' }, g.name),
        h('h2', null, one ? h('a', { href: to(g.chs[0]) }, g.chs[0].zh) : g.zh || g.name),
        h('p', { class: 'sub' }, one ? g.chs[0].en : g.en),
        one ? (c.chapters.length > 1 ? acts(g.chs[0]) : null) : h('ul', { class: 'parts' }, g.chs.map(x => h('li', null, h('a', { class: 't', href: to(x), title: x.en }, x.zh), acts(x))))));
  }
  function to(ch) { return ch.notes.length ? `#/c/${cid}/notes/${ch.id}?n=${ch.notes[0].id}` : `#/c/${cid}/quiz?ch=${ch.id}`; }
  function acts(ch) {
    return h('div', { class: 'acts' },
      ch.notes.length ? h('a', { href: `#/c/${cid}/notes/${ch.id}` }, '讲解') : null,
      ch.questions.length ? h('a', { href: `#/c/${cid}/quiz?ch=${ch.id}` }, '做题') : null,
      ch.vocab.length ? h('a', { href: `#/c/${cid}/vocab?ch=${ch.id}` }, '背词') : null);
  }
}

function must(c) {
  const list = plan.mustOf(c), kept = list.filter(plan.kept).length;
  return h('details', { class: 'toc' },
    h('summary', null, `必会的 ${list.length} 个点${kept ? `，记住了 ${kept} 个` : ''}`),
    h('div', { class: 'stack-l', style: 'margin-top:.8rem' },
      h('p', { class: 'muted' }, '老师没有公布考哪几点，这是推断。按三样挑：往年复习考过的；定义，还有几样容易混的东西的对照；“有哪几样”的列表。隔一天以上再考、有把握地答对，才打勾。'),
      plan.byGroup(c, list).map(([name, points]) => h('section', { class: 'group' },
        h('h2', null, name, points.some(plan.kept) ? h('span', null, `记住了 ${points.filter(plan.kept).length} 个`) : null),
        h('ul', { class: 'todo' }, points.map(p => h('li', { class: plan.kept(p) ? 'did' : null }, mark(plan.kept(p)),
          h('a', { class: 't', href: `#/c/${c.id}/notes/${p.ch}?n=${p.note.id}`, title: p.note.basis }, p.note.title))))))));
}
