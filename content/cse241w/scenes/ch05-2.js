// 第 5 章 ②：用例图、时序图、行为模型、状态图、模型驱动
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, item, vote, man, oval, solid, dashed, uml, act, acts } from './parts.js';
const DASH = { cls: 'word dash' };
const round = fs => fs.map(f => ({ ...f, draw: acts(f.draw) })); // act() 写的框换成圆角
const list = (rows, h = 42, top = 28, gap = 50) => each('k', seq(rows.length), i => tile(30, top + i * gap, 300, h, rows[i][0], rows[i][1], { ...W, wait: i * 150 }));

// ---- 时序图是什么 ----
const life = (names, h = 200, tone = [], w = 88) => ({ ...each('lt', seq(names.length), i => tile(360 / names.length * (i + 0.5) - w / 2, 24, w, 32, names[i], tone[i], W)), ...each('ll', seq(names.length), i => line(360 / names.length * (i + 0.5), 56, 360 / names.length * (i + 0.5), 56 + h, 'dim', { cls: 'dash' })) });
export const n05 = {
  cover: [2, '6 14 348 252'],
  frames: [
    { say: '[a:参与者和对象]，排在最[a:上面]。', en: 'listed along the [a:top] of the diagram', draw: life(['Aina', '点餐画面', '厨房屏幕'], 60, ['a', 'a', 'a']) },
    { say: '每个下面，拉一条[b:竖的虚线]。', en: 'a [b:dotted line] drawn **vertically**', draw: { ...life(['Aina', '点餐画面', '厨房屏幕'], 200), ...each('ll', seq(3), i => line(60 + i * 120, 56, 60 + i * 120, 256, 'b', { cls: 'dash' })) } },
    { say: '来往画成[l:箭头]，上面写字。', en: '[l:annotated arrows]: the interactions', draw: { ...life(['Aina', '点餐画面', '厨房屏幕'], 200), g0: arrow(64, 100, 176, 100, 'l'), t0: label(120, 88, '1 要一碗面', 'l'), g1: arrow(184, 150, 296, 150, 'l'), t1: label(240, 138, '2 新的一单', 'l'), g2: arrow(176, 210, 64, 210, 'l'), t2: label(120, 198, '3 号码是 27', 'l') } },
    { say: '[ok:从上到下]，就是先后。', en: 'top to bottom = [ok:order in time]', draw: { ...life(['Aina', '点餐画面', '厨房屏幕'], 200), g0: arrow(64, 100, 176, 100, 'dim'), g1: arrow(184, 150, 296, 150, 'dim'), g2: arrow(176, 210, 64, 210, 'dim'), t: arrow(340, 80, 340, 250, 'ok'), n0: label(120, 88, '先', 'ok', BIG), n1: label(240, 138, '再', 'ok', BIG), n2: label(120, 198, '最后', 'ok', BIG) } },
    { say: '和别的图分清楚。', en: 'match the **words**', draw: cue([['sequence of\ninteractions', '时序图', 'sequence diagram', 'l'], ['transition', '状态图', 'state diagram', 'bad'], ['other systems', '上下文模型', 'context model', 'a'], ['attributes', '类图', 'class diagram', 'ok']], { w: 116 }) },
  ],
  after: 2, at: { 'q05.0': 4, 'q05.1': 0, 'q05.2': 3, q06: 4 },
};

// ---- 时序图怎么画 ----
const LN = ['Aina', 'S: Screen', 'C: Card'];
export const n06 = {
  cover: [4, '2 14 356 280'],
  frames: [
    { say: '对象写成“[a:名字: 类名]”。人画成小人也行。', en: '[a:S: Screen] = object S of the class Screen', draw: { ...life(LN, 60, ['', 'a', 'a']), t: label(180, 160, 'S  :  Screen', 'a', BIG), t1: label(130, 196, '名字', 'a'), t2: label(226, 196, '类', 'a') } },
    { say: '[b:实线箭头]：叫别人做事。', en: '[b:solid arrow]: a message', draw: { ...life(LN, 200), g0: arrow(64, 100, 172, 100, 'b'), t0: label(118, 88, 'pay (6)', 'b'), g1: arrow(188, 146, 292, 146, 'b'), t1: label(240, 134, 'check (6)', 'b') } },
    { say: '[l:虚线箭头]：回答。', en: '[l:dashed arrow]: a **return**', draw: { ...life(LN, 200), g0: arrow(64, 100, 172, 100, 'dim'), g1: arrow(188, 136, 292, 136, 'dim'), t1: label(240, 124, 'check (6)', 'dim'), ...dashed('r', 292, 190, 188, 190, 'l'), t2: label(240, 178, 'balance: 10', 'l') } },
    { say: '线上的[ok:长条]：正在做事。', en: 'a [ok:thin box]: the object is active', draw: { ...life(LN, 200), b0: tile(174, 92, 12, 130, '', 'ok'), b1: tile(294, 130, 12, 66, '', 'ok'), g0: arrow(64, 100, 172, 100, 'dim'), g1: arrow(188, 138, 292, 138, 'dim'), ...dashed('r', 292, 188, 188, 188, 'dim') } },
    { say: '[bad:alt 框]：二选一，每段写 [bad:（条件）]。', en: '[bad:alt]: one case or the other', draw: { ...life(LN, 220), g1: arrow(188, 84, 292, 84, 'dim'), t1: label(240, 72, 'check (6)', 'dim'), ...dashed('r', 292, 112, 188, 112, 'dim'), p: box(14, 134, 332, 134, 'alt', 'bad'), l: line(14, 204, 346, 204, 'bad', { cls: 'dash' }), c0: text(196, 164, '[enough]', 'bad'), c1: text(196, 226, '[not enough]', 'bad'), ...dashed('s', 172, 188, 64, 188, 'ok'), t3: label(126, 176, 'OK', 'ok'), ...dashed('q', 172, 252, 64, 252, 'bad'), t4: label(130, 240, 'Error', 'bad') } },
    { say: '记号放一起。', en: 'the **symbols**', draw: cue([['S: Screen', '名字: 类名', 'object', 'a'], ['───▶', '叫别人做', 'message', 'b'], ['- - -▶', '回答', 'return', 'l'], ['alt', '二选一', 'alternative', 'bad']], { w: 96 }) },
  ],
  after: 4, at: { 'q07.0': 4, 'q07.1': 2, 'q07.2': 0 },
};

