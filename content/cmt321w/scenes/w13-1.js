// 第 13 周 ①：数据立方体和它的操作
import { box, tile, text, label, arrow, line, disc, code, each } from '../../../assets/draw.js';
import { cube, blank, W, BIG, seq, cue, pair } from './parts.js';
const D = { cls: 'data' };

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

// ---- 商业智能 ----
const dwBox = (tone = '', t = '数据仓库') => ({ dw: box(40, 170, 280, 84, t, tone), ...blank('w', 60, 200, 2, 6, () => tone, { w: 40, h: 20 }) });
export const n01 = {
  cover: [3, '10 20 340 250'],
  frames: [
    { say: '数据仓库越来越多，大家想要**分析能力更强**的工具。', en: 'users want more powerful **analytical** tools', draw: { ...dwBox(), u: disc(110, 76, 24, 'Aina', 'l'), g: arrow(110, 166, 110, 106, 'l'), t: text(146, 76, '想分析得更深', 'l', BIG) } },
    { say: '[a:OLAP] 和[b:数据挖掘]，给用户的东西**不一样**。', en: 'they offer the user **different things**', draw: { ...pair('OLAP', '数据挖掘 data mining', 'a', 'b', { y: 50, h: 180 }), ...cube('k', 48, 122, [3, 3, 3], 'a', { u: 24, e: 10 }), ...each('p', seq(14), i => disc([210, 232, 256, 222, 246, 270, 300, 322, 312, 288, 330, 214, 318, 262][i], [110, 98, 116, 132, 146, 134, 170, 158, 190, 196, 184, 190, 110, 202][i], 5, '', i < 6 ? 'b' : 'dim')) } },
    { say: '所以两个**互补**，一起用。[bad:不是]谁代替谁。', en: '**complementary**: they do not replace each other', draw: { a: tile(20, 70, 110, 50, 'OLAP', 'a', W), p: label(148, 96, '+', '', BIG), b: tile(166, 70, 110, 50, '数据挖掘', 'b', W), t: text(290, 95, '互补 ✓', 'ok', BIG), c: tile(20, 180, 110, 50, 'OLAP', 'dim', W), g: arrow(134, 205, 162, 205, 'bad'), d: tile(166, 180, 110, 50, '数据挖掘', 'dim', W), t2: text(290, 205, '代替 ✕', 'bad', BIG) } },
    { say: '数据仓库加上这些工具，合起来叫**商业智能 BI**。', en: 'data warehouse + tools = **Business Intelligence (BI)**', draw: { bi: box(16, 26, 328, 240, '商业智能 Business Intelligence', 'l'), a: tile(40, 70, 130, 56, 'OLAP', 'a', W), b: tile(190, 70, 130, 56, '数据挖掘', 'b', W), g1: line(105, 130, 105, 166, 'dim'), g2: line(255, 130, 255, 166, 'dim'), ...dwBox('', '数据仓库，或者几个数据集市') } },
    { say: '看词认。', en: '**complementary**, not competing', draw: cue([['complementary', '互相补充', 'OLAP and data mining', 'ok'], ['warehouse\n+ OLAP + mining', '商业智能', 'Business Intelligence']], { w: 128 }) },
  ],
  after: 3, at: { q01: 2, q02: 3 },
};

