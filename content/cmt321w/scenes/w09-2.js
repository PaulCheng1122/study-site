// 第 9 周 ②：同构、异构、4 个部件
import { box, tile, text, label, arrow, line, each } from '../../../assets/draw.js';
import { SX, W, BIG, cue } from './parts.js';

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

// ---- 翻译的三件事，和网关 ----
const co = (tone = ['a', 'b']) => ({ l: box(8, 84, 138, 132, '公司甲', tone[0]), r: box(214, 84, 138, 132, '公司乙', tone[1]) });
const field = (p, x, list, tone) => each(p, list.map((_, i) => i), i => tile(x, 108 + i * 34, 114, 26, list[i], tone));
export const n03 = {
  cover: [0, '0 76 360 148'],
  frames: [
    { say: '第 1 件：把两边的**数据结构**对应起来，谁对谁。', en: '**mapping of data structures**', draw: { ...co(), ...field('p', 20, ['id', 'name', 'city'], 'a'), ...field('q', 226, ['custNo', 'fullName', 'town'], 'b'), ...each('g', [0, 1, 2], i => arrow(138, 121 + i * 34, 222, 121 + i * 34, 'l', { wait: i * 180 })) } },
    { say: '第 2 件：甲的**查询语言**，翻成乙听得懂的。', en: '**translating** the **query language**', draw: { ...co(), a: tile(20, 134, 114, 36, '甲的查询', 'a', W), b: tile(226, 134, 114, 36, '乙的查询', 'b', { ...W, wait: 500 }), m: tile(154, 134, 52, 36, '翻译', 'l', W), g0: arrow(138, 152, 152, 152, 'l'), g1: arrow(208, 152, 224, 152, 'l', { wait: 350 }) } },
    { say: '第 3 件：给出一个大家共用的**概念模式**。', en: 'provide a **conceptual schema**', draw: { ...co(), t: tile(90, 14, 180, 36, '共用的概念模式', 'l', W), g0: arrow(77, 82, 132, 54, 'a'), g1: arrow(283, 82, 228, 54, 'b'), a: tile(20, 134, 114, 36, '甲的数据', 'a', W), b: tile(226, 134, 114, 36, '乙的数据', 'b', W) } },
    { say: '还要小心：两边都叫 **price**，甲[bad:含税]，乙[ok:不含税]。', en: '**same name**, **different things**', draw: { ...co(), a: tile(20, 116, 114, 32, 'price', 'l', { cls: 'data' }), b: tile(226, 116, 114, 32, 'price', 'l', { cls: 'data' }), a1: label(77, 180, '含税', 'bad', BIG), b1: label(283, 180, '不含税', 'ok', BIG), e: label(180, 133, '名字一样', 'l'), n: label(180, 180, '≠', 'bad', BIG) } },
    { say: '名字一样、意思不一样，叫[l:语义异构]。', en: '[l:semantic heterogeneity]', draw: { ...co(['dim', 'dim']), a: tile(20, 116, 114, 32, 'price', 'l', { cls: 'data' }), b: tile(226, 116, 114, 32, 'price', 'l', { cls: 'data' }), a1: label(77, 180, '含税', 'bad', BIG), b1: label(283, 180, '不含税', 'ok', BIG), e: label(180, 40, '语义异构', 'l', BIG), n: label(180, 180, '≠', 'bad', BIG) } },
    { say: '关系型系统的办法：用[l:网关]，把别家的都转成**关系型**。', en: '[l:gateway]: converts **language and model** into **relational**', draw: { ...each('o', [0, 1], i => tile(8, 72 + i * 92, 104, 48, ['乙的\n语言和模型', '丙的\n语言和模型'][i], 'b', W)), ...each('w', [0, 1], i => tile(148, 80 + i * 92, 64, 32, '网关', 'l', W)), ...each('i', [0, 1], i => arrow(114, 96 + i * 92, 144, 96 + i * 92, 'b')), ...each('j', [0, 1], i => arrow(216, 96 + i * 92, 244, [130, 156][i], 'a', { wait: 400 })), z: tile(248, 112, 104, 60, '关系型的\n语言和模型', 'a', W) } },
  ],
  after: 5, at: { q04: 5, q05: 4 },
};

