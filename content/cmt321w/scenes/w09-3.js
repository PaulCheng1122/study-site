// 第 9 周 ③：分片、分配、复制
import { box, tile, text, label, code, arrow, line, each, paint, pick, tableOf } from '../../../assets/draw.js';
import { customer, byCity, SX, W, BIG, cue, blank } from './parts.js';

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

// ---- 5 个目标：一个目标一个小场景 ----
const put1 = (i, t, tone, n = 1, more) => tile(SX[i] + 10, SY + 27 + n * 30, 84, 25, t, tone, { ...W, ...more });
const CN = ['槟城', '吉隆坡', '怡保'];
const towns = (tone = []) => each('s', [0, 1, 2], i => box(SX[i], SY, 104, SH, CN[i], tone[i]));
export const n04 = {
  cover: [5, '0 40 360 210'],
  frames: [
    { say: '① 哪里[ok:用得最多]，就存在哪里附近。槟城的销售放槟城。', en: '**locality of reference**: store data **near its use**', draw: { ...towns(['ok']), d: put1(0, '槟城销售', 'a'), u: tile(18, 40, 84, 30, '天天查', 'ok', W), g: arrow(60, 74, 60, 112, 'ok') } },
    { say: '② [bad:槟城坏了]，吉隆坡还有**副本**。更可靠，更可用。', en: '**reliability and availability**, improved by **replication**', draw: { ...towns(['bad', 'ok']), d: put1(0, '槟城销售', 'dim'), c: put1(1, '槟城 副本', 'a'), x: label(60, 96, '坏了 ✕', 'bad', BIG), y: label(180, 96, '还能查', 'ok', BIG) } },
    { say: '③ 分得不好：一处[bad:挤爆]，两处**闲着**。性能就差了。', en: 'poor allocation → [bad:bottleneck] or underused', draw: { ...towns(['bad', 'dim', 'dim']), ...each('d', [0, 1, 2], j => put1(0, ['槟城销售', '吉隆坡销售', '怡保销售'][j], 'bad', j)), ...each('g', [0, 1, 2, 3, 4], i => arrow(28 + i * 16, 76, 28 + i * 16, 112, 'bad', { wait: i * 80 })), x: label(60, 58, '全都来这里', 'bad'), y: label(180, 180, '闲着', 'dim'), z: label(300, 180, '闲着', 'dim') } },
    { say: '④ 看各处存储**有多少、多少钱**，再和①**权衡**。', en: '**storage capacities and costs**, balanced against locality', draw: { ...towns(), ...each('d', [0, 1, 2], i => tile(SX[i] + 14, SY + 112 - [30, 78, 50][i], 76, [30, 78, 50][i], ['小、贵', '大、便宜', '中等'][i], ['bad', 'ok', ''][i], W)), t: label(180, 96, '多存这里', 'ok', BIG) } },
    { say: '⑤ 通信要省。每处都有副本，**读**自己那份最[ok:便宜]。', en: '**communication costs**: retrieval is [ok:cheapest]', draw: { ...towns(), ...each('d', [0, 1, 2], i => put1(i, '同一份', 'a')), ...each('u', [0, 1, 2], i => label(SX[i] + 52, 74, '读', 'ok', BIG)), ...each('g', [0, 1, 2], i => arrow(SX[i] + 52, 114, SX[i] + 52, 86, 'ok', { wait: i * 120 })) } },
    { say: '可是**更新**时三份都要改，才能一致。通信反而[bad:变多]。', en: 'keeping copies **consistent** [bad:increases] the cost', draw: { ...towns(), ...each('d', [0, 1, 2], i => put1(i, '同一份', 'bad')), w: label(60, 58, '改一次', 'bad', BIG), v: line(60, 70, 60, 90, 'bad'), h: line(60, 90, 300, 90, 'bad'), ...each('g', [0, 1, 2], i => arrow(SX[i] + 52, 90, SX[i] + 52, 114, 'bad', { wait: i * 160 })) } },
    { say: '5 个目标，看到什么选哪个。', en: 'five **objectives**', draw: cue([['离用的地方近', '访问的局部性', 'locality of reference', 'a'], ['坏了还有副本', '可靠、可用', 'reliability and availability', 'ok'], ['别挤爆、别闲着', '性能过得去', 'acceptable performance', 'b'], ['存储够不够、贵不贵', '存储平衡', 'balanced storage and costs', 'l'], ['少走网络', '通信成本最小', 'minimal communication costs', 'a']], { w: 122 }) },
  ],
  after: 6, at: { q04: 0, q05: 5 },
};