// ---- 谁、什么、为什么 ----
const QV = [40, 45, 70, 42], bars = (tone, shown = true) => ({ ax: line(50, 226, 310, 226, 'dim'), ...each('b', seq(4), i => tile(66 + i * 62, 226 - QV[i] * 2, 42, QV[i] * 2, '', tone(i))), ...each('q', seq(4), i => label(87 + i * 62, 246, `Q${i + 1}`, tone(i))), ...(shown ? { v: label(211, 72, '70', 'a', BIG) } : {}) });
const ASK = ['who 谁？', 'what 什么？', 'why 为什么？'];
export const n02 = {
  cover: [2, '44 50 276 206'],
  frames: [
    { say: '普通的[a:报表、查询工具]，容易答“**谁、什么**”。', en: '[a:reporting and query] tools: **who** and **what**', draw: { t: tile(14, 112, 136, 60, '报表、查询工具', 'a', W), ...each('g', seq(2), i => arrow(154, 134 + i * 18, 202, 104 + i * 78, 'a')), ...each('k', seq(2), i => tile(210, 80 + i * 80, 136, 46, ASK[i], 'ok', W)) } },
    { say: '比如：第三季度一共收入**多少**？查出来就是答案。', en: '**what** was the total revenue in Q3?', draw: bars(i => (i === 2 ? 'a' : 'dim')) },
    { say: '那**为什么**第三季度比别的季度[l:高]？', en: '**why** was Q3 revenue **higher**?', draw: { ...bars(i => (i === 2 ? 'l' : ''), false), t: label(211, 68, '为什么？', 'l', BIG) } },
    { say: '答“为什么”，要用 [l:OLAP]。', en: '[l:OLAP] can also answer **why**', draw: { h1: label(178, 56, '通用工具', 'a', BIG), h2: label(288, 56, 'OLAP', 'l', BIG), ...each('k', seq(3), i => tile(14, 78 + i * 56, 106, 46, ASK[i], i === 2 ? 'l' : '', W)), ...each('m', seq(3), i => tile(128, 78 + i * 56, 100, 46, i === 2 ? '✕' : '✓', i === 2 ? 'bad' : 'ok', W)), ...each('n', seq(3), i => tile(238, 78 + i * 56, 100, 46, '✓', 'ok', W)) } },
    { say: '关系 DBMS 本来是为 **OLTP** 做的：交易很多，每笔**比较简单**。', en: 'built for **OLTP**: many, relatively **simple** transactions', draw: { ...each('t', seq(6), i => tile(14 + (i % 2) * 74, 66 + (i >> 1) * 52, 66, 40, ['存 50', '取 20', '存 10', '买票', '付款', '取 80'][i], '', { ...W, wait: i * 120 })), g: arrow(166, 138, 214, 138, 'a'), d: tile(222, 100, 124, 76, '关系 DBMS\n每笔都很快', 'a', W) } },
    { say: '复杂的问题答不答得了，要看用什么**访问工具**。', en: 'it depends on the **access tools**', draw: { d: tile(110, 210, 140, 46, '同一个数据库', '', W), a: tile(30, 122, 130, 46, '通用工具', 'a', W), b: tile(200, 122, 130, 46, 'OLAP', 'l', W), g1: arrow(150, 206, 105, 172, 'dim'), g2: arrow(210, 206, 255, 172, 'dim'), h1: arrow(95, 118, 95, 88, 'a'), h2: arrow(265, 118, 265, 88, 'l'), t1: label(95, 70, 'who、what', 'a', BIG), t2: label(265, 70, 'who、what、why', 'l', BIG) } },
  ],
  after: 3, at: { q03: 3 },
};

// ---- OLAP 的定义 ----
const TX = [12, 40, 7, 25, 18, 33, 9, 51, 14, 26, 8, 30, 45, 11, 22, 6, 19, 37, 28, 10, 16, 42, 5, 21];
const raw = (x, tone, w = 40) => each('t', seq(24), i => tile(x + (i % 4) * (w + 2), 66 + (i / 4 | 0) * 28, w, 25, `${TX[i]}`, tone, D));
const SUMS = [0, 1, 2, 3].map(q => TX.reduce((n, v, i) => (i % 4 === q ? n + v : n), 0));
const oCube = (x, y, tone, u = 30) => cube('k', x, y, [3, 3, 3], tone, { u, e: u * 0.42 });
export const n03 = {
  cover: [2, '70 60 240 170'],
  frames: [
    { say: '数据本来是一笔一笔的交易，**非常多**。', en: 'a lot of single **transactions**', draw: raw(98, '') },
    { say: 'OLAP 看的是[l:汇总过的]数，不是一笔一笔。', en: '[l:aggregated data], not single transactions', draw: { ...raw(8, 'dim'), g: arrow(182, 148, 214, 148, 'l'), ...each('s', seq(4), i => tile(224, 66 + i * 42, 122, 36, `Q${i + 1}：${SUMS[i]}`, 'l', { ...W, wait: i * 150 })) } },
    { say: '而且摆成**多维**的：城市、类型、季度，从哪边看都行。', en: 'a **multidimensional view** of the data', draw: { ...cube('k', 118, 110, [3, 3, 3], 'l', { u: 36, e: 15 }), ...axes(118, 110, 108, 108) } },
    { say: '可以动态地对它做三件事：**综合、分析、合并**。', en: 'dynamic **synthesis**, **analysis** and **consolidation**', draw: { ...oCube(130, 62, 'l', 28), ...each('v', seq(3), i => tile(8 + i * 118, 196, 108, 50, ['综合\nsynthesis', '分析\nanalysis', '合并\nconsolidation'][i], 'ok', W)), ...each('g', seq(3), i => arrow([140, 178, 214][i], 154, [66, 180, 296][i], 190, 'dim')) } },
    { say: '用户**很快**就拿到信息，还能答“**为什么**”。', en: '**quick access** to information; answers **why**', draw: { ...oCube(24, 118, 'l'), g: arrow(162, 154, 232, 154, 'ok'), t: label(196, 134, '很快', 'ok', BIG), u: disc(268, 154, 28, 'Wei', ''), w: tile(218, 74, 100, 38, '为什么？', 'l', W) } },
    { say: '定义里的词，看词认。', en: 'keywords in the **definition**', draw: cue([['synthesis', '综合', 'put together'], ['consolidation', '合并', 'add up'], ['aggregated', '汇总过的', 'not single transactions'], ['multidimensional', '多维的', 'many dimensions']], { w: 128 }) },
  ],
  after: 5, at: { q04: 1 },
};

