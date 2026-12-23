// 第 12 周 ①：数据仓库是什么、和 OLTP 比、问题、架构、ETL
import { box, tile, text, label, code, arrow, line, disc, each } from '../../../assets/draw.js';
import { SX, W, BIG, seq, cue, cube, versus, pair as halves } from './parts.js';

const D = { cls: 'data' };

// ---- 按应用分，还是按主题分 ----
const APP = ['开发票', '管库存', '卖产品'], SUB = ['客户', '产品', '销售'], ST = ['a', 'b', 'l'];
// [哪个应用, 第几格, 属于哪个主题]
const BIT = [[0, 0, 0], [0, 1, 2], [1, 0, 1], [2, 0, 0], [2, 1, 1], [2, 2, 2]];
const inApp = y => each('b', [0, 1, 2, 3, 4, 5], i => tile(SX[BIT[i][0]] + 14, y + 26 + BIT[i][1] * 28, 76, 23, SUB[BIT[i][2]], ST[BIT[i][2]], { cls: 'word' }));
const nth = i => BIT.slice(0, i).filter(b => b[2] === BIT[i][2]).length;
const inSub = y => each('b', [0, 1, 2, 3, 4, 5], i => tile(SX[BIT[i][2]] + 14, y + 26 + nth(i) * 28, 76, 23, `来自${APP[BIT[i][0]]}`, ST[BIT[i][2]], { cls: 'word' }));
const WAY = ['Penang', 'PEN', 'P. Pinang'];
const pair = (i, en, zh, more, tone) => ({ [`e${i}`]: text(24, 72 + i * 104, en, tone, { cls: 'big' }), [`z${i}`]: text(24, 95 + i * 104, zh, tone), [`m${i}`]: text(24, 117 + i * 104, more) });

export const n03 = {
  cover: [1, '0 70 360 140'],
  frames: [
    { say: '平常的系统按**要做的事**来分：开发票、管库存、卖产品。', en: 'organized around **application areas**', draw: { ...each('s', [0, 1, 2], i => box(SX[i], 80, 104, 118, APP[i])), ...inApp(80), t: label(180, 50, '按应用分', '', { cls: 'big' }) } },
    { say: '数据仓库按**主题**分：[a:客户]归客户，[b:产品]归产品。这叫**面向主题**。', en: '**subject-oriented**: **major subjects**', draw: { ...each('u', [0, 1, 2], i => box(SX[i], 80, 104, 118, SUB[i], ST[i])), ...inSub(80), t: label(180, 50, '按主题分', 'l', { cls: 'big' }) } },
    { say: '小心：[l:sales] 是主题，[bad:product sales] 是一项要做的业务，算应用。', en: '[l:sales] = subject; [bad:product sales] = application', draw: { a: tile(24, 96, 140, 44, 'sales\n销售', 'l', { cls: 'word' }), a2: text(186, 119, '一类东西 → 主题', 'l'), b: tile(24, 172, 140, 44, 'product sales\n卖产品', 'bad', { cls: 'word' }), b2: text(186, 195, '一件要做的事 → 应用', 'bad') } },
    { say: '还有一个麻烦：同一个城市，三个系统三种写法。', en: 'data from **source systems** is often **inconsistent**', draw: { ...each('o', [0, 1, 2], i => box(SX[i], 90, 104, 92, `系统 ${i + 1}`)), ...each('w', [0, 1, 2], i => tile(SX[i] + 10, 124, 84, 30, WAY[i], ['a', 'b', 'bad'][i], { cls: 'data' })) } },
    { say: '进仓库前先弄成一个样，用户看到的才统一。这叫[ok:集成]。', en: '[ok:integrated]: **consistent**, a **unified view**', draw: { ...each('o', [0, 1, 2], i => box(SX[i], 20, 104, 92, `系统 ${i + 1}`, 'dim')), ...each('w', [0, 1, 2], i => tile(SX[i] + 10, 54, 84, 30, WAY[i], 'dim', { cls: 'data' })), ...each('g', [0, 1, 2], i => arrow(SX[i] + 52, 116, [120, 180, 240][i], 172, 'ok', { wait: i * 120 })), h: box(60, 178, 240, 86, '数据仓库', 'ok'), k: tile(130, 208, 100, 34, 'Penang', 'ok', { cls: 'data', wait: 350 }) } },
    { say: '两个特点放一起：一个管怎么分，一个管写法一致。', en: 'subject-oriented and integrated', draw: { ...pair(0, 'Subject-oriented', '面向主题', '按客户、产品、销售来分，不按要做的事', 'l'), ...pair(1, 'Integrated', '集成', '先弄一致，再给用户统一的视图', 'ok') } },
  ],
  after: 5, at: { 'q04.0': 1, 'q04.1': 0, q05: 4 },
};

// ---- 一季一张快照 ----
const QN = ['Q1', 'Q2', 'Q3', 'Q4'], QV = [120, 95, 140, 110], QX = i => 14 + i * 86;
const snap = (list, tone = () => 'a', y = 104, late = () => 0) => Object.assign({}, ...list.map(i => ({ [`s${i}`]: box(QX(i), y, 74, 86, QN[i], tone(i), { wait: late(i) }), [`t${i}`]: tile(QX(i) + 8, y + 32, 58, 34, `库存\n${QV[i]}`, tone(i), { cls: 'word', wait: late(i) }) })));

export const n04 = {
  cover: [4, '4 84 352 126'],
  frames: [
    { say: '第一季度结束，把库存记下来，**贴上时间**。', en: 'data is tied to **time**', draw: { ...snap([0]) } },
    { say: '每季度都留一张，像一叠**快照**。这叫[a:随时间变化]。', en: '[a:time-variant]: a **series of snapshots**', draw: snap([0, 1, 2], () => 'a', 104, i => i * 220) },
    { say: '每张只说明它那段时间。120 是**第一季度**的 120。', en: 'valid only **at a point in time** or **over an interval**', draw: { ...snap([0, 1, 2], i => (i === 0 ? 'a' : 'dim')), n: label(QX(0) + 37, 212, '只在 Q1 是准的', 'a') } },
    { say: '新数据怎么来？不是实时改，是**定期**从业务系统[l:刷新]。', en: '**refreshed regularly**, not updated in **real time**', draw: { op: tile(110, 20, 140, 40, '业务系统', 'l', { cls: 'word' }), g: arrow(220, 64, QX(3) + 30, 98, 'l'), gt: text(276, 74, '每季一次', 'l'), ...snap([0, 1, 2], () => 'a', 104) } },
    { say: '新的 [l:Q4] 加在后面，旧的一张都不动。这叫**非易失**。', en: '**non-volatile**: a [l:supplement], not a **replacement**', draw: { ...snap([0, 1, 2], () => 'a'), s3: box(QX(3), 104, 74, 86, 'Q4', 'l'), t3: tile(QX(3) + 8, 136, 58, 34, '库存\n110', 'l', { cls: 'word', from: { x: 150, y: 24 } }), n: label(QX(1) + 37, 212, '旧的留着，不改', 'a') } },
    { say: '别混：[a:带着时间]是 time-variant；[ok:不改旧的]是 non-volatile。', en: '[a:time-variant] ≠ data that keeps being changed', draw: { ...pair(0, 'Time-variant', '随时间变化', '每份数据都带着时间，像快照', 'a'), ...pair(1, 'Non-volatile', '非易失', '只补充，不顶替旧数据', 'ok') } },
  ],
  after: 5, at: { q06: 1, 'q07.0': 4, 'q07.1': 3 },
};

