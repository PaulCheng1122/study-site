// 第 13 周 ②：4 种 OLAP。前三种用同一套框：左边关系数据库，中间服务器，右边用户
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { cube, SX, blank, W, BIG, seq, cue, versus } from './parts.js';
const D = { cls: 'data' };

const BX = [2, 130, 258], BY = 84, BH = 132;
const place = (i, zh, en, tone) => ({ [`p${i}`]: box(BX[i], BY, 100, BH, zh, tone), [`pe${i}`]: text(BX[i] + 9, BY + 31, en, tone || 'dim') });
const db = tone => place(0, '关系数据库', 'RDBMS', tone), user = tone => place(2, '用户的电脑', 'client', tone);
const table = (tone = 'a', x = 20, y = 140) => Object.assign({}, ...[0, 1, 2, 3].map(r => each(`z${r}`, [0, 1, 2], c => tile(x + c * 21, y + r * 13, 21, 13, '', r ? tone : ''))));
const block = (x = 152, y = 152, tone = 'l', more) => cube('k', x, y, [2, 2, 2], tone, { u: 19, e: 8, ...more });
const go = (id, a, y, tone, back) => ({ [id]: back ? arrow(BX[a + 1] - 3, y, BX[a] + 103, y, tone) : arrow(BX[a] + 103, y, BX[a + 1] - 3, y, tone) });
const over = (t, tone, i = 0) => ({ o: label([116, 244][i], BY - 14, t, tone) });
const item = (i, good, zh, en) => ({ [`i${i}`]: text(28, 66 + i * 72, good ? '✓' : '✕', good ? 'ok' : 'bad', { cls: 'big' }), [`iz${i}`]: text(54, 58 + i * 72, zh, '', { cls: 'big' }), [`ie${i}`]: text(54, 80 + i * 72, en) });

export const n09 = {
  cover: [2, '0 76 360 148'],
  frames: [
    { say: '数据本来在[a:关系数据库]里，是一张张表。', en: 'data in an **RDBMS**', draw: { ...db(), ...table(), ...user() } },
    { say: '**MOLAP** 先把数据[l:装进]多维数据库，用**专门的数据结构**放。', en: '**MOLAP**: **specialised data structures**, an **MDDBMS**', draw: { ...db(), ...table(), ...place(1, 'MOLAP 服务器', '多维数据库', 'l'), ...block(), ...go('g', 0, 160, 'l'), ...over('装入 load', 'l'), ...user() } },
    { say: '还没人问，就按**预计的用法**先加总好。', en: '**aggregated** in advance for the **predicted usage**', draw: { ...db('dim'), ...table('dim'), ...place(1, 'MOLAP 服务器', '多维数据库', 'l'), ...block(), s: label(180, 236, '合计都算好了', 'l'), ...user() } },
    { say: '所以预料到的查询，[ok:马上有答案]。', en: 'fast for **predicted** queries', draw: { ...db('dim'), ...table('dim'), ...place(1, 'MOLAP 服务器', '多维数据库', 'l'), ...block(), ...user(), ...go('a', 1, 146, '', true), ...go('b', 1, 178, 'ok'), u: label(308, 162, '每月卖多少？', ''), v: label(308, 186, '马上有 ✓', 'ok') } },
    { say: '没预料到的就[bad:难]了：当初没按它来准备。', en: 'analysis is **limited** by **earlier** requirements', draw: { ...db('dim'), ...table('dim'), ...place(1, 'MOLAP 服务器', '多维数据库', 'l'), ...block(), ...user(), ...go('a', 1, 146, 'bad', true), u: label(308, 162, '换个问法？', 'bad'), v: label(308, 186, '没准备 ✕', 'bad') } },
    { say: '三个短处一起记。', en: 'three problems with MOLAP', draw: { ...item(0, false, '难同时支持多个主题，难看详细数据', 'several subject areas, detailed data'), ...item(1, false, '分析受限：按早先的需求设计', 'limited by earlier requirements'), ...item(2, false, '要另一套技能和工具', 'different skills and tools') } },
  ],
  after: 2, at: { q10: 1, q11: 4 },
};