// ---- 三个关键特性 ----
const F3 = ['① 多维视图\nmultidimensional views', '② 复杂计算\ncomplex calculations', '③ 时间智能\ntime intelligence'];
export const n06 = {
  cover: [1, '30 60 300 190'],
  frames: [
    { say: '不管哪个部门用 OLAP，都要有**三样**。', en: 'all OLAP applications need **three key features**', draw: { ...each('d', seq(4), i => tile(8 + i * 88, 50, 80, 40, ['财务', '销售', '市场', '制造'][i], '', W)), ...each('g', seq(4), i => arrow(48 + i * 88, 94, [130, 164, 196, 230][i], 128, 'dim')), o: tile(120, 134, 120, 40, 'OLAP', 'l', W), ...each('h', seq(3), i => arrow([140, 180, 220][i], 178, [68, 180, 292][i], 208, 'l')), ...each('f', seq(3), i => tile(18 + i * 112, 214, 100, 44, `${'①②③'[i]} ？`, 'l', W)) } },
    { say: '① [l:多维视图]：从多个角度看数据。', en: '① [l:multidimensional views] of data', draw: { ...cube('k', 118, 110, [3, 3, 3], 'l', { u: 36, e: 15 }), ...axes(118, 110, 108, 108) } },
    { say: '② [b:复杂计算]：比如算**销售预测**。', en: '② support for [b:complex calculations]', draw: { ax: line(40, 226, 320, 226, 'dim'), ...each('b', seq(4), i => tile(60 + i * 64, 226 - [60, 80, 96, 120][i], 44, [60, 80, 96, 120][i], i === 3 ? '？' : '', i === 3 ? 'b' : '', W)), ...each('q', seq(4), i => label(82 + i * 64, 246, ['1 月', '2 月', '3 月', '4 月'][i], i === 3 ? 'b' : '')), t: label(274, 86, '预测', 'b', BIG) } },
    { say: '③ [ok:时间智能]：能比较**不同的时间段**。', en: '③ [ok:time intelligence]: **compare periods of time**', draw: { ax: line(60, 226, 300, 226, 'dim'), b0: tile(90, 146, 60, 80, '', ''), b1: tile(210, 106, 60, 120, '', 'ok'), q0: label(120, 246, '去年 5 月'), q1: label(240, 246, '今年 5 月', 'ok'), g: arrow(156, 142, 204, 112, 'ok') } },
    { say: '只有这三个。**事务处理、加密**听着重要，但[bad:不是]。', en: '[bad:NOT] a key feature: transactions, encryption', draw: { ...each('f', seq(3), i => tile(20, 24 + i * 50, 220, 44, F3[i], 'ok', W)), ...each('y', seq(3), i => text(262, 46 + i * 50, '✓', 'ok', BIG)), ...each('x', seq(2), i => tile(20, 182 + i * 48, 220, 40, ['事务处理得很多', '数据加密'][i], 'bad', W)), ...each('z', seq(2), i => text(262, 202 + i * 48, '✕ 不算', 'bad', BIG)) } },
    { say: '三个特性，看词认。', en: 'match the **keyword** to the feature', draw: cue([['many dimensions', '① 多维视图', 'multidimensional views'], ['sales forecasting', '② 复杂计算', 'complex calculations', 'b'], ['compare periods', '③ 时间智能', 'time intelligence', 'ok']], { w: 128 }) },
  ],
  after: 5, at: { q07: 4 },
};