// ---- ETL ----
const CN = ['① 抽取', '② 转换', '③ 装载'], CE = ['Extraction', 'Transformation', 'Loading'];
const cols = on => ({ ...each('c', [0, 1, 2], i => box(SX[i], 34, 104, 214, CN[i], on == null ? '' : on === i ? 'l' : 'dim')), ...each('h', [0, 1, 2], i => text(SX[i] + 9, 64, CE[i], on == null ? '' : on === i ? 'l' : 'dim')), ...each('v', [0, 1], i => arrow(SX[i] + 105, 141, SX[i + 1] - 1, 141, 'dim')) });
const T = (i, y, t, tone, h = 30, more) => tile(SX[i] + 9, y, 86, h, t, tone, { cls: 'word', ...more });
const src = d => ({ i1: T(0, 86, '自己的系统\ninternal', d || 'a', 42), i2: T(0, 146, '供应商的系统\nexternal', d || 'b', 42) });

export const n14 = {
  cover: [5, '0 26 360 230'],
  frames: [
    { say: '数据进仓库，要走三步：抽取、转换、装载。', en: '**ETL**: extraction, transformation, loading', draw: cols() },
    { say: '① [l:抽取]：从源头拿。[a:自己公司]的，[b:供应商]的，都可以。', en: '[l:extraction]: **internal** or **external** sources', draw: { ...cols(0), ...src() } },
    { say: '② [l:转换]：按规则加工。比如求和、合并、拆分、编码。', en: '[l:transformation]: **rules or functions**', draw: { ...cols(1), ...src('dim'), a1: T(1, 86, '400', '', 26), a2: T(1, 118, '500', '', 26), p: label(180, 158, '求和 ↓', 'l'), a3: T(1, 174, '900', 'l', 28) } },
    { say: '**代理键**也在这一步造：给每一行发一个新编号。', en: '**surrogate keys** are created in [l:transformation]', draw: { ...cols(1), ...src('dim'), ...each('r', [0, 1, 2], i => tile(162, 92 + i * 38, 62, 28, ['Aina', 'Wei', 'Raj'][i], '', { cls: 'word' })), ...each('k', [0, 1, 2], i => tile(134, 92 + i * 38, 28, 28, `${i + 1}`, 'l', { cls: 'data', wait: 200 + i * 180 })), kt: label(180, 222, '新编号', 'l') } },
    { say: '③ [l:装载]：放进仓库，顺便**查约束**。必填的空着，就进不去。', en: '[l:loading]: **uniqueness**, **referential integrity**, **mandatory fields**', draw: { ...cols(2), ...src('dim'), ...each('r', [0, 1], i => tile(162, 92 + i * 38, 62, 28, ['Aina', 'Wei'][i], 'dim', { cls: 'word' })), ...each('k', [0, 1], i => tile(134, 92 + i * 38, 28, 28, `${i + 1}`, 'dim', { cls: 'data' })), l1: T(2, 92, '1  Aina  ✓', 'ok', 28), l2: T(2, 130, '2  Wei  ✓', 'ok', 28, { wait: 180 }), l3: T(2, 176, '3  （空）✕', 'bad', 28, { wait: 360 }) } },
    { say: '最容易放错的两样：**造代理键**在转换，**查约束**在装载。', en: 'surrogate keys → transformation; constraints → loading', draw: { ...cols(), x1: T(0, 96, '从源头拿', '', 34), x2: T(1, 96, '按规则改', '', 34), x3: T(1, 146, '造代理键', 'l', 34), x4: T(2, 96, '放进仓库', '', 34), x5: T(2, 146, '查约束', 'b', 34) } },
  ],
  after: 5, at: { 'q24.0': 3, 'q24.1': 4, q25: 1 },
};

// ---- 定义：4 个词 ----
const I4 = [['面向主题', 'subject-oriented'], ['集成的', 'integrated'], ['随时间变化的', 'time-variant'], ['非易失的', 'non-volatile']];
export const n02 = {
  cover: [6, '4 24 352 236'],
  frames: [
    { say: '**Inmon** 1993 年下的定义：数据仓库是一批**数据的集合**。', en: 'a **collection of data**', draw: { h: box(80, 50, 200, 190, '数据仓库 data warehouse', 'l'), ...each('d', seq(8), i => tile(96 + (i % 2) * 86, 84 + (i >> 1) * 36, 80, 28, '', 'l')) } },
    { say: '拿来做什么？帮[ok:管理层]做决策。', en: 'supports [ok:management] decisions', draw: { h: tile(14, 110, 120, 70, '数据仓库', 'l', W), g: arrow(142, 145, 200, 145, 'ok'), m: tile(210, 90, 136, 44, '管理层', 'ok', W), q: tile(210, 150, 136, 50, '“要不要开新店？”', 'ok', W) } },
    { say: '① **面向主题**：客户归客户，产品归产品，销售归销售。', en: '**subject-oriented**', draw: { ...each('u', seq(3), i => box(SX[i], 90, 104, 118, SUB[i], ST[i])), ...inSub(90), t: label(180, 60, '面向主题', 'l', BIG) } },
    { say: '② **集成**：三处写法不同，合进来就一个样。', en: '**integrated**', draw: { t: label(180, 40, '集成', 'l', BIG), ...each('w', seq(3), i => tile(20, 72 + i * 56, 100, 34, WAY[i], ['a', 'b', 'bad'][i], D)), ...each('g', seq(3), i => arrow(128, 89 + i * 56, 210, 125 + i * 20, 'ok')), k: tile(220, 122, 120, 46, 'Penang', 'ok', D) } },
    { say: '③ **随时间变化**：每份数据都带着时间。', en: '**time-variant**', draw: { t: label(180, 76, '随时间变化', 'l', BIG), ...snap([0, 1, 2, 3], () => 'a', 104, i => i * 160) } },
    { say: '④ **非易失**：新的加在后面，旧的不会被盖掉。', en: '**non-volatile**', draw: { t: label(180, 76, '非易失', 'l', BIG), ...snap([0, 1, 2], () => 'dim'), s3: box(QX(3), 104, 74, 86, 'Q4', 'ok'), t3: tile(QX(3) + 8, 136, 58, 34, '库存\n110', 'ok', { ...W, from: { x: 360, y: 136 } }), n: label(QX(1) + 37, 214, '旧的都还在') } },
    { say: '选项常把词换掉：换成**按应用分**、**会被盖掉**，都[bad:不对]。', en: '[bad:application-oriented] and [bad:volatile] are wrong', draw: { ...each('k', seq(4), i => tile(8, 34 + i * 58, 168, 46, `${I4[i][1]}\n${I4[i][0]}`, 'ok', W)), x0: tile(204, 34, 148, 46, 'application-oriented\n按应用分', 'bad', W), x3: tile(204, 208, 148, 46, 'volatile\n会被盖掉', 'bad', W), n0: label(190, 57, '≠', 'bad', BIG), n3: label(190, 231, '≠', 'bad', BIG) } },
  ],
  after: 6, at: { q03: 6 },
};