// ---- 多出来的 6 项功能：一项一个小场景 ----
const three = (tone = [], t = ['S1', 'S2', 'S3']) => each('s', [0, 1, 2], i => box(SX[i], 150, 104, 84, t[i], tone[i]));
const inner = (list, tone = []) => each('d', [0, 1, 2], i => tile(SX[i] + 12, 184, 80, 32, list[i], tone[i], { cls: 'word' }));
export const n05 = {
  cover: [4, '0 20 360 226'],
  frames: [
    { say: '集中式 DBMS 有的功能，它**全都要有**，另外再多 6 项。', en: '**at least** the functions of a centralized DBMS', draw: { c: tile(20, 118, 150, 64, '集中式 DBMS\n的全部功能', '', W), p: label(192, 150, '+', 'l', BIG), ...each('x', [0, 1, 2, 3, 4, 5], i => tile(216 + (i % 3) * 44, 114 + (i > 2 ? 40 : 0), 36, 32, `${i + 1}`, 'l', { cls: 'data', wait: i * 100 })) } },
    { say: '① 能去**远处**拿数据，靠网络把查询送过去。', en: 'extended [l:communication services]: **remote access**', draw: { ...three(['a', '', 'b']), ...inner(['我在这里问', '', '数据在这里'], ['a', 'dim', 'b']), n0: line(60, 262, 300, 262, 'l'), n1: line(60, 234, 60, 262, 'l'), n2: arrow(300, 262, 300, 238, 'l', { wait: 250 }), q: label(180, 280, '查询从网络上送过去', 'l') } },
    { say: '② 要有一本更大的**数据字典**。', en: 'extended [l:system catalog] = **data dictionary**', draw: { ...three(), ...inner(['客户', '订单', '货品'], ['a', 'b', 'a']), k: tile(84, 30, 192, 52, '系统目录\n有哪些表、各在哪里', 'l', W), ...each('v', [0, 1, 2], i => line(130 + i * 50, 82, SX[i] + 52, 150, 'dim')) } },
    { say: '③ 管住谁能进、谁能看：**授权**和**访问权限**。', en: 'extended [l:security control]: **authorization**', draw: { ...three(), ...inner(['数据', '数据', '数据']), u: tile(30, 30, 100, 34, '有权限的人', 'ok', W), v: tile(230, 30, 100, 34, '没权限的人', 'bad', W), g: arrow(70, 66, 62, 144, 'ok'), h: arrow(286, 66, 296, 116, 'bad'), x: label(300, 132, '✕', 'bad', BIG) } },
    { say: '④ 一个查询分给几个站点做，再把结果拼起来。', en: '[l:distributed query processing]: **remote access**', draw: { ...three(['l', 'l', 'l']), ...inner(['查一部分', '查一部分', '查一部分'], ['l', 'l', 'l']), k: tile(110, 30, 140, 40, '一个查询', 'l', W), ...each('g', [0, 1, 2], i => arrow(140 + i * 40, 74, SX[i] + 52, 144, 'l', { wait: i * 120 })) } },
    { say: '⑤ [a:T1] 和 [b:T2] 在不同站点同时改，数据还要**一致**。', en: 'extended [l:concurrency control]: **maintain consistency**', draw: { ...three(['a', '', 'b']), ...inner(['x = 80', 'x = 80', 'x = 80'], ['ok', 'ok', 'ok']), a: tile(16, 40, 88, 34, 'T1 改 x', 'a', W), b: tile(256, 40, 88, 34, 'T2 改 x', 'b', W), g: arrow(60, 78, 60, 144, 'a'), h: arrow(300, 78, 300, 144, 'b', { wait: 250 }), t: label(180, 118, '三处还是一样', 'ok', BIG) } },
    { say: '⑥ **站点**坏了、**线路**断了，要能恢复过来。', en: 'extended [l:recovery services]: **failure** of sites or links', draw: { ...three(['', 'bad', '']), ...inner(['正常', '站点坏了', '正常'], ['ok', 'bad', 'ok']), n0: line(60, 262, 226, 262, 'dim'), n1: line(60, 234, 60, 262, 'dim'), n3: line(180, 234, 180, 262, 'dim'), n2: line(300, 234, 300, 262, 'dim'), n4: line(262, 262, 300, 262, 'dim'), x: label(244, 263, '✕', 'bad', BIG), t: label(244, 284, '线路断了', 'bad') } },
    { say: '看到什么词，选哪一项。只有查询处理那项**不带 Extended**。', en: 'five **Extended …** + one **Distributed query processing**', draw: cue([['送查询、远程访问', '通信服务', 'Extended communication services'], ['数据字典', '系统目录', 'Extended system catalog'], ['授权、权限', '安全控制', 'Extended security control'], ['分到各站点查', '分布式查询处理', 'Distributed query processing', 'ok'], ['保持一致', '并发控制', 'Extended concurrency control'], ['站点、线路故障', '恢复服务', 'Extended recovery services']], { w: 104 }) },
  ],
  after: 7, at: { 'q09.0': 6, 'q09.1': 3, 'q09.2': 5, q10: 7 },
};