// ---- 多维视图：每个维度一样对待 ----
const V5 = ['类型', '位置', '分公司', '员工', '时间'];
const speed = (len, tone, word) => ({ ...each('d', seq(5), i => tile(20, 40 + i * 46, 90, 36, V5[i], tone(i) === 'bad' ? 'bad' : 'b', W)), ...each('s', seq(5), i => tile(122, 48 + i * 46, len(i), 20, '', tone(i))), ...each('w', seq(5), i => text(130 + len(i), 58 + i * 46, word(i), tone(i))) });
export const n07 = {
  cover: [1, '14 32 240 240'],
  frames: [
    { say: '同一份卖房数据，可以按 **5 个维度**来看。', en: 'one set of data, **five dimensions**', draw: { c: tile(125, 128, 110, 46, '卖房数据', 'a', W), ...each('d', seq(5), i => tile([20, 135, 250, 60, 210][i], [50, 40, 50, 220, 220][i], 90, 36, V5[i], 'b', W)), ...each('g', seq(5), i => line([88, 180, 272, 116, 244][i], [88, 78, 88, 218, 218][i], [130, 180, 230, 155, 205][i], [126, 126, 126, 176, 176][i], 'dim')) } },
    { say: '底层设计要**一视同仁**：每个维度一样对待。', en: '**treat all dimensions equally**', draw: speed(() => 60, () => 'ok', () => '一样快') },
    { say: '不能查时间很快，一查[bad:位置]就很慢。', en: 'no dimension should be **slower** or more limited', draw: speed(i => (i === 1 ? 170 : 60), i => (i === 1 ? 'bad' : 'dim'), i => (i === 1 ? '慢 ✕' : '')) },
    { say: '看到哪一层**汇总**也一样方便：年、季度、月都行。', en: '**any dimension**, **any level of aggregation**', draw: { ...each('t', seq(3), i => tile(60, 62 + i * 64, 150, 46, TIME[i], 'b', W)), ...each('y', seq(3), i => text(226, 85 + i * 64, '一样方便 ✓', 'ok', BIG)), ...each('n', seq(2), i => line(135, 110 + i * 64, 135, 124 + i * 64, 'dim')) } },
    { say: '难写的**查询语法**，系统替用户[l:藏起来]。', en: '[l:hide] the complex **query syntax**', draw: { u: disc(40, 150, 26, 'Aina', ''), g: arrow(72, 150, 96, 150, ''), q: tile(102, 128, 88, 44, '按城市看', 'ok', W), g2: arrow(194, 150, 214, 150, 'dim'), s: box(220, 84, 130, 132, '系统里面', 'l'), ...each('c', seq(4), i => code(232, 120 + i * 24, ['SELECT …', 'FROM …', 'JOIN …', 'GROUP BY …'][i], 'dim')) } },
    { say: '看词认。', en: 'a **core requirement** for a realistic model', draw: cue([['equally', '每个维度一样对待', 'treat all dimensions', 'ok'], ['hide', '藏的是查询语法', 'complex query syntax'], ['consistent', '响应时间要稳定', 'response times', 'a'], ['core requirement', '多维视图', 'multidimensional view', 'b']], { w: 128 }) },
  ],
  after: 5, at: { q08: 1, q09: 4 },
};

