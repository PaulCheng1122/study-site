// 左边栏（电脑）和底栏（手机）。每换一页重画一次，数字才是新的。
// 只放：今天、错题本、背词、每一门课。数字只写今天要做的，不写“还差多少”。

import { h, put, icon } from './dom.js';
import { courses, course, todayCourse } from './content.js';
import { flipTheme, theme } from './look.js';
import * as store from './store.js';
import * as plan from './plan.js';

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

// 首页放的那门课（目录里的 today）排最前，再是别的有“今天这一轮”的课，还没有内容的排最后。
// 首页和左边栏的“今天”都取第一门
export async function allCourses() {
  const list = await Promise.all((await courses()).map(c => course(c.id)));
  const today = await todayCourse();
  const rank = c => (c.points.length ? (c.id === today ? 0 : 1) : c.chapters.length ? 2 : 3);
  return list.sort((a, b) => rank(a) - rank(b));
}

// 明暗开关：太阳、月亮，滑块停在现在用的那一边。状态由 look.js 的 applyLook() 统一换，在设置里改了，这里也跟着变
export const themeSwitch = () => h('button', { type: 'button', class: 'sw', role: 'switch', 'aria-checked': String(theme() === 'dark'), 'aria-label': '深色', title: '浅色 / 深色', onclick: flipTheme }, icon('sun', 15), icon('moon', 15));
// 页面标题，手机上右边带着明暗开关（电脑上开关在左边栏）
export const titleBar = (...kids) => h('div', { class: 'title-bar' }, h('div', null, kids), themeSwitch());

export async function drawNav(path) {
  let list;
  try { list = await allCourses(); } catch { return; } // 内容读不出来时，那一页自己会报错
  const stats = list.map(courseStats);
  const sum = k => stats.reduce((n, s) => n + s[k], 0);
  const main = list.find(c => c.points.length);
  const n = { today: main ? plan.todo(plan.list(main)) : 0, due: sum('due') };
  const at = path.match(/^\/c\/([\w-]+)/)?.[1];

  const item = (href, label, count, on, off) => h('li', null, h('a', { class: `nav${on ? ' on' : ''}${off ? ' off' : ''}`, href, 'aria-current': on ? 'page' : null }, label, count ? h('span', { class: 'n' }, String(count)) : null));
  put(document.getElementById('side'),
    h('ul', null,
      item('#/', '今天', n.today, path === '/'),
      item('#/review', '错题本', 0, path === '/review'),
      item('#/vocab', '背词', n.due, path === '/vocab')),
    h('ul', null, list.map(c => item(`#/c/${c.id}`, c.zh, 0, c.id === at, !c.chapters.length))),
    h('div', { class: 'foot' }, h('ul', null, item('#/settings', '设置', 0, path === '/settings')), themeSwitch()));

  const tab = (href, label, on) => h('a', { href, class: on ? 'on' : null, 'aria-current': on ? 'page' : null }, label);
  put(document.getElementById('tabbar'),
    tab('#/', '今天', path === '/'),
    tab('#/courses', '课程', path === '/courses' || !!at || path === '/settings'),
    tab('#/review', '错题', path === '/review'),
    tab('#/vocab', n.due ? `背词 ${n.due}` : '背词', path === '/vocab'));
}