// ---- 参考架构：从上往下一层一层搭 ----
const LX = [6, 124, 242];
const wide = (id, y, t, on) => ({ [id]: tile(60, y, 240, 26, t, on ? 'l' : '', W) });
const down = (id, y, tone = 'dim') => ({ [id]: line(180, y, 180, y + 10, tone) });
const ext = on => ({ ...each('e', [0, 1, 2], i => tile(LX[i], 8, 112, 26, '全局外模式', on ? 'l' : '', W)), ...each('f', [0, 1, 2], i => line(LX[i] + 56, 34, 140 + i * 40, 44, 'dim')) });
const locals = (tone, name = ['本地映射模式', '本地概念模式', '本地内模式', '数据库']) => Object.assign({}, ...[0, 1, 2].map(i => ({ [`j${i}`]: line(140 + i * 40, 142, LX[i] + 56, 152, 'dim'), ...each(`k${i}`, [0, 1, 2, 3], r => tile(LX[i], 152 + r * 36, 112, 26, name[r], r === 3 ? 'a' : tone[r], W)), ...each(`m${i}`, [0, 1, 2], r => line(LX[i] + 56, 178 + r * 36, LX[i] + 56, 188 + r * 36, 'dim')) })));
export const n06 = {
  cover: [4, '0 0 360 296'],
  frames: [
    { say: '集中式 DBMS 有一套通用的**三层架构**。', en: '**ANSI-SPARC three-level architecture**', draw: { ...each('t', [0, 1, 2], i => tile(90, 66 + i * 62, 180, 38, ['外模式 external', '概念模式 conceptual', '内模式 internal'][i], ['a', 'l', 'b'][i], W)), ...each('v', [0, 1], i => line(180, 104 + i * 62, 180, 128 + i * 62, 'dim')) } },
    { say: 'DDBMS 五花八门，没有通用的，只能给一个**参考**。', en: 'too **diverse** → a **reference architecture**', draw: { ...each('t', [0, 1, 2, 3], i => box([14, 194, 14, 194][i], [56, 56, 160, 160][i], 152, 84, ['有的 2 个站点', '有的 20 个站点', '有的产品都一样', '有的产品各不同'][i])), a: tile(40, 92, 40, 30, 'DB', 'a', W), a1: tile(100, 92, 40, 30, 'DB', 'a', W), ...each('b', [0, 1, 2, 3, 4], i => tile(204 + i * 28, 92, 22, 30, '', 'b')), ...each('c', [0, 1, 2], i => tile(26 + i * 46, 196, 36, 30, 'A', 'a', W)), ...each('d', [0, 1, 2], i => tile(206 + i * 46, 196, 36, 30, 'ABC'[i], ['a', 'b', 'l'][i], W)) } },
    { say: '最上面是[l:全局]的。用户看外模式，下面汇成一个概念模式。', en: '**global external schemas** → **global conceptual schema**', draw: { ...ext(true), ...wide('g', 44, '全局概念模式', true) } },
    { say: '接着两层管“分”：先说[l:怎么切]，再说[l:放哪里]。', en: '**fragmentation schema** → **allocation schema**', draw: { ...ext(), ...wide('g', 44, '全局概念模式'), ...down('v1', 70), ...wide('h', 80, '分片模式：怎么切', true), ...down('v2', 106), ...wide('i', 116, '分配模式：放哪里', true) } },
    { say: '再往下，每个站点一路，都有**自己的一套**本地模式。', en: '**local** mapping / conceptual / internal schemas', draw: { ...ext(), ...wide('g', 44, '全局概念模式'), ...down('v1', 70), ...wide('h', 80, '分片模式：怎么切'), ...down('v2', 106), ...wide('i', 116, '分配模式：放哪里'), ...locals(['l', 'l', 'l']) } },
    { say: '**内模式**只有本地才有。选项里的“全局内模式”是[bad:编的]。', en: 'no [bad:global internal schema]', draw: { ...ext(), ...wide('g', 44, '全局概念模式'), ...down('v1', 70), ...wide('h', 80, '分片模式：怎么切'), ...down('v2', 106), ...wide('i', 116, '分配模式：放哪里'), ...locals(['dim', 'dim', 'ok']) } },
  ],
  after: 5, at: { q11: 5 },
};

