// 第 13 周 ①：数据立方体和它的操作
import { box, tile, text, label, arrow, line, each } from '../../../assets/draw.js';
import { cube } from './parts.js';

// ---- 四维 ----
const axes = (x, y, w, h) => ({ ax: label(x + w / 2, y + h + 18, '城市 city', 'a'), ay: text(x - 74, y + h / 2, '类型 type', 'b'), az: text(x + w + 52, y - 16, '季度 quarter', 'l') });
const OX = [14, 134, 254], ON = ['分公司 B1', '分公司 B2', '分公司 B3'];
const row = (n, tone = () => '') => Object.assign({}, ...Array.from({ length: n }, (_, i) => ({ ...cube(`k${i}`, OX[i], 132, [3, 3, 3], tone(i), { u: 22, e: 9, wait: i * 220 }), [`n${i}`]: label(OX[i] + 44, 224, ON[i], 'l', { wait: i * 220 }) })));

export const n12 = {
  cover: [3, '0 90 360 150'],
  frames: [
    { say: '三个维度，正好是一个立方体：[b:类型]、[a:城市]、[l:季度]。', en: 'a **3-D** cube: type, city, quarter', draw: { ...cube('k0', 118, 110, [3, 3, 3], '', { u: 36, e: 15 }), ...axes(118, 110, 108, 108) } },
    { say: '再加第四个维度：[l:分公司]。一个立方体画不下了。', en: 'a **four-dimensional** cube is hard to picture', draw: { ...cube('k0', 118, 110, [3, 3, 3], 'dim', { u: 36, e: 15 }), ...axes(118, 110, 108, 108), q: label(172, 40, '分公司 office 放哪？', 'bad', { cls: 'big' }) } },
    { say: '办法：[l:每个分公司]，各画一个三维立方体。', en: 'one 3-D cube for **each value** of the 4th dimension', draw: row(3) },
    { say: '排成一排，这就是四维。', en: 'a **series of 3-D cubes**', draw: { ...row(3), t: label(180, 62, '第四个维度：分公司 →', 'l', { cls: 'big' }) } },
    { say: '维度不只能有三个、四个。要几个都行。', en: 'a data cube is **n-dimensional**', draw: { a: tile(24, 106, 66, 60, '3 维', '', { cls: 'word' }), g1: arrow(94, 136, 112, 136, 'dim'), b: tile(116, 106, 66, 60, '4 维', '', { cls: 'word' }), g2: arrow(186, 136, 204, 136, 'dim'), c: tile(208, 106, 66, 60, '5 维', '', { cls: 'word' }), g3: arrow(278, 136, 296, 136, 'dim'), d: label(320, 137, 'n 维', 'l', { cls: 'big' }) } },
  ],
  after: 3, at: { q14: 4 },
};

// ---- 上卷、下钻 ----
const CX = [12, 98, 184, 270], CN = ['Penang', 'KL', 'Bangkok', 'Phuket'], CV = [40, 60, 30, 20], CT = ['a', 'a', 'b', 'b'];
const city = (y, more = () => ({})) => each('c', [0, 1, 2, 3], i => tile(CX[i], y, 78, 46, `${CN[i]}\n${CV[i]}`, CT[i], { cls: 'word', ...more(i) }));
const land = (y, more = () => ({})) => each('g', [0, 1], i => tile([12, 184][i], y, 164, 46, ['Malaysia\n100', 'Thailand\n50'][i], 'ab'[i], { cls: 'word', ...more(i) }));
const merge = (up, tone) => each('m', [0, 1, 2, 3], i => { const a = CX[i] + 39, b = [66, 122, 238, 294][i]; return up ? arrow(a, 190, b, 124, tone, { wait: i * 90 }) : arrow(b, 124, a, 190, tone, { wait: i * 90 }); });
const grid = (p, x, y, t, vals, tone, more) => ({ [`${p}b`]: box(x, y, 112, 90, t, tone, more), ...each(`${p}v`, [0, 1, 2, 3], i => tile(x + 12 + (i % 2) * 46, y + 26 + (i >> 1) * 28, 42, 24, `${vals[i]}`, tone, { cls: 'data', ...more })) });
const TIME = ['年 year', '季度 quarter', '月 month'];

