// 英文读音：单词的小喇叭和雅思听力。放的是录好的文件（audio/，怎么录见 CLAUDE.md“录音”一节）。
// 还没录的词，才用浏览器自带的机器朗读顶上。以前全靠它，听着像机器（2026-12-23 换掉）。
// 不念中文：句子里夹着英文术语和符号，机器念出来更怪（2026-12-22）。

import * as store from './store.js';

const clip = new Audio();
let turn = 0; // 每点一次加一；前一次没放完的，看到数字变了就自己停下
const wait = ms => new Promise(ok => setTimeout(ok, ms));

// 文件名。tools/voice/words.py 里有一份一样的，改了要一起改
export const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// 放完是 true，放不出来是 false
function play(src, rate = 1) {
  return new Promise(ok => {
    clip.onended = () => ok(true);
    clip.onerror = () => ok(false);
    clip.src = src;
    clip.defaultPlaybackRate = clip.playbackRate = rate;
    clip.play().catch(e => { if (e.name !== 'AbortError') ok(false); }); // AbortError 是又点了别的，不算放不出来
  });
}

// 停下正在出声的
export function hush() {
  clip.pause();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  return ++turn;
}

// 读一个词，美音还是英音看设置
export async function say(text) {
  const me = hush();
  const ok = await play(`audio/${store.settings().voice}/${slug(text)}.mp3`);
  if (!ok && me === turn) robot([{ text }], { first: 'Samantha', rate: 0.9 });
}

// 放一段雅思听力，一句一个文件。ondone(true) 放完了，ondone(false) 没出声
export async function talk(a, rate, ondone) {
  const me = hush();
  const src = i => `audio/${a.key}-${i + 1}.mp3`;
  for (let i = 0; i < a.lines.length; i++) {
    if (a.lines[i + 1]) fetch(src(i + 1)).catch(() => {}); // 先把下一句读下来，中间不卡
    const ok = await play(src(i), rate);
    if (me !== turn) return;
    if (!ok) return robot(a.lines.slice(i), { rate: 0.95 * rate, ondone });
    await wait(350 / rate);
    if (me !== turn) return;
  }
  ondone(true);
}

// ---- 备用：浏览器自带的机器朗读 ----

// Mac 上排最前的是 Albert、Bad News、Bells 这类怪声，所以只用这张单子上的
const GOOD = ['Samantha', 'Daniel', 'Karen', 'Moira', 'Tessa', 'Serena', 'Kate', 'Oliver', 'Rishi', 'Alex', 'Ava', 'Zoe', 'Evan',
  'Microsoft Sonia', 'Microsoft Ryan', 'Microsoft Libby', 'Microsoft Hazel', 'Microsoft George', 'Microsoft Susan', 'Microsoft Zira', 'Microsoft David', 'Microsoft Mark',
  'Google UK English Female', 'Google UK English Male', 'Google US English'];

// first：最想先用谁。没有一个认得的就返回空，让浏览器自己挑
export function englishVoices(first = 'Daniel') {
  if (!('speechSynthesis' in window)) return [];
  const rank = v => { const i = GOOD.findIndex(n => v.name.startsWith(n)); return i < 0 ? 999 : v.name.startsWith(first) ? -1 : i; };
  return speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang) && rank(v) < 999)
    .sort((a, b) => b.localService - a.localService || rank(a) - rank(b));
}

function robot(lines, { first, rate = 1, ondone } = {}) {
  if (!('speechSynthesis' in window)) { if (ondone) ondone(false); return; }
  const voices = englishVoices(first);
  const people = [...new Set(lines.map(l => l.who || ''))];
  let started = false; // 有的浏览器（比如内嵌的预览窗口）假装读完了，其实没出声
  lines.forEach((l, n) => {
    const u = new SpeechSynthesisUtterance(l.text);
    const k = people.indexOf(l.who || '');
    const v = voices.length ? voices[k % voices.length] : null;
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
    if (voices.length < 2 && people.length > 1) u.pitch = k % 2 ? 1.3 : 0.9;
    u.rate = rate;
    u.onstart = () => { started = true; };
    if (n === lines.length - 1 && ondone) u.onend = u.onerror = () => ondone(started);
    speechSynthesis.speak(u);
  });
}
if ('speechSynthesis' in window) speechSynthesis.getVoices(); // 浏览器第一次问时常常给空的，先问一声让它去准备