// ---- 时间智能 ----
const months = (last, now) => ({ y0: text(6, 125, '去年', '', BIG), y1: text(6, 181, '今年', '', BIG), ...each('a', seq(12), i => tile(48 + i * 26, 108, 24, 34, `${i + 1}`, last(i), W)), ...each('b', seq(12), i => tile(48 + i * 26, 164, 24, 34, `${i + 1}`, now(i), W)) });
const only = (...k) => i => (k.includes(i) ? 'l' : 'dim');
const none = () => 'dim';
export const n09 = {
  cover: [2, '0 96 360 112'],
  frames: [
    { say: '五月卖了 90。算好还是不好？光看一个数**说不出来**。', en: 'is 90 **good or bad**?', draw: { a: tile(80, 110, 110, 70, '5 月\n90', 'l', W), t: text(210, 146, '好？不好？', '', BIG) } },
    { say: '和**上个月**比：从 70 到 90，[ok:涨了]。', en: 'compare with **last month**', draw: { ...months(none, only(3, 4)), g: arrow(138, 218, 166, 218, 'ok'), t0: label(118, 218, '70', '', BIG), t1: label(186, 218, '90', 'ok', BIG) } },
    { say: '和**去年同一个月**比。一段和另一段比，叫同期、环比比较。', en: '**period-over-period**: one period vs **another period**', draw: { ...months(only(4), only(4)), g: line(164, 144, 164, 162, 'l'), t: label(180, 76, '去年 5 月 ↔ 今年 5 月', 'l', BIG) } },
    { say: '从**年初**加到现在：[l:年初至今]。', en: '[l:year-to-date]: **from the start of the year until now**', draw: { ...months(none, only(0, 1, 2, 3, 4)), g: arrow(50, 212, 174, 212, 'l'), t: label(112, 234, '1–5 月合计', 'l', BIG) } },
    { say: '这些**时间上的比较**都好做，就叫[l:时间智能]。', en: '[l:time intelligence]: easy to **compare over time**', draw: { b: box(30, 34, 300, 226, '时间智能 time intelligence', 'l'), ...each('k', seq(4), i => tile(54, 70 + i * 46, 252, 38, ['这个月和上个月比', '这个月和去年同一个月比', '只看五月', '前五个月的合计'][i], '', W)) } },
    { say: '别按字面猜：不是系统[bad:很快]，也不是[bad:人工智能]。', en: 'not speed, not **artificial intelligence**', draw: { a: tile(20, 60, 180, 46, '方便做时间上的比较', 'ok', W), a2: text(220, 83, '✓', 'ok', BIG), b: tile(20, 130, 180, 46, '系统跑得快', 'bad', W), b2: text(220, 153, '✕', 'bad', BIG), c: tile(20, 200, 180, 46, '人工智能 AI', 'bad', W), c2: text(220, 223, '✕', 'bad', BIG) } },
  ],
  after: 4, at: { 'q11.0': 2, 'q11.1': 3 },
};

