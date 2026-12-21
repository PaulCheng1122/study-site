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

// 顶栏的位置提示：crumbs([['AKP202W', '#/c/akp202w'], ['做题']])
export function crumbs(parts) {
  const nav = document.getElementById('crumbs');
  nav.replaceChildren();
  parts.forEach(([text, href], i) => {
    nav.append(h('span', { class: 'sep' }, '/'));
    nav.append(href && i < parts.length - 1 ? h('a', { href }, text) : h('span', { class: 'here' }, text));
  });
  document.title = parts.length ? `${parts.map(p => p[0]).join(' · ')} · 复习站` : '复习站';
}

export function speakerIcon() {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24');
  s.setAttribute('width', '16');
  s.setAttribute('height', '16');
  s.setAttribute('fill', 'none');
  s.setAttribute('stroke', 'currentColor');
  s.setAttribute('stroke-width', '2');
  s.setAttribute('stroke-linecap', 'round');
  s.setAttribute('stroke-linejoin', 'round');
  s.innerHTML = '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>';
  return s;
}

export function empty(title, text, ...actions) {
  return h('div', { class: 'card empty' }, h('b', null, title), text, actions.length ? h('div', { class: 'row', style: 'justify-content:center;margin-top:1rem' }, actions) : null);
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
