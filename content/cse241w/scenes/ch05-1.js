// 第 5 章 ①：4 个角度、5 种 UML 图、上下文模型、活动图、类图
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, item, vote, man, oval, dia, tri, solid, dashed, uml, act as ACT, acts } from './parts.js';
const DASH = { cls: 'word dash' };
const round = fs => fs.map(f => ({ ...f, draw: acts(f.draw) })); // 有动作框的几张图，画完换成圆角

// ---- 4 个角度 ----
export const n03 = {
  cover: [4, '6 30 348 236'],
  frames: [
    { say: '[a:外部]：系统周围[a:有什么]。', en: '[a:external]: the context or environment', draw: { s: tile(120, 116, 120, 64, '点餐系统', '', BIG), ...each('k', seq(4), i => tile([10, 240, 10, 240][i], [40, 40, 206, 206][i], 110, 46, ['学校名单', '银行', '门禁', '卫生局'][i], 'a', { ...BIG, wait: i * 150 })), ...each('g', seq(4), i => line([120, 240, 120, 240][i], [86, 86, 206, 206][i], [142, 218, 142, 218][i], [116, 116, 180, 180][i], 'a')) } },
    { say: '[b:交互]：系统和外面、部件和部件，[b:怎么来往]。', en: '[b:interaction]: with the environment, between components', draw: { a: disc(50, 148, 34, 'Aina', ''), g: arrow(88, 136, 146, 136, 'b'), ga: arrow(146, 160, 88, 160, 'b'), t: label(117, 122, '我要面', 'b'), t2: label(117, 180, '收到了', 'b'), b: tile(152, 116, 76, 64, '点餐', '', BIG), h: arrow(232, 148, 268, 148, 'b'), c: tile(274, 116, 76, 64, '厨房', '', BIG), t3: label(250, 132, '煮面', 'b') } },
    { say: '[ok:结构]：里面[ok:怎么组成]，数据是什么样子。', en: '[ok:structural]: organization, structure of the data', draw: { p: box(14, 34, 332, 226, '点餐系统', 'ok'), a: tile(30, 66, 90, 60, '菜单', 'ok', BIG), b: tile(135, 66, 90, 60, '订单', 'ok', BIG), c: tile(240, 66, 90, 60, '付款', 'ok', BIG), g: line(122, 96, 133, 96, 'ok'), ga: line(227, 96, 238, 96, 'ok'), d: tile(90, 166, 180, 70, '订单里有：\n学生、菜、价钱', '', W), gb: line(180, 128, 180, 164, 'dim') } },
    { say: '[l:行为]：跑起来，碰到事[l:怎么反应]。', en: '[l:behavioral]: how it **responds to events**', draw: { ...each('q', seq(3), i => tile(14, 48 + i * 70, 130, 52, ['按“取消”', '网络断了', '菜卖完了'][i], '', BIG)), ...each('g', seq(3), i => arrow(150, 74 + i * 70, 190, 74 + i * 70, 'l')), ...each('v', seq(3), i => tile(198, 48 + i * 70, 148, 52, ['退钱', '先存在手机里', '变灰，点不了'][i], 'l', { ...W, wait: i * 200 })) } },
    { say: '4 个角度放一起。', en: 'four **perspectives**', draw: { ...each('k', seq(4), i => tile(14 + (i % 2) * 172, 40 + Math.floor(i / 2) * 112, 160, 96, ['外部  external\n\n周围有什么', '交互  interaction\n\n怎么来往', '结构  structural\n\n怎么组成', '行为  behavioral\n\n怎么反应'][i], ['a', 'b', 'ok', 'l'][i], { ...W, wait: i * 200 })) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['context,\nenvironment', '外部', 'external', 'a'], ['interactions\nbetween', '交互', 'interaction', 'b'], ['organization,\nstructure of data', '结构', 'structural', 'ok'], ['dynamic,\nresponds', '行为', 'behavioral', 'l']], { w: 124 }) },
  ],
  after: 4, at: { 'q03.0': 0, 'q03.1': 3, 'q03.2': 2, q04: 3 },
};

// ---- 5 种 UML 图 ----
export const n04 = {
  cover: [2, '6 20 348 250'],
  frames: round([
    { say: '[a:活动图]：一件事，[a:一步一步]怎么做。', en: '[a:activity diagram]: activities in a **process**', draw: { s: solid(30, 148, 'a', 9, 9, true), ...each('k', seq(3), i => ACT(58 + i * 96, 118, 78, 60, ['洗米', '煮饭', '盛出来'][i], 'a', { wait: i * 200 })), g0: arrow(41, 148, 56, 148, 'dim'), g1: arrow(138, 148, 152, 148, 'dim'), g2: arrow(234, 148, 248, 148, 'dim'), g3: arrow(330, 148, 340, 148, 'dim') } },
    { say: '[b:用例图]：[b:谁]用系统做什么。', en: '[b:use case diagram]: system and its **environment**', draw: { p: box(140, 34, 190, 216, '点餐系统', ''), ...man('m', 66, 100, 'Siti', 'b'), ...oval('c', 235, 100, '改菜单', 'b', 60), ...oval('d', 235, 180, '看营业额', 'b', 60), g: line(90, 120, 174, 102, 'dim'), ga: line(90, 124, 176, 176, 'dim') } },
    { say: '[l:时序图]：谁和谁传话，[l:谁先谁后]。', en: '[l:sequence diagram]: interactions, **in order**', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 30, 96, 32, ['点餐画面', '订单', '厨房'][i], 'l', W)), ...each('v', seq(3), i => line(62 + i * 118, 62, 62 + i * 118, 258, 'dim', { cls: 'dash' })), g: arrow(66, 104, 176, 104, 'l'), t: label(121, 92, '1 新的一单', 'l'), ga: arrow(184, 154, 294, 154, 'l'), t1: label(239, 142, '2 开始煮', 'l'), ...dashed('r', 294, 208, 184, 208, 'l'), t2: label(239, 196, '3 煮好了', 'l') } },
    { say: '[ok:类图]：有哪些[ok:类]，类之间什么[ok:关联]。', en: '[ok:class diagram]: classes and **associations**', draw: { ...uml('a', 20, 90, 120, 'Student', ['name', 'balance'], ['pay ( )'], 'ok'), ...uml('b', 220, 90, 120, 'Order', ['date', 'price'], ['cancel ( )'], 'ok'), g: line(140, 134, 220, 134, 'ok'), t: label(180, 122, 'places', 'ok') } },
    { say: '[bad:状态图]：一样东西，状态[bad:怎么变]。', en: '[bad:state diagram]: reacts to **events**', draw: { ...each('k', seq(3), i => ACT(14 + i * 122, 118, 88, 60, ['Free', 'Taken', 'Dirty'][i], 'bad')), g: arrow(104, 148, 134, 148, 'bad'), ga: arrow(226, 148, 256, 148, 'bad'), t: label(119, 104, '有人坐', ''), t2: label(241, 104, '吃完走', ''), h: line(302, 180, 302, 226, 'bad'), h1: line(302, 226, 58, 226, 'bad'), h2: arrow(58, 226, 58, 182, 'bad'), t3: label(180, 244, '擦干净', ''), t4: label(180, 60, '食堂的一张桌子', '', BIG) } },
    { say: '看词认图。', en: 'match the **words**', draw: cue([['process, steps', '活动图', 'activity', 'a'], ['actor, task', '用例图', 'use case', 'b'], ['order of messages', '时序图', 'sequence', 'l'], ['classes', '类图', 'class', 'ok'], ['state, event', '状态图', 'state', 'bad']]) },
  ]),
  after: 5, at: { 'q05.0': 0, 'q05.1': 2, 'q05.2': 4 },
};

