// 第 9 周 ①：分布式数据库是什么
import { box, tile, text, label, arrow, line, each } from '../../../assets/draw.js';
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