export const n10 = {
  cover: [2, '0 76 360 148'],
  frames: [
    { say: '数据越来越多，[bad:MOLAP 放不下]全部。', en: '**MOLAP cannot store it all**', draw: { ...db(), ...table(), ...each('y', [0, 1], r => tile(20, 192 + r * 9, 63, 9, '', 'a')), ...place(1, 'MOLAP 服务器', '多维数据库', 'bad'), ...block(152, 152, 'bad'), ...go('g', 0, 160, 'bad'), ...over('装不下', 'bad'), ...user() } },
    { say: '**ROLAP** 不搬：数据就留在[a:关系数据库]里。它[ok:长得最快]。', en: '**ROLAP**: data stays in the [a:RDBMS]; [ok:fastest-growing]', draw: { ...db('a'), ...table(), ...place(1, 'ROLAP 服务器', '', ''), ...user() } },
    { say: '中间加一层[l:元数据]，把表**当成**立方体来看。', en: 'a [l:metadata layer] gives the multidimensional view', draw: { ...db('a'), ...table(), ...place(1, 'ROLAP 服务器', '', ''), m: tile(138, 122, 84, 62, '元数据层\nmetadata\nlayer', 'l', { cls: 'word' }), ...user(), ...cube('v', 284, 152, [2, 2, 2], 'dim', { u: 19, e: 8 }), vt: label(308, 234, '看起来是立方体', 'dim') } },
    { say: '用户一查，它就用 [l:SQL] 去数据库里取。', en: 'the ROLAP server sends [l:SQL] to the RDBMS', draw: { ...db('a'), ...table(), ...place(1, 'ROLAP 服务器', '', ''), m: tile(138, 122, 84, 62, '元数据层\nmetadata\nlayer', 'l', { cls: 'word' }), ...user(), u: label(308, 154, '查一下'), ...go('a', 1, 154, '', true), ...go('b', 0, 146, 'l', true), ...go('c', 0, 178, 'a'), ...over('SQL', 'l') } },
    { say: '同一张表，能看出**好几种**立方体。', en: 'one relation, **many multidimensional views**', draw: { ...table('a', 30, 128), t: label(62, 200, '一张表', 'a'), ...each('g', [0, 1, 2], i => arrow(104, 154, 214, [66, 154, 242][i], 'dim', { wait: i * 160 })), ...cube('u', 234, 52, [2, 2, 2], 'l', { u: 17, e: 7 }), ...cube('v', 234, 138, [3, 2, 2], 'b', { u: 17, e: 7 }), ...cube('w', 234, 224, [2, 3, 1], 'ok', { u: 17, e: 7 }) } },
    { say: '想查得快：有的靠 SQL 引擎，有的要**反规范化**，比如星型模式。', en: 'a **denormalized** design such as the **star schema**', draw: { a: tile(24, 128, 130, 40, 'SQL 引擎\nSQL engine', 'l', { cls: 'word' }), b: label(262, 52, '星型模式 star schema', 'b'), f: tile(228, 128, 68, 40, '事实表', 'a', { cls: 'word' }), d1: tile(198, 74, 56, 28, '维度', 'b', { cls: 'word' }), d2: tile(272, 74, 56, 28, '维度', 'b', { cls: 'word' }), d3: tile(234, 200, 56, 28, '维度', 'b', { cls: 'word' }), l1: line(230, 102, 248, 128, 'dim'), l2: line(296, 102, 278, 128, 'dim'), l3: line(262, 168, 262, 200, 'dim') } },
  ],
  after: 3, at: { q12: 1, 'q13.0': 2, 'q13.1': 5 },
};

const path1 = (tone, on) => ({ h1: line(308, 84, 308, 40, tone), h2: line(308, 40, 52, 40, tone), h3: arrow(52, 40, 52, 81, tone), ht: label(180, 28, '① 直接查', on || tone) });
export const n12 = {
  cover: [2, '0 16 360 230'],
  frames: [
    { say: '**HOLAP** 的 H 是 **hybrid**，混合：有两条路能走。', en: '**hybrid** OLAP', draw: { ...db(), ...table(), ...place(1, 'MOLAP 服务器', '在中间', ''), ...block(152, 152, 'dim'), ...user() } },
    { say: '第一条：[a:直接]去关系数据库查。', en: 'directly on the [a:RDBMS]', draw: { ...db('a'), ...table(), ...place(1, 'MOLAP 服务器', '在中间', 'dim'), ...block(152, 152, 'dim'), ...user(), ...path1('a') } },
    { say: '第二条：经过[l:中间的 MOLAP 服务器]。', en: 'through an [l:intermediate MOLAP server]', draw: { ...db(), ...table(), ...place(1, 'MOLAP 服务器', '在中间', 'l'), ...block(), ...user(), ...path1('dim'), ...go('a', 1, 146, 'l', true), ...go('b', 0, 146, 'l', true), h4: label(180, 236, '② 经过中间', 'l') } },
    { say: '选好的数据做成立方体，送到用户的[ok:桌面]，就在那里分析。', en: 'a **data cube** on the [ok:desktop], analysed **locally**', draw: { ...db('dim'), ...table('dim'), ...place(1, 'MOLAP 服务器', '在中间', 'dim'), ...user('ok'), ...block(282, 152, 'ok'), ...go('b', 1, 160, 'ok') } },
    { say: '好处是好装、好管、成本低。代价是分析能力**有限**。', en: '**simple to install and administer**; **limited analysis**', draw: { ...item(0, true, '好装、好管', 'simple to install and administer'), ...item(1, true, '成本低，维护少', 'lower cost and maintenance'), ...item(2, false, '分析能力有限', 'limited analysis') } },
  ],
  after: 2,
};