// ---- 3 个好处 ----
export const n05 = {
  cover: [1, '10 24 340 236'],
  frames: [
    { say: '建一个不便宜：要投**几万到几百万**美元。', en: 'the **cost** can run to millions of dollars', draw: { l: line(40, 232, 320, 232, 'dim'), a: tile(80, 200, 80, 32, '几万美元', 'bad', W), b: tile(200, 82, 80, 150, '几百万美元', 'bad', W), t: label(120, 254, '少的'), t2: label(240, 254, '多的') } },
    { say: '好处 1：**投资回报**高。IDC 研究，三年平均 [ok:401%]。', en: '**return on investment (ROI)**: 401% in **three years**', draw: { l: line(40, 232, 320, 232, 'dim'), a: tile(80, 182, 80, 50, '投 100', 'bad', W), t: label(120, 254, '花出去的'), b: tile(200, 32, 80, 200, '赚 401', 'ok', W), t2: label(240, 254, '赚回来的', 'ok') } },
    { say: '好处 2：**竞争优势**。以前看不到的，现在看得到。', en: '**competitive advantage**: **customers, trends and demands**', draw: { h1: label(84, 60, '以前'), h2: label(276, 60, '有了数据仓库', 'ok'), ...each('a', seq(3), i => tile(24, 80 + i * 50, 120, 38, '？', 'dim', W)), g: arrow(154, 149, 206, 149, 'ok'), ...each('b', seq(3), i => tile(216, 80 + i * 50, 120, 38, ['客户是谁', '趋势往哪走', '需要什么'][i], 'ok', W)) } },
    { say: '好处 3：**决策者**做事更有效率。', en: 'more **productive** **decision-makers**', draw: { h: tile(14, 120, 110, 60, '数据仓库', 'l', W), g: arrow(130, 150, 176, 150, 'ok'), m: box(186, 80, 160, 140, '经理 Siti', 'ok'), ...each('k', seq(3), i => tile(200, 110 + i * 34, 132, 28, ['定价 ✓', '进货 ✓', '开新店 ✓'][i], 'ok', W)) } },
    { say: '看清楚是谁变快：是**决策者**，[bad:不是]日常交易。', en: 'not the speed of [bad:daily transactions]', draw: { a: tile(20, 80, 150, 56, '决策者\ndecision-makers', 'ok', W), a2: text(190, 113, '效率更高 ✓', 'ok', BIG), b: tile(20, 170, 150, 56, '日常交易\ndaily transactions', 'bad', W), b2: text(190, 203, '没有变快 ✕', 'bad', BIG) } },
    { say: '3 个好处，看词认。', en: 'match the **keyword** to the benefit', draw: cue([['ROI, returns', '投资回报高', 'high returns on investment'], ['trends, demands', '竞争优势', 'competitive advantage'], ['productivity', '决策者效率高', 'more productive']], { w: 124 }) },
  ],
  after: 5, at: { q08: 4 },
};

// ---- OLTP 和数据仓库：左 a，右 b ----
const face = (draw, l, r, tl = 'a', tr = 'b') => ({ ...halves('OLTP', '数据仓库', tl, tr), ...draw, vl: label(91, 236, l, 'a', BIG), vr: label(269, 236, r, 'b', BIG) });
const bars = (p, x, y, hs, tone, w = 22, gap = 32) => each(p, seq(hs.length), i => tile(x + i * gap, y - hs[i], w, hs[i], '', tone));
const DATA = [['主要用途\nmain purpose', '日常业务处理\noperational', '分析处理\nanalytical'], ['数据新旧\ndata age', '当前的\ncurrent', '历史的\nhistoric'], ['数据延迟\ndata latency', '实时\nreal-time', '看多久补一次\ncycle'], ['数据粒度\ndata granularity', '详细的\ndetailed', '详细 + 汇总\n+ summarized']].map(r => [...r, 'a', 'b']);
export const n06 = {
  cover: [0, '4 12 352 248'],
  frames: [
    { say: '**用途**：[a:OLTP] 办每天的业务，[b:数据仓库]做分析。', en: '[a:operational processing] vs [b:analytical processing]', draw: face({ ...each('k', seq(3), i => tile(26, 50 + i * 50, 130, 38, ['Aina 买一个茶杯', 'Wei 退一把伞', 'Raj 改地址'][i], 'a', W)), ...bars('z', 210, 186, [50, 80, 64, 118], 'b'), zl: line(200, 187, 340, 187, 'dim') }, '日常业务', '分析') },
    { say: '**新旧**：[a:OLTP] 是**当前的**。[b:数据仓库]是**历史的**，也开始加当前的。', en: '[a:current] vs [b:historic]', draw: face({ n: tile(36, 92, 110, 60, '现在的库存\n110', 'a', W), ...each('q', seq(4), i => tile(204 + i * 12, 50 + i * 36, 88, 34, `Q${i + 1}：${QV[i]}`, i === 3 ? '' : 'b', W)) }, '当前的', '历史的') },
    { say: '**延迟**：[a:OLTP] **实时**。[b:数据仓库]要看**多久补一次**。', en: '[a:real-time] vs [b:depends on the cycle]', draw: face({ a1: tile(26, 56, 130, 36, '下单', 'a', W), a2: arrow(91, 96, 91, 116, 'a'), a3: tile(26, 122, 130, 36, '马上看得到', 'a', W), b1: tile(204, 46, 130, 32, '下单', 'b', W), b2: arrow(269, 82, 269, 100, 'dim'), b3: tile(204, 106, 130, 32, '等到今晚补数据', 'dim', W), b4: arrow(269, 142, 269, 160, 'dim'), b5: tile(204, 166, 130, 32, '才看得到', 'b', W) }, '实时', '看周期') },
    { say: '**粒度**：[a:OLTP] 是详细的。[b:数据仓库]详细的**和**汇总的都有。', en: '[a:detailed] vs [b:detailed + summarized]', draw: face({ ...each('k', seq(4), i => tile(26, 50 + i * 38, 130, 30, `第 ${i + 1} 笔：${[20, 35, 15, 30][i]}`, 'a', W)), ...each('m', seq(4), i => tile(196 + i * 37, 170, 33, 30, `${[20, 35, 15, 30][i]}`, 'b', W)), ...each('w', seq(2), i => tile(196 + i * 74, 122, 70, 30, `${[55, 45][i]}`, 'b', W)), s: tile(196, 74, 144, 30, '100', 'b', W), t1: label(268, 58, '越往上越汇总', 'dim') }, '详细', '详细 + 汇总') },
    { say: '别只记“汇总”。[b:数据仓库]里**也有详细数据**。', en: 'a warehouse **also** holds [ok:detailed data]', draw: { h: box(60, 24, 240, 230, '数据仓库', 'b'), ...each('k', seq(3), i => tile(80, 56 + i * 64, 200, 50, ['高度汇总\nhighly summarized', '轻度汇总\nlightly summarized', '详细数据 ✓\ndetailed data'][i], i === 2 ? 'ok' : 'b', W)) } },
    { say: '4 行合起来：[a:OLTP] 管**眼前**，[b:数据仓库]管**分析**。', en: 'current and detailed vs historic and summarized', draw: versus('OLTP', '数据仓库', DATA, { w: 116, h: 52, gap: 8 }) },
  ],
  after: 5, at: { q10: 4 },
};