// ---- 4 种放法的对照表：一次看一种，再横着比 ----
const ASK = [['访问的局部性', 'locality'], ['可靠、可用', 'reliability'], ['性能', 'performance'], ['存储成本', 'storage cost'], ['通信成本', 'communication']];
const plan = (zh, en, vals) => ({ t: label(180, 16, `${zh}  ${en}`, 'l', BIG), ...Object.assign({}, ...ASK.map(([z, e], i) => ({ [`z${i}`]: text(10, 49 + i * 52, z), [`e${i}`]: text(10, 66 + i * 52, e, 'dim'), [`v${i}`]: tile(116, 40 + i * 52, 236, 36, vals[i][0], vals[i][1], W) }))) });
const PL = ['集中式', '分片式', '完全复制', '选择性复制'];
const bars = (vals, cap) => ({ ...each('z', [0, 1, 2, 3], i => text(10, 62 + i * 58, PL[i])), ...each('v', [0, 1, 2, 3], i => tile(92, 44 + i * 58, vals[i][0], 36, '', vals[i][2])), ...each('w', [0, 1, 2, 3], i => text(100 + vals[i][0], 62 + i * 58, vals[i][1], vals[i][2], BIG)), t: label(180, 20, cap, 'l', BIG) });
export const n06 = {
  cover: [4, '4 34 330 230'],
  frames: [
    { say: '先记这头。**集中式**：除了存储省，别的都[bad:最差]。', en: '**centralized**', draw: plan('集中式', 'Centralized', [['Lowest', 'bad'], ['Lowest', 'bad'], ['Unsatisfactory', 'bad'], ['Lowest', 'ok'], ['Highest', 'bad']]) },
    { say: '再记那头。**完全复制**：读[ok:最好]，存储[bad:最贵]，更新也贵。', en: '**complete replication**', draw: plan('完全复制', 'Complete replication', [['Highest', 'ok'], ['Highest', 'ok'], ['Best for read', 'ok'], ['Highest', 'bad'], ['High for update; low for read', 'b']]) },
    { say: '**分片式**：单看一块数据不可靠，看整个系统就可靠。', en: '**fragmented**   (* if well designed)', draw: plan('分片式', 'Fragmented', [['High*', 'ok'], ['Low for item; high for system', 'b'], ['Satisfactory*', ''], ['Lowest', 'ok'], ['Low*', 'ok']]) },
    { say: '**选择性复制**：和分片式只差一格，[l:存储成本]。', en: '**selective replication**: storage is [l:Average]', draw: plan('选择性复制', 'Selective replication', [['High*', 'dim'], ['Low for item; high for system', 'dim'], ['Satisfactory*', 'dim'], ['Average', 'l'], ['Low*', 'dim']]) },
    { say: '横着比**存储成本**：副本越多越贵。没副本的两个都最低。', en: '**storage cost**: complete replication is [bad:highest]', draw: bars([[40, '最低 Lowest', 'ok'], [40, '最低 Lowest', 'ok'], [150, '最高 Highest', 'bad'], [90, '中等 Average', 'l']], '存储成本 storage cost') },
    { say: '横着比**通信成本**：[bad:集中式最高]，人人都要跨网络来查。', en: '**communication cost**: centralized is [bad:highest]', draw: bars([[150, '最高 Highest', 'bad'], [40, '低 Low*', 'ok'], [90, '更新高，读低', 'b'], [40, '低 Low*', 'ok']], '通信成本 communication cost') },
  ],
  after: 4, at: { 'q07.0': 4, 'q07.1': 5 },
};

