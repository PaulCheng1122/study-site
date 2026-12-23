// 第 12 周 ②：数据集市、两大方法、维度建模
import { box, tile, text, label, code, arrow, line, disc, each, tableOf } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, versus } from './parts.js';

const D = { cls: 'data' };

// ---- 数据集市 ----
const DEP = ['销售', '采购', '人事', '库存'];
const store = (tone = () => '', d) => ({ dw: box(20, 26, 320, 92, '数据仓库：整个公司', d), ...each('d', [0, 1, 2, 3], i => tile(34 + i * 74, 56, 66, 40, `${DEP[i]}数据`, tone(i), { cls: 'word' })) });

export const n01 = {
  cover: [2, '10 16 340 232'],
  frames: [
    { say: '数据仓库装着**整个公司**的数据。', en: 'the warehouse holds **corporate data**', draw: store() },
    { say: '可是[l:销售部门]只想分析销售，用不着全部。', en: 'the needs of one **business unit**', draw: { ...store(i => (i === 0 ? 'l' : 'dim')), u: tile(130, 200, 100, 38, '销售部门', 'l', { cls: 'word' }), g: arrow(150, 194, 78, 102, 'l') } },
    { say: '那就拿**一部分**出来，单独建个小的。这叫[l:数据集市]。', en: '[l:data mart]: a **subset** of corporate data', draw: { ...store(() => 'dim', 'dim'), g: arrow(67, 122, 67, 156, 'l'), m: box(20, 160, 130, 80, '数据集市', 'l'), md: tile(34, 190, 102, 36, '销售数据', 'l', { cls: 'word', from: { x: 34, y: 56 } }), u: tile(230, 182, 100, 38, '销售部门', '', { cls: 'word' }), h: arrow(224, 201, 156, 201, '') } },
    { say: '也能按**业务流程**建：三个部门都分析卖房，就共用一个。', en: 'users who study the same **business process**', draw: { m: box(110, 34, 140, 84, '数据集市', 'l'), md: tile(126, 64, 108, 38, '卖房的数据', 'l', { cls: 'word' }), ...each('u', [0, 1, 2], i => tile(14 + i * 118, 190, 96, 38, `部门 ${i + 1}`, '', { cls: 'word' })), ...each('h', [0, 1, 2], i => arrow(62 + i * 118, 184, 148 + i * 32, 124, '', { wait: i * 120 })) } },
    { say: '两个都是拿来**分析**的。差别在范围：整个公司，还是一小群人。', en: 'both are for **analysis**; the **scope** differs', draw: { dw: box(16, 60, 200, 150, '数据仓库'), ...each('d', [0, 1, 2, 3], i => tile(30 + (i % 2) * 88, 94 + (i >> 1) * 52, 80, 42, `${DEP[i]}数据`, i ? 'dim' : 'l', { cls: 'word' })), m: box(240, 94, 104, 80, '数据集市', 'l'), md: tile(252, 124, 80, 36, '销售数据', 'l', { cls: 'word' }), a: label(116, 232, '整个公司'), b: label(292, 232, '一个部门或流程', 'l') } },
  ],
  after: 4, at: { 'q01.0': 2, 'q01.1': 3 },
};

// ---- Inmon 先大，Kimball 先小 ----
const PT = ['a', 'b', 'l'], PN = ['销售', '采购', '库存'];
const big = (tone = '', x = 60, w = 240, y = 90, h = 110, t = '全公司的仓库') => ({ bg: box(x, y, w, h, t, tone) });
const three = (x, y, w, gap, tone = i => PT[i], late = 0) => each('p', [0, 1, 2], i => tile(x + i * (w + gap), y, w, 44, PN[i], tone(i), { cls: 'word', wait: i * late }));
const good = (y, t) => text(60, y, `✓ ${t}`, 'ok'), poor = (y, t) => text(60, y, `✕ ${t}`, 'bad');

export const n06 = {
  cover: [3, '20 30 320 214'],
  frames: [
    { say: '要给公司建数据仓库，先从哪里动手？两位专家，两条路。', en: 'two **methodologies**: **Inmon** and **Kimball**', draw: { a: tile(40, 108, 120, 64, 'Inmon', 'a', { cls: 'word' }), b: tile(200, 108, 120, 64, 'Kimball', 'b', { cls: 'word' }) } },
    { say: '[a:Inmon]：先建**大的**，把全公司的数据统一好。', en: "[a:Inmon]: **Corporate Information Factory (CIF)**", draw: { ...big('a'), ...three(76, 126, 64, 8, () => 'a') } },
    { say: '好处：全公司看到的[ok:一致又全面]。坏处：[bad:项目太大]。', en: '[ok:consistent, comprehensive view]; [bad:large, complex project]', draw: { ...big('a', 60, 240, 40), ...three(76, 76, 64, 8, () => 'a'), g: good(182, '全公司一致、全面'), b1: poor(210, '可能超时、超预算，做不出成果') } },
    { say: '[b:Kimball]：先给一个部门建**小的**，再一个一个合起来。', en: "[b:Kimball]: **Business Dimensional Lifecycle**", draw: { ...three(30, 190, 88, 18, () => 'b', 350), ...big('dim', 60, 240, 40, 76, '以后再合起来'), ...each('g', [0, 1, 2], i => arrow(74 + i * 106, 184, 110 + i * 70, 122, 'b', { wait: 200 + i * 350 })) } },
    { say: '好处：[ok:项目小]，早点看到价值。坏处：各做各的，[bad:难统一]。', en: '[ok:scaled-down project]; [bad:a consistent view may be hard to reach]', draw: { ...three(30, 80, 88, 18, () => 'b'), n1: label(127, 102, '≠', 'bad', { cls: 'big' }), n2: label(233, 102, '≠', 'bad', { cls: 'big' }), g: good(172, '更容易按时、按预算看到价值'), b1: poor(200, '用的系统不同，最后难统一') } },
    { say: '两家的好坏正好**对调**。', en: 'Inmon: big and consistent; Kimball: small and quick',
      draw: { t1: label(92, 60, 'Inmon', 'a', { cls: 'big' }), a: tile(20, 80, 144, 38, '先建大的', 'a', { cls: 'word' }), a1: text(30, 146, '✓ 一致、全面', 'ok'), a2: text(30, 174, '✕ 项目太大', 'bad'), mid: line(180, 48, 180, 196, 'dim'), t2: label(268, 60, 'Kimball', 'b', { cls: 'big' }), b: tile(196, 80, 144, 38, '先建小的', 'b', { cls: 'word' }), b1: text(206, 146, '✓ 项目小，见效快', 'ok'), b2: text(206, 174, '✕ 最后难统一', 'bad') } },
  ],
  after: 5, at: { 'q07.0': 2, 'q07.1': 4, q08: 4 },
};

// ---- 事实表和维度表 ----
const fact = tableOf([['时间', 40], ['店', 34], ['货', 34], ['金额', 48]], [['T1', 'S1', 'P1', '9'], ['T1', 'S2', 'P3', '4'], ['T2', 'S1', 'P2', '7']], 22);
const FX = 102, FY = 104, ft = (r, c) => (r < 0 ? '' : c === 3 ? 'a' : 'l');
const DIM = [['时间', '哪天、哪月、哪年', 12, 14], ['门店', '叫什么、在哪个城市', 212, 14], ['商品', '叫什么、是哪一类', 112, 232]];
const dims = (tone = () => 'b', more = true) => Object.assign({}, ...DIM.map(([n, t, x, y], i) => ({ [`m${i}`]: tile(x, y, 136, 48, more ? `${n}\n${t}` : n, tone(i), { cls: 'word' }) })));
const links = (tone = 'dim') => ({ k0: line(80, 62, 122, 104, tone), k1: line(280, 62, 236, 104, tone), k2: line(180, 192, 180, 232, tone) });
const rows = n => each('w', Array.from({ length: n }, (_, i) => i), i => tile(40, 84 + i * 13, 120, 10, '', 'a', { wait: i * 60 }));

