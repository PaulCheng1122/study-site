// 第 9 章 ②：老系统值不值、怎么维护、再工程、重构。例子一直是食堂点餐系统
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, versus, vote } from './parts.js';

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

// ---- 业务价值：问 5 种人 ----
const FOLK = [['用户', '“天天用，有点慢”', 'a'], ['客户', '“我们付钱，要账单”', 'b'], ['部门', '“我这个食堂靠它”', 'l'], ['IT', '“机器老出毛病”', 'ok'], ['高层', '“全公司划算吗？”', 'bad']];
const folk = (on, y0, gap) => ({ ...each('u', seq(on.length), i => disc(46, y0 + i * gap, 28, FOLK[on[i]][0], FOLK[on[i]][2])), ...each('q', seq(on.length), i => tile(84, y0 - 22 + i * gap, 158, 44, FOLK[on[i]][1], FOLK[on[i]][2], { ...W, wait: i * 250 })) });
export const n01 = {
  cover: [3, '10 24 342 252'],
  frames: [
    { say: '老系统重不重要？只问老板[bad:一个人]，看不全。', en: 'ask [ok:different stakeholders]', draw: { s: tile(130, 60, 100, 60, '老系统', '', BIG), u0: disc(180, 194, 32, '老板', 'bad'), g0: arrow(180, 158, 180, 126, 'bad'), u1: disc(70, 194, 28, '？', 'dim'), u2: disc(290, 194, 28, '？', 'dim'), g1: line(92, 174, 130, 124, 'dim'), g2: line(268, 174, 230, 124, 'dim'), t: label(180, 254, '别的人怎么看？', '', BIG) } },
    { say: '[a:最终用户]天天用它；[b:业务客户]付钱、受影响。', en: '[a:end-users], [b:business customers]', draw: { ...folk([0, 1], 104, 86), t0: text(256, 100, '天天用', 'a', BIG), t1: text(256, 186, '付钱的', 'b', BIG) } },
    { say: '三种经理：管[l:部门]的，管[ok:电脑]的，看[bad:整个公司]的。', en: '[l:line], [ok:IT] and [bad:senior] **managers**', draw: { ...folk([2, 3, 4], 74, 72), t0: text(252, 80, '部门经理', 'l', BIG), t1: text(252, 152, 'IT 经理', 'ok', BIG), t2: text(252, 224, '高层经理', 'bad', BIG) } },
    { say: '做法：一个个[a:采访]，再把意见[l:汇总]。', en: '[a:interview], then [l:collate] the results', draw: { ...each('u', seq(5), i => disc(40, 54 + i * 48, 21, FOLK[i][0], FOLK[i][2])), ...each('k', seq(5), i => tile(76, 38 + i * 48, 70, 32, '采访', 'a', { ...W, wait: i * 200 })), ...each('g', seq(5), i => arrow(152, 54 + i * 48, 220, 126 + i * 12, 'dim', { wait: i * 200 })), s: tile(228, 106, 118, 88, '合在一起\n整理好', 'l', BIG) } },
    { say: 'collate 是[ok:合在一起整理]，[bad:不是]只挑老板的。', en: '[ok:collate] = put together', draw: vote([['5 种人的意见，合起来整理', true], ['只听老板的', false]], { y: 88, gap: 78 }) },
    { say: '五种人，看词认。', en: '**5** kinds of stakeholders', draw: cue([['use it every day', '最终用户', 'end-users', 'a'], ['pay for it', '业务客户', 'business customers', 'b'], ['one department', '部门经理', 'line managers', 'l'], ['the computers', 'IT 经理', 'IT managers', 'ok'], ['the whole company', '高层经理', 'senior managers', 'bad']], { w: 140 }) },
  ],
  after: 5, at: { q01: 3 },
};

// ---- 系统质量分 3 块 ----
const PART = [['业务过程', 'business process', 'a'], ['应用软件', 'application', 'ok'], ['环境', 'environment', 'b']];
const three = (on, more) => ({ ...each('p', seq(3), i => tile(10, 48 + i * 70, 144, 58, `${PART[i][0]}\n${PART[i][1]}`, on === null || on === i ? PART[i][2] : 'dim', W)), ...more });
export const n03 = {
  cover: [2, '4 40 352 212'],
  frames: [
    { say: '系统的[l:质量]，分 3 块评。', en: '[l:system quality]: **3** parts', draw: three(null, { t0: text(170, 84, '大家怎么做事', 'a', BIG), t1: text(170, 154, '程序自己', 'ok', BIG), t2: text(170, 224, '硬件、操作系统', 'b', BIG) }) },
    { say: '评[a:业务过程]：帮得上公司[a:现在的目标]吗？', en: '[a:business process]: **current goals**', draw: three(0, { g: line(158, 77, 184, 77, 'a'), a: tile(190, 52, 160, 50, '现在的目标：\n让学生用手机点', 'a', W), b: tile(190, 120, 160, 50, '老系统：\n只能到柜台点', 'bad', { ...W, wait: 300 }), x: label(270, 200, '帮不上 ✕', 'bad', BIG) }) },
    { say: '评[b:环境]：好不好用？维护它贵不贵？', en: '[b:environment]: **effective**? **expensive**?', draw: three(2, { g: line(158, 217, 184, 217, 'b'), a: tile(190, 192, 160, 50, '服务器每月坏 3 次', 'b', W), b: tile(190, 124, 160, 50, '修一次 RM 800', 'bad', { ...W, wait: 300 }) }) },
    { say: '评[ok:应用]：这个软件[ok:本身]，质量怎么样？', en: '[ok:application]: the **quality** of the software itself', draw: three(1, { g: line(158, 147, 184, 147, 'ok'), b: box(190, 60, 160, 174, '程序的代码', 'ok'), ...each('c', seq(3), i => tile(202, 92 + i * 46, 136, 36, ['f9(q, zz)', 'k = k + 7', 'go(3)'][i], '', D)), }) },
    { say: '操作系统老崩溃，算[b:环境]，不算应用。', en: 'operating system → [b:environment]', draw: cue([['操作系统老崩溃', '环境', 'environment', 'b'], ['服务器很贵', '环境', 'environment', 'b'], ['程序写得乱', '应用', 'application', 'ok']], { w: 140 }) },
  ],
  after: 4,
};

