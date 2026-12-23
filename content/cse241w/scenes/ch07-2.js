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

// ---- 观察者模式：用在什么时候 ----
const SOLD = [['鸡饭', 40], ['面', 25], ['汤', 15]];
const data = (n = 40, tone = 'a', hot = false) => ({ st: box(10, 74, 118, 146, '今天卖了几份', tone), ...each('d', seq(3), i => tile(22, 100 + i * 38, 94, 32, `${SOLD[i][0]} ${i ? SOLD[i][1] : n}`, hot && !i ? 'ok' : tone, W)) });
const shows = (n = 40, tone = 'b') => ({
  ...each('v', seq(3), i => box(214, 16 + i * 86, 136, 76, ['厨房屏幕', '经理的手机', '门口大屏'][i], tone)),
  ...each('q', seq(3), i => tile(226, 40 + i * 15, [n * 2.6, 65, 39][i], 11, '', tone)),
  t1: label(282, 152, `${n} | 25 | 15`, tone, BIG), t2: label(282, 238, '第 1 名：鸡饭', tone, BIG),
});
const fan = (tone, wait = 0) => each('f', seq(3), i => arrow(134, [130, 147, 164][i], 208, [58, 140, 226][i], tone, { wait: wait && i * wait }));
export const n03 = {
  cover: [0, '4 10 352 256'],
  frames: [
    { say: '同一份数据，要用[b:好几种样子]显示。', en: '[b:multiple displays] of the same **state**', draw: { ...data(), ...shows(), ...fan('dim') } },
    { say: '数据一变，三个显示都[ok:自动收到通知]，一起变。', en: '[ok:notified automatically] and **updated**', draw: { ...data(41, 'a', true), ...shows(41, 'ok'), ...fan('ok', 200) } },
    { say: '办法：把[a:状态]和[b:显示]分开。', en: 'the [b:display] is **separated** from the [a:state]', draw: { a: box(14, 70, 140, 140, '状态', 'a'), a1: tile(30, 112, 108, 56, '卖了几份', 'a', BIG), l: line(180, 50, 180, 232, 'dim', { cls: 'dash' }), b: box(206, 70, 140, 140, '显示', 'b'), ...each('k', seq(3), i => tile(222, 98 + i * 36, 108, 30, ['条形', '数字', '第几名'][i], 'b', W)) } },
    { say: '管数据的对象，[l:不用知道]是哪几种显示。', en: 'it does not need to know **which displays**', draw: { ...data(), ...fan('dim'), ...each('u', seq(3), i => tile(214, 30 + i * 84, 136, 56, '？', 'dim', BIG)) } },
    { say: '题里有 [b:multiple displays]、一起更新，就选 [l:Observer]。', en: 'multiple displays → [l:Observer pattern]', draw: cue([['multiple displays', '观察者模式', 'Observer pattern', 'l'], ['notified,\nupdated', '状态一变就通知', 'when the state changes', 'ok']], { w: 128 }) },
  ],
  after: 4, at: { 'q06.0': 4 },
};

