// 第 9 章 ①：软件演化。例子一直是食堂点餐系统
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue } from './parts.js';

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