// ---- 图的 3 个用途 ----
export const n05 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '拿来[a:讨论]：画错、画漏，都没关系。', en: '[a:facilitate discussion]: may be incorrect, incomplete', draw: { p: box(80, 36, 200, 130, '白板', 'a'), a: tile(100, 70, 70, 40, '点餐', 'a', W), b: tile(190, 70, 70, 40, '？', 'bad', DASH), g: line(172, 90, 188, 90, 'dim'), u: disc(80, 220, 30, 'Raj', ''), v: disc(280, 220, 30, 'Siti', ''), t: label(180, 224, '“这里不对，应该先付钱”', '', W) } },
    { say: '给旧系统[b:存档]：要[b:准]，可以不全。', en: '[b:document]: **accurate**, need not be complete', draw: { a: tile(14, 90, 150, 110, '旧系统里有\n\n菜单、付款、\n报表、门禁', '', W), g: arrow(168, 145, 192, 145, 'b'), b: tile(196, 90, 150, 110, '图上画了\n\n菜单 ✓  付款 ✓\n（没画的，不要紧）', 'b', W) } },
    { say: '拿来[ok:生成代码]：要[ok:对]，也要[ok:全]。', en: '[ok:generate]: both **correct and complete**', draw: { a: tile(14, 70, 110, 64, '图：漏了退款', 'bad', W), g: arrow(130, 102, 206, 102, 'dim'), t: label(168, 90, '自动生成', ''), b: tile(214, 70, 132, 64, '代码：没有退款', 'bad', W), c: tile(14, 174, 110, 64, '图：又对又全', 'ok', W), ga: arrow(130, 206, 206, 206, 'dim'), d: tile(214, 174, 132, 64, '代码：能用', 'ok', { ...W, wait: 300 }) } },
    { say: '3 个用途放一起，越往下越严。', en: 'discussion → documentation → generation', draw: { h0: label(218, 44, '要对吗', '', BIG), h1: label(306, 44, '要全吗', '', BIG), ...each('q', seq(3), i => tile(14, 62 + i * 64, 156, 50, ['讨论\ndiscussion', '存档\ndocumenting', '生成代码\ngenerate'][i], ['a', 'b', 'ok'][i], W)), ...each('v', seq(3), i => tile(180, 62 + i * 64, 78, 50, ['可以错', '要', '要'][i], i ? 'ok' : 'dim', W)), ...each('w', seq(3), i => tile(268, 62 + i * 64, 78, 50, ['可以漏', '可以漏', '要'][i], i === 2 ? 'ok' : 'dim', W)) } },
    { say: '题目问哪一个，先看[l:拿来做什么]。', en: 'what is the model **used for**?', draw: vote([['生成代码：又对又全', true], ['存档：又准又全', false], ['讨论：一定要准', false]]) },
  ],
  after: 3, at: { 'q06.0': 2, 'q06.1': 0, 'q06.2': 1 },
};

