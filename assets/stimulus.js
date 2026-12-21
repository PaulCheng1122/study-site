// 题目带的材料：阅读文章（passage），或者一段录音（audio）。
// 录音不是录好的文件，是让浏览器把录音稿读出来（speechSynthesis）：不用联网、不用存音频。
// 声音不如真人，只能练基本功（听数字、拼写、日期）；真题的口音和语速它替代不了。

import { h, seg } from './dom.js';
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

// ---- 朗读 ----
// 优先用系统自带的好声音；两个说话人尽量用两个不同的声音，找不到就用音调区分。
const GOOD = ['Daniel', 'Karen', 'Samantha', 'Moira', 'Tessa', 'Serena', 'Kate', 'Oliver', 'Rishi', 'Alex',
  'Microsoft Sonia', 'Microsoft Ryan', 'Microsoft Libby', 'Microsoft Hazel', 'Microsoft George', 'Microsoft Susan', 'Microsoft Zira', 'Microsoft David', 'Microsoft Mark',
  'Google UK English Female', 'Google UK English Male', 'Google US English'];

function pickVoices() {
  const all = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang));
  const rank = v => { const i = GOOD.findIndex(n => v.name.startsWith(n)); return i < 0 ? 999 : i; };
  const good = all.filter(v => rank(v) < 999).sort((a, b) => (b.localService - a.localService) || (rank(a) - rank(b)));
  return good.length ? good : all.slice(0, 1);
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

// lines: [{ who, text }]。返回 false 表示这个浏览器不能朗读。
export function speakLines(lines, rate = 1, ondone) {
  if (!('speechSynthesis' in window)) return false;
  const busy = speechSynthesis.speaking || speechSynthesis.pending;
  stopSpeaking();
  const voices = pickVoices();
  const people = [...new Set(lines.map(l => l.who || ''))];
  let started = false; // 有的浏览器（比如内嵌的预览窗口）假装读完了，其实没出声
  const go = () => lines.forEach((l, n) => {
    const u = new SpeechSynthesisUtterance(l.text);
    const k = people.indexOf(l.who || '');
    const v = voices.length ? voices[k % voices.length] : null;
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
    if (voices.length < 2 && people.length > 1) u.pitch = k % 2 ? 1.3 : 0.9;
    u.rate = 0.95 * rate;
    u.onstart = () => { started = true; };
    if (n === lines.length - 1 && ondone) u.onend = u.onerror = () => ondone(started);
    speechSynthesis.speak(u);
  });
  // 正在读的时候重播：有的浏览器刚 cancel 完马上 speak 会丢掉第一句，所以等一下
  if (busy) setTimeout(go, 150); else go();
  return true;
}

// at: { line: 第几句（从 0 数）, text: 那一句里的原话 }；revealed：答完才显示录音稿
export function audioPane(a, { opt, at, revealed = false, onplay } = {}) {
  let rate = 1, plays = 0;
  const count = h('span', { class: 'muted small' });
  const play = h('button', { type: 'button', class: 'btn primary', onclick: () => {
    const ok = speakLines(a.lines, rate, heard => {
      play.textContent = '再听一遍';
      if (!heard) count.textContent = '没有读出声音。这个窗口不支持朗读，用 Chrome 或 Safari 打开网站再试。';
    });
    if (!ok) { count.textContent = '这个浏览器不支持朗读，换 Chrome 或 Safari 试试。'; return; }
    plays++;
    play.textContent = '正在播放…';
    count.textContent = `播放了 ${plays} 次`;
    if (onplay) onplay(plays);
  } }, '播放录音');
  const stop = h('button', { type: 'button', class: 'btn ghost', onclick: () => { stopSpeaking(); play.textContent = plays ? '再听一遍' : '播放录音'; } }, '停');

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
