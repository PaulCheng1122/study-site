// 第 9 周 ③：分片、分配、复制
import { box, tile, text, label, code, arrow, line, each, paint, pick, tableOf } from '../../../assets/draw.js';
import { customer, byCity, SX } from './parts.js';

const X = 57; // 客户表宽 246，这样放在正中间
const whole = (y, tone) => customer(X, y, { tone });
const cutRows = (y1, y2, tone = byCity) => ({ ...customer(X, y1, { rows: [0, 2], tone }), ...customer(X, y2, { rows: [1, 3], tone, headP: 'k' }) });
const oneRow = (r, x, y, tone, p) => pick(customer(x, y - 25, { rows: [r], p, headP: 'zz', tone: () => tone }), k => !k.startsWith('zz'));
const joined = (y, tone) => ({ ...customer(X, y, { rows: [0, 2], tone }), ...oneRow(1, X, y + 75, 'b'), ...oneRow(3, X, y + 100, 'b') });

// 三个站点和三块数据：第 j 块放在第 i 个站点里，从上往下第 n 格
const FN = ['F₁', 'F₂', 'F₃'], FT = ['a', 'b', 'l'];
const SY = 118, SH = 122;
const rooms = (tone = []) => each('s', [0, 1, 2], i => box(SX[i], SY, 104, SH, `S${i + 1}`, tone[i]));
const chip = (j, i, n = j, tone = FT[j], more) => tile(SX[i] + 14, SY + 27 + n * 30, 76, 25, FN[j], tone, { cls: 'data', ...more });

// ---- 切、放、存几份 ----
const bar = (y, a, ta, tb, on) => ({ [`p${y}`]: tile(30, y, 300 * a, 34, ta, on ? 'l' : 'dim', { cls: 'word' }), [`q${y}`]: tile(30 + 300 * a, y, 300 * (1 - a), 34, tb, 'dim', { cls: 'word' }) });
const grid = (p, x, tone, gx = () => 0, gy = () => 0) => Object.assign({}, ...[0, 1, 2, 3].map(r => each(`${p}${r}`, [0, 1, 2], c => tile(x + c * 40 + gx(c), 84 + r * 26 + gy(r), 40, 26, '', tone(r, c)))));
const three = (i, zh, en, ask, tone) => ({ [`a${i}`]: text(24, 58 + i * 82, ask, tone, { cls: 'big' }), [`r${i}`]: arrow(116, 58 + i * 82, 152, 58 + i * 82, 'dim'), [`e${i}`]: text(168, 49 + i * 82, en, '', { cls: 'big' }), [`z${i}`]: text(168, 70 + i * 82, zh) });