// ---- 行为模型：数据和事件 ----
export const n08 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '[a:行为模型]：系统[a:跑起来]，会发生什么。', en: '[a:dynamic behavior] while **executing**', draw: { q: tile(14, 112, 110, 72, '来了一个刺激', 'bad', W), g: arrow(130, 148, 156, 148, 'dim'), s: tile(162, 104, 84, 88, '系统\n在跑', 'a', BIG), ga: arrow(250, 148, 270, 148, 'dim'), r: tile(276, 112, 76, 72, '反应', 'ok', BIG) } },
    { say: '刺激一：[b:数据]。资料来了，要处理。', en: '[b:data] arrives and has to be **processed**', draw: { ...each('k', seq(4), i => tile(10, 46 + i * 54, 130, 44, ['周一  312 份', '周二  298 份', '周三  305 份', '周四  341 份'][i], 'b', { ...W, wait: i * 150 })), g: arrow(146, 148, 186, 148, 'dim'), s: tile(192, 112, 70, 72, '算', '', BIG), ga: arrow(266, 148, 284, 148, 'dim'), r: tile(290, 112, 62, 72, '平均\n314', 'ok', W) } },
    { say: '刺激二：[l:事件]。发生了一件事，触发处理。', en: '[l:event]: **triggers** processing', draw: { q: tile(14, 104, 130, 88, '冰箱门\n开太久', 'l', BIG), g: arrow(150, 148, 206, 148, 'l'), t: label(178, 130, '触发', 'l'), r: tile(214, 104, 132, 88, '哔哔哔！', 'ok', BIG) } },
    { say: '两种放一起。', en: 'two types of **stimuli**', draw: { ...pair('数据 data', '事件 events', 'b', 'l', { y: 40, h: 212 }), a: tile(24, 80, 134, 60, '来了一堆数字', 'b', W), a1: tile(24, 160, 134, 60, '要处理\nprocessed', '', W), b: tile(202, 80, 134, 60, '门开了', 'l', W), b1: tile(202, 160, 134, 60, '马上反应\ntriggers', '', W) } },
    { say: '事件[bad:不一定]带数据。', en: 'events **may** have associated data', draw: vote([['门开了：没有数据', true], ['刷卡：带着卡号', true], ['事件一定带数据', false]]) },
  ],
  after: 3, at: { 'q08.0': 0, 'q08.1': 3, 'q08.2': 4 },
};

// ---- 状态机模型 ----
export const n12 = {
  cover: [2, '4 50 352 180'],
  frames: round([
    { say: '一台售水机，会有几种[a:样子]：这些是[a:状态]。', en: '[a:states]', draw: { ...each('k', seq(3), i => act(14 + i * 118, 112, 96, 66, ['Idle\n没人用', 'Filling\n在装水', 'Empty\n没水了'][i], 'a', { wait: i * 250 })) } },
    { say: '状态画成[a:节点]：一个个圆角框。', en: 'states = [a:nodes]', draw: { ...each('k', seq(3), i => act(14 + i * 118, 112, 96, 66, ['Idle', 'Filling', 'Empty'][i], 'a')), t: label(180, 222, 'node = 点', 'a', BIG) } },
    { say: '发生的[b:事件]，画成[b:弧]：节点之间的箭头。', en: 'events = [b:arcs]', draw: { ...each('k', seq(3), i => act(8 + i * 132, 112, 80, 66, ['Idle', 'Filling', 'Empty'][i], '')), g0: arrow(90, 132, 138, 132, 'b'), t0: label(114, 96, 'press', 'b'), g1: arrow(138, 160, 90, 160, 'b'), t1: label(114, 196, 'full', 'b'), g2: arrow(222, 145, 270, 145, 'b'), t2: label(246, 96, 'no water', 'b'), l0: line(312, 180, 312, 230, 'b'), l1: line(312, 230, 48, 230, 'b'), l2: arrow(48, 230, 48, 182, 'b'), t3: label(180, 248, 'refill', 'b') } },
    { say: '事件一来，就[ok:走到]另一个状态。', en: 'the system [ok:moves] to another state', draw: { a: act(20, 112, 110, 70, 'Idle', ''), g: arrow(134, 147, 224, 147, 'b'), t: label(179, 131, 'press', 'b', BIG), b: act(230, 112, 110, 70, 'Filling', 'ok'), d: disc(285, 88, 11, '现', 'ok', { from: { x: 75, y: 88 } }) } },
    { say: '框里写[a:状态]，箭头上写[b:事件]，别反。', en: '[a:node]: a state; [b:arc]: an event', draw: vote([['框里：Empty', true], ['框里：Press the button', false], ['箭头上：Press the button', true]]) },
    { say: '[a:nodes] 和 [b:arcs] 是一对。', en: '[a:nodes] + [b:arcs]', draw: cue([['system states', '节点', 'nodes', 'a'], ['events', '弧', 'arcs', 'b']], { w: 110 }) },
  ]),
  after: 2, at: { 'q12.0': 1, 'q12.1': 3, 'q12.2': 4, q13: 5 },
};

