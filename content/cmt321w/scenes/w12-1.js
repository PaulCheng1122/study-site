// 第 12 周 ①：数据仓库的 4 个特点、ETL
import { box, tile, text, label, code, arrow, line, each } from '../../../assets/draw.js';
import { SX } from './parts.js';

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