const PC = (tone, on = tone) => Object.assign({}, ...SX.map((x, i) => ({ [`c${i}`]: box(x, 164, 104, 104, `电脑 ${i + 1}`, tone), ...cube(`q${i}`, x + 34, 208, [2, 2, 1], on || 'l', { u: 18, e: 8 }) })));
const centre = tone => ({ sv: box(110, 18, 140, 66, '中央服务器', tone) });
const where = (i, name, zh, en, tone) => ({ [`w${i}`]: text(18, 52 + i * 64, name, tone, { cls: 'big' }), [`g${i}`]: arrow(84, 52 + i * 64, 112, 52 + i * 64, 'dim'), [`wz${i}`]: text(126, 43 + i * 64, zh, '', { cls: 'big' }), [`we${i}`]: text(126, 64 + i * 64, en) });
export const n14 = {
  cover: [4, '0 10 360 266'],
  frames: [
    { say: '**DOLAP** 的 D 是 desktop：数据放在[l:用户自己的电脑]上。', en: '**DOLAP**: data in files on the [l:client]', draw: PC('', 'l') },
    { say: '每台只放**较小的一份**，存在磁盘或内存里。', en: '**small extracts** on **disk or in RAM**', draw: { ...PC('l', 'l'), t: label(180, 136, '磁盘 disk 或 内存 RAM', 'l') } },
    { say: '要算的时候，也是[ok:自己的电脑]来算。', en: 'the [ok:PC] does the **calculations**', draw: { ...PC('ok', 'l'), ...each('r', [0, 1, 2], i => label(SX[i] + 52, 144, '自己算', 'ok')) } },
    { say: '这一份怎么来？**提前**发下去，或者要用时再做。', en: '**in advance** or **on demand**, perhaps through the **Web**', draw: { ...PC('', 'l'), ...centre(''), sd: label(180, 58, '每人一份'), ...each('d', [0, 1, 2], i => arrow(150 + i * 30, 88, SX[i] + 52, 158, 'l', { wait: i * 140 })) } },
    { say: '数据在客户端，**管理**却在[b:中央服务器]。两样别混。', en: 'administered by a [b:central server]', draw: { ...PC('', 'l'), ...centre('b'), sd: label(180, 58, '管理、准备数据', 'b'), ...each('d', [0, 1, 2], i => arrow(150 + i * 30, 88, SX[i] + 52, 158, 'b', { wait: i * 140 })) } },
    { say: '4 种 OLAP，就看**数据放在哪**。', en: 'where is the data kept?', draw: { ...where(0, 'MOLAP', '多维数据库', 'multidimensional DBMS', 'l'), ...where(1, 'ROLAP', '关系数据库', 'RDBMS + metadata layer', 'a'), ...where(2, 'HOLAP', '两条路都行', 'RDBMS or intermediate MOLAP server', 'ok'), ...where(3, 'DOLAP', '用户的电脑', 'files on the client', 'b') } },
  ],
  after: 5, at: { 'q18.0': 0, 'q18.1': 4 },
};

