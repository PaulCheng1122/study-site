// 首页：今天的数字 + 课程列表。

import { h } from '../dom.js';
import { courses, course } from '../content.js';
import * as store from '../store.js';

export function courseStats(c) {
  return {
    total: c.questions.length,
    done: c.questions.filter(q => store.qrec(q.key)).length,
    book: c.questions.filter(q => store.need(q.key) > 0).length,
    words: c.vocab.length,
    due: c.vocab.filter(v => store.wordDue(v.key)).length,
    fresh: c.vocab.filter(v => store.wordNew(v.key)).length,
  };
}

export const stat = (n, label, hot) => h('div', { class: `stat${hot ? ' hot' : ''}` }, h('b', null, String(n)), h('span', null, label));

export default async function home(root) {
  const list = await Promise.all((await courses()).map(c => course(c.id)));
  const stats = list.map(courseStats);
  const sum = k => stats.reduce((n, s) => n + s[k], 0);
  const day = store.dayStats();

  root.append(
    h('div', null,
      h('h1', null, '今天复习什么'),
      h('p', { class: 'lead' }, '一次一题，答完马上讲。英文里带虚线的词，点一下看中文、听读音。')),
    h('div', { class: 'today' },
      stat(sum('book'), '错题本里等重测', sum('book') > 0),
      stat(sum('due'), '到期该复习的词', sum('due') > 0),
      stat(day.q + day.w, `今天做了（${day.q} 题 · ${day.w} 词）`),
      stat(day.streak, '连续学习天数')),
    h('section', { class: 'stack' },
      h('h2', null, '课程'),
      h('div', { class: 'grid' }, list.map((c, i) => card(c, stats[i])))),
  );
}

function card(c, s) {
  const head = [h('div', { class: 'code' }, c.code), h('div', null, c.zh), c.en ? h('div', { class: 'en zh small' }, c.en) : null];
  if (!c.chapters.length) return h('div', { class: 'card course off' }, head, h('div', { class: 'nums' }, h('span', { class: 'tag' }, '还没有内容')));
  return h('a', { class: 'card course', href: `#/c/${c.id}` }, head,
    h('div', { class: 'nums' },
      h('span', { class: 'tag' }, `题 ${s.done}/${s.total}`),
      h('span', { class: 'tag' }, `词 ${s.words}`),
      s.book ? h('span', { class: 'tag bad' }, `错题 ${s.book}`) : null,
      s.due ? h('span', { class: 'tag gold' }, `到期词 ${s.due}`) : null));
}