const USE = [['处理\nprocessing', '有规律\npredictable', '不太有规律\nless predictable'], ['吞吐量\nthroughput', '高\nhigh', '中到低\nmedium to low'], ['报表\nreporting', '一维、固定\none-dimensional', '多维、动态\nmultidimensional'], ['用户\nusers', '很多业务人员\nmany', '较少管理人员\nfewer']].map(r => [...r, 'a', 'b']);
export const n06b = {
  cover: [2, '4 12 352 248'],
  frames: [
    { say: '**怎么用**：[a:OLTP] 有规律，天天那几样。[b:数据仓库]想到什么问什么。', en: '[a:predictable] vs [b:less predictable]', draw: face({ ...each('k', seq(6), i => tile(22 + (i % 2) * 72, 54 + (i >> 1) * 48, 64, 36, i % 2 ? '付款' : '下单', 'a', W)), ...each('m', seq(3), i => tile(200, 54 + i * 48, 138, 36, ['为什么三月跌了？', '哪个城市在涨？', '要是降价呢？'][i], 'b', W)) }, '有规律', '不太有规律') },
    { say: '**吞吐量**：[a:OLTP] **高**，一秒好多笔。[b:数据仓库]**中到低**。', en: '**throughput**: [a:high] vs [b:medium to low]', draw: face({ ...each('k', seq(30), i => tile(22 + (i % 6) * 24, 48 + (i / 6 | 0) * 32, 18, 24, '', 'a')), ...each('m', seq(3), i => tile(206 + i * 46, 92, 34, 60, '', 'b')) }, '高', '中到低') },
    { say: '**报表**：[a:OLTP] 一维、固定。[b:数据仓库]多维、动态。', en: '[a:one-dimensional, fixed] vs [b:multidimensional, dynamic]', draw: face({ ...each('k', seq(5), i => tile(40, 50 + i * 30, 102, 26, `${i + 1} 月　${QV[i % 4]}`, 'a', W)), ...cube('c', 212, 92, [3, 3, 3], 'b', { u: 30, e: 12 }) }, '一维、固定', '多维、动态') },
    { say: '**用户**：[a:OLTP] 是很多业务人员。[b:数据仓库]是较少的管理人员。', en: '[a:many operational users] vs [b:fewer managerial users]', draw: face({ ...each('k', seq(20), i => disc(36 + (i % 5) * 28, 64 + (i / 5 | 0) * 36, 10, '', 'a')), ...each('m', seq(3), i => disc(229 + i * 40, 118, 14, '', 'b')) }, '很多', '较少') },
    { say: '4 行合起来看。', en: 'OLTP: predictable, high, fixed, many', draw: versus('OLTP', '数据仓库', USE, { w: 102, h: 52, gap: 8 }) },
    { say: '最容易看反的两个：吞吐量**高**、用户**多**，都是 [a:OLTP]。', en: '**high** throughput and **many** users → [a:OLTP]', draw: cue([['high throughput', 'OLTP', '', 'a'], ['many users', 'OLTP', '', 'a'], ['predictable', 'OLTP', '', 'a'], ['multidimensional', '数据仓库', 'data warehouse', 'b'], ['fewer users', '数据仓库', 'data warehouse', 'b']], { w: 130 }) },
  ],
  after: 5, at: { 'q09.0': 1, 'q09.1': 4, 'q11.0': 2 },
};

// ---- 10 个问题 ----
export const n08 = {
  cover: [1, '10 40 340 220'],
  frames: [
    { say: '① **低估 ETL**：以为很快，其实占掉开发时间的**一大块**。', en: '**underestimation** of resources for ETL', draw: { t1: text(20, 82, '以为 ETL 要'), a: tile(20, 94, 60, 40, '', ''), al: box(20, 94, 320, 40, '', 'dim'), t2: text(20, 182, '其实 ETL 要', 'bad'), b: tile(20, 194, 210, 40, '一大块', 'bad', W), bl: box(20, 194, 320, 40, '', 'dim'), t3: text(20, 258, '一整条是全部开发时间', 'dim') } },
    { say: '② **源系统藏着问题**：这一栏能空着，大家就没填全。', en: '**hidden problems**: some fields **allow nulls**', draw: { h0: tile(60, 60, 90, 32, '房子', '', W), h1: tile(150, 60, 150, 32, '房间数', '', W), ...each('a', seq(4), i => tile(60, 92 + i * 34, 90, 34, `第 ${i + 1} 套`, '', W)), ...each('b', seq(4), i => tile(150, 92 + i * 34, 150, 34, ['3', '（空）', '2', '（空）'][i], i % 2 ? 'bad' : '', W)), t: label(180, 254, '在仓库里修，还是去源头修？', 'bad') } },
    { say: '③ **需要的没收**：想知道客户为什么走，没有系统记过。', en: '**required data not captured**', draw: { q: tile(90, 28, 180, 40, '客户为什么走？', 'l', W), ...each('g', seq(3), i => line(130 + i * 50, 72, 60 + i * 120, 100, 'dim')), ...each('s', seq(3), i => tile(14 + i * 118, 104, 96, 48, `系统 ${i + 1}\n没记过 ✕`, 'bad', W)), a: tile(24, 202, 146, 44, '改 OLTP 系统', 'ok', W), o: label(180, 224, '或', '', BIG), b: tile(190, 202, 146, 44, '另建一个来收', 'ok', W) } },
    { say: '④ **用户要求越来越多**。好工具、多培训，能缓解一部分。', en: 'increased **end-user demands**', draw: { ...each('b', seq(4), i => tile(30 + i * 78, 220 - (i + 1) * 40, 58, (i + 1) * 40, '', i === 3 ? 'bad' : '')), l: line(20, 222, 340, 222, 'dim'), ...each('t', seq(4), i => label(59 + i * 78, 242, `第 ${i + 1} 月`)), g: arrow(50, 160, 250, 48, 'bad'), h: text(20, 60, '要的报表') } },
    { say: '⑤ **同质化**：卖房和租房，只看见**一样**的，忘了**不一样**的。', en: '**data homogenization**: forgets the **differences**', draw: { ...halves('卖房', '租房', 'a', 'b', { y: 30, h: 210 }), ...each('a', seq(2), i => tile(24, 62 + i * 42, 134, 34, ['地址', '面积'][i], 'ok', W)), ...each('b', seq(2), i => tile(202, 62 + i * 42, 134, 34, ['地址', '面积'][i], 'ok', W)), a3: tile(24, 160, 134, 60, '售价', 'bad', W), b3: tile(202, 160, 134, 60, '月租、租期', 'bad', W), t: label(180, 266, '绿的一样，红的不一样') } },
    { say: '② 和 ③ 别混：一个是收了但**有毛病**，一个是**压根没收**。', en: '**hidden problems** ≠ **not captured**', draw: { a: tile(14, 74, 130, 50, 'hidden problems\n② 藏着问题', 'l', W), g1: arrow(150, 99, 182, 99, 'l'), a2: tile(190, 74, 156, 50, '收了，但有空的', 'l', W), b: tile(14, 168, 130, 50, 'not captured\n③ 没收集', 'bad', W), g2: arrow(150, 193, 182, 193, 'bad'), b2: tile(190, 168, 156, 50, '根本没有这一栏', 'bad', W) } },
    { say: '前 5 个，看词认。', en: 'match the **keyword** to the problem', draw: cue([['underestimate', '① 低估 ETL', 'resources for ETL'], ['allow nulls', '② 源系统藏着问题', 'hidden problems'], ['modify OLTP or\nbuild a new one', '③ 需要的没收', 'not captured'], ['tools, training', '④ 要求越来越多', 'end-user demands'], ['similarities', '⑤ 同质化', 'homogenization']], { w: 128 }) },
  ],
  after: 6, at: { 'q14.0': 1, 'q14.1': 2, q15: 4 },
};

