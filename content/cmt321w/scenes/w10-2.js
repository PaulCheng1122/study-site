// 第 10 周 ②：死锁、故障、查询优化
import { box, tile, text, label, code, arrow, line, disc, each, paint, shift } from '../../../assets/draw.js';

// ---- 全局等待图 ----
const NAME = ['T1', 'T2', 'T3'], TONE = ['a', 'b', 'l'];
const LX = [8, 128, 248];
const EDGE = [[2, 0], [0, 1], [1, 2]]; // S1 上 T3 等 T1，S2 上 T1 等 T2，S3 上 T2 等 T3
const locals = (y, tone) => Object.assign({}, ...EDGE.map(([f, t], i) => ({
  [`s${i}`]: box(LX[i], y, 104, 74, `S${i + 1}`, tone), [`f${i}`]: disc(LX[i] + 24, y + 46, 15, NAME[f], TONE[f]), [`t${i}`]: disc(LX[i] + 80, y + 46, 15, NAME[t], TONE[t]),
  [`e${i}`]: arrow(LX[i] + 41, y + 46, LX[i] + 63, y + 46, '', { wait: i * 120 }) })));
const P = [[180, 0], [252, 112], [108, 112]];
const ring = (y, tone = '') => {
  const o = {};
  EDGE.forEach(([f, t], i) => {
    const [x1, y1] = P[f], [x2, y2] = P[t], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    o[`g${i}`] = arrow(x1 + ux * 21, y + y1 + uy * 21, x2 - ux * 23, y + y2 - uy * 23, tone, { wait: [2, 0, 1][i] * 260 });
    o[`f${i}`] = disc(x1, y + y1, 18, NAME[f], TONE[f]);
    o[`t${i}`] = disc(x2, y + y2, 18, NAME[t], TONE[t]);
  });
  return o;
};

export const n03 = {
  cover: [4, '70 44 220 176'],
  frames: [
    { say: '谁在等谁，就从谁画一支箭头过去。这里是 [l:T3] 在等 [a:T1]。', en: '**wait-for graph (WFG)**', draw: { f0: disc(110, 130, 24, 'T3', 'l'), t0: disc(250, 130, 24, 'T1', 'a'), e0: arrow(138, 130, 221, 130), w: label(180, 112, '在等') } },
    { say: '三个站点各画各的，只画自己这里看得到的等待。', en: 'each site has its own **local WFG**', draw: locals(98) },
    { say: '单看每一张，都没有绕成圈，好像没事。', en: '**no cycle** in any local WFG', draw: { ...locals(98), ...each('ok', [0, 1, 2], i => label(LX[i] + 52, 196, '没有环', 'ok')) } },
    { say: '把三张图**合到一起**看看。', en: 'the **union** of all the local WFGs', draw: { ...ring(70), e1: text(92, 116, 'S1 画的', 'dim'), e2: text(226, 116, 'S2 画的', 'dim'), e3: label(180, 202, 'S3 画的', 'dim') } },
    { say: '顺着箭头走：T1 → T2 → T3，又回到 T1。[bad:绕成圈，就是死锁]。', en: 'a **cycle** means [bad:deadlock]', draw: { ...ring(70, 'bad'), dl: label(180, 146, '死锁', 'bad', { cls: 'big' }) } },
    { say: '所以只看本地的图**不够**，还要建一张**全局等待图**。', en: 'local WFGs are **not sufficient**; build a **global WFG**', draw: { ...locals(8, 'dim'), ...Object.fromEntries(Object.entries(ring(142, 'bad')).map(([k, n]) => [`z${k}`, n])), gl: text(22, 132, '合起来的全局图', 'bad') } },
  ],
  after: 5, at: { q01: 5, q03: 4, q04: 3 },
};

