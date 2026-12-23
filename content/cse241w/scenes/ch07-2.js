// 第 7 章 ②：设计模式、复用、配置管理、主机–目标开发、开源许可证
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue } from './parts.js';

// ---- 设计模式是什么 ----
const note = (x, y, tone = 'l', w = 120) => ({ nb: box(x, y, w, 108, '设计模式', tone), n0: tile(x + 12, y + 26, w - 24, 32, '问题', tone === 'dim' ? 'dim' : 'b', W), n1: tile(x + 12, y + 66, w - 24, 32, '解法', tone === 'dim' ? 'dim' : 'ok', W) });
export const n01 = {
  cover: [2, '4 32 352 230'],
  frames: [
    { say: 'Aina 做点餐系统，碰到一个[b:问题]，想出了好[ok:解法]。', en: 'a [b:problem] and its [ok:solution]', draw: { u: disc(44, 150, 28, 'Aina', ''), p: tile(96, 128, 104, 44, '一个变了，\n几个都要知道', 'b', W), g: arrow(204, 150, 234, 150, 'dim'), s: tile(240, 128, 108, 44, '变了就自动通知', 'ok', W) } },
    { say: '她把两样都写下来。这就是[l:设计模式]。', en: '[l:design pattern]: a **problem** and its **solution**', draw: { ...note(120, 96), u: disc(50, 150, 28, 'Aina', ''), g: arrow(82, 150, 114, 150, 'l') } },
    { say: 'Wei 做图书馆系统，碰到同样的问题，就[l:再用一次]。', en: '[l:reuse] abstract knowledge', draw: { ...note(120, 40), a: box(10, 186, 150, 68, 'Aina：点餐系统'), b: box(200, 186, 150, 68, 'Wei：图书馆系统'), a1: tile(24, 210, 122, 32, '用这个解法', 'ok', W), b1: tile(214, 210, 122, 32, '也用这个解法', 'ok', W), g0: arrow(144, 152, 100, 180, 'l'), g1: arrow(216, 152, 260, 180, 'l', { wait: 300 }) } },
    { say: '要写得够**抽象**，换个地方才用得上。', en: '**abstract** enough for **different settings**', draw: { a: tile(20, 70, 150, 44, '“订单 58 好了，\n通知 Aina”', 'bad', W), at: text(186, 92, '太具体，别处用不了 ✕', 'bad'), b: tile(20, 166, 150, 44, '“一个变了，\n通知其他几个”', 'ok', W), bt: text(186, 188, '抽象，到处都能用 ✓', 'ok') } },
    { say: '模式里还记着别人试过的好东西。', en: '**best practices**, **good designs**, **experience**', draw: { nb: box(40, 40, 280, 210, '设计模式', 'l'), ...each('i', seq(3), i => tile(62, 72 + i * 56, 236, 44, ['最佳做法 best practices', '好的设计 good designs', '经验 experience'][i], 'ok', W)) } },
    { say: '常用到面向对象的两个特点：**继承**和**多态**。', en: '**inheritance** and **polymorphism**', draw: { a: tile(52, 60, 76, 34, '付款', 'a', W), a0: tile(10, 134, 72, 34, '刷卡', 'a', W), a1: tile(98, 134, 72, 34, '现金', 'a', W), l0: line(80, 94, 50, 134, 'a'), l1: line(100, 94, 130, 134, 'a'), at: label(90, 204, '继承 inheritance', 'a'), m: line(184, 50, 184, 214, 'dim'), b: tile(198, 88, 58, 40, 'pay()', 'b', D), b0: tile(286, 60, 66, 34, '刷卡付', 'b', W), b1: tile(286, 124, 66, 34, '数现金', 'b', W), g0: arrow(258, 100, 282, 80, 'b'), g1: arrow(258, 116, 282, 138, 'b'), bt: label(272, 204, '多态 polymorphism', 'b') } },
    { say: '再用一次的是[ok:知识]，[bad:不是代码]。', en: 'reuse the [ok:knowledge], [bad:not the code]', draw: { a: tile(24, 78, 140, 56, '问题 + 解法', 'ok', W), at: text(182, 98, '设计模式 ✓', 'ok', BIG), ae: text(182, 118, 'abstract knowledge', 'ok'), b: tile(24, 166, 140, 56, '复制一段\n现成的代码', 'bad', W), bt: text(182, 194, '不是设计模式 ✕', 'bad', BIG) } },
  ],
  after: 6, at: { q02: 1 },
};