// ---- 分片的优点、缺点 ----
export const n07 = {
  cover: [2, '0 24 360 222'],
  frames: [
    { say: '一个应用只用表的**一部分**。那就拿这一部分来分。', en: '[ok:usage]: **subsets of relations**', draw: { ...whole(92, r => (r < 0 ? '' : r % 2 ? 'dim' : 'a')), u: tile(110, 24, 140, 32, '槟城分行的应用', 'a', W), g: arrow(180, 60, 180, 88, 'a'), t: label(180, 242, '只用得到这两行', 'a') } },
    { say: '数据就在用它的地方；**用不到的，不存**。', en: '[ok:efficiency]: **near** where it is used most', draw: { ...towns(), ...each('d', [0, 1, 2], i => put1(i, `${CN[i]}客户`, FT[i])), ...each('u', [0, 1, 2], i => label(SX[i] + 52, 74, `${CN[i]}的人`)), ...each('g', [0, 1, 2], i => arrow(SX[i] + 52, 86, SX[i] + 52, 114, 'ok', { wait: i * 120 })) } },
    { say: '一个事务拆成几个**子查询**，在几块上[ok:同时]做。', en: '[ok:parallelism]: several **subqueries**', draw: { ...towns(['ok', 'ok', 'ok']), ...each('d', [0, 1, 2], i => put1(i, `子查询 ${i + 1}`, 'ok')), t: tile(110, 34, 140, 34, '一个事务', 'l', W), ...each('g', [0, 1, 2], i => arrow(140 + i * 40, 72, SX[i] + 52, 112, 'ok')) } },
    { say: '吉隆坡的数据没存在槟城，槟城[bad:没权限]的人就拿不到。', en: '[ok:security]: not available to **unauthorized users**', draw: { ...towns(), ...each('d', [0, 1, 2], i => put1(i, `${CN[i]}客户`, FT[i])), u: tile(10, 34, 100, 34, '想偷看吉隆坡', 'bad', W), g: arrow(60, 72, 60, 112, 'bad'), x: text(78, 94, '这里没有 ✕', 'bad') } },
    { say: '缺点一：要从好几处取数据的**全局应用**，可能[bad:更慢]。', en: '[bad:performance]: **global applications** may be slower', draw: { ...towns(), ...each('d', [0, 1, 2], i => put1(i, `${CN[i]}客户`, FT[i])), t: tile(100, 28, 160, 34, '月报：三处都要', 'bad', W), ...each('g', [0, 1, 2], i => arrow(SX[i] + 52, 112, 140 + i * 40, 66, 'bad', { wait: i * 400 })) } },
    { say: '缺点二：有依赖的数据被切到两处，**完整性**[bad:更难管]。', en: '[bad:integrity]: **functional dependencies** are split', draw: { ...towns(), d: put1(0, '邮编', 'a'), e: put1(2, '城市', 'b'), h: line(60, 262, 300, 262, 'bad'), h0: line(60, 240, 60, 262, 'bad'), h1: line(300, 240, 300, 262, 'bad'), t: label(180, 280, '邮编决定城市，却要跨网络才能查', 'bad') } },
    { say: '[ok:优点 4 个]，[bad:缺点 2 个]。这里安全是优点，性能是缺点。', en: '**4 advantages**, **2 disadvantages**', draw: { hp: label(92, 40, '优点', 'ok', BIG), hc: label(268, 40, '缺点', 'bad', BIG), mid: line(180, 26, 180, 262, 'dim'), ...each('p', [0, 1, 2, 3], i => tile(12, 62 + i * 50, 160, 38, ['贴合用法 usage', '效率 efficiency', '并行 parallelism', '安全 security'][i], 'ok', W)), ...each('c', [0, 1], i => tile(188, 62 + i * 50, 160, 38, ['性能 performance', '完整性 integrity'][i], 'bad', W)) } },
  ],
  after: 6, at: { q12: 6, 'q13.0': 3, 'q13.1': 2, q14: 4 },
};

