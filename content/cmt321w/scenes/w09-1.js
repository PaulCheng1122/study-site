// 第 9 周 ①：分布式数据库是什么
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { SX } from './parts.js';

// ---- 数据和软件：两个定义 ----
const CITY = ['槟城', '吉隆坡', '怡保'], CT = ['a', 'b', 'l'];
const offices = (y = 200) => each('s', [0, 1, 2], i => box(SX[i], y, 104, 74, CITY[i]));
const datas = (y = 200, tone = i => CT[i]) => each('d', [0, 1, 2], i => tile(SX[i] + 10, y + 32, 84, 28, `${CITY[i]}客户`, tone(i), { cls: 'word' }));
const wire = (y = 200, tone = 'dim') => ({ net: line(60, y - 26, 300, y - 26, tone), ...each('w', [0, 1, 2], i => line(SX[i] + 52, y - 26, SX[i] + 52, y, tone)) });
const soft = { sw: tile(68, 100, 224, 40, '分布式 DBMS（软件）', 'ok', { cls: 'word' }), dn: line(180, 140, 180, 174, 'dim') };

export const n02 = {
  cover: [5, '0 6 360 278'],
  frames: [
    { say: '一家公司，三个城市。各地客户的数据，存在各地的电脑上。', en: 'data at three **sites**', draw: { ...offices(120), ...datas(120) } },
    { say: '电脑分开放，用网络连着。这叫**物理上分布**。', en: '**physically distributed** over a **network**', draw: { ...offices(120), ...datas(120), ...wire(120, 'l'), t: label(180, 80, '网络 network', 'l') } },
    { say: '可这些数据是一家的，合起来才是全部客户。这叫**逻辑上相关**。', en: '**logically interrelated**', draw: { ...offices(150), ...datas(150), all: box(28, 40, 304, 62, '全部客户'), ...each('m', [0, 1, 2], i => tile(38 + i * 98, 66, 88, 26, `${CITY[i]}客户`, CT[i], { cls: 'word', from: { x: SX[i] + 10, y: 182 } })) } },
    { say: '这批**数据**，就叫[l:分布式数据库]。', en: '[l:distributed database] = **shared data**', draw: { ...offices(), ...datas(), ...wire(), t: label(180, 154, '分布式数据库：这些数据', 'l', { cls: 'big' }) } },
    { say: '管这些数据的**软件**，叫[ok:分布式 DBMS]。', en: '[ok:distributed DBMS] = the **software system**', draw: { ...offices(), ...datas(200, () => 'dim'), ...wire(), ...soft } },
    { say: '用户只管问软件，**感觉不到**数据分在三处。这叫**透明**。', en: 'the distribution is **transparent** to users', draw: { ...offices(), ...datas(200, () => 'dim'), ...wire(), ...soft, u: tile(130, 14, 100, 34, '用户', '', { cls: 'word' }), q: arrow(168, 50, 168, 96, ''), r: arrow(192, 96, 192, 50, 'ok', { wait: 300 }), qt: text(100, 74, '查客户'), rt: text(204, 74, '全部给你', 'ok') } },
    { say: '两个名字别对调：一个说[l:数据]，一个说[ok:软件]。', en: 'database = [l:data]; DBMS = [ok:software]',
      draw: { a: text(24, 84, 'Distributed database', 'l', { cls: 'big' }), az: text(24, 106, '分布式数据库', 'l'), ag: arrow(190, 94, 226, 94, 'dim'), ar: text(240, 86, '数据', 'l', { cls: 'big' }), ae: text(240, 106, 'shared data', 'l'), b: text(24, 184, 'Distributed DBMS', 'ok', { cls: 'big' }), bz: text(24, 206, '分布式 DBMS', 'ok'), bg: arrow(190, 194, 226, 194, 'dim'), br: text(240, 186, '软件', 'ok', { cls: 'big' }), be: text(240, 206, 'software system', 'ok') } },
  ],
  after: 6, at: { 'q01.0': 3, 'q01.1': 5 },
};

// ---- 数据集中放，还是分开放 ----
// 四个站点围着一个网络。db：哪几个站点有数据库；k：缩小多少
const PT = [[0, 0], [212, 0], [0, 168], [212, 168]];
const four = (p, X, Y, k, db, { names = ['总部', '分店 1', '分店 2', '分店 3'], tone = [], ask = [] } = {}) => ({
  ...each(`${p}s`, [0, 1, 2, 3], i => box(X + PT[i][0] * k, Y + PT[i][1] * k, 128 * k, (k < 1 ? 92 : 80) * k, names[i], tone[i])),
  ...each(`${p}d`, db, i => tile(X + PT[i][0] * k + 14 * k, Y + PT[i][1] * k + (k < 1 ? 50 : 36) * k, 100 * k, 32 * k, k < 1 ? 'DB' : '数据库 DB', 'l', { cls: 'word' })),
  [`${p}n`]: tile(X + 110 * k, Y + 106 * k, 120 * k, 36 * k, k < 1 ? '网络' : '网络 network', '', { cls: 'word' }),
  ...each(`${p}w`, [0, 1, 2, 3].filter(i => !ask.includes(i)), i => line(X + [100, 240, 100, 240][i] * k, Y + [k < 1 ? 94 : 82, k < 1 ? 94 : 82, 166, 166][i] * k, X + [130, 210, 130, 210][i] * k, Y + [104, 104, 144, 144][i] * k, 'dim')),
  ...each(`${p}a`, ask, (i, n) => { const o = [[130, 104, 100, 84], [240, 82, 212, 104], [100, 166, 130, 144], [240, 166, 210, 144]][i]; return arrow(X + o[0] * k, Y + o[1] * k, X + o[2] * k, Y + o[3] * k, 'a', { wait: i === 0 ? 500 : n * 120 }); }),
});