// ---- 模型驱动工程 ----
export const n16 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '平常：主要做出来的是[bad:程序]，图只是帮忙。', en: 'normally the main output is the [bad:program]', draw: { a: tile(14, 112, 90, 66, '几张图', 'dim', BIG), u: disc(152, 146, 30, 'Raj', ''), g: arrow(108, 146, 120, 146, 'dim'), ga: arrow(186, 146, 214, 146, 'dim'), t: label(152, 200, '手写代码', '', BIG), b: tile(220, 92, 128, 108, '程序', 'bad', BIG) } },
    { say: '模型驱动：主要做出来的是[a:模型]。', en: '[a:models] are the **principal outputs**', draw: { a: tile(14, 86, 140, 120, '模型\n\n又对又全', 'a', BIG), g: arrow(160, 146, 226, 146, 'ok'), t: label(193, 128, '自动', 'ok', BIG), b: tile(234, 112, 112, 68, '程序', '', { ...BIG, wait: 500 }) } },
    { say: '程序，从模型[ok:自动生成]。', en: 'programs are [ok:generated automatically]', draw: { ...uml('m', 14, 90, 130, 'Order', ['price'], ['cancel ( )'], 'a'), g: arrow(150, 134, 196, 134, 'ok'), c: tile(202, 78, 150, 116, 'class Order {\n  int price;\n  void cancel()…\n}', 'ok', { ...W, wait: 500 }) } },
    { say: '支持的人说：[l:抽象层次更高]，不用管细节。', en: '[l:raises the level of abstraction]', draw: { a: tile(60, 40, 240, 60, '想：要点餐、要付款', 'l', BIG), g: arrow(180, 104, 180, 130, 'dim'), b: tile(60, 136, 240, 46, '编程语言的细节', 'dim', DASH), c: tile(60, 192, 240, 46, '平台的细节', 'dim', DASH), t: label(180, 264, '下面两层，交给工具', 'l', BIG) } },
    { say: '题目换掉前后，意思就反了。', en: 'models **rather than** programs', draw: vote([['主要成果是模型，不是程序', true], ['主要成果是程序，不是模型', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { 'q17.0': 1, 'q17.1': 2, 'q17.2': 3, q18: 2 },
};

// ---- CIM PIM PSM ----
export const n19 = {
  cover: [3, '6 24 348 248'],
  frames: [
    { say: '[a:CIM]：只讲这一行的[a:概念]，也叫领域模型。', en: '[a:computation independent] = **domain model**', draw: { p: box(14, 40, 332, 212, 'CIM', 'a'), ...each('k', seq(4), i => tile([34, 200, 34, 200][i], [80, 80, 170, 170][i], 126, 56, ['学生', '套餐', '过敏', '厨师'][i], 'a', { ...BIG, wait: i * 150 })), g: line(162, 108, 198, 108, 'dim'), ga: line(97, 138, 97, 168, 'dim'), gb: line(263, 138, 263, 168, 'dim') } },
    { say: '[b:PIM]：系统[b:怎么运作]，不提平台。', en: '[b:platform independent]: structure, reactions', draw: { p: box(14, 40, 332, 212, 'PIM（用 UML 画）', 'b'), ...uml('m', 30, 84, 120, 'Order', ['price', 'dishes'], ['cancel ( )'], 'b'), a: tile(190, 84, 60, 50, 'New', 'b', W), b: tile(276, 84, 60, 50, 'Paid', 'b', W), g: arrow(252, 109, 274, 109, 'dim'), t: label(180, 222, '用什么来做？没说', 'b', BIG) } },
    { say: '[ok:PSM]：由 PIM 变来，[ok:一个平台一份]。', en: '[ok:platform specific]: one for **each platform**', draw: { a: tile(110, 34, 140, 56, 'PIM', 'b', BIG), ...each('g', seq(3), i => arrow(180, 94, 66 + i * 114, 140, 'dim')), ...each('k', seq(3), i => tile(14 + i * 114, 146, 104, 90, ['PSM\n\nAndroid', 'PSM\n\niPhone', 'PSM\n\n网页'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '3 种放一起：越往下，越[l:具体]。', en: 'CIM → PIM → PSM', draw: { ...each('k', seq(3), i => tile(14, 40 + i * 78, 90, 62, ['CIM', 'PIM', 'PSM'][i], ['a', 'b', 'ok'][i], BIG)), ...each('v', seq(3), i => tile(114, 40 + i * 78, 232, 62, ['这一行的概念\ndomain model', '系统怎么运作，不提平台\nUML models', '某个平台的，一个平台一份\neach application platform'][i], ['a', 'b', 'ok'][i], { ...W, wait: i * 200 })), ...each('g', seq(2), i => arrow(59, 104 + i * 78, 59, 116 + i * 78, 'dim')) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['domain concepts', 'CIM', 'computation independent', 'a'], ['no platform', 'PIM', 'platform independent', 'b'], ['Java, .NET', 'PSM', 'platform specific', 'ok']], { w: 116 }) },
  ],
  after: 3, at: { 'q21.0': 1, 'q21.1': 0, 'q21.2': 2, q22: 4 },
};

// ===== 下面是应会的图 =====

export const n01 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '[a:用户和系统]：找得出[a:用户需求]。', en: '[a:user interaction] → user requirements', draw: { u: disc(60, 130, 38, 'Aina', 'a'), g: arrow(102, 120, 210, 120, 'a'), ga: arrow(210, 146, 102, 146, 'dim'), s: tile(218, 94, 128, 76, '系统', '', BIG), t: label(156, 106, '点了三次才找到', 'a'), t2: label(180, 214, '所以要加：常点的放上面', 'ok', BIG) } },
    { say: '[b:系统和系统]：看得出[b:沟通的问题]。', en: '[b:system-to-system] → communication problems', draw: { a: tile(14, 100, 120, 80, '点餐系统', '', BIG), b: tile(226, 100, 120, 80, '银行系统', '', BIG), g: arrow(138, 128, 222, 128, 'b'), t: label(180, 114, '6.50', 'b', BIG), t1: label(180, 166, '要写成 650', 'bad'), t2: label(180, 222, '两边的写法不一样', 'bad', BIG) } },
    { say: '[ok:部件和部件]：看[ok:够不够快、够不够可靠]。', en: '[ok:component] → performance, dependability', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 100, 96, 70, ['菜单', '订单', '付款'][i], 'ok', BIG)), ...each('g', seq(2), i => arrow(112 + i * 118, 124, 130 + i * 118, 124, 'ok')), ...each('h', seq(2), i => arrow(130 + i * 118, 148, 112 + i * 118, 148, 'ok')), t: label(180, 212, '一单要来回 4 次，太慢？', 'ok', BIG) } },
    { say: '3 种放一起。', en: 'three kinds of **interaction**', draw: { ...item(0, '用户和系统 → 需求', 'user interaction', 'a', { y: 70 }), ...item(1, '系统和系统 → 沟通问题', 'system-to-system interaction', 'b', { y: 146 }), ...item(2, '部件和部件 → 性能、可信赖', 'component interaction', 'ok', { y: 222 }) } },
    { say: '用两种图来画。', en: '**use case** diagrams, **sequence** diagrams', draw: cue([['who does what', '用例图', 'use case diagram', 'a'], ['in what order', '时序图', 'sequence diagram', 'l']], { w: 114 }) },
  ],
  after: 3, at: { 'q01.0': 2, 'q01.1': 0 },
};

export const n02 = {
  cover: [1, '4 14 352 276'],
  frames: [
    { say: '一个用例 = [a:一件单独的事]。', en: 'a [a:discrete task]', draw: vote([['View soup of the day', true], ['The canteen system', false], ['Soup', false]]) },
    { say: '前台有 5 件事，就画 [b:5 个椭圆]。', en: 'the **receptionist**: [b:five use cases]', draw: { p: box(150, 14, 196, 276, 'Mentcare', ''), ...man('m', 60, 110, 'Receptionist', 'a'), ...Object.assign({}, ...['Register patient', 'Unregister patient', 'View patient info.', 'Transfer data', 'Contact patient'].map((t, i) => oval(`c${i}`, 250, 56 + i * 50, t, 'b', 72, 19, { wait: i * 150 }))), ...each('g', seq(5), i => line(84, 132, 180, 60 + i * 48, 'dim')) } },
    { say: '参与者可以是[a:人]，也可以是[ok:别的系统]。', en: 'actors: [a:people] or [ok:other systems]', draw: { ...man('m', 56, 110, 'Receptionist', 'a'), ...oval('c', 180, 134, 'Transfer data', 'b', 62, 24), ...man('n', 304, 110, 'Patient record\nsystem', 'ok'), g: arrow(82, 134, 116, 134, 'dim'), ga: arrow(244, 134, 280, 134, 'dim') } },
    { say: '图给[a:大概]，文字写[l:细节]。', en: '[a:overview] + [l:textual form]', draw: { ...oval('c', 90, 146, 'Transfer data', 'a', 74, 30), g: arrow(168, 146, 194, 146, 'dim'), p: box(200, 50, 148, 200, '文字', 'l'), ...each('k', seq(4), i => tile(210, 80 + i * 40, 128, 32, ['谁做', '怎么做', '用什么资料', '什么反应'][i], 'l', { ...W, wait: i * 150 })) } },
  ],
  after: 1, at: { 'q02.0': 0, 'q02.1': 2 },
};

