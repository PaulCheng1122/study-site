// 大题怎么对照：在自己写的英文里找每个得分点的说法。只管找，不管画（画在 views/essays.js）。
//
// 只认关键的说法，不懂意思，也不改语法。所以页面上每一点都能自己改成“写到了”或“没写”。
// keys 的写法：几种说法，写到一种就算。一个词后面带 * 表示词尾随便：identif* 能认 identify、identified、identification。

import { diff } from './qtypes.js';

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const wordRe = w => (w.endsWith('*') ? `${esc(w.slice(0, -1))}[a-z]*` : `${esc(w)}(?:es|s)?`);
const keyRe = k => new RegExp(`\\b${k.trim().split(/[\s-]+/).map(wordRe).join('[\\s-]+')}\\b`, 'gi');

// 拼写差一点：一样多的几个词，八成半以上的字母对得上。短词不算（差一个字母就是另一个词）
// strict：这一点已经写到了，只是顺便看拼写。结尾也要一样才说拼错，不然 validating 会被说成把 validation 拼错
const flat = s => s.toLowerCase().replace(/z/g, 's'); // 英式、美式的 s 和 z 都对
const like = (a, b) => diff(a, b).filter(([k]) => k === 'same').length / Math.max(a.length, b.length);
function almost(text, key, strict) {
  const loose = key.endsWith('*'), target = loose ? key.slice(0, -1) : key;
  if (target.includes('*') || target.length < 6) return null;
  const want = flat(target).split(/[\s-]+/), right = want.join(' '), words = [...text.matchAll(/[a-z]+/gi)];
  let best = null;
  for (let i = 0; i + want.length <= words.length; i++) {
    const from = words[i].index, last = words[i + want.length - 1], to = last.index + last[0].length;
    if (/[\n.,;:()]/.test(text.slice(from, to))) continue; // 不跨句子、不跨行
    let mine = words.slice(i, i + want.length).map(m => flat(m[0])).join(' ');
    if (loose) mine = mine.slice(0, right.length); // negociate 和 negotiat* 比开头
    if (Math.abs(mine.length - right.length) > 3 || (strict && mine.slice(-2) !== right.slice(-2))) continue;
    if (!mine.split(' ').every((w, j) => like(w, want[j]) >= .7)) continue; // 每个词都要像，不能只是大半句一样
    const same = like(mine, right);
    if (same >= (loose ? .83 : .85) && same < 1 && same > (best?.same || 0)) best = { same, from, to, typed: text.slice(from, to), right: target };
  }
  return best;
}

// 每个得分点一项：{ hit 写到没有, at: [[从, 到], …] 在哪几处, near: { typed, right } 拼写差一点, late 顺序不对 }
export function check(essay, text) {
  const spans = keys => keys.flatMap(k => [...text.matchAll(keyRe(k))].map(m => [m.index, m.index + m[0].length])).sort((a, b) => a[0] - b[0]);
  const found = essay.points.map(p => spans(p.keys));
  const exact = essay.points.map(p => spans(p.keys.filter(k => !k.includes('*')))); // 一字不差写出来的（不算带 * 的）
  // 一处写法只归说得最全的那一点：back to risk analysis 是“回到分析”，不能顺便算写了“分析”这一步
  const inside = (a, b) => b[0] <= a[0] && a[1] <= b[1] && b[1] - b[0] > a[1] - a[0];
  const out = essay.points.map((p, i) => {
    const at = found[i].filter(a => !found.some((other, j) => j !== i && other.some(b => inside(a, b))));
    const hit = at.length > 0;
    // 写到了也要看拼写：认出 new hardware 的同时，environmental 可能拼错了。拿来比的有两样：
    // 没有一字不差写出来的说法，和这一点的名字（reliab* 认得 reliabilty，拿 reliability 一比就知道漏了字母）
    const name = p.keys.some(k => keyRe(k).test(p.term)) ? [p.term.toLowerCase()] : [];
    const near = [...name, ...p.keys.filter(k => !hit || !k.includes('*'))].filter(k => !keyRe(k).test(text)).map(k => almost(text, k, hit))
      // 那几个词其实是别的写法、别的点写对了的，不算拼错：external quality 不是把 internal quality 拼错
      .filter(n => n && !exact[i].some(([a, b]) => a <= n.from && n.to <= b) && !found.some((all, j) => j !== i && all.some(([a, b]) => a < n.to && n.from < b)))
      .sort((a, b) => b.same - a.same)[0];
    if (!near) return { hit, at };
    const whole = p.en.replace(/\*\*/g, '').match(new RegExp(`\\b${esc(near.right)}[a-z]*`, 'i')); // 提示里写完整的词，不写词干
    return { hit: true, at: [...at, [near.from, near.to]].sort((a, b) => a[0] - b[0]), near: { ...near, right: whole ? whole[0].toLowerCase() : near.right } };
  });
  // 过程题看先后：接在前一步后面找这一步，找不到、只在前面出现过，就是写反了
  if (essay.kind === 'steps') {
    let far = -1;
    for (const r of out) if (r.hit) { const next = r.at.find(([from]) => from > far); if (next) far = next[0]; else r.late = true; }
  }
  return out;
}

// 自己写的那段切成 [文字, 是不是得分点的说法]，给页面标出来
export function marked(text, results) {
  const spans = results.flatMap(r => r.at).sort((a, b) => a[0] - b[0]);
  const out = [];
  let last = 0;
  for (const [from, to] of spans) {
    if (to <= last) continue;
    if (from > last) out.push([text.slice(last, from), false]);
    out.push([text.slice(Math.max(from, last), to), true]);
    last = to;
  }
  if (last < text.length) out.push([text.slice(last), false]);
  return out;
}
