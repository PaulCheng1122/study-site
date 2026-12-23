// 第 10 周 ②：死锁、故障、查询优化
import { box, tile, text, label, code, arrow, line, disc, each, paint, shift } from '../../../assets/draw.js';
import { W, BIG, seq, cue } from './parts.js';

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

// 从一个圆画到另一个圆的箭头，两头让出半径
const link = (x1, y1, x2, y2, r1, r2, tone, more) => { const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d; return arrow(x1 + ux * (r1 + 3), y1 + uy * (r1 + 3), x2 - ux * (r2 + 5), y2 - uy * (r2 + 5), tone, more); };

// ---- 集中式检测：上面一个 DDC，下面三个站点 ----
const ddc = (t = '', tone = 'l') => ({ dd: box(82, 8, 196, 76, 'DDC 死锁检测协调者', tone), dt: label(180, 56, t, tone) });
const toD = (tone, more = {}) => each('u', seq(3), i => arrow(LX[i] + 52, 194, 134 + i * 46, 92, tone, { wait: i * 140, ...more }));
const noT2 = o => ({ ...o, g1: { ...o.g1, tone: 'dim', cls: 'dash', k: 'line' }, g2: { ...o.g2, tone: 'dim', cls: 'dash', k: 'line' }, t1: { ...o.t1, tone: 'dim' }, f2: { ...o.f2, tone: 'dim' } });

export const n04 = {
  cover: [1, '0 0 360 290'],
  frames: [
    { say: '谁来拼全局的图？集中式：挑**一个站点**当 [l:DDC]。', en: '**a single site** is the **Deadlock Detection Coordinator (DDC)**', draw: { ...ddc('只有一个'), ...locals(204) } },
    { say: '每个锁管理器把自己的本地等待图，**定期**发给它。', en: 'each lock manager sends its local WFG **periodically**', draw: { ...ddc('收图'), ...locals(204), ...toD('l') } },
    { say: '为了少传，只发[l:变化]的部分，不用每次整张重发。', en: 'send **only the changes**', draw: { ...ddc('收变化'), ...paint(locals(204), 'dim', k => k !== 'e1'), u1: arrow(180, 194, 180, 92, 'l'), ch: tile(196, 130, 116, 30, '多了：T1 → T2', 'l', W) } },
    { say: 'DDC 把它们拼成一张**全局等待图**，也由它来维护。', en: '**construct and maintain the global WFG**', draw: { dd: box(60, 20, 240, 250, 'DDC 手里的全局图', 'l'), ...ring(92) } },
    { say: '图里有圈，DDC 就**必须打破每一个圈**。', en: 'it **must break each cycle**', draw: { dd: box(60, 20, 240, 250, 'DDC 手里的全局图', 'l'), ...ring(92, 'bad'), dl: label(180, 168, '死锁', 'bad', BIG) } },
    { say: '怎么打破？挑一个事务，让它**回滚并重启**。圈就断了。', en: '**rolled back and restarted**', draw: { dd: box(60, 20, 240, 250, 'DDC 手里的全局图', 'l'), ...noT2(ring(92)), rb: label(252, 244, 'T2：回滚，重启', 'b') } },
    { say: '挑中 [b:T2]，还要通知它涉及的**所有站点**：S2 和 S3。', en: '**all the sites involved** must be told', draw: { ...ddc('挑中 T2'), ...paint(locals(204), 'dim', k => k[1] === '0'), d1: arrow(180, 92, 180, 194, 'b'), d2: arrow(226, 92, 300, 194, 'b', { wait: 140 }) } },
    { say: '优点：**更容易实现**。缺点：**没那么可靠**。', en: '**easier implementation**, but [bad:less reliable]', draw: { a: tile(20, 100, 150, 66, '优点：容易实现\neasier', 'ok', W), b: tile(190, 100, 150, 66, '缺点：没那么可靠\nless reliable', 'bad', W) } },
  ],
  after: 7, at: { 'q05.0': 0, q06: 2, q07: 5, q08: 7 },
};