// ---- 观察者模式的 4 个角色 ----
const RO = [['Subject', 10, 46, 'l'], ['Observer', 196, 46, 'l'], ['ConcreteSubject', 10, 178, 'a'], ['ConcreteObserver', 196, 178, 'b']];
const roles = (on, sub = ['', '', '', '']) => ({ ...each('r', seq(4), i => tile(RO[i][1], RO[i][2], 154, 60, RO[i][0] + (sub[i] ? `\n${sub[i]}` : ''), on === null || on.includes(i) ? RO[i][3] : 'dim', W)), ...each('h', seq(2), i => arrow(87 + i * 186, 174, 87 + i * 186, 110, on === null ? '' : 'dim')) });
export const n04 = {
  cover: [0, '4 38 352 208'],
  frames: [
    { say: '4 个角色：上面两个是[l:抽象]的，下面两个是具体的。', en: 'the **concrete** ones inherit from the [l:abstract] ones', draw: { ...roles(null, ['抽象', '抽象', '具体', '具体']), t0: text(94, 148, '继承', 'dim'), t1: text(280, 148, '继承', 'dim') } },
    { say: '[l:Subject]：能加人、能减人，还能[b:通知]大家。', en: '[l:Subject]: **attach**, **detach**, [b:notify]', draw: { s: box(20, 56, 320, 176, 'Subject', 'l'), ...each('o', seq(3), i => tile(36, 86 + i * 48, 120, 38, ['Attach()', 'Detach()', 'Notify()'][i], i === 2 ? 'b' : 'l', W)), ...each('z', seq(3), i => text(174, 110 + i * 48, ['加一个观察者', '去掉一个观察者', '状态变了，告诉大家'][i], i === 2 ? 'b' : '', BIG)) } },
    { say: '[l:Observer]：只规定一件事，要会[b:更新]。', en: '[l:Observer]: defines [b:Update()]', draw: { s: box(20, 88, 320, 100, 'Observer', 'l'), o0: tile(36, 122, 120, 44, 'Update()', 'b', W), z0: text(174, 150, '收到通知，就更新', 'b', BIG) } },
    { say: '[a:ConcreteSubject]：状态的[a:原件]存在这里。', en: 'the **state** is kept in [a:ConcreteSubject]', draw: { ...roles([2]), p: tile(28, 246, 118, 28, '原件：鸡饭 40', 'a', W) } },
    { say: '[b:ConcreteObserver]：存一份[b:副本]，拿去显示。', en: '[b:ConcreteObserver]: a **copy** of the state, to **display**', draw: { ...roles([2, 3]), p: tile(28, 246, 118, 28, '原件：鸡饭 40', 'a', W), c: arrow(150, 260, 210, 260, 'b'), p1: tile(214, 246, 118, 28, '副本：鸡饭 40', 'b', { ...W, wait: 400 }) } },
    { say: '一个观察者，管[b:一种显示]。变了，就一个个通知。', en: '**Notify()** → **Update()**', draw: { s: tile(10, 116, 130, 56, 'ConcreteSubject\n鸡饭 41', 'a', W), n: label(180, 40, 'Notify()', 'b', BIG), ...each('g', seq(3), i => arrow(146, [130, 144, 158][i], 218, [74, 144, 214][i], 'b', { wait: i * 250 })), ...each('v', seq(3), i => tile(224, 50 + i * 70, 124, 48, ['厨房屏幕', '经理的手机', '门口大屏'][i] + '\nUpdate()', 'b', W)) } },
    { say: '看词认是哪一个角色。', en: 'match the **words** to the role', draw: cue([['attach, detach,\nnotify', '管名单、发通知', 'Subject', 'l'], ['Update()', '规定要会更新', 'Observer', 'l'], ['state is kept', '存原件', 'ConcreteSubject', 'a'], ['copy, display', '存副本，拿去显示', 'ConcreteObserver', 'b']], { w: 126 }) },
  ],
  after: 6, at: { 'q07.0': 3, 'q07.1': 1 },
};

// ---- 观察者模式的后果 ----
export const n05 = {
  cover: [2, '6 44 348 208'],
  frames: [
    { say: '主题只认识[l:抽象的] Observer，不知道后面是谁。', en: 'it knows only the [l:abstract] **Observer**', draw: { s: tile(10, 116, 84, 56, '主题', 'a', BIG), g: arrow(100, 144, 130, 144, 'l'), o: tile(136, 116, 92, 56, 'Observer', 'l', W), ...each('u', seq(3), i => tile(270, 52 + i * 72, 78, 48, '？', 'dim', BIG)), ...each('g', seq(3), i => line(232, 144, 266, 76 + i * 72, 'dim')) } },
    { say: '好处：[ok:耦合最小]。换掉一种显示，主题不用改。', en: '[ok:minimal coupling]', draw: { s: tile(14, 112, 110, 64, '主题\n不用改 ✓', 'ok', W), ...each('g', seq(2), i => line(130, 144, 218, 90 + i * 108, 'dim')), a: tile(224, 62, 122, 52, '旧的大屏', 'dim', W), x: label(362 - 30, 54, '✕', 'bad', BIG), b: tile(224, 172, 122, 52, '新的大屏', 'ok', { ...W, wait: 300 }), h: arrow(285, 118, 285, 168, 'ok') } },
    { say: '代价 1：不知道细节，显示就[bad:很难优化]。', en: '**optimizations** are [bad:impractical]', draw: { s: tile(10, 116, 96, 56, '主题', 'a', BIG), ...each('g', seq(2), i => arrow(112, 144, 176, 88 + i * 112, 'bad')), t: label(116, 74, '100 种菜，全给', 'bad', BIG), a: tile(182, 60, 166, 54, '厨房屏幕\n100 种都要', '', W), b: tile(182, 174, 166, 54, '门口大屏\n其实只要第 1 名', 'bad', W) } },
    { say: '代价 2：改一下，引起[bad:一连串更新]，有些没必要。', en: 'a **set of linked updates**, some [bad:not necessary]', draw: { s: tile(8, 116, 78, 56, '改 1 份汤', 'a', W), ...each('g', seq(3), i => arrow(88 + i * 90, 144, 100 + i * 90, 144, 'dim')), ...each('v', seq(3), i => tile(104 + i * 90, 116, 72, 56, ['厨房\n更新', '手机\n更新', '大屏\n更新'][i], i === 2 ? 'bad' : 'ok', { ...W, wait: 200 + i * 250 })), t: label(284, 200, '第 1 名没变', 'bad', BIG), t1: label(284, 222, '白更新了', 'bad', BIG) } },
    { say: '好处和代价 1，是[l:同一个原因]：主题不知道细节。', en: 'low **coupling** and hard to **optimize**: one reason', draw: { r: tile(80, 50, 200, 50, '主题不知道细节', 'l', BIG), g0: arrow(140, 106, 98, 154, 'ok'), g1: arrow(220, 106, 262, 154, 'bad'), a: tile(22, 160, 146, 54, '耦合低 ✓', 'ok', BIG), b: tile(192, 160, 146, 54, '难优化 ✕', 'bad', BIG) } },
  ],
  after: 4, at: { 'q08.0': 2 },
};

