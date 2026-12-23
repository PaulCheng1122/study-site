// 第 9 章 ②：老系统值不值、怎么维护、再工程、重构。例子一直是食堂点餐系统
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, versus } from './parts.js';

// ---- 业务价值看 4 样 ----
const LOW = t => ({ lo: label(180, 246, t, 'bad', BIG) });
export const n02 = {
  cover: [4, '4 30 352 226'],
  frames: [
    { say: '食堂有个老程序。第 1 样，看[bad:用得多不多]。', en: 'used only **occasionally**, by a **small number**', draw: { s: tile(130, 40, 100, 46, '老程序', '', W), ...each('u', seq(10), i => disc(36 + i * 32, 160, 13, '', i === 4 ? 'a' : 'dim')), g: arrow(164, 142, 176, 92, 'a'), t: label(180, 206, '10 个人里，只有 1 个偶尔用', '', BIG), ...LOW('→ 价值低') } },
    { say: '第 2 样，看[bad:流程]。它逼大家多走几步，很费事。', en: 'it forces **inefficient** processes on people', draw: { ...each('p', seq(4), i => tile(8 + i * 88, 104, 74, 54, ['先抄在\n纸上', '再打进\n电脑', '印出来\n签名', '再打一遍'][i], i === 1 ? '' : 'bad', W)), ...each('g', seq(3), i => arrow(84 + i * 88, 131, 94 + i * 88, 131, 'dim')), t: label(180, 196, '本来一步就够', '', BIG), ...LOW('→ 价值低') } },
    { say: '第 3 样，看[bad:可不可靠]。它一坏，学生就吃不上饭。', en: '**not dependable**, customers **directly affected**', draw: { s: tile(24, 104, 116, 56, '老程序：没反应', 'bad', W), g: arrow(146, 132, 206, 132, 'bad'), ...each('u', seq(3), i => disc(236 + i * 42, 132, 18, '', 'bad')), t: label(278, 180, '学生拿不到饭', 'bad'), ...LOW('→ 价值低') } },
    { say: '第 4 样，看[ok:产出]。厨房每天靠它的[ok:进货单]开工。', en: 'the business **depends on** its [ok:outputs]', draw: { s: tile(12, 104, 90, 56, '老程序', '', W), g: arrow(108, 132, 136, 132, 'ok'), o: tile(142, 104, 86, 56, '进货单', 'ok', W), g1: arrow(234, 132, 258, 132, 'ok'), k: tile(264, 104, 86, 56, '厨房开工', 'ok', W), t: label(180, 200, '没有它就做不了饭', '', BIG), hi: label(180, 246, '→ 价值高', 'ok', BIG) } },
    { say: '前 3 样说的是价值[bad:低]，只有[ok:产出]说的是价值[ok:高]。', en: 'only [ok:outputs] shows a **high** value', draw: { lb: box(10, 36, 200, 214, '什么时候价值低', 'bad'), ...each('l', seq(3), i => tile(24, 66 + i * 58, 172, 46, ['很少人用', '流程很费事', '不可靠，影响客户'][i], 'bad', W)), hb: box(226, 36, 124, 214, '什么时候高', 'ok'), h: tile(238, 120, 100, 50, '离不开\n它的产出', 'ok', W) } },
    { say: '看词认：题干写了哪一样？', en: '**low** or **high** business value?', draw: cue([['used\noccasionally', '价值低', 'use of the system', 'bad'], ['inefficient\nprocesses', '价值低', 'business processes', 'bad'], ['not dependable', '价值低', 'system dependability', 'bad'], ['depends on\nits outputs', '价值高', 'system outputs', 'ok']], { w: 128 }) },
  ],
  after: 4, at: { 'q02.0': 3, 'q02.1': 1, q03: 2 },
};