export const n14 = {
  cover: [2, '6 8 348 278'],
  frames: [
    { say: '卖一次货，记一行：哪天、哪家店、哪样货、多少钱。', en: 'one **fact** = one thing that happened', draw: { ...fact(FX, 92, { rows: [0] }) } },
    { say: '中间这张是[a:事实表]，放**数字**。金额可以加起来。', en: '[a:fact table]: **numeric, additive facts**', draw: { ...fact(FX, FY, { tone: ft }), s: label(236, 212, '9 + 4 + 7 = 20', 'a') } },
    { say: '四周是[b:维度表]，放**描述文字**：店叫什么、在哪个城市。', en: '[b:dimension tables]: **descriptive text**', draw: { ...fact(FX, FY, { tone: ft }), ...dims(), ...links() } },
    { say: '每卖一次就多一行，所以[a:事实表]**非常大**。[b:维度表]小得多。', en: '[a:fact table]: **extremely large**; [b:dimension]: smaller', draw: { t1: text(40, 66, '事实表', 'a', { cls: 'big' }), ...rows(14), t2: text(220, 66, '维度表', 'b', { cls: 'big' }), ...each('z', [0, 1, 2], i => tile(220, 84 + i * 13, 96, 10, '', 'b')) } },
    { say: '卖了就是卖了，过去的事不会变。所以事实表当**只读**。', en: '**read-only**: facts record **past events**', draw: { ...fact(FX, FY, { tone: ft }), ro: label(180, 216, '只读，不改', 'ok', { cls: 'big' }) } },
    { say: '查的时候拿[b:维度]来筛：只看槟城的店，把金额加起来。', en: 'dimension attributes are used as **constraints**', draw: { q1: code(60, 40, 'SELECT SUM(amount) ...', ''), q2: code(60, 64, "WHERE city = 'Penang'", 'b'), ...fact(FX, 124, { tone: (r, c) => (r < 0 ? '' : r === 1 ? 'dim' : c === 3 ? 'a' : 'l') }), s: label(180, 238, 'S1 在槟城：9 + 7 = 16', 'a') } },
    { say: '一个维度只放**一张**表，不拆开。少连几张，查得[ok:更快]。', en: '**star schema**: **denormalized** dimensions, faster', draw: { ...fact(FX, FY, { tone: () => 'dim' }), ...dims(() => 'b', false), ...links('ok') } },
  ],
  after: 5, at: { q14: 3, q18: 4, q19: 5, q22: 6 },
};

// ---- 星型、雪花、星雪 ----
// 三个维度各能往外拆几层：门店往上，时间往上，商品往右
const CH = { s: [['门店', 8, 124], ['城市', 8, 66], ['地区', 8, 8]], t: [['时间', 268, 124], ['月', 268, 66], ['年', 268, 8]], p: [['商品', 138, 232], ['类别', 246, 232]] };
const schema = (p, open, { X = 0, Y = 0, k = 1, on = '' } = {}) => {
  const o = { [`${p}f`]: tile(X + 130 * k, Y + 118 * k, 100 * k, 52 * k, k < 1 ? '' : '事实表', 'a', { cls: 'word' }) };
  for (const [d, list] of Object.entries(CH)) (open.includes(d) ? list : list.slice(0, 1)).forEach(([n, x, y], i) => {
    o[`${p}${d}${i}`] = tile(X + x * k, Y + y * k, 84 * k, 40 * k, k < 1 ? '' : n, open.includes(d) ? 'l' : 'b', { cls: 'word', ...(k === 1 && i ? { from: { x: list[0][1], y: list[0][2] } } : {}) });
    if (i) o[`${p}${d}l${i}`] = d === 'p' ? line(X + 222 * k, Y + 252 * k, X + 246 * k, Y + 252 * k, 'dim') : line(X + (x + 42) * k, Y + (y + 40) * k, X + (x + 42) * k, Y + (y + 58) * k, 'dim');
  });
  return { ...o, [`${p}a`]: line(X + 92 * k, Y + 144 * k, X + 130 * k, Y + 144 * k, 'dim'), [`${p}b`]: line(X + 230 * k, Y + 144 * k, X + 268 * k, Y + 144 * k, 'dim'), [`${p}c`]: line(X + 180 * k, Y + 170 * k, X + 180 * k, Y + 232 * k, 'dim') };
};
const small = (p, i, open, zh, en, more, tone) => ({ ...schema(p, open, { X: 14, Y: 4 + i * 100, k: 0.34 }), [`${p}z`]: text(172, 38 + i * 100, zh, '', { cls: 'big' }), [`${p}e`]: text(208, 38 + i * 100, en, 'dim'), [`${p}m`]: text(172, 62 + i * 100, more, tone) });

export const n16 = {
  cover: [2, '0 0 360 280'],
  frames: [
    { say: '中间是[a:事实表]，四周是[b:维度表]。三种模式都是这样。', en: 'the **fact table** stays in the center', draw: schema('m', '') },
    { say: '**星型**：一个维度就一张表，**不拆**。', en: '**star schema**: **denormalized** dimension tables', draw: { ...schema('m', ''), t: label(180, 60, '每个维度 1 张', 'b', { cls: 'big' }) } },
    { say: '**雪花**：把维度[l:拆开]。门店 → 城市 → 地区，一层连一层。', en: '**snowflake schema**: [l:normalized] dimension tables', draw: schema('m', 'stp') },
    { say: '**星雪**：混着来。[l:门店拆开]，[b:时间不拆]。', en: '**starflake schema**: a **hybrid**', draw: schema('m', 's') },
    { say: '只看维度表：没拆是星型，拆了是雪花，有拆有不拆是星雪。', en: 'star / snowflake / starflake', draw: { ...small('x', 0, '', '星型', 'star', '都不拆，一个维度一张', 'b'), ...small('y', 1, 'stp', '雪花', 'snowflake', '拆开，一层连一层', 'l'), ...small('w', 2, 's', '星雪', 'starflake', '有的拆，有的不拆') } },
  ],
  after: 4, at: { 'q21.0': 2, 'q21.1': 3 },
};

// ---- 维度建模：左边四步，右边是一个例子 ----
const STEP = [['① 选业务流程', 'Select Business Process'], ['② 定粒度', 'Declare Grain'], ['③ 选维度', 'Choose Dimensions'], ['④ 定事实', 'Identify Facts']];
const steps = (on, y = 30) => ({ ...each('b', [0, 1, 2, 3], i => tile(2, y + i * 60, 164, 42, STEP[i].join('\n'), on === 'all' ? 'l' : on === i ? 'l' : 'dim', { cls: 'word' })), ...each('v', [0, 1, 2], i => arrow(84, y + 43 + i * 60, 84, y + 58 + i * 60, 'dim')) });
const RX = 182, ROW = ['面包', '牛奶', '鸡蛋'];
const slip = (on = -1, y = 96) => ({ bx: box(RX, y, 168, 112, '一张小票'), ...each('r', [0, 1, 2], i => tile(RX + 12, y + 26 + i * 27, 144, 23, ROW[i], on === i ? 'l' : 'dim', { cls: 'word' })) });
const D3 = ['时间', '门店', '商品'];