// ---- 实现阶段要注意的 3 件事 ----
export const n07 = {
  cover: [1, '6 48 348 188'],
  frames: [
    { say: '讲实现，课件的重点[bad:不是]编程，是另外 3 件事。', en: 'the focus is **not** on **programming**', draw: { ...each('k', seq(2), i => tile(24, 62 + i * 58, 230, 44, ['写法 programming style', '算法 algorithms'][i], 'dim', W)), ...each('x', seq(2), i => label(296, 90 + i * 58, '✕', 'bad', BIG)), ...each('u', seq(3), i => tile(24 + i * 106, 186, 98, 44, ['复用', '配置管理', '主机–目标'][i], ['a', 'b', 'l'][i], { ...W, wait: i * 200 })) } },
    { say: '[a:复用]：多用[a:已有的]部件来搭。', en: '[a:reuse]: **existing components or systems**', draw: { s: box(180, 56, 168, 172, '点餐系统', ''), ...each('k', seq(3), i => tile(194, 84 + i * 47, 140, 38, ['付款部件', '登录部件', '自己写的'][i], i === 2 ? 'dim' : 'a', { ...W, wait: i === 2 ? 0 : 200 + i * 250, ...(i === 2 ? {} : { from: { x: 14, y: 84 + i * 47 } }) })), ...each('g', seq(2), i => arrow(100, 103 + i * 47, 186, 103 + i * 47, 'a')), t: label(54, 130, '已有的', 'a', BIG) } },
    { say: '[b:配置管理]：每个部件有[b:很多版本]，要记清楚。', en: '[b:configuration management]: **keep track** of **versions**', draw: { ...each('n', seq(2), i => text(14, 114 + i * 74, ['菜单', '付款'][i], '', BIG)), ...each('m', seq(4), i => tile(66 + i * 70, 86, 60, 46, `v${i + 1}`, i === 3 ? 'b' : 'dim', { ...D, wait: i * 150 })), ...each('p', seq(2), i => tile(66 + i * 70, 160, 60, 46, `v${i + 1}`, i === 1 ? 'b' : 'dim', { ...D, wait: i * 150 })), t: label(180, 238, '现在用的是哪两个？', 'b', BIG) } },
    { say: '[l:主机–目标开发]：在这台[l:写]，在那台[l:跑]。', en: 'develop on the [l:host], execute on the [l:target]', draw: { a: box(14, 72, 134, 124, '主机 host', 'l'), a1: tile(28, 110, 106, 60, 'Wei 的电脑\n写程序', 'l', W), g: arrow(156, 134, 204, 134, 'l'), b: box(212, 72, 134, 124, '目标机 target', 'l'), b1: tile(226, 110, 106, 60, '食堂点餐机\n运行', 'l', { ...W, wait: 400 }) } },
    { say: '看词认是哪一件。', en: 'the 3 **implementation issues**', draw: cue([['existing\ncomponents', '复用', 'reuse', 'a'], ['many versions,\nkeep track', '配置管理', 'configuration management', 'b'], ['develop here,\nexecute there', '主机–目标开发', 'host-target development', 'l']], { w: 126 }) },
  ],
  after: 4, at: { 'q10.0': 4, 'q10.1': 2 },
};

