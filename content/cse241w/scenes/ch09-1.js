// 第 9 章 ①：软件演化。例子一直是食堂点餐系统
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, vote } from './parts.js';

// ---- 软件为什么一定要改：5 个原因 ----
const app = (tone, t = '点餐系统') => ({ ap: tile(130, 116, 100, 56, t, tone, W) });
const why = (t, tone) => ({ yt: label(180, 210, t, tone, BIG) });
const FIVE = [['新需求', 'new requirements', 'a'], ['业务环境变了', 'business environment', 'a'], ['错误要修', 'errors', 'bad'], ['加了新设备', 'new equipment', 'a'], ['更快、更稳', 'performance, reliability', 'a']];
export const n01 = {
  cover: [3, '0 50 360 190'],
  frames: [
    { say: '用着用着，Aina 想要[a:新的东西]。', en: '[a:new requirements] **emerge**', draw: { u: disc(48, 144, 32, 'Aina', 'a'), g: arrow(84, 144, 126, 144, 'a'), gt: label(66, 96, '能不能预约？', 'a'), ...app(''), n: tile(250, 116, 96, 56, '+ 预约', 'a', { ...W, wait: 400 }), l: line(230, 144, 250, 144, 'a', { wait: 400 }), ...why('原因 1：新需求', 'a') } },
    { say: '出了[a:新规定]：菜单要写明会过敏的东西。系统得跟着改。', en: 'the [a:business environment] **changes**', draw: { r: tile(8, 116, 88, 56, '新规定', 'a', W), g: arrow(100, 144, 126, 144, 'a'), ...app(''), n: tile(250, 116, 100, 56, '花生饼\n含花生', 'a', { ...W, wait: 400 }), l: line(230, 144, 250, 144, 'a', { wait: 400 }), ...why('原因 2：业务环境变了', 'a') } },
    { say: '用的时候发现[bad:算错钱]，必须修。', en: '[bad:errors] must be **repaired**', draw: { ...app('bad'), p: tile(8, 116, 88, 56, '1 碗汤', '', W), g: arrow(100, 144, 126, 144, 'dim'), g2: arrow(234, 144, 254, 144, 'bad'), n: tile(260, 116, 88, 56, 'RM 20 ✕', 'bad', D), nt: label(304, 196, '应该是 RM 2', 'bad'), yt: label(150, 224, '原因 3：有错', 'bad', BIG) } },
    { say: '食堂买了[a:新的扫码机]，系统要能连上它。', en: '[a:new equipment] is added', draw: { ...app(''), c: tile(8, 60, 88, 44, '打印机', 'dim', W), c1: tile(8, 184, 88, 44, '收银机', 'dim', W), l0: line(96, 88, 130, 122, 'dim'), l1: line(96, 200, 130, 166, 'dim'), n: tile(260, 116, 88, 56, '扫码机\n（新）', 'a', { ...W, from: { x: 340, y: 60 } }), l: line(230, 144, 260, 144, 'a', { wait: 500 }), ...why('原因 4：新设备', 'a') } },
    { say: '中午人多，点一份要等 30 秒。要改得[a:更快、更稳]。', en: 'improve [a:performance or reliability]', draw: { ...each('q', seq(4), i => disc(22 + i * 27, 144, 11, '', 'dim')), ...app(''), g: arrow(234, 144, 258, 144, 'a'), n0: tile(264, 94, 86, 40, '30 秒', 'dim', W), n1: tile(264, 154, 86, 40, '3 秒', 'a', { ...W, wait: 400 }), ...why('原因 5：性能、可靠性', 'a') } },
    { say: '5 个原因里，只有[bad:一个]是“有错要修”。', en: 'only one of the five is about [bad:errors]', draw: { ...each('f', seq(5), i => tile(20, 32 + i * 48, 130, 38, FIVE[i][0], FIVE[i][2], W)), ...each('e', seq(5), i => text(166, 55 + i * 48, FIVE[i][1], FIVE[i][2])) } },
    { say: '所以写得再好，也[bad:躲不掉]要改。', en: 'software change is **inevitable**', draw: { a: tile(30, 76, 180, 50, '“写得好，就不用改”', 'bad', W), x: text(226, 106, '✕ 错', 'bad', BIG), b: tile(30, 166, 180, 50, '软件一定会改', 'ok', W), y: text(226, 184, '✓ 躲不掉', 'ok', BIG), ye: text(226, 206, 'inevitable', 'ok') } },
  ],
  after: 5, at: { 'q01.0': 1, 'q01.1': 3, q02: 6 },
};

// ---- 螺旋模型 ----
const CX = 180, CY = 150, STEP = 27, r0 = 14;
const at = (turn, deg) => { const r = r0 + STEP * (turn + deg / 360), a = (180 + deg) * Math.PI / 180; return [Math.round(r * Math.cos(a) * 10) / 10, Math.round(r * Math.sin(a) * 10) / 10]; };
const arc = (turn, q, tone) => ({ [`s${turn}${q}`]: poly(CX, CY, seq(10).map(k => at(turn, q * 90 + k * 10)), tone, { cls: 'open', open: true }) });
const spiral = tone => Object.assign({}, ...seq(3).flatMap(t => seq(4).map(q => { const c = tone(t, q); return c === null ? {} : arc(t, q, c); })));
const SPOT = [[8, 22, '规格', 'Specification', 'a'], [246, 22, '实现', 'Implementation', 'b'], [246, 240, '确认', 'Validation', 'l'], [8, 240, '运行', 'Operation', 'ok']];
const corner = on => Object.assign({}, ...SPOT.map(([x, y, zh, en, tone], i) => ({ [`k${i}`]: tile(x, y, 106, 42, `${zh}\n${en}`, on === null || on.includes(i) ? tone : 'dim', W) })));
const cross = { cv: line(180, 44, 180, 256, 'dim'), ch: line(74, 150, 286, 150, 'dim') };
const ver = (n, tone = 'ok') => each('v', seq(n), t => { const [x, y] = at(t, 360); return disc(CX + x, CY + y, 9, `${t + 1}`, tone); });
export const n03 = {
  cover: [4, '0 14 360 276'],
  frames: [
    { say: '从中间开始转。第 1 步，弄清[a:要改什么]。', en: '[a:Specification]', draw: { ...cross, ...corner([0]), ...spiral((t, q) => (t === 0 && q === 0 ? 'a' : null)) } },
    { say: '第 2 步，[b:动手改]。', en: '[b:Implementation]', draw: { ...cross, ...corner([1]), ...spiral((t, q) => (t || q > 1 ? null : q === 1 ? 'b' : 'dim')) } },
    { say: '第 3 步，[l:测]一测对不对。', en: '[l:Validation] comes right after implementation', draw: { ...cross, ...corner([2]), ...spiral((t, q) => (t || q > 2 ? null : q === 2 ? 'l' : 'dim')) } },
    { say: '第 4 步，[ok:上线]给人用。一圈转完，第 1 版出来了。', en: '[ok:Operation]', draw: { ...cross, ...corner([3]), ...spiral((t, q) => (t ? null : q === 3 ? 'ok' : 'dim')), ...ver(1) } },
    { say: '接着转。每转一圈，就出一个[ok:新版本]。', en: 'each turn gives a new [ok:release]', draw: { ...cross, ...corner(null), ...spiral((t, q) => SPOT[q][4]), ...ver(3) } },
    { say: '[ok:运行]时发现的新需要，就是[a:下一圈]的起点。', en: 'found in [ok:operation] → start the [a:next turn]', draw: { ...cross, ...corner([0, 3]), ...spiral((t, q) => (t === 0 && q === 3 ? 'ok' : t === 1 && q === 0 ? 'a' : t === 0 ? 'dim' : null)), ...ver(1), g: arrow(61, 234, 61, 70, 'a'), t: text(8, 146, '想要', 'a'), t2: text(8, 162, '预约', 'a') } },
    { say: '先[l:测好]，再[ok:上线]。这两步别写反。', en: '[l:Validation] is before [ok:Operation]', draw: { ...each('f', seq(4), i => tile(30, 34 + i * 60, 136, 42, `${SPOT[i][2]}\n${SPOT[i][3]}`, i > 1 ? SPOT[i][4] : 'dim', W)), ...each('g', seq(3), i => arrow(98, 78 + i * 60, 98, 91 + i * 60, 'dim')), a: text(186, 180, '先测对不对', 'l', BIG), b: text(186, 240, '再给人用', 'ok', BIG) } },
  ],
  after: 4, at: { 'q04.0': 2, 'q04.1': 4, q05: 4 },
};

