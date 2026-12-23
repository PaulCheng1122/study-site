// 第 9 周 ②：同构、异构、4 个部件
import { box, tile, text, label, arrow, line, each } from '../../../assets/draw.js';
import { SX } from './parts.js';

// ---- 同构：都装同一种 ----
const sites = (n, t, tone, y = 170) => { const w = n === 4 ? 78 : 104, x = i => (n === 4 ? 6 + i * 90 : SX[i]); return Object.assign({}, ...Array.from({ length: n }, (_, i) => ({ [`s${i}`]: box(x(i), y, w, 80, `S${i + 1}`), [`d${i}`]: tile(x(i) + 8, y + 32, w - 16, 32, t(i), tone(i), { cls: 'word' }) }))); };

export const n01 = {
  cover: [3, '0 80 360 150'],
  frames: [
    { say: '三个站点，每个都要装一个 DBMS。装哪家的？', en: 'each site needs a **DBMS product**', draw: { ...sites(3, () => '装哪种？', () => 'dim', 110) } },
    { say: '都装[a:同一种产品]，就叫**同构**。', en: '**homogeneous**: the [a:same DBMS product] at **all sites**', draw: { ...sites(3, () => '产品 A', () => 'a', 110) } },
    { say: '只有一种产品，设计和管理都[ok:容易得多]。', en: '**much easier to design and manage**', draw: { ...sites(3, () => '产品 A', () => 'a'), m: tile(110, 40, 140, 40, '一套做法就够', 'ok', { cls: 'word' }), ...each('g', [0, 1, 2], i => arrow(150 + i * 30, 84, SX[i] + 52, 164, 'ok', { wait: i * 120 })) } },
    { say: '想扩大，再加一个一样的站点就行。可以**一步一步**来。', en: '**incremental growth**, **increased performance**', draw: { ...sites(4, () => '产品 A', () => 'a', 110), d3: tile(284, 142, 62, 32, '产品 A', 'ok', { cls: 'word' }), s3: box(276, 110, 78, 80, 'S4', 'ok'), n: label(315, 212, '新加的', 'ok') } },
    { say: '看词头就行：homo 是[a:相同]，hetero 是[b:不同]。', en: '[a:homo]geneous, [b:hetero]geneous', draw: { a: text(30, 96, 'homogeneous', 'a', { cls: 'big' }), az: text(30, 118, '同构', 'a'), ...each('p', [0, 1, 2], i => tile(170 + i * 60, 88, 50, 32, 'A', 'a', { cls: 'word' })), b: text(30, 188, 'heterogeneous', 'b', { cls: 'big' }), bz: text(30, 210, '异构', 'b'), ...each('q', [0, 1, 2], i => tile(170 + i * 60, 180, 50, 32, 'ABC'[i], ['a', 'b', 'l'][i], { cls: 'word' })) } },
  ],
  after: 4, at: { 'q01.0': 1, q03: 2 },
};

// ---- 异构：先各建各的，后来才连 ----
const firm = (id, x, name, prod, model, tone, y = 90) => ({ [`${id}`]: box(x, y, 132, 128, name), [`${id}p`]: tile(x + 12, y + 32, 108, 34, prod, tone, { cls: 'word' }), [`${id}m`]: tile(x + 12, y + 78, 108, 38, model, tone, { cls: 'word' }) });
const pair = { ...firm('f', 8, '公司甲', '产品 A', '关系模型\nrelational', 'a'), ...firm('g', 220, '公司乙', '产品 B', '面向对象\nobject-oriented', 'b') };
const li = (i, zh, en) => ({ [`n${i}`]: text(40, 78 + i * 64, '①②③'[i], 'l', { cls: 'big' }), [`z${i}`]: text(70, 70 + i * 64, zh, '', { cls: 'big' }), [`e${i}`]: text(70, 92 + i * 64, en) });

export const n02 = {
  cover: [2, '0 80 360 148'],
  frames: [
    { say: '两家公司，**早就各自建好了数据库**，谁也没管谁。', en: 'sites **already implemented their own databases**', draw: pair },
    { say: '**后来**才想连起来一起用。', en: '**integration is considered later**', draw: { ...pair, c: line(142, 154, 218, 154, 'l'), t: label(180, 140, '后来才连', 'l') } },
    { say: '两边[a:产品]不一样，连[b:数据模型]都可能不一样。这叫**异构**。', en: '**heterogeneous**: **different DBMS products**, **different data models**', draw: { ...pair, c: line(142, 154, 218, 154, 'dim'), n: label(180, 140, '≠', 'bad', { cls: 'big' }) } },
    { say: '甲要去乙那里取数据，乙[bad:听不懂]。', en: 'the other site is **different**', draw: { ...pair, c: arrow(144, 154, 196, 154, 'bad'), n: label(208, 155, '✕', 'bad', { cls: 'big' }), t: label(180, 60, '甲的说法，乙听不懂', 'bad') } },
    { say: '所以中间要有人[l:翻译]。', en: '[l:translations] are **required**', draw: { ...pair, m: tile(152, 24, 56, 34, '翻译', 'l', { cls: 'word' }), c1: arrow(74, 86, 148, 44, 'a'), c2: arrow(212, 44, 286, 86, 'b', { wait: 350 }) } },
    { say: '要翻译的，是这三种情况。', en: '**hardware**, **DBMS products**, or **both**', draw: { ...li(0, '硬件不同', 'different hardware'), ...li(1, 'DBMS 产品不同', 'different DBMS products'), ...li(2, '两样都不同', 'different hardware and DBMS products') } },
  ],
  after: 2, at: { q02: 1 },
};