// ---- 层次式检测：一棵树。on：亮起来的节点 ----
const HX = [seq(8).map(i => 25 + i * 44), seq(4).map(i => 47 + i * 88), [91, 267], [179]], HY = [262, 192, 116, 40], HW = [38, 62, 84, 90];
const HN = [seq(8).map(i => `S${i + 1}`), ['DD12', 'DD34', 'DD56', 'DD78'], ['DD1234', 'DD5678'], ['DDD']];
const hier = (on = {}, { up = false } = {}) => Object.assign({}, ...seq(4).map(l => ({
  ...each(`h${l}`, seq(HX[l].length), i => tile(HX[l][i] - HW[l] / 2, HY[l] - 15, HW[l], 30, HN[l][i], on[HN[l][i]] ?? on.all ?? '', { cls: 'data' })),
  ...(l < 3 ? each(`w${l}`, seq(HX[l].length), i => { const x2 = HX[l + 1][i >> 1] + (i % 2 ? 8 : -8); return (up && !l ? arrow : line)(HX[l][i], HY[l] - 18, x2, HY[l + 1] + 18, up && !l ? 'l' : on[HN[l][i]] && on[HN[l + 1][i >> 1]] ? on[HN[l + 1][i >> 1]] : 'dim'); }) : {}),
})));
const lit = (list, tone, all = 'dim') => ({ all, ...Object.fromEntries(list.map(k => [k, tone])) });

export const n05 = {
  cover: [4, '0 18 360 264'],
  frames: [
    { say: '这回不挤在一处，把检测排成一棵**树**。叶子就是各个站点。', en: 'a **hierarchy**; the **leaves** are **the sites themselves**', draw: hier(lit(HN[0], 'l', '')) },
    { say: '每个站点先查自己的，再把本地等待图交给[l:上一层]。', en: 'pass the local WFG to the site **on the level above**', draw: hier(lit(HN[0], 'l', ''), { up: true }) },
    { say: '第 2 层：一个管**相邻两个**站点。[a:DD34] 管 S3 和 S4。', en: '**level 2**: a node for two **adjacent sites**', draw: hier(lit(['S3', 'S4', 'DD34'], 'a')) },
    { say: '第 3 层：一个管**四个**。[b:DD1234] 管 S1 到 S4。', en: '**level 3**: **four adjacent sites**', draw: hier(lit(['S1', 'S2', 'S3', 'S4', 'DD12', 'DD34', 'DD1234'], 'b')) },
    { say: '[l:树根]管全部。S1 和 S8 死锁，要到这里才查得出。', en: 'the **root** is the **global deadlock detector**', draw: hier(lit(['S1', 'S8', 'DD12', 'DD78', 'DD1234', 'DD5678', 'DDD'], 'l')) },
    { say: 'S2 和 S3 也相邻，可是分在两个 DD 下面，各只看得到一半。', en: 'S2 and S3: **DD12** and **DD34** each see only half', draw: hier({ ...lit(['DD12', 'DD34'], 'bad'), S2: 'a', S3: 'b' }) },
    { say: '再往上一层，[ok:DD1234] 两个都管，才查得出。', en: 'go **one level up**: DD1234', draw: hier({ ...lit(['DD12', 'DD34', 'DD1234'], 'ok'), S2: 'a', S3: 'b' }) },
  ],
  after: 4, at: { 'q05.1': 1, 'q09.0': 2, 'q09.1': 4 },
};

export const n06 = {
  cover: [1, '0 18 360 264'],
  frames: [
    { say: '集中式：所有站点都靠[bad:这一个]检测站点。', en: 'everything depends on one **centralized detection site**', draw: { ...each('h0', seq(8), i => tile(HX[0][i] - 19, 247, 38, 30, `S${i + 1}`, '', { cls: 'data' })), h30: tile(134, 60, 90, 36, 'DDC', 'bad', { cls: 'data' }), ...each('w0', seq(8), i => line(HX[0][i], 244, 145 + i * 10, 99, 'bad')) } },
    { say: '优点 1：活分给了一层层的节点，[ok:少依赖]那一个站点。', en: '**reduces the dependence** on a centralized detection site', draw: hier(lit(HN[1].concat(HN[2]), 'ok', '')) },
    { say: '优点 2：[ok:通信成本也更低]。', en: 'it also **reduces the communication cost**', draw: { h1: text(24, 74, '通信成本', '', BIG), c1: text(24, 119, '集中式'), b1: tile(92, 104, 240, 30, '', ''), c2: text(24, 169, '层次式', 'ok'), b2: tile(92, 154, 140, 30, '', 'ok') } },
    { say: '缺点：[bad:更复杂]，特别是有站点或线路**出故障**的时候。', en: '[bad:more complex] when a **site or communication failure** is present', draw: { ...hier({ all: '', DD34: 'bad', S3: 'bad', S4: 'bad' }), q: label(180, 292, 'DD34 坏了：S3、S4 的图交给谁？', 'bad') } },
    { say: '和集中式对着记：一个**更容易**，一个**更复杂**。', en: '**easier** ↔ **more complex**',
      draw: { h1: text(100, 36, '好', 'ok', BIG), h2: text(232, 36, '坏', 'bad', BIG), r1: text(10, 98, '集中式', '', BIG), r2: text(10, 196, '层次式', '', BIG), a1: tile(94, 72, 124, 52, '容易实现\neasier', 'ok', W), a2: tile(94, 156, 124, 80, '少依赖一个站点\n通信成本低\nreduces', 'ok', W), b1: tile(228, 72, 124, 52, '没那么可靠\nless reliable', 'bad', W), b2: tile(228, 156, 124, 80, '更复杂\n特别是出故障时\nmore complex', 'bad', W) } },
  ],
  after: 4, at: { q10: 4 },
};

