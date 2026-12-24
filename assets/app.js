// 入口：按地址栏 # 后面的路径决定显示哪一页。
// 用 # 路由是因为 GitHub Pages 是纯静态托管，这样刷新任何一页都不会 404。

import { h, crumbs, put, fullScreen } from './dom.js';
import { applyLook } from './look.js';
import * as store from './store.js';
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
const bar = document.getElementById('crumbs');
let page = null; // 现在显示的这一页：{ root, cleanup }
let turn = 0;

// 去设置之前的那一页。整页留着不收尾，回来直接放回去：图还在第几步、点开了哪几行、滚到哪里，都和走之前一样。
// { hash, page, bar, title, top 滚到哪, mode, stale 要重画, linked 是点“设置”过来的 }
// 做题做到一半（左边栏收起来的时候）不留：那时点不到“设置”
let kept = null;
let linked = false;

const close = p => { try { p?.cleanup?.(); } catch { /* 上一页的收尾出错不该挡住下一页 */ } };

async function render(e) {
  const mine = ++turn;
  const hash = location.hash || '#/';
  const [path, qs = ''] = hash.slice(1).split('?');
  const old = page;
  let top = 0;
  page = null;
  if (path === '/settings' && kept) close(old); // 已经在设置里，留着的不动
  else if (path === '/settings' && e) {
    const keep = old && !document.body.classList.contains('session');
    if (!keep) close(old);
    kept = { hash: new URL(e.oldURL).hash || '#/', page: keep ? old : null, bar: [...bar.childNodes], title: document.title, top: scrollY, mode: store.settings().mode, linked };
  } else {
    close(old);
    if (kept) {
      const k = kept;
      kept = null;
      const same = k.hash === hash;
      if (same) top = k.top;
      // 在设置里换了“中文翻译”，或者导入、清空了进度，那一页上的字就旧了：重画，只回到原来的位置
      if (same && k.page && !k.stale && k.mode === store.settings().mode) {
        page = k.page;
        linked = false;
        put(bar, k.bar);
        document.title = k.title;
        put(app, page.root);
        applyLook(); // 留着的那一页上也有明暗开关（手机），跟上刚才改的
        scrollTo(0, top);
        drawNav(path);
        return;
      }
      close(k.page);
    }
  }
  linked = false;
  const hit = routes.map(([re, view]) => [path.match(re), view]).find(([m]) => m);
  const root = h('div', { class: 'stack-l' });
  try {
    if (!hit) throw new Error(`没有这个页面：${path}`);
    crumbs([]);
    fullScreen(false);
    app.className = 'wrap';
    const done = await hit[1](root, hit[0].slice(1), new URLSearchParams(qs), kept?.hash);
    const now = { root, cleanup: typeof done === 'function' ? done : null };
    if (mine !== turn) { close(now); return; }
    page = now;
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
  scrollTo(0, top);
  drawNav(path);
}

// 是点“设置”过来的，“‹ 返回”就等于浏览器的返回：不多留一条记录，不然再按浏览器的返回又回到设置
document.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  const a = e.target.closest('a');
  if (a?.getAttribute('href') === '#/settings') linked = !kept;
  else if (kept?.linked && a?.parentNode === bar) { e.preventDefault(); history.back(); }
});
// 留着的那一页还挂着键盘（← → 翻图），在设置里按键不能动到它
addEventListener('keydown', e => { if (kept) e.stopImmediatePropagation(); }, true);

applyLook();
addEventListener('hashchange', render);
addEventListener('progress', () => { if (kept) kept.stale = true; drawNav((location.hash.slice(1) || '/').split('?')[0]); });
render();
window.lost.on = 1;   // 文件都读到了：index.html 里的“重来”不用再管，次数清零
try { sessionStorage.removeItem('study-site/again'); } catch { /* 存不了就算了 */ }
