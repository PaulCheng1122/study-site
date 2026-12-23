// 第 8 章 ①：测试的基本概念。例子：Raj 写点餐系统，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, versus } from './parts.js';

// ---- 错误、缺陷、失效 ----
const RIGHT = 'total = 饭 + 汤', WRONG = 'total = 饭 - 汤';
const chain = on => ({ u: disc(52, 130, 34, 'Raj', on === 0 || on === null ? 'a' : 'dim'), c: tile(122, 104, 116, 52, WRONG, on === 1 || on === null ? 'b' : 'dim', W), s: tile(274, 104, 76, 52, 'RM 2', on === 2 || on === null ? 'bad' : 'dim', D), g0: arrow(90, 130, 117, 130, 'dim'), g1: arrow(242, 130, 269, 130, 'dim') });
const name3 = on => each('n', seq(3), i => label([52, 180, 312][i], 194, ['error', 'defect', 'failure'][i], on === i || on === null ? ['a', 'b', 'bad'][i] : 'dim', BIG));
const where = on => each('w', seq(3), i => label([52, 180, 312][i], 214, ['人', '软件里', '运行时'][i], on === i || on === null ? ['a', 'b', 'bad'][i] : 'dim'));
export const n03 = {
  cover: [3, '4 60 352 140'],
  frames: [
    { say: '该写加号，Raj [a:手误]打成了减号。这是[a:错误]。', en: '[a:error]: a **human action**', draw: { ...chain(0), c: tile(122, 104, 116, 52, RIGHT, 'dim', W), s: tile(274, 104, 76, 52, 'RM 8', 'dim', D), t: label(52, 78, '打错了', 'a', BIG), t2: label(180, 88, '本来该这样', 'dim'), ...name3(0), ...where(0) } },
    { say: '代码里从此有一句[b:写错的语句]。这是[b:缺陷]。', en: '[b:defect]: a **flaw**, an **incorrect statement**', draw: { ...chain(1), s: tile(274, 104, 76, 52, '？', 'dim', D), ...name3(1), ...where(1) } },
    { say: '一运行，8 块显示成 [bad:2 块]。这是[bad:失效]。', en: '[bad:failure]: a **deviation** from the **expected result**', draw: { ...chain(2), t: label(312, 78, '应该是 RM 8', 'bad'), ...name3(2), ...where(2) } },
    { say: '一个接一个：[a:人]犯错，[b:软件]里有毛病，[bad:运行时]出问题。', en: '[a:error] → [b:defect] → [bad:failure]', draw: { ...chain(null), ...name3(null), ...where(null) } },
    { say: '**defect**、**fault**、**bug** 是同义词，意思一样。', en: '**synonymous terms**', draw: { ...each('d', seq(3), i => tile(24 + i * 110, 110, 92, 52, ['defect', 'fault', 'bug'][i], 'b', BIG)), e0: label(125, 137, '=', 'b', BIG), e1: label(235, 137, '=', 'b', BIG), t: label(180, 200, '都是软件里的毛病', 'b', BIG) } },
    { say: '屏幕弹出“出错了”，那是 [bad:failure]，不是 [a:error]。', en: '[a:error] is about the **person**', draw: { p: box(20, 70, 150, 100, '点餐机', ''), m: tile(36, 102, 118, 48, '出错了！', 'bad', W), at: label(95, 200, 'failure：运行时', 'bad', BIG), u: disc(268, 120, 36, 'Raj', 'a'), bt: label(268, 200, 'error：人做错', 'a', BIG), l: line(190, 60, 190, 216, 'dim') } },
  ],
  after: 3, at: { 'q04.0': 1, 'q04.1': 2, 'q04.2': 0, q05: 0, q06: 4 },
};

