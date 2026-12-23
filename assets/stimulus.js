// 题目带的材料：阅读文章（passage），或者一段录音（audio）。
// 录音是电脑合成的，一句一个文件，放在 audio/（怎么录见 CLAUDE.md）。
// 只能练基本功（听数字、拼写、日期）；真题的口音和语速它替代不了。

import { h, seg } from './dom.js';
import { talk, hush } from './voice.js';
import { rich } from './gloss.js';

const LETTERS = 'ABCDEFGHIJKL';

// 渲染一段文字；mark 是要标出来的那一句（答案所在）
function marked(text, mark, opt) {
  const i = mark ? text.indexOf(mark) : -1;
  if (i < 0) return rich(text, opt);
  const frag = document.createDocumentFragment();
  frag.append(rich(text.slice(0, i), opt), h('mark', null, rich(mark, opt)), rich(text.slice(i + mark.length), opt));
  return frag;
}

// at: { para: 第几段（从 0 数）, text: 那一段里答案所在的原句 }，答完才传
export function passagePane(p, { opt, at } = {}) {
  let target = null;
  const paras = p.paras.map((t, i) => {
    const hit = !!at && at.para === i;
    const el = h('p', { class: hit ? 'hit' : null },
      p.letters ? h('b', { class: 'para-letter' }, LETTERS[i]) : null,
      marked(t, hit ? at.text : null, opt));
    if (hit) target = el;
    return el;
  });
  const pane = h('section', { class: 'pane passage', 'aria-label': '文章' }, h('h2', { class: 'en' }, p.title), h('div', { class: 'en' }, paras));
  return { pane, target };
}

// at: { line: 第几句（从 0 数）, text: 那一句里的原话 }；revealed：答完才显示录音稿
export function audioPane(a, { opt, at, revealed = false, onplay } = {}) {
  let rate = 1, plays = 0;
  const count = h('span', { class: 'muted small' });
  const play = h('button', { type: 'button', class: 'btn primary', onclick: () => {
    talk(a, rate, heard => {
      play.textContent = '再听一遍';
      if (!heard) count.textContent = '没放出声音，换 Chrome 或 Safari 打开网站再试。';
    });
    plays++;
    play.textContent = '正在播放…';
    count.textContent = `播放了 ${plays} 次`;
    if (onplay) onplay(plays);
  } }, '播放录音');
  const stop = h('button', { type: 'button', class: 'btn ghost', onclick: () => { hush(); play.textContent = plays ? '再听一遍' : '播放录音'; } }, '停');

  let target = null;
  const script = revealed
    ? h('div', { class: 'script en' }, a.lines.map((l, i) => {
      const hit = !!at && at.line === i;
      const el = h('p', { class: hit ? 'hit' : null }, l.who ? h('b', { class: 'who' }, l.who) : null, marked(l.text, hit ? at.text : null, opt));
      if (hit) target = el;
      return el;
    }))
    : h('p', { class: 'zh small' }, '答完这道题才显示录音原文。');

  const pane = h('section', { class: 'pane audio', 'aria-label': '录音' },
    h('h2', null, a.title),
    a.intro ? h('p', { class: 'zh' }, a.intro) : null,
    h('div', { class: 'row', style: 'margin:.9rem 0' }, play, stop, seg([[1, '正常速度'], [0.8, '慢一点']], rate, v => { rate = v; }), count),
    script);
  return { pane, target };
}