// ---- 3 种维护 ----
export const n10 = {
  cover: [0, '4 24 352 230'],
  frames: [
    { say: '维护分 3 种。先问一句：[l:为什么要改]？', en: '**types of maintenance**', draw: { q: tile(110, 34, 140, 46, '为什么要改？', 'l', BIG), ...each('g', seq(3), i => arrow(150 + i * 30, 84, 62 + i * 118, 150, 'dim')), ...each('t', seq(3), i => tile(8 + i * 118, 156, 108, 62, ['有错', '环境变了', '想要新的'][i], ['bad', 'b', 'a'][i], BIG)) } },
    { say: '第 1 种，[bad:修错]：把算错的地方改对。', en: '[bad:Fault repairs]: bugs and **vulnerabilities**', draw: { a: tile(16, 110, 140, 54, 'total = 饭 - 汤', 'bad', W), g: arrow(164, 137, 196, 137, 'ok'), b: tile(204, 110, 140, 54, 'total = 饭 + 汤', 'ok', W), t: label(180, 206, '原来就写错了', 'bad', BIG) } },
    { say: '第 2 种，[b:适应环境]：代码没错，是外面换了。', en: '[b:Environmental adaptation]: new **hardware or OS**', draw: { a: tile(28, 60, 120, 48, '点餐系统', '', W), a1: tile(28, 118, 120, 48, '旧操作系统', 'dim', W), ok: label(88, 194, '能用 ✓', 'ok', BIG), g: arrow(156, 142, 202, 142, 'b'), b: tile(210, 60, 120, 48, '点餐系统\n（改一改）', 'b', W), b1: tile(210, 118, 120, 48, '新操作系统', 'b', W), ok2: label(270, 194, '改了才能用 ✓', 'b', BIG) } },
    { say: '第 3 种，[a:加功能、改功能]：满足新需求。', en: '[a:Functionality addition and modification]', draw: { u: disc(48, 140, 32, 'Aina', 'a'), ut: label(74, 88, '想要预约', 'a'), g: arrow(84, 140, 126, 140, 'a'), s: box(132, 72, 196, 136, '点餐系统', ''), p0: tile(146, 100, 168, 38, '点餐', '', W), p1: tile(146, 152, 168, 38, '+ 预约', 'a', { ...W, wait: 400 }) } },
    { say: '容易错：新系统上一打开就崩，是[b:环境变了]，不是[bad:修错]。', en: '[b:environmental adaptation], not a fault repair', draw: { a: tile(80, 50, 200, 54, '换了新系统，一打开就崩', '', W), g0: arrow(140, 108, 92, 156, 'dim'), g1: arrow(220, 108, 268, 156, 'b'), x: tile(24, 162, 136, 50, '修错 ✕', 'dim', BIG), y: tile(200, 162, 136, 50, '适应环境 ✓', 'b', BIG) } },
    { say: '改[ok:代码]的错比较便宜。改[bad:设计]的错贵，要重写好几块。', en: '**design** errors cost more than **coding** errors', draw: { ...each('m', seq(6), i => tile(22 + (i % 3) * 44, 64 + (i >> 1 > 1 || i > 2 ? 44 : 0), 38, 38, '', i === 4 ? 'ok' : 'dim')), t0: label(85, 178, '代码的错', 'ok', BIG), t1: label(85, 200, '改一块', 'ok'), ...each('n', seq(6), i => tile(212 + (i % 3) * 44, 64 + (i > 2 ? 44 : 0), 38, 38, '', i === 2 ? 'dim' : 'bad')), t2: label(275, 178, '设计的错', 'bad', BIG), t3: label(275, 200, '重写好几块', 'bad'), l: line(180, 50, 180, 214, 'dim') } },
    { say: '看词认是哪一种。', en: 'match the **words** to the type', draw: cue([['bugs,\nvulnerabilities', '修错', 'fault repairs', 'bad'], ['hardware or OS\nis different', '适应环境', 'environmental adaptation', 'b'], ['new\nrequirements', '加改功能', 'functionality addition', 'a']], { w: 128 }) },
  ],
  after: 6, at: { 'q08.0': 2, 'q08.1': 1, 'q08.2': 3 },
};