export const n02 = {
  cover: [5, '0 108 360 142'],
  frames: [
    { say: '一张客户表，要分到几个站点去。先定三件事。', en: 'fragmentation, allocation, replication', draw: whole(82) },
    { say: '第一件：**怎么切**。切出来的每一块叫**片段**。', en: '**fragmentation** gives **fragments**', draw: { ...cutRows(42, 178), f1: text(8, 80, 'F₁', 'a', { cls: 'big' }), f2: text(8, 216, 'F₂', 'b', { cls: 'big' }) } },
    { say: '可以按[a:行]切，也可以按[l:列]切。', en: '**horizontal**: some rows; **vertical**: some columns',
      draw: { ...grid('h', 26, r => (r < 2 ? 'a' : 'b'), () => 0, r => (r < 2 ? 0 : 16)), ...grid('v', 206, (r, c) => (c < 2 ? 'l' : 'ok'), c => (c < 2 ? 0 : 16)), ht: label(86, 56, '水平分片：切行', 'a', { cls: 'big' }), vt: label(274, 56, '垂直分片：切列', 'l', { cls: 'big' }), he: label(86, 224, 'horizontal', 'a'), ve: label(274, 224, 'vertical', 'l') } },
    { say: '第二件：**放哪里**。每个片段放到哪个站点，要看谁在用它。', en: '**allocation**: based on **how the database will be used**',
      draw: { ...rooms(), f0: chip(0, 0, 1), f1: chip(1, 1, 1), u0: label(60, 74, '槟城常查', 'a'), u1: label(180, 74, '吉隆坡常查', 'b'), g0: arrow(60, 88, 60, 114, 'a'), g1: arrow(180, 88, 180, 114, 'b') } },
    { say: '不用每条查询都看。最活跃的 [l:20%] 的查询，占了 [l:80%] 的访问。', en: '**80/20 rule**: 20% of **user queries**, 80% of **data access**',
      draw: { t1: text(30, 74, '全部查询 user queries'), ...bar(90, 0.2, '20%', '80%', true), t2: text(30, 232, '全部数据访问 data access'), ...bar(182, 0.8, '80%', '20%', true), k1: line(30, 126, 30, 180, 'l'), k2: line(90, 126, 270, 180, 'l') } },
    { say: '第三件：**存几份**。同一个片段，可以在好几个站点各留一份**副本**。', en: '**replication**: a **copy** at **several sites**',
      draw: { ...rooms(), f0: chip(0, 0, 1), f1: chip(1, 1, 1), c0: chip(0, 2, 1, 'a', { from: { x: SX[0] + 14, y: SY + 57 } }) } },
    { say: '三个词，对三个问题。', en: 'fragmentation, allocation, replication', draw: { ...three(0, '分片', 'Fragmentation', '怎么切？', 'a'), ...three(1, '分配', 'Allocation', '放哪里？', 'b'), ...three(2, '复制', 'Replication', '存几份？', 'l') } },
  ],
  after: 6, at: { q01: 2, q02: 4 },
};

// ---- 集中式、分片式 ----
export const n05 = {
  cover: [4, '0 108 360 142'],
  frames: [
    { say: '一个数据库，三块数据，三个站点。可以怎么放？', en: '**allocation strategies**', draw: { ...rooms(), ...each('f', [0, 1, 2], j => tile(52 + j * 90, 40, 76, 25, FN[j], FT[j], { cls: 'data' })), db: box(38, 12, 284, 66, '数据库') } },
    { say: '**集中式**：全放在[l:一个站点]，别的站点什么都没有。', en: '**centralized**: one database at **a single site**', draw: { ...rooms(['l']), ...each('f', [0, 1, 2], j => chip(j, 0)) } },
    { say: 'S2、S3 的人每次查，都要跨网络。[bad:通信成本最高]。', en: '**lowest locality**, [bad:highest communication cost]',
      draw: { ...rooms(['l']), ...each('f', [0, 1, 2], j => chip(j, 0)), w1: line(180, 114, 180, 84, 'bad'), w2: line(300, 114, 300, 60, 'bad'), h1: line(180, 84, 74, 84, 'bad'), h2: line(300, 60, 46, 60, 'bad'), g1: arrow(74, 84, 74, 114, 'bad'), g2: arrow(46, 60, 46, 114, 'bad'), u1: label(180, 190, '来查的人'), u2: label(300, 190, '来查的人') } },
    { say: 'S1 一坏，谁都查不了。可靠性也[bad:最低]。', en: '[bad:lowest] **reliability** and **availability**', draw: { ...rooms(['bad']), ...each('f', [0, 1, 2], j => chip(j, 0, j, 'bad')), x: label(60, 96, '✕', 'bad', { cls: 'big' }), u1: label(180, 190, '查不了', 'bad'), u2: label(300, 190, '查不了', 'bad') } },
    { say: '**分片式**：切成不重叠的几块，每块只放一个站点，没有副本。', en: '**fragmented**: **disjoint fragments**, each at **one site**', draw: { ...rooms(), ...each('f', [0, 1, 2], j => chip(j, j, 1)) } },
    { say: '分得好，各站点用的就是自己那块。通信成本就[ok:低]。', en: '[ok:low] communication cost, **if properly allocated**', draw: { ...rooms(), ...each('f', [0, 1, 2], j => chip(j, j, 1)), ...each('u', [0, 1, 2], j => label(SX[j] + 52, 74, `S${j + 1} 的人`)), ...each('g', [0, 1, 2], j => arrow(SX[j] + 52, 86, SX[j] + 52, 114, 'ok', { wait: j * 140 })) } },
    { say: 'S2 坏了：[bad:F₂ 查不到]，可是 S1、S3 [ok:照常]。', en: 'reliability: [bad:low for an item], [ok:high for the system]', draw: { ...rooms(['ok', 'bad', 'ok']), ...each('f', [0, 1, 2], j => chip(j, j, 1, j === 1 ? 'bad' : FT[j])), x: label(180, 96, '✕', 'bad', { cls: 'big' }), k0: label(60, 262, '照常', 'ok'), k1: label(180, 262, '这一块没了', 'bad'), k2: label(300, 262, '照常', 'ok') } },
  ],
  after: 6, at: { 'q06.0': 1, 'q06.1': 4, q11: 2 },
};