// ---- 为什么要复用 ----
// 一个系统 12 块，后 n 块是拿现成的
const wall = (n, tone = 'ok') => ({ wb: box(90, 58, 180, 150, '一个系统', ''), ...each('w', seq(12), i => tile(100 + (i % 4) * 41, 84 + Math.floor(i / 4) * 39, 36, 33, i >= 12 - n ? '现成' : '写', i >= 12 - n ? tone : 'a', { ...W, wait: i >= 12 - n ? (i - 12 + n) * 60 : 0 })) });
export const n08 = {
  cover: [3, '84 52 192 162'],
  frames: [
    { say: '1960 到 1990 年代，软件大多[a:从零写]。', en: '**1960s–1990s**: mostly [a:from scratch]', draw: { ...wall(0), t: label(180, 238, '几乎每一块都自己写', 'a', BIG) } },
    { say: '那时复用的，只有编程语言[l:库]里的函数和对象。', en: '**functions and objects** from [l:language libraries]', draw: { ...wall(1, 'l'), t: label(180, 238, '语言自带的一点点', 'l', BIG) } },
    { say: '后来[bad:成本]和[bad:进度]压过来，从零写越来越行不通。', en: '[bad:costs and schedule pressure]', draw: { ...each('n', seq(2), i => text(14, 104 + i * 86, ['花多少钱', '花多久'][i], '', BIG)), a0: tile(90, 66, 90, 28, '能给 30 万', 'ok', W), a1: tile(90, 100, 256, 28, '从零写：要 90 万', 'bad', { ...W, wait: 250 }), b0: tile(90, 152, 90, 28, '只有 1 年', 'ok', W), b1: tile(90, 186, 256, 28, '从零写：要 3 年', 'bad', { ...W, wait: 500 }) } },
    { say: '于是变成[ok:以复用为主]。商业、科学软件，一般都这样。', en: '[ok:reuse-based development]', draw: { ...wall(9), t: label(180, 238, '大部分拿现成的', 'ok', BIG) } },
    { say: '逼人改做法的，是[ok:成本和进度]。别的都不选。', en: 'because of [ok:costs and schedule pressure]', draw: { ...each('k', seq(3), i => tile(24, 56 + i * 64, 236, 48, ['成本和进度', '程序员不够', '编程语言太旧'][i], i ? 'dim' : 'ok', BIG)), ...each('v', seq(3), i => label(300, 85 + i * 64, i ? '✕' : '✓', i ? 'bad' : 'ok', BIG)) } },
  ],
  after: 4, at: { 'q11.0': 2 },
};

// ---- 复用也要花钱 ----
export const n10 = {
  cover: [3, '10 60 340 160'],
  frames: [
    { say: '第 1 种钱，[a:找]：花时间找，还要看合不合适。', en: '[a:looking for] software and [a:assessing] it', draw: { r: disc(48, 142, 32, 'Raj', 'a'), ...each('g', seq(3), i => arrow(84, [130, 142, 154][i], 122, [88, 142, 196][i], 'dim')), ...each('k', seq(3), i => tile(130, 66 + i * 54, 210, 44, ['部件 1：不能退款 ✕', '部件 2：太久没人改 ✕', '部件 3：合适 ✓'][i], i === 2 ? 'ok' : 'dim', { ...W, wait: i * 250 })) } },
    { say: '第 2 种，[b:买]：大的现成系统，可能很贵。', en: '[b:buying] it: the cost can be **very high**', draw: { a: tile(30, 150, 110, 50, '小部件', '', W), at: label(85, 224, '50 块', 'b', BIG), b: tile(190, 66, 140, 134, '大型现成系统', 'b', BIG), bt: label(260, 224, '80000 块', 'bad', BIG) } },
    { say: '第 3 种，[l:改]：照自己的需求，[l:调整和配置]。', en: '[l:adapting and configuring] it', draw: { b: box(24, 52, 312, 170, '付款部件的设置', 'l'), ...each('n', seq(3), i => text(40, 100 + i * 46, ['用哪种钱', '最多付多少', '要不要密码'][i], '', BIG)), ...each('o', seq(3), i => tile(140, 80 + i * 46, 78, 34, ['美元', '1000', '要'][i], 'dim', W)), ...each('g', seq(3), i => arrow(222, 97 + i * 46, 238, 97 + i * 46, 'l')), ...each('v', seq(3), i => tile(244, 80 + i * 46, 78, 34, ['马币', '50', '不要'][i], 'l', { ...W, wait: i * 250 })) } },
    { say: '第 4 种，[ok:合]：和别的部件、自己的新代码[ok:接起来]。', en: '[ok:integrating] the parts with your **new code**', draw: { a: tile(16, 74, 124, 54, '买来的付款部件', 'b', W), b: tile(220, 74, 124, 54, '买来的短信部件', 'b', W), c: tile(110, 172, 140, 48, '自己新写的代码', 'a', W), g0: line(140, 101, 220, 101, 'ok'), g1: line(88, 130, 138, 170, 'ok'), g2: line(272, 130, 222, 170, 'ok'), t: label(180, 92, '接', 'ok', BIG), t1: label(98, 160, '接', 'ok', BIG), t2: label(262, 160, '接', 'ok', BIG) } },
    { say: '最容易混：动[l:设置]是“改”，把东西[ok:连上]是“合”。', en: '[l:adapting and configuring] or [ok:integrating]?', draw: { a: tile(20, 66, 150, 62, '把“美元”\n换成“马币”', 'l', W), b: tile(190, 66, 150, 62, '让付款部件\n叫得到我的代码', 'ok', W), g0: arrow(95, 134, 95, 160, 'dim'), g1: arrow(265, 134, 265, 160, 'dim'), at: label(95, 184, '改', 'l', BIG), ae: label(95, 206, 'adapting, configuring', 'l'), bt: label(265, 184, '合', 'ok', BIG), be: label(265, 206, 'integrating', 'ok') } },
    { say: '4 种钱：找、买、改、合。', en: '**four** costs of reuse', draw: cue([['looking for,\nassessing', '找', 'time to find it', 'a'], ['buying', '买', 'the price', 'b'], ['adapting,\nconfiguring', '改', 'fit your requirements', 'l'], ['integrating', '合', 'connect to your new code', 'ok']], { w: 126 }) },
  ],
  after: 5, at: { 'q14.0': 3 },
};