// ---- 评环境的 5 个因素 ----
export const n05 = {
  cover: [1, '20 40 320 190'],
  frames: [
    { say: '第 1 样，[a:供应商]：卖机器的公司，还在吗？', en: '[a:supplier stability]: still in **existence**?', draw: { s: tile(14, 100, 116, 84, '食堂的\n服务器', '', BIG), g: arrow(136, 142, 216, 142, 'bad'), t: label(176, 128, '坏了找它', 'bad'), c: tile(224, 100, 122, 84, '卖机器的公司', 'a', W), x: label(285, 212, '已经关门 ✕', 'bad', BIG) } },
    { say: '第 2 样，[bad:坏得多不多]：机器坏，或者软件崩溃。', en: '[bad:failure rate]', draw: { t: text(34, 52, '这个月，坏了 5 天', 'bad', BIG), ...each('d', seq(28), i => tile(34 + (i % 7) * 42, 68 + Math.floor(i / 7) * 42, 36, 36, `${i + 1}`, [3, 9, 10, 18, 25].includes(i) ? 'bad' : 'dim', W)) } },
    { say: '第 3 样，[b:多老了]：越老，越过时。', en: '[b:age]: the older, the more **obsolete**', draw: { l: line(30, 160, 330, 160, 'dim'), d0: disc(56, 160, 9, '', 'b'), d1: disc(304, 160, 9, '', 'b'), a: tile(14, 84, 100, 52, '买来的时候\n最新款', 'ok', W), b: tile(246, 84, 104, 52, '零件都\n停产了', 'bad', { ...W, wait: 300 }), t0: label(56, 194, '二十年前', '', BIG), t1: label(304, 194, '现在', '', BIG) } },
    { say: '第 4 样，[l:够不够快]：慢得影响用户吗？', en: '[l:performance]: is it **adequate**?', draw: { u: disc(48, 142, 32, 'Aina', ''), g: arrow(84, 142, 122, 142, 'dim'), s: tile(128, 108, 92, 68, '点一下\n“付款”', '', W), g1: arrow(224, 142, 250, 142, 'l'), r: tile(256, 108, 94, 68, '等 12 秒', 'l', { ...BIG, wait: 300 }), t: label(180, 222, '后面排了一长队', 'bad', BIG) } },
    { say: '第 5 样，[ok:要多少支持]：太贵，就考虑换掉。', en: '[ok:support requirements]: too much → **replacement**', draw: { t0: text(14, 74, '每年的支持费', 'ok', BIG), a: tile(14, 86, 270, 40, '4 万', 'bad', BIG), t1: text(14, 160, '换一台新的', '', BIG), b: tile(14, 172, 200, 40, '3 万', '', BIG), t: text(228, 198, '← 考虑换掉', 'ok', { ...BIG, wait: 400 }) } },
    { say: '五样，看词认。', en: '**5** factors', draw: cue([['the seller closed', '供应商稳不稳', 'supplier stability', 'a'], ['crashes often', '坏得多不多', 'failure rate', 'bad'], ['old, obsolete', '多老了', 'age', 'b'], ['users wait', '够不够快', 'performance', 'l'], ['costs too much', '要多少支持', 'support requirements', 'ok']], { w: 132 }) },
  ],
  after: 5, at: { q05: 0 },
};