// ---- 确认和验证 ----
const col = (p, i, name, list, tone, tick) => ({ [`${p}b`]: box(8 + i * 120, 40, 104, 158, name, tone), ...each(`${p}t`, seq(list.length), k => tile(18 + i * 120, 66 + k * 42, 84, 34, list[k], tick ? tick(k) : tone, W)) });
const WANT = ['点餐', '付款', '退款'], HAVE = ['点餐', '付款'];
const three = (a, b, c, ta, tb) => ({ ...col('x', 0, '客户要的', WANT, a, ta), ...col('y', 1, '规格写的', HAVE, b, tb), ...col('z', 2, '做出来的', HAVE, c) });
export const n06 = {
  cover: [2, '0 32 360 220'],
  frames: [
    { say: 'Siti 要三样功能。写规格时，漏了[b:退款]。', en: "the customer's **requirements** and the **specification**", draw: { ...three('', '', 'dim', k => (k === 2 ? 'b' : '')), m: tile(138, 150, 84, 34, '漏了', 'bad', W) } },
    { say: '[a:验证]：拿软件对照**规格**。写的都做对了，[ok:通过]。', en: '[a:verification]: implements a **defined functionality**', draw: { ...three('dim', 'a', 'a'), g: arrow(300, 222, 184, 222, 'a'), gt: label(242, 212, '一样 ✓', 'ok', BIG), l0: line(300, 200, 300, 222, 'a'), l1: line(180, 200, 180, 222, 'a') } },
    { say: '[b:确认]：拿软件对照**客户**。没有退款，[bad:不通过]。', en: "[b:validation]: satisfy the **customer's requirements**", draw: { ...three('b', 'dim', 'b', k => (k === 2 ? 'bad' : 'b')), g: arrow(300, 230, 64, 230, 'b'), gt: label(180, 220, '少一样 ✕', 'bad', BIG), l0: line(300, 200, 300, 230, 'b'), l1: line(60, 200, 60, 230, 'b') } },
    { say: '看 **right** 站在哪：前面是[b:确认]，后面是[a:验证]。', en: '[b:right product] or [a:product right]?', draw: { q: text(16, 66, 'Are we building ...', 'dim'), a: tile(16, 84, 180, 44, 'the RIGHT product?', 'b', W), at: text(208, 98, '确认', 'b', BIG), ae: text(208, 117, 'validation', 'b'), az: text(16, 146, '做的是对的产品吗？', 'b'), b: tile(16, 176, 180, 44, 'the product RIGHT?', 'a', W), bt: text(208, 190, '验证', 'a', BIG), be: text(208, 209, 'verification', 'a'), bz: text(16, 238, '产品做对了吗？', 'a') } },
    { say: '两样都做，是为了有[ok:信心]：系统**适合用途**。', en: '[ok:confidence]: **fit for purpose**', draw: { a: tile(20, 74, 120, 48, '确认 validation', 'b', W), b: tile(20, 172, 120, 48, '验证 verification', 'a', W), g0: arrow(146, 98, 208, 132, 'ok'), g1: arrow(146, 196, 208, 162, 'ok'), c: tile(214, 114, 130, 66, '有信心：\n适合用途', 'ok', W) } },
  ],
  after: 3, at: { 'q09.0': 2, 'q09.1': 3, q10: 3, q11: 4 },
};