// ---- 全局概念模式 GCS ----
const gcs = (t = '客户 — 下单 — 货品', tone = 'l', y = 96) => ({ G: box(40, y, 280, 76, 'GCS 全局概念模式', tone), Gt: tile(60, y + 28, 240, 34, t, tone, W) });
const place = (names, tone, y = 208) => ({ ...each('s', [0, 1, 2], i => box(SX[i], y, 104, 72, CT[i])), ...each('d', [0, 1, 2], i => tile(SX[i] + 12, y + 28, 80, 30, names[i], tone[i], W)) });
const CT = ['槟城', '吉隆坡', '怡保'];
export const n07 = {
  cover: [0, '0 86 360 202'],
  frames: [
    { say: '数据分在三处，可 GCS 把它写成**一个**库，像没分开一样。', en: '**logical description** of the whole database', draw: { ...gcs(), ...place(['客户', '下单', '货品'], ['a', 'b', 'a']) } },
    { say: '里面写着：**实体、联系、约束**，还有**安全、完整性**。', en: '**entities**, **relationships**, **constraints**, security, integrity', draw: { G: box(30, 36, 300, 228, 'GCS 全局概念模式', 'l'), ...each('t', [0, 1, 2, 3, 4], i => tile(60, 64 + i * 38, 240, 30, ['实体：客户、货品', '联系：客户下单买货品', '约束：编号不能重复', '安全：谁能看', '完整性：数据要对'][i], '', { ...W, wait: i * 150 })) } },
    { say: '它是三处**本地概念模式**合起来的，也就是**并集**。', en: 'the **union** of all **local conceptual schemas**', draw: { G: box(40, 40, 280, 76, 'GCS 全局概念模式', 'l'), ...each('u', [0, 1, 2], i => tile(52 + i * 88, 68, 80, 34, ['客户', '下单', '货品'][i], ['a', 'b', 'a'][i], { ...W, from: { x: SX[i] + 12, y: 208 }, wait: i * 200 })), ...place(['客户', '下单', '货品'], ['a', 'b', 'a'], 180), ...each('g', [0, 1, 2], i => arrow(SX[i] + 52, 174, 92 + i * 88, 122, 'dim', { wait: i * 200 })) } },
    { say: '货品从怡保[b:搬到]槟城，GCS **不用改**。这是[ok:物理]独立性。', en: 'GCS ↔ [ok:physical data independence]', draw: { ...gcs('客户 — 下单 — 货品', 'ok', 40), ...each('s', [0, 1, 2], i => box(SX[i], 150, 104, 108, CT[i])), d0: tile(20, 178, 80, 30, '客户', 'a', W), d1: tile(140, 178, 80, 30, '下单', 'b', W), d2: tile(20, 216, 80, 30, '货品', 'b', { ...W, from: { x: 260, y: 178 } }), g: arrow(256, 232, 106, 232, 'b'), y: label(180, 134, '不用改', 'ok', BIG) } },
    { say: 'GCS 自己[b:改了]，用户看的[ok:外模式]**不用改**。这是[ok:逻辑]独立性。', en: '**global external schemas** ↔ [ok:logical data independence]', draw: { ...each('e', [0, 1], i => tile(30 + i * 160, 50, 140, 40, ['外模式：销售看的', '外模式：仓库看的'][i], 'ok', W)), y: label(180, 118, '不用改', 'ok', BIG), ...gcs('客户 — 下单 — 货品 — 供应商', 'b', 164), ...each('v', [0, 1], i => line(100 + i * 160, 90, 100 + i * 160, 164, 'dim')) } },
    { say: '两种独立性，别配反。', en: '**physical** ↔ GCS; **logical** ↔ external schemas', draw: cue([['GCS\n全局概念模式', '物理数据独立性', 'physical data independence', 'a'], ['全局外模式\nglobal external', '逻辑数据独立性', 'logical data independence', 'b']], { w: 126 }) },
  ],
  after: 5, at: { q13: 2, q14: 5 },
};