export const n15 = {
  cover: [1, '4 66 352 180'],
  frames: [
    { say: '销售额按**城市**来看，有 4 个数。', en: 'sales per **city**', draw: city(194) },
    { say: '同一国的加起来，只剩 2 个数。**越看越粗**，叫[l:上卷]。', en: '[l:roll-up]: **moving up** the hierarchy', draw: { ...city(194), ...merge(true, 'l'), ...land(74), t: label(180, 48, '城市 → 国家', 'l', { cls: 'big' }) } },
    { say: '反过来，再拆开看每个城市。**越看越细**，叫[ok:下钻]。', en: '[ok:drill-down]: **moving down** the hierarchy', draw: { ...city(194), ...merge(false, 'ok'), ...land(74), t: label(180, 48, '国家 → 城市', 'ok', { cls: 'big' }) } },
    { say: '上卷还有一种：**少一个维度**。去掉分公司，两张表并成一张。', en: '[l:roll-up] by **dimensional reduction**', draw: { ...grid('p', 14, 50, '分公司 B1', [1, 2, 3, 4], 'a'), ...grid('q', 14, 164, '分公司 B2', [5, 6, 7, 8], 'b'), g1: arrow(132, 96, 208, 134, 'l'), g2: arrow(132, 208, 208, 168, 'l'), ...grid('s', 220, 106, '不分分公司', [6, 8, 10, 12], 'l', { wait: 300 }) } },
    { say: '把分公司**加回来**，看得又细了。所以也是[ok:下钻]。', en: '[ok:drill-down] by **dimensional introduction**', draw: { ...grid('p', 234, 50, '分公司 B1', [1, 2, 3, 4], 'a', { wait: 300 }), ...grid('q', 234, 164, '分公司 B2', [5, 6, 7, 8], 'b', { wait: 300 }), h1: arrow(140, 134, 226, 96, 'ok'), h2: arrow(140, 168, 226, 208, 'ok'), ...grid('s', 20, 106, '不分分公司', [6, 8, 10, 12], 'l') } },
    { say: '只看方向：往粗走是[l:上卷]，往细走是[ok:下钻]。季度 → 月，是下钻。', en: 'quarter → month = [ok:drill-down]', draw: { ...each('t', [0, 1, 2], i => tile(110, 44 + i * 82, 140, 44, TIME[i], '', { cls: 'word' })), u: arrow(84, 230, 84, 50, 'l'), ut: label(44, 140, '上卷\nroll-up', 'l'), d: arrow(276, 50, 276, 230, 'ok'), dt: label(318, 140, '下钻\ndrill-down', 'ok'), ...each('n', [0, 1], i => line(180, 88 + i * 82, 180, 126 + i * 82, 'dim')) } },
  ],
  after: 5, at: { 'q18.0': 1, 'q18.1': 4 },
};

// ---- 切片、切块、旋转 ----
const X = 44, Y = 112, whole = tone => cube('w', X, Y, [3, 3, 3], tone);
const dimName = { d1: label(X + 45, Y + 108, '城市', 'a'), d2: label(X - 22, Y + 45, '商品', 'b'), d3: text(X + 136, Y - 30, '季度', 'l') };
const PQ = ['Q1', 'Q2', 'Q3'], PC = ['Penang', 'KL'], PV = [[40, 35, 50], [60, 55, 70]];
const cellOf = (r, c, t, tone, cls = 'word') => tile(28 + c * 77, 74 + r * 40, 73, 36, t, tone, { cls });
const pivot = turned => ({ // 数字的 id 不变，换方向时一个个飞到新位置
  ...each('q', [0, 1, 2], i => (turned ? cellOf(i + 1, 0, PQ[i], 'l') : cellOf(0, i + 1, PQ[i], 'l'))), ...each('c', [0, 1], i => (turned ? cellOf(0, i + 1, PC[i], 'a') : cellOf(i + 1, 0, PC[i], 'a'))),
  ...Object.assign({}, ...[0, 1].map(r => each(`v${r}`, [0, 1, 2], c => (turned ? cellOf(c + 1, r + 1, `${PV[r][c]}`, '', 'data') : cellOf(r + 1, c + 1, `${PV[r][c]}`, '', 'data'))))),
});
const count = (i, what, n, name, tone) => ({ [`a${i}`]: tile(14, 52 + i * 70, 146, 44, what, '', { cls: 'word' }), [`g${i}`]: arrow(166, 74 + i * 70, 188, 74 + i * 70, 'dim'), [`n${i}`]: label(228, 75 + i * 70, `${n} 个维度`, tone), [`h${i}`]: arrow(268, 74 + i * 70, 288, 74 + i * 70, 'dim'), [`m${i}`]: label(320, 75 + i * 70, name, tone, { cls: 'big' }) });

export const n16 = {
  cover: [2, '14 64 336 162'],
  frames: [
    { say: '一个立方体，三个维度：[a:城市]、[b:商品]、[l:季度]。', en: 'a cube of location, item and time', draw: { ...whole(''), ...dimName } },
    { say: '[l:切片]：只在**一个**维度上挑。比如只看 Q1。', en: '[l:slice]: selects on **one dimension**', draw: { ...whole('dim'), ...dimName, g: arrow(182, 150, 216, 150, 'l'), ...cube('s', 228, Y, [3, 3, 1], 'l'), t: label(278, Y + 108, '只看 Q1', 'l') } },
    { say: '[ok:切块]：**两个或更多**维度上都挑。两个城市，而且两个季度。', en: '[ok:dice]: selects on **two or more dimensions**', draw: { ...whole('dim'), ...dimName, g: arrow(182, 150, 216, 150, 'ok'), ...cube('t', 234, Y, [2, 3, 2], 'ok'), t: label(270, Y + 108, '2 个城市 + 2 个季度', 'ok') } },
    { say: '数的是几个**维度**，不是几个值。', en: 'count the **dimensions**, not the values', draw: { ...count(0, '只看 Q1', 1, 'slice', 'l'), ...count(1, '看 Q1 或 Q2', 1, 'slice', 'l'), ...count(2, '2 个城市 + Q1', 2, 'dice', 'ok') } },
    { say: '再看**旋转**。现在[a:城市]在左边，[l:季度]在上面。', en: 'before the **pivot**', draw: pivot(false) },
    { say: '转个方向：[l:季度]到左边，[a:城市]到上面。**数字一个没变**。', en: '**pivot**: **rotates** the view of the **same data**', draw: pivot(true) },
  ],
  after: 3, at: { 'q20.0': 1, 'q20.1': 2, q21: 5 },
};