// ---- 分布式检测：外部节点 T_ext ----
const ext = (x, y, tone = 'l') => disc(x, y, 24, 'T_ext', tone);
const two = (dim2 = '') => ({ s1: box(8, 60, 164, 160, 'S1'), s2: box(188, 60, 164, 160, 'S2', dim2) });

export const n07 = {
  cover: [2, '0 54 360 172'],
  frames: [
    { say: '[a:T1] 本来在 S1，又到 S2 建了一个**代理**（agent）干活。', en: 'T1 **creates an agent** at a different site', draw: { ...two(), t1: disc(60, 144, 22, 'T1', 'a'), ag: tile(226, 126, 96, 36, 'T1 的代理', 'a', { cls: 'word', from: { x: 40, y: 126 } }), g: arrow(88, 144, 220, 144, 'a') } },
    { say: '可是在 S1 自己的图上，看不见 S2 那边在发生什么。', en: 'the **local WFG** of S1 shows only S1', draw: { ...two('dim'), t1: disc(60, 144, 22, 'T1', 'a'), ag: tile(226, 126, 96, 36, '？', 'dim', W) } },
    { say: '所以在 S1 的图里加一个**外部节点** [l:T_ext]，代表那个代理。', en: '**external node T_ext** = an **agent at a remote site**', draw: { ...two('dim'), t1: disc(44, 144, 22, 'T1', 'a'), x: ext(136, 144), ag: tile(226, 126, 96, 36, 'T1 的代理', 'dim', W), g: line(166, 144, 222, 144, 'l', { cls: 'dash' }) } },
    { say: '再加一条边：**从 T1 指向 T_ext**。', en: '**an edge from T1 to T_ext**', draw: { ...two('dim'), t1: disc(44, 144, 22, 'T1', 'a'), x: ext(136, 144), e: link(44, 144, 136, 144, 22, 24, 'l'), ag: tile(226, 126, 96, 36, 'T1 的代理', 'dim', W) } },
    { say: '方向别反：是出去建代理的那个事务，**指向** T_ext。', en: '**T1 → T_ext**, not T_ext → T1', draw: { a1: disc(70, 96, 22, 'T1', 'a'), a2: ext(200, 96), ae: link(70, 96, 200, 96, 22, 24, 'ok'), ok: text(250, 96, '✓', 'ok', BIG), b1: disc(70, 204, 22, 'T1', 'dim'), b2: ext(200, 204, 'dim'), be: link(200, 204, 70, 204, 24, 22, 'bad'), no: text(250, 204, '✕', 'bad', BIG) } },
    { say: 'T_ext **不是一个真的事务**，只是个记号：这里连着别的站点。', en: 'it only **indicates** a remote agent', draw: { t0: disc(50, 130, 22, 'T1', 'a'), t1: disc(120, 130, 22, 'T2', 'b'), t2: disc(190, 130, 22, 'T3', ''), x: ext(300, 130), l1: label(120, 180, '真的事务'), l2: label(300, 180, '记号', 'l'), sp: line(245, 90, 245, 190, 'dim', { cls: 'dash' }) } },
    { say: '题里看到这几个词，就是**分布式**检测。', en: '**Obermarck (1982)** · **external node** · **T_ext**', draw: { ...each('k', seq(3), i => tile(20, 66 + i * 60, 130, 38, ['Obermarck', 'external node', 'T_ext'][i], 'l', W)), ...each('g', seq(3), i => arrow(156, 85 + i * 60, 204, 115 + i * 30, 'dim')), z: text(214, 136, '分布式检测', 'l', BIG), e: text(214, 158, 'distributed', 'l') } },
  ],
  after: 6, at: { 'q05.2': 6, q11: 2 },
};