// ---- 4 种切法 ----
const cutH = (p, x, y, o) => blank(p, x, y, 4, 3, r => (r < 2 ? 'a' : 'b'), { ...o, dy: r => (r < 2 ? 0 : 12) });
const cutV = (p, x, y, o) => blank(p, x, y, 4, 3, (r, c) => (c < 1 ? 'a' : 'b'), { ...o, dx: (r, c) => (c < 1 ? 0 : 12) });
const cutM = (p, x, y, o) => blank(p, x, y, 4, 3, (r, c) => (c < 1 ? 'a' : r < 2 ? 'b' : 'l'), { ...o, dx: (r, c) => (c < 1 ? 0 : 12), dy: (r, c) => (c < 1 ? 0 : r < 2 ? 0 : 12) });
const dept = tableOf([['dept', 48], ['region', 62]], [['10', 'North'], ['20', 'North'], ['30', 'South'], ['40', 'South']]);
const emp = tableOf([['name', 58], ['dept', 48]], [['Aina', '10'], ['Raj', '20'], ['Wei', '30'], ['Mei', '40']]);
const half = r => (r < 0 ? '' : r < 2 ? 'a' : 'b');
const split2 = (T, x, y1, y2, p, tone = half) => ({ ...T(x, y1, { rows: [0, 1], tone, p }), ...T(x, y2, { rows: [2, 3], tone, p, headP: `${p}k` }) });
const cap9 = (x, y, zh, en, tone) => ({ [`t${x}${y}`]: label(x, y, zh, tone, BIG), [`e${x}${y}`]: label(x, y + 18, en, 'dim') });
export const n09 = {
  cover: [5, '10 0 340 300'],
  frames: [
    { say: '**横着切**：每一块是一部分[a:行]。', en: '**horizontal** fragmentation', draw: { ...cutH('g', 90, 90, { w: 60, h: 28 }), ...cap9(180, 50, '水平分片', 'some rows') } },
    { say: '**竖着切**：每一块是一部分[a:列]。', en: '**vertical** fragmentation', draw: { ...cutV('g', 84, 90, { w: 60, h: 28 }), ...cap9(180, 50, '垂直分片', 'some columns') } },
    { say: '**两种都用**：先竖后横，或者先横后竖。', en: '**mixed** fragmentation', draw: { ...cutM('g', 84, 90, { w: 60, h: 28 }), ...cap9(180, 50, '混合分片', 'both') } },
    { say: '部门表按地区切成两块。员工表**跟着它**切。', en: '**derived** fragmentation', draw: { ...split2(dept, 30, 62, 176, 'd'), ...split2(emp, 222, 62, 176, 'm'), t0: label(85, 42, '部门 DEPT'), t1: label(275, 42, '员工 EMP'), g0: arrow(146, 112, 214, 112, 'a'), g1: arrow(146, 226, 214, 226, 'b', { wait: 200 }), f: label(180, 94, '跟着', 'l') } },
    { say: '看员工表：切的还是[a:行]。所以派生是**水平分片的一种**。', en: '**derived** is a kind of **horizontal**', draw: { ...split2(emp, 126, 62, 176, 'm'), t1: label(180, 42, '员工 EMP'), y: text(248, 120, '这几行一块', 'a'), z: text(248, 234, '这几行一块', 'b') } },
    { say: '4 种放一起。派生和水平，切出来的样子一样。', en: 'horizontal, vertical, mixed, **derived**', draw: { ...cutH('g', 40, 44, { w: 32, h: 16 }), ...cutV('h', 214, 44, { w: 32, h: 16 }), ...cutM('i', 34, 198, { w: 32, h: 16 }), ...cutH('j', 220, 198, { w: 32, h: 16 }), ...cap9(88, 8, '水平', 'horizontal', 'a'), ...cap9(268, 8, '垂直', 'vertical', 'a'), ...cap9(88, 162, '混合', 'mixed', 'a'), ...cap9(268, 162, '派生：跟着别的表', 'derived', 'a') } },
  ],
  after: 5, at: { q27: 4 },
};