// ---- 一个模式要写 4 样 ----
const EL = [['名字', 'name'], ['问题', 'problem'], ['解法', 'solution'], ['后果', 'consequences']];
const form = on => each('f', seq(4), i => tile(10, 46 + i * 54, 120, 46, EL[i].join('\n'), on === null || on === i ? 'l' : 'dim', W));
const to = i => ({ g: arrow(134, 69 + i * 54, 158, 69 + i * 54, 'l') });
export const n02 = {
  cover: [5, '-116 36 360 236'],
  frames: [
    { say: '第 1 样，**名字**。要有意义，一听就知道是哪个。', en: '**name**: a **meaningful** identifier', draw: { ...form(0), ...to(0), a: tile(164, 50, 92, 38, 'Observer', 'ok', W), at: text(266, 69, '观察者 ✓', 'ok'), b: tile(164, 112, 92, 38, 'Pattern 7', 'bad', W), bt: text(266, 131, '看不出是什么', 'bad') } },
    { say: '第 2 样，**问题**。写明[b:什么时候]用它。', en: '**problem description**: [b:when] to use it', draw: { ...form(1), ...to(1), a: tile(164, 100, 184, 46, '一个对象变了，\n好几个对象都要知道', 'b', W) } },
    { say: '第 3 样，**解法**。它是一个[l:模板]，能做成不同的样子。', en: '**solution description**: a [l:template]', draw: { ...form(2), ...to(2), a: tile(164, 154, 66, 46, '模板', 'l', W), b0: tile(272, 92, 80, 40, '点餐系统', 'ok', W), b1: tile(272, 157, 80, 40, '图书馆', 'ok', W), b2: tile(272, 222, 80, 40, '医院', 'ok', W), g0: arrow(234, 168, 267, 118, 'ok'), g1: arrow(234, 177, 267, 177, 'ok', { wait: 200 }), g2: arrow(234, 186, 267, 236, 'ok', { wait: 400 }) } },
    { say: '第 4 样，**后果**。用了以后[ok:好的]、[bad:不好的]都写。', en: '**consequences**: **results** and **trade-offs**', draw: { ...form(3), ...to(3), a: tile(164, 176, 184, 38, '✓ 对象之间分得开', 'ok', W), b: tile(164, 222, 184, 38, '✕ 通知太多会变慢', 'bad', W) } },
    { say: '解法[bad:不是]能直接抄的成品，要自己填进去。', en: 'a **template**, [bad:not a concrete design]', draw: { a: tile(20, 80, 150, 60, '______ 变了，\n就通知 ______', 'l', W), at: label(95, 166, '解法是这个 ✓', 'ok', BIG), b: tile(190, 80, 150, 60, '一份能直接用的\n具体设计', 'dim', W), bt: label(265, 166, '不是这个 ✕', 'bad', BIG) } },
    { say: '四样，缺一不可。', en: 'the four elements of a pattern', draw: { ...form(null), ...each('z', seq(4), i => text(148, 60 + i * 54, ['一听就知道是哪个', '什么时候用', '模板，不是成品', '结果和取舍'][i], '', BIG)), ...each('e', seq(4), i => text(148, 79 + i * 54, ['a meaningful identifier', 'when to use it', 'a template', 'results and trade-offs'][i], 'l')) } },
  ],
  after: 5, at: { 'q03.1': 3, q04: 4, q05: 3 },
};