// ---- 环里有没有 T_ext ----
const pairCy = (cx, cy, tone, on = true) => ({ pa: disc(cx, cy - 46, 22, 'T1', on ? 'a' : 'dim'), pb: disc(cx, cy + 46, 22, 'T2', on ? 'b' : 'dim'), p1: arrow(cx - 9, cy - 20, cx - 9, cy + 18, tone), p2: arrow(cx + 9, cy + 20, cx + 9, cy - 18, tone) });
const triCy = (cx, cy, tone, on = true) => ({ qa: disc(cx - 44, cy - 44, 22, 'T1', on ? 'a' : 'dim'), qb: disc(cx + 44, cy - 44, 22, 'T2', on ? 'b' : 'dim'), qx: ext(cx, cy + 46, on ? 'l' : 'dim'), q1: link(cx - 44, cy - 44, cx + 44, cy - 44, 22, 22, tone), q2: link(cx + 44, cy - 44, cx, cy + 46, 22, 24, tone), q3: link(cx, cy + 46, cx - 44, cy - 44, 24, 22, tone) });
const frame2 = (t1, t2) => ({ b1: box(8, 40, 150, 190, '没有 T_ext', t1), b2: box(176, 40, 176, 190, '有 T_ext', t2) });
// 小一号的：两个事务加一个 T_ext
const mini = (p, y, name, [n1, t1], [n2, t2]) => ({ [`${p}b`]: box(8, y, 146, 124, name), [`${p}1`]: disc(42, y + 46, 15, n1, t1), [`${p}2`]: disc(120, y + 46, 15, n2, t2), [`${p}x`]: disc(81, y + 98, 20, 'T_ext', 'l'),
  [`${p}e`]: link(42, y + 46, 120, y + 46, 15, 15), [`${p}f`]: link(120, y + 46, 81, y + 98, 15, 20), [`${p}g`]: link(81, y + 98, 42, y + 46, 20, 15) });

export const n09 = {
  cover: [0, '0 34 360 202'],
  frames: [
    { say: '本地图里出现了圈，先看一眼：圈里有没有 [l:T_ext]？', en: 'does the **cycle** involve **T_ext**?', draw: { ...frame2(), ...pairCy(83, 144, ''), ...triCy(264, 144, '') } },
    { say: '圈里**没有** T_ext：等来等去都是真的事务。[bad:确定死锁]。', en: '**does not involve T_ext** → **in deadlock**', draw: { ...frame2('bad', 'dim'), ...pairCy(83, 144, 'bad'), ...triCy(264, 144, 'dim', false), r: label(83, 256, '确定死锁', 'bad', BIG) } },
    { say: '圈里**有** T_ext：这一段在别的站点，从这里看不见。', en: '**involves T_ext**: part of it is at another site', draw: { ...frame2('dim', 'l'), ...pairCy(83, 144, 'dim', false), ...triCy(264, 144, 'l'), r: label(264, 256, '外面怎么样？', 'l', BIG) } },
    { say: '所以只能说：**可能**有全局死锁。不是一定。', en: 'a global deadlock **may exist**', draw: { ...frame2('dim', 'l'), ...pairCy(83, 144, 'dim', false), ...triCy(264, 144, 'l'), r: label(264, 256, '可能死锁', 'l', BIG) } },
    { say: '要确定，就把几个站点的图**合并**起来看。', en: 'the graphs **have to be merged**', draw: { ...mini('a', 14, 'S1 的图', ['T1', 'a'], ['T2', 'b']), ...mini('b', 150, 'S2 的图', ['T2', 'b'], ['T1', 'a']), g1: arrow(160, 82, 196, 104, 'l'), g2: arrow(160, 206, 196, 184, 'l'), m: box(206, 50, 146, 190, '合并以后', 'l'), ...pairCy(279, 150, 'bad') } },
    { say: '两条规则：一个是**确定**，一个是**可能**，别对调。', en: '**are** in deadlock ↔ **may** exist', draw: cue([['没有 T_ext', '确定死锁', 'in deadlock', 'bad'], ['有 T_ext', '可能死锁，要合并图', 'may exist → merge']], { w: 110 }) },
  ],
  after: 5, at: { 'q13.0': 1, 'q13.1': 3 },
};