export const n06 = {
  cover: [2, '4 10 352 264'],
  frames: [
    { say: '一家公司，数据全放在[l:总部]的一台服务器上。', en: 'one database at **head office**', draw: four('p', 10, 20, 1, [0], { tone: ['l'] }) },
    { say: '分店自己没有数据，要查就[a:通过网络]去总部查。', en: 'users reach it **over a computer network**', draw: four('p', 10, 20, 1, [0], { tone: ['l'], ask: [1, 2, 3, 0] }) },
    { say: '这叫**分布式处理**。数据库还是**集中**的一个。', en: '**distributed processing**: a **centralized database**', draw: { ...four('p', 10, 20, 1, [0], { tone: ['l', 'dim', 'dim', 'dim'] }), c: label(74, 118, '只有这一份', 'l') } },
    { say: '换一种：数据分开存在好几个站点。这才是**分布式 DBMS**。', en: '**distributed DBMS**: data at **several sites**', draw: four('p', 10, 20, 1, [0, 1, 2], { names: ['站点 1', '站点 2', '站点 3', '站点 4'], tone: ['l', 'l', 'l', 'dim'] }) },
    { say: '两边**都有网络**。差别只看：数据有没有分开放。', en: 'a **network** alone does not make it distributed',
      draw: { t1: label(88, 44, '分布式处理', '', { cls: 'big' }), e1: label(88, 64, 'distributed processing', 'dim'), ...four('p', 6, 84, 0.48, [0], { names: ['', '', '', ''], tone: ['l'] }), z1: label(88, 236, '数据只在 1 处', 'l'),
        t2: label(272, 44, '分布式 DBMS', '', { cls: 'big' }), e2: label(272, 64, 'distributed DBMS', 'dim'), ...four('q', 190, 84, 0.48, [0, 1, 2], { names: ['', '', '', ''], tone: ['l', 'l', 'l'] }), z2: label(272, 236, '数据在 3 处', 'l'), mid: line(180, 34, 180, 246, 'dim') } },
  ],
  after: 4, at: { 'q02.0': 2, 'q02.1': 3 },
};

// ---- 三个站点，下面一条网线。后面几张都用这一套 ----
const W = { cls: 'word' }, BIG = { cls: 'big' }, I3 = [0, 1, 2];
const st = (tone = [], use = I3) => each('s', use, i => box(SX[i], 110, 104, 100, CITY[i], tone[i]));
const dbms = (tone = [], use = I3) => each('b', use, i => tile(SX[i] + 10, 138, 84, 22, 'DBMS', tone[i], W));
const dat = (tone = CT, use = I3) => each('d', use, i => tile(SX[i] + 10, 166, 84, 30, `${CITY[i]}客户`, tone[i], W));
const net = (tone = 'dim', use = I3) => ({ net: line(SX[use[0]] + 52, 236, SX[use.at(-1)] + 52, 236, tone), ...each('w', use, i => line(SX[i] + 52, 210, SX[i] + 52, 236, tone)), nt: label(180, 256, '网络 network', tone) });
const man = (i, t = '用户', tone = '') => tile(SX[i] + 17, 30, 70, 28, t, tone, W);
const ask = (i, tone) => arrow(SX[i] + 52, 62, SX[i] + 52, 104, tone);
const strip = (y, gap, tone = CT) => each('d', I3, i => tile(36 + i * 96 + (i - 1) * gap, y, 96, 32, `${CITY[i]}客户`, tone[i], W)); // 一整块，或者切开的三块