// ---- 例子：房产表按类型切 ----
const PROP = [['PA14', 'House'], ['PG21', 'House'], ['PL94', 'Flat'], ['PG4', 'Flat'], ['PG36', 'Flat'], ['PG16', 'Flat'], ['PX1', 'Shop']];
const prop = tableOf([['propertyNo', 82], ['type', 60]], PROP);
const kind = r => (r < 0 ? '' : r < 2 ? 'a' : r < 6 ? 'b' : 'bad');
const p12 = (o = {}) => ({ ...prop(20, 72, { rows: [0, 1], tone: kind }), ...prop(198, 72, { rows: [2, 3, 4, 5], tone: kind, headP: 'k' }), n1: label(91, 52, 'P1', 'a', BIG), n2: label(269, 52, 'P2', 'b', BIG), ...o });
export const n11 = {
  cover: [1, '10 60 340 150'],
  frames: [
    { say: '6 套房。[a:House] 两套，[b:Flat] 四套。按**类型**切。', en: 'PropertyForRent, by **type**', draw: { ...prop(109, 60, { rows: [0, 1, 2, 3, 4, 5], tone: kind }) } },
    { say: '用**选择** σ：House 的行归 [a:P1]，Flat 的行归 [b:P2]。', en: "P1 = **σ** type = 'House'; P2 = **σ** type = 'Flat'", draw: p12({ s1: code(91, 226, "σ type = 'House'", 'a', { mid: true }), s2: code(269, 226, "σ type = 'Flat'", 'b', { mid: true }) }) },
    { say: '不丢：2 + 4 = 6，每套房都有地方去。这是**完备性**。', en: '**completeness**: every tuple is in P1 or P2', draw: p12({ s1: label(91, 226, '2 行', 'ok', BIG), pl: label(180, 226, '+', 'ok', BIG), s2: label(269, 226, '4 行', 'ok', BIG), s3: label(180, 254, '= 6 行，一行没丢', 'ok', BIG) }) },
    { say: '拼得回：上下一叠，用**并** ∪，不是 join。', en: '**reconstruction**: P1 **∪** P2', draw: { ...prop(109, 60, { rows: [0, 1, 2, 3, 4, 5], tone: kind }), u: code(180, 40, 'P1 ∪ P2 = PropertyForRent', '', { mid: true }) } },
    { say: '不重复：没有哪套房**又是** House **又是** Flat。', en: '**disjointness**: no overlap', draw: p12({ m: line(181, 60, 181, 210, 'ok'), t: label(180, 236, '一套房只能在一边', 'ok', BIG) }) },
    { say: '来了一间 [bad:Shop]：两边都不收，**完备性**就破了。', en: "a new type [bad:'Shop'] breaks **completeness**", draw: { ...p12(), ...pick(prop(109, 215, { rows: [6], tone: kind, p: 'n' }), k => !/h\d/.test(k)), x: label(180, 224, '没有地方放', 'bad', BIG) } },
  ],
  after: 1, at: { q18: 3, q26: 5 },
};

// ---- 垂直分片：投影 π ----
export const n13 = {
  cover: [2, '4 48 354 168'],
  frames: [
    { say: '发工资的事务，每次都**一起用**[a:这两列]。', en: 'attributes used **jointly**', draw: { ...staff(58, VY, { tone: (r, c) => (c < 2 ? 'a' : 'dim') }), u: tile(76, 30, 84, 28, '发工资', 'a', W), g: arrow(118, 60, 118, 80, 'a') } },
    { say: '一起用的[a:列]归成一组，竖着切。这叫**垂直分片**。', en: '**vertical**: groups together **attributes**', draw: { ...pay, ...hr(withKey), ...key2, ...names } },
    { say: '写成 [a:π]，后面跟着要留的列。这个运算叫**投影**。', en: '**Projection** (π)', draw: { ...pay, ...hr(withKey), ...key2, c1: code(KX, 42, 'π staffNo, salary (Staff)', 'a'), c2: code(RX - 52, 240, 'π staffNo, name, branchNo (Staff)', 'b') } },
    { say: '一般的写法：[l:要留哪几列]，从[b:哪张表]里留。', en: '**π** [l:a1, …, an] ([b:R])', draw: { p: tile(50, 110, 44, 48, 'π', 'a', { cls: 'data' }), a: tile(100, 118, 124, 40, 'a1, …, an', 'l', { cls: 'data' }), r: tile(230, 110, 80, 48, '( R )', 'b', { cls: 'data' }), t0: label(72, 184, '投影', 'a'), t1: label(162, 184, '要留的列', 'l'), t2: label(270, 184, '原来的表', 'b') } },
    { say: '题干归的是[a:列]，就是垂直；归的是[b:行]，就是水平。', en: '[a:attributes] → vertical; [b:tuples] → horizontal', draw: cue([['groups together\nattributes 列', '垂直分片，π', 'vertical, Projection', 'a'], ['groups together\ntuples 行', '水平分片，σ', 'horizontal, Selection', 'b']], { w: 130 }) },
  ],
  after: 4, at: { 'q17.1': 2, q28: 4 },
};