// ---- 三种检测方案放在一起 ----
const three = on => {
  const t = i => (on == null || on === i ? 'l' : 'dim'), [a, b, c] = [62, 180, 298], d = (x, y, r, i) => disc(x, y, r, '', t(i));
  return {
    ...each('al', seq(3), i => line(a - 34 + i * 34, 146, a, 100, t(0))), ...each('as', seq(3), i => d(a - 34 + i * 34, 158, 11, 0)), a0: tile(a - 26, 66, 52, 32, 'DDC', t(0), { cls: 'data' }),
    ...each('bl', seq(4), i => line(b - 39 + i * 26, 149, b - 26 + (i >> 1) * 52, 125, t(1))), ...each('bm', seq(2), i => line(b - 26 + i * 52, 104, b, 88, t(1))), ...each('bs', seq(4), i => d(b - 39 + i * 26, 159, 10, 1)), ...each('bd', seq(2), i => d(b - 26 + i * 52, 114, 10, 1)), b0: d(b, 76, 12, 1),
    c1: line(c - 7, 91, c - 28, 143, t(2)), c2: line(c + 7, 91, c + 28, 143, t(2)), c3: line(c - 20, 156, c + 20, 156, t(2)), c4: d(c, 78, 13, 2), c5: d(c - 34, 156, 13, 2), c6: d(c + 34, 156, 13, 2),
    ...each('z', seq(3), i => label([a, b, c][i], 198, ['集中式', '层次式', '分布式'][i], t(i), BIG)), ...each('e', seq(3), i => label([a, b, c][i], 220, ['centralized', 'hierarchical', 'distributed'][i], t(i))),
  };
};

export const n11 = {
  cover: [0, '4 52 352 180'],
  frames: [
    { say: '三种方案，只差一件事：**谁来拼全局的图**。', en: '**centralized · hierarchical · distributed**', draw: three() },
    { say: '**集中式**：大家都发给一个 [l:DDC]，它来拼。', en: 'one site is the **DDC**', draw: three(0) },
    { say: '**层次式**：一层一层往上交，树根是全局检测器。', en: 'a **hierarchy** of detection sites', draw: three(1) },
    { say: '**分布式**：没有专门的站点，各站点自己传图、合并。', en: '**T_ext**; the graphs are **merged**', draw: three(2) },
    { say: '优缺点只有前两种写了。分布式的课件没给，别乱安。', en: '**easier / less reliable** ↔ **reduces / more complex**',
      draw: { h1: text(84, 30, '好', 'ok', BIG), h2: text(222, 30, '坏', 'bad', BIG), ...each('n', seq(3), i => text(8, 80 + i * 78, ['集中式', '层次式', '分布式'][i], i === 2 ? 'dim' : '', BIG)), a0: tile(78, 56, 130, 48, '容易实现\neasier', 'ok', W), a1: tile(78, 134, 130, 48, '少依赖、通信少\nreduces', 'ok', W), b0: tile(218, 56, 134, 48, '没那么可靠\nless reliable', 'bad', W), b1: tile(218, 134, 134, 48, '更复杂\nmore complex', 'bad', W), c: tile(78, 212, 274, 48, '课件没写', 'dim', W) } },
    { say: '最后认关键词：看到它，就知道是哪一种。', en: 'match the **keyword** to the scheme', draw: cue([['DDC', '集中式', 'centralized'], ['level, DD34', '层次式', 'hierarchical'], ['T_ext, Obermarck', '分布式', 'distributed']], { w: 130 }) },
  ],
  after: 5, at: {},
};

// ---- 分布式时间戳：前面是时间，最低位是站点号 ----
const ts = (id, x, y, tm, st, [t1, t2] = ['l', 'b'], w = 48) => ({ [`${id}t`]: tile(x, y, w, 36, tm, t1, { cls: 'data' }), [`${id}s`]: tile(x + w, y, w * 0.7, 36, st, t2, { cls: 'data' }) });
const rowTs = (y, list, tones) => Object.assign({}, ...list.map(([id, a, b], i) => ts(id, 22 + i * 116, y, a, b, tones))), then = (y, t) => each('th', [0, 1], i => arrow(108 + i * 116, y + 18, 134 + i * 116, y + 18, t));