// ---- 配置管理是什么 ----
const EDIT = [['周一', 'Raj', '改了菜单'], ['周二', 'Wei', '改了付款'], ['周三', 'Raj', '改了小票']];
export const n11 = {
  cover: [2, '8 40 344 208'],
  frames: [
    { say: '点餐系统[b:一直在变]：今天你改，明天我改。', en: 'a software system that [b:keeps changing]', draw: { ax: line(30, 176, 340, 176, 'dim'), ...each('e', seq(3), i => tile(22 + i * 112, 96, 98, 60, `${EDIT[i][1]}\n${EDIT[i][2]}`, 'b', { ...W, wait: i * 250 })), ...each('t', seq(3), i => label(71 + i * 112, 200, EDIT[i][0], 'dim', BIG)) } },
    { say: '没人管就会[bad:乱]：两个人手里的，不一样。', en: 'different **versions** at the same time', draw: { a: disc(80, 88, 32, 'Raj', 'a'), b: disc(280, 88, 32, 'Wei', 'b'), a1: tile(20, 146, 120, 60, '菜单 第 3 版\n付款 第 1 版', 'a', W), b1: tile(220, 146, 120, 60, '菜单 第 2 版\n付款 第 2 版', 'b', W), x: label(180, 184, '≠', 'bad', BIG), t: label(180, 238, '到底用哪一份？', 'bad', BIG) } },
    { say: '[ok:配置管理]：代码、文档放一处，大家[ok:有控制地]拿。', en: 'in a [ok:controlled way]', draw: { s: box(110, 50, 140, 118, '放在一处', 'ok'), s0: tile(124, 78, 112, 34, '代码', 'ok', W), s1: tile(124, 122, 112, 34, '文档', 'ok', W), a: disc(56, 212, 30, 'Raj', 'a'), b: disc(304, 212, 30, 'Wei', 'b'), g0: arrow(82, 190, 118, 172, 'ok'), g1: arrow(278, 190, 242, 172, 'ok'), t: label(180, 214, '先说一声，再拿、再改', 'ok', BIG) } },
    { say: '查得出[a:改了什么]。', en: '**find out what changes** were made', draw: { b: box(24, 50, 312, 176, '改动记录', 'a'), ...each('u', seq(3), i => tile(40, 80 + i * 46, 60, 36, EDIT[i][0], 'dim', W)), ...each('v', seq(3), i => tile(108, 80 + i * 46, 60, 36, EDIT[i][1], '', W)), ...each('w', seq(3), i => tile(176, 80 + i * 46, 144, 36, EDIT[i][2], 'a', { ...W, wait: i * 200 })) } },
    { say: '还能把各个部件[l:编译、链接]，拼成一个系统。', en: '[l:compile and link] the components', draw: { ...each('k', seq(3), i => tile(16, 66 + i * 56, 108, 44, ['菜单', '付款', '小票'][i], '', W)), ...each('g', seq(3), i => arrow(130, 88 + i * 56, 204, [124, 144, 164][i], 'l', { wait: i * 150 })), s: tile(212, 104, 134, 80, '点餐系统', 'l', { ...BIG, wait: 500 }) } },
    { say: '它管的是[ok:变化]。不管员工，也不管电脑硬件。', en: 'managing a system that [ok:keeps changing]', draw: { ...each('k', seq(3), i => tile(24, 56 + i * 64, 236, 48, ['管系统的变化', '管理员工', '配置电脑硬件'][i], i ? 'dim' : 'ok', BIG)), ...each('v', seq(3), i => label(300, 85 + i * 64, i ? '✕' : '✓', i ? 'bad' : 'ok', BIG)) } },
  ],
  after: 5, at: { 'q15.0': 5 },
};