export const n09 = {
  cover: [2, '4 20 352 230'],
  frames: [
    { say: '⑥ **很占资源**：要吃掉大量**磁盘空间**。', en: 'high demand for **resources**: **disk space**', draw: { t1: label(80, 60, '业务系统'), t2: label(250, 60, '数据仓库', 'bad'), a: tile(50, 200, 60, 30, '磁盘', '', W), ...each('b', seq(12), i => tile(168 + (i % 3) * 56, 200 - (i / 3 | 0) * 38, 50, 30, '磁盘', 'bad', W)) } },
    { say: '⑦ **数据归谁**：本来只有销售部能看，现在别的部门也看得到。', en: '**data ownership**: **sensitive data**', draw: { d: tile(110, 40, 140, 50, '销售数据（敏感）', 'l', W), ...each('p', seq(3), i => tile(14 + i * 118, 180, 96, 44, ['销售部', '财务部', '仓库'][i], i ? 'bad' : 'ok', W)), ...each('g', seq(3), i => arrow(140 + i * 40, 96, 62 + i * 118, 174, i ? 'bad' : 'ok')), t: label(240, 250, '以前看不到', 'bad') } },
    { say: '⑧ **维护量大**：公司一重组，仓库也得跟着改。', en: '**high maintenance**: when things are **reorganized**', draw: { ...halves('公司', '数据仓库', '', 'l', { y: 24, h: 220 }), a1: tile(26, 56, 130, 34, '槟城店', '', W), a2: tile(26, 98, 130, 34, '怡保店', '', W), a3: arrow(91, 136, 91, 160, 'bad'), a4: tile(26, 166, 130, 50, '合成“北区”', 'bad', W), b1: tile(204, 56, 130, 34, '槟城店', '', W), b2: tile(204, 98, 130, 34, '怡保店', '', W), b3: arrow(269, 136, 269, 160, 'l'), b4: tile(204, 166, 130, 50, '也要改成“北区”', 'l', W), g: arrow(160, 191, 200, 191, 'l') } },
    { say: '⑨ **工期长**，要好几年。有的公司改建小的：**数据集市**。', en: '**long-duration projects** → **data marts**', draw: { t1: text(14, 72, '数据仓库，管全公司', 'bad'), a: tile(14, 84, 330, 40, '1 年　→　2 年　→　3 年　→　…', 'bad', W), t2: text(14, 168, '数据集市，只管一个部门', 'ok'), b: tile(14, 180, 90, 40, '时间短得多', 'ok', W) } },
    { say: '⑩ **整合复杂**：几种仓库**工具**，能不能合在一起用？', en: '**complexity of integration**: the **tools**', draw: { ...each('k', seq(4), i => tile([20, 210, 20, 210][i], [50, 50, 180, 180][i], 130, 50, ['ETL 工具', '报表工具', 'OLAP 工具', '数据挖掘工具'][i], 'l', W)), q: label(180, 146, '合得起来吗？', 'bad', BIG), ...each('g', seq(4), i => line([120, 240, 120, 240][i], [102, 102, 178, 178][i], [148, 212, 148, 212][i], [128, 128, 158, 158][i], 'dim')) } },
    { say: '后 5 个，看词认。⑩ 说的是**工具**，不是数据。', en: 'match the **keyword** to the problem', draw: cue([['disk space', '⑥ 很占资源', 'resources'], ['sensitive,\nother departments', '⑦ 数据归谁', 'data ownership'], ['reorganized', '⑧ 维护量大', 'high maintenance'], ['years, data mart', '⑨ 工期长', 'long-duration projects'], ['tools', '⑩ 整合复杂', 'complexity of integration', 'bad']], { w: 128 }) },
  ],
  after: 5, at: { q16: 1, q17: 3, q18: 4 },
};

// ---- 数据延迟 ----
const axis = { ax: line(20, 170, 340, 170, 'dim') };
const two = (x2, t2, tone = 'l') => ({ a: tile(14, 90, 96, 44, '业务系统\n有了订单', 'a', W), ag: line(62, 138, 62, 170, 'a'), at: label(62, 190, '8:00', 'a', BIG), b: tile(x2 - 48, 90, 96, 44, '数据仓库\n也有了', tone, W), bg: line(x2, 138, x2, 170, tone), bt: label(x2, 190, t2, tone, BIG) });
export const n10 = {
  cover: [2, '6 80 348 160'],
  frames: [
    { say: '早上 8:00，一张订单录进了[a:业务系统]。', en: 'data is **created** in the operational system', draw: { ...axis, a: tile(14, 90, 96, 44, '业务系统\n有了订单', 'a', W), ag: line(62, 138, 62, 170, 'a'), at: label(62, 190, '8:00', 'a', BIG) } },
    { say: '晚上 20:00，它才进了数据仓库。', en: 'later it is **included** in the warehouse', draw: { ...axis, ...two(298, '20:00', 'b') } },
    { say: '从**产生**到**进仓库**，中间这 12 小时，叫[l:数据延迟]。', en: '[l:data latency]: from **creation** to the **warehouse**', draw: { ...axis, ...two(298, '20:00', 'b'), m: arrow(70, 222, 290, 222, 'l'), mt: label(180, 242, '数据延迟：12 小时', 'l', BIG) } },
    { say: '把它**压短**，两边的数据就更**同步**。', en: 'closer **synchronization**', draw: { ...axis, ...two(180, '8:05', 'ok'), m: arrow(70, 222, 172, 222, 'ok'), mt: label(121, 242, '只差 5 分钟', 'ok', BIG) } },
    { say: '这样的叫**实时**，或者**接近实时**的数据仓库。', en: '**real-time (RT)** / **near-real-time (NRT)**', draw: { a: tile(14, 110, 110, 60, '业务系统', 'a', W), ...each('g', seq(3), i => arrow(132, 122 + i * 18, 216, 122 + i * 18, 'ok', { wait: i * 150 })), b: tile(226, 110, 120, 60, '实时数据仓库', 'ok', W), t: label(180, 208, '一有新的，马上送过去', 'ok') } },
    { say: '数据延迟[bad:不是]网络慢，也[bad:不是]查询慢。', en: 'not a slow **network**, not a slow **query**', draw: { a: tile(14, 56, 190, 44, '产生 → 进仓库', 'ok', W), a2: text(220, 79, '数据延迟 ✓', 'ok', BIG), b: tile(14, 126, 190, 44, '网络慢', 'bad', W), b2: text(220, 149, '不是 ✕', 'bad', BIG), c: tile(14, 196, 190, 44, '查询要等很久', 'bad', W), c2: text(220, 219, '不是 ✕', 'bad', BIG) } },
  ],
  after: 2, at: { q19: 2 },
};

