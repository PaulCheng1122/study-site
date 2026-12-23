// 第 12 周 ②：数据集市、两大方法、维度建模
import { box, tile, text, label, code, arrow, line, each, tableOf } from '../../../assets/draw.js';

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