export const n17 = {
  cover: [2, '0 20 360 240'],
  frames: [
    { say: '维度建模分两个阶段。**第一阶段**走四步，搭出大框架。', en: '**Phase 1**: a **high-level** model in **four steps**', draw: { ...steps('all'), t: text(RX, 144, '第一阶段', 'l', { cls: 'big' }) } },
    { say: '① 选**业务流程**：要分析哪件事？比如“卖货”。', en: '1. **Select Business Process**', draw: { ...steps(0), s: tile(RX + 20, 120, 128, 48, '卖货', 'l', { cls: 'word' }) } },
    { say: '② 定**粒度**：一行代表什么？比如小票上的[l:一样货]。', en: '2. **Declare Grain**: what one record stands for', draw: { ...steps(1), ...slip(1), n: label(RX + 84, 232, '一行 = 一样货', 'l') } },
    { say: '③ 选**维度**：从哪几个角度看这一行？', en: '3. **Choose Dimensions**', draw: { ...steps(2), one: tile(RX + 20, 60, 128, 34, '一样货', '', { cls: 'word' }), ...each('d', [0, 1, 2], i => tile(RX + i * 58, 150, 52, 36, D3[i], 'b', { cls: 'word', wait: i * 150 })), ...each('g', [0, 1, 2], i => line(RX + 26 + i * 58, 150, RX + 64 + i * 20, 94, 'dim')) } },
    { say: '④ 定**事实**：这一行要记哪些[a:数字]？', en: '4. **Identify Facts**', draw: { ...steps(3), one: tile(RX + 20, 60, 128, 34, '一样货', '', { cls: 'word' }), ...each('d', [0, 1, 2], i => tile(RX + i * 58, 150, 52, 36, D3[i], 'dim', { cls: 'word' })), ...each('g', [0, 1, 2], i => line(RX + 26 + i * 58, 150, RX + 64 + i * 20, 94, 'dim')), f1: tile(RX + 14, 214, 66, 34, '数量', 'a', { cls: 'word' }), f2: tile(RX + 90, 214, 66, 34, '金额', 'a', { cls: 'word', wait: 180 }) } },
    { say: '**第二阶段**：给每个维度补上细节，也就是它的**属性**。', en: '**Phase 2**: add **detail**, the **attributes**', draw: { ...steps(-1), ...each('d', [0, 1, 2], i => tile(RX, 52 + i * 66, 52, 36, D3[i], 'b', { cls: 'word' })), ...each('g', [0, 1, 2], i => arrow(RX + 56, 70 + i * 66, RX + 78, 70 + i * 66, 'dim')), ...each('p', [0, 1, 2], i => text(RX + 86, 70 + i * 66, ['日、月、年', '名字、城市', '名字、类别'][i], 'b')) } },
    { say: '顺序最常考：先[l:粒度]，再[l:维度]，**事实放最后**。', en: 'business process → grain → dimensions → facts', draw: { ...steps('all'), n1: text(RX, 51, '哪件事'), n2: text(RX, 111, '一行代表什么'), n3: text(RX, 171, '从哪些角度看'), n4: text(RX, 231, '记哪些数字') } },
  ],
  after: 6, at: { 'q23.1': 3 },
};

// ---- 为什么建数据集市 ----
export const n02 = {
  cover: [0, '10 16 340 232'],
  frames: [
    { say: '好处 ①：直接拿到自己**最常分析**的数据。', en: 'the data they **analyze most often**', draw: { ...store(i => (i === 0 ? 'l' : 'dim'), 'dim'), g: arrow(67, 122, 67, 156, 'l'), m: box(20, 160, 130, 80, '数据集市', 'l'), md: tile(34, 190, 102, 36, '销售数据', 'l', { ...W, from: { x: 34, y: 56 } }), u: tile(230, 182, 100, 38, '销售部门', '', W), h: arrow(224, 201, 156, 201, '') } },
    { say: '好处 ②：数据的样子，合这群人**共同的看法**。', en: 'fits their **collective view**', draw: { ...each('u', seq(3), i => disc(60, 80 + i * 56, 20, ['Aina', 'Wei', 'Raj'][i], '')), ...each('g', seq(3), i => arrow(88, 80 + i * 56, 170, 120 + i * 16, 'l')), m: box(178, 56, 166, 164, '数据集市', 'l'), ...each('r', seq(3), i => tile(194, 90 + i * 40, 134, 32, ['按月看', '按城市看', '按货品看'][i], 'l', W)) } },
    { say: '好处 ③：要翻的数据少了，**响应时间**就短。', en: '**less data** → better **response time**', draw: { t1: text(14, 58, '数据仓库'), ...each('a', seq(24), i => tile(14 + (i % 8) * 18, 70 + (i / 8 | 0) * 18, 15, 15, '', i ? 'dim' : 'l')), z1: tile(180, 76, 166, 30, '等很久', 'bad', W), t2: text(14, 162, '数据集市', 'l'), ...each('b', seq(3), i => tile(14 + i * 18, 174, 15, 15, '', 'l')), z2: tile(180, 168, 40, 30, '快', 'ok', W), t3: text(180, 58, '响应时间', 'dim') } },
    { say: '别看错：快是因为**数据少**，[bad:不是]机器更好。', en: 'the **volume** is reduced, not better machines', draw: { a: tile(20, 80, 170, 50, '数据量小了', 'ok', W), a2: text(210, 107, '所以快 ✓', 'ok', BIG), b: tile(20, 170, 170, 50, '换了更好的机器', 'bad', W), b2: text(210, 197, '不是这个 ✕', 'bad', BIG) } },
    { say: '好处 ④：数据的结构，正好适合**最终用户工具**。', en: '**structured** for the **end-user access tools**', draw: { m: box(14, 60, 140, 170, '数据集市', 'l'), ...each('k', seq(3), i => tile(28, 92 + i * 44, 112, 34, ['每月销售', '每城销售', '每类销售'][i], 'l', W)), ...each('g', seq(3), i => arrow(146, 109 + i * 44, 210, 109 + i * 44, 'ok')), t: box(206, 60, 140, 170, '最终用户工具', 'ok'), ...each('p', seq(3), i => tile(220, 92 + i * 44, 112, 34, ['报表', '图', 'OLAP'][i], 'ok', W)) } },
    { say: '4 个好处，看词认。', en: 'match the **keyword** to the reason', draw: cue([['most often', '① 最常分析的数据', 'the data they need'], ['collective view', '② 合共同的看法', 'fits a group of users'], ['volume reduced', '③ 响应更快', 'response time', 'ok'], ['access tools', '④ 结构对口', 'structured data']], { w: 124 }) },
  ],
  after: 5, at: { q02: 3 },
};

