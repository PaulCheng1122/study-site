// 首页就是“今天”：今天要学什么，一行一个，做完打勾。别的都不放在这里。

import { h, crumbs, mark } from '../dom.js';
import { scenesOf } from '../content.js';
import { thumb } from '../player.js';
import * as store from '../store.js';
import * as plan from '../plan.js';
import { allCourses, titleBar } from '../nav.js';

export default async function home(root) {
  crumbs([]);
  const list = await allCourses();
  // 讲解卡标了必会 / 应会的课才有“今天这一轮”。首页放哪一门看目录里的 today，allCourses() 已经把它排在最前
  const c = list.find(x => x.points.length);
  if (!c) { location.replace('#/courses'); return; }

  const l = plan.list(c);
  const { rounds } = store.dayStats();
  const passed = l.old.filter(x => x.done).length;
  const go = `#/c/${c.id}/round`;
  // 每一行都能点：href 是点了去哪
  let no = 0; // 今天要做的从 1 数到底，“开始”就是从第 1 个做起
  const li = (done, text, right, href) => h('li', { class: done ? 'did' : null }, h('a', { href }, mark(done, ++no), h('span', { class: 't' }, text), right ? h('span', { class: 'r' }, right) : null));
  const card = p => `#/c/${c.id}/notes/${p.ch}?n=${p.note.id}`;
  const pics = await scenesOf(c, l.news.map(x => x.p.key));
  // 要学的一个点。画了图的，左边放一张小图，点一下就看
  const point = x => {
    const sc = pics.get(x.p.key), week = plan.weekOf(c, x.p);
    if (!sc) return li(x.done, x.p.note.title, week, card(x.p));
    return h('li', { class: `pic${x.done ? ' did' : ''}` }, h('a', { href: card(x.p) }, mark(x.done, ++no), thumb(sc),
      h('span', { class: 't' }, x.p.note.title, h('span', { class: 'sub' }, week))));
  };
  root.append(titleBar(h('h1', null, '今天'), h('p', { class: 'lead' }, !l.doing && rounds ? `${c.zh}，这一轮做完了` : c.zh)));

  // 按钮放在最上面：清单有图，放下面的话矮一点的窗口里看不到
  if (l.doing || l.old.length || l.news.length) root.append(h('div', { class: 'go' },
    h('a', { class: `btn${rounds && !l.doing ? '' : ' primary'}`, href: go }, l.doing ? '接着做' : rounds ? '再来一轮' : '开始今天的'),
    h('span', { class: 'small muted' }, rounds && !l.doing ? '今天到这里也可以了' : l.doing ? '从上次停的地方接着' : '约 20 分钟，随时能停'),
    !l.doing && l.old.length && l.news.length ? h('a', { class: 'link small', href: `${go}?only=old` }, '今天累了，只考旧的') : null));
  else root.append(h('p', { class: 'muted' }, '没有要做的了。学过的点到了日子会再来考你。'));

  // 做完过一轮：先看到今天已经学了什么
  if (!l.doing && rounds && l.did.length) root.append(h('section', { class: 'group' },
    h('h2', null, '做过的'),
    h('ul', { class: 'todo' }, l.did.map(p => li(true, p.note.title, plan.weekOf(c, p), card(p))))));
  if (!l.doing && rounds) no = 0;

  // 旧的点不写名字：写了等于告诉你等一下考什么
  if (l.old.length) root.append(h('section', { class: 'group' },
    h('h2', null, rounds && !l.doing ? '还有旧的要考' : '先考旧的'),
    h('ul', { class: 'todo' }, li(passed === l.old.length, `学过的 ${l.old.length} 个点，打乱考`, passed && passed < l.old.length ? `考过 ${passed} 个` : null, l.doing ? go : `${go}?only=old`))));

  if (l.news.length) root.append(h('section', { class: 'group' },
    h('h2', null, rounds && !l.doing ? '想多学的话' : l.old.length ? '再学新的' : '学新的'),
    h('ul', { class: 'todo' }, l.news.map(point))));

  if (l.doing && l.rest) root.append(h('section', { class: 'group' },
    h('h2', null, '最后混着考'),
    h('ul', { class: 'todo' }, li(false, '新的和旧的放在一起', `还有 ${l.rest} 题`, go))));
}