// ---- 典型架构：从左到右 5 段 ----
const FX = [4, 70, 128, 248, 306], FW = [54, 46, 108, 46, 50], FN = ['数据源', 'ETL\n管理器', '', '查询\n管理器', '用户\n工具'];
const IN = ['详细数据', '轻度汇总', '高度汇总', '元数据'];
const flow = (upTo, on = [upTo], more = {}) => ({
  ...each('f', seq(upTo + 1).filter(i => i !== 2), i => tile(FX[i], 60, FW[i], 150, FN[i], on.includes(i) ? 'l' : '', W)),
  ...(upTo >= 2 ? { f2: box(FX[2], 34, FW[2], 202, '仓库', on.includes(2) ? 'l' : ''), ...each('i', seq(4), i => tile(FX[2] + 10, 64 + i * 42, 88, 34, IN[i], on.includes(2) ? 'l' : '', W)) } : {}),
  ...each('g', seq(upTo), i => arrow(FX[i] + FW[i] + 1, 135, FX[i + 1] - 1, 135, 'dim')), ...more,
});
export const n12 = {
  cover: [6, '0 28 360 266'],
  frames: [
    { say: '数据从左走到右。最左边是**数据源**：业务系统、ODS。', en: '**operational data sources**, ODS', draw: flow(0, [0], { t: text(74, 108, '业务系统 1'), t2: text(74, 138, '业务系统 2'), t3: text(74, 168, 'ODS') }) },
    { say: '**ETL 管理器**：抽取、转换、装载，把数据送进去。', en: '**ETL Manager**', draw: flow(1, [1], { t: text(134, 108, '抽取 extraction', 'l'), t2: text(134, 138, '转换 transformation', 'l'), t3: text(134, 168, '装载 loading', 'l') }) },
    { say: '中间是**仓库**，由**仓库管理器**管。里面放四种东西。', en: '**Warehouse Manager**', draw: flow(2, [2], { t: label(182, 256, '仓库管理器管这里', 'l') }) },
    { say: '汇总越往后越**粗**：一笔一笔 → 每季 → 全年。', en: '**detailed → lightly summarized → highly summarized**', draw: { t1: text(12, 58, '详细 detailed'), ...each('a', seq(12), i => tile(12 + i * 28, 70, 24, 30, '', '')), t2: text(12, 138, '轻度汇总 lightly summarized', 'a'), ...each('b', seq(4), i => tile(12 + i * 84, 150, 80, 30, `第 ${i + 1} 季`, 'a', W)), t3: text(12, 218, '高度汇总 highly summarized', 'l'), c: tile(12, 230, 332, 30, '全年', 'l', W) } },
    { say: '**归档**和**备份**的数据，放在仓库**外面**。', en: '**archive / backup data**', draw: flow(2, [], { b: tile(FX[2], 256, FW[2], 34, '归档、备份', 'l', { ...W, from: { x: FX[2], y: 200 } }), bt: text(246, 273, '在框外面', 'l') }) },
    { say: '[l:查询管理器]站在**仓库**和**用户工具**的中间。', en: '[l:Query Manager]: between the warehouse and the tools', draw: flow(4, [3]) },
    { say: '用户工具有报表、OLAP、数据挖掘。五段连起来走一遍。', en: 'sources → ETL → warehouse → query → **end-user tools**', draw: flow(4, [0, 1, 2, 3, 4], { b: tile(FX[2], 256, FW[2], 34, '归档、备份', '', W) }) },
  ],
  after: 6, at: { q21: 5 },
};

// ---- 两个 ODS ----
const ods = (a, b) => ({ s: box(8, 40, 150, 210, '数据源 sources', a), t: box(202, 40, 150, 210, '数据存储 store', b) });
export const n13 = {
  cover: [2, '4 30 352 226'],
  frames: [
    { say: '课件里两样东西都叫 **ODS**。看**最后一个词**。', en: 'operational data [a:sources] / operational data [b:store]', draw: { o: label(180, 50, 'ODS', '', BIG), g1: arrow(160, 62, 100, 100, 'a'), g2: arrow(200, 62, 260, 100, 'b'), a: tile(14, 106, 156, 60, 'operational data\nsources', 'a', W), b: tile(190, 106, 156, 60, 'operational data\nstore', 'b', W), a2: label(92, 196, '业务数据源', 'a', BIG), b2: label(268, 196, '操作数据存储', 'b', BIG) } },
    { say: '[a:sources] 是数据**从哪来**。主要是 **OLTP 数据库**。', en: '[a:sources]: mainly **OLTP databases**', draw: { m: tile(20, 40, 180, 56, 'OLTP 数据库（主要）', 'a', W), ...each('k', seq(4), i => tile(20, 110 + i * 40, 180, 32, ['个人数据库', '电子表格', 'ERP 文件', '网站使用日志'][i], '', W)), g: arrow(210, 150, 252, 150, 'a'), w: tile(260, 110, 88, 80, '数据仓库', 'dim', W) } },
    { say: '[b:store] 是**放数据的地方**：当前的、集成好的业务数据。', en: '[b:store]: **current and integrated** operational data', draw: { ...ods('', 'b'), ...each('k', seq(3), i => tile(22, 74 + i * 56, 122, 40, `业务系统 ${i + 1}`, '', W)), ...each('g', seq(3), i => arrow(148, 94 + i * 56, 210, 130 + i * 18, 'b')), d: tile(218, 100, 118, 100, '当前的\n集成好的', 'b', W) } },
    { say: '[b:store] 也能当**暂存区**：进仓库前，先在这里停一下。', en: 'a **staging area** before the warehouse', draw: { a: tile(8, 110, 90, 60, '数据源', 'a', W), g1: arrow(102, 140, 128, 140), b: tile(134, 100, 96, 80, '操作数据存储\n暂存', 'b', W), g2: arrow(234, 140, 260, 140, 'b'), c: tile(266, 110, 88, 60, '数据仓库', '', W) } },
    { say: '什么时候建？**旧的业务系统**给不出要的报表的时候。', en: '**legacy systems** cannot meet **reporting needs**', draw: { u: tile(20, 50, 130, 44, '我要这张报表', '', W), g: arrow(85, 98, 85, 130, 'dim'), o: tile(20, 136, 130, 60, '旧系统：做不出 ✕', 'bad', W), g2: arrow(156, 166, 200, 166, 'b'), n: tile(208, 136, 140, 60, '建一个\n操作数据存储', 'b', W) } },
    { say: '再分一次：[b:store] 里是**当前**的，仓库里主要是**历史**的。', en: '[b:store]: **current**; warehouse: mainly **historic**', draw: { ...halves('操作数据存储', '数据仓库', 'b', 'l', { y: 40, h: 180 }), n: tile(36, 100, 110, 60, '现在的库存\n110', 'b', W), ...each('q', seq(4), i => tile(206 + i * 12, 70 + i * 30, 88, 40, `Q${i + 1}：${QV[i]}`, 'l', W)) } },
    { say: '看词认是哪一个。', en: '**sources** or **store**?', draw: cue([['OLTP databases', '业务数据源', 'data sources', 'a'], ['staging area', '操作数据存储', 'data store', 'b'], ['current, integrated', '操作数据存储', 'data store', 'b'], ['legacy systems', '操作数据存储', 'data store', 'b']], { w: 134 }) },
  ],
  after: 6, at: { 'q22.0': 3, 'q22.1': 1, q23: 4 },
};