// ---- 混合分片：先竖后横，再倒着拼回去 ----
const sr = (r, y, tone = withKey) => pick(staff(RX, y - 25, { rows: [r], use: [0, 2, 3], tone, headP: 'zz' }), k => !k.startsWith('zz'));
const S2T = (r, c) => (c === 0 ? 'l' : 'b');
const s2cut = tone => ({ ...pick(staff(RX, 52, { rows: [0], use: [0, 2, 3], tone }), k => /^h/.test(k)), ...sr(0, 77, tone), ...sr(2, 102, tone), ...sr(1, 142, tone), ...sr(3, 182, tone) });
const s1 = (tone = who) => ({ ...staff(KX + 62, VY - 10, { use: [1], tone, p: '', headP: '' }), ...staff(KX, VY - 10, { use: [0], p: 'z', tone: (r, c) => (tone === who ? 'l' : 'dim') }) });
const pieces = tone => ({ q1: label(151, 102, 'S21', tone), q2: label(151, 155, 'S22', tone), q3: label(151, 195, 'S23', tone) });
const plain2 = { ...pick(staff(RX, 72, { rows: [0], use: [0, 2, 3], tone: S2T }), k => /^h/.test(k)), ...sr(0, 97), ...sr(1, 122), ...sr(2, 147), ...sr(3, 172) };
export const n15 = {
  cover: [1, '4 44 354 170'],
  frames: [
    { say: '第一刀**竖着切**：[a:工资]归 S1，其他归 [b:S2]。', en: 'cut **vertically** into S1 and S2', draw: { ...s1(), ...plain2, n1: label(KX + 59, 54, 'S1', 'a', BIG), n2: label(RX + 94, 54, 'S2', 'b', BIG) } },
    { say: '第二刀，把 S2 按**分行**[b:横着切]成三块。', en: 'then cut S2 **horizontally** by branchNo', draw: { ...s1(), ...s2cut(S2T), ...pieces('b'), n1: label(KX + 59, 54, 'S1', 'a', BIG) } },
    { say: '切了两次、两个方向，就叫**混合分片**。先横后竖也算。', en: '**mixed** fragmentation', draw: { ...cutM('g', 24, 96, { w: 44, h: 26 }), ...blank('h', 200, 96, 4, 3, (r, c) => (r < 2 ? 'a' : c < 1 ? 'b' : 'l'), { w: 44, h: 26, dy: r => (r < 2 ? 0 : 12), dx: (r, c) => (r < 2 || c < 1 ? 0 : 12) }), t0: label(96, 70, '先竖，再横', '', BIG), t1: label(272, 70, '先横，再竖', '', BIG) } },
    { say: '两个方向，两个运算都要：[a:π] 管竖，[b:σ] 管横。', en: '**Selection and Projection**', draw: { a: tile(20, 96, 150, 48, 'π 投影：留哪些列', 'a', W), b: tile(190, 96, 150, 48, 'σ 选择：留哪些行', 'b', W), c: code(180, 186, 'σp ( πa1,…,an (R) )', '', { mid: true, cls: 'data mono' }), d: code(180, 214, 'πa1,…,an ( σp (R) )', '', { mid: true, cls: 'data mono' }) } },
    { say: '拼回去要**倒着来**。后切的先拼：三块用 ∪ 叠成 [b:S2]。', en: 'first **Union**: S21 ∪ S22 ∪ S23', draw: { ...s1((r, c) => 'dim'), ...plain2, u: code(180, 238, '① S21 ∪ S22 ∪ S23 = S2', 'b', { mid: true }) } },
    { say: '再用 ⋈ 把 [a:S1] 和 [b:S2] 按[l:主键]接起来。', en: 'then **Natural join**: S1 **⋈** (S21 ∪ S22 ∪ S23)', draw: { ...s1(), ...plain2, ...each('j', ALL, r => arrow(KX + 121, 109 + 25 * r, RX - 2, 109 + 25 * r, 'l', { wait: r * 140 })), u: code(180, 238, '② S1 ⋈ (S21 ∪ S22 ∪ S23) = Staff', '', { mid: true }) } },
    { say: '三条规则也过：没丢、拼得回；两边只重复了[l:主键]。', en: 'S1 and S2 share only the **primary key**', draw: { ...s1((r, c) => (c === 0 ? 'l' : 'dim')), ...paint(s2cut(S2T), 'dim', k => !/c0$|^h0$/.test(k)), ...paint(staff(KX, VY - 10, { use: [0], p: 'z' }), 'l'), ...pieces('dim'), t: label(180, 238, '只有主键两边都有，这是允许的', 'l', BIG) } },
  ],
  after: 5, at: { 'q21.0': 1, 'q21.1': 5 },
};