// ---- 怎么切、放哪里、对到谁 ----
const frag = (y, tone = ['a', 'b']) => ({ f0: tile(20, y, 140, 34, '片段 1：槟城客户', tone[0], W), f1: tile(200, y, 140, 34, '片段 2：吉隆坡客户', tone[1], W) });
const site2 = (y, h = 84) => each('s', [0, 1], i => box(8 + i * 180, y, 164, h, `站点 ${i + 1}`));
export const n08 = {
  cover: [1, '0 40 360 206'],
  frames: [
    { say: '[l:分片模式]说**怎么切**：槟城一块，吉隆坡一块。', en: '[l:fragmentation schema]: **how** it is **partitioned**', draw: { w: tile(90, 60, 180, 40, '全部客户', '', W), ...frag(170), g0: arrow(150, 104, 96, 164, 'l'), g1: arrow(210, 104, 264, 164, 'l', { wait: 150 }), t: label(180, 236, '怎么切？ how', 'l', BIG) } },
    { say: '[l:分配模式]说**放哪里**：片段 1 放站点 1，片段 2 放站点 2。', en: '[l:allocation schema]: **where** it is **allocated**', draw: { ...frag(60), ...site2(146), ...each('d', [0, 1], i => tile(20 + i * 180, 182, 140, 34, ['片段 1', '片段 2'][i], ['a', 'b'][i], W)), g0: arrow(90, 98, 90, 176, 'l'), g1: arrow(270, 98, 270, 176, 'l', { wait: 150 }), t: label(180, 260, '放哪里？ where', 'l', BIG) } },
    { say: '到了站点里，每个本地 DBMS 有**自己的一套**模式。', en: 'each local DBMS has **its own set of schemas**', draw: { ...site2(66, 172), ...each('p', [0, 1], i => tile(20 + i * 180, 98, 140, 34, `本地模式 ${i + 1}`, 'l', W)), ...each('v', [0, 1], i => line(90 + i * 180, 132, 90 + i * 180, 184, 'dim')), ...each('q', [0, 1], i => tile(20 + i * 180, 184, 140, 34, `本地数据库 ${i + 1}`, ['a', 'b'][i], W)) } },
    { say: '[l:本地映射模式]把片段，**对到**本地库里的东西上。', en: '[l:local mapping schema]: fragments → **external objects**', draw: { ...frag(40), ...site2(166, 90), ...each('m', [0, 1], i => arrow(90 + i * 180, 78, 90 + i * 180, 192, 'l', { wait: i * 150 })), ...each('q', [0, 1], i => tile(20 + i * 180, 198, 140, 40, ['本地的表 cust_pg', '本地的表 client'][i], ['a', 'b'][i], W)), t: label(180, 126, '对应', 'l', BIG) } },
    { say: '题干里一个词就定答案：**how**、**where**、**map**。', en: '**how** → fragmentation; **where** → allocation', draw: cue([['how 怎么切', '分片模式', 'fragmentation schema', 'a'], ['where 放哪里', '分配模式', 'allocation schema', 'b'], ['map 对到本地', '本地映射模式', 'local mapping schema', 'l']], { w: 110 }) },
  ],
  after: 4, at: { 'q12.0': 0, 'q12.1': 1, 'q12.2': 3 },
};