// ---- 集成开发环境 IDE ----
const TOOL = ['写代码', '编译', '找错', '测试'], far4 = [[16, 48], [238, 60], [30, 190], [226, 200]], near4 = [[74, 96], [186, 96], [74, 156], [186, 156]];
const tools = (at, tone) => each('t', seq(4), i => tile(at[i][0], at[i][1], 104, 46, TOOL[i], tone, W));
export const n16 = {
  cover: [1, '52 58 256 164'],
  frames: [
    { say: '写程序，要用[a:一组工具]。分开放，得来回换。', en: 'a [a:set of software tools]', draw: tools(far4, 'a') },
    { say: '放进[l:同一个框架和界面]，就是 IDE。', en: 'one **common framework and user interface**', draw: { f: box(58, 64, 248, 152, 'IDE', 'l'), ...tools(near4, 'a') } },
    { say: '它通常为[b:某一种语言]做，比如 Java。', en: 'for one **specific programming language**', draw: { f: box(58, 64, 248, 152, '给 Java 用的 IDE', 'l'), ...tools(near4, 'b') } },
    { say: '也可以拿[l:通用的]，再[b:装上]这种语言的工具。', en: '[l:general-purpose IDE] + [b:language-support tools]', draw: { f: box(14, 74, 140, 132, '通用的 IDE', 'l'), f1: tile(28, 104, 112, 38, '写代码', 'l', W), f2: tile(28, 154, 112, 38, '找错', 'l', W), p: label(174, 146, '+', '', BIG), ...each('k', seq(2), i => tile(200, 90 + i * 60, 146, 44, ['Java 的工具', 'Python 的工具'][i], i ? 'dim' : 'b', { ...W, wait: i * 250 })) } },
    { say: 'IDE 是[ok:一组]工具，[bad:不是]一个编译器。', en: 'a **set of tools**, not one **compiler**', draw: { a: tile(20, 84, 90, 70, '编译器', 'dim', BIG), at: label(65, 184, '只有一样 ✕', 'bad', BIG), l: line(134, 60, 134, 216, 'dim'), f: box(154, 66, 190, 100, 'IDE', 'ok'), ...each('t', seq(4), i => tile(164 + (i % 2) * 88, 88 + Math.floor(i / 2) * 38, 82, 32, TOOL[i], 'ok', W)), bt: label(249, 192, '一组，一个界面 ✓', 'ok', BIG) } },
  ],
  after: 4, at: { 'q22.0': 1 },
};

// ---- 部件放在哪台机器上 ----
const mac = (k, x, name, tone, y = 66, w = 146, h = 130) => ({ [`mc${k}`]: box(x, y, w, h, name, tone) });
export const n17 = {
  cover: [2, '10 58 340 146'],
  frames: [
    { say: '部件写好了，放在[l:哪台机器]上？看 3 件事。', en: 'where to **deploy** each **component**', draw: { c: tile(110, 40, 140, 46, '打小票', 'l', BIG), g0: arrow(146, 92, 98, 132, 'dim'), g1: arrow(214, 92, 262, 132, 'dim'), a: tile(20, 138, 150, 60, '机器 1 ？', '', BIG), b: tile(190, 138, 150, 60, '机器 2 ？', '', BIG) } },
    { say: '[a:软硬件要求]：它靠什么，就放在[a:有什么]的机器上。', en: '[a:hardware and software support] it **requires**', draw: { t: label(180, 44, '“打小票”要靠打印机', 'a', BIG), ...mac('a', 18, '机器 1', 'dim'), a0: tile(32, 98, 118, 36, '屏幕', '', W), a1: label(91, 168, '没有打印机 ✕', 'bad', BIG), ...mac('b', 196, '机器 2', 'a'), b0: tile(210, 98, 118, 36, '打印机', 'a', W), b1: tile(210, 146, 118, 36, '打小票 ✓', 'ok', { ...W, wait: 400 }) } },
    { say: '[b:可用性]：要[b:一直能用]，就放在[b:不止一台]上。', en: '[b:high availability]: **more than one platform**', draw: { ...mac('a', 18, '机器 1：坏了', 'bad'), a0: tile(32, 108, 118, 50, '下单', 'dim', BIG), ax: label(91, 184, '✕', 'bad', BIG), ...mac('b', 196, '机器 2', 'b'), b0: tile(210, 108, 118, 50, '下单', 'b', BIG), bx: label(269, 184, '还能用 ✓', 'ok', BIG) } },
    { say: '[ok:通信多]：两个部件老在来往，就放[ok:同一台]，或离得近。', en: '[ok:heavy traffic]: **same platform**, **reduce delay**', draw: { mc0: box(60, 66, 240, 130, '同一台机器', 'ok'), a: tile(76, 108, 76, 50, '订单', 'ok', BIG), b: tile(208, 108, 76, 50, '厨房', 'ok', BIG), ...each('g', seq(3), i => arrow(i % 2 ? 204 : 156, 118 + i * 15, i % 2 ? 156 : 204, 118 + i * 15, 'ok', { wait: i * 200 })), t: label(180, 226, '来往得快，少等', 'ok', BIG) } },
    { say: '方向相反：[b:高可用，多放几台]；[ok:通信多，放一起]。', en: '[b:more than one] | [ok:same or close together]', draw: { t0: label(88, 48, '一直能用', 'b', BIG), ...each('k', seq(2), i => tile(25 + i * 68, 106, 50, 56, '下单', 'b', W)), ...each('j', seq(2), i => box(18 + i * 68, 82, 64, 92, `${i + 1}`, 'b')), t1: label(88, 208, '一样的，放两台', 'b', BIG), l: line(180, 40, 180, 230, 'dim'), t2: label(270, 48, '来往很多', 'ok', BIG), s: box(200, 82, 142, 92, '1', 'ok'), s0: tile(208, 106, 58, 56, '订单', 'ok', W), s1: tile(276, 106, 58, 56, '厨房', 'ok', W), t3: label(270, 208, '两个，放一台', 'ok', BIG) } },
    { say: '看清题目给的是哪个条件。', en: '**3** things to look at', draw: cue([['requires\nhardware', '放在有支持的机器', 'hardware, software support', 'a'], ['must keep\nworking', '放不止一台', 'more than one platform', 'b'], ['heavy traffic,\ndelay', '放同一台，或离得近', 'same or close together', 'ok']], { w: 118 }) },
  ],
  after: 5, at: { 'q23.0': 3, 'q23.1': 2 },
};