// ---- 仓库管理器 ----
const JOBS = [['查数据一不一致', 'consistent'], ['转换、合并', 'transform and merge'], ['建索引和视图', 'indexes and views'], ['反规范化、汇总', 'denormalize, aggregate'], ['备份、归档', 'back up, archive']];
const grid = (p, x, y, cols, rows, tone = '', w = 30, h = 26) => Object.assign({}, ...seq(rows).map(r => each(`${p}${r}`, seq(cols), c => tile(x + c * w, y + r * h, w, h, '', typeof tone === 'function' ? tone(r, c) : tone))));
export const n15 = {
  cover: [1, '4 40 352 200'],
  frames: [
    { say: '① 查数据，保证**一致**。', en: 'checks that data is **consistent**', draw: { h: box(40, 40, 280, 190, '仓库'), ...each('a', seq(3), i => tile(60, 74 + i * 46, 110, 36, ['Aina', 'Wei', 'Raj'][i], '', W)), ...each('b', seq(3), i => tile(176, 74 + i * 46, 124, 36, ['Penang ✓', 'PEN ✕', 'Penang ✓'][i], i === 1 ? 'bad' : 'ok', W)) } },
    { say: '② 把**临时存放**的数据转换、合并，放进仓库的表。', en: '**transforms and merges** data in **temporary storage**', draw: { a: box(8, 50, 130, 180, '临时存储', 'dim'), ...each('k', seq(3), i => tile(24, 84 + i * 46, 98, 36, `来源 ${i + 1}`, ['a', 'b', ''][i], W)), ...each('g', seq(3), i => arrow(144, 102 + i * 46, 206, 130 + i * 18, 'l')), b: box(214, 50, 138, 180, '仓库的表', 'l'), ...grid('t', 228, 90, 4, 4, 'l', 28, 28) } },
    { say: '③ 在**基本表**上建[l:索引]和[ok:视图]。', en: '[l:indexes] and [ok:views] on **base tables**', draw: { t: label(180, 52, '基本表', '', BIG), ...grid('t', 105, 64, 5, 3), g1: line(130, 146, 90, 178, 'l'), g2: line(230, 146, 270, 178, 'ok'), a: tile(24, 184, 130, 50, '索引\nindex', 'l', W), b: tile(206, 184, 130, 50, '视图\nview', 'ok', W) } },
    { say: '④ 需要时做**反规范化**和**汇总**。', en: '**denormalizations** and **aggregations**', draw: { h1: label(92, 48, '反规范化'), h2: label(268, 48, '汇总'), ...grid('a', 14, 64, 2, 3, 'a', 28, 24), ...grid('b', 100, 64, 2, 3, 'b', 28, 24), g1: arrow(90, 144, 90, 172, 'l'), ...grid('c', 34, 180, 4, 3, (r, c) => (c < 2 ? 'a' : 'b'), 28, 24), ...each('n', seq(4), i => tile(196 + i * 36, 88, 32, 30, `${[20, 35, 15, 30][i]}`, '', W)), g2: arrow(268, 126, 268, 172, 'l'), s: tile(218, 190, 100, 40, '100', 'l', D) } },
    { say: '⑤ 把数据**备份、归档**。', en: '**backs up** and **archives** data', draw: { h: tile(30, 100, 120, 80, '仓库', '', W), g1: arrow(158, 122, 206, 92, 'l'), g2: arrow(158, 158, 206, 188, 'l'), a: tile(214, 66, 120, 50, '备份 backup', 'l', W), b: tile(214, 164, 120, 50, '归档 archive', 'l', W) } },
    { say: '5 件事都是管**数据**的。管**查询**的，是查询管理器。', en: 'manages the **data**, not the queries', draw: { ...each('k', seq(5), i => tile(14, 24 + i * 42, 150, 34, `${'①②③④⑤'[i]} ${JOBS[i][0]}`, 'l', W)), ...each('e', seq(5), i => text(178, 41 + i * 42, JOBS[i][1], 'l')), x: tile(14, 246, 150, 34, '管用户的查询', 'dim', W), xe: text(178, 263, '查询管理器的活', 'dim') } },
  ],
  after: 5, at: { q26: 2 },
};

// ---- 查询管理器、查询概况 ----
export const n16 = {
  cover: [0, '4 40 352 200'],
  frames: [
    { say: '用户发来查询，[l:查询管理器]把它**指到合适的表**。', en: '[l:query manager]: sends it to the **right tables**', draw: { u: tile(8, 114, 84, 50, '“全年\n卖了多少？”', '', W), g: arrow(96, 139, 116, 139), m: tile(122, 104, 88, 70, '查询管理器', 'l', W), ...each('t', seq(3), i => tile(258, 50 + i * 66, 94, 50, ['详细表', '每月汇总', '每年汇总'][i], i === 2 ? 'ok' : 'dim', W)), g2: arrow(214, 150, 252, 200, 'ok') } },
    { say: '还要**排时间**：哪个先跑，哪个晚点跑。', en: '**schedules** when each query runs', draw: { m: tile(110, 24, 140, 40, '查询管理器', 'l', W), ...each('h', seq(4), i => label(56 + i * 83, 100, `${9 + i}:00`)), ...each('v', seq(4), i => line(56 + i * 83, 110, 56 + i * 83, 240, 'dim')), a: tile(56, 122, 83, 30, '查询 1', 'a', W), b: tile(139, 160, 83, 30, '查询 2', 'b', W), c: tile(222, 198, 83, 30, '查询 3', '', W) } },
    { say: '查询有什么特点，记成 [l:query profile]：多频繁、哪张表、结果多大。', en: '[l:query profile]: **frequency**, **target tables**, **result size**', draw: { ...each('h', seq(3), i => tile(14 + i * 112, 60, 108, 44, ['多频繁\nfrequency', '目标表\ntarget tables', '结果多大\nresult size'][i], 'l', W)), ...each('a', seq(3), i => tile(14 + i * 112, 112, 108, 34, ['每天 50 次', '每月汇总', '12 行'][i], '', W)), ...each('b', seq(3), i => tile(14 + i * 112, 154, 108, 34, ['每年 1 次', '详细表', '几万行'][i], '', W)) } },
    { say: '可以按**一个人**、**一组人**，或者**整个仓库**来记。', en: 'one **user**, a **group**, or the whole **warehouse**', draw: { a: disc(50, 140, 16, '', 'a'), al: label(50, 200, '一个人', 'a', BIG), ...each('b', seq(4), i => disc(130 + (i % 2) * 40, 120 + (i >> 1) * 40, 14, '', 'b')), bl: label(150, 200, '一组人', 'b', BIG), ...each('c', seq(12), i => disc(236 + (i % 4) * 32, 108 + (i / 4 | 0) * 32, 12, '', 'l')), cl: label(284, 200, '整个仓库', 'l', BIG) } },
    { say: '看了就知道：老被查的，该建哪些**索引**、做哪些**汇总**。', en: 'which **indexes and aggregations** are suitable', draw: { p: tile(14, 100, 130, 80, '每月汇总\n每天查 50 次', 'l', W), g1: arrow(150, 124, 200, 94, 'ok'), g2: arrow(150, 156, 200, 186, 'ok'), a: tile(208, 66, 138, 50, '给它建索引', 'ok', W), b: tile(208, 164, 138, 50, '先汇总好', 'ok', W) } },
    { say: '[l:query profile] 两个管理器都能生成。拿它定索引的，是**仓库管理器**。', en: 'the **warehouse manager** uses it', draw: { a: tile(14, 50, 140, 44, '查询管理器', '', W), b: tile(206, 50, 140, 44, '仓库管理器', 'ok', W), g1: arrow(84, 98, 140, 130), g2: arrow(276, 98, 220, 130), p: tile(110, 136, 140, 40, 'query profile', 'l', W), g3: arrow(180, 180, 180, 210, 'ok'), c: tile(80, 216, 200, 44, '仓库管理器决定：\n建哪些索引、做哪些汇总', 'ok', W) } },
  ],
  after: 4, at: { q27: 4 },
};