const DEPT = ['销售数据', '财务数据', '仓库数据'];
export const n01 = {
  cover: [4, '0 96 360 150'],
  frames: [
    { say: '做数据库的初衷：把业务数据**整合**到一处，也管住谁能看。', en: '**integrate** operational data, with **controlled access**', draw: { ...each('p', I3, i => tile(SX[i] + 12, 40, 80, 30, ['销售部', '财务部', '仓库'][i], CT[i], W)), ...each('q', I3, i => arrow(SX[i] + 52, 76, 130 + i * 50, 136, CT[i], { wait: i * 120 })), db: box(88, 142, 184, 80, '一个数据库', 'l'), c: label(180, 190, '全部业务数据', 'l', BIG) } },
    { say: '缺点：全都[bad:集中]在一处，部门之间成了**信息孤岛**。', en: '[bad:centralization] creates **islands of information**', draw: { ...each('p', I3, i => disc(SX[i] + 52, 70, 34, ['销售部', '财务部', '仓库'][i], CT[i])), g0: label(120, 76, '×', 'bad', BIG), g1: label(240, 76, '×', 'bad', BIG), db: box(88, 142, 184, 80, '一个数据库', 'bad'), c: label(180, 190, '全挤在这里', 'bad', BIG) } },
    { say: '有了计算机网络，数据就可以**分散**放。', en: 'networks encourage a **decentralized** way', draw: { ...st(), ...net('l') } },
    { say: '**逻辑上**：数据怎么归类。这里按部门分成三类。', en: '**logically** divided by division', draw: { t: label(180, 36, '全部业务数据'), ...each('k', I3, i => tile(36 + i * 96, 50, 96, 32, DEPT[i], CT[i], W)), ...st(['dim', 'dim', 'dim']), ...net() } },
    { say: '**物理上**：数据真的放在哪台机器。各放各的办公室。', en: '**physically** stored in different offices', draw: { ...st(), ...each('k', I3, i => tile(SX[i] + 10, 156, 84, 32, DEPT[i], CT[i], W)), ...net() } },
  ],
  after: 4, at: { q21: 1 },
};

export const n03 = {
  cover: [2, '0 96 360 150'],
  frames: [
    { say: '先当它是**一个**数据库：全部客户都在里面。', en: 'one **single logical database**', draw: { t: label(180, 116, '全部客户', '', BIG), ...strip(134, 0) } },
    { say: '把它切成几个**片段**。', en: 'split into **fragments**', draw: { ...strip(134, 14) } },
    { say: '片段放到各个**站点**。每个站点有**自己的 DBMS** 来管。', en: 'each site runs a **separate DBMS**', draw: { ...st(), ...dbms(['', '', '']), ...dat() } },
    { say: '槟城的人查槟城的客户，自己就能办。这是[ok:本地应用]。', en: '[ok:local application] → **local autonomy**', draw: { ...st(['ok', 'dim', 'dim']), ...dbms(['ok', 'dim', 'dim']), ...dat(['a', 'dim', 'dim']), u: man(0), q: ask(0, 'ok') } },
    { say: '槟城的人要查吉隆坡的客户，就走网络。这是[l:全局应用]。', en: '[l:global application]: uses data at **other sites**', draw: { ...st(['l', 'l', 'dim']), ...dbms(['l', 'l', 'dim']), ...dat(['dim', 'b', 'dim']), ...net(), u: man(0), q: ask(0, 'l'), go: line(60, 236, 180, 236, 'l'), g0: line(60, 210, 60, 236, 'l'), g1: arrow(180, 236, 180, 212, 'l', { wait: 250 }) } },
    { say: '全局应用**至少要有一个**。一个都没有，就[bad:不算] DDBMS。', en: '**at least one** global application', draw: { ...st(), ...dbms(), ...dat(), ...each('u', I3, i => man(i)), ...each('q', I3, i => ask(i, 'dim')), no: label(180, 246, '各管各的，互不往来', 'bad', BIG) } },
  ],
  after: 4, at: { q22: 3 },
};

const two = tone => each('e', [0, 1], i => tile(SX[i] + 10, 170, 84, 26, `${CITY[i]}客户`, tone[i], W)); // n04、n05：站点里的片段
const copy = more => tile(SX[1] + 10, 138, 84, 26, '槟城 副本', 'a', { ...W, ...more });

export const n04 = {
  cover: [3, '0 96 360 124'],
  frames: [
    { say: '第 1 条：数据是一家的，**共享**，**逻辑上相关**。', en: '**shared**, **logically related**', draw: { t: label(180, 116, '一家公司的客户', '', BIG), ...strip(134, 0) } },
    { say: '第 2 条：数据切成若干个**片段**。', en: 'divided into **fragments**', draw: { ...strip(134, 14) } },
    { say: '第 3 条：片段**可以**复制。这里只给[a:槟城]做了副本。', en: 'fragments **may be replicated**', draw: { ...strip(134, 14), cp: tile(22, 186, 96, 32, '槟城 副本', 'a', { ...W, from: { x: 22, y: 134 } }) } },
    { say: '第 4 条：片段和副本，**分配**到各个站点。', en: 'fragments and **replicas** are **allocated to sites**', draw: { ...st(), ...each('d', I3, i => tile(SX[i] + 10, 170, 84, 26, `${CITY[i]}客户`, CT[i], W)), cp: copy() } },
    { say: '是“可以”，不是“必须”。看到 [bad:must be] 就是错的。', en: '**may be** replicated, not [bad:must be]', draw: { a: tile(40, 84, 130, 40, 'may be ✓', 'ok', { cls: 'data' }), at: text(186, 100, '可以复制', 'ok', BIG), ax: text(186, 118, '不复制也行'), b: tile(40, 164, 130, 40, 'must be ✗', 'bad', { cls: 'data' }), bt: text(186, 180, '必须复制', 'bad', BIG), bx: text(186, 198, '课件没有这样说') } },
  ],
  after: 3, at: { q04: 4 },
};

