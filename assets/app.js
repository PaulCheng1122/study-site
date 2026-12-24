// 入口：按地址栏 # 后面的路径决定显示哪一页。
// 用 # 路由是因为 GitHub Pages 是纯静态托管，这样刷新任何一页都不会 404。

import { h, crumbs, put, fullScreen } from './dom.js';
import { applyLook } from './look.js';
import { drawNav } from './nav.js';
import home from './views/home.js';
import courses from './views/courses.js';
import course from './views/course.js';
import notes from './views/notes.js';
import quiz from './views/quiz.js';
import essays from './views/essays.js';
import round from './views/round.js';
import review from './views/review.js';
import vocab from './views/vocab.js';
import words from './views/words.js';
import settings from './views/settings.js';

const routes = [
  [/^\/?$/, home],
  [/^\/courses$/, courses],
  [/^\/review$/, review],
  [/^\/vocab$/, words],
  [/^\/c\/([\w-]+)\/?$/, course],
  [/^\/c\/([\w-]+)\/notes\/([\w-]+)$/, notes],
  [/^\/c\/([\w-]+)\/quiz$/, quiz],
  [/^\/c\/([\w-]+)\/write$/, essays],
  [/^\/c\/([\w-]+)\/round$/, round],
  [/^\/c\/([\w-]+)\/review$/, review],
  [/^\/c\/([\w-]+)\/vocab$/, vocab],
  [/^\/settings$/, settings],
];

const app = document.getElementById('app');
let cleanup = null;
let turn = 0;

async function render() {
  const mine = ++turn;
  if (cleanup) { try { cleanup(); } catch { /* 上一页的收尾出错不该挡住下一页 */ } cleanup = null; }
  const [path, qs = ''] = (location.hash.slice(1) || '/').split('?');
  const hit = routes.map(([re, view]) => [path.match(re), view]).find(([m]) => m);
  const root = h('div', { class: 'stack-l' });
  try {
    if (!hit) throw new Error(`没有这个页面：${path}`);
    crumbs([]);
    fullScreen(false);
    app.className = 'wrap';
    const done = await hit[1](root, hit[0].slice(1), new URLSearchParams(qs));
    if (mine !== turn) { if (typeof done === 'function') done(); return; }
    cleanup = typeof done === 'function' ? done : null;
  } catch (err) {
    if (mine !== turn) return;
    console.error(err);
    const local = location.protocol === 'file:';
    put(root, h('div', { class: 'stack err' },
      h('b', null, local ? '直接双击打开是读不到内容的' : '这一页没读出来'),
      h('p', { class: 'zh' }, local ? '在 study-site 文件夹里运行 tools/serve.sh，再打开它给的网址。' : '可能是内容文件写错了，或者网络断了。'),
      h('code', null, String(err.message || err)),
      h('a', { class: 'btn', href: '#/' }, '回首页')));
  }
  put(app, root);
  scrollTo(0, 0);
  drawNav(path);
}

applyLook();
addEventListener('hashchange', render);
addEventListener('progress', () => drawNav((location.hash.slice(1) || '/').split('?')[0]));
render();
window.lost.on = 1;   // 文件都读到了：index.html 里的“重来”不用再管，次数清零
try { sessionStorage.removeItem('study-site/again'); } catch { /* 存不了就算了 */ }