const EDW = [['好不好建\nto build', '更简单\nsimpler', '更难\nharder', 'ok', ''], ['成本\ncost', '通常更低\nlower', '更高\nhigher', 'ok', ''], ['谁来用\nusers', '说得清楚\nclearly defined', '不好说清\nless clear', 'ok', ''], ['范围\nscope', '一部分\npart', '整个公司\nenterprise-wide', '', 'ok']];
export const n03 = {
  cover: [0, '4 34 352 196'],
  frames: [
    { say: '① 比建全公司的仓库**简单**。', en: '**simpler** than an **enterprise-wide** warehouse', draw: { ...pair('数据集市', '企业级数据仓库 EDW', 'l', '', { y: 40, h: 180 }), m: tile(56, 116, 70, 44, '销售', 'l', W), ...each('k', seq(9), i => tile(200 + (i % 3) * 47, 74 + (i / 3 | 0) * 46, 42, 38, ['销售', '采购', '人事', '库存', '财务', '客服', '广告', '运输', '…'][i], '', W)) } },
    { say: '② **成本**通常更低。', en: 'normally **costs less**', draw: { l: line(40, 222, 320, 222, 'dim'), a: tile(80, 172, 70, 50, '', 'ok'), b: tile(210, 62, 70, 160, '', ''), t1: label(115, 244, '数据集市', 'ok'), t2: label(245, 244, 'EDW'), c1: label(115, 158, '花的钱', 'ok'), c2: label(245, 48, '花的钱') } },
    { say: '③ 将来**谁用**说得清，也更容易争取到他们的**支持**。', en: '**future users** are easier to define; **get their support**', draw: { ...pair('数据集市', '企业级数据仓库 EDW', 'l', '', { y: 40, h: 180 }), ...each('u', seq(3), i => disc(45 + i * 46, 110, 18, '✓', 'ok')), t1: label(91, 164, '就是销售部这几位', 'ok'), t2: label(91, 188, '他们支持', 'ok'), ...each('v', seq(8), i => disc(214 + (i % 4) * 37, 100 + (i >> 2) * 44, 14, '?', 'dim')), t3: label(269, 188, '全公司，谁要用什么？') } },
    { say: '三条都是**和 EDW 比**。说它“管的范围更大”，就[bad:错了]。', en: 'a data mart does **not** cover [bad:more of the company]', draw: { ...each('k', seq(3), i => tile(30, 44 + i * 48, 200, 38, ['更简单', '更便宜', '用户更清楚'][i], 'ok', W)), ...each('v', seq(3), i => text(250, 64 + i * 48, '✓', 'ok', BIG)), x: tile(30, 200, 200, 38, '管的范围更大', 'bad', W), xv: text(250, 220, '✕ 只有一部分', 'bad', BIG) } },
    { say: '并排看：集市赢三样，**范围**是 EDW 大。', en: 'simpler, cheaper, clearer users; smaller **scope**', draw: versus('数据集市', 'EDW', EDW, { w: 90, h: 48, gap: 8 }) },
  ],
  after: 4, at: { q03: 3 },
};

// ---- 访谈两种人：上面业务用户，下面管系统的人 ----
const mid = (t = '') => ({ dw: tile(100, 128, 160, 50, '要建的数据仓库', t, W) });
const tops = t => each('u', seq(3), i => tile(14 + i * 118, 20, 96, 38, ['市场部', '财务部', '销售部'][i], t, W));
const bots = t => each('s', seq(3), i => tile(14 + i * 118, 248, 96, 38, `业务系统 ${i + 1}`, t, W));
const fall = t => each('g', seq(3), i => arrow(62 + i * 118, 62, 150 + i * 30, 124, t)), rise = t => each('h', seq(3), i => arrow(62 + i * 118, 244, 150 + i * 30, 182, t));
export const n05 = {
  cover: [5, '8 14 344 278'],
  frames: [
    { say: '动手设计之前，先去**访谈**两种人。', en: '**interview** two groups of people', draw: { a: tile(110, 20, 140, 44, '业务用户', 'a', W), ...mid(), b: tile(110, 242, 140, 44, '管业务系统的人', 'b', W), g1: arrow(180, 68, 180, 124, 'a'), g2: arrow(180, 238, 180, 182, 'b') } },
    { say: '从上往下：问[a:业务用户]想要什么。市场、财务、销售都问。', en: '[a:top-down view]: **user requirements**', draw: { ...tops('a'), ...fall('a'), ...mid('a') } },
    { say: '问出来一份**排好优先级**的需求。', en: 'a **prioritized** list of requirements', draw: { t: label(180, 60, '想要的，按重要程度排', 'a', BIG), ...each('k', seq(3), i => tile(50, 80 + i * 50, 40, 38, `${i + 1}`, 'a', D)), ...each('m', seq(3), i => tile(96, 80 + i * 50, 214 - i * 40, 38, ['每个城市卖得怎样', '哪种广告有用', '库存够不够'][i], 'a', W)) } },
    { say: '从下往上：问[b:管业务系统的人]，**有哪些数据源**。', en: '[b:bottom-up view]: **available data sources**', draw: { ...bots('b'), ...rise('b'), ...mid('b') } },
    { say: '挑**干净、有效、一致**的，而且今后几年还有人维护。', en: '**clean, valid and consistent** data', draw: { ...each('s', seq(3), i => tile(14, 70 + i * 60, 120, 44, `业务系统 ${i + 1}`, ['ok', 'bad', 'bad'][i], W)), ...each('t', seq(3), i => text(150, 92 + i * 60, ['✓ 干净，明年还在用', '✕ 一半是空的', '✕ 明年就没人管了'][i], ['ok', 'bad', 'bad'][i], BIG)) } },
    { say: '方向别反：[a:用户需求]在**上**，[b:数据源]在**下**。', en: '[a:top-down] = users; [b:bottom-up] = sources', draw: { ...tops('a'), ...fall('a'), ...mid(), ...bots('b'), ...rise('b'), t1: text(14, 96, 'top-down', 'a', BIG), t2: text(14, 212, 'bottom-up', 'b', BIG) } },
  ],
  after: 5, at: { 'q05.0': 1, 'q05.1': 4 },
};

// ---- 总线矩阵 ----
const BP = ['采购\nPurchase Orders', '门店库存\nStore Inventory', '门店销售\nStore Sales'], BD = ['日期\nDate', '产品\nProduct', '门店\nStore', '客户\nCustomer'], HIT = [2, 3, 4];
const bus = ({ p = 'a', d = 'b', x = true, on = null } = {}) => ({
  ...each('p', seq(3), i => tile(2, 90 + i * 50, 106, 46, BP[i], on === null || on === i ? p : 'dim', W)),
  ...(d ? each('d', seq(4), i => tile(112 + i * 62, 46, 60, 40, BD[i], d, W)) : {}),
  ...(x ? Object.assign({}, ...seq(3).map(r => each(`x${r}`, seq(4), c => tile(112 + c * 62, 90 + r * 50, 60, 46, c < HIT[r] ? 'X' : '', on === null || on === r ? (c < HIT[r] ? 'l' : 'dim') : 'dim', D)))) : {}),
});
export const n08 = {
  cover: [2, '0 40 360 206'],
  frames: [
    { say: '一张表。左边一行一个[a:业务流程]：采购、库存、销售。', en: 'rows = [a:business processes]', draw: bus({ d: '', x: false }) },
    { say: '上面一列一个[b:维度]：日期、产品、门店、客户。', en: 'columns = [b:dimensions]', draw: bus({ x: false }) },
    { say: '打 [l:X]：这个流程，要用这个维度来分析。', en: '[l:X] = this process uses this dimension', draw: bus() },
    { say: '横着看一行：**门店销售**，四个维度都要用。', en: 'how each process will be **analysed**', draw: { ...bus({ on: 2 }), t: label(180, 262, '按日期、产品、门店、客户来看销售', 'l') } },
    { say: '用它来挑：[l:第一个数据集市]做哪个？', en: 'choose the **first data mart**', draw: { ...bus({ on: 2 }), g: arrow(60, 268, 60, 240, 'ok'), t: text(76, 262, '先做这个？', 'ok', BIG) } },
    { say: '第一个很关键：后面的都要和它**合得起来**。', en: 'later data marts must **integrate** with it', draw: { a: tile(20, 60, 120, 50, '第 1 个：销售', 'ok', W), b: tile(220, 40, 120, 40, '第 2 个：库存', '', W), c: tile(220, 96, 120, 40, '第 3 个：采购', '', W), ...each('d', seq(2), i => tile(80 + i * 110, 200, 90, 40, ['日期', '产品'][i], 'b', W)), g1: line(80, 114, 120, 196, 'b'), g2: line(90, 114, 224, 196, 'b'), g3: line(280, 140, 130, 196, 'dim'), g4: line(290, 140, 236, 196, 'dim'), t: label(180, 262, '都用同样的维度', 'b') } },
  ],
  after: 2, at: { 'q10.0': 2, 'q10.1': 4 },
};