// ---- 元数据 ----
export const n17 = {
  cover: [1, '4 40 352 200'],
  frames: [
    { say: '仓库里有个数 900。它是什么？说明它的，就是**元数据**。', en: '**metadata** = **data about data**', draw: { d: tile(130, 110, 100, 60, '900', '', D), ...each('k', seq(4), i => tile([8, 246, 8, 246][i], [50, 50, 196, 196][i], 106, 44, ['是余额', '单位是马币', '来自业务系统 2', '昨晚装进来的'][i], 'l', W)), ...each('g', seq(4), i => line([100, 260, 100, 260][i], [96, 96, 194, 194][i], [130, 230, 130, 230][i], [112, 112, 168, 168][i], 'l')) } },
    { say: '用途 1：各个来源叫法不同，都**对应**到一个**共同视图**。', en: '**maps** data sources to a **common view**', draw: { ...each('k', seq(3), i => tile(14, 66 + i * 60, 120, 40, ['cust_nm', 'client', 'full_name'][i], ['a', 'b', ''][i], D)), ...each('g', seq(3), i => arrow(140, 86 + i * 60, 212, 130 + i * 16, 'l')), v: tile(220, 116, 126, 60, '客户名\n共同视图', 'l', W) } },
    { say: '用途 2：让**汇总表**可以**自动**生成。', en: '**summary tables** are produced **automatically**', draw: { m: tile(110, 30, 140, 40, '元数据：怎么算', 'l', W), g0: arrow(180, 74, 180, 112, 'l'), ...each('n', seq(4), i => tile(10 + i * 32, 124, 28, 34, `${[20, 35, 15, 30][i]}`, '', W)), g: arrow(146, 141, 214, 141, 'ok'), s: tile(222, 116, 124, 50, '汇总表：100', 'ok', W), t: label(180, 200, '不用人一张一张做', 'ok') } },
    { say: '用途 3：把查询**指到**最合适的数据源。', en: '**directs** a query to the **best data source**', draw: { q: tile(8, 110, 90, 50, '查询', '', W), g: arrow(102, 135, 126, 135), m: tile(132, 104, 84, 62, '元数据', 'l', W), ...each('t', seq(3), i => tile(262, 48 + i * 66, 90, 50, ['来源 1', '来源 2', '来源 3'][i], i === 0 ? 'ok' : 'dim', W)), g2: arrow(220, 122, 256, 80, 'ok') } },
    { say: '数字看着怪？去查**元数据**：它是什么、从哪来、怎么装进来的。', en: 'look it up in the **metadata repository**', draw: { m: tile(14, 100, 110, 60, '经理：\n怎么是 900？', '', W), g: arrow(130, 130, 176, 130, 'l'), r: box(184, 50, 164, 170, '元数据库', 'l'), ...each('k', seq(3), i => tile(198, 82 + i * 44, 136, 36, ['从哪来：业务系统 2', '转换：两笔求和', '装载：昨晚'][i], 'l', W)) } },
    { say: '它[bad:不是]业务数据，也[bad:不是]汇总数据，只是说明它们。', en: 'not business data, not summarized data', draw: { a: tile(14, 56, 190, 44, '说明数据是什么、从哪来', 'l', W), a2: text(220, 79, '元数据 ✓', 'l', BIG), b: tile(14, 126, 190, 44, 'Aina 的余额 900', 'bad', W), b2: text(220, 149, '业务数据 ✕', 'bad', BIG), c: tile(14, 196, 190, 44, '全年一共 100 万', 'bad', W), c2: text(220, 219, '汇总数据 ✕', 'bad', BIG) } },
  ],
  after: 0, at: { 'q28.0': 3, 'q28.1': 4 },
};

// ---- 对 DBMS 的要求（一） ----
const STEPS = ['转换', '过滤', '改格式', '完整性检查', '存储', '建索引', '更新元数据'];
export const n19 = {
  cover: [1, '4 40 352 200'],
  frames: [
    { say: '**装载性能**，问多快：每小时**几亿行**，不该有上限卡着。', en: '**load performance**: rows **per hour**, no **maximum limit**', draw: { ...each('r', seq(5), i => tile(10, 66 + i * 34, 90, 26, '几千万行', 'l', { ...W, wait: i * 100 })), ...each('g', seq(5), i => arrow(106, 79 + i * 34, 196, 79 + i * 34, 'l', { wait: i * 100 })), h: tile(204, 66, 146, 162, '数据仓库', '', W), t: label(151, 256, '1 小时', 'l', BIG) } },
    { say: '**装载处理**，问做哪些步骤：装的时候，这几步都要做。', en: '**load processing**: **conversion, filtering, reformatting, integrity checks** …', draw: { ...each('k', seq(7), i => tile(i < 4 ? 8 + i * 88 : 228 - (i - 4) * 88, i < 4 ? 80 : 160, 76, 44, STEPS[i], 'a', { ...W, wait: i * 120 })), ...each('g', [0, 1, 2], i => arrow(84 + i * 88, 102, 96 + i * 88, 102, 'dim')), ...each('h', [4, 5], i => arrow(228 - (i - 4) * 88, 182, 216 - (i - 4) * 88, 182, 'dim')), d: arrow(310, 126, 280, 158, 'dim') } },
    { say: '两个词长得像：**performance** 问[l:多快]，**processing** 问[a:做什么]。', en: 'load [l:performance] ≠ load [a:processing]', draw: { a: tile(14, 74, 160, 50, 'load performance\n装载性能', 'l', W), g1: arrow(180, 99, 210, 99, 'l'), a2: tile(218, 74, 128, 50, '多快？\n每小时几行', 'l', W), b: tile(14, 168, 160, 50, 'load processing\n装载处理', 'a', W), g2: arrow(180, 193, 210, 193, 'a'), b2: tile(218, 168, 128, 50, '做哪些步骤？', 'a', W) } },
    { say: '**数据质量管理**：源头再“脏”，进了仓库也要**一致**。', en: '**data quality management**: even with **“dirty” sources**', draw: { ...each('k', seq(3), i => tile(14, 66 + i * 56, 100, 40, ['PEN', '（空）', 'P. Pinang'][i], 'bad', D)), ...each('g', seq(3), i => arrow(120, 86 + i * 56, 176, 86 + i * 56, 'ok')), h: box(184, 44, 164, 190, '数据仓库', 'ok'), ...each('m', seq(3), i => tile(198, 76 + i * 50, 136, 38, ['局部一致 local', '全局一致 global', '参照完整'][i], 'ok', W)) } },
    { say: '**查询性能**：又大又复杂的查询，也要在**合理时间**里做完。', en: '**query performance**: **reasonable time**; **ad hoc** analysis', draw: { q: tile(14, 104, 130, 70, '又大又复杂的\n即席分析', 'b', W), g: arrow(152, 139, 200, 139, 'ok'), r: tile(208, 104, 138, 70, '合理时间内\n有答案 ✓', 'ok', W), n: label(180, 216, '不能被拖慢') } },
    { say: '4 条要求，看词认。', en: 'match the **keyword** to the requirement', draw: cue([['rows per hour', '装载性能', 'load performance'], ['filtering,\nindexing', '装载处理', 'load processing', 'a'], ['dirty sources', '数据质量管理', 'data quality management', 'ok'], ['reasonable time', '查询性能', 'query performance', 'b']], { w: 124 }) },
  ],
  after: 5, at: { q30: 0, q31: 1 },
};