// ---- 静态测试、动态测试 ----
const CODE = ['price = 5', 'if 学生:', '  price = 4'];
const paper = tone => ({ pb: box(196, 70, 140, 140, '代码', tone), ...each('pl', seq(3), i => tile(208, 98 + i * 36, 116, 28, CODE[i], tone, W)) });
const root = (sx, dx) => ({ s: tile(20, 30, 130, 38, '静态 static', sx, W), d: tile(208, 30, 130, 38, '动态 dynamic', dx, W) });
export const n08 = {
  cover: [4, '4 22 352 250'],
  frames: [
    { say: '[a:静态测试]：程序**不运行**，靠看。', en: '[a:static]: analyse **without execution**', draw: { ...paper('a'), u: disc(60, 140, 34, 'Wei', ''), g: arrow(98, 140, 190, 140, 'a'), gt: label(144, 128, '读', 'a', BIG) } },
    { say: '[b:动态测试]：程序**运行**起来，看它怎么表现。', en: '[b:dynamic]: **execute** and **observe**', draw: { a: tile(14, 116, 90, 48, '学生，1 份饭', '', W), g0: arrow(108, 140, 136, 140, 'b'), p: tile(142, 104, 86, 72, '运行中…', 'b', W), g1: arrow(232, 140, 260, 140, 'b', { wait: 400 }), r: tile(266, 116, 80, 48, 'RM 4 ✓', 'ok', { ...W, wait: 500 }) } },
    { say: '静态的有两种：**审查**和**静态分析**。', en: '[a:static]: **review**, **static analysis**', draw: { ...root('a', 'dim'), s0: tile(20, 108, 130, 44, '审查\nreview', 'a', W), s1: tile(20, 170, 130, 44, '静态分析\nstatic analysis', 'a', W), l0: line(85, 68, 85, 108, 'dim'), h0: text(166, 130, '人来读', ''), h1: text(166, 192, '用工具读，也不运行', '') } },
    { say: '用了**工具**也还是静态：工具只读代码，[bad:没有运行]。', en: 'a **tool** reads the code, it does not run it', draw: { ...paper('a'), u: tile(20, 112, 84, 56, '工具', 'l', W), g: arrow(110, 140, 190, 140, 'a'), gt: label(150, 128, '读', 'a', BIG), t: label(92, 200, '没有运行 → 静态', 'a', BIG) } },
    { say: '动态的有三种，黑盒再分[l:功能]和[l:非功能]。', en: '**white-box**, **black-box**, **experience-based**', draw: { d: tile(110, 30, 140, 38, '动态 dynamic', 'b', W), ...each('d', seq(3), i => tile(6 + i * 118, 114, 112, 44, ['白盒\nwhite-box', '黑盒\nblack-box', '基于经验\nexperience-based'][i], 'b', W)), l0: line(140, 68, 64, 114, 'dim'), l1: line(180, 68, 180, 114, 'dim'), l2: line(220, 68, 296, 114, 'dim'), f0: tile(68, 208, 104, 44, '功能\nfunctional', 'l', W), f1: tile(188, 208, 104, 44, '非功能\nnon-functional', 'l', W), k0: line(166, 158, 120, 208, 'dim'), k1: line(194, 158, 240, 208, 'dim') } },
    { say: '先问一句：程序**运行**了没有？', en: 'was the program **executed**?', draw: cue([['analyse,\nno execution', '静态', 'review, static analysis', 'a'], ['execute\nand observe', '动态', 'white-box, black-box', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q13.0': 1, 'q13.1': 2 },
};

// ---- 审查做不到的事 ----
const CAN = [['符不符合规格', 'the specification', true], ['可维护性、可移植性', 'maintainability, portability', true], ['客户真正要什么', "customer's real requirements", false], ['性能、易用性', 'performance, usability', false]];
const doc = (t, tone) => ({ u: disc(48, 140, 30, 'Wei', ''), g: arrow(82, 140, 110, 140, 'dim'), d: box(116, 74, 110, 132, '代码和规格', tone), ...each('dl', seq(4), i => line(130, 106 + i * 24, 212, 106 + i * 24, 'dim')), t: text(240, 144, t, tone, BIG) });
export const n12 = {
  cover: [4, '4 40 352 220'],
  frames: [
    { say: '审查就是[a:读]。照着规格读，对不对，[ok:读得出来]。', en: '**conformance with the specification** ✓', draw: doc('符合规格 ✓', 'ok') },
    { say: '以后好不好改、好不好搬，[ok:读]也能判断。', en: '**maintainability**, **portability** ✓', draw: doc('好改、好搬 ✓', 'ok') },
    { say: '客户**真正**要什么，规格里没写，就[bad:读不出来]。', en: "the customer's **real requirements** ✕", draw: { ...doc('没写进去 ✕', 'bad'), s: disc(290, 80, 28, 'Siti', 'b'), st: label(290, 36, '其实还要退款', 'b') } },
    { say: '快不快、好不好用，要[b:真的用起来]才知道。', en: '**performance**, **usability** ✕', draw: { ...doc('读不出来 ✕', 'bad'), r: tile(246, 176, 98, 44, '用一用才知道', 'b', W) } },
    { say: '两样能查，两样[bad:不能]。', en: 'what an inspection can and cannot check', draw: { ...each('r', seq(4), i => tile(10, 48 + i * 52, 52, 42, CAN[i][2] ? '✓' : '✕', CAN[i][2] ? 'ok' : 'bad', BIG)), ...each('z', seq(4), i => text(76, 60 + i * 52, CAN[i][0], '', BIG)), ...each('e', seq(4), i => text(76, 79 + i * 52, CAN[i][1], CAN[i][2] ? 'ok' : 'bad')) } },
    { say: '所以审查和测试[ok:互补]，V&V 里两个都要用。', en: '[ok:complementary], not **opposing**', draw: { a: tile(30, 90, 146, 66, '审查 inspection\n读得出来的', 'a', W), b: tile(184, 90, 146, 66, '测试 testing\n用了才知道的', 'b', W), t: label(180, 194, '拼起来才完整', 'ok', BIG) } },
  ],
  after: 4, at: { q17: 3, q18: 5 },
};

// ---- 黑盒、白盒 ----
const io = (tone, inner) => ({ i: tile(8, 118, 78, 44, '输入', '', W), g0: arrow(90, 140, 116, 140, 'dim'), bx: box(120, 76, 120, 128, '被测的程序', tone), g1: arrow(244, 140, 270, 140, 'dim'), o: tile(274, 118, 78, 44, '输出', '', W), ...inner });
const lid = { ld: tile(130, 100, 100, 92, '看不见里面', 'dim', W) };
const branch = (tone, leaf = true) => ({ q: tile(140, 100, 80, 26, '是学生？', tone, W), ...(leaf ? { y: tile(128, 158, 48, 28, '4 块', tone, W), n: tile(184, 158, 48, 28, '5 块', tone, W) } : {}), l0: line(168, 126, 152, 158, tone), l1: line(192, 126, 208, 158, tone) });
export const n15 = {
  cover: [2, '0 68 360 144'],
  frames: [
    { say: '[a:黑盒]：设计用例时，**看不到**程序里面。', en: '[a:black-box]: **without** knowledge of the logic', draw: io('a', lid) },
    { say: '那用例从哪来？看[a:需求]，看 UML 模型。', en: 'from **requirements** and **UML models**', draw: { ...io('a', lid), r0: tile(8, 40, 100, 40, '需求', 'a', W), r1: tile(8, 210, 100, 40, 'UML 模型', 'a', W), h0: arrow(48, 82, 48, 113, 'a'), h1: arrow(48, 208, 48, 167, 'a') } },
    { say: '[b:白盒]：打开看**代码结构**，照着每条分支来选输入。', en: '[b:white-box]: from the **code structure**', draw: io('b', branch('b')) },
    { say: '[a:黑盒]：在外面**控制**，也在外面**看**。', en: '**PoC** and **PoO**: both **outside**', draw: { ...io('a', lid), c: label(47, 100, 'PoC 控制', 'a', BIG), s: label(313, 100, 'PoO 看', 'a', BIG), t0: label(47, 184, '在外面', 'a'), t1: label(313, 184, '在外面', 'a') } },
    { say: '[b:白盒]：在**里面**看，控制也可以在里面。', en: '**PoO** inside; **PoC** can be inside', draw: { ...io('b', branch('dim', false)), s: disc(208, 172, 24, 'PoO', 'b'), c: disc(152, 172, 24, 'PoC', 'b'), t: label(180, 228, 'PoO 在里面，PoC 也可以在里面', 'b', BIG) } },
    { say: '区别只有一个：看不看[l:程序里面]。', en: 'black-box vs white-box', draw: versus('黑盒', '白盒', [['程序逻辑', '不知道\nwithout', '知道\nwith', 'a', 'b'], ['根据什么', '需求、模型\nrequirements', '代码结构\ncode structure', 'a', 'b'], ['在哪里看\nPoO', '外面\noutside', '里面\ninside', 'a', 'b'], ['在哪里控制\nPoC', '外面\noutside', '可以在里面\ncan be inside', 'a', 'b']], { w: 100, top: 46, h: 46, gap: 6 }) },
  ],
  after: 5, at: { 'q22.0': 3, 'q22.1': 2 },
};

// ---- 等价类怎么切 ----
const zones = (list, y = 120) => each('z', seq(3), i => tile(14 + i * 114, y, 104, 52, list[i], i === 1 ? 'ok' : 'bad', W));
const count = (a, b) => ({ ct: label(180, 232, `${a} 有效 + ${b} 无效`, 'l', BIG) });
export const n17 = {
  cover: [0, '4 84 352 100'],
  frames: [
    { say: '规格给一个**范围**：一次点 1 到 8 份。切成[l:三段]。', en: 'an **area of validity**: 1 valid + 2 invalid', draw: { t: label(180, 62, '一次点 1 到 8 份', '', BIG), ax: arrow(14, 104, 346, 104, 'dim'), ...zones(['太小\n0 份', '正好\n1 到 8 份', '太大\n9 份']), ...count(1, 2) } },
    { say: '规格给**最小**和**最大**：密码 6 到 12 位。也是三段。', en: 'a **min** and a **max** value: 1 valid + 2 invalid', draw: { t: label(180, 62, '密码最少 6 位，最多 12 位', '', BIG), ax: arrow(14, 104, 346, 104, 'dim'), ...zones(['太短\n5 位', '正好\n6 到 12 位', '太长\n13 位']), ...count(1, 2) } },
    { say: '规格给一张**名单**，处理都一样。只分在不在上面。', en: 'values **not treated separately**: 1 valid + 1 invalid', draw: { t: label(180, 62, '付款：现金、刷卡、扫码，都行', '', BIG), a: box(20, 92, 200, 96, '在名单上', 'ok'), ...each('p', seq(3), i => tile(30 + i * 61, 124, 56, 44, ['现金', '刷卡', '扫码'][i], 'ok', W)), b: box(236, 92, 104, 96, '不在名单上', 'bad'), b0: tile(248, 124, 80, 44, '用邮票付', 'bad', W), ...count(1, 1) } },
    { say: '规格是**真或假**：是不是会员？真一类，假一类。', en: '**true** and **false** situations', draw: { t: label(180, 62, '是会员吗？', '', BIG), a: tile(40, 110, 128, 60, '是\ntrue', 'a', W), b: tile(192, 110, 128, 60, '不是\nfalse', 'b', W), ct: label(180, 214, '各一类', 'l', BIG) } },
    { say: '[l:范围]有两头，无效有**两**类。[l:名单]没有两头，只有**一**类。', en: 'a **range** has two ends; a **list** has none', draw: { a0: tile(14, 74, 90, 40, '太小', 'bad', W), a1: tile(108, 74, 120, 40, '范围', 'ok', W), a2: tile(232, 74, 90, 40, '太大', 'bad', W), at: label(168, 136, '两头都能出界：2 类无效', 'l', BIG), b1: tile(74, 178, 120, 40, '名单', 'ok', W), b2: tile(198, 178, 90, 40, '不在上面', 'bad', W), bt: label(180, 240, '只有在、不在：1 类无效', 'l', BIG) } },
    { say: '先认出是哪种条件，再数切成几类。', en: 'match the **condition** to the classes', draw: cue([['a range', '3 类', '1 valid + 2 invalid'], ['min and max', '3 类', '1 valid + 2 invalid'], ['a list of values,\ntreated the same', '2 类', '1 valid + 1 invalid', 'a'], ['true or false', '2 类', 'one for each', 'b']], { w: 134 }) },
  ],
  after: 5, at: { 'q23.0': 0, 'q23.1': 2 },
};