// ---- Kimball 怎么往下做 ----
const TR = [['技术线', 'Technology track', 'a'], ['数据线', 'Data track', 'l'], ['BI 应用线', 'BI applications track', 'ok']];
const tracks = on => ({ ...each('r', seq(3), i => tile(14, 54 + i * 66, 250, 48, `${TR[i][0]}\n${TR[i][1]}`, on === null || on === i ? TR[i][2] : 'dim', W)), ...each('v', seq(3), i => arrow(268, 78 + i * 66, 300, 78 + i * 66, on === null || on === i ? TR[i][2] : 'dim')) });
export const n09 = {
  cover: [2, '10 48 340 194'],
  frames: [
    { say: '**增量**：数据集市一块一块地加。', en: '**incremental**: piece by piece', draw: { ...each('m', seq(3), i => tile(20 + i * 112, 110, 96, 70, `数据集市 ${i + 1}`, 'b', { ...W, wait: i * 400 })), ...each('p', seq(2), i => label(124 + i * 112, 146, '+', 'b', { ...BIG, wait: 200 + i * 400 })) } },
    { say: '**迭代**：每做一个，都把整套步骤**再走一轮**。', en: '**iterative**: round by round', draw: { ...each('k', seq(3), i => tile([125, 230, 20][i], [40, 180, 180][i], 110, 46, ['设计', '建好', '拿去用'][i], 'l', W)), g1: arrow(238, 84, 284, 174, 'l'), g2: arrow(226, 203, 136, 203, 'l'), g3: arrow(76, 174, 122, 84, 'l'), t: label(180, 146, '第 1 轮、第 2 轮……', '', BIG) } },
    { say: '图上三条线并排走：[a:技术]在上，[l:数据]在中，[ok:BI 应用]在下。', en: 'three **tracks**: top, middle, bottom', draw: { ...tracks(null), ...each('t', seq(3), i => text(308, 78 + i * 66, ['上', '中', '下'][i], TR[i][2], BIG)) } },
    { say: '维度建模在中间的[l:数据线]。每个集市得到一个**星型模式**。', en: '[l:data track]: dimensional modeling → **star schema**', draw: { ...tracks(1), f: tile(320, 134, 20, 20, '', 'l'), ...each('s', seq(4), i => tile([324, 324, 305, 343][i], [118, 158, 138, 138][i], 12, 12, '', 'l')) } },
    { say: '几个集市最后**合起来**，成了全公司的仓库：**EDW**。', en: 'later **integrated** into the **EDW**', draw: { e: box(14, 60, 332, 160, '全公司的仓库 EDW', 'ok'), ...each('m', seq(3), i => tile(28 + i * 104, 110, 96, 70, `数据集市 ${i + 1}`, 'b', W)), ...each('p', seq(2), i => line(124 + i * 104, 145, 132 + i * 104, 145, 'ok')) } },
    { say: '最后交付**一整套**：不只有仓库，还有工具、报表、培训。', en: 'the **entire solution**, with **training and support**', draw: { b: box(14, 34, 332, 226, '交付的东西', 'l'), ...each('k', seq(6), i => tile(28 + (i % 2) * 156, 66 + (i >> 1) * 62, 148, 50, ['仓库', '即席查询工具', '报表', '高级分析', '用户培训', '用户支持'][i], i > 3 ? 'ok' : 'l', W)) } },
  ],
  after: 4, at: { q11: 4 },
};

// ---- 两种表的主键 ----
const KX = [130, 170, 204];
export const n11 = {
  cover: [4, '6 8 348 278'],
  frames: [
    { say: '维度建模：中间一张[a:事实表]，旁边几张小的[b:维度表]。', en: '**dimensionality modeling**: a **logical design** technique', draw: { ...fact(FX, FY, { tone: () => 'a' }), ...dims(() => 'b', false), ...links() } },
    { say: '为的是两件事：人**看得懂**，机器**查得快**。', en: '**standard, intuitive**; **high-performance access**', draw: { ...schema('k', '', { X: 10, Y: 90, k: 0.4 }), g1: arrow(166, 130, 204, 100, 'ok'), g2: arrow(166, 160, 204, 190, 'ok'), a: tile(212, 74, 136, 50, '看得懂\nintuitive', 'ok', W), b: tile(212, 166, 136, 50, '查得快\nhigh-performance', 'ok', W) } },
    { say: '[b:维度表]的主键很**简单**，只有一列。', en: '[b:dimension table]: **simple (non-composite) primary key**', draw: { h: tile(90, 80, 60, 32, '店', 'l', W), h2: tile(150, 80, 120, 32, '城市', '', W), ...each('a', seq(3), i => tile(90, 112 + i * 32, 60, 32, `S${i + 1}`, 'l', D)), ...each('b', seq(3), i => tile(150, 112 + i * 32, 120, 32, ['槟城', '吉隆坡', '怡保'][i], '', W)), t: label(120, 60, '主键', 'l', BIG), n: label(180, 236, '维度表：门店', 'b') } },
    { say: '[a:事实表]的主键是**拼起来的**：时间 + 店 + 货。', en: '[a:fact table]: **composite primary key**', draw: { ...fact(FX, 100, { tone: ft }), t: label(156, 72, '三列合起来才是主键', 'l', BIG), l1: line(FX, 86, FX + 108, 86, 'l'), n: label(180, 218, '事实表：卖货', 'a') } },
    { say: '拼的每一块，正好对着**一张**[b:维度表]的主键。', en: 'each part = the key of **one** dimension table', draw: { ...fact(FX, FY, { tone: ft }), ...dims(() => 'b', false), k0: line(80, 62, 122, 104, 'l'), k1: line(280, 62, 159, 104, 'l'), k2: line(180, 232, 193, 192, 'l') } },
    { say: '所以有几张维度表，主键就有几块。4 张就是 4 块。', en: '4 dimension tables → **4 parts**', draw: { ...each('d', seq(4), i => tile(14 + i * 86, 60, 74, 44, `维度 ${i + 1}`, 'b', W)), ...each('g', seq(4), i => arrow(51 + i * 86, 108, 72 + i * 70, 166, 'l')), ...each('k', seq(4), i => tile(37 + i * 70, 172, 70, 40, `键 ${i + 1}`, 'l', W)), t: label(177, 238, '事实表的复合主键', 'a') } },
    { say: '别反：**复合**的是[a:事实表]，**简单**的是[b:维度表]。', en: '**composite** → [a:fact]; **simple** → [b:dimension]', draw: cue([['composite\nprimary key', '事实表', 'fact table', 'a'], ['simple\nprimary key', '维度表', 'dimension table', 'b']], { w: 130 }) },
  ],
  after: 6, at: { q06: 0, q15: 5 },
};