// ---- 再工程是什么 ----
const P4 = [[0, 0], [70, 0], [0, 66], [70, 66]];
const mini = (p, x, y, links, tone) => ({ ...each(`${p}l`, seq(links.length), i => { const [a, b] = links[i]; return line(x + P4[a][0] + 20, y + P4[a][1] + 16, x + P4[b][0] + 20, y + P4[b][1] + 16, tone); }), ...each(`${p}o`, seq(4), i => tile(x + P4[i][0], y + P4[i][1], 40, 32, '', tone)) });
const OLD = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], CLEAN = [[0, 1], [0, 2], [1, 3]];
const twoSys = (tl, tr) => ({ a: box(16, 48, 142, 136, tl, 'bad'), ...mini('m', 32, 76, OLD, 'bad'), b: box(202, 48, 142, 136, tr, 'ok'), ...mini('n', 218, 76, CLEAN, 'ok'), g: arrow(164, 116, 196, 116, 'ok') });
export const n19 = {
  cover: [0, '4 40 352 152'],
  frames: [
    { say: '老系统里面很乱。[ok:再工程]就是把它重新整理、重写。', en: '**restructure or rewrite** a **legacy system**', draw: { ...twoSys('老系统', '整理以后'), t: label(180, 224, '可以只整理一部分，也可以全部', '', BIG) } },
    { say: '里面变了，外面能做的事[l:一样不多、一样不少]。', en: 'its [l:functionality] **does not change**', draw: { ...twoSys('老系统', '整理以后'), t0: label(87, 214, '点餐、付款、打印', 'l'), t1: label(273, 214, '点餐、付款、打印', 'l'), e: label(180, 214, '=', 'l', BIG), e1: label(180, 246, '功能不变', 'l', BIG) } },
    { say: '适合这种：只有[bad:一部分]老要维护，不是全部。', en: '**some but not all** need **frequent maintenance**', draw: { s: box(40, 46, 280, 156, '点餐系统', ''), ...each('p', seq(6), i => tile(56 + (i % 3) * 86, 76 + (i > 2 ? 60 : 0), 76, 48, ['点餐', '付款', '菜单', '报表', '打印', '会员'][i], i === 1 || i === 3 ? 'bad' : 'dim', W)), t: label(180, 234, '只有这两块，每个月都要修', 'bad', BIG) } },
    { say: '整理[ok:结构]，也把缺的[ok:文档]补上。', en: '[ok:re-structured] and [ok:re-documented]', draw: { a: box(30, 60, 142, 136, '结构', 'ok'), ...mini('n', 46, 88, CLEAN, 'ok'), pl: label(187, 134, '+', '', BIG), d: box(206, 60, 120, 136, '文档', 'ok'), ...each('dl', seq(4), i => line(222, 94 + i * 24, 310, 94 + i * 24, 'ok', { wait: i * 200 })) } },
    { say: '好处 1：[ok:风险小]。全部重做，这三样都可能出问题。', en: '[ok:Reduced risk]: new development is **high risk**', draw: { n: box(20, 50, 190, 180, '全部重做一个新的', 'bad'), ...each('r', seq(3), i => tile(34, 80 + i * 48, 162, 38, ['开发出问题', '人手出问题', '规格出问题'][i], 'bad', { ...W, wait: i * 250 })), o: box(230, 50, 116, 180, '再工程', 'ok'), ot: label(288, 146, '风险小', 'ok', BIG) } },
    { say: '好处 2：[ok:花费少]。常常比做一个新的便宜得多。', en: '**lower risk** and [ok:lower cost]', draw: { b0: tile(60, 60, 90, 150, 'RM RM RM\nRM RM RM', 'bad', D), b1: tile(210, 156, 90, 54, 'RM', 'ok', D), ax: line(30, 211, 330, 211, 'dim'), t0: label(105, 234, '做新的', 'bad', BIG), t1: label(255, 234, '再工程', 'ok', BIG), s0: label(105, 44, '风险大、花费高', 'bad'), s1: label(255, 140, '风险小、花费少', 'ok') } },
    { say: '“顺便加几个新功能”，就[bad:不是]再工程了。', en: 'without changing its **functionality**', draw: { a: tile(20, 76, 200, 50, '改写老代码，做的事一样', 'ok', W), y: text(236, 106, '✓ 再工程', 'ok', BIG), b: tile(20, 160, 200, 50, '改写老代码，再加送餐', 'bad', W), n: text(236, 190, '✕ 不是', 'bad', BIG) } },
  ],
  after: 1, at: { 'q17.0': 1, 'q17.1': 5, q18: 1 },
};