export const n04b = {
  cover: [3, '0 12 360 234'],
  frames: [
    { say: '第 5 条：各站点用**通信网络**连起来。', en: 'linked by a **communications network**', draw: { ...st(), ...net('l') } },
    { say: '第 6 条：每个站点的数据，由一个 **DBMS** 管。', en: 'a **DBMS** controls the data at every site', draw: { ...st(), ...dbms(['l', 'l', 'l']), ...dat(), ...net() } },
    { say: '第 7 条：本地的事，每个 DBMS **自己**就能办。', en: 'runs [ok:local applications] **autonomously**', draw: { ...st(), ...dbms(['ok', 'ok', 'ok']), ...dat(), ...net(), ...each('u', I3, i => man(i, '本地应用', 'ok')), ...each('q', I3, i => ask(i, 'ok')) } },
    { say: '第 8 条：每个 DBMS **至少**参加一个[l:全局应用]。', en: '**at least one** [l:global application]', draw: { ...st(), ...dbms(['l', 'l', 'l']), ...dat(), ...net(), g: tile(25, 30, 310, 28, '全局应用：查全部客户', 'l', W), ...each('q', I3, i => ask(i, 'l')) } },
    { say: '三家店各用各的，没人用到别处的数据，就[bad:不算] DDBMS。', en: 'no global application: [bad:not a DDBMS]', draw: { ...st(), ...dbms(), ...dat(), ...each('u', I3, i => man(i, '本地应用')), ...each('q', I3, i => ask(i, 'dim')), no: label(180, 246, '没有全局应用', 'bad', BIG) } },
    { say: '另外：**不是每个站点**都要有数据库。怡保就可以没有。', en: '**not all sites** have their own database', draw: { ...st(['', '', 'l']), ...dbms([], [0, 1]), ...dat(CT, [0, 1]), ...net(), z: label(300, 172, '没有数据库', 'l') } },
  ],
  after: 3, at: { q03: 4, q05: 5 },
};

const real = tone => ({ ...st([tone, tone, tone]), ...each('d', I3, i => tile(SX[i] + 10, 170, 84, 26, `${CITY[i]}客户`, tone || CT[i], W)), cp: { ...copy(), tone: tone || 'a' }, ...net() });
export const n05 = {
  cover: [2, '0 0 360 246'],
  frames: [
    { say: '实际上：数据切成了**片段**，放在不同的电脑上，还有**副本**。', en: '**fragments**, different computers, **replicas**', draw: real('') },
    { say: '这些细节，系统全都**藏起来**。', en: 'the system **hides** all this', draw: { ...real('dim'), sys: tile(8, 62, 344, 32, 'DDBMS 挡在前面', 'ok', W) } },
    { say: '用户看到的，就像[l:一个集中式的系统]。这叫**透明性**。', en: '**transparency**: looks like a [l:centralized system]', draw: { ...real('dim'), sys: tile(80, 62, 200, 32, '看起来：一个数据库', 'l', W), u: tile(130, 4, 100, 28, '用户', '', W), q: arrow(180, 35, 180, 58, 'l') } },
    { say: '好处归[ok:用户]：不用管数据在哪，用起来方便。', en: '[ok:end-users] get a lot of functionality', draw: { u: tile(20, 90, 150, 44, '用户', 'ok', W), ut: label(95, 160, '方便', 'ok', BIG), m: tile(190, 90, 150, 44, '做系统的人', 'dim', W) } },
    { say: '难处归[bad:做系统的人]：DDBMS 更难做出来。', en: '[bad:difficult to implement]', draw: { u: tile(20, 90, 150, 44, '用户', 'ok', W), ut: label(95, 160, '方便', 'ok', BIG), m: tile(190, 90, 150, 44, '做系统的人', 'bad', W), mt: label(265, 160, '更难实现', 'bad', BIG) } },
  ],
  after: 2, at: { 'q06.0': 2, 'q06.1': 4 },
};

