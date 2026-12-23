// 课程列表。电脑上左边栏已经有了，这一页主要给手机用。

import { h, crumbs } from '../dom.js';
import { allCourses, courseStats, titleBar } from '../nav.js';

export default async function courses(root) {
  const list = await allCourses();
  crumbs([['课程']]);
  root.append(
    titleBar(h('h1', null, '课程')),
    h('ul', { class: 'lines' }, list.map(c => {
      const s = courseStats(c);
      return h('li', null, c.chapters.length
        ? h('a', { class: 'line', href: `#/c/${c.id}` }, h('span', { class: 't' }, c.zh), s.done ? h('span', { class: 'r' }, `做过 ${s.done} 题`) : null)
        : h('div', { class: 'line off' }, h('span', null, c.zh), h('span', { class: 'r' }, '还没有内容')));
    })),
    h('div', { style: 'margin-inline:-.65rem' }, h('a', { class: 'nav', href: '#/settings' }, '设置')));
}