// ---- 评应用 ①：代码和文档 ----
export const n06 = {
  cover: [0, '10 60 340 150'],
  frames: [
    { say: '第 1 样，[a:好不好懂]：这行代码在算什么？', en: '[a:understandability]: the **source code**', draw: { a: tile(20, 74, 230, 50, 'k9 = q * w', 'bad', D), at: text(264, 104, '看不懂 ✕', 'bad', BIG), b: tile(20, 158, 230, 50, '总价 = 单价 * 份数', 'ok', { ...W, wait: 300 }), bt: text(264, 188, '一看就懂 ✓', 'ok', BIG) } },
    { say: '第 2 样，[b:文档]：完整吗？一致吗？是最新的吗？', en: '[b:documentation]: **complete, consistent, current**', draw: { ...each('k', seq(3), i => tile(12 + i * 116, 82, 104, 96, ['缺了\n第 3 章', '两页说得\n不一样', '十年前\n写的'][i], 'b', { ...W, wait: i * 250 })), ...each('t', seq(3), i => label(64 + i * 116, 206, ['不完整 ✕', '不一致 ✕', '不是最新 ✕'][i], 'bad', BIG)) } },
    { say: '第 3 样，[l:数据]：有数据模型吗？重复多吗？', en: '[l:data]: a **data model**? **duplicated**?', draw: { ...each('b', seq(3), i => box(12 + i * 116, 62, 104, 130, ['点餐', '会员', '记账'][i], '')), ...each('k', seq(3), i => tile(22 + i * 116, 94, 84, 36, 'Aina', 'l', { ...W, wait: i * 200 })), ...each('v', seq(3), i => tile(22 + i * 116, 142, 84, 36, ['12 块', '21 块', '12 块'][i], i === 1 ? 'bad' : 'l', W)), t: label(180, 226, '同一个人，存了 3 次', 'bad', BIG) } },
    { say: '第 4 样，[ok:性能]：这个程序够快吗？', en: '[ok:performance] of the **application**', draw: { a: tile(20, 104, 130, 72, '出一张\n每月报表', '', BIG), g: arrow(156, 140, 206, 140, 'ok'), b: tile(214, 104, 126, 72, '40 分钟', 'bad', { ...BIG, wait: 300 }) } },
    { say: '第 5 样，[bad:语言]：还有编译器吗？还有人用吗？', en: '[bad:programming language]: **modern compilers**?', draw: { a: tile(10, 104, 92, 72, '源代码\n很老的语言', '', W), g0: arrow(106, 140, 130, 140, 'dim'), b: tile(136, 104, 92, 72, '编译器\n找不到 ✕', 'bad', W), g1: arrow(232, 140, 256, 140, 'dim'), c: tile(262, 104, 88, 72, '能跑的\n程序？', 'dim', W) } },
    { say: 'performance 两边都有。看是[b:机器]慢，还是[ok:程序]慢。', en: '[b:environment] or [ok:application]?', draw: { a: tile(14, 74, 156, 60, '机器太旧，\n什么程序都慢', 'b', W), g0: arrow(92, 140, 92, 164, 'b'), at: label(92, 188, '环境', 'b', BIG), ae: label(92, 210, 'environment', 'b'), l: line(180, 64, 180, 220, 'dim'), b: tile(190, 74, 156, 60, '别的都快，\n只有这个程序慢', 'ok', W), g1: arrow(268, 140, 268, 164, 'ok'), bt: label(268, 188, '应用', 'ok', BIG), be: label(268, 210, 'application', 'ok') } },
    { say: '五样，看词认。', en: '**5** factors', draw: cue([['hard to read', '好不好懂', 'understandability', 'a'], ['not complete', '文档', 'documentation', 'b'], ['duplicated', '数据', 'data', 'l'], ['not fast enough', '性能', 'performance', 'ok'], ['no compiler', '编程语言', 'programming language', 'bad']], { w: 128 }) },
  ],
  after: 6, at: { q06: 0 },
};

// ---- 软件维护是什么 ----
const when = more => ({ l: line(14, 170, 346, 170, 'dim'), v: line(180, 90, 180, 200, 'ok'), vt: label(180, 80, '上线，开始用', 'ok', BIG), d: label(90, 228, '开发、测试', 'a', BIG), m: label(270, 228, '维护', 'l', BIG), me: label(270, 248, 'maintenance', 'l'), ...more });
export const n09 = {
  cover: [1, '10 60 340 190'],
  frames: [
    { say: '程序[ok:已经在用]了，再去改它，就叫[l:维护]。', en: '[l:maintenance]: **modify** it after it is [ok:in use]', draw: when({ ...each('k', seq(3), i => disc(216 + i * 52, 170, 18, '改', 'l', { wait: 300 + i * 250 })) }) },
    { say: '同样是改 bug：[a:上线前]是开发、测试，[l:上线后]才是维护。', en: '[l:after] it is in use → **maintenance**', draw: when({ a: tile(34, 116, 112, 40, '改 bug', 'a', W), b: tile(214, 116, 112, 40, '改 bug', 'l', { ...W, wait: 300 }), da: disc(90, 170, 7, '', 'a'), db: disc(270, 170, 7, '', 'l') }) },
    { say: '一般[bad:不会大改架构]。几大块还是那几大块。', en: 'no **major** change to the [bad:architecture]', draw: { ...each('b', seq(2), i => box(14 + i * 192, 60, 140, 150, ['维护前', '维护后'][i], '')), ...each('k', seq(6), i => tile(28 + Math.floor(i / 3) * 192, 92 + (i % 3) * 38, 112, 32, ['界面', '点餐、付款', '数据'][i % 3], i === 4 ? 'l' : 'dim', W)), g: arrow(160, 135, 200, 135, 'dim'), t: label(276, 236, '只动了里面一点', 'l', BIG) } },
    { say: '做法：[b:改]现有的部件，或者[ok:加]新的部件。', en: '[b:modify] existing components, [ok:add] new ones', draw: { b: box(20, 60, 210, 160, '点餐系统', ''), k0: tile(34, 92, 86, 46, '点餐', '', W), k1: tile(130, 92, 86, 46, '付款', 'b', W), k2: tile(34, 154, 86, 46, '打印', '', W), k3: tile(130, 154, 86, 46, '+ 预约', 'ok', { ...W, from: { x: 270, y: 154 } }), t0: text(244, 120, '改了一下', 'b', BIG), t1: text(244, 182, '新加的', 'ok', BIG) } },
    { say: '[a:定制软件]多说“维护”，[b:通用产品]多说“演化”。', en: '[a:custom software]; [b:generic products] **evolve**', draw: { a: tile(14, 70, 156, 60, '定制软件\n只给 Siti 的食堂', 'a', W), g0: arrow(92, 136, 92, 160, 'a'), at: label(92, 186, '维护', 'a', BIG), ae: label(92, 208, 'maintain', 'a'), l: line(180, 60, 180, 220, 'dim'), b: tile(190, 70, 156, 60, '通用产品\n谁都能买', 'b', W), g1: arrow(268, 136, 268, 160, 'b'), bt: label(268, 186, '演化出新版', 'b', BIG), be: label(268, 208, 'evolve', 'b') } },
    { say: '先看[l:时间]：用起来以后改的，才算。', en: '[l:in use], then **modified**', draw: vote([['上线以后，再改', true], ['交付以前，改 bug', false], ['把整个架构重做', false]]) },
  ],
  after: 5, at: { 'q07.0': 1, 'q07.1': 2 },
};

