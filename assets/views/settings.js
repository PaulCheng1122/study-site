// 设置：字号、默认做题模式、进度的导出 / 导入 / 清空。

import { h, crumbs, seg } from '../dom.js';
import * as store from '../store.js';

export default async function settings(root) {
  crumbs([['设置']]);
  const s = store.settings();
  const msg = h('p', { class: 'small', role: 'status' });
  const say = (text, bad) => { msg.textContent = text; msg.style.color = bad ? 'var(--bad)' : 'var(--ok)'; };

  const file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: async () => {
    const f = file.files[0];
    if (!f) return;
    try { store.restore(await f.text()); document.documentElement.dataset.scale = store.settings().scale; say('导入好了，进度已经换成文件里的。'); }
    catch (err) { say(`导入失败：${err.message}`, true); }
    file.value = '';
  } });

  root.append(
    h('h1', null, '设置'),
    h('div', { class: 'card stack' },
      h('div', { class: 'field' }, h('h2', null, '字号'),
        seg([['m', '标准'], ['l', '大'], ['xl', '特大']], s.scale, v => { store.setSetting('scale', v); document.documentElement.dataset.scale = v; })),
      h('div', { class: 'field' }, h('h2', null, '做题默认用哪种模式'),
        seg([['learn', '学习：带中文翻译'], ['exam', '考试：只有英文']], s.mode, v => store.setSetting('mode', v)))),
    h('div', { class: 'card stack' },
      h('div', null, h('h2', null, '进度'),
        h('p', { class: 'zh small' }, '做题记录、错题本、背词进度都只存在这台设备的这个浏览器里，不上传。换手机、换浏览器，或者清浏览器数据之前，先导出一份。')),
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'btn', onclick: () => {
          const a = h('a', { href: URL.createObjectURL(new Blob([store.dump()], { type: 'application/json' })), download: `复习站进度-${new Date().toISOString().slice(0, 10)}.json` });
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
          say('已导出。');
        } }, '导出进度'),
        h('button', { type: 'button', class: 'btn', onclick: () => file.click() }, '导入进度'),
        h('button', { type: 'button', class: 'btn danger', onclick: () => {
          if (confirm('清空这台设备上的全部做题记录、错题本和背词进度？清空后找不回来。')) { store.reset(); say('已清空。'); }
        } }, '清空进度'),
        file),
      msg),
  );
}