// ---- 自然键和代理键 ----
const shop = (y, no, tone = 'a', { id = true, idT = 'l' } = {}) => ({ ...(id ? { h0: tile(20, y, 96, 30, 'branchID', idT, D), a0: tile(20, y + 30, 96, 36, '1', idT, D) } : {}), h1: tile(116, y, 96, 30, 'branchNo', tone, D), a1: tile(116, y + 30, 96, 36, no, tone, D), h2: tile(212, y, 110, 30, '城市', '', W), a2: tile(212, y + 30, 110, 36, 'Penang', '', D) });
export const n12 = {
  cover: [0, '4 0 352 280'],
  frames: [
    { say: '[a:事实表]在中间，[b:维度表]围一圈，像**星星**。', en: '**star schema**, also called **star join**', draw: schema('m', '') },
    { say: '分店本来就有编号 [a:branchNo]，业务系统里就用它。这叫[a:自然键]。', en: '[a:natural key]: already in the business data', draw: { t: label(180, 90, '业务系统里的分店', '', BIG), ...shop(110, 'PG-01', 'a', { id: false }), n: label(164, 200, '自然键', 'a', BIG) } },
    { say: '进仓库时，系统另外**造**一个号 [l:branchID]。这叫[l:代理键]。', en: '[l:surrogate key]: made by the system', draw: { t: label(180, 90, '仓库里的分店（维度表）', '', BIG), ...shop(110, 'PG-01', 'dim'), n: label(68, 200, '代理键', 'l', BIG) } },
    { say: '事实表和维度表**每次连接**，都用[l:代理键]。', en: '**every join** uses the [l:surrogate key]', draw: { t: text(20, 32, '维度表：分店', 'b'), ...shop(44, 'PG-01', 'dim'), g: line(68, 114, 68, 178, 'l'), t2: text(110, 164, '事实表：卖货', 'a'), f0: tile(20, 180, 96, 30, 'branchID', 'l', D), f1: tile(116, 180, 96, 30, '金额', 'a', W), b0: tile(20, 210, 96, 36, '1', 'l', D), b1: tile(116, 210, 96, 36, '900', 'a', D) } },
    { say: '哪天业务系统[bad:改了编号]，仓库里照样[ok:连得上]。', en: 'some **independence** from the **OLTP systems**', draw: { t: text(20, 32, '编号从 PG-01 改成 N-100', 'bad'), ...shop(44, 'N-100', 'bad'), g: line(68, 114, 68, 178, 'ok'), t2: text(110, 164, '连的是 1，没有断 ✓', 'ok'), f0: tile(20, 180, 96, 30, 'branchID', 'l', D), f1: tile(116, 180, 96, 30, '金额', 'a', W), b0: tile(20, 210, 96, 36, '1', 'l', D), b1: tile(116, 210, 96, 36, '900', 'a', D) } },
    { say: '两个名字别认错。', en: 'branch[a:No] = natural; branch[l:ID] = surrogate', draw: cue([['branchNo', '自然键', '业务里本来就有', 'a'], ['branchID', '代理键', '系统造的，连接用它']], { w: 124 }) },
  ],
  after: 4, at: { 'q16.0': 4, 'q16.1': 5 },
};

// ---- 第 2 步：粒度 ----
const G4 = ['时间', '房子', '客户', '分店'];
const saleRow = (tone = 'l', t = '卖出一套房') => ({ r: tile(80, 120, 200, 40, t, tone, W) });
const four = (tone, late = 0) => each('d', seq(4), i => tile([8, 256, 8, 256][i], [40, 40, 204, 204][i], 96, 40, G4[i], typeof tone === 'function' ? tone(i) : tone, { ...W, wait: i * late }));
const spokes = (t, out = true) => each('g', seq(4), i => { const a = [[104, 118], [256, 118], [104, 162], [256, 162]][i], b = [[72, 84], [288, 84], [72, 200], [288, 200]][i]; return arrow(...(out ? [...a, ...b] : [...b, ...a]), t); });
export const n19 = {
  cover: [2, '4 34 352 216'],
  frames: [
    { say: '定**粒度**，就是说清楚：事实表里**一行代表什么**。', en: '**grain**: what **one record** stands for', draw: { t: label(180, 56, '事实表', 'a', BIG), ...each('k', seq(5), i => tile(60, 72 + i * 32, 240, 28, i === 2 ? '这一行 = ？' : '', i === 2 ? 'l' : 'dim', W)) } },
    { say: '比如：一行 = **一套房的一次销售**。', en: 'one row = **one sale of one property**', draw: { t: label(180, 56, '事实表', 'a', BIG), ...each('k', seq(5), i => tile(60, 72 + i * 32, 240, 28, ['1 号房，3 月卖出', '2 号房，3 月卖出', '3 号房，4 月卖出', '4 号房，6 月卖出', '5 号房，7 月卖出'][i], i === 2 ? 'l' : 'dim', W)) } },
    { say: '一行是什么定了，才找得出有哪些[b:维度]。', en: 'then identify the [b:dimensions]', draw: { ...saleRow(), ...four('b', 150), ...spokes('l') } },
    { say: '[a:事实表]的粒度，也决定每张[b:维度表]的粒度。[bad:不是反过来]。', en: 'the [a:fact table] sets the grain of **every** [b:dimension table]', draw: { f: tile(20, 80, 120, 56, '事实表的粒度', 'a', W), g: arrow(148, 108, 210, 108, 'ok'), d: tile(218, 80, 124, 56, '维度表的粒度', 'b', W), v: label(180, 92, '✓', 'ok', BIG), d2: tile(20, 180, 120, 56, '维度表的粒度', 'dim', W), g2: arrow(148, 208, 210, 208, 'bad'), f2: tile(218, 180, 124, 56, '事实表的粒度', 'dim', W), v2: label(180, 192, '✕', 'bad', BIG) } },
    { say: '[l:时间]一定要放进来，当**核心维度**。', en: '[l:Time] is always a **core dimension**', draw: { ...saleRow('dim'), ...four(i => (i ? 'dim' : 'l')), ...spokes('dim'), n: label(56, 26, '必须有', 'l') } },
    { say: '看词认。', en: 'match the **keyword**', draw: cue([['one row represents', '在定粒度', 'declare grain'], ['core dimension', '时间', 'Time'], ['every dimension\ntable', '跟着事实表的粒度', 'set by the fact table', 'a']], { w: 136 }) },
  ],
  after: 5, at: { 'q26.0': 1, 'q26.1': 4 },
};

