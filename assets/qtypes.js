// 题型。一道题的 type：
//   mcq  选择题（默认）：options + answer（正确选项的序号）
//   tfng 判断题：answer 是 'T' / 'F' / 'NG'，选项固定是 TRUE / FALSE / NOT GIVEN
//   gap  填空题：自己打字。answers 是所有算对的写法；max 是最多几个词；num 表示可以带数字

export const typeOf = f => f.type || 'mcq';

const TFNG = [
  { key: 'T', en: 'TRUE', zh: '对：和原文说的一致' },
  { key: 'F', en: 'FALSE', zh: '错：和原文说的相反' },
  { key: 'NG', en: 'NOT GIVEN', zh: '没提到：原文没有这个信息' },
];
const LETTER = 'ABCDEFGH';

// 选择类的选项，带原始序号 i。填空题没有选项。
export function optionsOf(f) {
  const t = typeOf(f);
  if (t === 'gap') return [];
  return (t === 'tfng' ? TFNG : f.options).map((o, i) => ({ ...o, i }));
}
export const rightIndex = f => (typeOf(f) === 'tfng' ? TFNG.findIndex(o => o.key === f.answer) : f.answer);
// 选项前面圆圈里写什么。j 是显示出来的第几个
export const badgeOf = (f, j) => (typeOf(f) === 'tfng' ? TFNG[j].key : LETTER[j]);

// 正确答案，给讲解、结果页、错题本显示
export function rightText(f) {
  if (typeOf(f) === 'gap') return { en: f.answers[0], zh: f.answers.length > 1 ? `也可以写 ${f.answers.slice(1).join('、')}` : '' };
  const o = optionsOf(f)[rightIndex(f)];
  return { en: o.en, zh: o.zh || '' };
}
// 当时选的、写的，显示成文字。pick：选择类是选项的原始序号，填空题是打的字
export function pickText(f, pick) {
  if (pick == null) return '';
  if (typeOf(f) === 'gap') return String(pick);
  const o = optionsOf(f)[pick];
  return o ? o.en : '';
}

// ---- 填空题怎么判 ----
// 大小写、空格、连字符、句尾标点不计较；拼写必须对。超过字数限制算错（雅思就是这么判的）。
const squash = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.,;:!?]+$/g, '').replace(/[\s-]+/g, '');
export function checkGap(f, typed) {
  const tokens = String(typed).trim().split(/\s+/).filter(Boolean);
  const words = f.num ? tokens.filter(t => !/^[£$€]?\d/.test(t)) : tokens; // 允许带数字时，数字不占字数
  const over = !!f.max && words.length > f.max;
  const hit = f.answers.some(a => squash(a) === squash(typed));
  return { ok: hit && !over, hit, over };
}
export function limitText(f) {
  if (!f.max) return f.num ? 'A NUMBER' : '';
  if (f.max === 1) return f.num ? 'ONE WORD AND/OR A NUMBER' : 'ONE WORD ONLY';
  const n = { 2: 'TWO', 3: 'THREE', 4: 'FOUR' }[f.max] || String(f.max);
  return `NO MORE THAN ${n} WORDS${f.num ? ' AND/OR A NUMBER' : ''}`;
}
export function limitZh(f) {
  if (!f.max) return f.num ? '写一个数字' : '';
  return `${f.max === 1 ? '只能写 1 个词' : `最多写 ${f.max} 个词`}${f.num ? '，可以带一个数字' : ''}`;
}

// ---- 逐字母比对（最长公共子序列）----
// same 两边都有；miss 正确写法里有、你没写；extra 你多写的
export function diff(typed, target) {
  const a = typed.toLowerCase(), b = target.toLowerCase();
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = [];
  let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { out.push(['same', target[j]]); i++; j++; }
    else if (j < b.length && (i >= a.length || dp[i][j + 1] >= dp[i + 1][j])) { out.push(['miss', target[j]]); j++; }
    else { out.push(['extra', typed[i]]); i++; }
  }
  return out;
}
// 写得差不多（多半是拼写错）时才值得逐字母比
export function near(typed, target) {
  const same = diff(typed, target).filter(([k]) => k === 'same').length;
  return same / Math.max(typed.length, target.length, 1) >= 0.6;
}