export const n12 = {
  cover: [3, '40 60 280 150'],
  frames: [
    { say: '目标：给所有站点的事务，排**一个全局的先后**。', en: '**objective**: a **global ordering** of transactions', draw: { s1: box(14, 24, 104, 100, 'S1'), s2: box(14, 150, 104, 100, 'S2'), t1: tile(32, 60, 68, 34, 'T1', 'a', { cls: 'data' }), t2: tile(32, 186, 68, 34, 'T2', 'b', { cls: 'data' }), g1: arrow(124, 80, 190, 118, 'a'), g2: arrow(124, 202, 190, 168, 'b'), q: box(200, 78, 148, 126, '全局的先后', 'l'), o1: tile(216, 112, 116, 32, '先：T1', 'a', W), o2: tile(216, 156, 116, 32, '后：T2', 'b', W) } },
    { say: '**老的**事务，时间戳**小**。起冲突时，它**优先**。', en: '**older** = **smaller timestamp** → **gets priority**', draw: { t1: tile(24, 90, 120, 44, 'T1 · 5', 'ok', { cls: 'data' }), t2: tile(216, 90, 120, 44, 'T2 · 9', '', { cls: 'data' }), l1: label(84, 158, '先来的，优先', 'ok', BIG), l2: label(276, 158, '后来的'), vs: label(180, 112, '冲突', 'bad') } },
    { say: '麻烦：两个站点可能给出[bad:同一个数]。时间戳得全局唯一。', en: '**unique both locally and globally**', draw: { s1: box(24, 70, 140, 110, 'S1'), s2: box(196, 70, 140, 110, 'S2'), t1: tile(54, 112, 80, 40, '5', 'bad', { cls: 'data' }), t2: tile(226, 112, 80, 40, '5', 'bad', { cls: 'data' }), eq: label(180, 132, '=', 'bad', BIG) } },
    { say: '所以后面加上[b:站点号]，放在**最低位**。', en: '**site identifier** in the **least significant position**', draw: { a: tile(60, 110, 140, 56, '5', 'l', { cls: 'data' }), b: tile(200, 110, 98, 56, '1', 'b', { cls: 'data' }), la: label(130, 92, '时间', 'l', BIG), lb: label(249, 92, '站点号', 'b', BIG), lc: label(249, 188, '最低位', 'b') } },
    { say: '比大小先比[l:时间]，时间一样，才轮到[b:站点号]。', en: 'compare the time first, then the site', draw: { ...rowTs(110, [['p', '5', '1'], ['q', '5', '2'], ['r', '9', '1']]), ...then(110), l1: label(64, 176, 'S1，时间 5'), l2: label(180, 176, 'S2，时间 5'), l3: label(296, 176, 'S1，时间 9') } },
    { say: '这样就是按**什么时候发生**排，不管在哪个站点。', en: 'ordered by **occurrence**, not by **location**', draw: { ...rowTs(110, [['p', '5', '1'], ['q', '5', '2'], ['r', '9', '1']]), ...then(110, 'ok'), l: label(180, 180, '5 → 5 → 9：先发生的在前', 'ok', BIG) } },
    { say: '站点号要是放在**最高位**，就成了[bad:按站点排]，不对。', en: '[bad:most] significant → ordered by [bad:location]', draw: { ...Object.assign({}, ...[['p', '5', '1'], ['r', '9', '1'], ['q', '5', '2']].map(([id, a, b], i) => ({ [`${id}s`]: tile(22 + i * 116, 110, 34, 36, b, 'b', { cls: 'data' }), [`${id}t`]: tile(56 + i * 116, 110, 48, 36, a, 'l', { cls: 'data' }) }))), ...then(110, 'bad'), l: label(180, 180, '9 跑到了 5 的前面', 'bad', BIG) } },
  ],
  after: 5, at: { q16: 1, q17: 5 },
};

// ---- 网络分割 ----
const pt = (list, tone) => each('n', list, i => tile(SP[i][0] - 34, SP[i][1] - 24, 68, 48, `S${i + 1}`, tone, { cls: 'data' }));
const ask2 = y => ({ [`a${y}`]: tile(20, y, 68, 44, 'S1', 'a', { cls: 'data' }), [`b${y}`]: tile(272, y, 68, 44, 'S2', '', { cls: 'data' }) });