// ---- 并行 DBMS ----
const J = [0, 1, 2, 3], cpu = (i, tone) => tile(20 + i * 84, 140, 68, 34, 'CPU', tone, W), hd = (i, tone) => tile(20 + i * 84, 196, 68, 28, '磁盘', tone, W);
const job = (i, x, y, tone) => tile(x, y, 68, 30, `任务 ${i + 1}`, tone, W);
const par = tone => ({ ...each('c', J, i => cpu(i, tone)), ...each('h', J, i => hd(i, '')), ...each('v', J, i => line(54 + i * 84, 174, 54 + i * 84, 196, 'dim')) });
export const n07 = {
  cover: [2, '0 60 360 176'],
  frames: [
    { say: '只有**一个处理器**：四个任务只能[bad:排队]，一个一个来。', en: 'a **single processor** cannot keep up', draw: { c0: cpu(0, 'bad'), h0: hd(0, ''), v0: line(54, 174, 54, 196, 'dim'), ...each('j', J, i => job(i, 20 + i * 84, 70, i ? 'dim' : 'a')), q: arrow(54, 104, 54, 136, 'a'), t: text(110, 162, '后面三个在等', 'bad') } },
    { say: '换成**好几个**处理器和磁盘。', en: '**multiple processors and disks**', draw: { ...par('l'), ...each('j', J, i => job(i, 20 + i * 84, 70, 'dim')) } },
    { say: '四个任务**同时**做。这叫[ok:并行]。', en: 'operations run [ok:in parallel]', draw: { ...par('ok'), ...each('j', J, i => job(i, 20 + i * 84, 70, 'a')), ...each('q', J, i => arrow(54 + i * 84, 104, 54 + i * 84, 136, 'ok')) } },
    { say: '它还是**一个 DBMS**。这样做，为的是[ok:更快]。', en: 'one DBMS, to [ok:improve performance]', draw: { bx: box(6, 112, 348, 126, '一个并行 DBMS', 'l'), ...par('ok'), ...each('j', J, i => job(i, 20 + i * 84, 50, 'a')) } },
    { say: '人们要它做到三样：**划算地扩展**、**可靠**、**快**。', en: '**cost-effective scalability**, **reliability**, **performance**', draw: each('z', I3, i => tile(60, 70 + i * 58, 240, 40, ['花得起地扩展  scalability', '可靠  reliability', '快  performance'][i], ['a', 'b', 'ok'][i], { ...W, wait: i * 200 })) },
    { say: '它不要求数据分在各地，所以和 DDBMS **不是一回事**。', en: '**parallel** DBMS ≠ **distributed** DBMS', draw: { a: label(88, 76, '并行 DBMS', 'ok', BIG), a1: label(88, 98, '多个处理器一起算'), ...each('m', I3, i => tile(20 + i * 48, 120, 40, 30, 'CPU', 'ok', W)), a2: box(10, 108, 156, 54, '', 'dim'), b: label(272, 76, 'DDBMS', 'l', BIG), b1: label(272, 98, '数据分在各地'), ...each('n', I3, i => tile(206, 114 + i * 40, 132, 30, CITY[i], CT[i], W)) } },
  ],
  after: 3, at: { q07: 3 },
};

// 三种架构，一列一列画。share：mem 共用内存、disk 共用磁盘、none 都不共用；n 个处理器
const arch = (p, X, w, n, share, tone = {}) => {
  const g = (w - 8) / n, seq = [...Array(n).keys()], cx = i => X + 4 + g * i + g / 2, bw = g - 5, own = share !== 'mem', small = w < 150, N = share === 'none' ? 196 : own ? 142 : 100;
  return {
    ...each(`${p}c`, seq, i => tile(cx(i) - bw / 2, 44, bw, 30, 'CPU', tone.c, W)),
    ...(own ? each(`${p}m`, seq, i => tile(cx(i) - bw / 2, 86, bw, 28, '内存', tone.m, W)) : {}),
    ...(share === 'none' ? each(`${p}h`, seq, i => tile(cx(i) - bw / 2, 126, bw, 28, '磁盘', tone.h, W)) : {}),
    ...each(`${p}v`, seq, i => line(cx(i), share === 'none' ? 154 : own ? 114 : 74, cx(i), N, tone.n || 'dim')),
    [`${p}n`]: tile(X + 4, N, w - 8, 24, small ? '网络' : '互连网络', tone.n || '', W),
    ...(share === 'mem' ? { [`${p}M`]: tile(X + w * 0.2, 152, w * 0.6, 32, small ? '内存' : '一块内存，大家用', 'l', W), [`${p}k`]: line(X + w / 2, 124, X + w / 2, 152, 'dim') } : {}),
    ...(share !== 'none' ? { [`${p}D`]: tile(X + w * 0.2, 208, w * 0.6, 32, small ? '磁盘' : own ? '磁盘，大家用' : '磁盘', 'l', W), [`${p}K`]: line(X + w / 2, own ? 166 : 184, X + w / 2, 208, 'dim') } : {}),
  };
};
export const n08 = {
  cover: [6, '0 34 360 216'],
  frames: [
    { say: '名字说的就是**共用什么**。第一种：共用[l:内存]，绑得**紧**。', en: '[l:shared memory] (SMP): **tightly coupled**', draw: arch('p', 40, 280, 3, 'mem') },
    { say: '处理器一多，都挤中间这条网络，就[bad:堵住]了。', en: 'the **interconnection network** is a [bad:bottleneck]', draw: arch('p', 10, 340, 6, 'mem', { n: 'bad' }) },
    { say: '第二种：内存各有各的，只共用[l:磁盘]，绑得**松**。', en: '[l:shared disk] (**clusters**): **loosely coupled**', draw: arch('p', 40, 280, 3, 'disk', { m: 'a' }) },
    { say: '内存不抢了，就[ok:不堵]。数据也不用分开放。', en: 'for **inherently centralized** applications', draw: arch('p', 40, 280, 3, 'disk', { m: 'ok', n: 'ok' }) },
    { say: '第三种：内存、磁盘都各有各的，**什么都不共用**。', en: '[l:shared nothing] (**MPP**)', draw: arch('p', 40, 280, 3, 'none', { m: 'a', h: 'a' }) },
    { say: '它**更容易扩展**。但要的数据[ok:就在本地]，才最好。', en: '**more scalable**; best when data is [ok:stored locally]', draw: { ...arch('p', 10, 340, 5, 'none', { m: 'a', h: 'ok' }), t: label(180, 246, '加一台，就多一整套', 'l') } },
    { say: '从左到右，共用的**越来越少**。', en: 'shared memory → shared disk → shared nothing', draw: { ...arch('p', 2, 112, 3, 'mem'), ...arch('q', 124, 112, 3, 'disk', { m: 'a' }), ...arch('r', 246, 112, 3, 'none', { m: 'a', h: 'a' }), t0: label(58, 266, '共用内存、磁盘'), t1: label(180, 266, '只共用磁盘'), t2: label(302, 266, '都不共用') } },
  ],
  after: 6, at: { q08: 1, q09: 0, 'q10.0': 4, 'q10.1': 2, 'q10.2': 0, q11: 3, q13: 5 },
};