// ---- 第 3 步：一致性维度 ----
const SHR = ['Time', 'PropertyForSale', 'Branch', 'Promotion'];
export const n20 = {
  cover: [1, '4 40 352 200'],
  frames: [
    { say: '光看 900 看不出什么。[b:维度]给它**提问的背景**：哪天？哪店？', en: 'dimensions set the **context** for questions', draw: { d: tile(130, 116, 100, 56, '900', 'a', D), ...each('k', seq(4), i => tile([10, 254, 10, 254][i], [50, 50, 200, 200][i], 96, 40, ['哪一天？', '哪家店？', '谁买的？', '什么广告？'][i], 'b', W)), ...each('g', seq(4), i => line([106, 254, 106, 254][i], [92, 92, 198, 198][i], [130, 230, 130, 230][i], [116, 116, 172, 172][i], 'b')) } },
    { say: '两个数据集市都用同一张时间表。这叫[l:一致性维度]。', en: '[l:conformed dimension]: used in **more than one** data mart', draw: { a: box(8, 50, 110, 180, '数据集市 1', 'a'), f1: tile(20, 120, 86, 44, '卖房', 'a', W), b: box(242, 50, 110, 180, '数据集市 2', 'b'), f2: tile(254, 120, 86, 44, '广告', 'b', W), t: tile(138, 116, 84, 52, '时间\nTime', 'l', W), g1: line(108, 142, 138, 142, 'l'), g2: line(222, 142, 254, 142, 'l') } },
    { say: '两边的时间表，要么**完全一样**。', en: 'must be **exactly the same**', draw: { ...pair('数据集市 1 的时间', '数据集市 2 的时间', 'a', 'b', { y: 44, h: 180 }), ...each('p', seq(3), i => tile(26, 82 + i * 44, 130, 34, ['日', '月', '年'][i], 'ok', W)), ...each('q', seq(3), i => tile(204, 82 + i * 44, 130, 34, ['日', '月', '年'][i], 'ok', W)), e: label(180, 142, '=', 'ok', BIG) } },
    { say: '要么一个是另一个的**子集**：那边只有月和年。', en: 'or a **mathematical subset** of the other', draw: { ...pair('数据集市 1 的时间', '数据集市 2 的时间', 'a', 'b', { y: 44, h: 180 }), ...each('p', seq(3), i => tile(26, 82 + i * 44, 130, 34, ['日', '月', '年'][i], i ? 'ok' : '', W)), ...each('q', [1, 2], i => tile(204, 82 + i * 44, 130, 34, ['日', '月', '年'][i], 'ok', W)) } },
    { say: '各做各的，以后想**合起来**，就[bad:对不上]。', en: 'if they differ, the marts [bad:cannot be integrated]', draw: { ...pair('数据集市 1 的时间', '数据集市 2 的时间', 'a', 'b', { y: 44, h: 180 }), ...each('p', seq(3), i => tile(26, 82 + i * 44, 130, 34, ['3 月 1 日', '3 月', '2026'][i], '', W)), ...each('q', seq(3), i => tile(204, 82 + i * 44, 130, 34, ['第 9 周', '第 1 季', '上半年'][i], 'bad', W)), e: label(180, 142, '≠', 'bad', BIG) } },
    { say: '卖房和广告**共用 4 个**。只有一边用的，[bad:不是]一致性维度。', en: 'shared: 4; **Newspaper** is only for Advert', draw: { h1: label(54, 26, 'PropertySale', 'a', BIG), h2: label(306, 26, 'Advert', 'b', BIG), ...each('a', seq(3), i => tile(4, 60 + i * 50, 100, 38, ['ClientBuyer', 'Staff', 'Owner'][i], 'dim', W)), ...each('s', seq(4), i => tile(122, 44 + i * 50, 116, 38, SHR[i], 'l', W)), b: tile(256, 110, 100, 38, 'Newspaper', 'dim', W), t1: label(54, 224, '只有它用', 'dim'), t2: label(306, 172, '只有它用', 'dim'), t3: label(180, 262, '两边都用：一致性维度', 'l', BIG) } },
  ],
  after: 5, at: { 'q27.0': 1, 'q27.1': 3, q28: 5 },
};

// ---- 第 4 步：定事实 ----
const saleT = (h, a, tone) => ({ h0: tile(40, 66, 130, 32, '一次销售', '', W), h1: tile(170, 66, 150, 32, h, tone, W), ...each('r', seq(3), i => tile(40, 98 + i * 36, 130, 36, `第 ${i + 1} 笔`, '', W)), ...each('v', seq(3), i => tile(170, 98 + i * 36, 150, 36, a[i], tone, W)) });
export const n21 = {
  cover: [4, '30 60 300 200'],
  frames: [
    { say: '事实要过三关：是**数字**，**能相加**，**粒度一样**。', en: '**numeric**, **additive**, same **grain**', draw: each('k', seq(3), i => tile(60, 60 + i * 62, 240, 46, ['① 是数字', '② 能相加', '③ 粒度和这张表一样'][i], 'l', W)) },
    { say: '“服务很好”**不是数字**，[bad:不能用]。', en: '[bad:non-numeric facts]', draw: { ...saleT('评价', ['服务很好', '一般', '不错'], 'bad'), s: label(245, 232, '怎么加？✕', 'bad', BIG) } },
    { say: '百分比**不能相加**：10% 加 20% 加 5%，没有意义。[bad:不能用]。', en: '[bad:non-additive facts]', draw: { ...saleT('折扣', ['10%', '20%', '5%'], 'bad'), s: label(245, 232, '加出来 35%？✕', 'bad', BIG) } },
    { say: '一行是一次销售，却放**全年总额**：粒度不同，[bad:不能用]。', en: '[bad:facts at a different granularity]', draw: { ...saleT('全年总额', ['900', '900', '900'], 'bad'), s: label(245, 232, '加一次就多算一次 ✕', 'bad', BIG) } },
    { say: '**这一笔的售价**：三关都过，[ok:可以用]。', en: '[ok:numeric, additive, same grain]', draw: { ...saleT('售价', ['200', '300', '400'], 'ok'), s: label(245, 232, '一共 900 ✓', 'ok', BIG) } },
    { say: '选好以后**再看一遍**：有没有能**提前算好**的？', en: 'check again for **pre-calculations**', draw: { ...each('h', seq(3), i => tile(30 + i * 100, 70, 100, 32, ['售价', '成本', '赚多少'][i], i === 2 ? 'ok' : '', W)), ...each('a', seq(3), i => tile(30 + i * 100, 102, 100, 38, ['200', '150', '50'][i], i === 2 ? 'ok' : '', D)), ...each('b', seq(3), i => tile(30 + i * 100, 140, 100, 38, ['300', '240', '60'][i], i === 2 ? 'ok' : '', D)), t: label(280, 208, '先算好，放进去', 'ok') } },
  ],
  after: 0, at: { q29: 4, q30: 5 },
};