// ---- 表、矩阵、立方体 ----
const RC = ['Penang', 'KL', 'Ipoh'], RV = [40, 35, 60, 55, 20, 25]; // 每个城市两个季度
const relT = (tone = () => '') => ({ ...each('h', seq(3), i => tile([50, 142, 224][i], 34, [92, 82, 92][i], 30, ['城市', '季度', '收入'][i], i < 2 ? 'b' : 'a', W)), ...each('c', seq(6), r => tile(50, 64 + r * 32, 92, 32, RC[r >> 1], tone(r), W)), ...each('q', seq(6), r => tile(142, 64 + r * 32, 82, 32, `Q${r % 2 + 1}`, tone(-1), W)), ...each('v', seq(6), r => tile(224, 64 + r * 32, 92, 32, `${RV[r]}`, tone(-1), D)) });
const matrix = () => ({ ...each('mc', seq(3), i => tile(108 + i * 78, 88, 74, 40, RC[i], 'b', W)), ...each('mq', seq(2), i => tile(28, 132 + i * 50, 76, 46, `Q${i + 1}`, 'b', W)), ...each('v', seq(6), r => tile(108 + (r >> 1) * 78, 132 + (r % 2) * 50, 74, 46, `${RV[r]}`, 'a', D)), t: label(225, 70, '城市 →', 'b'), t2: label(66, 108, '季度 ↓', 'b') });
const fields = (y, names, out, id) => ({ ...each(`${id}f`, seq(names.length), i => tile(8 + i * 58, y, 54, 40, names[i], i === names.length - 1 ? 'a' : 'b', W)), [`${id}g`]: arrow(12 + names.length * 58, y + 20, 262, y + 20, 'dim'), [`${id}o`]: text(270, y + 20, out, 'l', BIG), [`${id}d`]: label(8 + (names.length - 1) * 29, y + 58, `${names.length - 1} 个维度`, 'b'), [`${id}a`]: label(35 + (names.length - 1) * 58, y + 58, '1 个事实', 'a') });
export const n10 = {
  cover: [2, '22 60 316 180'],
  frames: [
    { say: '**关系表**：一行写一个城市、一个季度、一个收入。', en: '**relational table**: one row per city and quarter', draw: relT() },
    { say: '同一个城市要[bad:写好几遍]。', en: 'values **repeat** in many rows', draw: relT(r => (r < 0 ? 'dim' : 'bad')) },
    { say: '换成[l:二维矩阵]：横着城市，竖着季度，格子里是收入。', en: '[l:two-dimensional matrix]: revenue in each cell', draw: matrix() },
    { say: '再加一个维度，**类型**。这时候适合用[l:立方体]。', en: 'one more dimension: a [l:data cube]', draw: { ...cube('k', 118, 110, [3, 3, 3], 'l', { u: 36, e: 15 }), ...axes(118, 110, 108, 108) } },
    { say: '数一数：表有 **3 个字段**，就是 [b:2 个维度]加 [a:1 个事实]。', en: '**three** fields = [b:2 dimensions] + [a:1 fact]', draw: fields(120, ['城市', '季度', '收入'], '矩阵', 'x') },
    { say: '**4 个字段**，是 [b:3 个维度]，不是 4 个。维度要**少一个**。', en: '**four** fields = [b:3 dimensions] + [a:1 fact]', draw: { ...fields(70, ['城市', '季度', '收入'], '矩阵', 'x'), ...fields(180, ['类型', '城市', '季度', '收入'], '立方体', 'y') } },
  ],
  after: 5, at: { 'q12.0': 2, 'q12.1': 5 },
};

// ---- 一个格子 ----
const U = 40, QX = 96, QY = 96, face = (r, c, tone, t = '') => tile(QX + c * U, QY + r * U, U, U, t, tone, D);
const cubeNames = (c, r, q) => ({ ...each('nc', seq(3), i => label(QX + 20 + i * U, QY + 138, ['Penang', 'KL', 'Ipoh'][i], c ? (i ? 'dim' : 'a') : '')), ...each('nr', seq(3), i => label(QX - 34, QY + 20 + i * U, ['House', 'Flat', 'Shop'][i], r ? (i === 1 ? 'b' : 'dim') : '')), ...each('nq', seq(3), i => label(QX - 9 + i * 17, QY - 9 - i * 17, `Q${i + 1}`, q ? (i ? 'dim' : 'l') : '')) });
const bigCube = tone => cube('k', QX, QY, [3, 3, 3], tone, { u: U, e: 17 });
const find = (y, n, t, id) => ({ [`${id}t`]: text(14, y + 16, t, '', BIG), ...each(`${id}v`, seq(n), i => tile(74 + i * 32, y, 28, 32, n === 5 && i === 3 ? '…' : '', 'b', W)), [`${id}g`]: arrow(82 + n * 32, y + 16, 270, y + 16, 'dim'), [`${id}c`]: tile(280, y - 4, 60, 40, '1 格', 'l', W) });
export const n11 = {
  cover: [3, '50 40 240 205'],
  frames: [
    { say: '立方体是一个个**格子**拼成的。怎么找到其中一个？', en: 'a cube is made of **cells**', draw: { ...bigCube(''), ...cubeNames() } },
    { say: '先定城市：[a:Penang]。', en: 'one value from **city**', draw: { ...bigCube('dim'), ...each('c', seq(3), r => face(r, 0, 'a')), ...cubeNames(1) } },
    { say: '再定类型：[b:Flat]。', en: 'one value from **type**', draw: { ...bigCube('dim'), ...each('c', [0, 2], r => face(r, 0, 'a')), ...each('r', [1, 2], c => face(1, c, 'b')), x: face(1, 0, 'l'), ...cubeNames(1, 1) } },
    { say: '再定季度：[l:Q1]。三个值**交叉**在一个格子上。', en: 'the **intersection** of one value from **each dimension**', draw: { ...bigCube('dim'), x: face(1, 0, 'l', '90'), ...cubeNames(1, 1, 1) } },
    { say: '格子里放的是[ok:事实]：这份收入，90。', en: 'the cell holds a [ok:fact]', draw: { ...each('k', seq(3), i => tile(10, 66 + i * 58, 150, 44, ['city = Penang', 'type = Flat', 'quarter = Q1'][i], 'abl'[i], W)), ...each('g', seq(3), i => arrow(166, 88 + i * 58, 216, [126, 146, 166][i], 'dim')), x: tile(224, 102, 100, 88, '收入\n90', 'ok', W) } },
    { say: '名字叫立方体，可不只三维。它是 [l:n 维]的。', en: 'a data cube is [l:n-dimensional]', draw: { ...find(66, 3, '3 维', 'x'), ...find(136, 4, '4 维', 'y'), ...find(206, 5, 'n 维', 'z') } },
  ],
  after: 4, at: { q13: 4 },
};