// ---- 再工程的 5 件事 ----
const RE = [['翻译源代码', 'Source code translation', 'a'], ['逆向工程', 'Reverse engineering', 'l'], ['改进程序结构', 'Structure improvement', 'b'], ['模块化', 'Program modularisation', 'ok'], ['数据再工程', 'Data reengineering', 'a']];
const five = on => ({ ...each('f', seq(5), i => tile(24, 26 + i * 52, 128, 38, RE[i][0], on === null || on === i ? RE[i][2] : 'dim', W)), ...each('g', seq(4), i => arrow(88, 66 + i * 52, 88, 76 + i * 52, 'dim')) });
const BIT = [[30, 62, 0], [90, 86, 1], [36, 112, 1], [96, 136, 0], [30, 162, 0], [92, 186, 1]], HOME = [[218, 72], [218, 184], [278, 184], [278, 72], [218, 106], [218, 218]], PIECE = ['看菜单', '现金', '刷卡', '改菜单', '搜菜单', '扫码'];
export const n20 = {
  cover: [3, '4 36 352 228'],
  frames: [
    { say: '第 1 件，[a:翻译]：旧语言的代码，换成新语言。', en: '[a:Source code translation]', draw: { a: box(16, 84, 138, 100, '旧语言', 'dim'), a0: tile(28, 116, 114, 44, 'ADD FOOD TO T', 'dim'), g: arrow(162, 134, 196, 134, 'a'), b: box(204, 84, 138, 100, '新语言', 'a'), b0: tile(216, 116, 114, 44, 't = t + food', 'a') } },
    { say: '第 2 件，[l:逆向工程]：分析程序，[l:弄懂]它在做什么。', en: '[l:Reverse engineering]: **analyse** to **understand**', draw: { a: tile(14, 104, 92, 64, '没有文档\n的老程序', '', W), g: arrow(110, 136, 142, 136, 'l'), u: disc(178, 136, 30, 'Raj', 'l'), ut: label(178, 92, '原来是这样', 'l'), g1: arrow(212, 136, 240, 136, 'l'), d: tile(246, 104, 100, 64, '写出文档', 'l', { ...W, wait: 400 }), t: label(180, 212, '只是看懂，还没动手改', 'l', BIG) } },
    { say: '第 3 件，改[b:结构]：跳来跳去的，改成从上往下读。', en: '[b:Program structure improvement]: easier to **read**', draw: { ...each('o', seq(4), i => tile(46, 58 + i * 50, 70, 34, `第 ${[1, 3, 4, 2][i]} 步`, 'dim', W)), a0: line(46, 75, 28, 75, 'bad'), a1: line(28, 75, 28, 225, 'bad'), a2: arrow(28, 225, 42, 225, 'bad'), b0: line(116, 225, 134, 225, 'bad'), b1: line(134, 225, 134, 125, 'bad'), b2: arrow(134, 125, 120, 125, 'bad'), g: arrow(160, 150, 204, 150, 'b'), ...each('n', seq(4), i => tile(236, 58 + i * 50, 70, 34, `第 ${i + 1} 步`, 'b', W)), ...each('h', seq(3), i => arrow(271, 94 + i * 50, 271, 105 + i * 50, 'b')) } },
    { say: '第 4 件，[ok:模块化]：相关的放在一起，去掉重复。', en: '[ok:Program modularisation]: **related parts** grouped', draw: { ...each('s', seq(6), i => tile(BIT[i][0], BIT[i][1], 50, 26, PIECE[i], BIT[i][2] ? 'b' : 'a', W)), s6: tile(30, 224, 50, 26, '刷卡', 'dim', W), sx: text(88, 241, '重复的，去掉', 'bad'), g: arrow(162, 150, 196, 150, 'ok'), m0: box(206, 44, 136, 96, '菜单模块', 'a'), m1: box(206, 156, 136, 96, '付款模块', 'b'), ...each('t', seq(6), i => tile(HOME[i][0], HOME[i][1], 50, 26, PIECE[i], BIT[i][2] ? 'b' : 'a', { ...W, wait: i * 120, from: { x: BIT[i][0], y: BIT[i][1] } })) } },
    { say: '第 5 件，[a:数据]：清理乱的，重新排好。', en: '[a:Data reengineering]: **cleaned up**, **restructured**', draw: { ...each('o', seq(3), i => tile(20, 78 + i * 48, 128, 38, ['aina,  RM5', 'AINA / 5.00', 'Raj   rm 4'][i], 'dim')), g: arrow(158, 144, 192, 144, 'a'), h0: tile(202, 78, 74, 34, '姓名', '', W), h1: tile(276, 78, 64, 34, '金额', '', W), r0: tile(202, 112, 74, 34, 'Aina', 'a', W), r1: tile(276, 112, 64, 34, '5.00', 'a', D), r2: tile(202, 146, 74, 34, 'Raj', 'a', W), r3: tile(276, 146, 64, 34, '4.00', 'a', D) } },
    { say: '五件事连起来：翻译、弄懂、改结构、分模块、理数据。', en: '**the reengineering process**', draw: { ...five(null), ...each('e', seq(5), i => text(168, 49 + i * 52, RE[i][1], RE[i][2])) } },
    { say: '两个词很像：[l:逆向工程]只是[ok:再工程]里的一步。', en: '[l:reverse] engineering ≠ [ok:reengineering]', draw: { bx: box(10, 12, 156, 276, '', 'ok'), ...five(1), t0: text(182, 92, '逆向工程', 'l', BIG), t1: text(182, 112, 'reverse engineering', 'l'), t2: text(182, 132, '只求看懂', 'l'), t3: text(182, 210, '再工程', 'ok', BIG), t4: text(182, 230, 'reengineering', 'ok'), t5: text(182, 250, '这五件全做', 'ok') } },
  ],
  after: 5, at: { 'q19.0': 1, 'q19.1': 3, 'q19.2': 0 },
};