const lr = ({ room = '', adm, wire: wt = 'dim', far = '' }) => ({
  a: label(88, 30, '无共享', 'l', BIG), b: label(272, 30, 'DDBMS', '', BIG),
  room: box(8, 46, 160, 196, '同一个站点', room), ...each('m', I3, i => tile(48, 72 + i * 54, 108, 34, `机器 ${i + 1}`, 'l', W)), na: line(28, 89, 28, 197, wt), ...each('x', I3, i => line(28, 89 + i * 54, 48, 89 + i * 54, wt)),
  ...each('c', I3, i => box(212, 46 + i * 68, 140, 60, CITY[i], far)), nb: line(196, 76, 196, 212, 'dim'), ...each('y', I3, i => line(196, 76 + i * 68, 212, 76 + i * 68, 'dim')),
  ...(adm ? { ra: label(88, 262, '一起管', 'l', BIG), ...each('r', I3, i => label(282, 88 + i * 68, '自己管', CT[i])) } : {}),
});
export const n08b = {
  cover: [1, '0 40 360 210'],
  frames: [
    { say: '无共享：每台机器有自己的内存和磁盘。看着很像 DDBMS。', en: '**shared nothing** looks like a DDBMS', draw: lr({}) },
    { say: '区别一：它的机器都在[l:同一个地点]，没有分在各地。', en: '**not geographically distributed**', draw: lr({ room: 'l', far: 'a' }) },
    { say: '区别二：它的机器**不是分开管理**的。', en: 'nodes are **not separately administered**', draw: lr({ adm: true }) },
    { say: '区别三：它的互连网络[ok:更快]。', en: 'the interconnection network is [ok:faster]', draw: { ...lr({ wire: 'ok' }), f: label(88, 262, '更快 faster', 'ok', BIG) } },
  ],
  after: 1, at: { q12: 2 },
};

// ---- 优点、缺点：一条一个小场景 ----
export const n09 = {
  cover: [2, '0 96 360 150'],
  frames: [
    { say: '公司本来就分在各地，数据也跟着分。正好**贴合组织**。', en: '**reflects organizational structure**', draw: { ...st(), ...dat(), ...net(), h: tile(110, 34, 140, 30, '连锁大卖场', 'l', W), ...each('q', I3, i => line(180, 64, SX[i] + 52, 110, 'dim')) } },
    { say: '槟城能看[b:吉隆坡]的数据；自己的数据，还是自己定规矩。', en: '**shareability** and **local autonomy**', draw: { ...st(['a', 'b', '']), ...dat(), ...net(), go: line(60, 236, 180, 236, 'b'), g1: line(180, 210, 180, 236, 'b'), g0: arrow(60, 236, 60, 212, 'b', { wait: 250 }), u: man(0, '自己管', 'a'), q: ask(0, 'a') } },
    { say: '怡保[bad:坏了]，另外两个站点照常用。这是[ok:可用性]。', en: '[ok:availability]: the **entire system** still works', draw: { ...st(['ok', 'ok', 'bad']), ...dat(['a', 'b', 'dim']), ...net('ok', [0, 1]), x: label(300, 80, '坏了 ×', 'bad', BIG), y: label(120, 80, '照常用', 'ok', BIG) } },
    { say: '吉隆坡[bad:坏了]，可槟城有它的**副本**。这是[ok:可靠性]。', en: '[ok:reliability]: data is **replicated**', draw: { ...st(['ok', 'bad', '']), ...dat(['a', 'dim', 'l']), cp: tile(18, 138, 84, 22, '吉隆坡 副本', 'b', W), ...net('dim', [0, 2]), u: man(0), q: arrow(60, 104, 60, 62, 'ok'), x: label(180, 80, '坏了 ×', 'bad', BIG) } },
    { say: '数据就在身边，不用跑远路，**更快**。', en: '**performance**: data is **near the site**', draw: { ...st(['ok', 'dim', 'dim']), ...dat(['ok', 'dim', 'dim']), ...net(), u: man(0), q: ask(0, 'ok'), t: text(120, 78, '就在本地，一步到', 'ok') } },
    { say: '问**系统**能不能用，选可用性；问**数据**在不在，选可靠性。', en: '**system** → availability; **data** → reliability', draw: { a: tile(24, 76, 130, 40, '系统还能用吗', 'a', W), ag: arrow(160, 96, 192, 96, 'dim'), ar: text(204, 92, '可用性', 'a', BIG), ae: text(204, 110, 'availability', 'a'), b: tile(24, 164, 130, 40, '数据拿得到吗', 'b', W), bg: arrow(160, 184, 192, 184, 'dim'), br: text(204, 180, '可靠性，靠副本', 'b', BIG), be: text(204, 198, 'reliability', 'b') } },
  ],
  after: 5, at: { 'q14.0': 2, 'q14.1': 3 },
};

