// 设置：明暗、字号、默认做题模式、单词读音、进度的导出 / 导入 / 清空。

import { h, crumbs, seg, put } from '../dom.js';
import * as store from '../store.js';
import { applyLook, setTheme } from '../look.js';
import { say as sayWord, hush } from '../voice.js';

// from：从哪一页过来的。回去时那一页还是原来的样子，见 app.js 的 kept。直接打开设置的，没有上一页，就回“今天”
export default async function settings(root, _, __, from) {
  crumbs([['设置']], from ? ['返回', from] : ['今天', '#/']);
  const msg = h('p', { class: 'small', role: 'status' });
  const say = (text, bad) => { msg.textContent = text; msg.style.color = bad ? 'var(--bad)' : 'var(--ok)'; };

  // 这几项选了就生效。导入进度会带进来别的设置，所以要能重画
  const options = h('div', { class: 'stack-l' });
  const draw = () => {
    const s = store.settings();
    put(options,
      h('div', { class: 'field' }, h('h2', null, '明暗'),
        seg([['light', '浅色'], ['dark', '深色'], ['auto', '跟随系统']], s.theme, setTheme)),
      h('div', { class: 'field' }, h('h2', null, '字号'),
        seg([['m', '标准'], ['l', '大'], ['xl', '特大']], s.scale, v => { store.setSetting('scale', v); applyLook(); })),
      h('div', { class: 'field' }, h('h2', null, '做题时的中文翻译'),
        seg([['learn', '带中文'], ['exam', '只有英文，像考试']], s.mode, v => store.setSetting('mode', v))),
      h('div', { class: 'field' }, h('h2', null, '单词读音'), // 选了就读一个词听听
        seg([['us', '美音'], ['uk', '英音']], s.voice, v => { store.setSetting('voice', v); sayWord('replication'); })));
  };
  draw();
  document.addEventListener('theme', draw);

  const file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: async () => {
    const f = file.files[0];
    if (!f) return;
    try { store.restore(await f.text()); applyLook(); draw(); dispatchEvent(new Event('progress')); say('导入好了，进度已经换成文件里的。'); }
    catch (err) { say(`导入失败：${err.message}`, true); }
    file.value = '';
  } });

  root.append(
    h('h1', null, '设置'),
    options,
    h('div', { class: 'stack' },
      h('div', null, h('h2', null, '进度'),
        h('p', { class: 'zh small', style: 'margin-top:.3rem' }, '做题记录、错题本、背词进度都只存在这台设备的这个浏览器里，不上传。换手机、换浏览器，或者清浏览器数据之前，先导出一份。')),
      h('div', { class: 'row' },
        h('button', { type: 'button', class: 'btn', onclick: () => {
          const a = h('a', { href: URL.createObjectURL(new Blob([store.dump()], { type: 'application/json' })), download: `复习站进度-${new Date().toISOString().slice(0, 10)}.json` });
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
          say('已导出。');
        } }, '导出进度'),
        h('button', { type: 'button', class: 'btn', onclick: () => file.click() }, '导入进度'),
        h('button', { type: 'button', class: 'btn danger', onclick: () => {
          if (confirm('清空这台设备上的全部做题记录、错题本和背词进度？清空后找不回来。')) { store.reset(); dispatchEvent(new Event('progress')); say('已清空。'); }
        } }, '清空进度'),
        file),
      msg),
  );
  return () => { document.removeEventListener('theme', draw); hush(); };
}