// ---- 4 个部件：一个站点里面有什么 ----
const PART = { dd: ['DDBMS', '控制整个系统'], dc: ['DC', '跟别的站点通信'], ld: ['LDBMS', '管本站点的数据'] };
const PY = { dd: 40, dc: 96, ld: 152 };
// has：这个站点里有哪几个部件；on：现在讲的是哪一个
const node = (p, x, name, has, on, note = true) => ({
  [`${p}s`]: box(x, 10, 142, 236, name),
  ...Object.fromEntries(has.map(k => [`${p}${k}`, tile(x + 12, PY[k], 118, 44, note ? `${PART[k][0]}\n${PART[k][1]}` : PART[k][0], on === k ? 'l' : on ? 'dim' : '', { cls: 'word' })])),
  ...(has.includes('ld') ? { [`${p}db`]: tile(x + 32, 210, 78, 26, 'DB 数据', on === 'ld' ? 'a' : on ? 'dim' : 'a', { cls: 'word' }), [`${p}v`]: line(x + 71, 196, x + 71, 210, 'dim') } : {}),
});
const LEFT = 8, RIGHT = 210;
const net = tone => ({ net: line(LEFT + 130, 118, RIGHT + 12, 118, tone), nt: label(180, 104, '网络', tone) });
const gsc = on => ({ gs: tile(86, 258, 188, 34, 'GSC 全局系统目录', on ? 'l' : 'dim', { cls: 'word' }) });
const part = (i, ab, en, zh) => ({ [`a${i}`]: text(20, 52 + i * 64, ab, 'l', { cls: 'big' }), [`e${i}`]: text(110, 43 + i * 64, en, '', { cls: 'big' }), [`z${i}`]: text(110, 64 + i * 64, zh) });

export const n09 = {
  cover: [3, '0 4 360 292'],
  frames: [
    { say: '先看一个站点里面。自己的数据，由[l:本地 DBMS] 管。', en: '**LDBMS**: [l:local DBMS]', draw: node('p', 109, '站点 1', ['ld'], 'ld') },
    { say: '要跟别的站点说话，靠[l:数据通信部件]。', en: '**DC**: [l:data communication] component', draw: { ...node('p', LEFT, '站点 1', ['dc', 'ld'], 'dc'), ...node('q', RIGHT, '站点 2', ['dc', 'ld'], 'dc'), ...net('l') } },
    { say: '数据怎么切、放在哪，都记在[l:全局系统目录]里。', en: '**GSC**: [l:global system catalog]', draw: { ...node('p', LEFT, '站点 1', ['dc', 'ld'], 'x'), ...node('q', RIGHT, '站点 2', ['dc', 'ld'], 'x'), ...net('dim'), ...gsc(true) } },
    { say: '最后是总指挥：[l:DDBMS 部件]，它控制整个系统。', en: '**DDBMS**: the [l:controlling unit]', draw: { ...node('p', LEFT, '站点 1', ['dd', 'dc', 'ld'], 'dd'), ...node('q', RIGHT, '站点 2', ['dd', 'dc', 'ld'], 'dd'), ...net('dim'), ...gsc(false) } },
    { say: '有的站点没有自己的数据，就只有 DDBMS 和 DC。', en: 'a site without a **local database**', draw: { ...node('p', LEFT, '站点 1', ['dd', 'dc', 'ld'], ''), ...node('q', RIGHT, '站点 3', ['dd', 'dc'], ''), no: label(281, 180, '没有本地数据', 'dim'), ...net('dim'), ...gsc(false) } },
    { say: '4 个缩写都要认得。', en: 'the four **components** of a DDBMS', draw: { ...part(0, 'LDBMS', 'Local DBMS', '管本站点的数据'), ...part(1, 'DC', 'Data communication', '让站点之间能通信'), ...part(2, 'GSC', 'Global system catalog', '记着数据怎么分布'), ...part(3, 'DDBMS', 'Distributed DBMS', '控制整个系统') } },
  ],
  after: 5, at: { 'q16.0': 1, 'q16.1': 2, 'q16.2': 3, 'q16.3': 0 },
};