// ---- 完全复制、选择性复制 ----
const full = tone => Object.assign({}, ...[0, 1, 2].map(i => each(`c${i}`, [0, 1, 2], j => chip(j, i, j, tone ? tone(i, j) : FT[j]))));
const some = { c00: chip(0, 0, 0), c10: chip(0, 1, 0), c20: chip(0, 2, 0), c11: chip(1, 1, 1), c22: chip(2, 2, 1) };
const mini = (p, x, y, zh, en, has, on) => ({
  [`${p}t`]: text(x, y, zh, on ? 'l' : '', { cls: 'big' }), [`${p}e`]: text(x, y + 18, en, 'dim'),
  ...each(`${p}s`, [0, 1, 2], i => box(x + i * 52, y + 34, 46, 62)),
  ...Object.assign({}, ...[0, 1, 2].map(i => each(`${p}b${i}`, has[i], (j, n) => tile(x + i * 52 + 6, y + 42 + n * 17, 34, 13, '', FT[j])))),
});

export const n05b = {
  cover: [4, '0 108 360 142'],
  frames: [
    { say: '换个放法：每个站点都放一份**完整**的。这叫**完全复制**。', en: '**complete replication**: a **complete copy** at **each site**', draw: { ...rooms(), ...full() } },
    { say: '要读，在自己站点就读到了。[ok:读最快]，也最可靠。', en: '[ok:highest locality], fastest **reads**', draw: { ...rooms(), ...full(), ...each('u', [0, 1, 2], j => label(SX[j] + 52, 74, '读', 'ok')), ...each('g', [0, 1, 2], j => arrow(SX[j] + 52, 114, SX[j] + 52, 86, 'ok', { wait: j * 140 })) } },
    { say: '要改就麻烦了：F₁ 一改，三份都得跟着改。', en: 'communication cost: [bad:high for updates], low for reads',
      draw: { ...rooms(), ...full((i, j) => (j === 0 ? 'bad' : 'dim')), w: label(60, 44, '改 F₁', 'bad'), v: line(60, 56, 60, 84, 'bad'), h: line(60, 84, 300, 84, 'bad'), ...each('g', [0, 1, 2], i => arrow(SX[i] + 52, 84, SX[i] + 52, 114, 'bad', { wait: i * 160 })) } },
    { say: '每块都存了 3 份，[bad:存储成本也最高]。', en: '[bad:highest] **storage cost**', draw: { ...rooms(), ...full(), n: label(180, 74, '3 块 × 3 份 = 9 份', 'bad', { cls: 'big' }) } },
    { say: '折中一下：[a:F₁] 大家常用，才多存几份；[b:F₂]、[l:F₃] 只放一处。', en: '**selective replication**: only **frequently used** data is replicated', draw: { ...rooms(), ...some, k: label(180, 74, 'F₁ 常用，每处都有', 'a') } },
    { say: '分片、复制、集中混着用，很**灵活**。所以它[ok:最常用]。', en: '**most commonly used**, because of its **flexibility**', draw: { ...rooms(), ...some, k: label(180, 74, '分片 + 复制 + 集中', 'ok', { cls: 'big' }) } },
    { say: '4 种放法一起看。看每块数据放了几处。', en: 'four allocation strategies',
      draw: { ...mini('a', 14, 22, '集中式', 'Centralized', [[0, 1, 2], [], []]), ...mini('b', 196, 22, '分片式', 'Fragmented', [[0], [1], [2]]), ...mini('c', 14, 162, '完全复制', 'Complete replication', [[0, 1, 2], [0, 1, 2], [0, 1, 2]]), ...mini('d', 196, 162, '选择性复制', 'Selective replication', [[0], [0, 1], [0, 2]]) } },
  ],
  after: 6, at: { 'q06.2': 0, 'q06.3': 4, q08: 2, q09: 5 },
};