const uc = (p, x, y, t, tone) => oval(p, x, y, t, tone, 74, 28);
export const n03 = {
  cover: [0, '6 60 348 150'],
  frames: [
    { say: '[a:include]：[a:每次都做]。箭头从主用例出去。', en: '[a:«include»]: **always**', draw: { ...uc('a', 84, 130, 'Order food', ''), ...uc('b', 276, 130, 'Check stock', 'a'), ...dashed('d', 160, 130, 200, 130, 'a'), t: label(180, 88, '«include»', 'a'), t2: label(180, 206, '点餐，一定会查还有没有', 'a', BIG) } },
    { say: '[b:extend]：[b:有时候]才做。箭头指回主用例。', en: '[b:«extend»]: **optional**', draw: { ...uc('a', 84, 130, 'Order food', ''), ...uc('b', 276, 130, 'Add a note', 'b'), ...dashed('d', 200, 130, 160, 130, 'b'), t: label(180, 88, '«extend»', 'b'), t2: label(180, 206, '有的人才写“不要辣”', 'b', BIG) } },
    { say: '[l:precedes]：这件[l:先做完]，才能做那件。', en: '[l:«precedes»]: happens **before**', draw: { ...uc('a', 84, 130, 'Log in', 'l'), ...uc('b', 276, 130, 'View history', ''), ...dashed('d', 160, 130, 200, 130, 'l'), t: label(180, 88, '«precedes»', 'l'), t2: label(180, 206, '先登录，才看得到记录', 'l', BIG) } },
    { say: '把箭头[ok:读成一句话]，读得通就对。', en: 'read the arrow as a **sentence**', draw: vote([['Order food includes\nCheck stock', true], ['Check stock includes\nOrder food', false], ['Add a note extends\nOrder food', true]]) },
    { say: '看词认。', en: 'match the **words**', draw: cue([['every time', '包含，每次', '«include»', 'a'], ['sometimes,\noptional', '扩展，有时候', '«extend»', 'b'], ['first … then', '在前', '«precedes»', 'l']], { w: 112 }) },
  ],
  after: 4, at: { 'q03.0': 0, 'q03.1': 1 },
};

const UT = [['Actors', '前台、病历系统'], ['Description', '把资料传过去'], ['Data', '个人资料、治疗摘要'], ['Stimulus', '前台按下“传送”'], ['Response', '确认：对方更新好了'], ['Comments', '前台要有权限']];
const ut = on => ({ ...each('q', seq(6), i => tile(14, 24 + i * 43, 110, 37, UT[i][0], on.includes(i) ? 'b' : 'dim', W)), ...each('v', seq(6), i => tile(130, 24 + i * 43, 216, 37, UT[i][1], on.includes(i) ? 'b' : 'dim', W)) });
export const n04 = {
  cover: [2, '6 16 348 266'],
  frames: [
    { say: '[b:谁]、[b:做什么]、用什么[b:资料]。', en: '[b:Actors], [b:Description], [b:Data]', draw: ut([0, 1, 2]) },
    { say: '什么让它[b:开始]，最后有什么[b:反应]。', en: '[b:Stimulus], [b:Response]', draw: ut([3, 4]) },
    { say: '再加[b:备注]：要有什么权限。6 格齐了。', en: '[b:Comments]: security permissions', draw: ut([0, 1, 2, 3, 4, 5]) },
    { say: '[a:stimulus] 在开头，[ok:response] 在最后。', en: '[a:stimulus] → … → [ok:response]', draw: { a: tile(14, 104, 110, 84, 'Stimulus\n\n按下按钮', 'a', W), g: arrow(128, 146, 146, 146, 'dim'), m: tile(150, 116, 76, 60, '系统做事', '', W), ga: arrow(230, 146, 244, 146, 'dim'), b: tile(248, 104, 106, 84, 'Response\n\n“传好了”', 'ok', W) } },
  ],
  after: 2, at: { q04: 3 },
};