export const n15 = {
  cover: [1, '10 20 340 240'],
  frames: [
    { say: '分布式系统**很依赖**一件事：站点之间能可靠地通信。', en: '**highly dependent** on **reliable communication**', draw: net() },
    { say: '通信一坏，网络可能断成两块：[a:这边]和[b:那边]。', en: '**network partitioning**', draw: { ...net({ cut: [0, 3] }), ...gapH(60, 'c'), ...gapH(220, 'd'), ...pt([0, 2], 'a'), ...pt([1, 3], 'b') } },
    { say: '不一定只有两块，**两块或更多**都算。', en: 'split into **two or more partitions**', draw: { ...net({ cut: [0, 2, 3] }), ...gapH(60, 'c'), ...gapH(220, 'd'), v1: line(300, 88, 300, 124, 'bad'), v2: line(300, 158, 300, 194, 'bad'), vx: label(300, 141, '✕', 'bad', BIG), ...pt([0, 2], 'a'), ...pt([1], 'b'), ...pt([3], 'l') } },
    { say: 'S1 给 S2 发消息，一直没有回音。哪里坏了？', en: 'no reply from S2: what failed?', draw: { ...ask2(120), g: arrow(94, 142, 200, 142, 'a'), q: label(234, 142, '？', 'bad', BIG), m: label(146, 118, '在吗？', 'a') } },
    { say: '可能是[bad:线路]断了，也可能是 [bad:S2] 自己坏了。', en: 'a failed **communication link**, or a failed **site**', draw: { ...ask2(70), ...ask2(190), h1: text(20, 48, '线路断了', 'bad'), h2: text(20, 168, 'S2 坏了', 'bad'), g1: line(94, 92, 164, 92, 'bad'), g2: line(196, 92, 266, 92, 'bad'), x: label(180, 92, '✕', 'bad', BIG), l: line(94, 212, 266, 212), b190: tile(272, 190, 68, 44, 'S2', 'bad', { cls: 'data' }) } },
    { say: '从 S1 看，两种都是没回音，所以**可能很难分清**。', en: 'it **may be difficult to distinguish** them', draw: { ...ask2(120), b120: tile(272, 120, 68, 44, '？', 'dim', W), g: line(94, 142, 266, 142, 'dim', { cls: 'dash' }), l1: label(180, 100, '线路坏？站点坏？', 'bad', BIG), l2: label(180, 194, 'S1 看到的都一样：没有回音') } },
    { say: '别和**分片**搞混：分割是网络断开，分片是把数据切开。', en: '**partitioning** (network) ≠ **fragmentation** (data)', draw: { h1: label(90, 60, '分割 partitioning', 'bad'), h2: label(270, 60, '分片 fragmentation', 'l'), s1: tile(14, 112, 56, 44, 'S1', 'a', { cls: 'data' }), s2: tile(110, 112, 56, 44, 'S2', 'b', { cls: 'data' }), x: label(90, 134, '✕', 'bad', BIG), f1: tile(214, 96, 112, 34, 'F₁', 'a', { cls: 'data' }), f2: tile(214, 140, 112, 34, 'F₂', 'b', { cls: 'data' }), sp: line(186, 50, 186, 200, 'dim', { cls: 'dash' }), l1: label(90, 196, '网络断开'), l2: label(270, 196, '数据切开') } },
  ],
  after: 1, at: { q21: 1 },
};

// ---- 查询优化：前两层、后两层分开看 ----
export const n16 = {
  cover: [5, '0 10 360 268'],
  frames: [
    { say: '查询优化有 4 层。这里看**前两层**做什么。', en: 'layers 1 and 2 of **query optimisation**', draw: { ...stack(-1, ['l', 'l', 'dim', 'dim']), z: text(176, 66, '先看这两层', 'l', BIG) } },
    { say: '交给第 1 层的查询，写的是**整张表**，叫全局关系。', en: 'a query on **global relations**', draw: { ...stack(0), q1: code(166, 34, 'SELECT name'), q2: code(166, 58, 'FROM Customer', 'l'), q3: code(166, 82, 'WHERE balance > 500') } },
    { say: '它把查询变成一棵**关系代数树**。叶子还是整张表。', en: '**relational algebra tree (RAT)** on global relations', draw: { ...stack(0), ...tree(whole) } },
    { say: '优化也做了，但只是**部分**优化。用的是集中式的那套技术。', en: 'only **partial**; **centralised QO techniques**', draw: { ...stack(0), h: text(176, 74, '优化做了多少？'), ...each('p', seq(4), i => tile(176 + i * 42, 94, 40, 34, i ? '' : '✓', i ? 'dim' : 'ok')), l: text(176, 154, '只做一部分', 'ok', BIG), e: text(176, 176, 'partial', 'ok') } },
    { say: '第 2 层才去看：这张表其实**怎么分布**的。', en: '**how the data has been distributed**', draw: { ...stack(1), c: tile(206, 40, 100, 34, 'Customer', 'l', { cls: 'data' }), g1: arrow(240, 78, 212, 116, 'a'), g2: arrow(272, 78, 300, 116, 'b'), s1: box(170, 122, 82, 84, 'S1'), s2: box(262, 122, 82, 84, 'S2'), f1: tile(184, 154, 54, 32, 'F₁', 'a', { cls: 'data' }), f2: tile(276, 154, 54, 32, 'F₂', 'b', { cls: 'data' }) } },
    { say: '再把叶子上的整张表，换成它的**重构算法**：[a:F₁] ∪ [b:F₂]。', en: 'the **leaves** are replaced by **reconstruction algorithms**', draw: { ...stack(1), ...tree(parts, { y: 40 }) } },
    { say: '两层的词对着认。换叶子是**第 2 层**的事。', en: 'match the **keyword** to the layer', draw: cue([['RAT', '① 查询分解', 'Query decomposition', 'a'], ['partial', '① 查询分解', 'Query decomposition', 'a'], ['data distributed', '② 数据本地化', 'Data localisation', 'b'], ['reconstruction', '② 数据本地化', 'Data localisation', 'b']], { w: 120 }) },
  ],
  after: 6, at: {},
};