// ---- 切得对不对：3 条规则 ----
const rule = (i, en, zh, right, tone) => ({ [`e${i}`]: text(12, 48 + i * 88, en, tone, { cls: 'big' }), [`z${i}`]: text(12, 70 + i * 88, zh, tone), [`g${i}`]: arrow(140, 58 + i * 88, 172, 58 + i * 88, 'dim'), [`r${i}`]: text(186, 58 + i * 88, right) });
const vl = customer(16, 88, { use: [0, 1, 2], tone: (r, c) => (c === 0 ? 'l' : 'a') });
const vr = customer(236, 88, { use: [0, 3], p: 'z', tone: (r, c) => (c === 0 ? 'l' : 'b') });

export const n08 = {
  cover: [4, '8 80 344 144'],
  frames: [
    { say: '一张表切成两块。切得对不对，看 3 条规则。', en: '**correctness** of fragmentation', draw: cutRows(42, 178) },
    { say: '① **不丢**：每条数据至少在一块里。[bad:Mei 哪块都没进]，就错了。', en: '**completeness**: no **loss of data**', draw: { ...customer(X, 24, { rows: [0, 2], tone: byCity }), ...customer(X, 124, { rows: [1], tone: byCity, headP: 'k' }), ...oneRow(3, X, 214, 'bad'), m: label(180, 262, '落在外面，丢了', 'bad') } },
    { say: '② **拼得回**：要有一个运算，能把几块拼成原来的表。', en: '**reconstruction**: a **relational operation** rebuilds it', draw: { ...joined(92, byCity), u: code(180, 64, 'F₁ ∪ F₂ = Customer', '', { mid: true }) } },
    { say: '③ **不重复**：进了这一块，就别再进另一块。[bad:Aina 两边都有]，就错了。', en: '**disjointness**: **not** in any other fragment', draw: { ...paint(cutRows(24, 140), 'bad', k => /^r0c/.test(k)), ...oneRow(0, X, 215, 'bad', 'd') } },
    { say: '只有一个例外：**垂直分片**的[l:主键]。两边都要有，不然拼不回去。', en: 'exception: the [l:primary key] in **vertical** fragmentation', draw: { ...vl, ...vr } },
    { say: '规则和它保证的东西，配成对来记。', en: 'each rule and what it **guarantees**',
      draw: { ...rule(0, 'Completeness', '不丢', '不丢数据\nno loss of data'), ...rule(1, 'Reconstruction', '拼得回', '函数依赖被保留\nfunctional dependencies\nare preserved'), ...rule(2, 'Disjointness', '不重复', '例外：垂直分片的主键\nexcept the primary key') } },
  ],
  after: 5, at: { 'q15.0': 1, 'q15.2': 3, q16: 4 },
};

// ---- 横着切 ----
const pc = (t, tone) => box(37, 52, 286, 176, t, tone);
export const n10 = {
  cover: [2, '50 30 260 240'],
  frames: [
    { say: '一张客户表，全放在一台电脑上。', en: 'one **relation**, stored at one place', draw: { site: pc('一台电脑'), ...whole(82) } },
    { say: '[a:槟城分行]只查槟城的客户，[b:吉隆坡分行]只查吉隆坡的。', en: '**tuples** that are used together', draw: { site: pc('一台电脑'), ...whole(82, byCity) } },
    { say: '那就把一起用的**行**放一起，切开。这叫**水平分片**。', en: '**horizontal fragmentation**', draw: cutRows(42, 178) },
    { say: '切的时候写一个条件，满足的行才留下。这个运算叫**选择**，写成 σ。', en: '**Selection** (σ) with a **predicate**', draw: { ...cutRows(54, 192), s1: code(X, 38, "σ city = 'Penang' (Customer)", 'a'), s2: code(X, 176, "σ city = 'KL' (Customer)", 'b') } },
    { say: '两块各放到用它的城市，查自己的客户不用跑远路。', en: 'each fragment is stored at the **site** that needs it', draw: { b1: box(37, 14, 286, 122, '槟城的电脑', 'a'), b2: box(37, 164, 286, 122, '吉隆坡的电脑', 'b'), ...cutRows(42, 192) } },
    { say: '想要整张表，上下一叠就回来了。这个运算叫**并**，写成 ∪。', en: '**Union** (∪) rebuilds the relation', draw: { ...joined(82, byCity), u: code(180, 58, 'F₁ ∪ F₂ = Customer', '', { mid: true }) } },
  ],
  after: 3,
};

