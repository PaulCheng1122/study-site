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

// 收尾常用：几行选项，对的打勾、错的打叉。rows：[[字, 对不对], …]
const vote = (rows, { y = 56, w = 236, gap = 64, h = 48 } = {}) => ({ ...each('o', seq(rows.length), i => tile(24, y + i * gap, w, h, rows[i][0], rows[i][1] ? 'ok' : 'dim', W)), ...each('m', seq(rows.length), i => label(300, y + i * gap + h / 2 + 5, rows[i][1] ? '✓' : '✕', rows[i][1] ? 'ok' : 'bad', BIG)) });

// ---- 测试是什么 ----
const run = (tone, out, ot) => ({ i: tile(10, 112, 96, 56, '编一份订单\n鸡饭 3 份', 'a', W), g0: arrow(110, 140, 134, 140, 'dim'), p: tile(140, 104, 84, 72, '点餐程序', tone, W), g1: arrow(228, 140, 252, 140, 'dim', { wait: 300 }), o: tile(258, 112, 92, 56, out, ot, { ...W, wait: 400 }) });
const TRIED = [2, 5, 9, 13, 16, 20, 27], HIDE = 23;
export const n01 = {
  cover: [4, '30 50 300 170'],
  frames: [
    { say: '测试：给程序[a:编的数据]，让它[b:跑一遍]。', en: '[b:execute] it with [a:artificial data]', draw: run('b', '显示 RM 15', '') },
    { say: '目的 1：证明它[ok:做了该做的事]。', en: 'show that it [ok:does its job]', draw: { ...run('', '显示 RM 15', 'ok'), t: label(304, 92, '该是 RM 15', 'ok'), t1: label(180, 214, '一样，做对了 ✓', 'ok', BIG) } },
    { say: '目的 2：在[b:投入使用之前]，找出[bad:缺陷]。', en: '[bad:discover defects] before it is **put into use**', draw: { ...each('s', seq(3), i => tile(12 + i * 118, 112, 100, 56, ['写好了', '测试', '食堂开始用'][i], ['', 'b', 'dim'][i], W)), ...each('g', seq(2), i => arrow(116 + i * 118, 140, 126 + i * 118, 140, 'dim')), d0: tile(118, 192, 124, 36, '找到：汤没算钱', 'bad', { ...W, wait: 300 }), l: line(180, 170, 180, 192, 'bad'), t: label(298, 96, '在这之前', 'b', BIG) } },
    { say: '跑完看结果：有没有[bad:错误]、[b:异常]，还有[l:非功能]的信息。', en: '[bad:errors], [b:anomalies], [l:non-functional] information', draw: cue([['少算了 2 块', '错误', 'error', 'bad'], ['屏幕闪了一下', '异常', 'anomaly', 'b'], ['等了 9 秒', '非功能信息', 'non-functional information', 'l']], { w: 124 }) },
    { say: '测过的都对。可是[bad:没测到的]地方，还可能有错。', en: 'it shows the **presence** of errors, [bad:not their absence]', draw: { ...each('c', seq(32), i => tile(36 + (i % 8) * 37, 62 + Math.floor(i / 8) * 40, 31, 34, TRIED.includes(i) ? '✓' : i === HIDE ? '错' : '', TRIED.includes(i) ? 'ok' : i === HIDE ? 'bad' : 'dim', W)), t: label(180, 246, '不能说：测完就没有错了', 'bad', BIG) } },
    { say: '测试是 [l:V&V] 的一部分。V&V 还有[a:静态]的办法。', en: 'part of [l:verification and validation]', draw: { v: box(24, 60, 312, 160, '验证和确认 V&V', 'l'), a: tile(42, 104, 130, 90, '测试\n运行程序', 'b', BIG), b: tile(188, 104, 130, 90, '静态的办法\n不运行', 'a', BIG) } },
  ],
  after: 4,
};