export const n09b = {
  cover: [1, '0 56 360 190'],
  frames: [
    { say: '用一批**小电脑**搭，比买一台大机器[ok:省钱]。', en: '[ok:economics]: **smaller computers** cost less', draw: { big: tile(20, 80, 120, 110, '一台大机器', 'bad', W), bt: label(80, 214, '贵', 'bad', BIG), v: label(168, 140, '→', 'dim', BIG), ...each('p', J, i => tile(200 + (i % 2) * 74, 84 + (i >> 1) * 56, 64, 44, '小电脑', 'ok', W)), st: label(269, 214, '便宜', 'ok', BIG) } },
    { say: '开了新店，就**加一个站点**。原来的站点照常运作。', en: '**modular growth**: **add a new site**', draw: { ...each('s', J, i => box(4 + i * 90, 110, 82, 100, [...CITY, '新店'][i], i > 2 ? 'ok' : '', i > 2 ? { wait: 300 } : {})), ...each('d', J, i => tile(10 + i * 90, 166, 70, 30, i > 2 ? '新客户' : ['槟城', '吉隆坡', '怡保'][i], i > 2 ? 'ok' : CT[i], { ...W, ...(i > 2 ? { wait: 300 } : {}) })), net: line(45, 236, 315, 236, 'dim'), ...each('w', J, i => line(45 + i * 90, 210, 45 + i * 90, 236, i > 2 ? 'ok' : 'dim')), nt: label(180, 256, '网络 network', 'dim'), y: label(135, 92, '照常运作'), z: label(315, 92, '加进来', 'ok') } },
    { say: '[a:甲]、[b:乙]、[l:丙]三家厂商的软件，能拼在一起用。', en: '**integration**: parts from **different vendors**', draw: { bx: box(30, 110, 300, 96, '我们的系统'), ...each('p', I3, i => tile(46 + i * 92, 144, 84, 40, `${'甲乙丙'[i]}的部件`, CT[i], { ...W, from: { x: 46 + i * 92, y: 40 }, wait: i * 150 })) } },
    { say: '能做**电子商务**这类生意，不会落在别人后面。', en: '**remaining competitive**, e.g. **e-business**', draw: { ...st(), ...dat(), ...net('ok'), e: tile(90, 40, 180, 32, '网上商店', 'ok', W), ...each('q', I3, i => line(180, 72, SX[i] + 52, 110, 'ok')) } },
  ],
  after: 1, at: { q15: 1, q16: 2, 'q18.1': 0 },
};