// ---- 重构是什么 ----
const same = { r0: tile(38, 176, 104, 34, '1.06', 'ok', D), r1: tile(218, 176, 104, 34, '1.06', 'ok', D) };
const tidy = more => ({ a: box(10, 60, 160, 96, '以前', 'dim'), a0: tile(22, 88, 136, 48, 'x = 1 * 1.06', 'dim'), b: box(190, 60, 160, 96, '重构以后', 'b'), b0: tile(202, 84, 136, 28, 'TAX = 0.06', 'b'), b1: tile(202, 116, 136, 28, 'x = addTax(1)', 'b'), ...more });
export const n22 = {
  cover: [0, '14 42 332 192'],
  frames: [
    { say: '程序每改一次，就[bad:变差]一点。[ok:重构]让它变得慢一些。', en: 'keep **improving** to **slow down** its **degradation**', draw: { ax: line(40, 220, 336, 220, 'dim'), ay: line(40, 50, 40, 220, 'dim'), t: text(52, 60, '好不好改', 'dim'), l0: poly(40, 80, [[0, 0], [60, 14], [120, 40], [180, 80], [240, 130]], 'bad', { cls: 'open', open: true }), l1: poly(40, 80, [[0, 0], [60, 8], [120, 18], [180, 30], [240, 44]], 'ok', { cls: 'open', open: true }), t0: label(214, 200, '不重构', 'bad', BIG), t1: label(290, 104, '常重构', 'ok', BIG), tx: label(188, 242, '改了很多次以后 →', 'dim') } },
    { say: '比如税率：把写死的数，换成一个[b:有名字]的常量和函数。', en: 'improve the **structure**', draw: tidy({}) },
    { say: '改前改后，算出来[ok:一样]。重构[bad:不加功能]。', en: 'it does **not add functionality**', draw: tidy({ ...same, g0: arrow(90, 158, 90, 172, 'dim'), g1: arrow(270, 158, 270, 172, 'dim'), e: label(180, 198, '=', 'ok', BIG) }) },
    { say: '它做 3 样：改好[b:结构]，降低[b:复杂度]，更[b:好懂]。', en: '**structure**, **complexity**, **easier to understand**', draw: { ...mini('m', 24, 60, OLD, 'dim'), g: arrow(150, 108, 184, 108, 'b'), ...mini('n', 202, 60, CLEAN, 'b'), ...each('t', seq(3), i => tile(12 + i * 114, 200, 106, 44, ['结构更好', '复杂度更低', '更好懂'][i], 'b', W)) } },
    { say: '现在先整理，以后改起来[ok:问题少]。所以叫[ok:预防]。', en: '[ok:preventative maintenance]', draw: { a: tile(14, 112, 100, 56, '现在：重构', 'b', W), g: arrow(120, 140, 156, 140, 'ok'), b: tile(162, 112, 90, 56, '以后要改', '', W), g1: arrow(258, 140, 278, 140, 'ok'), c: tile(284, 112, 68, 56, '好改 ✓', 'ok', W), t: label(180, 210, '还没出问题，就先动手', 'ok', BIG) } },
    { say: '修 bug、加按钮，都[bad:不是]重构。', en: 'the program **does the same thing**', draw: { ...each('c', seq(3), i => tile(20, 50 + i * 72, 180, 48, ['修好一个 bug', '加一个新按钮', '把长代码拆清楚'][i], i === 2 ? 'ok' : 'bad', W)), ...each('v', seq(3), i => text(216, 79 + i * 72, ['✕ 是修错', '✕ 是加功能', '✓ 是重构'][i], i === 2 ? 'ok' : 'bad', BIG)) } },
  ],
  after: 2, at: { 'q21.0': 2, 'q21.1': 4, q22: 4 },
};

