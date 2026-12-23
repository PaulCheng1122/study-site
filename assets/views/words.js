// 背词总表：每门课还有多少词要背，点进去背那门课的。

import { h, crumbs } from '../dom.js';
import { allCourses, courseStats } from '../nav.js';

export default async function words(root) {
  crumbs([['背词']]);
  const list = (await allCourses()).filter(c => c.vocab.length);
  root.append(
    h('div', null, h('h1', null, '背词'), h('p', { class: 'lead' }, '背过的词，到了日子会再出来。')),
    h('ul', { class: 'lines' }, list.map(c => {
      const s = courseStats(c);
      return h('li', null, h('a', { class: 'line', href: `#/c/${c.id}/vocab` }, h('span', { class: 't' }, c.zh),
        h('span', { class: 'r' }, s.due ? `今天要背 ${s.due} 个` : s.fresh ? '' : '都背过了')));
    })));
}