// ---- 开源开发 ----
export const n18 = {
  cover: [1, '20 26 320 236'],
  frames: [
    { say: '第一点：[ok:公开源代码]，用户看得到。', en: 'the [ok:source code is published]', draw: { b: box(24, 60, 180, 160, '点餐系统的源代码', 'ok'), ...each('c', seq(3), i => tile(38, 90 + i * 42, 152, 34, ['total = 0', 'for food in order:', '  total += price'][i], 'ok', D)), g: arrow(270, 140, 212, 140, 'ok'), a: disc(306, 140, 32, 'Aina', '') } },
    { say: '第二点：请[b:志愿者]来，一起开发。', en: '[b:volunteers are invited] to take part', draw: { s: tile(116, 112, 128, 60, '源代码', 'ok', BIG), ...each('p', seq(4), i => disc([54, 306, 54, 306][i], [66, 66, 218, 218][i], 30, ['Aina', 'Raj', 'Wei', 'Siti'][i], 'b', { wait: i * 200 })), ...each('g', seq(4), i => arrow([82, 278, 82, 278][i], [82, 82, 202, 202][i], [112, 248, 112, 248][i], [110, 110, 174, 174][i], 'b', { wait: i * 200 })), t: label(180, 238, '改好的，交回来', 'b', BIG) } },
    { say: '靠[a:互联网]找人。很多志愿者，自己也是[a:用户]。', en: 'the **Internet**; many are also [a:users]', draw: { a: disc(66, 134, 38, 'Aina', 'a'), g0: arrow(108, 116, 220, 90, 'a'), t0: label(158, 86, '天天用它', 'a', BIG), g1: arrow(108, 152, 220, 180, 'b'), t1: label(152, 194, '也帮忙改它', 'b', BIG), s: tile(228, 68, 116, 134, '点餐系统', 'ok', BIG) } },
    { say: '来源是一个组织。它说：代码不该[bad:专有]，用户能看、能改。', en: '**Free Software Foundation**: not [bad:proprietary]', draw: { o: tile(60, 44, 240, 46, 'Free Software Foundation', 'l', W), g: arrow(180, 94, 180, 118, 'dim'), a: tile(24, 126, 146, 60, '专有的\n锁起来，看不到', 'bad', W), b: tile(190, 126, 146, 60, '公开的\n能看，能改', 'ok', W), x: label(97, 212, '不该这样 ✕', 'bad', BIG), v: label(263, 212, '该这样 ✓', 'ok', BIG) } },
    { say: '有名的开源产品，认得这 4 个。', en: '**Linux**, **Java**, **Apache**, **mySQL**', draw: { ...each('k', seq(4), i => tile(24 + (i % 2) * 162, 60 + Math.floor(i / 2) * 88, 150, 72, ['Linux\n操作系统', 'Java', 'Apache\n网页服务器', 'mySQL\n数据库管理系统'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '[bad:proprietary] 和 [ok:open source] 正好相反。', en: '[ok:open source] ↔ [bad:proprietary]', draw: cue([['published,\nvolunteers', '开源', 'open source', 'ok'], ['proprietary', '专有，不公开', 'the opposite', 'bad']], { w: 122 }) },
  ],
  after: 5, at: { 'q24.0': 1, 'q24.1': 4 },
};

// ---- 要不要开源，怎么赚钱 ----
export const n19 = {
  cover: [2, '8 40 344 200'],
  frames: [
    { say: '先问两个问题。问 1：产品要不要[a:用]开源的部件？', en: '**make use of** open source [a:components]?', draw: { s: box(170, 60, 176, 160, '我们的点餐系统', ''), s0: tile(186, 92, 144, 44, '自己写的', '', W), s1: tile(186, 152, 144, 44, '放进来吗？', 'a', W), a: tile(14, 152, 104, 44, '开源的部件', 'ok', W), g: arrow(124, 174, 180, 174, 'a') } },
    { say: '问 2：自己的软件，要不要用开源的[b:方式来开发]？', en: 'develop it with an open source [b:approach]?', draw: { a: tile(110, 44, 140, 46, '我们自己的代码', '', W), g0: arrow(146, 96, 98, 138, 'dim'), g1: arrow(214, 96, 262, 138, 'dim'), b: tile(22, 144, 146, 60, '关起来\n自己人写', 'dim', W), c: tile(192, 144, 146, 60, '公开\n请志愿者一起写', 'b', W), t: label(180, 236, '选哪一边？', 'b', BIG) } },
    { say: '开源公司怎么赚钱？卖[ok:支持服务]，不靠卖软件。', en: 'they sell [ok:support], **not the product**', draw: { a: tile(20, 100, 120, 80, '软件本身', 'dim', BIG), at: label(80, 208, '不靠它赚钱', 'dim', BIG), l: line(162, 56, 162, 228, 'dim'), ...each('k', seq(3), i => tile(184, 62 + i * 48, 160, 38, ['帮你装', '坏了帮你修', '教你怎么用'][i], 'ok', { ...W, wait: i * 200 })), bt: label(264, 228, '收这些的钱', 'ok', BIG) } },
    { say: '他们相信，有[l:社区]参与，会更便宜、更快，还带来用户。', en: '[l:community]: **cheaper**, **quicker**, **users**', draw: { c: disc(66, 142, 42, '社区', 'l'), ...each('g', seq(3), i => arrow(112, [126, 142, 158][i], 172, [86, 142, 198][i], 'l')), ...each('k', seq(3), i => tile(180, 64 + i * 56, 160, 44, ['开发更便宜', '开发更快', '多一批用户'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '问靠什么赚钱：选[ok:支持服务]，不选卖许可证。', en: '[ok:selling support], not selling licences', draw: { a: tile(24, 78, 236, 52, 'selling support', 'ok', BIG), b: tile(24, 154, 236, 52, 'selling licences', 'dim', BIG), v: label(300, 109, '✓', 'ok', BIG), x: label(300, 185, '✕', 'bad', BIG) } },
  ],
  after: 4, at: { 'q25.0': 2 },
};

// ---- 开源不等于随便用 ----
export const n20 = {
  cover: [2, '10 44 340 196'],
  frames: [
    { say: '代码[ok:拿得到]，不等于[bad:想怎么用就怎么用]。', en: '**freely available** is not **no rules**', draw: { a: tile(20, 90, 146, 66, '免费拿到代码', 'ok', W), at: label(93, 188, '可以 ✓', 'ok', BIG), m: label(180, 128, '≠', '', BIG), b: tile(194, 90, 146, 66, '随便用', 'bad', W), bt: label(267, 188, '不一定 ✕', 'bad', BIG) } },
    { say: '法律上，代码还是[a:开发者]的。', en: 'legally, the [a:developer still owns the code]', draw: { w: disc(52, 134, 36, 'Wei', 'a'), wt: label(52, 192, '开发者', 'a', BIG), l: line(92, 134, 124, 134, 'a'), c: tile(128, 104, 100, 60, '日历部件', 'a', W), ct: label(178, 192, '是 Wei 的', 'a', BIG), g: arrow(234, 134, 262, 134, 'dim'), r: disc(302, 134, 34, 'Raj', ''), rt: label(302, 192, '只是拿来用', 'dim', BIG) } },
    { say: '他可以写[b:许可证]，定下[b:有法律效力]的条件。', en: 'a licence with [b:legally binding conditions]', draw: { w: disc(46, 142, 32, 'Wei', 'a'), g: arrow(84, 142, 112, 142, 'b'), p: box(120, 50, 224, 184, '许可证', 'b'), ...each('k', seq(3), i => tile(134, 80 + i * 48, 196, 38, ['要写上我的名字', '改了要告诉别人', '不能说是你写的'][i], 'b', { ...W, wait: i * 250 })) } },
    { say: '有的人主张：用了它，新系统[b:也要开源]。', en: 'it should **also be open source**', draw: soft('你写的：也要公开', 'b') },
    { say: '有的人不限制：新系统可以[ok:闭源]，拿去卖。', en: '[ok:proprietary, closed source] systems are allowed', draw: soft('你写的：可以不公开', 'ok') },
    { say: '拿得到、归谁、什么条件，是三件事。', en: 'match the **words**', draw: cue([['freely available', '拿得到，不是随便用', 'you can get the code', 'ok'], ['owns the code', '还是开发者的', 'the developer', 'a'], ['legally binding\nconditions', '写在许可证里', 'in the licence', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q26.0': 2 },
};