// ---- 演化、服务、退役 ----
const LIFE = [['开发', 'Development', ''], ['演化', 'Evolution', 'ok'], ['服务', 'Servicing', 'b'], ['退役', 'Retirement', 'bad']], HIGH = [2, 3, 4, 5, 6, 7, 7, 7, 7, 7, 7, 7];
const life = on => ({ ...each('b', seq(12), i => { const p = Math.floor(i / 3); return tile(12 + i * 28 + p * 2, 210 - HIGH[i] * 20, 24, HIGH[i] * 20, '', on === null || on === p ? LIFE[p][2] : 'dim'); }), ...each('p', seq(4), i => label(52 + i * 86, 232, LIFE[i][0], on === null || on === i ? LIFE[i][2] : 'dim', BIG)), ...each('q', seq(4), i => label(52 + i * 86, 252, LIFE[i][1], on === null || on === i ? LIFE[i][2] : 'dim')), ax: line(8, 211, 352, 211, 'dim'), at: text(12, 50, '功能有多少', 'dim') });
const ask = (t, tone) => ({ u: disc(44, 140, 32, 'Aina', ''), q: label(74, 88, t, ''), g: arrow(80, 140, 128, 140, tone), s: box(134, 84, 140, 116, '点餐系统', tone) });
export const n05 = {
  cover: [0, '0 56 360 170'],
  frames: [
    { say: '软件的一生分 4 段。柱子越高，[l:功能]越多。', en: 'Development → Evolution → Servicing → Retirement', draw: life(null) },
    { say: '[ok:演化]：正在用。Aina 提的新需求，真的[ok:做出来]。', en: 'new requirements are **proposed and implemented**', draw: { ...ask('想要预约', 'ok'), a: tile(146, 112, 116, 32, '点餐', '', W), n: tile(146, 154, 116, 32, '+ 预约', 'ok', { ...W, wait: 400 }), t: text(286, 146, '做 ✓', 'ok', BIG) } },
    { say: '[b:服务]：还有用，但只修到能运行。[bad:不加新功能]。', en: 'keep it **operational**; **no new functionality**', draw: { ...ask('想要优惠券', 'b'), a: tile(146, 112, 116, 32, '修好打印 ✓', 'b', W), n: tile(146, 154, 116, 32, '优惠券 ✕', 'dim', W), t: text(286, 146, '只小修', 'b', BIG) } },
    { say: '[bad:退役]：可能还有人用，但没人改了。坏了自己[bad:绕开]。', en: '**may still be used**; users **work around** problems', draw: { ...ask('还在用', 'bad'), a: tile(146, 112, 116, 32, '打印坏了', 'bad', W), n: tile(146, 154, 116, 32, '没人修', 'dim', W), g2: arrow(204, 204, 204, 226, 'dim', { wait: 400 }), w: tile(120, 230, 168, 34, 'Aina 自己抄在纸上', '', { ...W, wait: 400 }), t: text(286, 146, '不改了', 'bad', BIG) } },
    { say: '分清前两个，只看一点：柱子还在不在[ok:长高]。', en: 'is **new functionality** still added?', draw: { ...life(1), ...each('b', [6, 7, 8], i => tile(16 + i * 28, 70, 24, 140, '', 'b')), g: arrow(98, 116, 166, 52, 'ok'), t: label(120, 64, '在加', 'ok', BIG), t2: label(222, 58, '不加了', 'b', BIG), p2: label(224, 232, '服务', 'b', BIG), q2: label(224, 252, 'Servicing', 'b') } },
    { say: '看词认。退役[bad:不等于]没人用。', en: 'match the **words** to the stage', draw: cue([['proposed and\nimplemented', '演化', 'evolution', 'ok'], ['no new\nfunctionality', '服务', 'servicing', 'b'], ['work around\nproblems', '退役', 'retirement', 'bad']], { w: 128 }) },
  ],
  after: 5, at: { 'q07.0': 2, 'q07.1': 3, 'q07.2': 1, q08: 2 },
};

// ---- 演化过程 5 步 ----
const PROC = [['有人要求改', 'Change requests', 'a'], ['会影响什么', 'Impact analysis', 'l'], ['放进哪一版', 'Release planning', 'b'], ['动手改', 'Change implementation', 'a'], ['发出新版', 'System release', 'ok']];
const MOD = ['点餐', '付款', '菜单', '打印'];
export const n08 = {
  cover: [1, '6 76 348 160'],
  frames: [
    { say: '第 1 步，有人[a:要求改]。Siti 想让学生自己选座位。', en: '[a:Change requests]', draw: { u: disc(66, 140, 38, 'Siti', 'a'), g: arrow(110, 140, 156, 140, 'a'), n: tile(162, 104, 150, 72, '改动单：\n点餐时能选座位', 'a', W) } },
    { say: '第 2 步，先算清楚：[l:影响]哪些模块？要花多少力气？', en: '[l:Impact analysis]: **affected** modules, **effort**, **feasible**?', draw: { n: tile(10, 116, 84, 48, '选座位', 'a', W), g: arrow(98, 140, 124, 140, 'l'), s: box(130, 84, 148, 120, '点餐系统', ''), ...each('m', seq(4), i => tile(142 + (i % 2) * 64, 110 + (i >> 1) * 44, 58, 36, MOD[i], i === 0 || i === 3 ? 'l' : 'dim', W)), t0: text(290, 114, '影响 2 块', 'l'), t1: text(290, 144, '要做 3 天', 'l'), t2: text(290, 174, '做得到 ✓', 'l') } },
    { say: '第 3 步，排[b:先后]，分到某一版里。', en: '[b:Release planning]: **prioritised**, assigned to a release', draw: { r0: box(24, 66, 146, 150, '2.4 版', 'b'), r1: box(190, 66, 146, 150, '2.5 版', 'dim'), a: tile(38, 98, 118, 38, '1 修好算错钱', '', W), n: tile(38, 148, 118, 38, '2 选座位', 'a', { ...W, from: { x: 38, y: 20 } }), c: tile(204, 98, 118, 38, '换颜色', 'dim', W) } },
    { say: '第 4 步，[a:动手]。改代码，也要改文档，还要测试。', en: '[a:Implementation]: code, **documentation**, testing', draw: { ...each('t', seq(3), i => tile(20 + i * 112, 100, 96, 70, ['改代码', '更新文档', '测试'][i], 'a', W)), ...each('k', seq(3), i => label(68 + i * 112, 200, '✓', 'ok', { ...BIG, wait: 300 + i * 300 })), l0: line(116, 135, 132, 135, 'dim'), l1: line(228, 135, 244, 135, 'dim') } },
    { say: '第 5 步，[ok:发出新版]。学生用上了。', en: '[ok:System release]', draw: { r: tile(40, 104, 110, 72, '2.4 版', 'ok', BIG), g: arrow(156, 140, 216, 140, 'ok'), ...each('u', seq(3), i => disc(252 + i * 40, 140, 18, '', 'ok')), t: label(292, 184, '学生', 'ok') } },
    { say: '五步走完，再回到第 1 步，来下一轮。', en: 'then the next **change requests**', draw: { ...each('f', seq(5), i => tile(56, 26 + i * 52, 126, 38, PROC[i][0], PROC[i][2], W)), ...each('e', seq(5), i => text(194, 49 + i * 52, PROC[i][1], PROC[i][2])), ...each('g', seq(4), i => arrow(119, 66 + i * 52, 119, 76 + i * 52, 'dim')), l0: line(56, 253, 26, 253, 'ok'), l1: line(26, 253, 26, 45, 'ok'), l2: arrow(26, 45, 52, 45, 'ok') } },
    { say: '[l:影响分析]在动手[bad:之前]。先算清，再决定做不做。', en: '[l:impact analysis] comes before **implementation**', draw: { a: tile(20, 88, 136, 50, '先算清影响和花费', 'l', W), g: arrow(162, 113, 194, 113, 'ok'), b: tile(200, 88, 136, 50, '再动手改', 'a', W), y: label(180, 70, '✓', 'ok', BIG), c: tile(20, 184, 136, 50, '先动手改', 'dim', W), g2: arrow(162, 209, 194, 209, 'bad'), d: tile(200, 184, 136, 50, '改完才算', 'dim', W), n: label(180, 166, '✕', 'bad', BIG) } },
  ],
  after: 5, at: { 'q11.0': 1, 'q11.1': 2, 'q11.2': 5, q12: 1 },
};

// ---- 什么时候可以紧急改 ----
const hurry = (what, more) => ({ s: box(24, 76, 176, 128, '点餐系统', 'bad'), w: tile(38, 112, 148, 66, what, 'bad', W), g: arrow(206, 140, 244, 140, 'b'), f: tile(250, 112, 96, 56, '马上改', 'b', BIG), ...more });
export const n11 = {
  cover: [0, '6 60 348 150'],
  frames: [
    { say: '平常要一步步走完。[b:紧急]时，可以先跳过几步去改。', en: 'without going through **all stages**', draw: { ...each('f', seq(5), i => tile(8 + i * 70, 140, 62, 46, ['有人\n要求', '影响\n分析', '发布\n计划', '动手\n改', '发出\n新版'][i], i === 1 || i === 2 ? 'dim' : 'b', W)), j0: line(39, 136, 39, 92, 'b'), j1: line(39, 92, 249, 92, 'b'), j2: arrow(249, 92, 249, 136, 'b'), jt: label(144, 80, '紧急改', 'b', BIG), t: label(144, 210, '这两步先不走', 'dim') } },
    { say: '第 1 种：[bad:严重故障]。付款全失败，一份饭也卖不出。', en: '**serious fault**: no **normal operation**', draw: hurry('付款失败 ✕\n付款失败 ✕', { t: label(180, 236, '不修好，就没法正常运行', 'bad', BIG) }) },
    { say: '第 2 种：[bad:环境变了]。操作系统一升级，打印机不动了。', en: 'the **environment** changes: **unexpected effects**', draw: { ...hurry('打印机没反应', {}), o: tile(38, 218, 148, 40, '操作系统升级了', 'b', W), g0: arrow(112, 214, 112, 184, 'b') } },
    { say: '第 3 种：[bad:业务很急]。隔壁食堂今天推出了送餐。', en: 'a **business change** needs a **very rapid response**', draw: { ...hurry('还没有送餐', {}), o: tile(38, 218, 148, 40, '隔壁：今天起送餐！', 'b', W), g0: arrow(112, 214, 112, 184, 'b') } },
    { say: '紧急不是[bad:不用测]，只是没走完全部步骤。', en: 'not all stages ≠ **no testing**', draw: { a: tile(20, 78, 150, 56, '没走完全部步骤', 'ok', W), y: label(95, 164, '✓ 是这个意思', 'ok', BIG), b: tile(190, 78, 150, 56, '不用测、不用管', 'bad', W), n: label(265, 164, '✕ 不是', 'bad', BIG), l: line(180, 60, 180, 190, 'dim') } },
    { say: '三种情况，看词认。', en: 'match the **words** to the reason', draw: cue([['normal operation\nstops', '严重故障', 'serious system fault', 'bad'], ['unexpected\neffects', '环境变了', 'environment change', 'b'], ['very rapid\nresponse', '业务很急', 'business change', 'a']], { w: 132 }) },
  ],
  after: 5, at: { 'q15.0': 2, 'q15.1': 3 },
};