// ---- 维护的力气花在哪 ----
const SHARE = [['加功能、改功能', 58, 'a'], ['修错', 24, 'bad'], ['适应环境', 19, 'b']];
const share = (on, more) => ({ ...each('t', seq(3), i => text(14, 60 + i * 70, SHARE[i][0], on.includes(i) ? SHARE[i][2] : 'dim', BIG)), ...each('b', seq(3), i => tile(14, 70 + i * 70, on.includes(i) ? SHARE[i][1] * 4.4 : 40, 34, on.includes(i) ? `${SHARE[i][1]}%` : '？', on.includes(i) ? SHARE[i][2] : 'dim', BIG)), ...more });
export const n11 = {
  cover: [2, '6 40 300 210'],
  frames: [
    { say: '一说维护，就想到[bad:修错]。它其实只占[bad:四分之一]左右。', en: '[bad:fault repair]: 24%', draw: share([1]) },
    { say: '[a:加功能、改功能]最花力气，[a:过半]。', en: '[a:functionality addition or modification]: 58%', draw: share([0, 1]) },
    { say: '[b:适应环境]最少，占 19%。', en: '[b:environmental adaptation]: 19%', draw: share([0, 1, 2], { n: text(130, 232, '加起来 101%，是四舍五入', 'dim') }) },
    { say: '加功能为什么最多？客户[a:一直要新的]，还要更快。', en: 'customers keep asking for [a:new functionality]', draw: { u: disc(46, 142, 32, 'Siti', 'a'), ...each('k', seq(4), i => tile(100, 48 + i * 50, 150, 40, ['1 月：要能预约', '3 月：要优惠券', '5 月：要快一点', '7 月：要能送餐'][i], 'a', { ...W, wait: i * 250 })), t: text(264, 146, '没完没了', 'a', BIG) } },
    { say: '修错：崩溃、算错。适应：新系统、新硬件。', en: '[bad:fault repair], [b:environmental adaptation]', draw: { a: box(10, 50, 164, 190, '修错', 'bad'), ...each('k', seq(3), i => tile(24, 82 + i * 50, 136, 40, ['崩溃', '安全问题', '结果算错'][i], 'bad', W)), b: box(186, 50, 164, 190, '适应环境', 'b'), ...each('m', seq(3), i => tile(200, 82 + i * 50, 136, 40, ['新的操作系统', '新的硬件', '新的浏览器'][i], 'b', W)) } },
    { say: '问“哪种最花力气”，[bad:别选]修错。', en: 'the most effort: [ok:functionality]', draw: vote([['加功能、改功能  58%', true], ['修错  24%', false], ['适应环境  19%', false]]) },
  ],
  after: 5,
};

// ---- 维护为什么贵 ----
export const n12 = {
  cover: [2, '4 60 352 160'],
  frames: [
    { say: '维护花的钱，大约是开发的 [bad:2 到 100 倍]。', en: 'often [bad:2 to 100 times] the development cost', draw: { t0: text(14, 66, '开发：1 万', '', BIG), a: tile(14, 76, 16, 32, '', 'a'), t1: text(14, 138, '维护，少的：2 万', '', BIG), b: tile(14, 148, 32, 32, '', 'bad', { wait: 250 }), t2: text(14, 210, '维护，多的：100 万', 'bad', BIG), c: tile(14, 220, 332, 32, '太长了，画不下 →', 'bad', { ...W, wait: 500 }) } },
    { say: '有[a:技术]的原因，也有[b:非技术]的原因。', en: '[a:technical] and [b:non-technical] factors', draw: { a: box(10, 60, 164, 160, '技术的', 'a'), a0: tile(24, 94, 136, 46, '结构越来越乱', 'a', W), a1: tile(24, 154, 136, 46, '语言太老', 'a', W), b: box(186, 60, 164, 160, '非技术的', 'b'), b0: tile(200, 94, 136, 46, '换了一批人', 'b', W), b1: tile(200, 154, 136, 46, '没人爱做', 'b', W) } },
    { say: '每修一次，[bad:结构]就坏一点，下次更难改。', en: 'maintenance [bad:corrupts the structure]', draw: { ...mini('m', 24, 84, CLEAN, 'ok'), g: arrow(148, 133, 210, 133, 'bad'), ...mini('q', 226, 84, OLD, 'bad'), ...each('t', seq(2), i => label(79 + i * 202, 218, ['刚写好', '改了 20 次'][i], ['ok', 'bad'][i], BIG)) } },
    { say: '软件[b:老了]，支持费也高：老语言、老编译器。', en: '[b:ageing] software: high **support costs**', draw: { s: tile(14, 104, 110, 76, '二十年的\n老程序', 'b', BIG), g0: arrow(130, 126, 172, 102, 'b'), g1: arrow(130, 158, 172, 184, 'b'), a: tile(178, 76, 168, 52, '老编译器：每年 RM 9000', 'bad', W), b: tile(178, 158, 168, 52, '会老语言的人：很贵', 'bad', { ...W, wait: 300 }) } },
    { say: '“写完，钱就花得差不多了”？[bad:错]。', en: 'usually [ok:greater than] development costs', draw: vote([['维护常常比开发还贵', true], ['写完，主要的钱就花完了', false]], { y: 88, gap: 78 }) },
  ],
  after: 4,
};

