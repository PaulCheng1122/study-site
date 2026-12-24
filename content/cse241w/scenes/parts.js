// 软件工程的图里反复用到的零件。例子都是自己编的：一个食堂点餐系统，人是 Aina、Wei、Raj、Siti。
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';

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

// ---- UML 的零件。p 都是 id 的前缀，同一步里不能重复 ----
const R1 = v => Math.round(v * 10) / 10;
// 小人：(x, y) 是头的中心，名字写在脚下
export const man = (p, x, y, name, tone) => ({ [`${p}h`]: disc(x, y, 9, '', tone), [`${p}b`]: line(x, y + 9, x, y + 32, tone), [`${p}a`]: line(x - 13, y + 18, x + 13, y + 18, tone), [`${p}l`]: line(x, y + 32, x - 11, y + 48, tone), [`${p}r`]: line(x, y + 32, x + 11, y + 48, tone), [`${p}t`]: label(x, y + 66, name, tone) });
// 椭圆（用例）：中心 (x, y)，半宽 a、半高 b
export const oval = (p, x, y, t, tone, a = 56, b = 21, more = {}) => ({ [`${p}o`]: poly(x, y, seq(36).map(i => [R1(a * Math.cos(i * Math.PI / 18)), R1(b * Math.sin(i * Math.PI / 18))]), tone, more), [`${p}w`]: label(x, y - (t.includes('\n') ? 7 : 0), t, tone, more) });
// 空心菱形、空心三角（尖朝上）；solid 是涂满的：用很密的横线填出来
export const dia = (x, y, tone, a = 9, b = 12, more) => poly(x, y, [[0, -b], [a, 0], [0, b], [-a, 0]], tone, more);
export const tri = (x, y, tone, a = 10, h = 13, more) => poly(x, y, [[0, 0], [a, h], [-a, h]], tone, more);
export const solid = (x, y, tone, a = 9, b = 12, round = false) => poly(x, y, seq(Math.round(b * 2) + 1).flatMap(i => { const d = i - b, w = R1(round ? a * Math.sqrt(Math.max(0, 1 - d * d / (b * b))) : a * (1 - Math.abs(d) / b)); return i % 2 ? [[-w, d], [w, d]] : [[w, d], [-w, d]]; }), tone, { open: true, cls: 'open' });
// 虚线箭头
export const dashed = (p, x, y, x2, y2, tone) => { const L = Math.hypot(x2 - x, y2 - y), k = (L - 9) / L; return { [`${p}d`]: line(x, y, x + (x2 - x) * k, y + (y2 - y) * k, tone, { cls: 'dash' }), [`${p}e`]: arrow(x + (x2 - x) * k, y + (y2 - y) * k, x2, y2, tone) }; };
// 类：三格。attrs、ops 是数组，空的就画一条窄格；on：'n' 'a' 'o' 亮哪一格，不写就全用 tone
export const uml = (p, x, y, w, name, attrs = [], ops = [], tone = '', on = null) => { const t = k => (on === null || on.includes(k) ? tone : ''), h = l => (l.length ? l.length * 15 + 9 : 12); return { [`${p}n`]: tile(x, y, w, 26, name, t('n'), W), [`${p}a`]: tile(x, y + 26, w, h(attrs), attrs.join('\n'), t('a'), W), [`${p}o`]: tile(x, y + 26 + h(attrs), w, h(ops), ops.join('\n'), t('o'), W) }; };
// 圆角框（活动图的动作、状态图的状态）。格子是方角的，所以用 act() 写、最后整步交给 acts() 换成圆角的形状加字
export const act = (x, y, w, h, t, tone, more) => ({ k: 'act', x, y, w, h, t, tone, ...more });
const RND = (w, h, r) => [[w - r, r, -90], [w - r, h - r, 0], [r, h - r, 90], [r, r, 180]].flatMap(([cx, cy, a]) => seq(7).map(i => [R1(cx + r * Math.cos((a + i * 15) * Math.PI / 180)), R1(cy + r * Math.sin((a + i * 15) * Math.PI / 180))]));
export const acts = draw => Object.fromEntries(Object.entries(draw).flatMap(([k, n]) => { if (n.k !== 'act') return [[k, n]]; const m = { wait: n.wait }, rows = n.t.split('\n').length; return [[k, poly(n.x, n.y, RND(n.w, n.h, Math.min(13, n.h / 2)), n.tone, m)], [`${k}_`, label(n.x + n.w / 2, n.y + n.h / 2 - (rows - 1) * 7.5, n.t, n.tone, { ...m, cls: 'word' })]]; }));