export const n17 = {
  cover: [2, '0 10 360 268'],
  frames: [
    { say: '再看**后两层**。它们拿到的已经是片段，不是整张表了。', en: 'layers 3 and 4 work on **fragments**', draw: { ...stack(-1, ['dim', 'dim', 'l', 'l']), ...tree(parts, { y: 40 }) } },
    { say: '第 3 层先看**统计信息**，比如每个片段有多少行。', en: '**statistical information**', draw: { ...stack(2), fa: tile(176, 60, 74, 60, 'F₁\n900 行', 'a'), fb: tile(270, 60, 74, 60, 'F₂\n40 行', 'b'), st: text(176, 40, '统计信息') } },
    { say: '比一比几个计划，挑一个**接近最优**的。不保证是最优。', en: 'a **near-optimal** execution plan', draw: { ...stack(2), p1: tile(176, 50, 168, 36, '计划 1：搬 900 行', 'dim', W), p2: tile(176, 98, 168, 36, '计划 2：搬 40 行 ✓', 'l', W), n: text(176, 164, '接近最优', 'l', BIG), e: text(176, 184, 'near-optimal', 'l') } },
    { say: '计划里还加了**通信原语**，用来把各部分发给本地 DBMS。', en: '**communication primitives** are added', draw: { ...stack(2), p: box(172, 26, 176, 124, '执行策略', 'l'), a: tile(184, 54, 70, 34, '查 F₁', 'a', W), b: tile(266, 54, 70, 34, '查 F₂', 'b', W), c: tile(184, 102, 152, 34, '发送 / 接收', 'l', W), g1: arrow(218, 154, 206, 200, 'a'), g2: arrow(302, 154, 314, 200, 'b'), s1: tile(170, 204, 76, 40, 'S1', 'a', { cls: 'data' }), s2: tile(272, 204, 76, 40, 'S2', 'b', { cls: 'data' }) } },
    { say: '第 4 层在**每个本地站点**做：各自再优化自己那一份。', en: 'at **each of the local sites**; **centralised QO techniques**', draw: { ...stack(3), la: box(170, 80, 82, 110, 'S1', 'a'), lb: box(266, 80, 82, 110, 'S2', 'b'), ta: tile(178, 118, 66, 44, 'F₁\n自己优化', 'a', W), tb: tile(274, 118, 66, 44, 'F₂\n自己优化', 'b', W) } },
    { say: '前三层都在**控制站点**做，只有第 4 层在本地站点。', en: 'layers 1–3: **control site**', draw: { ...stack(-1, ['l', 'l', 'l', 'b']), r1: line(162, 22, 162, 190, 'l'), r1t: text(174, 98, '控制站点', 'l', BIG), r1e: text(174, 118, 'control site', 'l'), r2: line(162, LY(3), 162, LY(3) + 44, 'b'), r2t: text(174, LY(3) + 13, '每个本地站点', 'b', BIG), r2e: text(174, LY(3) + 33, 'each local site', 'b') } },
    { say: '看到这几个词，对着选层。', en: 'match the **keyword** to the layer', draw: cue([['statistical\ninformation', '③ 全局优化', 'Global optimisation'], ['near-optimal', '③ 全局优化', 'Global optimisation'], ['communication\nprimitives', '③ 全局优化', 'Global optimisation'], ['each local site', '④ 本地优化', 'Local optimisation', 'b']], { w: 120 }) },
  ],
  after: 6, at: {},
};