// ---- 派生分片：房产跟着员工切 ----
const par = tableOf([['staffNo', 66], ['branch', 62]], [['S01', 'B1'], ['S02', 'B2'], ['S03', 'B1']]);
const chi = tableOf([['propNo', 60], ['staffNo', 66]], [['P1', 'S01'], ['P2', 'S02'], ['P3', 'S03'], ['P4', 'S02']]);
const B = r => (r < 0 ? '' : r % 2 ? 'b' : 'a');
const CX = 218, PX = 14;
const heads = { ph: label(PX + 64, 34, '员工 Staff', '', BIG), ch: label(CX + 63, 34, '房产 Property', '', BIG) };
const parCut = (tone = B) => ({ ...par(PX, 54, { rows: [0, 2], tone, p: 'p' }), ...par(PX, 166, { rows: [1], tone, p: 'p', headP: 'pk' }) });
const chiCut = (tone = B) => ({ ...chi(CX, 54, { rows: [0, 2], tone, p: 'c' }), ...chi(CX, 166, { rows: [1, 3], tone, p: 'c', headP: 'ck' }) });
export const n16 = {
  cover: [2, '4 44 352 208'],
  frames: [
    { say: '两张表。每套房产记着**谁在管**：[l:staffNo]。', en: 'two relations, linked by [l:staffNo]', draw: { ...heads, ...par(PX, 70, { tone: (r, c) => (c === 0 ? 'l' : ''), p: 'p' }), ...chi(CX, 70, { tone: (r, c) => (c === 1 ? 'l' : ''), p: 'c' }), g: arrow(CX - 6, 107, PX + 134, 107, 'l'), f: label(180, 90, '谁在管', 'l') } },
    { say: '**先切员工表**：[a:B1 分行]一块，[b:B2 分行]一块。', en: 'the **parent** is fragmented first', draw: { ...heads, ...parCut(), ...chi(CX, 70, { tone: () => '', p: 'c' }) } },
    { say: '房产表**跟着切**：管它的员工在哪块，它就去哪块。', en: 'the **child** follows its parent', draw: { ...heads, ...parCut(), ...chiCut(), g0: arrow(146, 104, 212, 104, 'a'), g1: arrow(146, 204, 212, 204, 'b', { wait: 200 }), f0: label(180, 88, '跟着', 'a'), f1: label(180, 188, '跟着', 'b') } },
    { say: '用的运算叫**半连接** ⋉：只留下能对上[a:那一块]的房产。', en: '**Semijoin** (⋉)', draw: { ...heads, ...par(PX, 54, { rows: [0, 2], tone: B, p: 'p' }), ...chi(CX, 54, { tone: r => (r < 0 ? '' : r % 2 ? 'dim' : 'a'), p: 'c' }), k0: arrow(146, 92, 212, 92, 'a'), k2: arrow(146, 117, 212, 142, 'a', { wait: 200 }), t: code(180, 222, 'Property ⋉ Staff₁  →  P1, P3', 'a', { mid: true }), y: label(180, 246, '列还是房产表自己的列', 'dim') } },
    { say: '有[b:外键]的是 **child**，被切。有[a:主键]的是 **parent**，先切好。', en: '**child** holds the [b:foreign key]; **parent** the [a:primary key]', draw: { ph: label(PX + 64, 34, '父 parent', 'a', BIG), ch: label(CX + 63, 34, '子 child', 'b', BIG), ...par(PX, 70, { tone: (r, c) => (c === 0 ? 'a' : 'dim'), p: 'p' }), ...chi(CX, 70, { tone: (r, c) => (c === 1 ? 'b' : 'dim'), p: 'c' }), k0: label(PX + 33, 190, '主键', 'a', BIG), k1: label(CX + 93, 214, '外键', 'b', BIG) } },
    { say: '写成公式：[b:子]的第 i 块，等于子半连接[a:父]的第 i 块。', en: 'Ri = [b:R] **⋉**f [a:Si]', draw: { r: tile(30, 104, 60, 50, 'Ri', '', { cls: 'data' }), e: label(110, 130, '=', '', BIG), a: tile(130, 104, 50, 50, 'R', 'b', { cls: 'data' }), o: tile(190, 104, 66, 50, '⋉f', 'l', { cls: 'data' }), s: tile(266, 104, 60, 50, 'Si', 'a', { cls: 'data' }), t0: label(60, 178, '子的第 i 块'), t1: label(155, 178, '子表', 'b'), t2: label(223, 178, '按 f 对上', 'l'), t3: label(296, 178, '父的第 i 块', 'a') } },
  ],
  after: 2, at: { 'q17.2': 3, q22: 4, q23: 2 },
};