// ---- Codd 的 12 条规则 ----
const twelve = (...on) => each('r', seq(12), i => tile(48 + (i % 4) * 68, 70 + (i / 4 | 0) * 60, 60, 50, `${i + 1}`, on.includes(i + 1) ? 'l' : 'dim', { cls: 'big' }));
const SRC = ['关系的\nrelational', '非关系的\nnonrelational', '旧系统\nlegacy'];
const reach = (src, tool, who) => ({ u: disc(36, 150, 26, 'Aina', who), g: arrow(66, 150, 92, 150, who), t: tile(98, 122, 92, 56, 'OLAP 工具', tool, W), ...each('s', seq(3), i => tile(246, 60 + i * 64, 106, 48, SRC[i], src, W)) });
const NAMES = ['城市', '商品', '月份'];
export const n01 = {
  cover: [3, '4 50 352 200'],
  frames: [
    { say: 'Codd 给 OLAP 工具定了 **12 条**规则。先看第 [l:1、2、3] 条。', en: "Codd's **12 rules** for OLAP tools", draw: twelve(1, 2, 3) },
    { say: '**第 1 条 多维概念视图**：模型和用户**对公司的看法**对得上。', en: '**multidimensional conceptual view**', draw: { u: disc(50, 150, 30, 'Aina', ''), t1: text(86, 60, '用户心里这样看公司', 'b'), ...each('n', seq(3), i => tile(98, 80 + i * 50, 76, 40, NAMES[i], 'b', W)), e: label(198, 150, '=', 'ok', BIG), ...cube('k', 246, 120, [3, 3, 3], 'b', { u: 22, e: 9 }), m1: label(279, 204, '城市', 'b'), m2: text(214, 146, '商品', 'b'), m3: label(306, 80, '月份', 'b') } },
    { say: '**第 2 条 透明**：数据源有多不一样，用户**不用知道**。', en: '**transparency**: users do not need to notice', draw: { ...reach('dim', 'l', 'l'), w: line(216, 44, 216, 254, 'l'), wt: label(216, 32, '后面的看不见', 'l') } },
    { say: '**第 3 条 可访问**：各种数据源，工具都[ok:拿得到]。', en: '**accessibility**: [ok:all kinds of sources]', draw: { ...reach('ok', 'ok', ''), ...each('h', seq(3), i => arrow(242, 84 + i * 64, 196, [138, 150, 162][i], 'ok', { wait: i * 150 })) } },
    { say: '两条都提到“不同的数据源”，看说的是[a:用户]还是[b:工具]。', en: '[a:users do not notice] vs [b:the tool can reach]', draw: versus('transparency', 'accessibility', [['说的是谁', '用户\nusers', '工具\nthe tool', 'a', 'b'], ['做到什么', '感觉不到不同\nnot notice', '拿得到数据\nreach', 'a', 'b']], { w: 84, top: 96, h: 54 }) },
    { say: '看词认。', en: 'match the **keyword** to the rule', draw: cue([['how users see\nthe enterprise', '1. 多维概念视图', 'conceptual view'], ['not notice\nthe difference', '2. 透明', 'transparency', 'a'], ['relational,\nlegacy systems', '3. 可访问', 'accessibility', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q01.0': 2, 'q01.1': 3 },
};

const slow = (n1, n2, t2) => ({ ...cube('k', 40, 76, [2, 2, 2], '', { u: 18, e: 7 }), ...cube('m', 22, 176, [4, 4, 4], '', { u: 18, e: 7 }), t1: text(150, 62, '报表要等多久', 'dim'), b1: tile(150, 80, n1, 26, '', 'ok'), v1: text(158 + n1, 93, '3 秒', 'ok', BIG), b2: tile(150, 196, n2, 26, '', t2), v2: text(158 + n2, 209, t2 === 'ok' ? '还是 3 秒 ✓' : '12 秒 ✕', t2, BIG) });
const DM = ['时间', '位置', '商品'];
export const n02 = {
  cover: [2, '10 30 340 230'],
  frames: [
    { say: '**第 4 条 报表性能稳定**：数据和维度变多，也[ok:不明显变慢]。', en: '**consistent reporting performance**: no significant slowdown', draw: slow(50, 50, 'ok') },
    { say: '数据一大，报表就跟着变慢，那就[bad:没做到]。', en: 'users should **not notice** a slowdown', draw: slow(50, 130, 'bad') },
    { say: '**第 5 条 客户端–服务器架构**：在这种环境里跑得好。', en: '**client–server architecture**', draw: { sv: tile(120, 44, 120, 56, '服务器 server', 'l', W), ...each('c', seq(3), i => tile(14 + i * 118, 192, 96, 50, '客户端\nclient', '', W)), ...each('g', seq(3), i => arrow(62 + i * 118, 188, 150 + i * 30, 104, 'dim')), ...each('h', seq(3), i => arrow(164 + i * 30, 104, 76 + i * 118, 188, 'l')) } },
    { say: '四样都要好：性能、灵活性、可扩展性、互操作性。', en: '**flexibility**, **scalability**, **interoperability**', draw: each('k', seq(4), i => tile(16 + (i % 2) * 168, 70 + (i >> 1) * 84, 160, 64, ['性能\nperformance', '灵活性\nflexibility', '可扩展性\nscalability', '互操作性\ninteroperability'][i], 'l', W)) },
    { say: '**第 6 条 通用维度**：每个维度的[b:结构]和[ok:能做的操作]都一样。', en: '**generic dimensionality**: equal [b:structure] and [ok:operations]', draw: { ...each('d', seq(3), i => label(150 + i * 82, 62, DM[i], '', BIG)), a: text(12, 130, '结构 structure', 'b'), b: text(12, 216, '操作 operations', 'ok'), ...Object.assign({}, ...seq(3).map(i => each(`s${i}`, seq(3), j => tile(150 + i * 82 - 14 - j * 9, 88 + j * 30, 28 + j * 18, 24, '', 'b')))), ...each('o', seq(3), i => tile(114 + i * 82, 192, 72, 48, '上卷\n下钻', 'ok', W)) } },
    { say: '说的是维度**平等**，[bad:不是]数量不限。数量不限是第 12 条。', en: '**generic** means equal, not unlimited', draw: { a: tile(14, 74, 126, 52, 'generic\ndimensionality', 'l', W), g1: arrow(146, 100, 176, 100, 'ok'), a2: text(186, 100, '每个维度都一样 ✓', 'ok', BIG), g2: arrow(146, 116, 176, 190, 'bad'), b2: text(186, 194, '维度数量不限 ✕', 'bad', BIG), b3: text(186, 216, '那是第 12 条', 'dim') } },
    { say: '看词认。', en: 'match the **keyword** to the rule', draw: cue([['no significant\nslowdown', '4. 报表性能稳定', 'consistent performance', 'ok'], ['client–server\nenvironment', '5. 客户端–服务器', 'architecture'], ['same structure\nand operations', '6. 通用维度', 'generic dimensionality', 'b']], { w: 128 }) },
  ],
  after: 6, at: { q02: 0, q03: 4 },
};

// 稀疏的格子：空格子存得省。有值的格子 id 不变，会飞到右边排好
const HOLD = [1, 9, 14, 22, 27, 31], HV = [40, 25, 60, 15, 30, 55];
const sparseGrid = (x, tone, w = 26) => each('e', seq(36), i => tile(x + (i % 6) * w, 72 + (i / 6 | 0) * w, w, w, '', tone));
export const n03 = {
  cover: [1, '6 64 348 170'],
  frames: [
    { say: '立方体里常有很多[bad:空格子]：那里没有数据。', en: '**sparse matrix**: many cells are empty (**nulls**)', draw: { ...sparseGrid(102, 'dim'), ...each('v', seq(6), i => tile(102 + (HOLD[i] % 6) * 26, 72 + (HOLD[i] / 6 | 0) * 26, 26, 26, `${HV[i]}`, 'a', D)) } },
    { say: '**第 7 条 动态处理稀疏矩阵**：空的存得省，照样又准又快。', en: '**dynamic sparse matrix handling**: store **nulls** efficiently', draw: { ...sparseGrid(14, 'dim'), g: arrow(180, 150, 222, 150, 'l'), ...each('v', seq(6), i => tile(236 + (i % 3) * 36, 114 + (i / 3 | 0) * 36, 34, 34, `${HV[i]}`, 'a', { ...D, wait: i * 90 })), t: label(289, 208, '只占这么一点', 'l') } },
    { say: '**第 8 条 支持多用户**：一组人能**同时**用。', en: '**multi-user support**: users work **concurrently**', draw: { ...each('u', seq(3), i => disc(60, 74 + i * 78, 26, ['Aina', 'Wei', 'Raj'][i], 'aab'[i])), m1: tile(220, 84, 110, 60, '模型 1', 'a', W), m2: tile(220, 200, 110, 60, '模型 2', 'b', W), g0: arrow(92, 78, 214, 104, 'a'), g1: arrow(92, 146, 214, 124, 'a'), g2: arrow(92, 230, 214, 230, 'b'), t1: label(275, 68, '同一个', 'a'), t2: label(275, 184, '或不同的', 'b') } },
    { say: '**第 9 条 跨维度操作不受限**：认得层次，**自动**往上加。', en: '**unrestricted cross-dimensional operations**: automatic roll-up', draw: { ...each('m', seq(3), i => tile(24 + i * 110, 196, 92, 48, `${i + 1} 月\n${[10, 20, 30][i]}`, 'a', W)), ...each('g', seq(3), i => arrow(70 + i * 110, 192, [140, 180, 220][i], 118, 'l', { wait: i * 120 })), q: tile(120, 62, 120, 52, 'Q1\n60', 'l', W), t: text(252, 88, '自动算好', 'l', BIG) } },
    { say: '[a:一个维度里面]能加，[l:几个维度之间]也能加。', en: '**within** and **across** dimensions', draw: { ...each('h', seq(3), i => tile(112 + i * 78, 54, 74, 38, ['Q1', 'Q2', '合计'][i], i === 2 ? 'a' : '', W)), ...each('s', seq(3), i => tile(30, 96 + i * 52, 78, 48, ['Penang', 'KL', '合计'][i], i === 2 ? 'a' : '', W)), ...each('v', seq(9), i => tile(112 + (i % 3) * 78, 96 + (i / 3 | 0) * 52, 74, 48, `${[40, 35, 75, 60, 55, 115, 100, 90, 190][i]}`, i === 8 ? 'l' : i % 3 === 2 || i > 5 ? 'a' : '', D)) } },
    { say: '看词认。', en: 'match the **keyword** to the rule', draw: cue([['sparse, nulls', '7. 稀疏矩阵', 'dynamic sparse matrix'], ['concurrently', '8. 多用户', 'multi-user support', 'a'], ['automatic\nroll-up', '9. 跨维度操作', 'cross-dimensional', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q04.0': 1, 'q04.1': 3 },
};

const hand = (x, y) => ({ pt: poly(x, y, [[0, 0], [0, 22], [6, 17], [10, 26], [15, 24], [11, 15], [18, 15]], 'l') });
const cells = (x, y, on) => ({ ...each('ch', seq(3), i => tile(x + i * 62, y, 60, 32, ['Q1', 'Q2', 'Q3'][i], 'b', W)), ...each('cv', seq(6), i => tile(x + (i % 3) * 62, y + 34 + (i / 3 | 0) * 46, 60, 44, `${[60, 45, 70, 80, 95, 50][i]}`, i === on ? 'l' : '', D)) });
const small2 = (p, x, top, left, vals, tt, tl) => ({ ...each(`${p}h`, seq(2), i => tile(x + 58 + i * 50, 100, 48, 32, top[i], tt, W)), ...each(`${p}s`, seq(2), i => tile(x, 134 + i * 46, 56, 44, left[i], tl, W)), ...each(`${p}v`, seq(4), i => tile(x + 58 + (i % 2) * 50, 134 + (i >> 1) * 46, 48, 44, `${vals[i]}`, '', D)) });
export const n04 = {
  cover: [0, '80 50 210 150'],
  frames: [
    { say: '**第 10 条 直观的数据操作**：在格子上[l:点一点、拖一拖]。', en: '**intuitive data manipulation**: [l:point-and-click, drag-and-drop]', draw: { ...cells(88, 70, 0), ...hand(133, 129) } },
    { say: '比如点开 60 这一格，就**下钻**到三个月。', en: '**drill-down** directly on the cell', draw: { ...cells(14, 70, 0), ...hand(59, 129), g: arrow(206, 126, 244, 126, 'l'), ...each('m', seq(3), i => tile(252, 66 + i * 44, 98, 40, `${i + 1} 月：${[10, 20, 30][i]}`, 'l', { ...W, from: { x: 14, y: 104 }, wait: i * 140 })) } },
    { say: '**第 11 条 灵活的报表**：[a:行]、[b:列]、格子随意安排，好读就行。', en: '**flexible reporting**: arrange [a:rows], [b:columns] and cells', draw: { ...small2('x', 6, ['Q1', 'Q2'], ['Penang', 'KL'], [40, 35, 60, 55], 'b', 'a'), g: arrow(168, 166, 188, 166, 'dim'), ...small2('y', 196, ['Penang', 'KL'], ['Q1', 'Q2'], [40, 60, 35, 55], 'b', 'a') } },
    { say: '**第 12 条 维度和汇总层次不限**：要几个都行。', en: '**unlimited dimensions and aggregation levels**', draw: { t1: text(14, 62, '维度', 'b', BIG), ...each('d', seq(5), i => tile(14 + i * 68, 80, 62, 44, ['时间', '位置', '商品', '客户', '……'][i], 'b', { ...W, wait: i * 120 })), t2: text(14, 168, '汇总层次', 'l', BIG), ...each('l', seq(5), i => tile(14 + i * 68, 186, 62, 44, ['日', '月', '季度', '年', '……'][i], 'l', { ...W, wait: i * 120 })) } },
    { say: '10 和 11 别混：一个讲怎么[a:操作]，一个讲怎么[b:摆放]。', en: '[a:manipulation] vs [b:reporting]', draw: versus('第 10 条', '第 11 条', [['讲什么', '怎么操作数据\nmanipulation', '怎么摆报表\nreporting', 'a', 'b'], ['关键词', '点选、拖放\ndrag-and-drop', '安排行和列\narrange rows', 'a', 'b']], { w: 74, top: 96, h: 54 }) },
    { say: '看词认。', en: 'match the **keyword** to the rule', draw: cue([['point-and-click\ndrag-and-drop', '10. 直观的操作', 'intuitive manipulation', 'a'], ['arrange rows\nand columns', '11. 灵活的报表', 'flexible reporting', 'b'], ['no artificial\nlimit', '12. 数量不限', 'unlimited dimensions']], { w: 128 }) },
  ],
  after: 5, at: { q05: 0 },
};

// ---- 只算一部分 cuboid ----
const LS = [[[]], [[0], [1], [2], [3]], [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]], [[0, 1, 2, 3]]];
const node = (cx, l, i) => cx + (i - (LS[l].length - 1) / 2) * 36, ny = l => 44 + l * 48;
const net = (cx, tone) => Object.assign({}, ...LS.map((set, l) => ({ ...each(`n${l}_`, seq(set.length), i => tile(node(cx, l, i) - 14, ny(l), 28, 22, '', tone(l, i))), ...(l ? Object.assign({}, ...set.map((s, i) => each(`g${l}_${i}_`, seq(LS[l - 1].length).filter(j => LS[l - 1][j].every(k => s.includes(k))), j => line(node(cx, l - 1, j), ny(l - 1) + 22, node(cx, l, i), ny(l), 'dim')))) : {}) })));
const PICK = ['1_0', '1_1', '2_0', '2_4', '4_0'], some = (l, i) => (PICK.includes(`${l}_${i}`) ? 'ok' : 'dim');
export const n06 = {
  cover: [4, '4 36 352 236'],
  frames: [
    { say: '多维数据**非常大**。每次都从头算，要等很久。', en: '**huge** multidimensional data', draw: { ...blank('b', 14, 64, 9, 12, () => 'dim', { w: 17, h: 20 }), g: arrow(224, 154, 262, 154, 'bad'), u: disc(304, 154, 30, 'Wei', ''), t: label(304, 106, '等很久……', 'bad', BIG) } },
    { say: '所以把 [l:cuboid] **提前算好**，一问就有答案。', en: 'use [l:precomputed cuboids] to answer **fast**', draw: { ...net(116, (l, i) => (l === 2 && i === 5 ? 'l' : 'dim')), g: arrow(226, 151, 266, 151, 'ok'), u: disc(304, 151, 30, 'Wei', ''), t: label(304, 104, '马上有 ✓', 'ok', BIG) } },
    { say: '可是[bad:全部]算好，太占空间。', en: 'storing [bad:all] of them needs **too much storage**', draw: { ...net(116, () => 'bad'), d: box(250, 120, 92, 140, '硬盘', ''), ...each('f', seq(8), i => tile(260, 232 - i * 22, 72, 19, '', 'bad', { wait: i * 90 })), t: label(296, 56, '装不下 ✕', 'bad', BIG) } },
    { say: '**维度越多**，cuboid 越多：3 个维度 8 个，4 个维度 16 个。', en: 'more **dimensions** → more cuboids', draw: { ax: line(30, 236, 330, 236, 'dim'), ...each('b', seq(3), i => tile(60 + i * 90, 236 - [48, 96, 192][i], 56, [48, 96, 192][i], ['4', '8', '16'][i], i === 2 ? 'bad' : '', { cls: 'big' })), ...each('q', seq(3), i => label(88 + i * 90, 256, `${i + 2} 个维度`, '')) } },
    { say: '所以只提前算[ok:一部分]。这叫 **cube materialization**。', en: '**cube materialization**: only [ok:a subset] of the cuboids', draw: net(180, some) },
    { say: '先挑谁？**大多数查询**用得到的，或者**最耗资源**的。', en: 'help **most queries**, or those that need the **most resources**', draw: { ...net(108, some), a: tile(226, 84, 126, 56, '大多数查询要用\nmost queries', 'ok', W), b: tile(226, 176, 126, 56, '查起来最耗资源\nmost resources', 'ok', W) } },
  ],
  after: 4, at: { 'q07.0': 2, 'q07.1': 5 },
};

// ---- 密集和稀疏 ----
const GAPS = [5, 18, 29], FEW = [3, 11, 20, 26, 40];
const dg = (p, x, y, dense, tone, w = 26) => each(p, seq(48), i => tile(x + (i % 8) * w, y + (i / 8 | 0) * w, w, w, '', (dense ? !GAPS.includes(i) : FEW.includes(i)) ? tone : 'dim'));
export const n07 = {
  cover: [5, '6 40 348 180'],
  frames: [
    { say: '算好的数据还能再省：一是**压缩**，二是**分开存**。', en: '**compression**; store dense and sparse data **separately**', draw: { t1: text(14, 60, '压缩', 'l', BIG), a: tile(80, 36, 110, 90, '', 'l'), g: arrow(200, 81, 236, 81, 'l'), b: tile(250, 60, 50, 42, '', 'l'), t2: text(14, 200, '分开存', '', BIG), c: tile(80, 170, 110, 60, '密集', 'a', W), d: tile(230, 170, 110, 60, '稀疏', 'b', W) } },
    { say: '[a:密集]数据：**大部分**格子都有值。', en: '[a:dense]: a **high percentage** of cells have a value', draw: dg('c', 76, 72, true, 'a') },
    { say: '[b:稀疏]数据：很大一部分格子是**空的**。', en: '[b:sparse]: a **significant percentage** of cells are **empty**', draw: dg('c', 76, 72, false, 'b') },
    { say: '例子一：有的分公司只卖某几种房，别的格子就[bad:空着]。', en: 'some branches sell only some **types**', draw: { ...each('h', seq(3), i => tile(100 + i * 82, 62, 78, 38, ['House', 'Flat', 'Shop'][i], '', W)), ...each('s', seq(3), i => tile(18, 104 + i * 52, 78, 48, `分公司 ${i + 1}`, '', W)), ...each('v', seq(9), i => tile(100 + (i % 3) * 82, 104 + (i / 3 | 0) * 52, 78, 48, { 0: '30', 4: '55', 8: '12' }[i] || '空', { 0: 'b', 4: 'b', 8: 'b' }[i] || 'dim', W)) } },
    { say: '例子二：[bad:重复很多]的数据，课件也算稀疏。', en: 'data that **repeats** a lot also counts as **sparse**', draw: { h0: tile(80, 44, 100, 34, '分公司', '', W), h1: tile(180, 44, 100, 34, '城市', '', W), ...each('a', seq(5), i => tile(80, 78 + i * 36, 100, 36, `分公司 ${i + 1}`, 'dim', W)), ...each('b', seq(5), i => tile(180, 78 + i * 36, 100, 36, 'Penang', 'bad', W)) } },
    { say: '两种[l:分开存]，就省空间。', en: 'store them [l:separately] to save space', draw: { p1: box(8, 60, 166, 160, '密集 dense', 'a'), p2: box(186, 60, 166, 160, '稀疏 sparse', 'b'), ...dg('c', 27, 96, true, 'a', 16), ...dg('e', 205, 96, false, 'b', 16) } },
  ],
  after: 5, at: { 'q08.0': 2, 'q08.1': 5 },
};

// ---- 4 类 OLAP 服务器 ----
const KIND = ['MOLAP', 'ROLAP', 'HOLAP', 'DOLAP'], KT = ['l', 'a', 'ok', 'b'];
const menu = on => each('k', seq(4), i => tile(8, 38 + i * 60, 96, 46, KIND[i], on === null || on === i ? KT[i] : 'dim', { cls: 'big' }));
const panel = (i, t) => ({ ...menu(i), pn: box(120, 38, 232, 226, t, KT[i]) });
export const n08 = {
  cover: [3, '4 30 352 240'],
  frames: [
    { say: 'OLAP 服务器分 **4 类**，看用什么**架构**存、处理多维数据。', en: 'by the **architecture** that stores and processes the data', draw: { ...menu(null), ...each('g', seq(4), i => arrow(110, 61 + i * 60, 142, 61 + i * 60, 'dim')), ...each('w', seq(4), i => tile(150, 38 + i * 60, 90, 46, '？', '', { cls: 'big' })), t: text(254, 151, '数据放在哪？', '', BIG) } },
    { say: 'M = **multidimensional**。放在[l:多维数据库]，提前汇总好，查得快。', en: '[l:MOLAP]: a **multidimensional DBMS**', draw: { ...panel(0, '多维数据库'), ...cube('c', 184, 126, [3, 3, 3], 'l', { u: 28, e: 12 }), s: label(236, 238, '提前汇总好', 'l') } },
    { say: 'R = **relational**。放在[a:关系数据库]，靠元数据层，数据再多也行。', en: '[a:ROLAP]: a **relational DBMS** + a metadata layer', draw: { ...panel(1, '关系数据库'), m: tile(150, 78, 172, 38, '元数据层 metadata layer', 'l', W), ...blank('t', 150, 132, 5, 4, r => (r ? 'a' : ''), { w: 43, h: 20 }), s: label(236, 250, '能处理很多数据', 'a') } },
    { say: 'H = **hybrid**，混合。[a:关系数据库]和 [l:MOLAP 服务器]都能取。', en: '[ok:HOLAP]: **RDBMS** or **MOLAP server**', draw: { ...panel(2, '两边都能取'), ...blank('t', 134, 84, 4, 3, r => (r ? 'a' : ''), { w: 28, h: 16 }), ...cube('c', 266, 96, [2, 2, 2], 'l', { u: 26, e: 10 }), g1: arrow(176, 154, 214, 196, 'a'), g2: arrow(296, 154, 258, 196, 'l'), d: tile(186, 202, 100, 44, '用户的桌面', 'ok', W) } },
    { say: 'D = **desktop**。一小份数据放在[b:用户自己的电脑]上。', en: '[b:DOLAP]: **files on the client**', draw: { ...panel(3, '用户的电脑'), sc: tile(170, 84, 132, 100, '', 'b'), st: line(236, 184, 236, 206, 'b'), sb: line(200, 206, 272, 206, 'b'), ...cube('c', 206, 122, [2, 2, 2], 'b', { u: 22, e: 8 }), s: label(236, 238, '一小份 small', 'b') } },
    { say: '分类看的是**架构**，[bad:不是]数据多少、用户多少。', en: '**architecture**, not the size or the number of users', draw: { a: tile(20, 56, 170, 48, '架构 architecture', 'ok', W), a2: text(210, 80, '✓', 'ok', BIG), b: tile(20, 128, 170, 48, '数据多少', 'bad', W), b2: text(210, 152, '✕', 'bad', BIG), c: tile(20, 200, 170, 48, '用户多少', 'bad', W), c2: text(210, 224, '✕', 'bad', BIG) } },
    { say: '第一个字母，就告诉你数据放在哪。', en: 'the **first letter** tells you', draw: cue([['Multidimensional', 'MOLAP 多维数据库', 'specialised structures'], ['Relational', 'ROLAP 关系数据库', 'metadata layer', 'a'], ['Hybrid', 'HOLAP 两边都能取', 'RDBMS or MOLAP server', 'ok'], ['Desktop', 'DOLAP 用户的电脑', 'files on the client', 'b']], { w: 128 }) },
  ],
  after: 6, at: { q09: 5 },
};

// ---- ROLAP 的问题 ----
const rel = (x, tone = 'a', rows = 7) => blank('t', x, 76, rows, 4, r => (r ? tone : ''), { w: 30, h: 24 });
export const n11 = {
  cover: [2, '6 66 348 180'],
  frames: [
    { say: '复杂的查询，要把关系表[bad:扫好几遍]。', en: '[bad:multiple passes] through the relational data', draw: { ...rel(36), ...each('g', seq(3), i => arrow(182 + i * 52, 80, 182 + i * 52, 240, 'bad', { wait: i * 350 })), ...each('n', seq(3), i => label(182 + i * 52, 58, `第 ${i + 1} 遍`, 'bad', { wait: i * 350 })) } },
    { say: '扫得越多越[bad:慢]。这是 ROLAP 的**性能问题**。', en: 'so **performance** suffers', draw: { a: text(14, 104, '简单的查询', '', BIG), b1: tile(118, 90, 50, 28, '1 遍', 'ok', W), b: text(14, 184, '复杂的查询', '', BIG), ...each('c', seq(4), i => tile(118 + i * 54, 170, 50, 28, `第 ${i + 1} 遍`, 'bad', { ...W, wait: i * 180 })) } },
    { say: '还要[l:中间件]：把**二维**的表，转成**多维**的结构。', en: '[l:middleware]: 2-D **relation** → **multidimensional structure**', draw: { ...blank('t', 10, 104, 5, 3, r => (r ? 'a' : ''), { w: 28, h: 20 }), t1: label(52, 226, '二维 2-D', 'a'), g1: arrow(100, 154, 122, 154, 'l'), m: tile(128, 124, 100, 60, '中间件\nmiddleware', 'l', W), g2: arrow(234, 154, 256, 154, 'l'), ...cube('c', 266, 128, [3, 3, 3], 'ok', { u: 20, e: 8 }), t2: label(300, 226, '多维', 'ok') } },
    { say: '做好的多维结构，还要能[ok:留下来]，并有工具管理。', en: '[ok:persistent] multidimensional structures, with tools to manage them', draw: { b: box(30, 70, 160, 170, '存着，下次还能用', 'ok'), ...cube('c', 76, 138, [3, 3, 3], 'ok', { u: 22, e: 9 }), g: arrow(236, 154, 196, 154, 'l'), m: tile(242, 126, 104, 56, '管理工具\ntools', 'l', W) } },
    { say: '看到这些词，想 **ROLAP**。', en: 'keywords for the issues of **ROLAP**', draw: cue([['multiple passes', '扫好几遍，慢', 'poor performance', 'bad'], ['middleware', '二维转成多维', '2-D → multidimensional'], ['persistent', '要能留下来', 'with tools to manage', 'ok']], { w: 128 }) },
  ],
  after: 4, at: { q14: 0, q15: 2 },
};

// ---- HOLAP 的问题 ----
const who3 = ['Aina', 'Wei', 'Raj'];
const desks = (tone, more = () => null) => ({ ...each('c', seq(3), i => box(SX[i], 156, 104, 108, who3[i], tone)), ...Object.assign({}, ...seq(3).map(i => cube(`q${i}`, SX[i] + 32, 200, [2, 2, 2], tone || 'ok', { u: 17, e: 7 }))), ...each('m', seq(3), more) });
export const n13 = {
  cover: [0, '4 20 352 250'],
  frames: [
    { say: '数据送到每个人那里，**同一份**存了好几遍：[bad:冗余]。', en: '[bad:data redundancy]: many copies of the same data', draw: { ...desks('bad'), sv: tile(120, 30, 120, 52, '服务器', '', W), ...each('d', seq(3), i => arrow(150 + i * 30, 88, SX[i] + 52, 150, 'dim', { wait: i * 140 })) } },
    { say: '用户一多，都要送，[bad:网络]可能出问题。', en: 'many users → [bad:network problems]', draw: { sv: tile(120, 30, 120, 52, '服务器', '', W), ...each('u', seq(8), i => tile(10 + i * 43, 200, 38, 34, '', '', { wait: i * 60 })), ...each('d', seq(8), i => arrow(132 + i * 14, 86, 29 + i * 43, 196, 'bad', { wait: i * 60 })), t: label(180, 256, '用户 users', '') } },
    { say: '每人**自己做**立方体，数字就可能[bad:对不上]。', en: '**custom data cube** → [bad:inconsistent data]', draw: { ...desks('', i => label(SX[i] + 52, 134, `合计 ${[90, 85, 97][i]}`, 'bad', BIG)), t: label(180, 84, '同一个问题，三个答案？', '', BIG) } },
    { say: '而且只有[l:有限的]数据量，能高效维护。', en: 'only a [l:limited amount] of data', draw: { t1: text(14, 78, '全部数据', '', BIG), a: tile(14, 96, 332, 40, '', 'dim'), t2: text(14, 176, 'HOLAP 顾得过来的', 'l', BIG), b: tile(14, 194, 80, 40, '一部分', 'l', W) } },
    { say: '题里说“每人自己建立方体，数字对不上”，就是 **HOLAP**。', en: 'keywords for the issues of **HOLAP**', draw: cue([['custom data cube', '数字对不上', 'inconsistent data', 'bad'], ['many copies', '冗余', 'data redundancy', 'a'], ['many users', '网络出问题', 'network problems', 'b'], ['limited amount', '放不了太多数据', 'of data']], { w: 128 }) },
  ],
  after: 4, at: { q17: 2 },
};
