// 软件工程的图里反复用到的零件。例子都是自己编的：一个食堂点餐系统，人是 Aina、Wei、Raj、Siti。
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';

export const W = { cls: 'word' }, BIG = { cls: 'big' }, D = { cls: 'data' };
export const seq = n => [...Array(n).keys()];

// 收尾常用的“看到什么 → 选什么”。rows：[[题里的词, 中文, 英文, 颜色], …]；w：左边格子多宽；on：只亮第几行
export const cue = (rows, { w = 140, on = null, top = 150 } = {}) => {
  const gap = Math.min(76, 284 / rows.length), y = i => top + (i - (rows.length - 1) / 2) * gap;
  return Object.assign({}, ...rows.map(([q, zh, en, tone = 'l'], i) => { const t = on === null || on === i ? tone : 'dim', h = q.includes('\n') ? 40 : 32; return { [`cq${i}`]: tile(8, y(i) - h / 2, w, h, q, t, W), [`cg${i}`]: arrow(w + 14, y(i), w + 36, y(i), 'dim'), [`cz${i}`]: text(w + 46, y(i) - (en ? 9 : 0), zh, t, BIG), ...(en ? { [`ce${i}`]: text(w + 46, y(i) + 10, en, t) } : {}) }; }));
};
// 左右两个大框：左 a、右 b
export const pair = (nl, nr, tl = 'a', tr = 'b', { y = 16, h = 240 } = {}) => ({ pl: box(8, y, 166, h, nl, tl), pr: box(186, y, 166, h, nr, tr) });
// 三栏对照表。rows：[[比什么, 左边, 右边, 左颜色, 右颜色], …]；on：只亮哪几行
export const versus = (nl, nr, rows, { w = 146, top = 30, h = 38, gap = 4, on = null } = {}) => {
  const c = (352 - 8 - w - 8) / 2, X = [8, 12 + w, 16 + w + c], t = (i, x) => (on === null || on.includes(i) ? x : 'dim');
  return { hl: label(X[1] + c / 2, top - 12, nl, 'a', BIG), hr: label(X[2] + c / 2, top - 12, nr, 'b', BIG), ...Object.assign({}, ...rows.map(([k, l, r, tl = '', tr = ''], i) => { const y = top + i * (h + gap); return { [`vk${i}`]: tile(X[0], y, w, h, k, t(i, ''), W), [`vl${i}`]: tile(X[1], y, c, h, l, t(i, tl), W), [`vr${i}`]: tile(X[2], y, c, h, r, t(i, tr), W) }; })) };
};
// 一条清单：第几条、中文、英文。y：这一条在哪；good：true 打勾、false 打叉、不写就是数字
export const item = (i, zh, en, tone = 'l', { y = 60 + i * 60, x = 30, good } = {}) => ({ [`in${i}`]: disc(x, y, 13, good === undefined ? `${i + 1}` : good ? '✓' : '✕', tone), [`iz${i}`]: text(x + 26, y - (en ? 9 : 0), zh, tone === 'dim' ? 'dim' : '', BIG), ...(en ? { [`ie${i}`]: text(x + 26, y + 11, en, tone) } : {}) });

// 时序图：顶上一排对象，每个下面一条竖线。msg：第 i 个对象给第 j 个发一条消息；中间隔着别的竖线时，用 lx 把字挪开
export const LX = (i, n) => 360 / n * (i + 0.5);
export const lives = (names, { y = 30, h = 200, w = 84, tone = [] } = {}) => ({ ...each('lt', seq(names.length), i => tile(LX(i, names.length) - w / 2, y, w, 30, names[i], tone[i], W)), ...each('ll', seq(names.length), i => line(LX(i, names.length), y + 30, LX(i, names.length), y + 30 + h, 'dim')) });
export const msg = (k, i, j, n, y, t, tone, wait = 0, lx = (i + j) / 2) => { const a = LX(i, n), b = LX(j, n), s = Math.sign(b - a) * 4; return { [`mg${k}`]: arrow(a + s, y, b - s, y, tone, { wait }), [`mt${k}`]: label(LX(lx, n), y - 9, t, tone, { wait }) }; };
// 收尾常用：几行选项，对的打勾、错的打叉。rows：[[字, 对不对], …]
export const vote = (rows, { y = 56, w = 236, gap = 64, h = 48 } = {}) => ({ ...each('o', seq(rows.length), i => tile(24, y + i * gap, w, h, rows[i][0], rows[i][1] ? 'ok' : 'dim', W)), ...each('m', seq(rows.length), i => label(300, y + i * gap + h / 2 + 5, rows[i][1] ? '✓' : '✕', rows[i][1] ? 'ok' : 'bad', BIG)) });