// ---- 竖着切：工资和人事 ----
const staff = tableOf([['staffNo', 62], ['salary', 56], ['name', 54], ['branchNo', 72]], [['S01', '3200', 'Aina', 'B1'], ['S02', '2800', 'Wei', 'B2'], ['S03', '4100', 'Raj', 'B1'], ['S04', '3000', 'Mei', 'B3']]);
const who = (r, c) => (c === 0 ? '' : c === 1 ? 'a' : 'b'), withKey = (r, c) => (c === 0 ? 'l' : who(r, c));
const KX = 18, RX = 164, VY = 82, ALL = [0, 1, 2, 3];
const hr = tone => staff(RX, VY, { use: [0, 2, 3], tone });
const pay = staff(KX + 62, VY, { use: [1], tone: who });
const key2 = staff(KX, VY, { use: [0], p: 'z', tone: () => 'l', from: r => ({ x: RX, y: VY + 25 * (r + 1) }) });
const names = { n1: label(KX + 59, 64, 'S1 工资', 'a', { cls: 'big' }), n2: label(RX + 94, 64, 'S2 人事', 'b', { cls: 'big' }) };

export const n14 = {
  cover: [3, '4 48 354 168'],
  frames: [
    { say: '一张员工表。[a:工资部门]要看工资，[b:人事部门]要看姓名和分行。', en: 'the **Staff** relation: [a:payroll] and [b:HR]', draw: staff(58, VY, { tone: who }) },
    { say: '那就**竖着切**，各拿各要用的**列**。', en: '**vertical fragmentation**', draw: { ...pay, ...hr(who), ...names } },
    { say: '可是看[a:左边]：这 4 个工资，是谁的？对不上了。', en: 'the two parts cannot be matched any more', draw: { ...pay, ...hr(who), ...names, ...each('q', ALL, r => label(KX + 46, VY + 25 * (r + 1.5), '?', 'bad', { wait: r * 90 })) } },
    { say: '所以[l:主键 staffNo] 两边都要留。这不算违反“不重复”。', en: 'the [l:primary key] is kept in **both** fragments', draw: { ...pay, ...hr(withKey), ...key2, ...names } },
    { say: '每块都比原来小，还能放到用它的站点，所以更快。', en: '**smaller** fragments, stored at the **site that needs them**', draw: { b1: box(8, 44, 138, 180, '工资部门的站点', 'a'), b2: box(154, 44, 206, 180, '人事部门的站点', 'b'), ...pay, ...hr(withKey), ...key2 } },
    { say: '要拼回去，就拿 [l:staffNo] 一行一行对上。这叫**自然连接** ⋈。', en: '**Natural join** (⋈), not Union', draw: { ...pay, ...hr(withKey), ...key2, ...names, ...each('j', ALL, r => arrow(KX + 121, VY + 25 * (r + 1.5), RX - 2, VY + 25 * (r + 1.5), 'l', { wait: r * 160 })) } },
    { say: '对上以后，还是原来那张表。', en: 'S1 ⋈ S2 = Staff', draw: { ...staff(58, VY, { tone: withKey }), u: code(180, 58, 'S1 ⋈ S2 = Staff', '', { mid: true }) } },
  ],
  after: 5, at: { q19: 3 },
};
