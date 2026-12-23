// 这门课的图里反复用到的零件。例子的数据都是自己编的。
import { box, tile, text, label, arrow, line, poly, each, tableOf } from '../../../assets/draw.js';

// 客户表：切分片、讲透明性都用这一张
export const customer = tableOf(
  [['id', 38], ['name', 62], ['city', 76], ['balance', 70]],
  [['1', 'Aina', 'Penang', '900'], ['2', 'Wei', 'KL', '400'], ['3', 'Raj', 'Penang', '250'], ['4', 'Mei', 'KL', '700']]);
export const byCity = r => (r < 0 ? '' : r % 2 ? 'b' : 'a'); // 槟城 a，吉隆坡 b

// 三个站点排一行，每个站点一份 x。vals：每一份现在是多少；lock：哪一份被谁锁着
export const SX = [8, 128, 248];
export const sites = (vals, { y = 196, h = 92, lock = [], at = 24, tone = [] } = {}) => ({
  ...each('s', [0, 1, 2], i => box(SX[i], y, 104, h, `S${i + 1}`, tone[i])),
  ...each('x', [0, 1, 2], i => vals[i] != null && tile(SX[i] + 14, y + at, 76, 28, `x = ${vals[i]}`, lock[i], { cls: 'data' })),
});

// 全系统唯一的锁管理器（集中式）
export const manager = (who, wait, tone = 'l') => ({
  lm: box(88, 10, 184, 84, '锁管理器 lock manager', tone),
  who: text(97, 50, who ? `x 锁给 ${who}` : 'x 没人占', who === 'T1' ? 'a' : who === 'T2' ? 'b' : ''),
  wait: text(97, 74, wait ? `排队：${wait}` : '排队：没有', wait ? 'b' : ''),
});
export const up = (tone, list = [0, 1, 2]) => each(`up${tone}`, list, i => arrow(SX[i] + 52, 190, 134 + i * 46, 100, tone, { wait: i * 120 }));
export const down = (tone, list = [0, 1, 2]) => each(`down${tone}`, list, i => arrow(134 + i * 46, 100, SX[i] + 52, 190, tone, { wait: i * 120 }));

// 立方体（数据立方体、它的一片、一小块都用这个）。(x, y) 是正面的左上角；[nx, ny, nz] 是每个方向几格；u 一格多宽，e 往里一格斜多少
export const cube = (p, x, y, [nx, ny, nz], tone, { u = 30, e = 13, ...more } = {}) => {
  const w = nx * u, h = ny * u, d = nz * e, seq = n => Array.from({ length: n - 1 }, (_, i) => i + 1), g = tone === 'dim' ? 'dim' : tone;
  return {
    [`${p}F`]: poly(x, y, [[0, 0], [w, 0], [w, h], [0, h]], tone, more), [`${p}T`]: poly(x, y, [[0, 0], [d, -d], [w + d, -d], [w, 0]], tone, more), [`${p}S`]: poly(x, y, [[w, 0], [w + d, -d], [w + d, h - d], [w, h]], tone, more),
    ...each(`${p}a`, seq(nx), i => line(x + i * u, y + h, x + i * u, y, g, more)), ...each(`${p}b`, seq(nx), i => line(x + i * u, y, x + i * u + d, y - d, g, more)),
    ...each(`${p}c`, seq(ny), i => line(x, y + i * u, x + w, y + i * u, g, more)), ...each(`${p}d`, seq(ny), i => line(x + w, y + i * u, x + w + d, y + i * u - d, g, more)),
    ...each(`${p}e`, seq(nz), i => line(x + i * e, y - i * e, x + w + i * e, y - i * e, g, more)), ...each(`${p}f`, seq(nz), i => line(x + w + i * e, y - i * e, x + w + i * e, y + h - i * e, g, more)),
  };
};

export const W = { cls: 'word' }, BIG = { cls: 'big' };
export const seq = n => [...Array(n).keys()];
// 收尾常用的“看到什么 → 选什么”。rows：[[题里的词, 中文, 英文, 颜色], …]；w：左边格子多宽
export const cue = (rows, { w = 140, on = null, top = 150 } = {}) => {
  const gap = Math.min(76, 284 / rows.length), y = i => top + (i - (rows.length - 1) / 2) * gap;
  return Object.assign({}, ...rows.map(([q, zh, en, tone = 'l'], i) => { const t = on === null || on === i ? tone : 'dim', h = q.includes('\n') ? 40 : 32; return { [`cq${i}`]: tile(8, y(i) - h / 2, w, h, q, t, W), [`cg${i}`]: arrow(w + 14, y(i), w + 36, y(i), 'dim'), [`cz${i}`]: text(w + 46, y(i) - (en ? 9 : 0), zh, t, BIG), ...(en ? { [`ce${i}`]: text(w + 46, y(i) + 10, en, t) } : {}) }; }));
};
// 只看形状、没有字的小表格：rows 行 cols 列，每格 w×h。tone(r,c) 颜色；dx、dy(r,c) 切开以后挪多少
export const blank = (p, x, y, rows, cols, tone, { w = 40, h = 26, dx = () => 0, dy = () => 0 } = {}) =>
  Object.assign({}, ...seq(rows).map(r => each(`${p}${r}`, seq(cols), c => tile(x + c * w + dx(r, c), y + r * h + dy(r, c), w, h, '', tone(r, c)))));

// 两样东西左右对照：两个大框。nl、nr 框的名字；左 a、右 b
export const pair = (nl, nr, tl = 'a', tr = 'b', { y = 16, h = 240 } = {}) => ({ pl: box(8, y, 166, h, nl, tl), pr: box(186, y, 166, h, nr, tr) });
// 有多强，三格：3 强，2 支持，1 有限，0 不支持
export const meter = (p, x, y, n, tone) => each(p, seq(3), i => tile(x + i * 24, y, 20, 10, '', i < n ? tone : 'dim'));
// 三栏对照表。rows：[[比什么, 左边, 右边, 左颜色, 右颜色], …]；on：只亮哪几行
export const versus = (nl, nr, rows, { w = 146, top = 30, h = 38, gap = 4, on = null } = {}) => {
  const c = (352 - 8 - w - 8) / 2, X = [8, 12 + w, 16 + w + c], t = (i, x) => (on === null || on.includes(i) ? x : 'dim');
  return { hl: label(X[1] + c / 2, top - 12, nl, 'a', BIG), hr: label(X[2] + c / 2, top - 12, nr, 'b', BIG), ...Object.assign({}, ...rows.map(([k, l, r, tl = '', tr = ''], i) => { const y = top + i * (h + gap); return { [`vk${i}`]: tile(X[0], y, w, h, k, t(i, ''), W), [`vl${i}`]: tile(X[1], y, c, h, l, t(i, tl), W), [`vr${i}`]: tile(X[2], y, c, h, r, t(i, tr), W) }; })) };
};