// ---- LDBMS 和它的本地目录 ----
const prods = (list, tone) => ({ ...each('s', [0, 1, 2], i => box(SX[i], 104, 104, 92, CT[i])), ...each('d', [0, 1, 2], i => tile(SX[i] + 12, 136, 80, 40, list[i], tone[i], W)) });
export const n10 = {
  cover: [1, '0 40 360 210'],
  frames: [
    { say: 'LDBMS 就是一个**普通的** DBMS，管自己站点的数据。', en: '**LDBMS**: a **standard DBMS** for **local data**', draw: { s: box(90, 54, 180, 180, '槟城'), l: tile(110, 90, 140, 44, 'LDBMS', 'l', W), v: line(180, 134, 180, 174, 'dim'), d: tile(110, 174, 140, 40, '槟城客户', 'a', W) } },
    { say: '它有**自己的目录**，只记本站点有什么。', en: 'its own **local system catalog**', draw: { ...each('s', [0, 1], i => box(8 + i * 180, 54, 164, 180, CT[i])), ...each('l', [0, 1], i => tile(20 + i * 180, 84, 140, 34, 'LDBMS', '', W)), ...each('k', [0, 1], i => tile(20 + i * 180, 130, 140, 40, `本地目录\n只记${CT[i]}`, 'l', W)), ...each('d', [0, 1], i => tile(20 + i * 180, 182, 140, 34, `${CT[i]}客户`, ['a', 'b'][i], W)) } },
    { say: '管**整个系统**怎么分布的，是另一本：[ok:全局目录]。', en: '[ok:global system catalog] ≠ **local** system catalog', draw: { g: tile(70, 14, 220, 40, '全局目录 GSC\n整个系统怎么分布', 'ok', W), ...each('s', [0, 1], i => box(8 + i * 180, 84, 164, 180, CT[i])), ...each('l', [0, 1], i => tile(20 + i * 180, 114, 140, 34, 'LDBMS', 'dim', W)), ...each('k', [0, 1], i => tile(20 + i * 180, 160, 140, 40, `本地目录\n只记${CT[i]}`, 'l', W)), ...each('d', [0, 1], i => tile(20 + i * 180, 212, 140, 34, `${CT[i]}客户`, 'dim', W)) } },
    { say: '**同构**：三处的 LDBMS 是[a:同一种产品]，一处装一份。', en: '**homogeneous**: the [a:same product], replicated', draw: { ...prods(['产品 A', '产品 A', '产品 A'], ['a', 'a', 'a']), t: label(180, 228, '全都一样', 'a', BIG) } },
    { say: '**异构**：只要有[b:两个站点]不一样，就算。', en: '**at least two sites** differ in **DBMS and/or platform**', draw: { ...prods(['产品 A', '产品 A', '产品 B'], ['a', 'a', 'b']), t: label(300, 228, '这个不一样', 'b', BIG) } },
  ],
  after: 3, at: { q18: 3 },
};