// ---- 4 种故障 ----
const SP = [[60, 60], [300, 60], [60, 220], [300, 220]];
const net = ({ down = [], cut = [], dim = false } = {}) => ({
  ...each('l', [0, 1, 2, 3].filter(i => !cut.includes(i)), i => { const [a, b] = [[0, 1], [0, 2], [1, 3], [2, 3]][i], [x1, y1] = SP[a], [x2, y2] = SP[b], v = x1 === x2; return line(v ? x1 : x1 + 34, v ? y1 + 24 : y1, v ? x2 : x2 - 34, v ? y2 - 24 : y2, dim ? 'dim' : ''); }),
  ...each('n', [0, 1, 2, 3], i => tile(SP[i][0] - 34, SP[i][1] - 24, 68, 48, `S${i + 1}`, down.includes(i) ? 'bad' : dim ? 'dim' : '', { cls: 'data' })),
});
const gapH = (y, id) => ({ [`${id}1`]: line(94, y, 164, y, 'bad'), [`${id}2`]: line(196, y, 266, y, 'bad'), [`${id}x`]: label(180, y, '✕', 'bad', { cls: 'big' }) });
const row = (i, en, zh, tone) => ({ [`k${i}`]: text(30, 46 + i * 62, `${'①②③④'[i]}`, tone, { cls: 'big' }), [`k${i}e`]: text(58, 38 + i * 62, en, tone, { cls: 'big' }), [`k${i}z`]: text(58, 58 + i * 62, zh, tone) });

export const n14 = {
  cover: [5, '10 20 340 240'],
  frames: [
    { say: '几个站点用线路连着。分布式系统会多出 4 种故障。', en: 'four failures **particular to distributed systems**', draw: net() },
    { say: '① **丢消息**：S1 发了，S2 没收到。', en: '① **loss of a message**', draw: { ...net(), msg: tile(152, 24, 56, 24, '消息', 'bad', { cls: 'word', from: { x: 96, y: 24 } }), msx: label(180, 84, '半路不见了', 'bad') } },
    { say: '这一种交给[l:数据通信部件]，上面的人不用操心。', en: 'handled **transparently** by the [l:Data Communication components]', draw: { ...net(), dc: tile(110, 40, 140, 40, 'Data\nCommunication', 'l', { cls: 'word' }), again: label(180, 100, '它自己处理好', 'l') } },
    { say: '② **线路坏**：两边的站点都好好的，中间的线断了。', en: '② **failure of a communication link**', draw: { ...net({ cut: [0] }), ...gapH(60, 'c') } },
    { say: '③ **站点坏**：线路没事，S4 自己停了。', en: '③ **failure of a site**', draw: { ...net({ down: [3] }), s4: label(300, 262, '停机', 'bad') } },
    { say: '④ **网络分割**：站点断成两拨，[a:这边]和[b:那边]互相说不上话。', en: '④ **network partitioning**: split into **two or more** parts',
      draw: { ...net({ cut: [0, 3] }), ...gapH(60, 'c'), ...gapH(220, 'd'), n0: tile(26, 36, 68, 48, 'S1', 'a', { cls: 'data' }), n2: tile(26, 196, 68, 48, 'S3', 'a', { cls: 'data' }), n1: tile(266, 36, 68, 48, 'S2', 'b', { cls: 'data' }), n3: tile(266, 196, 68, 48, 'S4', 'b', { cls: 'data' }) } },
    { say: '4 种放一起。只有第一种[l:有人透明地处理掉]，不用我们管。', en: 'only the **first type** is handled **transparently**',
      draw: { ...row(0, 'Loss of a message', '丢消息', 'l'), ...row(1, 'Failure of a communication link', '线路坏'), ...row(2, 'Failure of a site', '站点坏'), ...row(3, 'Network partitioning', '网络分割') } },
  ],
  after: 6, at: { q20: 2 },
};

// ---- 查询优化的 4 层：左边 4 层，右边是这条查询现在的样子 ----
const LAY = [['Query decomposition', '① 查询分解'], ['Data localisation', '② 数据本地化'], ['Global optimisation', '③ 全局优化'], ['Local optimisation', '④ 本地优化']];
const LY = i => 22 + i * 62 + (i === 3 ? 22 : 0);
const stack = (on, tones = {}) => ({
  ...each('b', [0, 1, 2, 3], i => tile(8, LY(i), 142, 44, `${LAY[i][1]}\n${LAY[i][0]}`, tones[i] ?? (i === on ? 'l' : 'dim'), { cls: 'word' })),
  ...each('v', [0, 1, 2], i => arrow(79, LY(i) + 46, 79, LY(i + 1) - 3, 'dim')),
});
const tree = (leaf, { y = 60 } = {}) => ({
  pi: tile(214, y, 84, 28, 'π name', '', {}), u1: line(256, y + 28, 256, y + 48), si: tile(196, y + 48, 120, 28, 'σ balance > 500'), u2: line(256, y + 76, 256, y + 98), ...leaf(y + 98),
});
const whole = y => ({ leaf: tile(208, y, 96, 30, 'Customer', 'l') });
const parts = y => ({ leaf: tile(240, y, 32, 28, '∪'), w1: line(248, y + 28, 206, y + 50, 'a'), w2: line(264, y + 28, 306, y + 50, 'b'), fa: tile(180, y + 50, 52, 30, 'F₁', 'a'), fb: tile(280, y + 50, 52, 30, 'F₂', 'b') });