// ---- 立方体的格 ----
const D1 = ['时间', '位置', '类型', '分公司'], S1 = ['时', '位', '型', '分'];
const LV = [[[]], [[0], [1], [2], [3]], [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]], [[0, 1, 2, 3]]];
const LW = [96, 60, 44, 64, 110], LG = [0, 12, 5, 10, 0], LY = l => 16 + l * 56;
const lx = (l, i) => 182 - (LV[l].length * LW[l] + (LV[l].length - 1) * LG[l]) / 2 + i * (LW[l] + LG[l]);
const nameOf = (l, s) => (l === 0 ? '全部 all' : l === 1 ? D1[s[0]] : s.map(k => S1[k]).join('·'));
const lattice = (on = () => 'dim') => Object.assign({}, ...LV.map((set, l) => ({
  [`L${l}`]: text(6, LY(l) + 17, `${l}-D`, on(l), BIG), [`N${l}`]: text(338, LY(l) + 17, `${set.length}`, on(l), BIG),
  ...each(`n${l}_`, seq(set.length), i => tile(lx(l, i), LY(l), LW[l], 34, nameOf(l, set[i]), on(l), W)),
  ...(l ? Object.assign({}, ...set.map((s, i) => each(`g${l}_${i}_`, seq(LV[l - 1].length).filter(j => LV[l - 1][j].every(k => s.includes(k))), j => line(lx(l - 1, j) + LW[l - 1] / 2, LY(l - 1) + 34, lx(l, i) + LW[l] / 2, LY(l), 'dim')))) : {}),
})));
export const n13 = {
  cover: [5, '0 8 360 276'],
  frames: [
    { say: '卖房数据有 [b:4 个维度]：时间、位置、类型、分公司。', en: '**four** dimensions', draw: each('p', seq(4), i => tile(8 + i * 88, 116, 80, 46, D1[i], 'b', W)) },
    { say: '只挑**一部分**维度来汇总，得到的就是一个 [l:cuboid]。', en: '[l:cuboid]: summarized over a **subset** of the dimensions', draw: { ...each('p', seq(4), i => tile(8 + i * 88, 40, 80, 46, D1[i], i < 2 ? 'l' : 'dim', W)), g1: arrow(48, 90, 150, 130, 'l'), g2: arrow(136, 90, 176, 130, 'l'), ...blank('m', 120, 138, 3, 4, () => 'l', { w: 30, h: 26 }), t: label(180, 236, '按时间、位置汇总', 'l', BIG) } },
    { say: '一个维度都不用：全加成**一个数**。最粗，在[l:最高层]。', en: '**0-D**: the [l:highest level], one number', draw: lattice(l => (l === 0 ? 'l' : 'dim')) },
    { say: '一次用 1 个维度，有 **4** 个。一次用 2 个，有 [l:6] 个。', en: '1-D: **4** cuboids; 2-D: [l:6] cuboids', draw: lattice(l => (l === 1 ? 'b' : l === 2 ? 'l' : 'dim')) },
    { say: '一次用 3 个，有 **4** 个。4 个都用，只有 **1** 个。', en: '3-D: **4** cuboids; 4-D: **1** cuboid', draw: lattice(l => (l === 3 ? 'b' : l === 4 ? 'l' : 'dim')) },
    { say: '方向别反：[a:0 维]在最高层，最粗；[ok:4 维]在**最低层**，最细。', en: '[ok:4-D]: the **lowest level**, the **most detailed**', draw: lattice(l => (l === 0 ? 'a' : l === 4 ? 'ok' : 'dim')) },
    { say: '看词认。', en: 'more dimensions = **lower** level', draw: cue([['a subset of\nthe dimensions', '一个 cuboid', 'summarized data'], ['highest level', '0 维，最粗', '0-D: one number', 'a'], ['lowest level', '4 维，最细', '4-D: most detailed', 'ok']], { w: 124 }) },
  ],
  after: 5, at: { 'q15.0': 5, 'q15.1': 3, q16: 1 },
};