// ---- DC、GSC、DDBMS ----
const mini = (p, X, kind, lit = true) => ({ // 三个站点加一本目录：切开放、每处一份、只放一处
  ...each(`${p}s`, [0, 1, 2], i => box(X, 62 + i * 58, 104, 50, `S${i + 1}`)),
  ...each(`${p}k`, [0, 1, 2], i => (kind !== 'one' || !i) && tile(X + 30, 70 + i * 58, kind === 'cut' ? 34 : 64, 34, kind === 'cut' ? `${i + 1}/3` : '整本', lit ? 'l' : 'dim', W)),
});
export const n11 = {
  cover: [3, '0 52 360 190'],
  frames: [
    { say: '[l:DC] 是让站点互相**通信的软件**，记着有哪些站点和线路。', en: '[l:DC]: software to **communicate**; **sites and links**', draw: { ...each('s', [0, 1], i => box([8, 210][i], 80, 142, 124, CT[i])), ...each('c', [0, 1], i => tile([20, 222][i], 124, 118, 44, 'DC', 'l', { ...W })), n: line(138, 146, 222, 146, 'l'), t: label(180, 130, '线路', 'l') } },
    { say: '[l:GSC] 先是一本普通目录，集中式系统里也有的那种。', en: '[l:GSC]: same functionality as a **centralized** catalog', draw: { b: box(60, 60, 240, 90, 'GSC 全局系统目录', 'l'), k0: tile(76, 92, 208, 40, '有哪些表、哪些列', '', W) } },
    { say: '它还多记三样：怎么[a:切]、怎么[b:复制]、[l:放哪里]。', en: '**fragmentation**, **replication**, **allocation** schemas', draw: { b: box(60, 30, 240, 240, 'GSC 全局系统目录', 'l'), k0: tile(76, 62, 208, 40, '有哪些表、哪些列', 'dim', W), ...each('k', [1, 2, 3], i => tile(76, 62 + i * 50, 208, 40, ['', '怎么切 fragmentation', '怎么复制 replication', '放哪里 allocation'][i], ['', 'a', 'b', 'l'][i], { ...W, wait: i * 180 })) } },
    { say: 'GSC **自己**放在哪？有三种放法，都可以。', en: '**fragmented and distributed** / **fully replicated** / **centralised**', draw: { ...mini('p', 8, 'cut'), ...mini('q', 128, 'all'), ...mini('r', 248, 'one'), ...each('t', [0, 1, 2], i => label(SX[i] + 52, 40, ['切开，分着放', '每处一整本', '只放一处'][i], 'l')), ...each('e', [0, 1, 2], i => label(SX[i] + 52, 250, ['fragmented', 'fully replicated', 'centralised'][i])) } },
    { say: '所以“**必须**集中放一处”是[bad:错的]。', en: '[bad:must be] centralised ✗', draw: { ...mini('p', 8, 'cut', false), ...mini('q', 128, 'all', false), ...mini('r', 248, 'one'), ...each('t', [0, 1, 2], i => label(SX[i] + 52, 40, ['也行', '也行', '不是唯一的'][i], ['ok', 'ok', 'bad'][i], BIG)), ...each('e', [0, 1, 2], i => label(SX[i] + 52, 250, ['fragmented', 'fully replicated', 'centralised'][i])) } },
    { say: '[l:DDBMS] 部件是**控制单元**，指挥整个系统。', en: '[l:DDBMS] component: the **controlling unit**', draw: { m: tile(100, 30, 160, 46, 'DDBMS 控制单元', 'l', W), ...each('z', [0, 1, 2], i => tile(SX[i], 176, 104, 46, ['LDBMS\n管本站点', 'DC\n管通信', 'GSC\n记着分布'][i], '', W)), ...each('g', [0, 1, 2], i => arrow(140 + i * 40, 80, SX[i] + 52, 170, 'l', { wait: i * 120 })) } },
  ],
  after: 3, at: { q17: 3 },
};