// ---- 活动图的记号 ----
export const n10 = {
  cover: [4, '4 10 352 284'],
  frames: round([
    { say: '[a:实心圆点]是开始，[a:圆角框]是一个动作。', en: '[a:start], [a:activity]', draw: { s: solid(40, 148, 'a', 10, 10, true), st: label(40, 180, 'start', 'a'), g: arrow(52, 148, 92, 148, 'dim'), k: ACT(98, 118, 110, 60, 'Take order', 'a'), ga: arrow(212, 148, 236, 148, 'dim'), k1: ACT(242, 118, 104, 60, 'Cook food', 'a', { wait: 300 }), t: label(200, 214, '动词开头：做什么', 'a', BIG) } },
    { say: '[b:菱形]是判断，每条线写 [b:（条件）]，只走[b:一条]。', en: '[b:diamond]: a decision with **[guards]**', draw: { k: ACT(120, 20, 120, 44, 'Check balance', ''), g: arrow(180, 66, 180, 96, 'dim'), d: dia(180, 116, 'b', 18, 18), ga: arrow(160, 116, 84, 156, 'b'), gb: arrow(200, 116, 276, 156, 'b'), t: label(84, 126, '[enough]', 'b'), t2: label(284, 126, '[not enough]', 'b'), a: ACT(24, 162, 120, 48, 'Pay', 'ok'), b: ACT(216, 162, 120, 48, 'Show message', 'bad'), t3: label(180, 250, '二选一', 'b', BIG) } },
    { say: '[l:粗黑条]：分开[l:同时做]，再等大家[l:做齐]。', en: '[l:bar]: **fork** and **join**', draw: { ...each('f', seq(3), i => line(70, 58 + i, 290, 58 + i, 'l')), g: arrow(120, 62, 120, 92, 'dim'), ga: arrow(240, 62, 240, 92, 'dim'), a: ACT(60, 98, 120, 48, 'Print receipt', 'l'), b: ACT(190, 98, 120, 48, 'Cook food', 'l'), gb: arrow(120, 148, 120, 180, 'dim'), gc: arrow(240, 148, 240, 180, 'dim'), ...each('j', seq(3), i => line(70, 184 + i, 290, 184 + i, 'l')), gd: arrow(180, 188, 180, 214, 'dim'), c: ACT(110, 220, 140, 40, 'Call the student', ''), t0: label(320, 62, 'fork', 'l'), t1: label(320, 188, 'join', 'l') } },
    { say: '[ok:圆圈套圆点]是结束。最容易忘。', en: '[ok:end] of the process', draw: { k: ACT(60, 118, 130, 60, 'Give the food', ''), g: arrow(194, 148, 252, 148, 'ok'), e: disc(270, 148, 14, '', 'ok'), e1: solid(270, 148, 'ok', 8, 8, true), t: label(270, 188, 'end', 'ok'), t2: label(180, 232, '每条路，都要走得到这里', 'ok', BIG) } },
    { say: '合起来：一张完整的活动图。', en: 'a complete **activity diagram**', draw: { s: solid(180, 20, 'a', 8, 8, true), g0: arrow(180, 30, 180, 42, 'dim'), k0: ACT(120, 44, 120, 30, 'Take order', 'a'), g1: arrow(180, 76, 180, 90, 'dim'), d: dia(180, 104, 'b', 13, 13), g2: line(195, 104, 296, 104, 'b'), g2b: arrow(296, 104, 296, 130, 'b'), t0: label(250, 94, '[not enough]', 'b'), n: ACT(240, 132, 112, 30, 'Show message', 'bad'), g3: arrow(180, 118, 180, 140, 'b'), t1: label(148, 130, '[enough]', 'b'), ...each('f', seq(3), i => line(60, 142 + i, 226, 142 + i, 'l')), g4: arrow(100, 146, 100, 160, 'dim'), g5: arrow(188, 146, 188, 160, 'dim'), a: ACT(46, 162, 98, 30, 'Print receipt', 'l'), b: ACT(152, 162, 76, 30, 'Cook food', 'l'), g6: arrow(100, 194, 100, 208, 'dim'), g7: arrow(188, 194, 188, 208, 'dim'), ...each('j', seq(3), i => line(60, 210 + i, 226, 210 + i, 'l')), g8: arrow(143, 214, 143, 230, 'dim'), c: ACT(86, 232, 114, 30, 'Give the food', 'a'), g9: arrow(202, 247, 276, 247, 'dim'), ga: arrow(296, 164, 296, 230, 'dim'), e: disc(296, 247, 14, '', 'ok'), e1: solid(296, 247, 'ok', 8, 8, true) } },
    { say: '还可以分[a:几栏]，一栏一个人。', en: 'one **column** for each person', draw: { ...each('p', seq(3), i => box(8 + i * 116, 30, 112, 226, ['Student', 'System', 'Kitchen'][i], ['a', 'b', 'ok'][i])), k: ACT(18, 64, 92, 40, 'Choose food', 'a'), g: arrow(112, 84, 132, 84, 'dim'), k1: ACT(134, 64, 92, 40, 'Take money', 'b'), ga: arrow(196, 106, 250, 138, 'dim'), k2: ACT(250, 140, 92, 40, 'Cook food', 'ok'), gb: arrow(250, 176, 114, 214, 'dim'), k3: ACT(18, 206, 92, 40, 'Pick up', 'a') } },
    { say: '菱形走[b:一条]，粗条[l:每条都走]。', en: '[b:diamond] = or; [l:bar] = and', draw: cue([['◇  diamond', '选一条', 'decision [guard]', 'b'], ['▬  bar', '同时做', 'fork, join', 'l'], ['●  dot', '开始', 'start', 'a'], ['◉  dot in a ring', '结束', 'end', 'ok']], { w: 124 }) },
  ]),
  after: 4, at: { 'q11.0': 2, 'q11.1': 1, 'q11.2': 3 },
};

// ---- 类和关联 ----
export const n12 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '[a:类]是一种东西的[a:通用样子]。', en: '[a:object class]: a **general definition**', draw: { ...uml('c', 110, 40, 140, 'Dish', ['name', 'price'], ['soldOut ( )'], 'a'), ...each('g', seq(3), i => line(180, 128, 66 + i * 114, 176, 'dim', { cls: 'dash' })), ...each('k', seq(3), i => tile(14 + i * 114, 180, 104, 54, ['鸡饭\nRM 5', '炒面\nRM 4', '汤\nRM 2'][i], '', { ...W, wait: i * 200 })), t: label(180, 264, '下面三个，是具体的对象', '', BIG) } },
    { say: '对象是[ok:真实世界]里的东西。', en: 'objects in the [ok:real world]', draw: { ...each('k', seq(4), i => tile(14 + (i % 2) * 172, 60 + Math.floor(i / 2) * 92, 160, 72, ['学生\nStudent', '菜\nDish', '订单\nOrder', '厨师\nCook'][i], 'ok', { ...W, wait: i * 150 })) } },
    { say: '[b:关联]：两个类之间的[b:线]，说它们有关系。', en: '[b:association]: a **link between classes**', draw: { a: tile(14, 110, 110, 70, 'Student', 'a', W), g: line(124, 145, 236, 145, 'b'), t: label(180, 131, 'places', 'b'), b: tile(236, 110, 110, 70, 'Order', 'a', W), t2: label(180, 224, '学生下单', 'b', BIG) } },
    { say: '同样一条线，[l:在不同的图]里，意思不同。', en: 'the same line, a different **meaning**', draw: cue([['class diagram', '有关系', 'association', 'b'], ['sequence diagram', '传信息', 'message', 'l'], ['state diagram', '状态变了', 'transition', 'bad'], ['activity diagram', '下一步', 'next activity', 'a']], { w: 126 }) },
    { say: '类图[bad:不说先后]，只说有什么、什么关系。', en: 'classes and associations, **no order**', draw: vote([['有哪些类、什么关联', true], ['先做什么、后做什么', false], ['碰到事件怎么反应', false]]) },
  ],
  after: 2, at: { 'q13.0': 3, 'q13.1': 0, q14: 2 },
};