export const n09 = {
  cover: [0, '6 80 348 136'],
  frames: [
    { say: '[a:数据进来]，一步步处理，[ok:结果出去]。', en: '[a:input data] → actions → [ok:output]', draw: { a: tile(8, 110, 82, 76, '每餐的\n账单', 'a', W), ...each('k', seq(2), i => tile(110 + i * 78, 118, 66, 60, ['加起来', '扣掉成本'][i], '', { ...W, wait: 200 + i * 200 })), b: tile(270, 110, 82, 76, '这个月\n赚多少', 'ok', { ...W, wait: 600 }), g0: arrow(92, 148, 108, 148, 'dim'), g1: arrow(177, 148, 187, 148, 'dim'), g2: arrow(255, 148, 268, 148, 'dim') } },
    { say: '很多[b:业务系统]都这样，外面的事件很少。', en: 'many [b:business systems]', draw: vote([['算账、报表、发工资', true], ['防火警报', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '分析需求时好用：[l:从头看到尾]。', en: '[l:end-to-end processing]', draw: { l: arrow(20, 200, 340, 200, 'l'), ...each('k', seq(4), i => tile(12 + i * 86, 110, 78, 60, ['收资料', '检查', '计算', '印出来'][i], 'l', { ...BIG, wait: i * 200 })), t: label(40, 224, '头', 'l', BIG), t1: label(320, 224, '尾', 'l', BIG) } },
    { say: '两种“驱动”，对着看。', en: '[a:data-driven] vs [b:event-driven]', draw: { ...pair('data-driven', 'event-driven', 'a', 'b', { y: 40, h: 212 }), a: tile(24, 78, 134, 64, '被资料带着走', 'a', W), a1: tile(24, 160, 134, 64, '活动图、时序图', '', W), b: tile(202, 78, 134, 64, '被事件带着走', 'b', W), b1: tile(202, 160, 134, 64, '状态图', '', W) } },
  ],
  after: 0, at: { 'q09.0': 0, 'q09.1': 2 },
};

const IP = [['Blood sugar\nsensor', 0], ['Get sensor\nvalue', 1], ['Sensor\ndata', 0], ['Compute\nsugar level', 1], ['Blood sugar\nlevel', 0], ['Calculate insulin\ndelivery', 1], ['Insulin\nrequirement', 0], ['Calculate pump\ncommands', 1], ['Pump control\ncommands', 0], ['Control\npump', 1]];
const ipXY = i => (i < 3 ? [4 + i * 122, 24] : i === 3 ? [248, 92] : i < 7 ? [248 - (i - 4) * 122, 160] : i === 7 ? [4, 228] : [4 + (i - 7) * 122, 228]);
const ip = (d, a) => ({ ...each('k', seq(10), i => { const [x, y] = ipXY(i), f = IP[i][1] ? act : tile; return f(x, y, 108, 46, IP[i][0], IP[i][1] ? a : d, W); }), g0: arrow(114, 47, 124, 47, 'dim'), g1: arrow(236, 47, 246, 47, 'dim'), g2: arrow(302, 71, 302, 90, 'dim'), g3: arrow(302, 139, 302, 158, 'dim'), g4: arrow(246, 183, 236, 183, 'dim'), g5: arrow(124, 183, 114, 183, 'dim'), g6: arrow(58, 207, 58, 226, 'dim'), g7: arrow(114, 251, 124, 251, 'dim'), g8: arrow(236, 251, 246, 251, 'dim') });
export const n10 = {
  cover: [2, '0 14 360 270'],
  frames: round([
    { say: '胰岛素泵：[a:圆角框]是动作。', en: '[a:activities]', draw: ip('dim', 'a') },
    { say: '[b:方框]是数据。', en: '[b:data]', draw: ip('b', 'dim') },
    { say: '数据、动作，[l:一个隔一个]，一直走到泵。', en: 'data → activity → data → …', draw: ip('b', 'a') },
    { say: '处理订单：用[l:时序图]，看[l:谁和谁]。', en: '**order processing** as a [l:sequence diagram]', draw: { ...life([':Order', 'Budget', 'Orders', 'Supplier'], 210, ['l', 'l', 'l', 'l'], 78), g0: line(47, 84, 74, 84, 'l'), g1: line(74, 84, 74, 104, 'l'), g2: arrow(74, 104, 49, 104, 'l'), t0: text(80, 98, 'Validate ( )', 'l'), a: arrow(49, 144, 131, 144, 'l'), t1: label(90, 132, 'Update', 'l'), b: arrow(49, 190, 221, 190, 'l'), t2: label(180, 178, 'Save ( )', 'l'), c: arrow(229, 236, 311, 236, 'l'), t3: label(270, 224, 'Send ( )', 'l') } },
  ]),
  after: 2, at: { q10: 2 },
};

export const n11 = {
  cover: [1, '6 60 348 170'],
  frames: [
    { say: '系统在等。[b:事件]来了，就马上反应。', en: 'responds to **external and internal** [b:events]', draw: { u: disc(58, 140, 36, 'Siti', ''), g: arrow(98, 140, 150, 140, 'b'), t: label(124, 122, '拿起电话', 'b'), s: tile(156, 104, 90, 72, '电话\n系统', '', W), ga: arrow(250, 140, 268, 140, 'ok'), r: tile(274, 104, 78, 72, '嘟——', 'ok', BIG), t1: label(313, 206, 'dial tone', 'ok') } },
    { say: '两个假设：[a:状态数得完]，[b:事件]让它转换。', en: 'a [a:finite number of states], [b:transitions]', draw: { ...each('k', seq(3), i => disc(62 + i * 118, 146, 38, ['挂着', '拨号', '通话'][i], 'a')), ...each('g', seq(2), i => arrow(103 + i * 118, 146, 138 + i * 118, 146, 'b')), t0: label(120, 96, '拿起', 'b', BIG), t1: label(239, 96, '对方接了', 'b', BIG) } },
    { say: '[l:实时系统]多半是这样，数据处理很少。', en: '[l:real-time systems]', draw: vote([['防火警报、自动门', true], ['电话交换机', true], ['每月的工资单', false]]) },
    { say: '[ok:finite] 是数得完，[bad:infinite] 是无限。', en: '[ok:finite] vs [bad:infinite]', draw: { ...pair('finite', 'infinite', 'ok', 'bad', { y: 50, h: 190 }), ...each('a', seq(3), i => disc(50 + i * 42, 140, 17, `${i + 1}`, 'ok')), t: label(91, 206, '3 个，没了', 'ok', BIG), ...each('b', seq(3), i => disc(218 + i * 34, 140, 14, `${i + 1}`, 'bad')), t1: text(306, 145, '……', 'bad', BIG), t2: label(269, 206, '一直有', 'bad', BIG) } },
  ],
  after: 1, at: { 'q11.0': 0, 'q11.1': 3 },
};

export const n13 = {
  cover: [4, '0 10 360 280'],
  frames: round([
    { say: '从 [a:Waiting] 开始，选[b:全火]或[b:半火]。', en: '[a:Waiting] → [b:Full power] / [b:Half power]', draw: { s: solid(16, 148, 'a', 7, 7, true), g: arrow(25, 148, 38, 148, 'dim'), w: act(40, 124, 90, 48, 'Waiting', 'a'), f: act(232, 40, 110, 48, 'Full power\n600', 'b'), h: act(232, 208, 110, 48, 'Half power\n300', 'b'), g0: arrow(132, 134, 230, 72, 'dim'), t0: label(158, 90, 'Full power', 'b'), g1: arrow(132, 162, 230, 224, 'dim'), t1: label(158, 212, 'Half power', 'b'), g2: arrow(276, 90, 276, 205, 'dim'), g3: arrow(300, 205, 300, 90, 'dim') } },
    { say: '按 [l:Timer]，去设[l:时间]。', en: '[l:Timer] → [l:Set time]', draw: { f: act(14, 50, 110, 48, 'Full power', ''), h: act(14, 198, 110, 48, 'Half power', ''), s: act(220, 122, 120, 52, 'Set time', 'l'), g0: arrow(126, 78, 218, 134, 'l'), t0: label(184, 90, 'Timer', 'l'), g1: arrow(126, 220, 218, 164, 'l'), t1: label(184, 214, 'Timer', 'l'), l0: line(300, 120, 300, 86, 'dim'), l1: line(300, 86, 256, 86, 'dim'), l2: arrow(256, 86, 256, 119, 'dim'), t2: label(278, 72, 'Number', 'l') } },
    { say: '看[bad:门]：开着就 [bad:Disabled]，关了就 [ok:Enabled]。', en: '[bad:Door open] / [ok:Door closed]', draw: { s: act(14, 122, 104, 52, 'Set time', ''), d: act(230, 208, 114, 48, 'Disabled', 'bad'), e: act(230, 40, 114, 48, 'Enabled', 'ok'), g0: arrow(120, 160, 228, 224, 'bad'), t0: label(150, 212, 'Door open', 'bad'), g1: arrow(120, 134, 228, 74, 'ok'), t1: label(150, 84, 'Door closed', 'ok'), g2: arrow(288, 205, 288, 91, 'ok'), t2: label(242, 152, 'Door closed', 'ok') } },
    { say: '[ok:Enabled] 按 [a:Start]，就[a:开始煮]。', en: '[ok:Enabled] —[a:Start]→ [a:Operation]', draw: { e: act(10, 122, 90, 52, 'Enabled', 'ok'), o: act(152, 122, 96, 52, 'Operation', 'a'), g: arrow(102, 148, 150, 148, 'a'), t: label(126, 134, 'Start', 'a'), w: act(262, 40, 90, 48, 'Waiting', ''), g1: arrow(226, 120, 268, 90, 'dim'), t1: label(216, 92, 'Cancel', ''), d: act(262, 208, 90, 48, 'Disabled', 'bad'), g2: arrow(226, 176, 268, 206, 'bad'), t2: label(206, 206, 'Door open', 'bad') } },
    { say: '整张图：7 种状态。', en: 'the **state diagram** of a microwave oven', draw: { s0: solid(8, 140, 'a', 5, 5, true), w: act(18, 122, 62, 36, 'Waiting', 'a'), f: act(92, 30, 76, 36, 'Full power', 'b'), h: act(92, 214, 78, 36, 'Half power', 'b'), s: act(136, 122, 66, 36, 'Set time', 'l'), d: act(206, 214, 68, 36, 'Disabled', 'bad'), e: act(222, 122, 62, 36, 'Enabled', 'ok'), o: act(274, 40, 72, 36, 'Operation', 'a'), w2: act(294, 172, 62, 36, 'Waiting', 'a'), g0: arrow(60, 120, 96, 68, 'dim'), g1: arrow(60, 160, 98, 212, 'dim'), g2: arrow(112, 68, 112, 212, 'dim'), g3: arrow(122, 212, 122, 68, 'dim'), g4: arrow(148, 68, 162, 120, 'dim'), g5: arrow(150, 212, 162, 160, 'dim'), g6: arrow(190, 160, 220, 212, 'bad'), g7: arrow(204, 140, 220, 140, 'ok'), g8: arrow(244, 212, 250, 160, 'ok'), g9: arrow(266, 120, 292, 78, 'a'), ga: arrow(328, 78, 328, 170, 'dim'), gb: arrow(306, 78, 268, 212, 'bad') } },
    { say: '记住门：[bad:开] → Disabled，[ok:关] → Enabled。', en: 'the **door** decides', draw: cue([['Door open', '不能煮，为了安全', 'Disabled', 'bad'], ['Door closed', '能煮了', 'Enabled', 'ok'], ['Start', '在煮', 'Operation', 'a'], ['Cancel', '回到等着', 'Waiting', 'l']], { w: 100 }) },
  ]),
  after: 4, at: { 'q14.0': 2, 'q14.1': 3 },
};

export const n14 = {
  cover: [2, '4 10 352 280'],
  frames: round([
    { say: '[a:Operation] 一个框，里面其实很忙。', en: 'the state [a:Operation]', draw: { o: act(110, 60, 140, 70, 'Operation', 'a'), g: arrow(180, 134, 180, 170, 'dim'), t: label(180, 196, '检查、加热、计时、响铃……', '', BIG), t1: label(180, 228, '放大来看', 'a', BIG) } },
    { say: '先 [a:Checking]，没问题就 [b:Cook]，煮好 [ok:Done]。', en: '[a:Checking] → [b:Cook] → [ok:Done]', draw: { p: box(8, 24, 344, 210, 'Operation', ''), a: act(26, 60, 100, 48, 'Checking', 'a'), b: act(224, 60, 100, 48, 'Cook', 'b'), c: act(224, 166, 100, 48, 'Done\n响 5 秒', 'ok'), g: arrow(128, 84, 222, 84, 'dim'), t: label(175, 70, 'OK', 'ok'), ga: arrow(274, 110, 274, 164, 'dim'), t1: label(236, 138, 'Timeout', 'b') } },
    { say: '有[bad:故障]，就去 [bad:Alarm]。', en: '[bad:fault] → [bad:Alarm]', draw: { p: box(8, 24, 344, 210, 'Operation', ''), a: act(26, 60, 100, 48, 'Checking', ''), b: act(224, 60, 100, 48, 'Cook', ''), c: act(224, 166, 100, 48, 'Done', ''), d: act(26, 166, 100, 48, 'Alarm', 'bad'), g: arrow(128, 84, 222, 84, 'dim'), ga: arrow(274, 110, 274, 164, 'dim'), gb: arrow(76, 110, 76, 164, 'bad'), t: label(118, 138, '2 种 fault', 'bad') } },
    { say: '煮到一半：[bad:开门] → Disabled，[l:取消] → Waiting。', en: '[bad:Door open], [l:Cancel]', draw: { p: box(40, 24, 280, 120, 'Operation', 'a'), b: act(130, 60, 100, 48, 'Cook', ''), d: act(40, 214, 110, 46, 'Disabled', 'bad'), w: act(210, 214, 110, 46, 'Waiting', 'l'), g: arrow(95, 146, 95, 211, 'bad'), t: label(138, 180, 'Door open', 'bad'), ga: arrow(265, 146, 265, 211, 'l'), t1: label(294, 180, 'Cancel', 'l') } },
  ]),
  after: 2, at: { q15: 0 },
};

export const n15 = {
  cover: [2, '4 60 352 160'],
  frames: round([
    { say: '先挑[a:一样东西]，列出它的[a:状态]。', en: 'one thing, its [a:states]', draw: { t: label(180, 50, '食堂的灯', '', BIG), a: act(50, 110, 110, 64, 'Off', 'a'), b: act(200, 110, 110, 64, 'On', 'a') } },
    { say: '“有人进来，就[b:亮了]”：画一条箭头。', en: 'one arrow for each [b:event]', draw: { a: act(20, 110, 110, 64, 'Off', ''), b: act(230, 110, 110, 64, 'On', ''), g: arrow(134, 128, 226, 128, 'b'), t: label(180, 104, 'person enters', 'b') } },
    { say: '变回来，要画[b:第二条]。', en: 'two directions = [b:two arrows]', draw: { a: act(20, 110, 110, 64, 'Off', ''), b: act(230, 110, 110, 64, 'On', ''), g: arrow(134, 128, 226, 128, 'dim'), t: label(180, 104, 'person enters', ''), ga: arrow(226, 156, 134, 156, 'b'), t1: label(180, 180, 'room empty', 'b') } },
    { say: '加上[ok:开始]的圆点。', en: 'add the [ok:start]', draw: { s: solid(14, 142, 'ok', 8, 8, true), g0: arrow(24, 142, 44, 142, 'ok'), a: act(48, 110, 100, 64, 'Off', ''), b: act(248, 110, 100, 64, 'On', ''), g: arrow(152, 128, 244, 128, 'dim'), t: label(198, 104, 'person enters', ''), ga: arrow(244, 156, 152, 156, 'dim'), t1: label(198, 180, 'room empty', '') } },
    { say: '状态图写[a:样子]，活动图写[b:动作]。', en: 'state diagram: [a:states]; activity diagram: [b:actions]', draw: { ...pair('状态图的框', '活动图的框', 'a', 'b', { y: 40, h: 212 }), ...each('a', seq(3), i => act(28, 72 + i * 58, 126, 44, ['On', 'Broken', 'Off'][i], 'a')), ...each('b', seq(3), i => act(206, 72 + i * 58, 126, 44, ['Turn on the light', 'Repair the light', 'Close the door'][i], 'b')) } },
  ]),
  after: 2, at: { q16: 4 },
};

export const n17 = {
  cover: [4, '6 34 348 228'],
  frames: [
    { say: '好处一：[ok:先不管细节]来想系统。', en: 'pro: [ok:higher levels of abstraction]', draw: { a: tile(60, 60, 240, 80, '点餐 → 付款 → 取餐', 'ok', BIG), b: tile(60, 170, 240, 50, '哪种数据库？以后再说', 'dim', DASH) } },
    { say: '好处二：[ok:换平台便宜]，代码重新生成就好。', en: 'pro: [ok:cheaper to adapt] to new platforms', draw: { m: tile(14, 104, 100, 84, '同一个\n模型', 'a', W), g0: arrow(118, 130, 196, 90, 'ok'), g1: arrow(118, 162, 196, 202, 'ok'), t: label(150, 86, '生成', 'ok'), a: tile(204, 62, 142, 58, '旧手机的程序', '', W), b: tile(204, 172, 142, 58, '新手表的程序', 'ok', { ...W, wait: 400 }) } },
    { say: '坏处一：合适讨论的模型，[bad:不一定合适实现]。', en: 'con: not necessarily right for [bad:implementation]', draw: { a: tile(14, 100, 150, 90, '讨论用\n“付款”一个框', 'ok', W), g: arrow(168, 145, 192, 145, 'bad'), b: tile(196, 100, 150, 90, '实现时\n退款、断线、对账\n都没画', 'bad', W) } },
    { say: '坏处二：做[bad:翻译器]的钱，压过省下的。', en: 'con: savings [bad:outweighed] by translators', draw: { t0: text(14, 100, '省下', 'ok', BIG), a: tile(70, 78, 90, 40, 'RM 8000', 'ok', W), t1: text(14, 180, '翻译器', 'bad', BIG), b: tile(70, 158, 260, 40, 'RM 23000', 'bad', { ...W, from: { w: 60 } }) } },
    { say: '两好两坏。以后怎样，[l:还说不准]。', en: 'pros and cons; its effect is [l:unclear]', draw: { ...pair('好处 pros', '坏处 cons', 'ok', 'bad', { y: 40, h: 212 }), ...each('a', seq(2), i => tile(20, 78 + i * 82, 142, 68, ['抽象层次高\nabstraction', '换平台便宜\nnew platforms'][i], 'ok', W)), ...each('b', seq(2), i => tile(198, 78 + i * 82, 142, 68, ['不一定合适实现\nimplementation', '翻译器很贵\ntranslators'][i], 'bad', W)) } },
  ],
  after: 4, at: { 'q19.0': 3, 'q19.1': 1 },
};

export const n18 = {
  cover: [1, '6 34 348 228'],
  frames: [
    { say: '先有 [a:MDA]，后来有更一般的 [b:MDE]。', en: '[a:MDA] is the **precursor** of [b:MDE]', draw: { l: arrow(16, 200, 346, 200, 'dim'), a: tile(30, 96, 120, 76, 'MDA\narchitecture', 'a', W), g: arrow(156, 134, 204, 134, 'dim'), b: tile(212, 86, 134, 96, 'MDE\nengineering', 'b', { ...W, wait: 300 }), t: label(90, 226, '前身', 'a', BIG), t1: label(279, 226, '更一般', 'b', BIG) } },
    { say: '做出[l:几层]模型，抽象层次不同。', en: 'models at [l:different levels of abstraction]', draw: { ...each('k', seq(3), i => tile(60, 44 + i * 74, 240, 56, ['高层：和平台无关', '中间：某个平台的', '低层：代码'][i], ['l', 'a', 'ok'][i], BIG)), ...each('g', seq(2), i => arrow(180, 102 + i * 74, 180, 116 + i * 74, 'dim')) } },
    { say: '只用 UML 的[b:一部分]图。', en: 'a [b:subset] of UML models', draw: { p: box(14, 40, 332, 212, 'UML 所有的图', ''), q: box(30, 70, 180, 160, '用到的', 'b'), ...each('k', seq(2), i => tile(46, 100 + i * 60, 148, 46, ['类图', '状态图'][i], 'b', BIG)), ...each('v', seq(3), i => tile(226, 82 + i * 52, 104, 40, ['其他', '其他', '其他'][i], 'dim', W)) } },
    { say: '[ok:原则上]：高层模型 → 程序，中间不用人。', en: '[ok:in principle]: no **manual intervention**', draw: { a: tile(14, 104, 120, 84, '高层模型', 'l', BIG), g: arrow(140, 146, 218, 146, 'ok'), t: label(179, 128, '自动', 'ok', BIG), b: tile(226, 104, 120, 84, '能跑的\n程序', 'ok', { ...W, wait: 500 }), t1: label(180, 226, '是理想，实际还做不到', 'bad', BIG) } },
  ],
  after: 1, at: { q20: 0 },
};

const M4 = ['Computation\nindependent\nmodel', 'Platform\nindependent\nmodel', 'Platform\nspecific\nmodel', 'Executable\ncode'];
const T3 = ['Domain specific\nguidelines', 'Platform specific\npatterns, rules', 'Language specific\npatterns'];
const mda = ({ top = 4, tr = 3, bot = false, on = [], person = false } = {}) => ({ ...each('k', seq(top), i => tile(2 + i * 91, 30, 83, 58, M4[i], on.includes(i) ? ['a', 'b', 'ok', 'l'][i] : '', W)), ...each('t', seq(tr), i => tile(46 + i * 91, 122, 84, 34, 'Translator', on.includes('t') ? 'l' : '', W)), ...each('d', seq(Math.min(tr, top)), i => arrow(58 + i * 91, 90, 58 + i * 91, 119, 'dim')), ...each('u', seq(Math.min(tr, top - 1)), i => arrow(116 + i * 91, 119, 116 + i * 91, 90, 'dim')), ...each('h', [1, 2].filter(i => i < top - 1), i => arrow(86 + i * 91, 59, 92 + i * 91, 59, 'dim')), ...(bot ? { ...each('b', seq(3), i => tile([2, 112, 238][i], 214, [106, 122, 121][i], 46, T3[i], on.includes('b') ? 'b' : '', W)), ...each('v', seq(3), i => arrow([66, 179, 280][i], 211, [80, 179, 272][i], 159, 'dim')) } : {}), ...(person ? { ph: disc(116, 176, 6, '', 'bad'), pb: line(116, 182, 116, 197, 'bad'), pa: line(108, 188, 124, 188, 'bad'), pl: line(116, 197, 109, 207, 'bad'), pr: line(116, 197, 123, 207, 'bad') } : {}) });
export const n20 = {
  cover: [3, '0 22 360 242'],
  frames: [
    { say: '上面一排 4 个：越往右，越[l:具体]。', en: '[a:CIM] → [b:PIM] → [ok:PSM] → [l:code]', draw: mda({ tr: 0, on: [0, 1, 2, 3] }) },
    { say: '每两个中间，一个[l:翻译器]。一共 3 个。', en: 'three [l:Translators]', draw: mda({ on: ['t'] }) },
    { say: '翻译器要看下面的[b:指引、模式、规则]。', en: '[b:guidelines, patterns and rules]', draw: mda({ bot: true, on: ['b'] }) },
    { say: '第 1 个翻译器，还要[bad:人]帮忙。图齐了。', en: 'the first translator needs a [bad:person]', draw: mda({ bot: true, on: [0, 1, 2, 3, 't', 'b'], person: true }) },
    { say: '合上想：下面 3 个，前两个字是什么？', en: 'domain → platform → language', draw: cue([['CIM → PIM', '看领域，要人帮忙', 'domain specific', 'a'], ['PIM → PSM', '看平台', 'platform specific', 'b'], ['PSM → code', '看语言', 'language specific', 'ok']], { w: 106 }) },
  ],
  after: 3, at: { 'q23.0': 0, 'q23.1': 3 },
};

const PR = [['J2EE\nTranslator', 'J2EE specific\nmodel', 'Java code\ngenerator', 'Java\nprogram'], ['.NET\nTranslator', '.NET specific\nmodel', 'C# code\ngenerator', 'C#\nprogram']];
const row = (r, tone) => ({ ...each(`k${r}`, seq(4), i => tile([2, 90, 190, 278][i], 40 + r * 162, [80, 92, 80, 80][i], 50, PR[r][i], tone, W)), ...each(`g${r}`, seq(3), i => arrow([83, 183, 271][i], 65 + r * 162, [89, 189, 277][i], 65 + r * 162, 'dim')) });
export const n21 = {
  cover: [2, '0 32 360 230'],
  frames: [
    { say: '从[l:一个 PIM] 开始。', en: 'one [l:platform independent model]', draw: { p: tile(2, 120, 142, 50, 'Platform independent\nmodel', 'l', W), t: label(250, 150, '还没说用什么平台', 'l', BIG) } },
    { say: '往上走：[a:Java 那条]。', en: '[a:J2EE] → **Java** program', draw: { p: tile(2, 120, 142, 50, 'Platform independent\nmodel', 'l', W), u: arrow(42, 118, 42, 93, 'a'), ...row(0, 'a') } },
    { say: '往下走：[b:C# 那条]。图齐了。', en: '[b:.NET] → **C#** program', draw: { p: tile(2, 120, 142, 50, 'Platform independent\nmodel', 'l', W), u: arrow(42, 118, 42, 93, 'a'), ...row(0, 'a'), d: arrow(42, 172, 42, 199, 'b'), ...row(1, 'b') } },
    { say: 'PIM [l:一个]，PSM [ok:几个平台就几个]。', en: 'one [l:PIM], several [ok:PSMs]', draw: vote([['两条路，同一个 PIM', true], ['两条路，同一个生成器', false], ['两条路，同一种语言', false]]) },
  ],
  after: 2, at: { q24: 3 },
};

export const n22 = {
  cover: [1, '6 34 348 228'],
  frames: [
    { say: '做 MDA 的人说：它支持[a:迭代]。', en: 'supports an [a:iterative] approach', draw: { ...each('k', seq(3), i => disc(66 + i * 114, 130, 40, `第 ${i + 1} 轮`, 'a', { wait: i * 200 })), ...each('g', seq(2), i => arrow(109 + i * 114, 130, 137 + i * 114, 130, 'dim')), t: label(180, 214, '每一轮：改模型，再生成', 'a', BIG) } },
    { say: '要是[ok:全自动]，就不用[ok:另外写代码]。', en: '[ok:completely automated] → no separate coding', draw: { a: tile(14, 104, 110, 84, 'PIM', 'b', BIG), g: arrow(130, 146, 218, 146, 'ok'), t: label(174, 128, '全自动', 'ok', BIG), b: tile(226, 104, 120, 84, '完整程序', 'ok', { ...BIG, wait: 500 }) } },
    { say: '可是这只是[l:原则上]：现在还没有全自动。', en: 'only [l:in principle]', draw: { a: tile(14, 90, 150, 100, '原则上\n\n可以用在敏捷里', 'l', W), b: tile(196, 90, 150, 100, '实际上\n\n还要人动手', 'bad', W) } },
    { say: '看清楚条件。', en: 'the **condition**', draw: vote([['全自动的话，就能用在敏捷里', true], ['现在就完全不用写代码', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { q25: 1 },
};

export const n23 = {
  cover: [5, '6 18 348 262'],
  frames: [
    { say: '一，[a:工具]要专门的，又[a:很少]。', en: '[a:specialized tool support], few tools', draw: { ...each('k', seq(8), i => tile(20 + (i % 4) * 82, 70 + Math.floor(i / 4) * 72, 72, 58, i === 0 ? '有' : '', i === 0 ? 'a' : 'dim', i === 0 ? BIG : DASH)), t: label(180, 244, '货架上几乎是空的', 'a', BIG) } },
    { say: '二，不想自己做工具，也怕[bad:小公司倒闭]。', en: '[bad:small companies] may go out of business', draw: { a: tile(14, 104, 120, 84, '我们的系统\n要用 20 年', '', W), g: line(138, 146, 206, 146, 'bad', { cls: 'dash' }), b: tile(212, 104, 134, 84, '工具公司\n第 3 年关门', 'bad', W) } },
    { say: '三，合适[l:讨论]的抽象，不一定合适[l:实现]。', en: 'useful for **discussion**, not for [l:implementation]', draw: vote([['拿来讨论', true], ['拿来实现，也一定合适', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '四，最难的[b:不是写代码]。', en: 'implementation is **not the major problem**', draw: list([['弄清楚需求  requirements engineering', 'b'], ['安全、可信赖  security and dependability', 'b'], ['接旧系统  legacy systems', 'b'], ['测试  testing', 'b'], ['写代码  implementation', 'dim']]) },
    { say: '五，只有[ok:又大又用很久]才划算。', en: 'only for [ok:large, long-lifetime systems]', draw: { t0: text(14, 92, '用 30 年', 'ok', BIG), a: tile(90, 68, 250, 44, '换了 6 次平台，每次都省', 'ok', W), t1: text(14, 182, '用 1 年', 'bad', BIG), b: tile(90, 158, 90, 44, '没得省', 'bad', BIG) } },
    { say: '还有[a:敏捷]，把大家的注意力引走了。', en: '[a:agile methods] took the attention away', draw: list([['工具少  limited tool availability', 'a'], ['怕小公司倒闭  small companies', 'bad'], ['抽象不合适  wrong abstractions', 'l'], ['难的不是写代码  not the major problem', 'b'], ['大又久才划算、敏捷流行  agile', 'ok']]) },
  ],
  after: 5, at: { 'q26.0': 0, 'q26.1': 4 },
};
