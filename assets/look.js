// 外观：明暗和字号。存在设置里（store.js 的 settings.theme / settings.scale），没存过就是深色。
// theme：'dark' 深色、'light' 浅色、'auto' 跟着系统。颜色都在 style.css 最上面。

import * as store from './store.js';

const system = matchMedia('(prefers-color-scheme: light)');

export function theme() {
  const t = store.settings().theme;
  return t === 'auto' ? (system.matches ? 'light' : 'dark') : t;
}

export function applyLook() {
  const root = document.documentElement;
  root.dataset.scale = store.settings().scale;
  // 换颜色的那一下不要渐变，不然按钮会一个一个慢慢变
  root.classList.add('flip');
  root.dataset.theme = theme();
  // 手机浏览器地址栏的颜色跟着背景走
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
  document.querySelectorAll('.sw').forEach(b => b.setAttribute('aria-checked', String(theme() === 'dark')));
  void root.offsetWidth;
  root.classList.remove('flip');
}

export function setTheme(t) { store.setSetting('theme', t); applyLook(); }

system.addEventListener('change', applyLook);

// 明暗开关（左边栏最下面；手机上在“今天”和“课程”的右上角）按一下就换
export function flipTheme() {
  setTheme(theme() === 'dark' ? 'light' : 'dark');
  document.dispatchEvent(new CustomEvent('theme')); // 设置页开着的时候，那边的选项跟着变
}