const pile = (list, tone) => each('z', [...list.keys()], i => tile(70, 52 + i * 50, 220, 38, list[i], tone[i] || '', { ...W, wait: i * 180 }));
export const n10 = {
  cover: [3, '0 20 360 226'],
  frames: [
    { say: '又要藏住“分布”，又要快、可靠、可用，所以**更复杂**。', en: '[bad:complexity]', draw: { m: tile(110, 130, 140, 44, 'DDBMS', 'bad', W), ...each('z', J, i => tile([10, 246, 10, 246][i], [50, 50, 222, 222][i], 104, 32, ['藏住分布', '要快', '要可靠', '要可用'][i], '', W)), ...each('q', J, i => arrow([84, 276, 84, 276][i], [86, 86, 218, 218][i], [124, 236, 124, 236][i], [126, 126, 178, 178][i], 'bad')) } },
    { say: '**买**和**维护**都更贵，通信**网络**还要另外花钱。', en: '[bad:cost]: **procurement**, **maintenance**, **network**', draw: pile(['采购 procurement', '维护 maintenance', '通信网络 network'], ['bad', 'bad', 'bad']) },
    { say: '**设计**要多想三件事：怎么切、放哪里、要不要复制。', en: '**fragmentation**, **allocation**, **replication**', draw: pile(['怎么切 fragmentation', '放哪里 allocation', '要不要复制 replication'], CT) },
    { say: '**安全**更难：每一处副本要守，**网络**也要守。', en: '[bad:security]: **many locations** and the **network**', draw: { ...st(['bad', 'bad', 'bad']), ...dat(), ...net('bad'), ...each('k', I3, i => man(i, '要守', 'bad')) } },
    { say: '**完整性**更难：查一条约束，要翻各处的**大量数据**。', en: '[bad:integrity control]: a **large amount of data**', draw: { ...st(), ...dat(), ...net(), g: tile(60, 30, 240, 30, '约束：客户编号不能重复', 'bad', W), ...each('q', I3, i => arrow([120, 180, 240][i], 64, SX[i] + 52, 104, 'bad')) } },
    { say: '**没有统一标准**：两家的产品，说的“话”不一样。', en: '[bad:lack of standards]: no common **protocols**', draw: { a: tile(20, 116, 110, 50, '甲的 DDBMS', 'a', W), b: tile(230, 116, 110, 50, '乙的 DDBMS', 'b', W), l0: line(130, 141, 164, 141, 'a'), l1: line(196, 141, 230, 141, 'b'), x: label(180, 146, '×', 'bad', BIG), t: label(180, 200, '协议对不上', 'bad', BIG) } },
    { say: '**经验少**：业界用集中式的更多，用 DDBMS 的少。', en: '[bad:lack of experience]', draw: { a: text(20, 104, '集中式'), ab: tile(80, 86, 250, 28, '', 'dim'), b: text(20, 174, 'DDBMS', 'bad'), bb: tile(80, 156, 70, 28, '', 'bad'), t: text(160, 175, '用过的人少', 'bad') } },
    { say: '7 个分三堆：系统**难做** 3 个，数据**难管** 2 个，**不成熟** 2 个。', en: '3 + 2 + 2 = 7 disadvantages', draw: { ...each('g', I3, i => label(62 + i * 118, 60, ['难做', '难管', '不成熟'][i], CT[i], BIG)), ...each('z', [0, 1, 2, 3, 4, 5, 6], i => { const g = i < 3 ? 0 : i < 5 ? 1 : 2, r = i - [0, 3, 5][g]; return tile(8 + g * 118, 78 + r * 52, 108, 42, ['复杂\ncomplexity', '成本\ncost', '设计复杂\ndesign', '安全\nsecurity', '完整性\nintegrity', '缺标准\nstandards', '缺经验\nexperience'][i], CT[g], W); }) } },
  ],
  after: 7, at: { 'q18.0': 1, q19: 2, q20: 5 },
};

// 优点在左、缺点在右；show：哪些词已经站好
const PRO = ['Org. structure', 'Shareability', 'Availability', 'Reliability', 'Performance', 'Economics', 'Modular growth', 'Integration', 'Competitive'];
const CON = ['Complexity', 'Cost', 'Security', 'Integrity control', 'Lack of standards', 'Lack of experience', 'Complex design'];
const side = (pro, con, hot = []) => ({
  hp: label(92, 24, '优点 9 个', 'ok', BIG), hc: label(268, 24, '缺点 7 个', 'bad', BIG), mid: line(180, 12, 180, 286, 'dim'),
  ...each('p', pro, i => tile(12, 38 + i * 28, 160, 24, PRO[i], !hot.length || hot.includes(PRO[i]) ? 'ok' : 'dim', W)), ...each('c', con, i => tile(188, 38 + i * 28, 160, 24, CON[i], !hot.length || hot.includes(CON[i]) ? 'bad' : 'dim', W)),
});
export const n11 = {
  cover: [4, '0 4 360 290'],
  frames: [
    { say: '两边站队：[ok:优点] 9 个，[bad:缺点] 7 个。先看最容易站错的。', en: '**9 advantages**, **7 disadvantages**', draw: { ...side([], []), q: tile(100, 130, 160, 34, 'Economics？ Cost？', 'l', W) } },
    { say: '都跟钱有关：**Economics** 是[ok:优点]，**Cost** 是[bad:缺点]。', en: '[ok:Economics] / [bad:Cost]', draw: { ...side([5], [1]), a: label(92, 218, '小电脑便宜', 'ok'), b: label(268, 108, '采购、维护、网络要花钱', 'bad') } },
    { say: '长得像：**Integration** 是[ok:优点]，**Integrity** 是[bad:缺点]。', en: '[ok:Integration] / [bad:Integrity control]', draw: { ...side([5, 7], [1, 3], ['Integration', 'Integrity control']), a: label(92, 276, '不同厂商的软件拼起来', 'ok'), b: label(268, 164, '约束更难守住', 'bad') } },
    { say: '**Security** 是[bad:缺点]：更难做。没有“更安全”这个优点。', en: '[bad:Security] is a **disadvantage**', draw: { ...side([5, 7], [1, 2, 3], ['Security']) } },
    { say: '全部站好。做 **NOT** 题，先想这个词站哪一边。', en: 'NOT question: which **side** is it on?', draw: side([0, 1, 2, 3, 4, 5, 6, 7, 8], [0, 1, 2, 3, 4, 5, 6]) },
  ],
  after: 4, at: { 'q17.0': 3, 'q17.1': 2 },
};