// ---- 缓慢变化的维度 ----
const yr = { ax: line(20, 196, 340, 196, 'dim'), y1: label(90, 218, '去年', '', BIG), y2: label(270, 218, '今年', '', BIG) };
const home = (i, t, tone) => ({ [`h${i}`]: tile(i ? 210 : 30, 60, 120, 40, t, tone, W), [`hg${i}`]: line(i ? 270 : 90, 102, i ? 270 : 90, 194, 'dim') });
const sale = t => ({ s: tile(30, 134, 120, 40, '买了一张沙发', t, W) });
export const n23 = {
  cover: [4, '10 60 340 150'],
  frames: [
    { say: '去年，客户 Siti 住在[a:槟城]，买了一张沙发。', en: 'last year: [a:Penang]', draw: { ...yr, ...home(0, 'Siti：槟城', 'a'), ...sale('a') } },
    { say: '今年，她搬到[b:吉隆坡]了。', en: 'this year: [b:Kuala Lumpur]', draw: { ...yr, ...home(0, 'Siti：槟城', 'a'), ...sale('a'), ...home(1, 'Siti：吉隆坡', 'b') } },
    { say: '去年那笔销售，**还是算在[a:槟城]头上**。', en: 'old facts need the **old description**', draw: { ...yr, ...home(0, 'Siti：槟城', 'a'), ...sale('a'), ...home(1, 'Siti：吉隆坡', 'dim'), t: text(160, 155, '算槟城的 ✓', 'ok', BIG) } },
    { say: '拿**现在的**地址去配旧事实，就错了。这叫**缓慢变化维度**问题。', en: '**slowly changing dimension**: not the **current** one', draw: { ...yr, ...home(0, 'Siti：槟城', 'dim'), ...sale('bad'), ...home(1, 'Siti：吉隆坡', 'bad'), g: arrow(154, 148, 226, 104, 'bad'), t: text(160, 172, '算吉隆坡的 ✕', 'bad', BIG) } },
    { say: '办法：加一个[l:通用键]，把两个时候的**快照**分开。', en: '[l:generalized key]: tells **snapshots** apart', draw: { ...each('h', seq(4), i => tile([20, 100, 180, 270][i], 80, [80, 80, 90, 70][i], 34, ['通用键', '客户', '城市', '时候'][i], i ? '' : 'l', W)), ...each('a', seq(4), i => tile([20, 100, 180, 270][i], 114, [80, 80, 90, 70][i], 40, ['1', 'Siti', '槟城', '去年'][i], i ? 'a' : 'l', W)), ...each('b', seq(4), i => tile([20, 100, 180, 270][i], 154, [80, 80, 90, 70][i], 40, ['2', 'Siti', '吉隆坡', '今年'][i], i ? 'b' : 'l', W)) } },
    { say: '**时长**是另一回事：事实表往回能查到**多久以前**。', en: '**duration**: **how far back in time**', draw: { ...each('y', seq(6), i => tile(14 + i * 56, 120, 52, 44, ['5 年前', '4 年前', '3 年前', '2 年前', '去年', '今年'][i], 'l', W)), g: arrow(340, 196, 20, 196, 'l'), t: label(180, 220, '时长：5 年', 'l', BIG) } },
    { say: '事实表很大时有**两个**麻烦：旧数据**难找**，维度要用**旧版本**。', en: 'old data is hard to find; **old versions** are needed', draw: { ...each('k', seq(40), i => tile(20 + (i % 10) * 14, 74 + (i / 10 | 0) * 14, 12, 12, '', i === 13 ? 'bad' : 'dim')), a: text(176, 90, '① 很旧的数据难找', 'bad', BIG), a2: text(176, 112, '翻半天才找到一行'), b: tile(20, 170, 138, 50, '当时的分店名', 'a', W), b2: text(176, 186, '② 要用维度的旧版本', 'a', BIG), b3: text(176, 208, '不能拿现在的来配') } },
  ],
  after: 2, at: { 'q31.0': 2, 'q31.1': 4, q32: 5 },
};

// ---- 事实星座 ----
const starC = (two, share = 'l') => ({
  f1: tile(two ? 60 : 130, 124, 100, 48, 'PropertySale', 'a', W), t: tile(130, 30, 100, 40, 'Time', two ? share : 'b', W), b: tile(130, 226, 100, 40, 'Branch', two ? share : 'b', W),
  c: tile(two ? 0 : 6, two ? 30 : 128, 96, 40, 'Staff', 'b', W), l1: line(two ? 120 : 180, 122, two ? 160 : 180, 72, 'dim'), l2: line(two ? 120 : 180, 174, two ? 160 : 180, 224, 'dim'), l3: two ? line(86, 122, 60, 72, 'dim') : line(128, 148, 104, 148, 'dim'),
  ...(two ? { f2: tile(200, 124, 100, 48, 'Advert', 'a', { ...W, from: { x: 370, y: 124 } }), m1: line(240, 122, 200, 72, 'dim'), m2: line(240, 174, 200, 224, 'dim'), n: tile(262, 30, 96, 40, 'Newspaper', 'b', W), m3: line(274, 122, 302, 72, 'dim') } : {}),
});
const mini = (p, x, y, tone, side = seq(4)) => ({ [`${p}f`]: tile(x, y, 26, 26, '', 'a'), ...each(`${p}d`, side, i => tile(x + [5, 5, -24, 34][i], y + [-24, 34, 5, 5][i], 16, 16, '', tone)) });
export const n24 = {
  cover: [2, '0 22 360 252'],
  frames: [
    { say: '**星型**：[a:事实表]只有**一张**，维度表围着它。', en: '**star schema**: **one** fact table', draw: starC(false) },
    { say: '再加一张[a:事实表]。它也用[l:时间]和[l:分店]，就不用另做了。', en: 'a second fact table shares **Time** and **Branch**', draw: starC(true) },
    { say: '**好几张**事实表，共用[l:一致性维度]。这叫**事实星座**。', en: '**fact constellation**: **more than one fact table**', draw: { ...starC(true), t1: label(180, 88, '共用', 'l'), t2: label(180, 212, '共用', 'l') } },
    { say: 'Kimball 每走一轮，得到一个数据集市，支持**一个业务流程**。', en: 'one data mart for **one business process**', draw: { ...each('r', seq(3), i => text(14, 78 + i * 70, `第 ${i + 1} 轮`, '', BIG)), ...each('g', seq(3), i => arrow(72, 76 + i * 70, 110, 76 + i * 70, 'dim')), ...each('m', seq(3), i => tile(118, 54 + i * 70, 226, 44, ['数据集市：卖房', '数据集市：广告', '数据集市：租房'][i], ['a', 'b', ''][i], W)) } },
    { say: '维度共用，所以**容易合起来**，最后成了**全公司的仓库**。', en: '**easy to integrate** → **enterprise-wide** warehouse', draw: { e: box(8, 50, 344, 180, '全公司的数据仓库', 'ok'), ...each('m', seq(3), i => tile(22 + i * 108, 84, 100, 44, ['卖房', '广告', '租房'][i], ['a', 'b', ''][i], W)), ...each('d', seq(2), i => tile(76 + i * 116, 172, 92, 40, ['Time', 'Branch'][i], 'l', W)), ...each('g', seq(3), i => line(72 + i * 108, 130, 122, 170, 'dim')), ...each('h', seq(3), i => line(72 + i * 108, 130, 238, 170, 'dim')) } },
    { say: '**一颗**星是 star，**好几颗**连着是 constellation。', en: '**star**: one fact table; **constellation**: several', draw: { ...mini('x', 76, 118, 'b'), t1: label(89, 206, 'star', '', BIG), z1: label(89, 228, '1 张事实表', 'a'), v: line(180, 60, 180, 240, 'dim'), ...mini('y', 220, 118, 'b', [0, 1, 2]), ...mini('z', 294, 118, 'b', [0, 1, 3]), s: tile(262, 123, 16, 16, '', 'l'), l1: line(246, 131, 262, 131, 'l'), l2: line(278, 131, 294, 131, 'l'), t2: label(270, 206, 'constellation', '', BIG), z2: label(270, 228, '不止 1 张', 'a') } },
  ],
  after: 5, at: { q33: 2 },
};