// ---- 泛化 ----
export const n15 = {
  cover: [2, '6 14 348 268'],
  frames: [
    { say: '三个类，[bad:重复]写了一样的东西。', en: 'the same attributes, again and again', draw: { ...uml('a', 10, 80, 104, 'Student', ['name', 'phone', 'balance'], [], ''), ...uml('b', 128, 80, 104, 'Cook', ['name', 'phone', 'shift'], [], ''), ...uml('c', 246, 80, 104, 'Manager', ['name', 'phone', 'office'], [], ''), t: label(180, 212, 'name、phone 写了三遍', 'bad', BIG) } },
    { say: '把[a:共同的]拿到上面，成为[a:父类]。', en: '[a:superclass]: common characteristics', draw: { ...uml('p', 120, 20, 120, 'Person', ['name', 'phone'], [], 'a'), ...uml('a', 10, 180, 104, 'Student', ['balance'], [], ''), ...uml('b', 128, 180, 104, 'Cook', ['shift'], [], ''), ...uml('c', 246, 180, 104, 'Manager', ['office'], [], ''), t: label(180, 134, '写一次就够', 'a', BIG) } },
    { say: '下面的是[b:子类]，用[a:三角]连到父类。', en: '[b:subclass] → [a:superclass]', draw: { ...uml('p', 120, 14, 120, 'Person', ['name', 'phone'], [], 'a'), tr: tri(180, 92, 'a'), g: line(180, 105, 180, 138, 'dim'), h: line(62, 138, 298, 138, 'dim'), ...each('v', seq(3), i => line(62 + i * 118, 138, 62 + i * 118, 180, 'dim')), ...uml('a', 10, 180, 104, 'Student', ['balance'], [], 'b'), ...uml('b', 128, 180, 104, 'Cook', ['shift'], [], 'b'), ...uml('c', 246, 180, 104, 'Manager', ['office'], [], 'b') } },
    { say: '子类[ok:自动有]父类的，再[b:加]自己的。', en: '[ok:inherits], then [b:adds]', draw: { p: box(80, 40, 200, 200, 'Cook 一共有', 'b'), ...each('k', seq(3), i => tile(98, 74 + i * 52, 164, 42, ['name  （继承来的）', 'phone  （继承来的）', 'shift  （自己加的）'][i], i < 2 ? 'ok' : 'b', { ...W, wait: i * 250 })) } },
    { say: '要改 phone？只改[a:父类]一处。', en: 'you do not have to look at **all classes**', draw: { ...uml('p', 120, 14, 120, 'Person', ['name', 'phone → mobile'], [], 'a'), tr: tri(180, 92, 'a'), g: line(180, 105, 180, 138, 'dim'), h: line(62, 138, 298, 138, 'dim'), ...each('v', seq(3), i => line(62 + i * 118, 138, 62 + i * 118, 180, 'dim')), ...each('k', seq(3), i => tile(10 + i * 118, 180, 104, 44, ['Student  ✓', 'Cook  ✓', 'Manager  ✓'][i], 'ok', { ...W, wait: 300 + i * 150 })), t: label(180, 254, '下面三个，自动跟着变', 'ok', BIG) } },
    { say: '方向别反：父类[bad:没有]子类加的。', en: 'the superclass does **not** get them', draw: vote([['Cook 有 name', true], ['Person 有 shift', false], ['Student 有 shift', false]]) },
  ],
  after: 2, at: { 'q17.0': 1, 'q17.1': 3, 'q17.2': 4, q18: 3 },
};

// ===== 下面是应会的图 =====

export const n01 = {
  cover: [1, '6 34 348 228'],
  frames: [
    { say: '真的系统[bad:太复杂]，看不完。', en: 'a real system is **too complex**', draw: { ...each('k', seq(24), i => tile(14 + (i % 8) * 42, 60 + Math.floor(i / 8) * 56, 36, 46, '', 'dim', { wait: i * 20 })), t: label(180, 254, '几千个文件', 'bad', BIG) } },
    { say: '[a:模型]：略去细节，[a:一张只看一个角度]。', en: '[a:abstract models], each a different **view**', draw: { s: tile(130, 108, 100, 80, '点餐系统', '', BIG), ...each('k', seq(4), i => tile([8, 246, 8, 246][i], [40, 40, 200, 200][i], 106, 56, ['外面有谁', '谁先谁后', '有哪些类', '怎么反应'][i], ['a', 'b', 'ok', 'l'][i], { ...W, wait: i * 200 })), ...each('g', seq(4), i => line([114, 246, 114, 246][i], [96, 96, 200, 200][i], [132, 228, 132, 228][i], [110, 110, 186, 186][i], 'dim')) } },
    { say: '用 [l:UML] 的画法，大家看得懂。', en: 'the [l:Unified Modeling Language (UML)]', draw: { ...man('m', 60, 90, '参与者', 'l'), ...oval('o', 180, 110, '用例', 'l'), k: tile(270, 80, 76, 56, '类', 'l', BIG), t: label(180, 210, '全世界画法一样', 'l', BIG) } },
    { say: '用处：[a:弄懂功能]，还有[ok:和客户沟通]。', en: '[a:understand] and [ok:communicate]', draw: { d: tile(130, 100, 100, 90, '模型', 'l', BIG), u: disc(58, 146, 38, 'Raj', 'a'), v: disc(302, 146, 38, 'Siti', 'ok'), g: arrow(126, 146, 100, 146, 'a'), ga: arrow(234, 146, 260, 146, 'ok'), t: label(58, 214, '“懂了”', 'a', BIG), t2: label(302, 214, '“对，就是这样”', 'ok', W) } },
  ],
  after: 1, at: { 'q01.0': 1, 'q01.1': 3 },
};

export const n02 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '画[a:旧]系统：看清楚现在[a:做什么]。', en: '[a:existing system]: clarify what it does', draw: { ...each('k', seq(4), i => tile(10 + i * 88, 112, 76, 60, ['写纸条', '夹起来', '厨师看', '喊名字'][i], 'a', { ...BIG, wait: i * 200 })), ...each('g', seq(3), i => arrow(87 + i * 88, 142, 97 + i * 88, 142, 'dim')) } },
    { say: '再谈它的[ok:优点]和[bad:弱点]。', en: '[ok:strengths] and [bad:weaknesses]', draw: { ...pair('优点', '弱点', 'ok', 'bad', { y: 50, h: 190 }), a: tile(24, 96, 134, 100, '没有网络\n也能用', 'ok', W), b: tile(202, 96, 134, 100, '纸条常常\n不见', 'bad', W) } },
    { say: '画[b:新]系统：说明[b:打算要]的需求，谈设计。', en: '[b:new system]: **proposed requirements**', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 60, 98, 60, ['手机点', '自动排队', '发通知'][i], 'b', { ...BIG, wait: i * 200 })), ...each('g', seq(2), i => arrow(114 + i * 118, 90, 130 + i * 118, 90, 'dim')), u: disc(100, 200, 32, 'Siti', ''), v: disc(260, 200, 32, 'Raj', ''), t: label(100, 252, '看得懂', 'ok', BIG), t2: label(260, 252, '照着设计', 'ok', BIG) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['strengths and\nweaknesses', '旧系统的模型', 'existing system', 'a'], ['proposed\nrequirements', '新系统的模型', 'new system', 'b']], { w: 120 }) },
  ],
  after: 3, at: { q02: 1 },
};