// ---- 测试的两个目标 ----
const NEED = ['能点餐', '能付款', '能打小票'];
export const n02 = {
  cover: [1, '10 54 340 174'],
  frames: [
    { say: '[a:确认测试]：证明软件[a:满足需求]。', en: '[a:validation testing]: it **meets its requirements**', draw: { b: box(24, 50, 180, 176, '需求', 'a'), ...each('n', seq(3), i => tile(38, 80 + i * 46, 152, 38, NEED[i], 'a', W)), ...each('v', seq(3), i => label(232, 105 + i * 46, '✓', 'ok', { ...BIG, wait: i * 250 })), u: disc(304, 114, 32, 'Siti', ''), t: label(304, 176, '看，做到了', 'ok', BIG) } },
    { say: '[a:定制软件]：[a:每条需求]，至少一个测试。', en: '[a:custom software]: **at least one** for **every requirement**', draw: { ...each('n', seq(3), i => tile(18, 64 + i * 58, 128, 44, NEED[i], 'a', W)), ...each('g', seq(3), i => arrow(150, 86 + i * 58, 204, 86 + i * 58, 'a')), ...each('t', seq(3), i => tile(212, 64 + i * 58, 128, 44, `测试 ${i + 1}`, 'ok', { ...W, wait: i * 250 })) } },
    { say: '[l:通用产品]：[l:所有功能]都测，还要测[b:组合]。', en: '[l:generic products]: **all the features** + [b:combinations]', draw: { ...each('n', seq(3), i => tile(18, 64 + i * 58, 128, 44, ['会员价', '优惠券', '外带'][i], 'l', W)), l0: line(150, 86, 210, 102, 'b'), l1: line(150, 144, 210, 114, 'b'), l2: line(150, 144, 210, 174, 'b'), l3: line(150, 202, 210, 186, 'b'), c0: tile(214, 84, 130, 48, '会员价\n+ 优惠券', 'b', W), c1: tile(214, 156, 130, 48, '优惠券\n+ 外带', 'b', W) } },
    { say: '[b:缺陷测试]：想办法[b:把它弄坏]，看它会不会出毛病。', en: '[b:defect testing]: **incorrect** or **undesirable** behaviour', draw: { u: disc(44, 140, 30, 'Wei', 'b'), ...each('k', seq(3), i => tile(92, 62 + i * 58, 144, 44, ['一次点 0 份', '连按 20 下付款', '付到一半拔网线'][i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(3), i => arrow(240, 84 + i * 58, 268, [128, 142, 156][i], 'dim')), p: tile(274, 104, 76, 76, '点餐\n程序', '', W) } },
    { say: '它要找这 4 样。', en: 'what **defect testing** looks for', draw: cue([['屏幕黑了', '崩溃', 'crashes', 'bad'], ['别的系统也被动了', '不该有的来往', 'unwanted interactions', 'bad'], ['5 + 3 = 7', '算错', 'incorrect computations', 'bad'], ['名字成了 A#?a', '数据损坏', 'data corruption', 'bad']], { w: 134 }) },
    { say: '看测的人[l:想证明什么]。', en: 'what does the tester want to show?', draw: cue([['证明“能用”', '确认测试', 'validation testing', 'a'], ['想把它“弄坏”', '缺陷测试', 'defect testing', 'b']], { w: 126 }) },
  ],
  after: 5, at: { 'q03.1': 1 },
};

// ---- 错误、缺陷、失效怎么连起来 ----
const way = (on, tone, out, ot) => ({
  sb: box(118, 60, 142, 156, '点餐程序', ''), w0: tile(130, 90, 118, 48, '10 份以下\n照价算', on === 0 ? 'ok' : 'dim', W), w1: tile(130, 154, 118, 48, '10 份以上\n打折写错了', on === 1 ? 'bad' : 'b', W),
  ...(tone !== undefined ? { i: tile(8, on ? 158 : 94, 78, 40, on ? '点 12 份' : '点 2 份', tone, W), g0: arrow(90, on ? 178 : 114, 125, on ? 178 : 114, tone), g1: arrow(252, on ? 178 : 114, 272, on ? 178 : 114, ot, { wait: 300 }), o: tile(276, on ? 154 : 90, 78, 48, out, ot, { ...W, wait: 400 }) } : {}),
});
export const n04 = {
  cover: [2, '4 54 354 168'],
  frames: [
    { say: 'Raj 犯了[a:错]，程序里就留下一处[b:缺陷]。', en: '[a:error] → [b:defect]', draw: { ...way(null), u: disc(44, 178, 30, 'Raj', 'a'), g: arrow(78, 178, 125, 178, 'a'), t: label(310, 184, '缺陷', 'b', BIG) } },
    { say: '点 2 份，走的是上面。[b:缺陷]没碰到，一切正常。', en: 'the faulty code is **not executed**', draw: { ...way(0, '', 'RM 10 ✓', 'ok'), t: label(310, 184, '没走到', 'dim', BIG) } },
    { say: '点 12 份，[l:运行时碰到]缺陷，价钱错了。', en: 'met **during execution** → [bad:failure]', draw: way(1, '', 'RM 5 ✕', 'bad') },
    { say: '[b:缺陷]藏在[b:里面]；[bad:失效]从[bad:外面]看得到。', en: 'a [bad:failure] is seen from the **outside**', draw: { s: box(26, 62, 170, 150, '程序里面', 'b'), d: tile(48, 112, 126, 56, '写错的打折', 'b', W), g: arrow(202, 138, 232, 138, 'bad'), o: tile(238, 108, 108, 62, '屏幕：RM 5', 'bad', W), t0: label(111, 236, 'defect', 'b', BIG), t1: label(292, 236, 'failure', 'bad', BIG), t2: label(292, 92, '外面的人看到', 'bad') } },
    { say: '真事：Ariane 5 火箭。三样一个接一个。', en: '[a:error] → [b:defect] → [bad:failure]', draw: { ...each('k', seq(3), i => tile(8 + i * 120, 104, 104, 66, ['重用了不该用\n的旧代码', '新程序里\n有了毛病', '飞行时\n爆炸'][i], ['a', 'b', 'bad'][i], { ...W, wait: i * 300 })), ...each('g', seq(2), i => arrow(114 + i * 120, 137, 126 + i * 120, 137, 'dim')), ...each('n', seq(3), i => label(60 + i * 120, 200, ['error', 'defect', 'failure'][i], ['a', 'b', 'bad'][i], BIG)) } },
    { say: '有缺陷，[l:不一定]看得到失效。记住 [l:may]。', en: 'a defect [l:may] cause a failure', draw: { d: tile(12, 116, 92, 56, '有缺陷', 'b', BIG), g0: arrow(108, 134, 142, 98, 'bad'), g1: arrow(108, 154, 142, 190, 'dim'), a: tile(148, 70, 92, 50, '运行到了', '', W), b: tile(148, 168, 92, 50, '没运行到', 'dim', W), g2: arrow(244, 95, 262, 95, 'bad'), g3: arrow(244, 193, 262, 193, 'dim'), a1: tile(266, 70, 86, 50, '可能失效', 'bad', W), b1: tile(266, 168, 86, 50, '看不到失效', 'ok', W) } },
  ],
  after: 5,
};

// ---- 测试用例的 4 样 ----
const PART = [['输入值', 'input values', '买 1 份，RM 5'], ['运行前', 'preconditions', '卡里有 RM 20'], ['预期结果', 'expected results', '显示“付好了”'], ['运行后', 'postconditions', '卡里剩 RM 15']], PT = ['a', 'b', 'ok', 'l'];
const form = (n, on = null) => ({ fb: box(10, 36, 340, 226, '一个测试用例', ''), ...each('p', seq(4), i => text(24, 80 + i * 49, PART[i][0], i < n && (on === null || on === i) ? PT[i] : 'dim', BIG)), ...each('e', seq(4), i => text(24, 98 + i * 49, PART[i][1], i < n && (on === null || on === i) ? PT[i] : 'dim')), ...each('c', seq(4), i => tile(160, 66 + i * 49, 176, 38, i < n ? PART[i][2] : '？', i < n && (on === null || on === i) ? PT[i] : 'dim', W)) });
export const n07 = {
  cover: [4, '4 30 352 238'],
  frames: [
    { say: '第 1 样，[a:输入值]：给程序什么数据。', en: '[a:input values]', draw: form(1, 0) },
    { say: '第 2 样，[b:运行前]要满足什么。', en: '[b:execution preconditions]', draw: form(2, 1) },
    { say: '第 3 样，[ok:预期结果]：应该得到什么。', en: '[ok:expected results]', draw: form(3, 2) },
    { say: '第 4 样，[l:运行后]应该是什么样。', en: '[l:execution postconditions]', draw: form(4, 3) },
    { say: '一个用例，就是这 4 样。[bad:谁来测]、工资多少，都不算。', en: 'the **4** parts of a **test case**', draw: form(4) },
    { say: '[ok:预期结果]，在运行[b:之前]就写好。', en: '[ok:expected results] come **before** the run', draw: { ...each('s', seq(3), i => tile(10 + i * 118, 74, 104, 56, ['写好预期\n剩 RM 15', '运行', '拿实际结果\n来比'][i], ['ok', 'b', ''][i], { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(117 + i * 118, 102, 125 + i * 118, 102, 'dim')), v: label(180, 158, '这样才比得出对错 ✓', 'ok', BIG), x: tile(40, 186, 280, 44, '跑完再抄一遍实际结果 ✕', 'bad', W) } },
    { say: '全是正常的输入，叫[ok:正向测试]。还要试[bad:错的输入]。', en: '[ok:positive tests] + tests with [bad:wrong input]', draw: { a: box(14, 60, 156, 162, '正常的', 'ok'), a0: tile(28, 92, 128, 48, '买 1 份', 'ok', W), a1: tile(28, 156, 128, 48, '买 3 份', 'ok', W), b: box(190, 60, 156, 162, '错的', 'bad'), b0: tile(204, 92, 128, 48, '买 -1 份', 'bad', { ...W, wait: 250 }), b1: tile(204, 156, 128, 48, '买 abc 份', 'bad', { ...W, wait: 500 }), t: label(180, 250, '两边都要有', 'l', BIG) } },
  ],
  after: 4, at: { 'q12.1': 6 },
};

// ---- 静态测试为了什么 ----
const pass = (v, tone, one) => ({ ...each('s', seq(4), i => tile(8 + i * 90, 108, 74, 58, `${['需求', '设计', '代码', '上线'][i]}\n${v} 块`, tone, { ...W, wait: i * 250 })), ...each('g', seq(3), i => arrow(84 + i * 90, 137, 95 + i * 90, 137, 'dim')), ...one });
export const n09 = {
  cover: [0, '2 92 356 90'],
  frames: [
    { say: '需求把 5 块写成 50 块。没人发现，就[bad:一路错下去]。', en: 'a defect affects **later work**', draw: pass(50, 'bad', { t: label(180, 212, '最后四个地方都要改', 'bad', BIG) }) },
    { say: '写完需求就[a:看一遍]，马上改好。后面[ok:都不受影响]。', en: 'found **as soon as possible**', draw: pass(5, 'ok', { u: disc(45, 58, 26, 'Wei', 'a'), h: arrow(45, 86, 45, 104, 'a'), t: label(180, 212, '只改一个地方', 'ok', BIG) }) },
    { say: '看的大多是[a:文档]，靠人[a:仔细看]。', en: 'mostly [a:documents], by **intensive observation**', draw: { u: disc(52, 140, 34, 'Wei', 'a'), ...each('g', seq(3), i => arrow(90, [128, 140, 152][i], 148, [86, 140, 194][i], 'a')), ...each('k', seq(3), i => tile(156, 64 + i * 54, 180, 44, ['需求文档', '设计文档', '接口规格'][i], 'a', W)) } },
    { say: '能看出这 5 种毛病。', en: 'what **static testing** can find', draw: cue([['名字没照规矩起', '偏离标准', 'deviations from standards', 'l'], ['漏写了退款', '需求缺陷', 'requirement defects', 'a'], ['两个类重复了', '设计缺陷', 'design defects', 'a'], ['一个函数 900 行', '可维护性不够', 'poor maintainability', 'b'], ['说给数字，给了字', '接口规格写错', 'wrong interface specs', 'b']], { w: 132 }) },
    { say: '结果还能拿来[l:改进开发过程]。', en: '[l:optimize] the **development process**', draw: { a: tile(14, 100, 128, 76, '3 次都是\n漏写了需求', 'bad', W), g: arrow(148, 138, 184, 138, 'l'), b: tile(190, 100, 156, 76, '以后写完需求，\n先对一遍清单', 'l', { ...W, wait: 400 }), t: label(180, 214, '不只改这一处，还改做法', 'l', BIG) } },
    { say: '问 **main goal**，答[ok:预防缺陷]。', en: 'the main goal: [ok:defect prevention]', draw: vote([['预防缺陷\ndefect prevention', true], ['让客户确认\nvalidation', false], ['测快不快\nperformance', false]]) },
  ],
  after: 5,
};

// ---- 人来看，还是工具来查 ----
const able = (who, tone, list) => ({ u: disc(48, 148, 34, who, tone), ...each('g', seq(list.length), i => arrow(86, 148 + (i - (list.length - 1) / 2) * 10, 122, 148 + (i - (list.length - 1) / 2) * 52, list[i][1] ? tone : 'dim')), ...each('k', seq(list.length), i => tile(128, 128 + (i - (list.length - 1) / 2) * 52, 170, 42, list[i][0], list[i][1] ? tone : 'dim', W)), ...each('v', seq(list.length), i => label(328, 154 + (i - (list.length - 1) / 2) * 52, list[i][1] ? '✓' : '✕', list[i][1] ? 'ok' : 'bad', { ...BIG, wait: i * 200 })) });
export const n10 = {
  cover: [3, '8 60 336 176'],
  frames: [
    { say: '[a:审查]：由[a:人]来读，一个人、几个人都行。', en: '[a:reviews / inspections]: **one or more people**', draw: { a: disc(44, 104, 28, 'Wei', 'a'), b: disc(44, 178, 28, 'Siti', 'a'), g0: arrow(76, 108, 122, 128, 'a'), g1: arrow(76, 174, 122, 154, 'a'), d: tile(130, 88, 214, 106, '“付款要快一点”\n\n快一点是多快？没写清楚', 'a', W) } },
    { say: '[b:静态分析]：由[b:工具]来查，照[b:定好的规则]。', en: '[b:static analysis]: **tools** with [b:predefined rules]', draw: { r: tile(10, 62, 144, 48, '规则：有 ( 就要有 )', 'b', W), h: arrow(82, 114, 82, 134, 'b'), u: tile(36, 140, 92, 56, '工具', 'b', BIG), g: arrow(134, 168, 184, 168, 'b'), d: tile(192, 140, 154, 56, 'print(total', 'bad', D), t: label(269, 224, '少一个 )', 'bad', BIG) } },
    { say: '[a:人]什么都读得懂：需求、设计、代码、测试计划。', en: '**requirements**, **design**, **code**, **test plans**', draw: able('人', 'a', [['需求', 1], ['设计', 1], ['代码', 1], ['测试计划', 1]]) },
    { say: '[b:工具]只查得了有[b:正式结构]的。普通句子[bad:不行]。', en: 'only documents with a [b:formal structure]', draw: able('工具', 'b', [['源代码', 1], ['UML 图', 1], ['普通文字写的需求', 0]]) },
    { say: '读设计规格是[a:审查]；编译器查语法是[b:静态分析]。', en: 'a **compiler** checks the **syntax**', draw: { a: tile(16, 76, 154, 96, 'Wei 读\n设计规格', 'a', BIG), b: tile(190, 76, 154, 96, '编译器查\n语法', 'b', BIG), t0: label(93, 204, '审查', 'a', BIG), t1: label(267, 204, '静态分析', 'b', BIG), e0: label(93, 226, 'review', 'a'), e1: label(267, 226, 'static analysis', 'b') } },
    { say: '先问：[a:人]来，还是[b:工具]来？', en: '[a:people] or [b:tools]?', draw: cue([['one or more\npeople', '审查', 'reviews, inspections', 'a'], ['tools,\npredefined rules', '静态分析', 'static analysis', 'b'], ['ordinary\nsentences', '只能人来审', 'no formal structure', 'a']], { w: 126 }) },
  ],
  after: 5, at: { q16: 3 },
};

// ---- 软件审查 ----
const half = tone => ({ hb: box(16, 58, 164, 164, '点餐系统：写了一半', ''), ...each('h', seq(4), i => tile(28 + (i % 2) * 74, 88 + Math.floor(i / 2) * 64, 66, 54, ['点餐', '付款', '没写', '没写'][i], i < 2 ? tone : 'dim', W)) });
export const n11 = {
  cover: [2, '10 50 340 178'],
  frames: [
    { say: '审查：[a:人]来看，找异常和缺陷。[l:不用运行]。', en: 'look for **anomalies and defects**, [l:no execution]', draw: { u: disc(52, 140, 34, 'Wei', 'a'), g: arrow(90, 140, 142, 140, 'a'), d: box(150, 64, 194, 152, '付款的代码', 'a'), ...each('c', seq(3), i => tile(164, 94 + i * 40, 166, 32, ['paid = 10', 'price = 4', 'change = 4 - 10'][i], i === 2 ? 'bad' : '', D)), t: label(247, 240, '看出来了：写反了', 'bad', BIG) } },
    { say: '[a:什么都能审]，不只是代码。', en: '[a:any representation] of the system', draw: { u: disc(180, 140, 32, 'Wei', 'a'), ...each('k', seq(4), i => tile([14, 226, 14, 226][i], [62, 62, 176, 176][i], 120, 46, ['需求', '设计', '配置数据', '测试数据'][i], 'a', { ...W, wait: i * 200 })), ...each('g', seq(4), i => line([152, 208, 152, 208][i], [122, 122, 158, 158][i], [134, 226, 134, 226][i], [106, 106, 180, 180][i], 'dim')) } },
    { say: '优点 1：[ok:没做完]也能审，不用多花钱。', en: '[ok:incomplete versions], no **additional costs**', draw: { ...half('ok'), g: arrow(270, 115, 186, 115, 'a'), u: disc(306, 115, 32, 'Wei', 'a'), t: label(268, 186, '先审写好的', 'ok', BIG) } },
    { say: '为什么可以？因为它[l:不用运行]。测试要有[b:能运行]的东西。', en: 'inspections **do not execute** the system', draw: { ...half(''), g0: arrow(186, 104, 218, 92, 'ok'), g1: arrow(186, 176, 218, 188, 'bad'), a: tile(224, 64, 124, 56, '审查 ✓\n用眼睛看', 'ok', W), b: tile(224, 160, 124, 56, '动态测试 ✕\n还跑不起来', 'bad', W) } },
    { say: '优点 2：能查[l:更广的质量属性]。', en: '[l:broader quality attributes]', draw: cue([['照规矩写了吗？', '合不合标准', 'compliance with standards', 'l'], ['换机器能用吗？', '可移植性', 'portability', 'l'], ['以后好改吗？', '可维护性', 'maintainability', 'l']], { w: 126 }) },
    { say: '[b:测试]只能用在能运行的两样上。别的靠[a:审查]。', en: '[b:testing]: **prototype** and **program** only', draw: versus('审查', '测试', [['需求规格', '✓', '✕', 'ok', 'dim'], ['软件架构', '✓', '✕', 'ok', 'dim'], ['UML 设计模型', '✓', '✕', 'ok', 'dim'], ['数据库模式', '✓', '✕', 'ok', 'dim'], ['程序', '✓', '✓', 'ok', 'ok'], ['系统原型', '—', '✓', 'dim', 'ok']], { w: 130, top: 46, h: 32, gap: 5 }) },
  ],
  after: 3,
};

// ---- 测试用例从哪里来 ----
const got = (a, b, tone) => ({ k0: tile(228, 82, 120, 46, a, tone, { ...W, wait: 250 }), k1: tile(228, 154, 120, 46, b, tone, { ...W, wait: 450 }), kt: label(288, 66, '用例', tone, BIG) });
export const n13 = {
  cover: [2, '8 54 344 160'],
  frames: [
    { say: '测试用例从[l:三个地方]来。', en: '**3** kinds of **test design techniques**', draw: { ...each('s', seq(3), i => tile(18, 60 + i * 60, 134, 46, ['规格', '代码结构', '经验'][i], ['a', 'b', 'l'][i], BIG)), ...each('g', seq(3), i => arrow(158, 83 + i * 60, 224, [130, 143, 156][i], ['a', 'b', 'l'][i])), c: tile(232, 108, 112, 70, '测试用例', '', BIG) } },
    { say: '看[a:规格]来写用例。又叫[a:黑盒]。', en: '[a:specification-based] = [a:black-box]', draw: { s: tile(14, 96, 150, 88, '规格：\n一次最多点 8 份', 'a', W), g0: arrow(170, 128, 222, 105, 'a'), g1: arrow(170, 152, 222, 177, 'a'), ...got('点 8 份', '点 9 份', 'a') } },
    { say: '看[b:代码结构]来写用例。又叫[b:白盒]。', en: '[b:structure-based] = [b:white-box]', draw: { q: tile(42, 82, 96, 34, '是学生？', 'b', W), l0: line(78, 116, 50, 160, 'b'), l1: line(102, 116, 130, 160, 'b'), y: tile(14, 162, 72, 36, '4 块', 'b', W), n: tile(94, 162, 72, 36, '5 块', 'b', W), g0: arrow(172, 132, 222, 105, 'b'), g1: arrow(172, 152, 222, 177, 'b'), ...got('是学生', '不是学生', 'b') } },
    { say: '靠[l:经验]：知道哪里[l:容易出错]，就先测哪里。', en: '[l:experience-based]: **likely defects**', draw: { ...each('u', seq(3), i => disc(44, 82 + i * 62, 27, ['Wei', 'Raj', 'Siti'][i], 'l')), ...each('n', seq(3), i => text(80, 87 + i * 62, ['测试员', '开发者', '用户'][i], 'l', BIG)), g: arrow(142, 144, 176, 144, 'l'), d: tile(184, 78, 164, 58, '“退款那里，\n老是出错”', 'l', W), h: arrow(266, 142, 266, 164, 'l'), k: tile(184, 170, 164, 44, '先测退款', 'ok', { ...W, wait: 300 }) } },
    { say: '别看错：[b:structure] 说的是[b:代码]，不是规格。', en: '[b:structure] = **code structure** → [b:white-box]', draw: { s: tile(110, 48, 140, 42, 'structure', 'b', BIG), g0: arrow(144, 96, 100, 134, 'ok'), g1: arrow(216, 96, 260, 134, 'dim'), a: tile(18, 140, 150, 60, '代码结构\n白盒 ✓', 'ok', W), b: tile(192, 140, 150, 60, '规格的结构\n黑盒 ✕', 'dim', W) } },
    { say: '题里常常只写[l:别名]。看根据什么来写。', en: 'match the **source** to the name', draw: cue([['specification', '黑盒', 'black-box testing', 'a'], ['code structure', '白盒', 'white-box testing', 'b'], ['likely defects', '基于经验', 'experience-based', 'l']], { w: 122 }) },
  ],
  after: 5, at: { 'q19.0': 4, 'q19.1': 3 },
};

// ---- 测试过程的 4 步 ----
const STEP = [['设计', 'design', '测试用例', 'cases', '点 3 份，\n应该 RM 15'], ['准备', 'prepare', '测试数据', 'data', '鸡饭 3 份'], ['运行', 'run', '测试结果', 'results', '显示\nRM 12'], ['比对', 'compare', '测试报告', 'reports', '12 ≠ 15\n没通过']], ST = ['a', 'b', 'l', 'ok'];
const pipe = (n, { on = n - 1, twice = false } = {}) => {
  const c = i => 45 + i * 84, t = i => (i < n && (on === null || on === i) ? ST[i] : 'dim'), r = seq(4);
  return {
    ...each('o', r, i => tile(c(i) - 38, 72, 76, 48, i < n ? `${STEP[i][2]}\n${STEP[i][3]}` : '', twice && !i ? 'a' : t(i), W)), ...each('s', r, i => tile(c(i) - 38, 150, 76, 48, `${STEP[i][0]}\n${STEP[i][1]}`, twice && i === 3 ? 'ok' : t(i), W)),
    ...each('u', r, i => arrow(c(i), 148, c(i), 124, t(i))), ...each('d', seq(3), i => arrow(c(i) + 26, 122, c(i + 1) - 26, 147, i + 1 < n ? t(i + 1) : 'dim')),
    ...(twice ? { q0: line(c(0), 70, c(0), 46, 'a'), q1: line(c(0), 46, 354, 46, 'a'), q2: line(354, 46, 354, 174, 'a'), q3: arrow(354, 174, 338, 174, 'a') } : on === null ? {} : { eg: label(c(on), 222, STEP[on][4].split('\n')[0], ST[on]), eh: label(c(on), 240, STEP[on][4].split('\n')[1] || '', ST[on]) }),
  };
};
export const n14 = {
  cover: [4, '4 38 356 166'],
  frames: [
    { say: '第 1 步，[a:设计用例]。得到测试用例。', en: '[a:design] → **test cases**', draw: pipe(1) },
    { say: '第 2 步，照用例[b:准备数据]。得到测试数据。', en: '[b:prepare] → **test data**', draw: pipe(2) },
    { say: '第 3 步，拿数据[l:运行程序]。得到测试结果。', en: '[l:run program] with test data → **test results**', draw: pipe(3) },
    { say: '第 4 步，拿结果和用例[ok:比对]。得到测试报告。', en: '[ok:compare] results to test cases → **test reports**', draw: pipe(4) },
    { say: '别漏：[a:测试用例]用两次，还要送到[ok:最后一步]。', en: '[a:test cases] are used **twice**', draw: { ...pipe(4, { on: -1, twice: true }), t: label(180, 236, '准备数据用一次，比对又用一次', 'a', BIG) } },
    { say: '看动词，选这一步[l:得到什么]。', en: 'match the **step** to its output', draw: cue([['design', '测试用例', 'test cases', 'a'], ['prepare', '测试数据', 'test data', 'b'], ['run', '测试结果', 'test results', 'l'], ['compare', '测试报告', 'test reports', 'ok']], { w: 108 }) },
  ],
  after: 5, at: { 'q20.1': 4, q21: 4 },
};

// ---- 等价类划分 ----
const kind = v => (v < 10 ? 0 : v > 50 ? 2 : 1), nums = tone => each('v', seq(60), i => tile(16 + (i % 10) * 33, 48 + Math.floor(i / 10) * 31, 29, 27, `${i + 1}`, tone(i + 1), W));
const same = (mark, tone, y) => ({ [`a${y}`]: tile(20, y, 84, 48, `30 块 ${mark}`, tone, W), [`g${y}`]: arrow(110, y + 24, 150, y + 24, tone), [`b${y}`]: tile(158, y, 84, 48, `12 块 ${mark}`, tone, { ...W, wait: 300 }), [`c${y}`]: tile(256, y, 84, 48, `48 块 ${mark}`, tone, { ...W, wait: 300 }) });
export const n16 = {
  cover: [1, '10 42 340 192'],
  frames: [
    { say: '往饭卡里充钱，能填的数很多。[bad:个个都测]，太多了。', en: 'the **domain** of inputs', draw: { ...nums(() => ''), t: label(180, 258, '还有 61、62、63 …', 'dim', BIG) } },
    { say: '规定只能充 10 到 50 块。照这个[l:切成 3 类]。', en: '**partitioned** into [l:equivalence classes (EC)]', draw: { ...nums(v => ['bad', 'ok', 'b'][kind(v)]), t0: label(66, 258, '太少', 'bad', BIG), t1: label(180, 258, '正好', 'ok', BIG), t2: label(294, 258, '太多', 'b', BIG) } },
    { say: '同一类里的值，程序的[ok:表现相似]。', en: 'one class → [ok:similar behavior]', draw: { ...each('k', seq(3), i => tile(24, 62 + i * 60, 100, 46, `充 ${[12, 30, 48][i]} 块`, 'ok', W)), ...each('g', seq(3), i => arrow(130, 85 + i * 60, 204, [130, 145, 160][i], 'ok')), r: tile(212, 112, 132, 66, '都是：充好了', 'ok', BIG) } },
    { say: '[l:假设]：一个值查得出错，同类的也查得出。反过来也一样。', en: '[l:assumption], and **vice versa**', draw: { ...same('✕', 'bad', 74), ...same('✓', 'ok', 168), t0: label(180, 60, '一个查出错，别的也会', 'bad', BIG), t1: label(180, 154, '一个没查出，别的也不会', 'ok', BIG) } },
    { say: '所以每一类，只要[ok:挑一个代表]。', en: 'one [ok:representative] for each class', draw: { ...nums(v => (v === 5 ? 'bad' : v === 30 ? 'ok' : v === 55 ? 'b' : 'dim')), t: label(180, 258, '60 个数，只测 3 个', 'ok', BIG) } },
    { say: '它是[a:黑盒]技术。输入能切，输出也能切。', en: 'a [a:black-box] technique', draw: { ...each('i', seq(3), i => tile(12, 74 + i * 48, 92, 38, ['太少', '正好', '太多'][i], ['bad', 'ok', 'b'][i], W)), g0: arrow(110, 141, 128, 141, 'dim'), p: tile(134, 96, 92, 90, '看不见里面', 'a', W), g1: arrow(232, 141, 250, 141, 'dim'), ...each('o', seq(2), i => tile(256, 96 + i * 50, 92, 40, ['不能充', '充好了'][i], ['bad', 'ok'][i], W)), t0: label(58, 58, '输入', '', BIG), t1: label(302, 58, '输出', '', BIG) } },
  ],
  after: 4, at: { q24: 3 },
};

// ---- 覆盖率怎么算 ----
const ten = (n, base = 'l') => each('c', seq(10), i => tile(20 + (i % 5) * 65, 66 + Math.floor(i / 5) * 62, 58, 52, `类 ${i + 1}${i < n ? '\n测过' : ''}`, i < n ? 'ok' : base, { ...W, wait: i < n ? i * 100 : 0 }));
const bar = (y, v, name, tone) => ({ [`bn${y}`]: text(16, y + 24, name, '', BIG), [`bb${y}`]: tile(84, y, 256, 36, '', 'dim'), [`bv${y}`]: tile(84, y, 256 * v / 100, 36, `${v}%`, tone, W) });
export const n18 = {
  cover: [1, '14 60 332 128'],
  frames: [
    { say: '先数一共[l:定义]了几类：10 类。', en: 'number of EC [l:defined]', draw: { ...ten(0), t: label(180, 226, '定义的：10', 'l', BIG) } },
    { say: '再数[ok:测过]几类：7 类。', en: 'number of EC [ok:tested]', draw: { ...ten(7), t: label(180, 226, '测过的：7', 'ok', BIG) } },
    { say: '[ok:测过的] ÷ [l:定义的] × 100% = 70%。', en: '**coverage** = [ok:tested] / [l:defined] × 100%', draw: { a: tile(24, 78, 116, 48, '测过 7', 'ok', BIG), l: line(20, 140, 144, 140, ''), b: tile(24, 154, 116, 48, '定义 10', 'l', BIG), t: label(190, 146, '× 100%', '', BIG), e: label(238, 146, '=', '', BIG), r: tile(256, 108, 88, 64, '70%', 'ok', { ...BIG, wait: 400 }) } },
    { say: '数的是[l:类]。同一类测 3 个值，还是算 1 类。', en: 'count the **classes**, not the **values**', draw: { b: box(24, 66, 196, 140, '类 1：充 10 到 50 块', 'l'), ...each('k', seq(3), i => tile(38 + i * 60, 114, 52, 54, `${[12, 30, 48][i]} 块`, 'ok', { ...W, wait: i * 200 })), g: arrow(226, 136, 254, 136, 'l'), r: tile(260, 106, 88, 60, '算 1 类', 'l', BIG) } },
    { say: '有什么用？到了定好的百分比，就可以[b:停]。', en: '[b:exit criteria]: when to **stop testing**', draw: { ...bar(84, 70, '周一', 'bad'), ...bar(148, 90, '周三', 'ok'), l: line(84 + 256 * 0.8, 70, 84 + 256 * 0.8, 200, 'b'), t: label(289, 58, '定好：80%', 'b', BIG), t1: label(180, 228, '周三过了线，可以停', 'ok', BIG) } },
    { say: '分清谁在[ok:上面]，谁在[l:下面]。', en: '[ok:tested] / [l:defined]', draw: cue([['EC tested', '除号上面', 'how many you tested', 'ok'], ['EC defined', '除号下面', 'how many there are', 'l'], ['exit criteria', '够了就可以停', 'when to stop testing', 'b']], { w: 120 }) },
  ],
  after: 2, at: { 'q25.1': 4 },
};