// ---- 4 个问题，配 4 个模式 ----
const REL = ['菜单', '库存', '付款', '小票'], rx = i => [250, 280, 250, 280][i];
const related = tone => each('o', seq(4), i => tile(rx(i), 40 + i * 56, 70, 38, REL[i], tone, W));
export const n06 = {
  cover: [2, '6 24 352 236'],
  frames: [
    { say: '[a:订单]的状态变了，好几个对象都要**马上知道**。用[a:观察者]。', en: '[a:Observer]: tells others the **state has changed**', draw: { o: tile(20, 116, 104, 60, '订单\n在做 → 做好了', 'a', W), ...each('l', seq(3), i => tile(236, 48 + i * 76, 104, 44, ['Aina 的手机', '取餐屏幕', '厨房'][i], '', W)), ...each('g', seq(3), i => arrow(128, 134 + i * 12, 231, 70 + i * 76, 'a', { wait: i * 200 })) } },
    { say: '一组相关对象，每个的用法都不同，[bad:很乱]。', en: 'a messy group of **related objects**', draw: { u: tile(14, 126, 76, 44, '点餐页面', '', W), ...related(''), ...each('g', seq(4), i => arrow(94, 140 + i * 6, rx(i) - 5, 59 + i * 56, 'bad')) } },
    { say: '前面加一个[l:干净的接口]，只跟它说话。用[l:外观模式]。', en: '[l:Façade]: **tidies up the interfaces**', draw: { u: tile(14, 126, 76, 44, '点餐页面', '', W), f: tile(128, 96, 66, 104, '外观\nFaçade', 'l', W), ...related('dim'), h: arrow(94, 148, 123, 148, 'l'), ...each('g', seq(4), i => line(194, 130 + i * 12, rx(i), 59 + i * 56, 'dim')) } },
    { say: '不管是一排还是一棵树，都用[ok:同一种办法]逐个走。用[ok:迭代器]。', en: '[ok:Iterator]: access the elements of a **collection**', draw: { ...each('c', seq(4), i => tile(30 + i * 78, 64, 56, 36, `菜 ${i + 1}`, 'ok', W)), ...each('g', seq(3), i => arrow(88 + i * 78, 82, 106 + i * 78, 82, 'ok', { wait: i * 200 })), t0: disc(180, 158, 18, '1', 'ok'), t1: disc(120, 222, 18, '2', 'ok'), t2: disc(240, 222, 18, '3', 'ok'), l0: arrow(166, 172, 134, 206, 'ok'), l1: arrow(142, 222, 218, 222, 'ok'), l2: line(194, 172, 228, 208, 'dim'), n0: text(30, 48, 'next()  next()  next()', 'ok'), n1: text(268, 226, 'next()', 'ok') } },
    { say: '程序[b:正在运行]，还要给一个类**加功能**。用[b:装饰器]。', en: '[b:Decorator]: **extends** a class [b:at run-time]', draw: { c: box(70, 40, 220, 196, '＋ 打折', 'b', { wait: 700 }), m: box(94, 74, 172, 142, '＋ 印日期', 'b', { wait: 350 }), k: tile(120, 116, 120, 72, '小票\n（原来的类）', '', W) } },
    { say: '四种问题，看词认模式。', en: 'match the **problem** to the pattern', draw: cue([['the state\nhas changed', '观察者', 'Observer', 'a'], ['tidy up the\ninterfaces', '外观', 'Façade'], ['elements of\na collection', '迭代器', 'Iterator', 'ok'], ['add functionality\nat run-time', '装饰器', 'Decorator', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q09.0': 2, 'q09.1': 4, 'q09.2': 3 },
};

// ---- 复用的 4 个层次 ----
const LV = [['抽象层', 'abstraction level', '知识：架构模式、设计模式', 'l'], ['对象层', 'object level', '库里的一个对象', 'a'], ['部件层', 'component level', '一组对象和类：框架', 'b'], ['系统层', 'system level', '整个系统：COTS', 'ok']];
const mine = (tone = '') => ({ me: box(196, 60, 154, 176, '我的系统', tone) }), own = (x, y, w = 60, h = 36) => tile(x, y, w, h, '自己写', 'dim', W);
export const n09 = {
  cover: [4, '4 40 352 220'],
  frames: [
    { say: '**抽象层**：只借[l:知识]，代码全部自己写。', en: '[l:abstraction level]: knowledge, such as **patterns**', draw: { k: tile(12, 118, 112, 60, '设计模式\n（写着做法）', 'l', W), g: arrow(130, 148, 190, 148, 'l'), gt: label(160, 134, '照着做', 'l'), ...mine(), o0: own(208, 92, 130, 60), o1: own(208, 162, 130, 60) } },
    { say: '**对象层**：直接拿[a:库]里的一个对象来用。', en: '[a:object level]: objects from a **library**', draw: { lib: box(10, 80, 118, 136, '编程语言的库', 'a'), a0: tile(24, 108, 90, 28, '日期', 'a', W), a1: tile(24, 142, 90, 28, '列表', 'dim', W), a2: tile(24, 176, 90, 28, '文件', 'dim', W), ...mine(), u: tile(208, 92, 60, 36, '日期', 'a', { ...W, from: { x: 24, y: 108 } }), o0: own(278, 92), o1: own(208, 142, 130, 78), g: arrow(132, 122, 191, 112, 'a') } },
    { say: '**部件层**：拿[b:一组]对象和类，比如一个框架。', en: '[b:component level]: collections of objects and classes', draw: { fr: box(10, 80, 118, 136, '付款框架', 'b'), ...each('c', seq(4), i => tile(22 + (i % 2) * 50, 110 + (i >> 1) * 48, 44, 38, ['刷卡', '扫码', '退款', '账单'][i], 'b', W)), ...mine(), ub: box(206, 86, 134, 88, '付款框架', 'b'), ...each('v', seq(4), i => tile(214 + (i % 2) * 62, 110 + (i >> 1) * 30, 56, 26, ['刷卡', '扫码', '退款', '账单'][i], 'b', W)), o1: own(208, 184, 130, 40), g: arrow(134, 148, 190, 148, 'b') } },
    { say: '**系统层**：[ok:整个]系统买回来用。', en: '[ok:system level]: **entire** systems (**COTS**)', draw: { sy: box(10, 60, 154, 176, '现成的系统', 'ok'), ...each('c', seq(4), i => tile(24 + (i % 2) * 66, 96 + (i >> 1) * 66, 60, 54, ['点餐', '付款', '菜单', '报表'][i], 'ok', W)), g: arrow(170, 148, 206, 148, 'ok'), me: tile(214, 112, 130, 72, '改改设置，\n整个拿来用', 'ok', W) } },
    { say: '从小到大，一共 **4** 层。', en: 'four levels, from small to large', draw: { ...each('b', seq(4), i => tile(14, 50 + i * 52, 76 + i * 24, 44, LV[i][0], LV[i][3], W)), ...each('z', seq(4), i => text(176, 63 + i * 52, LV[i][2], '', {})), ...each('e', seq(4), i => text(176, 82 + i * 52, LV[i][1], LV[i][3])) } },
    { say: '[l:设计模式]属于**抽象层**：用的是知识，没直接用代码。', en: 'design patterns → [l:abstraction level]', draw: { p: tile(16, 118, 108, 60, '设计模式', 'l', W), g0: arrow(130, 138, 188, 98, 'ok'), g1: arrow(130, 158, 188, 202, 'bad'), a: tile(194, 70, 150, 50, '抽象层 ✓\nabstraction level', 'ok', W), b: tile(194, 178, 150, 50, '对象层 ✕\nobject level', 'bad', W) } },
  ],
  after: 4, at: { 'q12.0': 5, 'q12.1': 1, 'q12.2': 3, q13: 2 },
};

// ---- 配置管理的 3 项活动 ----
const VR = [['菜单', 3], ['付款', 2], ['订单', 3]];
const shelf = tone => Object.assign({}, ...VR.map(([n, k], r) => ({ [`sn${r}`]: text(12, 79 + r * 54, n, tone(r, -1) || ''), ...each(`s${r}`, seq(k), c => tile(46 + c * 46, 60 + r * 54, 40, 38, `v${c + 1}`, tone(r, c), D)) })));
export const n12 = {
  cover: [2, '4 38 352 200'],
  frames: [
    { say: '**版本管理**：[a:菜单]这个部件改了又改，每一版都留着。', en: '[a:version management]: **keeps track** of versions', draw: { ...each('v', seq(3), i => tile(30 + i * 110, 112, 80, 60, `菜单 v${i + 1}`, 'a', W)), ...each('g', seq(2), i => arrow(114 + i * 110, 142, 136 + i * 110, 142, 'dim', { wait: i * 250 })), t: label(180, 210, '旧的都还在', 'a', BIG) } },
    { say: '好几个人同时改，它也**协调**，不会互相盖掉。', en: 'it **coordinates** several programmers', draw: { u0: disc(44, 90, 28, 'Aina', ''), u1: disc(44, 206, 28, 'Wei', ''), a0: tile(110, 72, 90, 36, '改价钱', 'a', W), a1: tile(110, 188, 90, 36, '加图片', 'a', W), g0: arrow(76, 90, 105, 90, 'dim'), g1: arrow(76, 206, 105, 206, 'dim'), h0: arrow(204, 94, 252, 130, 'a'), h1: arrow(204, 202, 252, 166, 'a'), m: tile(258, 114, 92, 68, '菜单 v4\n两边都有', 'ok', W) } },
    { say: '**系统集成**：写清[b:系统 2.0] 由哪些部件的**哪个版本**拼成。', en: '[b:system integration]: **what versions of components**', draw: { ...shelf((r, c) => (c === -1 ? '' : [2, 0, 1][r] === c ? 'b' : 'dim')), s: box(238, 48, 112, 176, '系统 2.0', 'b'), ...each('p', seq(3), r => tile(250, 78 + r * 46, 88, 36, `${VR[r][0]} v${[3, 1, 2][r]}`, 'b', { ...W, wait: r * 200 })), g: arrow(190, 134, 232, 134, 'b') } },
    { say: '接着**自动**编译、链接，做出这个系统。', en: 'the system is built **automatically**', draw: { ...each('p', seq(3), r => tile(20, 78 + r * 46, 88, 36, `${VR[r][0]} v${[3, 1, 2][r]}`, 'b', W)), g0: arrow(114, 142, 142, 142, 'b'), m: tile(148, 114, 86, 56, '自动\n编译、链接', '', W), g1: arrow(238, 142, 258, 142, 'b'), s: tile(264, 114, 84, 56, '系统 2.0', 'ok', W) } },
    { say: '**问题跟踪**：用户报 [l:bug]，大家看得到谁在修、何时修好。', en: '[l:problem tracking]: **report bugs**; **who** and **when**', draw: { u: disc(40, 144, 28, 'Siti', ''), g: arrow(72, 144, 100, 144, 'l'), b: box(106, 66, 244, 156, '问题单 58', 'l'), ...each('r', seq(3), i => text(120, 112 + i * 38, ['什么问题', '谁在修', '什么时候修好'][i], 'dim')), ...each('v', seq(3), i => text(216, 112 + i * 38, ['小票印不出来', 'Raj', '星期五'][i], i ? 'l' : '', BIG)) } },
    { say: '都有 versions：说[a:一个部件]，还是说[b:一个系统]？', en: 'versions of [a:a component] or parts of [b:a system]?', draw: { a: tile(16, 60, 156, 40, '版本管理', 'a', W), ...each('v', seq(3), i => tile(20 + i * 52, 124, 44, 40, `v${i + 1}`, 'a', D)), at: label(94, 194, '一个部件，很多版', 'a', BIG), m: line(182, 52, 182, 212, 'dim'), b: tile(192, 60, 156, 40, '系统集成', 'b', W), ...each('p', seq(3), i => tile(196 + i * 52, 124, 44, 40, ['菜单\nv3', '付款\nv1', '订单\nv2'][i], 'b', W)), bt: label(270, 194, '一个系统，怎么拼', 'b', BIG) } },
    { say: '三项活动，看词认。', en: 'match the **words** to the activity', draw: cue([['keeps every\nold copy', '版本管理', 'version management', 'a'], ['which versions make\nup the system', '系统集成', 'system integration', 'b'], ['report a bug,\nwho is fixing it', '问题跟踪', 'problem tracking']], { w: 138 }) },
  ],
  after: 6, at: { 'q16.0': 4, 'q16.1': 2, 'q16.2': 1, q17: 0 },
};

// ---- 主机–目标开发 ----
const PC = (tone = 'a', sub = 'host') => ({ h: box(10, 60, 140, 170, `主机 ${sub}`, tone) }), TG = (tone = 'b') => ({ t: box(210, 60, 140, 170, '目标机 target', tone) });
const has = (p, x, list, tone) => each(p, seq(3), i => tile(x, 92 + i * 44, 116, 36, list[i], tone, W));
export const n14 = {
  cover: [4, '4 50 352 190'],
  frames: [
    { say: 'Aina 在自己的电脑上，[a:写]点餐机的程序。', en: 'software is developed on the [a:host]', draw: { ...PC(), c: tile(28, 116, 104, 60, '写程序', 'a', W), ...TG('dim') } },
    { say: '写好了，下载到食堂的点餐机上[b:运行]。', en: 'then it runs on the [b:target]', draw: { ...PC(), c: tile(28, 116, 104, 60, '写程序', 'dim', W), ...TG(), r: tile(228, 116, 104, 60, '运行', 'b', { ...W, from: { x: 28, y: 116 } }), g: arrow(154, 146, 206, 146, 'l'), gt: label(180, 132, '下载', 'l') } },
    { say: '[a:主机]是**开发平台**，上面有开发用的工具。', en: '[a:development platform]: **IDE**, **compilers**, **testing tools**', draw: { ...PC(), ...has('a', 22, ['集成开发环境', '编译器', '测试工具'], 'a'), ...TG('dim') } },
    { say: '[b:目标机]是**运行平台**，上面有运行要用的东西。', en: '[b:execution platform]: **libraries**, systems, **databases**', draw: { ...PC('dim'), ...TG(), ...has('b', 222, ['库', '相关系统', '数据库'], 'b') } },
    { say: '两边装的软件通常**不同**，架构也可能不同。', en: '**different installed software**, **different architectures**', draw: { ...PC(), ...has('a', 22, ['集成开发环境', '编译器', '测试工具'], 'a'), ...TG(), ...has('b', 222, ['库', '相关系统', '数据库'], 'b'), n: label(180, 148, '≠', 'l', BIG) } },
    { say: '**平台**[bad:不只是]硬件，还有操作系统和支持软件。', en: 'a **platform** is more than **hardware**', draw: { p: box(60, 44, 240, 206, '平台 platform', 'l'), ...each('s', seq(3), i => tile(80, 74 + i * 56, 200, 46, ['支持软件\nsupporting software', '操作系统\noperating system', '硬件\nhardware'][i], i === 2 ? '' : 'l', W)) } },
    { say: '最容易对调：[a:主机]开发，[b:目标机]运行。', en: '[a:host] = develop; [b:target] = execute', draw: cue([['host', '开发', 'development platform', 'a'], ['target', '运行', 'execution platform', 'b']], { w: 128 }) },
  ],
  after: 6, at: { 'q19.1': 2, q20: 3 },
};

// ---- 三种许可证 ----
const soft = (own, tone, name = '日历部件') => ({ s: box(90, 70, 180, 150, '你的软件', tone === 'ok' ? 'ok' : ''), c: tile(110, 102, 140, 44, name, 'a', W), m: tile(110, 158, 140, 44, own, tone, W) });
const LIC = [['GPL', '最严：你的软件也要开源', 'reciprocal', 'bad'], ['LGPL', '放宽：链接可以不公开', 'link without publishing', 'b'], ['BSD', '最松：改了也不用公开', 'non-reciprocal', 'ok']];
export const n21 = {
  cover: [1, '6 60 348 170'],
  frames: [
    { say: '你的软件里，用了别人的[a:开源部件]。你的代码要公开吗？', en: 'you use an [a:open source] component', draw: soft('你写的代码 ？', '') },
    { say: '**GPL**：要。你的软件也[ok:必须开源]。这叫**互惠**。', en: '**GPL**: **reciprocal**, your software must be open source', draw: { ...soft('你写的代码：公开', 'ok', 'GPL 部件'), t: label(180, 48, '你用我的，你也得公开', 'ok', BIG) } },
    { say: '**LGPL**：你的部件只是[l:链接]过去，可以[b:不公开]。', en: '**LGPL**: [l:link] **without publishing** your source', draw: { c: tile(16, 118, 120, 56, 'LGPL 部件\n公开', 'a', W), g: line(136, 146, 224, 146, 'l'), gt: label(180, 132, '链接 link', 'l'), m: tile(224, 118, 120, 56, '你的部件\n不公开', 'b', W) } },
    { say: '**BSD**：[ok:改了]也不用公开，还能放进要[ok:卖]的软件。', en: '**BSD**: **non-reciprocal**; can go into **proprietary** systems', draw: { ...soft('你写的代码：不公开', 'b', 'BSD 部件（改过）'), p: tile(284, 126, 62, 40, 'RM 99', 'ok', D), t: label(180, 48, '不用公开，还能卖', 'ok', BIG) } },
    { say: '从严到松排一排。', en: 'from strict to free', draw: { ...each('l', seq(3), i => tile(14, 62 + i * 68, 84 + i * 12, 48, LIC[i][0], LIC[i][3], BIG)), ...each('z', seq(3), i => text(134, 77 + i * 68, LIC[i][1], '', BIG)), ...each('e', seq(3), i => text(134, 98 + i * 68, LIC[i][2], LIC[i][3])) } },
    { say: '想卖、又不想公开代码？选 [ok:BSD]，避开 [bad:GPL]。', en: 'choose [ok:BSD], avoid [bad:GPL]', draw: { q: tile(16, 112, 124, 68, '要卖，\n代码不公开', 'l', W), g0: arrow(146, 134, 206, 98, 'ok'), g1: arrow(146, 158, 206, 200, 'bad'), a: tile(212, 72, 130, 50, 'BSD ✓\nnon-reciprocal', 'ok', W), b: tile(212, 176, 130, 50, 'GPL ✕\nreciprocal', 'bad', W) } },
  ],
  after: 4, at: { 'q27.0': 1, 'q27.1': 5, 'q27.2': 2, q28: 1 },
};