const RING = ['Management\nreporting system', 'Patient record\nsystem', 'Admissions\nsystem', 'HC statistics\nsystem', 'Appointments\nsystem', 'Prescription\nsystem'];
export const n06 = {
  cover: [1, '6 20 348 260'],
  frames: [
    { say: '先画一条[a:边界]：里面是我们做的。', en: 'the [a:system boundary]', draw: { p: box(100, 70, 160, 150, '点餐系统（我们做）', 'a'), ...each('k', seq(2), i => tile(120, 104 + i * 54, 120, 42, ['菜单', '订单'][i], 'a', BIG)) } },
    { say: '边界[b:外面]，有哪些别的系统。', en: 'what lies [b:outside]', draw: { s: tile(120, 116, 120, 64, '点餐系统', 'a', BIG), ...each('k', seq(4), i => tile([8, 240, 8, 240][i], [36, 36, 212, 212][i], 112, 50, ['学生名单系统', '银行系统', '门禁系统', '库存系统'][i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(4), i => line([120, 240, 120, 240][i], [86, 86, 212, 212][i], [140, 220, 140, 220][i], [116, 116, 180, 180][i], 'dim')) } },
    { say: '它[bad:不画]里面怎么做。', en: 'not how it works **inside**', draw: vote([['外面有哪些系统\nother systems', true], ['边界在哪\nsystem boundary', true], ['每个功能怎么写\nhow it is programmed', false]]) },
    { say: '看到 [b:other systems]，就是上下文模型。', en: '[b:other systems], [a:boundary] → context model', draw: cue([['other systems', '上下文模型', 'context model', 'b'], ['system boundary', '上下文模型', 'context model', 'a'], ['classes', '类图', 'class diagram', 'ok']], { w: 124 }) },
  ],
  after: 1, at: { q07: 1 },
};

export const n07 = {
  cover: [1, '6 34 348 228'],
  frames: [
    { say: '库存管理，算[a:里面]，还是[b:外面]？', en: '[a:inside] or [b:outside]?', draw: { p: box(14, 50, 200, 190, '点餐系统', 'a'), k: tile(34, 84, 160, 50, '菜单、订单', 'a', BIG), q: tile(34, 160, 160, 50, '发工资？', 'l', DASH), g: arrow(200, 185, 246, 185, 'l'), o: tile(252, 160, 98, 50, '人事系统', 'b', BIG) } },
    { say: '放进来，就[a:多了很多需求]。', en: 'a [a:profound effect] on the requirements', draw: { a: tile(14, 60, 150, 60, '放外面：0 条', 'b', W), b: box(196, 40, 150, 216, '放里面：', 'a'), ...each('k', seq(4), i => tile(208, 66 + i * 45, 126, 38, ['算工时', '算加班费', '扣税', '发工资单'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '谁的[l:权力]、[l:工作量]会变？所以是政治上的判断。', en: 'a [l:political judgment]', draw: { a: disc(80, 110, 42, '人事部', 'l'), at: label(80, 184, '“这是我们的事”', 'l', BIG), b: disc(280, 110, 42, '食堂', 'l'), bt: label(280, 184, '“我们不想多做”', 'l', BIG), x: label(180, 116, '⇄', 'dim', BIG) } },
    { say: '所以边界[bad:不是纯技术]的决定。', en: 'influence, workload', draw: vote([['社会、组织、政治都有影响', true], ['只有程序员能决定', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { 'q08.0': 2, 'q08.1': 1 },
};

const mc = on => ({ m: tile(130, 126, 100, 46, '«system»\nMentcare', 'l', W), ...each('k', seq(6), i => tile([2, 126, 246, 2, 126, 246][i], [50, 14, 50, 190, 226, 190][i], [112, 108, 112, 112, 108, 112][i], 58, '«system»\n' + RING[i], on.includes(i) ? (i < 3 ? 'a' : 'b') : 'dim', W)), g0: line(114, 96, 140, 124, 'dim'), g1: line(180, 72, 180, 126, 'dim'), g2: line(246, 96, 220, 124, 'dim'), g3: line(114, 206, 140, 174, 'dim'), g4: line(180, 172, 180, 226, 'dim'), g5: line(246, 206, 220, 174, 'dim') });
export const n08 = {
  cover: [2, '0 8 360 282'],
  frames: [
    { say: '中间是 [l:Mentcare]。上面三个：[a:报告、病历、入院]。', en: '[a:Management reporting], [a:Patient record], [a:Admissions]', draw: mc([0, 1, 2]) },
    { say: '下面三个：[b:统计、预约、处方]。', en: '[b:HC statistics], [b:Appointments], [b:Prescription]', draw: mc([3, 4, 5]) },
    { say: '一共连着 6 个系统。图齐了。', en: 'six **other systems**', draw: mc([0, 1, 2, 3, 4, 5]) },
    { say: '线上[bad:没有箭头]：只说有关系。', en: 'the lines have **no arrowheads**', draw: vote([['两个系统有关系', true], ['左边先开始，右边后开始', false], ['资料从左边传到右边', false]]) },
  ],
  after: 2, at: { q09: 3 },
};

export const n09 = {
  cover: [2, '6 30 348 236'],
  frames: round([
    { say: '[a:上下文模型]：只说外面[a:有谁]。', en: '[a:context model]: the **other systems**', draw: { s: tile(120, 116, 120, 64, '点餐系统', '', BIG), a: tile(8, 40, 112, 50, '银行系统', 'a', BIG), b: tile(240, 40, 112, 50, '门禁系统', 'a', BIG), g: line(120, 90, 140, 116, 'dim'), ga: line(240, 90, 220, 116, 'dim'), t: label(180, 226, '可是，什么时候用到银行？没说', 'bad', BIG) } },
    { say: '[b:过程模型]：系统[b:怎么用]在每天的工作里。', en: '[b:process model]: how it **is used**', draw: { ...each('k', seq(4), i => ACT(10 + i * 88, 84, 76, 56, ['学生点餐', '扣钱', '煮', '开门取餐'][i], 'b', { wait: i * 200 })), ...each('g', seq(3), i => arrow(87 + i * 88, 112, 97 + i * 88, 112, 'dim')), a: tile(98, 190, 76, 44, '银行系统', 'a', W), h: arrow(136, 188, 136, 144, 'a'), b: tile(274, 190, 76, 44, '门禁系统', 'a', W), ha: arrow(312, 188, 312, 144, 'a') } },
    { say: '一个答“[a:有谁]”，一个答“[b:怎么用]”。', en: '[a:who is there] vs [b:how it is used]', draw: { ...pair('上下文模型', '过程模型', 'a', 'b', { y: 40, h: 212 }), a: tile(24, 80, 134, 64, '外面有哪些系统', 'a', W), a1: tile(24, 160, 134, 64, '框和线', '', BIG), b: tile(202, 80, 134, 64, '怎么用在业务里', 'b', W), b1: tile(202, 160, 134, 64, 'UML 活动图', '', W) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['other systems\nin environment', '上下文模型', 'context model', 'a'], ['used in business\nprocesses', '过程模型', 'process model', 'b']], { w: 126 }) },
  ]),
  after: 2, at: { q10: 1 },
};

export const n11 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '画系统由哪些[a:部件]组成，什么[a:关系]。', en: '[a:components] and their **relationships**', draw: { p: box(14, 40, 332, 212, '点餐系统', 'a'), ...each('k', seq(4), i => tile([40, 210, 40, 210][i], [76, 76, 176, 176][i], 110, 50, ['画面', '订单', '付款', '通知'][i], 'a', { ...BIG, wait: i * 150 })), g: line(150, 101, 210, 101, 'dim'), ga: line(265, 126, 265, 176, 'dim'), gb: line(150, 190, 210, 118, 'dim') } },
    { say: '[ok:静态]：设计图上的样子。', en: '[ok:static]: the system **design**', draw: { ...uml('a', 30, 80, 120, 'Order', ['date', 'price'], ['cancel ( )'], 'ok'), ...uml('b', 210, 80, 120, 'Payment', ['amount'], ['refund ( )'], 'ok'), g: line(150, 124, 210, 124, 'ok'), t: label(180, 212, '没有在跑，也看得到', 'ok', BIG) } },
    { say: '[b:动态]：跑起来，中午多开三份。', en: '[b:dynamic]: when it is **executing**', draw: { t0: text(14, 84, '早上', '', BIG), a: tile(70, 60, 80, 48, '订单', 'b', BIG), t1: text(14, 184, '中午', '', BIG), ...each('k', seq(3), i => tile(70 + i * 92, 160, 80, 48, `订单 ${i + 1}`, 'b', { ...W, wait: i * 200 })) } },
    { say: '什么时候画？谈[l:架构]的时候。', en: 'discussing the [l:system architecture]', draw: cue([['system design', '静态模型', 'static', 'ok'], ['executing', '动态模型', 'dynamic', 'b'], ['architecture', '画结构模型', 'structural models', 'l']], { w: 112 }) },
  ],
  after: 3, at: { q12: 2 },
};

const two = (l, r, ln, rn, name, t1 = '', t2 = '') => ({ a: tile(14, 100, 110, 64, l, 'a', W), b: tile(236, 100, 110, 64, r, 'b', W), g: line(124, 132, 236, 132, 'dim'), n0: label(136, 118, ln, 'a', BIG), n1: label(218, 118, rn, 'b', BIG), nm: label(180, 152, name, ''), ...(t1 ? { t1: label(180, 208, t1, 'a', BIG) } : {}), ...(t2 ? { t2: label(180, 238, t2, 'b', BIG) } : {}) });
export const n13 = {
  cover: [0, '6 80 348 110'],
  frames: [
    { say: '一个学生，一张卡：两头都是 [a:1]。', en: '[a:1] and [b:1]', draw: two('Student', 'Card', '1', '1', 'owns', '一个学生 → 1 张卡', '一张卡 → 1 个学生') },
    { say: '一个学生，[b:一个或更多]订单：写 [b:1..*]。', en: '[b:1..*]: one or more', draw: two('Student', 'Order', '1', '1..*', 'places', '一张订单 → 1 个学生', '一个学生 → 1 张以上的订单') },
    { say: '数字在[b:谁那头]，就是[b:谁]有几个。', en: 'the number is **next to** what you count', draw: { ...two('Student', 'Order', '1', '1..*', 'places'), h: arrow(218, 60, 218, 102, 'b'), t9: label(218, 46, '数的是 Order', 'b', BIG), t8: label(180, 224, '别看成“一单有很多学生”', 'bad', BIG) } },
    { say: '两点前面是[a:最少]，后面是[b:最多]。', en: '[a:minimum] .. [b:maximum]', draw: cue([['1', '正好一个', '', 'a'], ['1..4', '一到四个', '', 'a'], ['1..*', '一个或更多', '', 'b'], ['0..*', '没有，或很多个', '', 'b']], { w: 80 }) },
  ],
  after: 2, at: { 'q15.0': 2, 'q15.1': 3 },
};

export const n14 = {
  cover: [2, '90 34 180 200'],
  frames: [
    { say: '上面一格：[a:名字]。', en: '[a:class name]', draw: { ...uml('c', 100, 50, 160, 'Order', ['date', 'price', 'table'], ['cancel ( )', 'refund ( )'], 'a', 'n') } },
    { say: '中间一格：[b:属性]，它有什么资料。', en: '[b:attributes]', draw: { ...uml('c', 100, 50, 160, 'Order', ['date', 'price', 'table'], ['cancel ( )', 'refund ( )'], 'b', 'a'), t: text(274, 106, '名词', 'b', BIG) } },
    { say: '下面一格：[ok:操作]，它能做什么。有[ok:括号]。', en: '[ok:operations] ( )', draw: { ...uml('c', 100, 50, 160, 'Order', ['date', 'price', 'table'], ['cancel ( )', 'refund ( )'], 'ok', 'o'), t: text(274, 152, '动词 ( )', 'ok', BIG) } },
    { say: '看[ok:括号]，就分得出。', en: 'look for the **brackets ( )**', draw: vote([['print ( )  是操作', true], ['discount  是操作', false], ['discount  是属性', true]]) },
  ],
  after: 2, at: { q16: 3 },
};

const HD = (x, y, w, t, tone) => tile(x, y, w, 34, t, tone, W);
export const n16 = {
  cover: [2, '2 10 356 276'],
  frames: [
    { say: '最上面：[a:Doctor]。三角指着它。', en: '[a:Doctor] is the superclass', draw: { a: HD(130, 14, 100, 'Doctor', 'a'), t: tri(180, 50, 'a'), g: line(180, 63, 180, 76, 'dim'), h: line(100, 76, 282, 76, 'dim'), g1: line(100, 76, 100, 90, 'dim'), g2: line(282, 76, 282, 90, 'dim'), b: HD(40, 90, 120, 'Hospital doctor', 'b'), c: HD(212, 90, 143, 'General practitioner', 'b') } },
    { say: '医院医生再分：[ok:会诊]、[ok:团队]。', en: '[ok:Consultant], [ok:Team doctor]', draw: { a: HD(130, 14, 100, 'Doctor', ''), t: tri(180, 50, ''), g: line(180, 63, 180, 76, 'dim'), h: line(100, 76, 282, 76, 'dim'), g1: line(100, 76, 100, 90, 'dim'), g2: line(282, 76, 282, 90, 'dim'), b: HD(40, 90, 120, 'Hospital doctor', 'b'), c: HD(212, 90, 143, 'General practitioner', ''), t1: tri(100, 126, 'b'), g3: line(100, 139, 100, 152, 'dim'), h1: line(56, 152, 206, 152, 'dim'), g4: line(56, 152, 56, 166, 'dim'), g5: line(206, 152, 206, 166, 'dim'), d: HD(8, 166, 96, 'Consultant', 'ok'), e: HD(156, 166, 100, 'Team doctor', 'ok') } },
    { say: '团队医生再分：[l:实习]、[l:合格]。图齐了。', en: '[l:Trainee], [l:Qualified]', draw: { a: HD(130, 14, 100, 'Doctor', 'a'), t: tri(180, 50, 'a'), g: line(180, 63, 180, 76, 'dim'), h: line(100, 76, 282, 76, 'dim'), g1: line(100, 76, 100, 90, 'dim'), g2: line(282, 76, 282, 90, 'dim'), b: HD(40, 90, 120, 'Hospital doctor', 'b'), c: HD(212, 90, 143, 'General practitioner', 'b'), t1: tri(100, 126, 'b'), g3: line(100, 139, 100, 152, 'dim'), h1: line(56, 152, 206, 152, 'dim'), g4: line(56, 152, 56, 166, 'dim'), g5: line(206, 152, 206, 166, 'dim'), d: HD(8, 166, 96, 'Consultant', 'ok'), e: HD(156, 166, 100, 'Team doctor', 'ok'), t2: tri(206, 202, 'ok'), g6: line(206, 215, 206, 228, 'dim'), h2: line(140, 228, 280, 228, 'dim'), g7: line(140, 228, 140, 242, 'dim'), g8: line(280, 228, 280, 242, 'dim'), f: HD(80, 242, 118, 'Trainee doctor', 'l'), k: HD(218, 242, 130, 'Qualified doctor', 'l') } },
    { say: '写在上面的，大家都有。写在旁边的，[bad:没有]。', en: '**Name**: all doctors; **Staff #**: hospital doctors only', draw: { ...uml('p', 110, 14, 140, 'Doctor', ['Name', 'Phone #'], [], 'a'), tr: tri(180, 92, 'a'), g: line(180, 105, 180, 126, 'dim'), h: line(90, 126, 270, 126, 'dim'), g1: line(90, 126, 90, 150, 'dim'), g2: line(270, 126, 270, 150, 'dim'), ...uml('b', 20, 150, 140, 'Hospital doctor', ['Staff #'], [], 'b'), ...uml('c', 200, 150, 146, 'General practitioner', ['Address'], [], 'ok'), t: label(180, 244, '全科医生没有 Staff #', 'bad', BIG) } },
  ],
  after: 2, at: { 'q19.0': 0, 'q19.1': 3 },
};

export const n17 = {
  cover: [1, '6 20 348 250'],
  frames: [
    { say: '一个[a:套餐]，由[b:饭、菜、汤]组成。', en: '[a:whole] and [b:parts]', draw: { p: box(80, 40, 200, 190, '套餐', 'a'), ...each('k', seq(3), i => tile(100, 72 + i * 50, 160, 40, ['饭', '菜', '汤'][i], 'b', { ...BIG, wait: i * 200 })) } },
    { say: '画成图：[a:菱形]贴着[a:整体]。', en: 'the [a:diamond] is at the **whole**', draw: { a: tile(120, 30, 120, 46, 'Meal', 'a', W), d: dia(180, 90, 'a'), g: line(180, 102, 180, 140, 'dim'), h: line(66, 140, 294, 140, 'dim'), ...each('v', seq(3), i => line(66 + i * 114, 140, 66 + i * 114, 176, 'dim')), ...each('k', seq(3), i => tile(14 + i * 114, 176, 104, 46, ['Rice', 'Dish', 'Soup'][i], 'b', W)), t: text(204, 94, 'has', 'a') } },
    { say: 'Mentcare：[a:病历]由一个[b:病人]、几次[b:看诊]组成。', en: '[a:Patient record]: Patient + Consultations', draw: { a: tile(100, 30, 160, 46, 'Patient record', 'a', W), d: dia(130, 90, 'a'), d1: dia(230, 90, 'a'), g: line(130, 102, 90, 176, 'dim'), ga: line(230, 102, 270, 176, 'dim'), b: tile(24, 176, 130, 46, 'Patient', 'b', W), c: tile(204, 176, 130, 46, 'Consultation', 'b', W), n0: label(84, 160, '1', 'b', BIG), n1: label(286, 160, '1..*', 'b', BIG) } },
    { say: '聚合说“[a:有]”，继承说“[ok:是一种]”。', en: '[a:has / part of] vs [ok:is a]', draw: { ...pair('聚合 ◇', '继承 △', 'a', 'ok', { y: 40, h: 212 }), a: tile(24, 80, 134, 60, '套餐 有 汤', 'a', BIG), a1: label(91, 180, 'part-of', 'a', BIG), b: tile(202, 80, 134, 60, '汤 是一种 菜', 'ok', BIG), b1: label(269, 180, 'is a kind of', 'ok') } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['composed of,\nconsists of', '聚合', 'aggregation ◇', 'a'], ['inherits,\nis a kind of', '泛化、继承', 'generalization △', 'ok']], { w: 120 }) },
  ],
  after: 1, at: { 'q20.0': 0, 'q20.1': 1 },
};

const RL = (i, n, zh, tone, draw) => ({ [`rt${i}`]: text(8, 46 + i * 46, zh, tone, BIG), [`re${i}`]: text(66, 46 + i * 46, n, tone), ...draw(46 + i * 46) });
// 三角尖朝右
const rel = on => { const T = (i, t) => (on.includes(i) ? t : 'dim'), X = 190, Y = 336; return { ...RL(0, 'Association', '关联', T(0, 'a'), y => ({ r0: line(X, y, Y, y, T(0, 'a')) })), ...RL(1, 'Aggregation', '聚合', T(1, 'b'), y => ({ r1: line(X + 24, y, Y, y, T(1, 'b')), d1: dia(X + 12, y, T(1, 'b'), 12, 8) })), ...RL(2, 'Composition', '组合', T(2, 'bad'), y => ({ r2: line(X + 24, y, Y, y, T(2, 'bad')), d2: solid(X + 12, y, T(2, 'bad'), 12, 8) })), ...RL(3, 'Inheritance', '继承', T(3, 'ok'), y => ({ r3: line(X, y, Y - 14, y, T(3, 'ok')), d3: poly3(Y, y, T(3, 'ok')) })), ...RL(4, 'Realisation', '实现', T(4, 'l'), y => ({ r4: line(X, y, Y - 14, y, T(4, 'l'), { cls: 'dash' }), d4: poly3(Y, y, T(4, 'l')) })), ...RL(5, 'Dependency', '依赖', T(5, 'a'), y => dashed('r5', X, y, Y, y, T(5, 'a'))) }; };
const poly3 = (x, y, tone) => ({ k: 'poly', x, y, pts: [[0, 0], [-14, -8], [-14, 8]], tone });
export const n18 = {
  cover: [3, '176 24 176 268'],
  frames: [
    { say: '[a:关联]：只有一条[a:实线]。', en: '[a:association]: a solid line', draw: rel([0]) },
    { say: '菱形两种：[b:空心]是聚合，[bad:实心]是组合。', en: '[b:aggregation ◇], [bad:composition ◆]', draw: rel([1, 2]) },
    { say: '三角两种：[ok:实线]是继承，[l:虚线]是实现。', en: '[ok:inheritance], [l:realisation]', draw: rel([3, 4]) },
    { say: '6 种放一起。最后是虚线箭头：[a:依赖]。', en: 'six **types of relationship**', draw: rel([0, 1, 2, 3, 4, 5]) },
    { say: '[bad:组合]：整体没了，部分也没了。[b:聚合]：部分还在。', en: '[bad:composition] vs [b:aggregation]', draw: { ...pair('聚合 ◇', '组合 ◆', 'b', 'bad', { y: 36, h: 222 }), a: tile(24, 70, 134, 50, '小组解散', '', BIG), g: arrow(91, 124, 91, 150, 'dim'), a1: tile(24, 156, 134, 60, 'Raj 还在 ✓', 'b', W), b: tile(202, 70, 134, 50, '删掉订单', '', BIG), ga: arrow(269, 124, 269, 150, 'dim'), b1: tile(202, 156, 134, 60, '里面每一行\n也没了', 'bad', W) } },
  ],
  after: 3, at: { 'q21.0': 1, 'q21.1': 2 },
};

export const n19 = {
  cover: [2, '6 20 348 250'],
  frames: [
    { say: '一，类画成[a:三格]。只写名字，会扣分。', en: 'draw **three parts**', draw: { a: tile(24, 100, 120, 80, 'Order', 'bad', W), x: label(84, 212, '✕', 'bad', BIG), ...uml('b', 210, 84, 120, 'Order', ['date', 'price'], ['cancel ( )'], 'ok'), y: label(270, 212, '✓', 'ok', BIG) } },
    { say: '二，每条线两头，写[b:数量]。', en: 'write the [b:multiplicity]', draw: two('Student', 'Order', '1', '1..*', 'places', '两头都要有', '') },
    { say: '三，[ok:三角]指着父类。', en: 'the [ok:triangle] → superclass', draw: { a: tile(20, 40, 130, 44, 'Person', '', W), t: tri(85, 86, 'ok'), g: line(85, 99, 85, 180, 'ok'), b: tile(20, 180, 130, 44, 'Cook', '', W), y: label(85, 254, '✓', 'ok', BIG), c: tile(210, 40, 130, 44, 'Person', '', W), g1: line(275, 84, 275, 165, 'bad'), t1: { k: 'poly', x: 275, y: 178, pts: [[0, 0], [10, -13], [-10, -13]], tone: 'bad' }, d: tile(210, 180, 130, 44, 'Cook', '', W), x: label(275, 254, '✕ 反了', 'bad', BIG) } },
    { say: '四，[a:菱形]贴着整体。', en: 'the [a:diamond] → the whole', draw: { a: tile(14, 70, 100, 44, 'Meal', '', W), d: dia(130, 92, 'ok', 13, 9), g: line(144, 92, 230, 92, 'ok'), b: tile(230, 70, 100, 44, 'Soup', '', W), y: text(338, 97, '✓', 'ok', BIG), c: tile(14, 170, 100, 44, 'Meal', '', W), g1: line(114, 192, 202, 192, 'bad'), d1: dia(216, 192, 'bad', 13, 9), e: tile(230, 170, 100, 44, 'Soup', '', W), x: text(338, 197, '✕', 'bad', BIG) } },
    { say: '画完，照这 4 样查一遍。', en: '**check** your diagram', draw: { ...item(0, '三格都有', 'name, attributes, operations', 'a', { y: 50 }), ...item(1, '两头有数量', 'multiplicity', 'b', { y: 114 }), ...item(2, '三角指着父类', 'triangle → superclass', 'ok', { y: 178 }), ...item(3, '菱形贴着整体', 'diamond → whole', 'l', { y: 242 }) } },
  ],
  after: 4, at: { q22: 2 },
};