// ---- 4 种分片：怎么定义、怎么拼回去 ----
const kindCard = (pic, zh, en, rows) => ({ ...pic, t: text(196, 48, zh, '', BIG), e: text(196, 67, en, 'dim'), ...Object.assign({}, ...rows.map(([q, v, tone], i) => ({ [`q${i}`]: text(196, 104 + i * 48, q, 'dim'), [`v${i}`]: text(196, 123 + i * 48, v, tone, BIG) }))) });
const T17 = [['水平\nhorizontal', '行', 'σ', '∪'], ['垂直\nvertical', '列', 'π', '⋈'], ['混合\nmixed', '行和列', 'σ 和 π', '∪ 和 ⋈'], ['派生\nderived', '子表的行', '⋉', '课件没写']];
const O = { w: 48, h: 32 };
export const n17 = {
  cover: [4, '0 24 360 260'],
  frames: [
    { say: '**水平**：切行。用 [a:σ] 切，用 [b:∪] 拼。', en: 'define: [a:Selection]; rebuild: [b:Union]', draw: kindCard(cutH('g', 20, 80, O), '水平分片', 'horizontal', [['切的是', '行 tuples', ''], ['用什么切', 'σ Selection 选择', 'a'], ['用什么拼回去', '∪ Union 并', 'b']]) },
    { say: '**垂直**：切列。用 [a:π] 切，用 [b:⋈] 拼。', en: 'define: [a:Projection]; rebuild: [b:Natural join]', draw: kindCard(cutV('g', 14, 86, O), '垂直分片', 'vertical', [['切的是', '列 attributes', ''], ['用什么切', 'π Projection 投影', 'a'], ['用什么拼回去', '⋈ Natural join', 'b']]) },
    { say: '**混合**：行和列都切，所以两套运算都用上。', en: 'define: [a:σ and π]; rebuild: [b:∪ and ⋈]', draw: kindCard(cutM('g', 14, 80, O), '混合分片', 'mixed', [['切的是', '行和列', ''], ['用什么切', 'σ 和 π', 'a'], ['用什么拼回去', '∪ 和 ⋈', 'b']]) },
    { say: '**派生**：切子表的行，跟着父表。用[a:半连接] ⋉ 切。', en: 'define: [a:Semijoin]', draw: kindCard(cutH('g', 20, 80, O), '派生分片', 'derived', [['切的是', '子表的行', ''], ['用什么切', '⋉ Semijoin 半连接', 'a'], ['用什么拼回去', '课件没写', 'dim']]) },
    { say: '四种排在一起。先看清题目问的是[a:切]，还是[b:拼]。', en: '[a:define] ≠ [b:rebuild]', draw: { ...each('h', [0, 1, 2, 3], c => label([50, 142, 224, 312][c], 36, ['', '切什么', '用什么切', '用什么拼'][c], ['', '', 'a', 'b'][c], BIG)), ...Object.assign({}, ...T17.map((row, r) => each(`r${r}c`, [0, 1, 2, 3], c => tile([6, 104, 184, 268][c], 54 + r * 56, [90, 74, 78, 86][c], 46, row[c], c === 0 ? '' : c === 1 ? 'dim' : c === 2 ? 'a' : r === 3 ? 'dim' : 'b', W)))) } },
    { say: '最常考的一对：水平是 [a:σ] 切、[b:∪] 拼，垂直是 [a:π] 切、[b:⋈] 拼。', en: 'σ / ∪ and π / ⋈', draw: { ...cutH('g', 34, 118, { w: 36, h: 22 }), ...cutV('h', 212, 124, { w: 36, h: 22 }), t0: label(88, 40, '水平 horizontal', '', BIG), t1: label(272, 40, '垂直 vertical', '', BIG), a0: label(88, 70, '切 σ', 'a', BIG), a1: label(272, 70, '切 π', 'a', BIG), b0: label(88, 248, '拼 ∪', 'b', BIG), b1: label(272, 248, '拼 ⋈', 'b', BIG) } },
  ],
  after: 4, at: {},
};