// ---- 重构和再工程差在哪 ----
const COST = [24, 28, 36, 50, 70, 96, 124];
export const n23 = {
  cover: [0, '4 70 352 160'],
  frames: [
    { say: '看时间：[b:重构]一直在做；[a:再工程]是老了才大修一次。', en: '[b:continuous] or [a:after some time]?', draw: { t0: text(12, 68, '重构', 'b', BIG), ...each('r', seq(12), i => disc(34 + i * 27, 100, 8, '', 'b', { wait: i * 60 })), t1: text(12, 158, '再工程', 'a', BIG), e: tile(252, 172, 78, 46, '大修', 'a', { ...W, wait: 800 }), ax: arrow(12, 236, 348, 236, 'dim'), y0: text(12, 258, '刚开始写', 'dim'), y1: label(290, 258, '用了 8 年', 'dim') } },
    { say: '[a:再工程]：每年的维护费一直涨，才动手。', en: '[a:when costs are increasing]', draw: { ...each('c', seq(7), i => tile(24 + i * 36, 210 - COST[i], 28, COST[i], '', i > 4 ? 'bad' : 'dim', { wait: i * 100 })), ax: line(16, 211, 340, 211, 'dim'), t: text(24, 74, '每年花多少维护', 'dim'), g: arrow(300, 60, 300, 146, 'a', { wait: 700 }), gt: label(306, 48, '该大修了', 'a', BIG), e: tile(278, 152, 66, 58, '再工程', 'a', { ...W, wait: 800 }), x: label(148, 234, '第 1 年 … 第 7 年', 'dim') } },
    { say: '做法也不同：一个用[a:自动工具]，一个[b:一点一点]改。', en: '[a:automated tools] or [b:small improvements]', draw: { a: tile(20, 60, 90, 60, '老系统', '', W), ag: arrow(114, 90, 140, 90, 'a'), at: tile(146, 60, 74, 60, '工具', 'a', W), ag2: arrow(224, 90, 250, 90, 'a'), ab: tile(256, 60, 84, 60, '新系统', 'a', W), l: line(16, 146, 344, 146, 'dim'), ...each('s', seq(5), i => tile(20 + i * 66, 176, 56, 40, ['改一点', '再一点', '再一点', '再一点', '…'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '一样的地方：都更好懂、更好改，[ok:功能都不变]。', en: 'both **keep the functionality**', draw: { a: tile(20, 60, 130, 46, '再工程', 'a', BIG), b: tile(210, 60, 130, 46, '重构', 'b', BIG), g0: arrow(85, 110, 85, 140, 'dim'), g1: arrow(275, 110, 275, 140, 'dim'), ...each('c', seq(2), i => tile(20, 146 + i * 56, 320, 44, ['更好懂、更好改', '功能不变'][i], 'ok', BIG)) } },
    { say: '三样对着看：何时、做法、目的。', en: '[a:reengineering] vs [b:refactoring]', draw: versus('再工程', '重构', [['何时', '花费上涨时\nafter some time', '一直做\ncontinuous', 'a', 'b'], ['做法', '用工具处理老系统\nautomated tools', '一点一点改\nsmall improvements', 'a', 'b'], ['目的', '更好维护的新系统\nmore maintainable', '不让结构变坏\navoid degradation', 'a', 'b']], { w: 56, top: 56, h: 56, gap: 8 }) },
    { say: '做题先找[l:时间]的词。', en: 'look for the [l:time] words', draw: cue([['continuous', '重构', 'refactoring', 'b'], ['after some time', '再工程', 'reengineering', 'a'], ['costs are\nincreasing', '再工程', 'reengineering', 'a']], { w: 128 }) },
  ],
  after: 4, at: { 'q23.0': 1, 'q23.1': 0 },
};

// ---- 代码的 5 种坏味道 ----
const LN = (p, x, y, n, tone, w = 60) => each(p, seq(n), i => line(x, y + i * 11, x + w - (i % 3) * 14, y + i * 11, tone));
export const n24 = {
  cover: [1, '4 26 352 246'],
  frames: [
    { say: '第 1 种，[bad:重复代码]：一样的代码写在好几处。合成一个。', en: '[bad:Duplicate code] → **one method**', draw: { ...each('b', seq(3), i => tile(20, 40 + i * 76, 110, 60, '算折扣', 'bad', W)), ...each('g', seq(3), i => arrow(136, 70 + i * 76, 206, 134 + i * 12, 'dim')), o: tile(214, 112, 126, 68, '算折扣\n只写一次', 'ok', { ...W, wait: 400 }) } },
    { say: '第 2 种，[bad:方法太长]：一个管太多。拆成几个短的。', en: '[bad:Long methods] → **shorter methods**', draw: { a: box(30, 34, 110, 230, '下单()', 'bad'), ...LN('l', 44, 64, 17, 'bad', 84), g: arrow(152, 150, 196, 150, 'ok'), ...each('s', seq(3), i => box(210, 34 + i * 80, 122, 70, ['点餐()', '算钱()', '打印()'][i], 'ok', { wait: i * 200 })), ...Object.assign({}, ...seq(3).map(i => LN(`s${i}l`, 224, 64 + i * 80, 3, 'ok', 92))) } },
    { say: '第 3 种，[bad:switch]：按类型分情况，散在各处。换成[ok:多态]。', en: '[bad:Switch statements] → [ok:polymorphism]', draw: { ...each('b', seq(3), i => tile(14, 44 + i * 74, 130, 58, ['算钱\nswitch(身份)', '打印\nswitch(身份)', '送餐\nswitch(身份)'][i], 'bad', W)), g: arrow(152, 147, 194, 147, 'ok'), ...each('o', seq(3), i => tile(202, 44 + i * 74, 144, 58, ['学生', '老师', '访客'].map(x => `${x}.算钱()\n${x}.打印()\n${x}.送餐()`)[i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '第 4 种，[bad:数据扎堆]：几个数据老在一起。包成一个对象。', en: '[bad:Data clumping] → **one object**', draw: { ...each('m', seq(3), i => tile(10, 52 + i * 66, 60, 46, ['点餐', '取餐', '退款'][i], '', W)), ...each('c', seq(9), i => tile(76 + (i % 3) * 36, 58 + Math.floor(i / 3) * 66, 32, 34, ['楼', '层', '桌'][i % 3], 'bad', W)), g: arrow(192, 141, 222, 141, 'ok'), o: box(230, 88, 116, 106, '座位', 'ok'), ...each('d', seq(3), i => tile(240 + i * 33, 126, 30, 40, ['楼', '层', '桌'][i], 'ok', W)) } },
    { say: '第 5 种，[bad:想太多]：“以后可能要用”，先写着。[ok:删掉]。', en: '[bad:Speculative generality] → **remove** it', draw: { s: box(24, 60, 200, 160, '点餐系统', ''), a: tile(38, 90, 172, 48, '点餐：天天用', '', W), b: tile(38, 154, 172, 48, '送到外国：没人用过', 'bad', W), g: arrow(216, 178, 262, 178, 'bad', { wait: 400 }), x: label(300, 184, '✕ 删掉', 'bad', { ...BIG, wait: 400 }), t: label(180, 250, '“写着吧，万一以后要用”', 'bad') } },
    { say: '重复的是[a:代码]，还是老在一起的[b:一组数据]？', en: '[a:duplicate code] or [b:data clumping]?', draw: { a0: tile(16, 60, 148, 44, 'x = 价钱 * 0.9', 'a', W), a1: tile(16, 114, 148, 44, 'x = 价钱 * 0.9', 'a', W), at: label(90, 188, '重复代码', 'a', BIG), ae: label(90, 208, 'duplicate code', 'a'), l: line(180, 46, 180, 220, 'dim'), ...each('c', seq(6), i => tile(202 + (i % 3) * 48, 60 + (i > 2 ? 54 : 0), 42, 44, ['楼', '层', '桌'][i % 3], 'b', W)), bt: label(270, 188, '数据扎堆', 'b', BIG), be: label(270, 208, 'data clumping', 'b') } },
    { say: '五种坏味道，看词认。', en: "match the **words** to the 'bad smell'", draw: cue([['several places', '重复代码', 'duplicate code', 'a'], ['does too much', '方法太长', 'long methods', 'l'], ['scattered,\nby type', 'switch 语句', 'use polymorphism', 'ok'], ['same group of\ndata items', '数据扎堆', 'data clumping', 'b'], ['in case somebody\nneeds it', '想太多的通用', 'speculative generality', 'bad']], { w: 132 }) },
  ],
  after: 6, at: { 'q24.0': 3, 'q24.1': 4, 'q24.2': 2, q25: 0 },
};