export const n18 = {
  cover: [5, '0 10 360 268'],
  frames: [
    { say: '一条查询：谁的余额超过 500？它只写了 [l:Customer]，没管这张表切成了几块。', en: 'a query on [l:global relations]', draw: { q1: code(60, 110, 'SELECT name'), q2: code(60, 134, 'FROM Customer', 'l'), q3: code(60, 158, 'WHERE balance > 500') } },
    { say: '① **查询分解**：把查询画成一棵树，叶子还是[l:整张表]。', en: '**relational algebra tree (RAT)**, still on [l:global relations]', draw: { ...stack(0), ...tree(whole) } },
    { say: '② **数据本地化**：看数据怎么分布的，把叶子换成 [a:F₁] ∪ [b:F₂]。', en: 'the leaves become **reconstruction algorithms**', draw: { ...stack(1), ...tree(parts, { y: 40 }) } },
    { say: '③ **全局优化**：看**统计信息**，挑一个接近最好的执行计划。', en: '**statistical information** → a **near-optimal** plan',
      draw: { ...stack(2), fa: tile(176, 30, 74, 40, 'F₁\n900 行', 'a'), fb: tile(270, 30, 74, 40, 'F₂\n40 行', 'b'), st: text(176, 88, '统计信息：各有多少行'),
        p1: tile(176, 124, 168, 34, '计划 1：搬 F₁，900 行', 'dim', { cls: 'word' }), px: tile(176, 168, 168, 34, '计划 2：搬 F₂，40 行 ✓', 'l', { cls: 'word' }) } },
    { say: '④ **本地优化**：计划送到各站点，每个站点自己再优化一次。', en: 'each **local DBMS** does its own optimisation',
      draw: { ...stack(3), ctl: box(178, 22, 160, 62, '控制站点', 'l'), px: tile(190, 46, 136, 28, '执行计划', 'l', { cls: 'word' }), g1: arrow(224, 88, 212, 150, 'a'), g2: arrow(292, 88, 304, 150, 'b'), la: box(170, 156, 78, 84, 'S1', 'a'), lb: box(268, 156, 78, 84, 'S2', 'b'), ta: label(209, 206, '自己优化', 'a'), tb: label(307, 206, '自己优化', 'b') } },
    { say: '分清在哪做：[l:前三层在控制站点]，只有[b:最后一层]在各个本地站点。', en: '[l:control site]: layers 1–3; [b:each local site]: layer 4',
      draw: { ...stack(-1, ['l', 'l', 'l', 'b']), r1: line(162, 22, 162, 190, 'l'), r1t: text(174, 98, '控制站点', 'l', { cls: 'big' }), r1e: text(174, 118, 'control site', 'l'), r2: line(162, LY(3), 162, LY(3) + 44, 'b'), r2t: text(174, LY(3) + 13, '每个本地站点', 'b', { cls: 'big' }), r2e: text(174, LY(3) + 33, 'each local site', 'b') } },
    { say: '小心名字：data **local**isation 里有 local，可它在[l:控制站点]做。', en: 'data [bad:local]isation runs at the [l:control site]', draw: { ...stack(-1, ['dim', 'l', 'dim', 'dim']), wn: text(166, 98, '名字里有 local', 'bad'), wn2: text(166, 118, '在控制站点做', 'l', { cls: 'big' }) } },
  ],
  after: 5, at: { q23: 3, 'q23.1': 2, 'q23.2': 1 },
};
