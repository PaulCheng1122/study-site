// 造 DOM 的小工具。整个站不用框架、不用打包，浏览器直接读这些文件。

export function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(Infinity).filter(k => k != null && k !== false && k !== ''));
  return el;
}

// 换掉一个节点里的全部内容。直接用 replaceChildren 的话，传进去的 null 会被显示成"null"这四个字母。
export function put(node, ...kids) {
  node.replaceChildren(...kids.flat(Infinity).filter(k => k != null && k !== false && k !== ''));
}

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 页面最上面的“‹ 上一级”。crumbs([['数据库', '#/c/cmt321w'], ['做题']])：最后一项是这一页，只用在浏览器标签的名字里。
// up：不是回上一级的，自己写回哪里（设置页是回刚才那一页）
export function crumbs(parts, up = parts.length > 1 ? parts[parts.length - 2] : null) {
  const nav = document.getElementById('crumbs');
  put(nav, up ? h('a', { href: up[1] }, icon('back', 17), up[0]) : []);
  document.title = parts.length ? `${parts.map(p => p[0]).join(' · ')} · 复习站` : '复习站';
}

// ---- 图标（线条，跟着文字颜色走）。只有这几个，别为了好看加 ----
const ICONS = {
  back: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  check: '<path d="m5 12.5 4.6 4.6L19 7"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  moon: '<path d="M20 14.3A8.3 8.3 0 0 1 9.7 4a8.3 8.3 0 1 0 10.3 10.3z"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
  pause: '<path d="M8.5 6v12M15.5 6v12"/>',
  down: '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
  sound: '<path d="M11 5 6.5 9H3.5v6h3l4.5 4z"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.8 6.2a8.2 8.2 0 0 1 0 11.6"/>',
};
export function icon(name, size = 22) {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const a = { viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor', 'stroke-width': name === 'check' ? 3.4 : 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' };
  for (const [k, v] of Object.entries(a)) s.setAttribute(k, v);
  s.innerHTML = ICONS[name]; // 上面写死的图形，不是内容文件里的字
  return s;
}

// 清单前面的记号：做完了是勾，没做的写第几个（不给 n 就是一个小点）。不画空方框：它点不了，看着却像要你勾
export const mark = (done, n = '·') => h('span', { class: `mark${done ? ' on' : ''}`, 'aria-hidden': 'true' }, done ? icon('check', 15) : String(n));

// 一行一件事：左边是什么，右边多少。items: [[左, 右, 颜色 ok / bad / warn], …]
export const lines = items => h('ul', { class: 'lines' }, items.filter(Boolean).map(([a, b, tone]) => h('li', { class: 'line' },
  h('span', null, a), h('span', { class: `r ${tone || ''}` }, b))));

// 答题结果：ok 对、guess 猜的、bad 错
export const verdict = (kind, title, ...small) => h('div', { class: `verdict ${kind}` }, title, small.some(Boolean) ? h('small', null, small) : null);

// 做题时最上面：贴着屏幕顶的一条细进度，下面左边写第几题，右边是退出。换一屏时进度从上次的位置接着走
let lastPct = 0;
export function progressHead({ quit, pct, where }) {
  const fill = h('i', { style: `width:${lastPct}%` });
  requestAnimationFrame(() => requestAnimationFrame(() => { fill.style.width = `${pct}%`; }));
  lastPct = pct;
  return h('div', { class: 'qhead' }, h('div', { class: 'bar' }, fill), h('div', { class: 'qwhere' }, where), quit);
}

// 做题时收起左边栏和底栏
export const fullScreen = on => document.body.classList.toggle('session', on);

export function empty(title, text, ...actions) {
  return h('div', { class: 'empty' }, h('b', null, title), text, actions.length ? h('div', { class: 'row' }, actions) : null);
}

// 一组互斥按钮。items: [[value, label, disabled?]]
export function seg(items, value, onpick) {
  const box = h('div', { class: 'seg', role: 'group' });
  for (const [v, label, disabled] of items) {
    const b = h('button', { type: 'button', 'aria-pressed': String(v === value), disabled: !!disabled }, label);
    b.addEventListener('click', () => {
      for (const x of box.children) x.setAttribute('aria-pressed', String(x === b));
      onpick(v);
    });
    box.append(b);
  }
  return box;
}

// 一句话里能改的那个词，点一下出一张小单子。items: [[value, 词, 右边的小字, 不能选]]
export function pickWord(items, value, onpick) {
  const root = h('span', { class: 'pickw' });
  const b = h('button', { type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', onclick: () => (menu ? close() : open()) }, items.find(i => i[0] === value)[1], icon('down', 18));
  let menu = null;
  const away = e => { if (!root.contains(e.target)) close(); };
  const keys = e => {
    const all = [...menu.querySelectorAll('button:not(:disabled)')], step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (e.key === 'Escape') { close(); b.focus(); }
    if (step) { e.preventDefault(); all[(all.indexOf(document.activeElement) + step + all.length) % all.length].focus(); }
  };
  function close() {
    menu?.remove(); menu = null;
    b.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', keys);
  }
  function open() {
    menu = h('div', { class: 'menu', role: 'listbox' }, items.map(([v, label, note, off]) => h('button', { type: 'button', role: 'option', 'aria-selected': String(v === value), disabled: !!off, onclick: () => { close(); onpick(v); } }, label, note != null ? h('span', null, String(note)) : null)));
    root.append(menu);
    const r = menu.getBoundingClientRect(), over = r.right - document.documentElement.clientWidth + 16; // 靠右边的词：单子往左挪，别出屏
    if (over > 0) menu.style.left = `${-8 - over}px`;
    b.setAttribute('aria-expanded', 'true');
    document.addEventListener('pointerdown', away); document.addEventListener('keydown', keys);
    menu.querySelector('[aria-selected="true"]')?.focus({ preventScroll: true });
  }
  root.append(b);
  return root;
}