// ---- 为什么维护时加功能更贵 ----
export const n13 = {
  cover: [1, '6 50 348 182'],
  frames: [
    { say: '同一个功能，[bad:上线以后]再加，更贵。', en: 'adding it [bad:later] costs more', draw: { t0: text(14, 82, '开发的时候加', 'ok', BIG), a: tile(14, 94, 96, 42, '3 天', 'ok', BIG), t1: text(14, 176, '上线以后加', 'bad', BIG), b: tile(14, 188, 320, 42, '10 天', 'bad', { ...BIG, wait: 300 }) } },
    { say: '原因 1：[a:换了新团队]，得先看懂。', en: 'a [a:new team] has to **understand** the program', draw: { u: disc(48, 90, 32, 'Wei', 'a'), q: tile(92, 66, 168, 48, '“我没写过这个……”', 'a', W), t: text(14, 168, '10 天里：', '', BIG), a: tile(14, 180, 200, 44, '看懂它：6 天', 'a', W), b: tile(218, 180, 128, 44, '动手：4 天', '', { ...W, wait: 300 }) } },
    { say: '原因 2：开发和维护分开，写的人[b:没有动力]写好。', en: 'no [b:incentive] to write **maintainable** code', draw: { a: box(10, 60, 150, 100, 'Raj 的组：只管写', 'b'), a0: disc(85, 118, 28, 'Raj', 'b'), g: arrow(166, 112, 196, 112, 'dim'), b: box(202, 60, 150, 100, 'Wei 的组：只管修', ''), b0: disc(277, 118, 28, 'Wei', ''), q: tile(10, 184, 190, 44, '“乱一点，反正不是我修”', 'bad', { ...W, wait: 350 }) } },
    { say: '原因 3：[l:没人爱做]，常常派经验少的人去。', en: '[l:unpopular] work, **inexperienced** staff', draw: { a: tile(14, 62, 130, 56, '做新系统', '', BIG), ...each('u', seq(5), i => disc(174 + i * 38, 90, 16, '', '')), b: tile(14, 160, 130, 56, '维护老系统', 'l', BIG), v: disc(188, 188, 28, '新人', 'l'), t: text(228, 194, '只有新来的', 'l', BIG) } },
    { say: '原因 4：程序越老，[bad:结构越差]，越难改。', en: 'as a program **ages**, its [bad:structure degrades]', draw: { ...each('k', seq(3), i => tile(40 + i * 104, 206 - [30, 70, 130][i], 70, [30, 70, 130][i], ['1 天', '3 天', '6 天'][i], ['ok', 'b', 'bad'][i], { ...BIG, wait: i * 250 })), ...each('t', seq(3), i => label(75 + i * 104, 230, ['第 1 年', '第 3 年', '第 5 年'][i], '', BIG)), ax: line(20, 207, 340, 207, 'dim'), h: text(20, 62, '改一处要几天', 'bad', BIG) } },
    { say: 'incentive 是[ok:动力]，[bad:不是]能力。', en: '[ok:incentive] = a reason to do it', draw: vote([['没有理由去写好\nno incentive', true], ['不会写\nno ability', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '四个原因，看词认。', en: '**4** reasons', draw: cue([['understand the\nprogram first', '换了新团队', 'new team', 'a'], ['separate teams', '没有动力', 'no incentive', 'b'], ['inexperienced\nstaff', '没人爱做', 'unpopular work', 'l'], ['the program\nages', '结构变坏', 'structure degrades', 'bad']], { w: 134 }) },
  ],
  after: 6, at: { q11: 2 },
};

// ---- 维护预测：猜 3 样 ----
export const n15 = {
  cover: [1, '10 40 340 190'],
  frames: [
    { say: '哪里会出问题、会花很多钱？提前[l:估一估]，好做预算。', en: '[l:maintenance prediction]', draw: { ...each('k', seq(3), i => tile(30 + i * 108, 186 - [60, 84, 110][i], 80, [60, 84, 110][i], ['2 万', '3 万', '？'][i], i === 2 ? 'l' : '', { ...BIG, wait: i * 200 })), ...each('t', seq(3), i => label(70 + i * 108, 210, ['去年', '今年', '明年'][i], i === 2 ? 'l' : '', BIG)), ax: line(14, 187, 346, 187, 'dim'), h: text(14, 60, '花在维护上的钱', '', BIG) } },
    { say: '第 1 样，[a:好不好维护]：哪些部分最贵？', en: '[a:maintainability]: the most **expensive** parts', draw: { b: box(40, 46, 280, 180, '点餐系统，每块一年要花', ''), ...each('k', seq(4), i => tile(56 + (i % 2) * 128, 80 + Math.floor(i / 2) * 70, 120, 58, ['点餐\nRM 800', '付款\nRM 9000', '菜单\nRM 500', '打印\nRM 700'][i], i === 1 ? 'a' : 'dim', { ...W, wait: i * 150 })) } },
    { say: '第 2 样，[b:会有多少改动]：几个请求？碰到哪些部分？', en: '[b:system changes]: how many **change requests**?', draw: { ...each('r', seq(5), i => tile(20, 50 + i * 40, 104, 32, `请求 ${i + 1}`, 'b', { ...W, wait: i * 150 })), g: arrow(132, 146, 184, 146, 'b'), s: box(192, 64, 156, 160, '最可能碰到', ''), k0: tile(206, 96, 128, 48, '菜单', 'b', BIG), k1: tile(206, 158, 128, 48, '打印', 'dim', BIG) } },
    { say: '第 3 样，[ok:要花多少钱]：明年多少？一辈子多少？', en: '[ok:maintenance costs]: **next year**, **lifetime**', draw: { l: line(20, 150, 340, 150, 'dim'), ...each('d', seq(7), i => disc(40 + i * 46, 150, 7, '', i ? 'dim' : 'ok')), a: tile(14, 74, 110, 48, '明年：3 万', 'ok', W), g: arrow(40, 126, 40, 140, 'ok'), l1: line(40, 172, 316, 172, 'ok'), b: tile(90, 186, 180, 48, '用到退役：一共 25 万', 'ok', { ...W, wait: 300 }), t: label(316, 134, '退役', 'dim') } },
    { say: '总花费看两样：改[b:多少次]，每次[a:多好改]。', en: '[b:number of changes] and [a:maintainability]', draw: { a: tile(14, 66, 150, 60, '改多少次\nnumber of changes', 'b', W), b: tile(196, 66, 150, 60, '好不好改\nmaintainability', 'a', W), g0: arrow(89, 130, 150, 164, 'dim'), g1: arrow(271, 130, 210, 164, 'dim'), c: tile(110, 170, 140, 54, '一共花多少', 'ok', BIG) } },
    { say: '方向别反：每改一次，可维护性[bad:降低]。', en: 'every change [bad:reduces] its **maintainability**', draw: { ...each('k', seq(4), i => tile(26 + i * 80, 78 + i * 30, 62, 128 - i * 30, '', ['ok', 'ok', 'b', 'bad'][i], { wait: i * 250 })), ...each('t', seq(4), i => label(57 + i * 80, 230, ['刚写好', '改 1 次', '改 2 次', '改 3 次'][i], '', BIG)), ax: line(14, 207, 346, 207, 'dim'), h: text(150, 66, '有多好改 ↓', 'bad', BIG) } },
  ],
  after: 5, at: { 'q12.0': 1 },
};

// ---- 改动预测：和环境的关系 ----
const OUT = [['银行', 14, 50], ['短信', 266, 50], ['学生证', 14, 196], ['打印机', 266, 196]];
const linked = (hot, tone, more) => ({ ...each('l', seq(4), i => line(OUT[i][1] ? OUT[i][1] + (i % 2 ? 0 : 80) : 0, OUT[i][2] + 20, i % 2 ? 230 : 130, i < 2 ? 126 : 160, i === hot ? tone : 'dim')), ...each('o', seq(4), i => tile(OUT[i][1], OUT[i][2], 80, 40, OUT[i][0], i === hot ? tone : '', W)), s: tile(130, 114, 100, 58, '点餐系统', tone, BIG), ...more });
export const n16 = {
  cover: [0, '6 40 348 206'],
  frames: [
    { say: '和外面[bad:绑得很紧]：银行一改，它就得跟着改。', en: '[bad:tightly coupled] to its **environment**', draw: linked(0, 'bad', { t: label(54, 114, '改了！', 'bad', BIG), t1: label(180, 200, '也得改', 'bad', { ...BIG, wait: 350 }) }) },
    { say: '看 3 样。第 1，[a:接口]：越多、越复杂，越常改。', en: '[a:interfaces]: how many, how **complex**', draw: { ...each('k', seq(2), i => tile(120, 78 + i * 100, 120, 48, ['系统甲', '系统乙'][i], '', BIG)), ...each('p', seq(1), () => disc(270, 102, 10, '', 'a')), pl: line(240, 102, 260, 102, 'a'), ...each('q', seq(3), i => disc(270, 178 + i * 24, 9, '', 'a', { wait: i * 100 })), ...each('r', seq(3), i => disc(90, 178 + i * 24, 9, '', 'a', { wait: 300 + i * 100 })), ...each('m', seq(3), i => line(240, 202, 261, 178 + i * 24, 'a')), ...each('n', seq(3), i => line(120, 202, 99, 178 + i * 24, 'a')), t0: text(290, 108, '1 个', '', BIG), t1: text(290, 208, '6 个', 'a', BIG), t2: label(180, 258, '乙要改得更勤', 'a', BIG) } },
    { say: '第 2，[b:易变的需求]有多少：天生就容易变的。', en: '[b:inherently volatile] requirements', draw: { ...each('k', seq(4), i => tile(24, 48 + i * 52, 170, 42, ['税率', '每周的优惠', '过节的菜单', '能付款'][i], i < 3 ? 'b' : 'dim', BIG)), ...each('t', seq(4), i => text(210, 74 + i * 52, ['每年变', '每周变', '一年变几次', '一直不变'][i], i < 3 ? 'b' : 'dim', BIG)) } },
    { say: '第 3，用在哪些[l:业务过程]里。过程自己也会变。', en: 'the [l:business processes] also **evolve**', draw: { ...each('k', seq(3), i => tile(14, 58 + i * 62, 140, 48, ['堂食', '打包', '团体订餐'][i], i === 1 ? 'l' : '', BIG)), ...each('g', seq(3), i => arrow(160, 82 + i * 62, 226, [126, 144, 162][i], i === 1 ? 'l' : 'dim')), s: tile(234, 108, 112, 72, '点餐系统', '', BIG), t: label(290, 218, '打包要收盒子钱了', 'l'), t1: label(290, 238, '系统也得改', 'l', BIG) } },
    { say: 'volatile 是[ok:容易变]，说的是[ok:需求]，不是代码差。', en: '[ok:volatile] = likely to change', draw: vote([['需求容易变\nvolatile requirements', true], ['代码写得差\nbad code', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '看词认。', en: 'match the **words**', draw: cue([['must change with\nits environment', '绑得紧', 'tightly coupled', 'bad'], ['many links', '接口多', 'system interfaces', 'a'], ['likely to change', '易变的需求', 'volatile requirements', 'b'], ['processes evolve', '业务过程', 'business processes', 'l']], { w: 142 }) },
  ],
  after: 5, at: { q13: 0, q14: 4 },
};

// ---- 复杂度度量 ----
const dozen = tone => each('p', seq(12), i => tile(24 + (i % 4) * 80, 48 + Math.floor(i / 4) * 58, 70, 48, ['点餐', '菜单', '付款', '打印', '会员', '座位', '进货', '折扣', '报表', '登录', '短信', '设置'][i], tone(i), W));
export const n17 = {
  cover: [4, '16 40 330 180'],
  frames: [
    { say: '部件越[bad:复杂]，越[bad:难维护]。', en: 'more [bad:complex] → harder to **maintain**', draw: { a: box(14, 50, 150, 140, '简单的', 'ok'), ...each('l', seq(4), i => line(34, 90 + i * 24, 134, 90 + i * 24, 'ok')), at: label(89, 220, '改一处：1 小时', 'ok', BIG), b: box(196, 50, 150, 140, '复杂的', 'bad'), ...each('m', seq(7), i => line(210 + [0, 14, 28, 42, 28, 14, 0][i], 84 + i * 15, 300 + [0, 14, 28, 34, 20, 14, 0][i], 84 + i * 15, 'bad')), bt: label(271, 220, '改一处：2 天', 'bad', BIG) } },
    { say: '看 3 样。第 1，[a:控制结构]：if 和循环，套了几层？', en: '[a:control structures]', draw: { b0: box(20, 40, 320, 206, '如果是中午', 'a'), b1: box(42, 70, 276, 164, '每一张订单', 'a'), b2: box(64, 100, 232, 122, '如果是会员', 'a'), b3: box(86, 130, 188, 80, '每一道菜', 'a'), k: tile(104, 160, 152, 36, '打折', '', W) } },
    { say: '第 2，[b:数据结构]：数据组织得复不复杂？', en: '[b:data structures]', draw: { a: tile(14, 52, 90, 40, '价钱', 'ok', W), at: text(116, 78, '简单：一个数', 'ok', BIG), ...each('k', seq(4), i => tile(14 + i * 86, 128 + i * 28, 78, 40, ['订单', '每份', '加料', '每种的价'][i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(3), i => line(92 + i * 86, 148 + i * 28, 100 + i * 86, 160 + i * 28, 'dim')), t: text(14, 236, '复杂：一层里面又一层', 'b', BIG) } },
    { say: '第 3，[l:大小]：对象、方法、模块有多大？', en: '[l:size] of objects, methods and modules', draw: { a: tile(60, 170, 80, 40, '20 行', 'ok', W), at: label(100, 234, '方法甲', 'ok', BIG), b: tile(210, 50, 90, 160, '900 行', 'l', { ...BIG, wait: 250 }), bt: label(255, 234, '方法乙', 'l', BIG), ax: line(20, 211, 340, 211, 'dim') } },
    { say: '大部分力气，花在[bad:少数几个]部件上。', en: 'a [bad:relatively small number] of components', draw: { ...dozen(i => (i === 2 || i === 7 ? 'bad' : 'dim')), t: label(180, 244, '12 个里，就这 2 个最费事', 'bad', BIG) } },
    { say: '想省钱，就把这几个复杂的，[ok:换成简单的]。', en: '[ok:replace] complex components with **simpler** ones', draw: { ...dozen(i => (i === 2 || i === 7 ? 'ok' : 'dim')), t: label(180, 244, '只换 2 个，不用全改', 'ok', BIG) } },
  ],
  after: 5,
};

// ---- 过程度量：4 个数 ----
const MON = ['3 月', '4 月', '5 月'];
const grow = (n, word, tone) => ({ ...each('m', seq(3), i => label(70 + i * 110, 238, MON[i], '', BIG)), ...Object.assign({}, ...seq(3).map(c => each(`c${c}`, seq(n[c]), i => tile(30 + c * 110, 188 - i * 32, 80, 28, word, tone, { ...W, wait: c * 250 + i * 60 })))), ax: line(14, 218, 346, 218, 'dim') });
export const n18 = {
  cover: [3, '16 40 330 190'],
  frames: [
    { say: '4 个数，涨了就不妙。第 1，[a:修错的请求]越来越多。', en: 'number of [a:corrective maintenance] requests', draw: grow([1, 3, 5], '报 bug', 'a') },
    { say: '第 2，[b:影响分析]要多久：受影响的部件越来越多。', en: 'average time for [b:impact analysis]', draw: { ...each('m', seq(3), i => text(14, 88 + i * 66, MON[i], '', BIG)), ...Object.assign({}, ...[1, 3, 6].map((n, r) => each(`r${r}`, seq(n), i => tile(64 + i * 32, 66 + r * 66, 28, 32, '', 'b', { wait: r * 250 + i * 60 })))), ...each('t', seq(3), i => text(268, 88 + i * 66, ['1 小时', '3 小时', '1 天'][i], 'b', BIG)) } },
    { say: '第 3，[l:改一次]要多久：越改越慢。', en: 'average time to [l:implement a change]', draw: { ...each('m', seq(3), i => text(14, 88 + i * 66, MON[i], '', BIG)), ...each('k', seq(3), i => tile(64, 64 + i * 66, [40, 110, 260][i], 38, ['1 天', '3 天', '7 天'][i], 'l', { ...W, wait: i * 250 })) } },
    { say: '第 4，[bad:还没处理的]请求：越积越多。', en: 'number of [bad:outstanding] change requests', draw: grow([2, 4, 5], '等着改', 'bad') },
    { say: '有[bad:一个]在涨，就说明越来越[bad:难维护]。', en: '[bad:increasing] → a **decline** in maintainability', draw: { a: tile(20, 80, 140, 60, '4 个数里\n有一个在涨', 'bad', W), g0: arrow(90, 210, 90, 152, 'bad'), g: arrow(166, 110, 196, 110, 'dim'), b: tile(202, 80, 140, 60, '可维护性\nmaintainability', 'l', W), g1: arrow(272, 152, 272, 210, 'l'), t0: text(104, 186, '往上', 'bad', BIG), t1: text(286, 186, '往下', 'l', BIG) } },
    { say: 'outstanding 在这里是[ok:还没处理的]，[bad:不是]“出色的”。', en: '[ok:outstanding] = still waiting', draw: vote([['还没处理的请求', true], ['特别出色的请求', false]], { y: 88, gap: 78 }) },
  ],
  after: 4, at: { 'q16.1': 3 },
};

// ---- 再工程：越往右越贵 ----
const STEP5 = [['翻译\n代码', 44, 'ok'], ['自动\n整理', 78, 'a'], ['加上\n人工改', 112, 'b'], ['加上\n数据', 148, 'l'], ['加上\n架构', 186, 'bad']];
const stair = (on, more) => ({ ...each('b', seq(5), i => tile(12 + i * 68, 240 - STEP5[i][1], 62, STEP5[i][1], STEP5[i][0], on.includes(i) ? STEP5[i][2] : 'dim', W)), ax: line(6, 241, 354, 241, 'dim'), h: text(14, 60, '要花多少钱', '', BIG), ...more });
export const n21 = {
  cover: [3, '4 48 352 196'],
  frames: [
    { say: '5 种做法。只[ok:自动翻译代码]，最便宜。', en: '[ok:automated source code conversion]', draw: stair([0], { t: text(14, 180, '最便宜', 'ok', BIG) }) },
    { say: '第 2 种[a:自动整理]程序，第 3 种再加[b:人工改]。', en: '[a:automated restructuring], with [b:manual changes]', draw: stair([1, 2]) },
    { say: '第 4 种，程序和[l:数据]都整理。', en: '[l:program and data restructuring]', draw: stair([3]) },
    { say: '第 5 种，连[bad:架构]也改，最贵。', en: 'restructuring plus [bad:architectural changes]', draw: stair([0, 1, 2, 3, 4], { t: text(214, 46, '最贵', 'bad', BIG), g: arrow(250, 41, 280, 48, 'bad') }) },
    { say: '花多少，还看[l:这 4 样]。', en: 'quality, **tool support**, **data conversion**, **expert staff**', draw: { ...each('k', seq(4), i => tile(14, 48 + i * 52, 200, 42, ['软件的质量\nquality', '有没有工具\ntool support', '要转换多少数据\ndata conversion', '找不找得到专家\nexpert staff'][i], ['a', 'b', 'l', 'ok'][i], W)), ...each('g', seq(4), i => arrow(220, 69 + i * 52, 254, [124, 138, 152, 166][i], 'dim')), s: tile(260, 110, 90, 72, '花多少钱', '', BIG) } },
    { say: '[ok:自动]的便宜，[bad:人工、架构]的贵。', en: '[ok:automated] or [bad:architectural]?', draw: cue([['automated\nconversion', '便宜的那头', 'low cost', 'ok'], ['architectural\nchanges', '最贵的那头', 'high cost', 'bad']], { w: 132 }) },
  ],
  after: 3,
};