// ---- Lehman 定律 ①：会变差的 4 条 ----
const NODE = [[60, 80], [170, 60], [280, 90], [70, 180], [180, 200], [290, 180]];
const net = (links, tone) => ({ ...each('k', links.map((_, i) => i), i => { const [a, b] = links[i]; return line(NODE[a][0], NODE[a][1], NODE[b][0], NODE[b][1], tone); }), ...each('o', seq(6), i => tile(NODE[i][0] - 30, NODE[i][1] - 17, 60, 34, ['点餐', '菜单', '付款', '座位', '打印', '会员'][i], tone, W)) });
const NEAT = [[0, 1], [1, 2], [0, 3], [1, 4], [2, 5]], MESS = [...NEAT, [0, 4], [0, 5], [1, 3], [1, 5], [2, 3], [2, 4], [3, 4], [4, 5], [0, 2], [3, 5]];
const bars = (hs, tone, names) => ({ ...each('b', seq(hs.length), i => tile(40 + i * 100, 210 - hs[i], 60, hs[i], '', tone(i), { wait: i * 200 })), ...each('bn', seq(hs.length), i => label(70 + i * 100, 230, names[i], 'dim')), ax: line(24, 211, 336, 211, 'dim') });
const YEAR = ['第 1 年', '第 3 年', '第 5 年'];
export const n14 = {
  cover: [1, '6 34 348 194'],
  frames: [
    { say: '点餐系统五年[bad:没改过]。它越来越[bad:没用]。', en: '[a:Continuing change]: or it becomes **less useful**', draw: { ...bars([140, 86, 30], i => ['a', 'a', 'bad'][i], YEAR), t: text(24, 52, '还有多少用处', 'a', BIG) } },
    { say: '改了很多次，零件之间的线越缠越[b:乱]。', en: '[b:Increasing complexity]: the **structure**', draw: { ...net(MESS, 'b'), t: label(180, 250, '改一处，动一大片', 'b', BIG) } },
    { say: '想让它变简单，要另外[ok:花力气]整理。', en: '**extra resources** to **simplify** it', draw: { ...net(NEAT, 'ok'), t: label(180, 250, '花了时间整理以后', 'ok', BIG) } },
    { say: '[l:功能]要一直增加，用户才会[l:满意]。', en: '[l:Continuing growth]: **functionality**, **satisfied**', draw: { ...bars([50, 95, 140], () => 'l', YEAR), t: text(24, 52, '功能有多少', 'l', BIG), t2: text(24, 72, '不加了，用户就不满意', 'dim') } },
    { say: '周围的[bad:环境]变了，它不跟着变，[bad:质量]就下降。', en: '[bad:Declining quality]: not **adapted** to its **environment**', draw: { e: box(20, 60, 150, 150, '周围', 'b'), e0: tile(34, 92, 122, 36, '新手机', 'b', W), e1: tile(34, 142, 122, 36, '新规定', 'b', W), s: tile(230, 74, 110, 50, '五年前的\n点餐系统', '', W), g: arrow(174, 110, 226, 100, 'dim'), x: label(200, 90, '没跟上', 'bad'), d: arrow(285, 130, 285, 172, 'bad'), q: tile(230, 178, 110, 36, '质量 ↓', 'bad', BIG) } },
    { say: '容易混的三条：看它说的是[a:有用]、[l:功能]，还是[bad:质量]。', en: '[a:useful], [l:functionality] or [bad:quality]?', draw: { ...each('c', seq(3), i => tile(8 + i * 118, 74, 108, 56, ['还有没有用', '功能够不够', '质量好不好'][i], ['a', 'l', 'bad'][i], W)), ...each('g', seq(3), i => arrow(62 + i * 118, 134, 62 + i * 118, 164, 'dim')), ...each('n', seq(3), i => label(62 + i * 118, 184, ['持续变化', '持续增长', '质量下降'][i], ['a', 'l', 'bad'][i], BIG)), ...each('e', seq(3), i => label(62 + i * 118, 204, ['change', 'growth', 'quality'][i], ['a', 'l', 'bad'][i])) } },
    { say: '先在题干里找这几个词。', en: 'match the **words** to the law', draw: cue([['less useful', '持续变化', 'continuing change', 'a'], ['structure,\nmore complex', '复杂度增加', 'increasing complexity', 'b'], ['functionality,\nsatisfied', '持续增长', 'continuing growth', 'l'], ['quality goes\ndown', '质量下降', 'declining quality', 'bad']], { w: 128 }) },
  ],
  after: 6, at: { 'q18.0': 1, 'q18.1': 3, 'q18.2': 0, q19: 1 },
};

// ---- 遗留系统四象限 ----
const CELL = [['再工程\nre-engineer', 'b', 58, 36], ['照常维护\nnormal maintenance', 'ok', 208, 36], ['扔掉\nscrap', 'bad', 58, 146], ['换现成的、扔掉，\n或接着维护', 'l', 208, 146]];
const grid = (on, words = true) => ({
  hv: tile(8, 36, 42, 102, '价值\n高', on.some(i => i < 2) ? 'a' : 'dim', W), lv: tile(8, 146, 42, 102, '价值\n低', on.some(i => i > 1) ? 'a' : 'dim', W),
  lq: label(129, 268, '质量低 low', on.some(i => i % 2 === 0) ? 'a' : 'dim', BIG), hq: label(279, 268, '质量高 high', on.some(i => i % 2) ? 'a' : 'dim', BIG),
  ...each('c', seq(4), i => tile(CELL[i][2], CELL[i][3], 142, 102, words && on.includes(i) ? CELL[i][0] : '', on.includes(i) ? CELL[i][1] : 'dim', W)),
});
const NONE = { ...grid([0, 1, 2, 3], false), ...each('c', seq(4), i => tile(CELL[i][2], CELL[i][3], 142, 102, '', '', W)) };
export const n22 = {
  cover: [7, '0 28 360 226'],
  frames: [
    { say: '一个老系统，留还是扔？先问：它[a:重不重要]？', en: 'high or low [a:business value]?', draw: { ...NONE, ...grid([], false), hv: NONE.hv, lv: NONE.lv, ...each('c', seq(4), i => tile(CELL[i][2], CELL[i][3], 142, 102, i < 2 ? '重要' : '不重要', i < 2 ? 'a' : '', W)) } },
    { say: '再问：它[a:好不好]？又慢又老，就是质量低。', en: 'high or low [a:quality]?', draw: { ...NONE, hv: { ...NONE.hv, tone: 'dim' }, lv: { ...NONE.lv, tone: 'dim' }, ...each('c', seq(4), i => tile(CELL[i][2], CELL[i][3], 142, 102, i % 2 ? '好' : '又慢又老', i % 2 ? 'a' : '', W)) } },
    { say: '重要，但质量低：[b:再工程]。有合适的，也可以换掉。', en: '[b:re-engineer], or replace if a suitable system exists', draw: grid([0]) },
    { say: '重要，质量也好：[ok:照常维护]。', en: 'continue **normal maintenance**', draw: grid([1]) },
    { say: '不重要，质量又低：[bad:扔掉]。', en: '[bad:scrap] it', draw: grid([2]) },
    { say: '不重要，但质量好：[l:换现成的]、扔掉，或接着维护。', en: '**COTS**: ready-made software you can buy', draw: grid([3]) },
    { say: '题干只说[bad:又慢又老]，还不够。接着找：重不重要？', en: 'low quality: [b:re-engineer] or [bad:scrap]?', draw: { ...grid([0, 2]), c1: tile(208, 36, 142, 102, '', 'dim', W), c3: tile(208, 146, 142, 102, '', 'dim', W), g0: text(222, 92, '← 如果重要', 'b', BIG), g1: text(222, 202, '← 如果不重要', 'bad', BIG) } },
    { say: '先看价值，再看质量，四格各有办法。', en: '**business value** first, then **quality**', draw: grid([0, 1, 2, 3]) },
  ],
  after: 7, at: { 'q27.0': 2, 'q27.1': 4, 'q27.2': 3, q28: 4 },
};