// ---- 维度层次 ----
const PL = ['国家 country', '地区 region', '城市 city', '区 area', '邮编 zipCode'], PWD = [110, 150, 190, 230, 270];
const ladder = tone => ({ ...each('p', seq(5), i => tile(180 - PWD[i] / 2, 24 + i * 50, PWD[i], 38, PL[i], tone(i), W)), ...each('u', seq(4), i => line(180, 62 + i * 50, 180, 74 + i * 50, 'dim')) });
const paths = (l, r) => ({ y: tile(130, 24, 100, 42, '年 year', l === r || l === 'a' ? 'l' : l && r ? 'l' : '', W), d: tile(130, 222, 100, 42, '日 day', 'l', W), a0: tile(20, 154, 124, 42, '月 month', l, W), a1: tile(20, 92, 124, 42, '季度 quarter', l, W), b0: tile(216, 154, 124, 42, '周 week', r, W), b1: tile(216, 92, 124, 42, '季节 season', r, W), g0: arrow(144, 220, 96, 200, l), g1: arrow(82, 152, 82, 138, l), g2: arrow(96, 90, 144, 70, l), h0: arrow(216, 220, 264, 200, r), h1: arrow(278, 152, 278, 138, r), h2: arrow(264, 90, 216, 70, r) });
export const n14 = {
  cover: [6, '12 16 336 256'],
  frames: [
    { say: '位置这个维度，里面还**分层**。最细的是邮编。', en: 'the lowest level: **zipCode**', draw: ladder(i => (i === 4 ? 'l' : 'dim')) },
    { say: '每个**低层**的值，都能[l:对应]到一个**高层**的值。', en: 'it [l:maps] **lower-level** to **higher-level** concepts', draw: { ...each('z', seq(4), i => tile(14 + i * 84, 196, 80, 40, ['10000', '10050', '10400', '11900'][i], 'b', W)), ...each('a', seq(2), i => tile(40 + i * 168, 120, 112, 40, ['George Town', 'Bayan Lepas'][i], 'a', W)), c: tile(124, 48, 112, 40, 'Penang', 'l', W), ...each('g', seq(4), i => arrow(54 + i * 84, 192, [80, 96, 112, 264][i], 164, 'dim')), h0: arrow(96, 116, 160, 92, 'dim'), h1: arrow(264, 116, 200, 92, 'dim') } },
    { say: '一层比一层粗：邮编 → 区 → 城市 → 地区 → 国家。', en: 'zipCode → area → city → region → country', draw: ladder(() => 'l') },
    { say: '[b:区]的上一层，紧挨着的是[l:城市]。', en: 'directly above [b:area]: [l:city]', draw: ladder(i => (i === 3 ? 'b' : i === 2 ? 'l' : 'dim')) },
    { say: '时间有**两条路**。第一条：日 → 月 → 季度 → 年。', en: '[a:day → month → quarter → year]', draw: paths('a', 'dim') },
    { say: '第二条：日 → 周 → 季节 → 年。', en: '[b:day → week → season → year]', draw: paths('dim', 'b') },
    { say: '两条都从日到年。所以一个维度**不一定只有一条**层次。', en: 'one dimension can have **more than one hierarchy**', draw: paths('a', 'b') },
  ],
  after: 6, at: { 'q17.0': 6, 'q17.1': 3 },
};