// ---- 演化为什么重要 ----
const worth = more => ({ ax: line(24, 220, 340, 220, 'dim'), ay: line(24, 60, 24, 220, 'dim'), at: text(34, 64, '对食堂值多少', 'dim', BIG), ...more });
export const n02 = {
  cover: [2, '16 50 330 176'],
  frames: [
    { say: '食堂天天靠点餐系统做生意。它是[a:关键的资产]。', en: '[a:critical business assets]', draw: { b: box(16, 52, 328, 176, 'Siti 的食堂，靠这些赚钱', ''), k0: tile(34, 100, 88, 96, '厨房', '', BIG), k1: tile(136, 100, 88, 96, '桌椅', '', BIG), k2: tile(238, 100, 88, 96, '点餐系统', 'a', BIG) } },
    { say: '一直不改，它就越来越[bad:不值钱]。', en: 'no changes → it loses its [bad:value]', draw: worth({ v: line(40, 96, 320, 200, 'bad'), ...each('d', seq(4), i => disc(40 + i * 93, 96 + i * 34.6, 8, '', 'bad', { wait: i * 200 })), t: text(214, 124, '五年没动过', 'bad', BIG) }) },
    { say: '不断[ok:修改、更新]，才[ok:保得住]它的价值。', en: '[ok:changed and updated] → **maintain their value**', draw: worth({ ...each('u', seq(4), i => line(40 + i * 72, 100, 100 + i * 72, 130, 'dim')), ...each('w', seq(4), i => line(100 + i * 72, 130, 112 + i * 72, 100, 'ok')), ...each('d', seq(4), i => disc(106 + i * 72, 154, 13, '改', 'ok', { wait: i * 250 })), t: label(180, 200, '每改一次，又跟上了', 'ok', BIG) }) },
    { say: '所以公司舍得[l:一直花钱]改它。', en: 'businesses keep [l:investing] in changes', draw: { ...each('y', seq(3), i => tile(14, 64 + i * 58, 80, 44, ['第 1 年', '第 2 年', '第 3 年'][i], '', W)), ...each('c', seq(3), i => tile(104, 64 + i * 58, 92, 44, '花钱改', 'l', { ...W, wait: i * 250 })), ...each('g', seq(3), i => arrow(202, 86 + i * 58, 244, [126, 144, 162][i], 'l', { wait: i * 250 })), s: tile(250, 106, 98, 76, '点餐系统\n还值钱', 'ok', W) } },
    { say: '问“为了什么”，选[ok:保住价值]。', en: 'to [ok:maintain the value]', draw: vote([['保住这份资产的价值\nmaintain the value', true], ['为了重新写一遍\nrewrite it', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4,
};

// ---- 螺旋模型：每一步做什么 ----
const STG = [['规格', 'a'], ['实现', 'b'], ['确认', 'l'], ['运行', 'ok']];
const strip = (on, more) => ({ ...each('st', seq(4), i => tile(10 + i * 88, 24, 74, 34, STG[i][0], on === null || on === i ? STG[i][1] : 'dim', BIG)), ...each('sg', seq(3), i => arrow(86 + i * 88, 41, 96 + i * 88, 41, 'dim')), ...more });
export const n04 = {
  cover: [2, '6 16 348 236'],
  frames: [
    { say: '[a:规格]：找出[a:需求]，分析[a:要改哪里]。', en: '[a:Specification]: **requirements**, analyse changes', draw: strip(0, { u: disc(44, 156, 32, 'Aina', 'a'), q: tile(84, 134, 96, 44, '“想要预约”', 'a', W), g: arrow(184, 156, 206, 156, 'a'), b: box(212, 88, 136, 140, '要改哪里？', ''), ...each('m', seq(4), i => tile(222 + (i % 2) * 60, 118 + (i >> 1) * 50, 54, 40, MOD[i], i === 0 || i === 2 ? 'a' : 'dim', W)) }) },
    { say: '[b:实现]：加功能，修 bug，更新代码和数据库。', en: '[b:Implementation]: add **features**, fix **bugs**', draw: strip(1, { ...each('k', seq(3), i => tile(24, 84 + i * 58, 190, 46, ['加功能：能预约', '修 bug：小票印重了', '数据库：多一张预约表'][i], 'b', { ...W, wait: i * 250 })), ...each('g', seq(3), i => arrow(220, 107 + i * 58, 256, [146, 165, 184][i], 'b', { wait: i * 250 })), s: tile(262, 126, 88, 78, '点餐\n系统', '', BIG) }) },
    { say: '[l:确认]：测试、[l:回归测试]，再让用户[l:验收]。', en: '[l:Validation]: testing, **regression testing**, **user acceptance**', draw: strip(2, { ...each('k', seq(3), i => tile(14, 84 + i * 58, 118, 46, ['测试\ntesting', '回归测试\nregression', '用户验收\nacceptance'][i], 'l', W)), ...each('g', seq(3), i => arrow(138, 107 + i * 58, 166, 107 + i * 58, 'dim')), ...each('r', seq(3), i => tile(172, 84 + i * 58, 176, 46, ['预约，能用 ✓', '点餐、付款，没坏 ✓', 'Siti：“可以，收下”'][i], 'ok', { ...W, wait: 200 + i * 250 })) }) },
    { say: '[ok:运行]：给真的用户用，听反馈，发现[a:新的需要]。', en: '[ok:Operation]: **real users**, gather **feedback**', draw: strip(3, { s: tile(10, 128, 88, 72, '新版\n上线了', 'ok', BIG), ...each('g', seq(3), i => arrow(104, 164, 140, 104 + i * 60, 'ok')), ...each('u', seq(3), i => disc(164, 104 + i * 60, 22, '', 'ok')), ...each('q', seq(3), i => tile(196, 82 + i * 60, 152, 44, ['“快多了”', '“字太小”', '“想提前一天订”'][i], ['ok', 'ok', 'a'][i], { ...W, wait: 200 + i * 250 })) }) },
    { say: '“收反馈”像在找需求，其实在[ok:运行]：上线了才收得到。', en: 'gather **feedback** → [ok:Operation]', draw: strip(3, { q: label(180, 104, '“收集用户反馈”，是哪一步？', '', BIG), a: tile(24, 130, 210, 46, '运行  Operation', 'ok', W), am: label(280, 159, '✓', 'ok', BIG), b: tile(24, 192, 210, 46, '规格  Specification', 'dim', W), bm: label(280, 221, '✕', 'bad', BIG) }) },
    { say: '这个模型，适合[l:同一家公司]从头管到尾的软件。', en: 'the [l:same company] does every stage', draw: strip(null, { b: box(4, 10, 352, 92, '', 'l'), t: label(180, 90, '都是同一家公司做', 'l', BIG), c: tile(40, 150, 280, 50, '专门给一个客户做的定制软件', 'dim', W), ct: label(180, 226, '一般走别的模型', 'dim', BIG) }) },
    { say: '看到一个动作，认出是哪一步。', en: 'match the **activity** to the stage', draw: cue([['analyse changes', '规格', 'Specification', 'a'], ['fix bugs', '实现', 'Implementation', 'b'], ['regression\ntesting', '确认', 'Validation', 'l'], ['user feedback', '运行', 'Operation', 'ok']], { w: 128 }) },
  ],
  after: 6, at: { 'q06.0': 4, 'q06.1': 2 },
};

// ---- 演化过程看哪 3 样 ----
export const n06 = {
  cover: [2, '8 40 344 200'],
  frames: [
    { say: '[bad:没有]一套标准的过程，适合所有软件。', en: 'there is [bad:no standard process] for all', draw: { p: tile(14, 112, 112, 60, '同一套\n演化过程', '', BIG), ...each('g', seq(3), i => arrow(132, 142, 186, 84 + i * 58, 'dim')), ...each('k', seq(3), i => tile(192, 62 + i * 58, 112, 44, ['飞机控制系统', '手机 app', '三十年的老系统'][i], '', W)), ...each('x', seq(3), i => label(330, 90 + i * 58, '✕', 'bad', { ...BIG, wait: i * 200 })) } },
    { say: '看第 1 样，[a:是什么软件]。飞机的不能随便更新。', en: '[a:type of software]: is it **safety-critical**?', draw: { a: box(10, 50, 164, 180, '手机 app', 'ok'), ...each('u', seq(3), i => tile(24, 82 + i * 48, 136, 38, ['周一：更新了', '周三：又更新了', '周五：再更新'][i], 'ok', { ...W, wait: i * 200 })), b: box(186, 50, 164, 180, '飞机控制系统', 'bad'), c0: tile(200, 82, 136, 38, '周一：想更新', '', W), c1: tile(200, 130, 136, 86, '不能随便更新\n出错会出人命', 'bad', { ...W, wait: 400 }) } },
    { say: '第 2 样，[b:当初怎么开发的]。瀑布很[bad:死板]，文档多，难改。', en: '[b:waterfall] is [bad:rigid], so change is hard', draw: { ...each('k', seq(4), i => tile(12 + i * 62, 50 + i * 46, 80, 38, ['需求', '设计', '写代码', '测试'][i], i < 3 ? 'bad' : 'b', W)), ...each('d', seq(4), i => tile(98 + i * 62, 54 + i * 46, 50, 30, '文档', i < 3 ? 'bad' : 'dim', W)), t0: text(14, 204, '想改一处需求，', 'bad', BIG), t1: text(14, 226, '后面跟着改', 'bad', BIG) } },
    { say: '用[b:敏捷]做的，[ok:一直在改]，再改也顺手。', en: 'in [b:agile], evolution is [ok:continuous]', draw: { ...each('k', seq(5), i => tile(10 + i * 70, 118, 58, 56, `第 ${i + 1} 周\n改一点`, i < 4 ? 'b' : 'ok', { ...W, wait: i * 200 })), ...each('g', seq(4), i => arrow(69 + i * 70, 146, 79 + i * 70, 146, 'dim')), t: label(180, 214, '本来就每周都改', 'ok', BIG) } },
    { say: '第 3 样，[l:人会什么]。老语言 COBOL，会的人很少。', en: '[l:skills and experience] of the people', draw: { ...each('p', seq(10), i => disc(48 + (i % 5) * 66, 96 + Math.floor(i / 5) * 66, 24, i === 7 ? '会' : '不会', i === 7 ? 'l' : 'dim')), t: label(180, 228, '10 个人里，只有 1 个会', 'l', BIG) } },
    { say: '就看这 3 样。[bad:标准过程]，一看到就别选。', en: '**type**, **process**, **skills**', draw: vote([['什么软件  type of software', true], ['怎么开发的  development process', true], ['人会什么  skills and experience', true], ['都用一套标准过程  standard process', false]], { y: 44, gap: 54, h: 42 }) },
  ],
  after: 5,
};

// ---- 改动从哪来，到哪去 ----
const LOOP = [['找出要改什么', 'identification', 'a', 110, 26], ['改动建议', 'change proposals', 'l', 212, 122], ['演化过程', 'evolution process', 'b', 110, 218], ['新系统', 'new system', 'ok', 8, 122]];
const loop = on => ({ ...each('l', seq(4), i => tile(LOOP[i][3], LOOP[i][4], 140, 50, `${LOOP[i][0]}\n${LOOP[i][1]}`, on(i), W)), h0: arrow(254, 60, 284, 116, 'dim'), h1: arrow(284, 178, 254, 234, 'dim'), h2: arrow(106, 234, 76, 178, 'dim'), h3: arrow(76, 116, 106, 60, 'dim') });
export const n07 = {
  cover: [4, '4 20 352 254'],
  frames: [
    { say: '改动从哪来？[a:用户反馈]、[a:bug 报告]、[a:新法规]。', en: '**user feedback, bug reports**, new regulations', draw: { ...each('k', seq(3), i => tile(14, 62 + i * 60, 178, 46, ['Aina：“想预约”', '报告：小票印重了', '新法规：要写过敏的东西'][i], 'a', { ...W, wait: i * 250 })), ...each('g', seq(3), i => arrow(198, 85 + i * 60, 232, [126, 145, 164][i], 'a')), s: tile(238, 108, 112, 74, '找出\n要改什么', 'a', BIG) } },
    { say: '写成[l:改动建议]：改什么、为什么、好处、急不急。', en: '[l:change proposal]: reason, benefits, **priority**', draw: { b: box(40, 44, 280, 206, '改动建议', 'l'), ...each('k', seq(4), i => tile(54, 74 + i * 42, 86, 36, ['改什么', '为什么', '好处', '急不急'][i], 'l', W)), ...each('v', seq(4), i => tile(146, 74 + i * 42, 160, 36, ['加上预约', '中午排队太久', '每人少等 10 分钟', '急，下个月要'][i], '', { ...W, wait: i * 200 })) } },
    { say: '走一遍[b:演化过程]：分析，改，测，部署。', en: '[b:software evolution process]', draw: { n: tile(110, 44, 140, 44, '建议：加上预约', 'l', W), g: arrow(180, 92, 180, 118, 'dim'), ...each('k', seq(4), i => tile(10 + i * 88, 126, 74, 60, ['分析', '改', '测', '部署'][i], 'b', { ...BIG, wait: i * 200 })), ...each('a', seq(3), i => arrow(86 + i * 88, 156, 96 + i * 88, 156, 'b')) } },
    { say: '[ok:新系统]上线，它就是下一次改动的[ok:基准]。', en: 'the new system becomes the [ok:baseline]', draw: { a: tile(10, 110, 84, 64, '2.4 版', 'dim', BIG), g0: arrow(100, 142, 130, 142, 'b'), b: tile(136, 100, 92, 84, '2.5 版\n新系统', 'ok', BIG), g1: arrow(234, 142, 264, 142, 'dim', { wait: 400 }), c: tile(270, 110, 80, 64, '2.6 版', '', { ...BIG, wait: 400 }), t: label(182, 216, '下一次，从 2.5 版改起', 'ok', BIG) } },
    { say: '这四步连起来，是[l:一个圈]。', en: 'the processes are [l:cyclical]', draw: loop(i => LOOP[i][2]) },
    { say: '只要还在用，就一直转，[bad:不是]走到头就完。', en: 'until the system is **retired**', draw: { a0: tile(14, 78, 70, 42, '找', 'dim', BIG), a1: tile(104, 78, 70, 42, '改', 'dim', BIG), a2: tile(194, 78, 70, 42, '完', 'dim', BIG), g0: arrow(86, 99, 100, 99, 'dim'), g1: arrow(176, 99, 190, 99, 'dim'), am: label(316, 106, '✕', 'bad', BIG), l: line(14, 148, 346, 148, 'dim'), b0: tile(14, 182, 70, 42, '找', 'a', BIG), b1: tile(104, 182, 70, 42, '改', 'b', BIG), b2: tile(194, 182, 70, 42, '新系统', 'ok', BIG), g2: arrow(86, 203, 100, 203, 'dim'), g3: arrow(176, 203, 190, 203, 'dim'), r0: line(229, 228, 229, 250, 'ok'), r1: line(229, 250, 49, 250, 'ok'), r2: arrow(49, 250, 49, 228, 'ok'), bm: label(316, 210, '✓', 'ok', BIG) } },
  ],
  after: 4, at: { q10: 3 },
};

// ---- 改动分 3 类 ----
export const n09 = {
  cover: [2, '6 70 348 150'],
  frames: [
    { say: '[bad:修错]：东西[bad:做错了]，把它修对。', en: '[bad:fault repair]: something is **wrong**', draw: { a: tile(14, 110, 96, 64, '2 碗面\n每碗 RM 5', '', W), g0: arrow(114, 142, 134, 142, 'dim'), s: tile(140, 110, 80, 64, '点餐\n系统', '', BIG), g1: arrow(224, 124, 246, 104, 'bad'), g2: arrow(224, 160, 246, 184, 'ok', { wait: 400 }), x: tile(252, 78, 98, 48, 'RM 15 ✕', 'bad', D), y: tile(252, 162, 98, 48, 'RM 10 ✓', 'ok', { ...D, wait: 400 }), t: label(301, 234, '修好以后', 'ok') } },
    { say: '[b:适应新平台]：[b:操作系统、硬件]换了，软件跟着改。', en: '[b:platform adaptation]: new **hardware** or **operating system**', draw: { s: tile(100, 58, 160, 54, '点餐系统：改到能用', 'b', W), g: arrow(180, 136, 180, 116, 'b'), o0: tile(20, 142, 140, 46, '旧的操作系统', 'dim', W), o1: tile(200, 142, 140, 46, '新的操作系统', 'b', { ...W, wait: 250 }), h0: tile(20, 198, 140, 46, '旧的平板', 'dim', W), h1: tile(200, 198, 140, 46, '新的平板', 'b', { ...W, wait: 250 }), g0: arrow(164, 165, 194, 165, 'dim'), g1: arrow(164, 221, 194, 221, 'dim') } },
    { say: '[ok:增强系统]：加上以前没有的[ok:新功能]。', en: '[ok:system enhancement]: **new functionality**', draw: { b: box(20, 70, 200, 150, '点餐系统', ''), k0: tile(34, 104, 82, 42, '点餐', '', W), k1: tile(124, 104, 82, 42, '付款', '', W), k2: tile(34, 158, 82, 42, '打印', '', W), k3: tile(124, 158, 82, 42, '+ 预约', 'ok', { ...W, from: { x: 270, y: 158 } }), t: text(236, 130, '以前没有的', 'ok', BIG) } },
    { say: '走一遍：算错钱，查出折扣的公式写错，马上发[bad:补丁]。', en: '[bad:fault repair] → an urgent **patch**', draw: { ...each('k', seq(4), i => tile(60, 40 + i * 58, 240, 42, ['总价不对', '查原因：折扣的公式写错了', '归类：修错 fault repair', '马上发一个补丁'][i], ['', 'l', 'bad', 'ok'][i], { ...W, wait: i * 250 })), ...each('g', seq(3), i => arrow(180, 85 + i * 58, 180, 95 + i * 58, 'dim')) } },
    { say: '分类看[l:为什么改]，[bad:不看]急不急。', en: 'ask [l:why], not how **urgent**', draw: { ...each('k', seq(2), i => tile(14, 76 + i * 76, 178, 54, ['算错钱：很急', '小票有错字：不急'][i], '', BIG)), ...each('g', seq(2), i => arrow(198, 103 + i * 76, 232, 103 + i * 76, 'bad')), ...each('r', seq(2), i => tile(238, 76 + i * 76, 110, 54, '修错\nfault repair', 'bad', W)), t: label(180, 244, '都是做错了，所以同一类', 'bad', BIG) } },
    { say: '三类，看词认。', en: '**3** types of change', draw: cue([['something\nis wrong', '修错', 'fault repair', 'bad'], ['new hardware\nor OS', '适应新平台', 'platform adaptation', 'b'], ['new\nfunctionality', '增强系统', 'system enhancement', 'ok']], { w: 122 }) },
  ],
  after: 5, at: { 'q13.0': 1, 'q13.1': 2 },
};

// ---- 实现改动，先看懂程序 ----
const FLOW = [['要改的东西', 'Proposed changes', ''], ['弄清改什么、为什么', 'Requirements analysis', 'a'], ['更新需求文档', 'Requirements updating', 'b'], ['改系统', 'Software development', 'ok']];
const know = (hot, tone, more) => { const m = net(NEAT, 'dim'); hot.forEach(i => { m[`o${i}`] = { ...m[`o${i}`], tone }; }); return { ...m, ...more }; };
export const n10 = {
  cover: [2, '20 30 320 200'],
  frames: [
    { say: '实现改动，也是[a:一小轮开发]。', en: 'Proposed changes → … → **Software development**', draw: { ...each('f', seq(4), i => tile(14, 34 + i * 60, 156, 42, FLOW[i][0], FLOW[i][2], W)), ...each('e', seq(4), i => text(184, 59 + i * 60, FLOW[i][1], FLOW[i][2])), ...each('g', seq(3), i => arrow(92, 79 + i * 60, 92, 91 + i * 60, 'dim')) } },
    { say: '当初是 Raj 写的，人已经走了。Wei 接手，先得[l:看懂]。', en: 'the **original developers** do not make the change', draw: { u0: disc(46, 104, 30, 'Raj', 'dim'), t0: label(46, 158, '走了', 'dim', BIG), s: box(100, 66, 156, 150, '点餐系统', ''), ...each('k', seq(4), i => line(118, 104 + i * 26, [220, 196, 232, 180][i], 104 + i * 26, 'dim')), u1: disc(314, 140, 32, 'Wei', 'l'), g: arrow(278, 140, 260, 140, 'l'), t1: label(306, 200, '这写的', 'l', BIG), t2: label(306, 222, '是什么？', 'l', BIG) } },
    { say: '要弄懂 3 样。第 1，它是[a:怎么组成的]。', en: 'how it is [a:structured]', draw: { ...net(NEAT, 'a'), t: label(180, 252, '有哪几块，谁连着谁', 'a', BIG) } },
    { say: '第 2，它[b:怎么实现功能]。', en: 'how it [b:delivers functionality]', draw: { h: tile(100, 40, 160, 44, '功能：买一份饭', 'b', BIG), g: arrow(180, 90, 180, 112, 'dim'), ...each('k', seq(4), i => tile(10 + i * 88, 120, 74, 56, ['点餐', '付款', '厨房', '打印'][i], 'b', { ...W, wait: i * 250 })), ...each('a', seq(3), i => arrow(86 + i * 88, 148, 96 + i * 88, 148, 'b', { wait: i * 250 })), t: label(180, 218, '走过哪几块，做了什么', 'b', BIG) } },
    { say: '第 3，改了以后，[bad:会影响哪里]。', en: 'what the change may [bad:affect]', draw: know([0, 1, 3], 'bad', { k0: line(60, 80, 170, 60, 'bad'), k2: line(60, 80, 70, 180, 'bad'), t: label(180, 252, '改“点餐”，连着的两块要小心', 'bad', BIG) }) },
    { say: '第一阶段是[ok:看懂程序]，[bad:不是]写代码。', en: 'first: [ok:program understanding]', draw: vote([['先看懂程序\nprogram understanding', true], ['一来就写代码\nstart coding', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5,
};

// ---- 紧急修复的 4 步 ----
const NORM = ['有人\n要求', '影响\n分析', '发布\n计划', '动手\n改', '发出\n新版'], QUICK = ['有人\n要求', '查\n代码', '改\n代码', '交出\n系统'];
const src = (v, tone, more) => ({ b: box(16, 48, 200, 180, '源代码', ''), ...each('c', seq(4), i => tile(30, 78 + i * 36, 172, 30, ['打开屏幕()', '读订单()', v, '显示订单()'][i], i === 2 ? tone : 'dim', W)), ...more });
export const n12 = {
  cover: [5, '4 40 352 200'],
  frames: [
    { say: '第 1 步，[bad:出事了]：厨房屏幕全黑，看不到订单。', en: '[bad:Change requests]', draw: { b: tile(24, 74, 170, 124, '', 'bad', BIG), bt: label(109, 142, '全黑', 'bad', BIG), t: label(109, 224, '厨房的屏幕', '', BIG), u: disc(300, 112, 32, 'Siti', 'bad'), q: label(290, 172, '“快来修！”', 'bad', BIG), g: arrow(262, 124, 204, 136, 'bad') } },
    { say: '第 2 步，[l:查代码]，找到坏的那一行。', en: '[l:Analyze source code]', draw: src('亮度 = 0', 'l', { g: arrow(262, 165, 208, 165, 'l'), t: text(268, 160, '就是', 'l', BIG), t1: text(268, 182, '这一行', 'l', BIG) }) },
    { say: '第 3 步，[a:直接改代码]。', en: '[a:Modify source code]', draw: src('亮度 = 80', 'a', { u: disc(298, 165, 30, 'Raj', 'a'), g: arrow(262, 165, 208, 165, 'a') }) },
    { say: '第 4 步，[ok:交出改好的系统]。', en: '[ok:Deliver modified system]', draw: { b: box(24, 74, 170, 124, '厨房的屏幕', 'ok'), k0: tile(38, 104, 142, 36, '鸡饭 2 份', 'ok', { ...W, wait: 200 }), k1: tile(38, 148, 142, 36, '面 1 碗', 'ok', { ...W, wait: 400 }), t: text(214, 142, '看得到了 ✓', 'ok', BIG) } },
    { say: '先解决眼前的事，[bad:没改]需求和设计文档。', en: 'only the **source code** is changed', draw: { ...each('k', seq(3), i => tile(34, 62 + i * 60, 150, 46, ['源代码', '需求文档', '设计文档'][i], i ? 'dim' : 'ok', BIG)), ...each('t', seq(3), i => text(204, 90 + i * 60, ['改了 ✓', '没动', '没动'][i], i ? 'bad' : 'ok', BIG)) } },
    { say: '和平常比，[bad:少了]影响分析、发布计划。', en: 'no **impact analysis**, no **release planning**', draw: { a: text(10, 58, '平常', '', BIG), ...each('n', seq(5), i => tile(10 + i * 70, 68, 60, 48, NORM[i], i === 1 || i === 2 ? 'bad' : '', W)), b: text(10, 166, '紧急修复', 'l', BIG), ...each('q', seq(4), i => tile(10 + i * 88, 176, 76, 48, QUICK[i], i === 1 || i === 2 ? 'l' : '', W)), ...each('g', seq(3), i => arrow(87 + i * 88, 200, 97 + i * 88, 200, 'dim')), t: label(150, 136, '紧急时没有这两步', 'bad') } },
    { say: '看到直接碰[l:源代码]，就是紧急修复。', en: 'analyze [l:source code] → **emergency repair**', draw: cue([['analyze\nsource code', '紧急修复', 'emergency repair', 'l'], ['impact analysis', '平常的过程', 'normal process']], { w: 134 }) },
  ],
  after: 5,
};

// ---- 敏捷和演化 ----
const wk = (n, tone, wait = 0) => ({ ...each('w', seq(n), i => tile(10 + i * 58, 116, 50, 52, `${i + 1} 版`, tone(i), { ...W, wait: i * wait })), ...each('wg', seq(n - 1), i => line(60 + i * 58, 142, 68 + i * 58, 142, 'dim')) });
export const n13 = {
  cover: [1, '4 66 352 110'],
  frames: [
    { say: '敏捷是[a:一点一点]做的，隔一阵就出一版。', en: 'agile is [a:incremental]', draw: { ...each('w', seq(4), i => tile(20 + i * 84, 200 - (i + 1) * 32, 66, (i + 1) * 32, '', 'a', { wait: i * 250 })), ...each('t', seq(4), i => label(53 + i * 84, 224, `第 ${i + 1} 版`, '', BIG)), h: text(20, 60, '每一版，多一点功能', 'a', BIG) } },
    { say: '开发完，接着演化。做法一样，[ok:中间没有缝]。', en: 'the transition is [ok:seamless]', draw: { ...wk(6, i => (i < 3 ? 'a' : 'ok'), 150), d: label(93, 96, '开发', 'a', BIG), e: label(267, 96, '演化', 'ok', BIG), t: label(180, 212, '第 3 版上线，第 4 版照样接着做', 'ok', BIG) } },
    { say: '演化就是开发的[ok:继续]，也[ok:常常发新版]。', en: 'a [ok:continuation] of development, **frequent releases**', draw: { ...each('m', seq(3), i => box(12 + i * 114, 74, 106, 118, ['3 月', '4 月', '5 月'][i], '')), ...each('r', seq(6), i => tile(22 + Math.floor(i / 2) * 114, 104 + (i % 2) * 42, 86, 34, `第 ${i + 4} 版`, 'ok', { ...W, wait: i * 150 })), t: label(180, 226, '一个月发两次', 'ok', BIG) } },
    { say: '想改什么，就再写一个[l:用户故事]。', en: 'an extra [l:user story]', draw: { ...each('k', seq(2), i => tile(14, 74 + i * 70, 130, 54, ['故事：点餐', '故事：付款'][i], 'dim', W)), n: tile(164, 90, 184, 100, '新故事：\n我是学生，我想预约，\n中午就不用排队', 'l', { ...W, from: { x: 330, y: 90 } }), t: label(256, 220, '要改的，写成这样', 'l', BIG) } },
    { say: '改了新的，用[b:自动回归测试]，把[b:旧的]再测一遍。', en: '[b:automated regression testing]', draw: { n: tile(14, 110, 100, 64, '新加的\n预约', 'ok', BIG), g: arrow(120, 142, 154, 142, 'b'), ...each('k', seq(4), i => tile(160, 48 + i * 50, 110, 40, ['点餐', '付款', '菜单', '打印'][i], i === 3 ? 'bad' : 'b', { ...W, wait: i * 250 })), ...each('v', seq(4), i => text(286, 74 + i * 50, i === 3 ? '✕ 坏了' : '✓', i === 3 ? 'bad' : 'ok', { ...BIG, wait: i * 250 })) } },
    { say: '回归测试查的是：[ok:旧的]有没有坏。', en: '**regression**: is the [ok:old part] still fine?', draw: vote([['旧的功能，有没有被弄坏', true], ['新的功能，好不好用', false]], { y: 88, gap: 78 }) },
  ],
  after: 1,
};

// ---- Lehman 定律 ②：差不多不变的 ----
const VER = ['1 版', '2 版', '3 版'];
export const n15 = {
  cover: [2, '20 60 320 160'],
  frames: [
    { say: '[a:大程序演化]：它会[a:自己调节]，每一版都差不多。', en: 'large program evolution is [a:self-regulating]', draw: { ...each('h', seq(3), i => label(158 + i * 78, 66, VER[i], '', BIG)), ...each('r', seq(3), i => tile(10, 82 + i * 52, 96, 42, ['大小', '隔多久发', '报了几个错'][i], '', W)), ...each('v', seq(9), i => tile(122 + (i % 3) * 78, 82 + Math.floor(i / 3) * 52, 72, 42, ['20 万行', '21 万行', '21 万行', '3 个月', '3 个月', '3 个月', '41 个', '39 个', '40 个'][i], 'a', W)) } },
    { say: '[b:组织稳定]：多花钱、多请人，[b:开发速度]几乎不变。', en: '[b:organizational stability]: the **rate of development**', draw: { ...each('n', seq(2), i => text(14, 70 + i * 100, ['去年：2 个人', '今年：5 个人'][i], '', BIG)), p0: disc(36, 108, 14, '', ''), p1: disc(70, 108, 14, '', ''), ...each('k', seq(5), i => disc(36 + i * 34, 208, 14, '', 'b', { wait: i * 150 })), ...each('s', seq(2), i => tile(212, 88 + i * 100, [128, 132][i], 40, '一月 10 个功能', 'b', W)), t: label(276, 74, '速度', 'b', BIG), t1: label(276, 174, '速度差不多', 'b', BIG) } },
    { say: '[l:保持熟悉]：[l:每一版改多少]，差不多一样。', en: '[l:conservation of familiarity]: **change in each release**', draw: { ...each('c', seq(4), i => tile(28 + i * 80, 200 - [96, 100, 94, 98][i], 58, [96, 100, 94, 98][i], ['20 处', '21 处', '19 处', '20 处'][i], 'l', { ...W, wait: i * 200 })), ...each('t', seq(4), i => label(57 + i * 80, 222, `${i + 1} 版`, '', BIG)), ax: line(14, 201, 346, 201, 'dim'), h: text(28, 72, '这一版改了几处', 'l', BIG) } },
    { say: '[ok:反馈系统]：听了反馈再改，才有明显的改进。', en: 'treat evolution as a [ok:feedback system]', draw: { a: tile(24, 66, 124, 52, '发出新版', 'ok', BIG), b: tile(212, 66, 124, 52, '大家用', '', BIG), c: tile(212, 178, 124, 52, '说哪里不好', 'a', BIG), d: tile(24, 178, 124, 52, '照着改', 'ok', BIG), g0: arrow(154, 92, 206, 92, 'dim'), g1: arrow(274, 124, 274, 172, 'dim'), g2: arrow(206, 204, 154, 204, 'dim'), g3: arrow(86, 172, 86, 124, 'ok') } },
    { say: '都说“不变”。看是[b:速度]不变，还是[l:每版改多少]不变。', en: '**what** stays the same?', draw: { a: tile(14, 74, 156, 56, '开发有多快', 'b', BIG), g0: arrow(92, 136, 92, 162, 'b'), at: label(92, 186, '组织稳定', 'b', BIG), ae: label(92, 208, 'organizational stability', 'b'), l: line(180, 66, 180, 220, 'dim'), b: tile(190, 74, 156, 56, '每版改多少', 'l', BIG), g1: arrow(268, 136, 268, 162, 'l'), bt: label(268, 186, '保持熟悉', 'l', BIG), be: label(268, 208, '… of familiarity', 'l') } },
    { say: '四条，先在题干里找这几个词。', en: 'match the **words** to the law', draw: cue([['size, time,\nerrors', '大程序演化', 'large program evolution', 'a'], ['rate of\ndevelopment', '组织稳定', 'organizational stability', 'b'], ['change in\neach release', '保持熟悉', 'conservation of familiarity', 'l'], ['feedback', '反馈系统', 'feedback system', 'ok']], { w: 110 }) },
  ],
  after: 5, at: { 'q20.0': 1, 'q20.1': 2 },
};

// ---- 遗留系统是什么 ----
export const n16 = {
  cover: [3, '16 44 328 200'],
  frames: [
    { say: '食堂记账，用的是三十年前写的[b:旧系统]，现在还在用。', en: 'an [b:older system], still in use', draw: { l: line(30, 178, 330, 178, 'dim'), d0: disc(60, 178, 9, '', 'b'), d1: disc(300, 178, 9, '', 'ok'), t0: label(60, 212, '三十年前', 'b', BIG), t1: label(300, 212, '今天', 'ok', BIG), a: tile(16, 92, 100, 58, '记账系统\n写好了', 'b', W), b: tile(246, 92, 104, 58, '还在用它\n记账', 'ok', { ...W, wait: 400 }), g: arrow(122, 121, 240, 121, 'dim') } },
    { say: '它用的语言和技术，[bad:没人拿来做新系统]了。', en: '**languages and technology** no longer used for new systems', draw: { a: tile(16, 70, 130, 52, '旧系统：COBOL', 'b', W), g: arrow(152, 96, 206, 96, 'dim'), x: label(180, 84, '✕', 'bad', BIG), n: tile(212, 70, 134, 52, '新系统不用它', 'dim', W), ...each('k', seq(3), i => tile(16 + i * 114, 176, 100, 44, ['新系统：Java', '新系统：Python', '新系统：Swift'][i], '', W)), t: label(180, 158, '现在做新的，用这些', '', BIG) } },
    { say: '可能还离不开[b:旧硬件]，比如大型机。', en: 'it may depend on [b:older hardware]: a **mainframe**', draw: { s: tile(24, 66, 130, 54, '记账系统', '', BIG), g0: arrow(89, 124, 89, 150, 'ok'), m: tile(14, 156, 150, 76, '大型机\nmainframe', 'b', W), y: label(89, 256, '跑得动 ✓', 'ok', BIG), s1: tile(212, 66, 130, 54, '记账系统', '', BIG), g1: arrow(277, 124, 277, 150, 'bad'), p: tile(202, 156, 150, 76, '新的笔记本', 'dim', BIG), n: label(277, 256, '跑不动 ✕', 'bad', BIG) } },
    { say: '它[l:不只是软件]。硬件、程序库、做事的流程，都算。', en: 'a broader [l:socio-technical system]', draw: { b: box(20, 48, 320, 192, '一整个遗留系统', 'l'), ...each('k', seq(4), i => tile(36 + (i % 2) * 150, 82 + Math.floor(i / 2) * 76, 138, 62, ['硬件\nhardware', '软件\nsoftware', '程序库\nlibraries', '业务过程\nbusiness processes'][i], i === 3 ? 'l' : '', { ...W, wait: i * 200 })) } },
    { say: '比如每晚[l:谁打印、谁签名、交给谁]，也在里面。', en: 'it includes [l:business processes]', draw: { ...each('u', seq(3), i => disc(62 + i * 118, 102, 32, ['Aina', 'Siti', '老板'][i], 'l')), ...each('k', seq(3), i => tile(14 + i * 118, 154, 96, 46, ['打印账单', '签名', '收下'][i], 'l', { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(100 + i * 118, 102, 142 + i * 118, 102, 'dim')), t: label(180, 236, '人怎么做事，也算一部分', 'l', BIG) } },
    { say: '说它“就是旧软件”，[bad:不全对]。', en: '[ok:socio-technical]: people and processes too', draw: vote([['连人做事的流程也算\nsocio-technical', true], ['就是旧软件\nonly old software', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { 'q21.0': 4, q22: 1 },
};

// ---- 遗留系统的 6 个部分 ----
const LEG = [['系统硬件', 'System hardware', 'b'], ['支持软件', 'Support software', 'b'], ['应用软件', 'Application software', 'b'], ['应用数据', 'Application data', 'b'], ['业务过程', 'Business processes', 'l'], ['业务政策和规则', 'Policies and rules', 'l']];
const pile = (on, more) => ({ ...each('y', seq(6), i => tile(8, 238 - i * 44, 146, 40, `${LEG[i][0]}\n${LEG[i][1]}`, on.includes(i) ? LEG[i][2] : 'dim', W)), ...more });
const by = i => 258 - i * 44;
export const n18 = {
  cover: [6, '4 12 352 272'],
  frames: [
    { say: '从最底下看起。[b:系统硬件]，可能已经买不到了。', en: '[b:System hardware]', draw: pile([0], { g: line(158, by(0), 184, by(0), 'b'), a: tile(190, 232, 160, 48, '1995 年的机器', 'b', W), b: tile(190, 172, 160, 48, '坏了，想再买一台', '', { ...W, wait: 250 }), t: label(270, 156, '买不到 ✕', 'bad', BIG) }) },
    { say: '[b:支持软件]，比如操作系统，可能没人维护了。', en: '[b:Support software]: **operating system**', draw: pile([1], { g: line(158, by(1), 184, by(1), 'b'), a: tile(190, 190, 160, 48, '老的操作系统', 'b', W), b: tile(190, 130, 160, 48, '上次更新：15 年前', 'bad', { ...W, wait: 250 }) }) },
    { say: '[b:应用软件]，做具体的事，由[b:很多程序]组成。', en: '[b:Application software]: many **programs**', draw: pile([2], { g: line(158, by(2), 184, by(2), 'b'), ...each('k', seq(6), i => tile(190 + (i % 2) * 82, 96 + Math.floor(i / 2) * 50, 76, 42, ['点餐', '收钱', '记账', '打印', '进货', '发工资'][i], 'b', { ...W, wait: i * 120 })) }) },
    { say: '[b:应用数据]，散在几个数据库，可能[bad:重复、不一致]。', en: '[b:Application data]: may be **inconsistent**', draw: pile([3], { g: line(158, by(3), 184, by(3), 'b'), a: tile(190, 74, 160, 44, '点餐库：Aina 还有 12 块', 'bad', W), b: tile(190, 128, 160, 44, '记账库：Aina 还有 21 块', 'bad', { ...W, wait: 250 }), t: label(270, 200, '到底哪个对？', 'bad', BIG) }) },
    { say: '往上是业务。[l:业务过程]：公司[l:怎么做事]。', en: '[l:Business processes]: how work is done', draw: pile([4], { g: line(158, by(4), 184, by(4), 'l'), ...each('k', seq(3), i => tile(190, 62 + i * 54, 160, 40, ['1 先点餐', '2 再付钱', '3 最后拿饭'][i], 'l', { ...W, wait: i * 200 })), ...each('a', seq(2), i => arrow(270, 103 + i * 54, 270, 113 + i * 54, 'dim')) }) },
    { say: '最上面，[l:政策和规则]：[l:限制]做事的方式。', en: '[l:Business policies and rules]: limits', draw: pile([5], { g: line(158, by(5), 184, by(5), 'l'), a: tile(190, 18, 160, 54, '规定：欠满 20 块，\n不能再点', 'l', W), u: disc(222, 126, 28, 'Aina', ''), t: text(258, 122, '欠了 20 块', '', BIG), t1: text(258, 144, '点不了 ✕', 'bad', BIG) }) },
    { say: '一共 6 样：[b:技术] 4 样，[l:业务] 2 样。软件只占两样。', en: '[b:4 technical] + [l:2 business]', draw: pile(seq(6), { l0: line(166, 108, 166, 276, 'b'), t0: text(182, 188, '技术的部分', 'b', BIG), e0: text(182, 210, 'technical parts', 'b'), l1: line(166, 20, 166, 100, 'l'), t1: text(182, 56, '业务的部分', 'l', BIG), e1: text(182, 78, 'business parts', 'l') }) },
    { say: '说[a:怎么做]，是过程；说[l:限制]，是政策和规则。', en: '**processes** or **policies and rules**?', draw: cue([['how work is done', '业务过程', 'processes', 'a'], ['sets limits', '政策和规则', 'policies and rules', 'l']], { w: 140 }) },
  ],
  after: 6, at: { q23: 7 },
};

// ---- 为什么难替换 ----
export const n19 = {
  cover: [3, '10 46 340 196'],
  frames: [
    { say: '想把旧系统换掉？[bad:又冒险，又贵]。', en: '[bad:risky and expensive] to replace', draw: { a: tile(14, 100, 110, 76, '旧的\n记账系统', 'dim', BIG), g: arrow(130, 138, 228, 138, 'bad'), t0: label(180, 122, '冒险', 'bad', BIG), t1: label(180, 166, '又贵', 'bad', BIG), b: tile(236, 100, 110, 76, '新的\n记账系统', '', BIG) } },
    { say: '原因 1：当初的[a:规格不完整]，甚至丢了。', en: 'no complete [a:system specification]', draw: { ...each('k', seq(4), i => tile(16 + i * 84, 88, 74, 100, ['第 1 页\n怎么记账', '第 2 页\n？', '第 3 页\n？', '第 4 页\n怎么打印'][i], i === 1 || i === 2 ? 'bad' : 'a', W)), t: label(180, 222, '中间两页，谁也找不到', 'bad', BIG) } },
    { say: '原因 2：它和[b:做事的流程]绑得很紧。', en: '[b:tightly] bound to the **business processes**', draw: { ...each('p', seq(3), i => tile(14 + i * 118, 74, 96, 48, ['人：点钱', '人：签名', '人：交账'][i], 'b', W)), ...each('s', seq(3), i => tile(14 + i * 118, 164, 96, 48, ['系统：对账', '系统：打印', '系统：存档'][i], '', W)), ...each('v', seq(3), i => arrow(62 + i * 118, 126, 62 + i * 118, 160, 'b')), ...each('u', seq(2), i => arrow(112 + i * 118, 168, 142 + i * 118, 122, 'b')), t: label(180, 246, '换了系统，人的做法也得变', 'b', BIG) } },
    { say: '原因 3：规则[l:藏在旧代码里]，没人写下来。', en: '[l:business rules] are **embedded**, not **documented**', draw: { b: box(14, 54, 200, 176, '旧代码', ''), ...each('c', seq(4), i => tile(28, 84 + i * 35, 172, 29, ['读今天的账()', '周五：少算 1 成', '加起来()', '打印()'][i], i === 1 ? 'l' : 'dim', W)), d: box(236, 54, 112, 176, '文档', ''), q: label(292, 140, '没写', 'bad', BIG), q1: label(292, 164, '这条规则', 'bad', BIG), g: line(204, 134, 236, 134, 'l') } },
    { say: '原因 4：新系统也可能[bad:做不完、花超了]。', en: 'the new system may be [bad:late] or [bad:over budget]', draw: { ...each('n', seq(2), i => text(14, 66 + i * 98, ['要多久', '要多少钱'][i], '', BIG)), a0: tile(14, 78, 110, 28, '计划 6 个月', '', W), a1: tile(14, 112, 260, 28, '实际 14 个月', 'bad', { ...W, wait: 300 }), b0: tile(14, 176, 110, 28, '计划 5 万', '', W), b1: tile(14, 210, 290, 28, '实际 13 万', 'bad', { ...W, wait: 300 }) } },
    { say: '这 4 条说的是[bad:换掉]难。[a:修改]难，是另一张清单。', en: '[bad:replace]: risky; [a:change]: expensive', draw: { a: box(8, 40, 166, 214, '换掉它，难在', 'bad'), ...each('k', seq(4), i => tile(20, 70 + i * 45, 142, 38, ['规格不全', '和业务绑得紧', '规则没写下来', '新的会延期、超支'][i], 'bad', W)), b: box(186, 40, 166, 214, '修改它，难在', 'a'), c: tile(198, 70, 142, 38, '风格不统一', 'a', W), c1: tile(198, 115, 142, 38, '语言过时', 'a', W), t: label(269, 196, '…', 'a', BIG) } },
  ],
  after: 5, at: { q24: 3 },
};

// ---- 为什么难修改 ----
const HARD = [['风格不统一', 'no consistent style', 'a'], ['语言过时', 'obsolete language', 'b'], ['文档不够', 'documentation', 'l'], ['结构变坏', 'structure', 'bad'], ['当年的优化', 'optimizations', 'b'], ['数据有错', 'data errors', 'bad']];
export const n20 = {
  cover: [6, '6 40 348 200'],
  frames: [
    { say: '接着改，也很贵。第 1，很多人写，[a:风格不统一]。', en: '[a:no consistent style]', draw: { ...each('u', seq(3), i => disc(42, 88 + i * 64, 26, ['Raj', 'Wei', '别人'][i], '')), ...each('g', seq(3), i => arrow(74, 88 + i * 64, 98, 88 + i * 64, 'dim')), ...each('k', seq(3), i => tile(104, 66 + i * 64, 120, 44, ['totalPrice', 'TTL_PRC', 'x7'][i], 'a', { ...D, wait: i * 250 })), t: text(240, 144, '都是“总价”', 'a', BIG), t1: text(240, 166, '写法全不同', 'a', BIG) } },
    { say: '第 2，[b:语言过时]，会的人很少。', en: '[b:obsolete language]', draw: { a: tile(14, 78, 160, 124, '招人\n要会这种老语言', 'b', BIG), g: arrow(224, 140, 180, 140, 'dim'), u: disc(258, 140, 28, '1 个', 'b'), t: label(270, 200, '只来了 1 个人', 'b', BIG) } },
    { say: '第 3，[l:文档不够]，有时候只剩源代码。', en: '[l:inadequate documentation]', draw: { ...each('k', seq(3), i => tile(16 + i * 114, 88, 100, 84, ['需求文档', '设计文档', '源代码'][i], i < 2 ? 'dim' : 'l', BIG)), ...each('t', seq(3), i => label(66 + i * 114, 202, ['没有了 ✕', '没有了 ✕', '只剩它'][i], i < 2 ? 'bad' : 'l', BIG)) } },
    { say: '第 4，改得多了，[bad:结构变坏]。', en: '[bad:structure] degradation', draw: { ...net(MESS, 'bad'), t: label(180, 252, '改了 200 次以后', 'bad', BIG) } },
    { say: '第 5，当年为了跑得快用的[b:技巧]，现在[bad:看不懂]。', en: 'program [b:optimizations]: **hard to understand**', draw: { c: tile(20, 92, 150, 56, 'n >> 1', 'b', D), t0: label(95, 180, '当年：这样跑得快', 'b', BIG), g: arrow(236, 120, 178, 120, 'dim'), u: disc(274, 120, 32, 'Wei', 'bad'), t1: label(274, 180, '“这是什么？”', 'bad', BIG), t2: label(180, 226, '其实只是“除以 2”', 'dim', BIG) } },
    { say: '第 6，[bad:数据]有错、重复、不一致。', en: '[bad:data errors]', draw: { ...each('a', seq(4), i => tile(24, 54 + i * 48, 90, 40, ['Aina', 'Aina', 'Raj', 'Wei'][i], i < 2 ? 'bad' : '', W)), ...each('b', seq(4), i => tile(120, 54 + i * 48, 90, 40, ['12 块', '21 块', '-900 块', '8 块'][i], i < 3 ? 'bad' : '', D)), t0: text(226, 98, '重复，还不一样', 'bad', BIG), t1: text(226, 174, '不可能', 'bad', BIG) } },
    { say: '这 6 个，说的都是[l:修改]它为什么贵。', en: 'expensive to [l:change]', draw: { ...each('k', seq(6), i => tile(10 + (i % 2) * 174, 46 + Math.floor(i / 2) * 68, 164, 56, `${HARD[i][0]}\n${HARD[i][1]}`, HARD[i][2], W)) } },
  ],
  after: 6, at: { q25: 1 },
};

// ---- 4 种处理办法 ----
const KN = [[0, 0], [62, 0], [0, 52], [62, 52]];
const knot = (k, x, y, links, tone) => ({ ...each(`${k}l`, links.map((_, i) => i), i => { const [a, b] = links[i]; return line(x + KN[a][0] + 22, y + KN[a][1] + 15, x + KN[b][0] + 22, y + KN[b][1] + 15, tone); }), ...each(`${k}n`, seq(4), i => tile(x + KN[i][0], y + KN[i][1], 44, 30, ['记账', '打印', '进货', '工资'][i], tone, W)) });
export const n21 = {
  cover: [2, '6 56 348 160'],
  frames: [
    { say: '[bad:扔掉]：改了做事的流程，[bad:不再需要它]。', en: '[bad:scrap] it, change the **business processes**', draw: { t0: text(14, 70, '以前', '', BIG), a0: tile(14, 82, 92, 46, '买纸饭票', 'dim', W), a1: tile(134, 82, 92, 46, '饭票系统', 'dim', W), a2: tile(254, 82, 92, 46, '拿饭', 'dim', W), g0: arrow(110, 105, 130, 105, 'dim'), g1: arrow(230, 105, 250, 105, 'dim'), t1: text(14, 166, '现在', 'ok', BIG), b0: tile(14, 178, 92, 46, '手机付钱', 'ok', W), b2: tile(254, 178, 92, 46, '拿饭', 'ok', W), g2: arrow(110, 201, 250, 201, 'ok'), x: label(180, 188, '用不着饭票系统了', 'bad') } },
    { say: '[ok:接着维护]：还需要它，而且[ok:挺稳定]。', en: '[ok:maintain] it: still needed, quite **stable**', draw: { s: tile(14, 96, 110, 84, '记账系统\n天天要用', 'ok', W), ...each('y', seq(3), i => text(146, 98 + i * 48, ['前年', '去年', '今年'][i], '', BIG)), ...each('k', seq(3), i => tile(192, 74 + i * 48, 150, 38, ['改了 1 处', '改了 2 处', '改了 1 处'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '[b:再工程]：把它[b:改造]一遍，以后更好维护。', en: '[b:re-engineer] it → better **maintainability**', draw: { ...knot('a', 18, 98, [[0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2]], 'bad'), g: arrow(144, 138, 218, 138, 'b'), gt: label(180, 124, '改造', 'b', BIG), ...knot('b', 236, 98, [[0, 1], [0, 2], [2, 3]], 'ok'), t0: label(71, 206, '又乱又难改', 'bad', BIG), t1: label(289, 206, '还是它，好改了', 'ok', BIG) } },
    { say: '[a:换新的]：旧的拿走，装上新系统。', en: '[a:replace] it with a **new system**', draw: { b: box(110, 70, 140, 130, '食堂', ''), o: tile(8, 116, 92, 54, '旧系统', 'dim', { ...W, from: { x: 134, y: 116 } }), n: tile(134, 116, 92, 54, '新系统', 'a', { ...W, from: { x: 262, y: 116 }, wait: 300 }), t: label(180, 232, '旧的不用了', 'a', BIG) } },
    { say: '选哪条，看[l:两样]：它好不好，它重不重要。', en: '[l:system quality] and [l:business value]', draw: { a: tile(14, 62, 150, 56, '系统质量\nsystem quality', 'l', W), p: label(180, 95, '+', 'l', BIG), b: tile(196, 62, 150, 56, '业务价值\nbusiness value', 'l', W), g0: arrow(89, 122, 150, 156, 'l'), g1: arrow(271, 122, 210, 156, 'l'), ...each('k', seq(4), i => tile(10 + i * 88, 164, 76, 50, ['扔掉', '维护', '再工程', '换新的'][i], ['bad', 'ok', 'b', 'a'][i], BIG)) } },
    { say: '只提[bad:一样]的选项，不完整。', en: 'both: **quality** and **business value**', draw: vote([['质量 + 业务价值', true], ['只看质量好不好', false], ['只看重不重要', false]]) },
    { say: '四条路，看词认。', en: '**4** strategies', draw: cue([['no longer\nneeded', '扔掉', 'scrap', 'bad'], ['needed and\nstable', '接着维护', 'maintain', 'ok'], ['improve\nmaintainability', '再工程', 're-engineer', 'b'], ['a new system', '换新的', 'replace', 'a']], { w: 130 }) },
  ],
  after: 6, at: { 'q26.0': 5, 'q26.1': 2 },
};
