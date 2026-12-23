// 第 7 章 ①：设计和实现。例子一直是食堂点餐系统
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, versus, lives, msg } from './parts.js';

// ---- 5 件事：从外到内 ----
const PART = ['点餐', '付款', '菜单'], px = i => 42 + i * 94;
const sys = (t = '点餐系统', tone) => ({ sys: box(30, 40, 300, 200, t, tone) });
const parts = tone => each('p', seq(3), i => box(px(i), 72, 88, 154, PART[i], tone));
const STAGE = [['环境和用法', 'context, modes of use', 'a'], ['架构', 'system architecture', 'l'], ['主要对象', 'principal system objects', 'b'], ['设计模型', 'design models', 'l'], ['接口', 'object interfaces', 'ok']];
const funnel = (tone = i => STAGE[i][2]) => ({
  ...each('f', seq(5), i => tile(14 + i * 13, 34 + i * 48, 156 - i * 26, 40, STAGE[i][0], tone(i), W)),
  ...each('n', seq(5), i => text(188, 45 + i * 48, `第 ${i + 1} 件`, tone(i) === 'dim' ? 'dim' : '', BIG)), ...each('e', seq(5), i => text(188, 64 + i * 48, STAGE[i][1], tone(i))),
});
export const n04 = {
  cover: [5, '-88 26 360 246'],
  frames: [
    { say: '第 1 件，先看[a:外面]：谁会用它，旁边有哪些系统。', en: 'define the [a:context] and **modes of use**', draw: { sys: box(116, 104, 128, 84, '点餐系统'), q: label(180, 156, '？', 'dim', BIG), u: disc(44, 146, 30, 'Aina', 'a'), k: tile(276, 62, 76, 40, '厨房', 'a', W), b: tile(276, 190, 76, 40, '银行', 'a', W), l0: arrow(78, 146, 112, 146, 'a'), l1: line(248, 124, 276, 96, 'a'), l2: line(248, 168, 276, 196, 'a') } },
    { say: '第 2 件，走进里面：系统分成哪[l:几大块]。', en: 'design the [l:system architecture]', draw: { ...sys(), ...parts('l') } },
    { say: '第 3 件，每一块里有哪些主要的[b:对象]。', en: 'identify the [b:principal system objects]', draw: { ...sys(), ...parts('dim'), o0: tile(54, 106, 64, 34, '学生', 'b', W), o1: tile(54, 168, 64, 34, '订单', 'b', W), o2: tile(148, 136, 64, 34, '付款单', 'b', W), o3: tile(242, 136, 64, 34, '菜', 'b', W) } },
    { say: '第 4 件，把对象的关系和来往[l:画成图]。', en: 'develop [l:design models]', draw: { o0: tile(24, 60, 76, 40, '学生', 'b', W), o1: tile(142, 60, 76, 40, '订单', 'b', W), o3: tile(260, 60, 76, 40, '菜', 'b', W), o2: tile(142, 190, 76, 40, '付款单', 'b', W), g0: line(100, 80, 142, 80, 'l'), g1: line(218, 80, 260, 80, 'l'), g2: line(180, 100, 180, 190, 'l'), t: text(194, 146, '谁和谁有关系', 'l') } },
    { say: '第 5 件，最后才定[ok:接口]：别人能叫它做什么。', en: 'specify [ok:object interfaces]', draw: { o1: box(180, 70, 156, 150, '订单', 'b'), i0: tile(166, 104, 120, 38, 'pay()', 'ok', D), i1: tile(166, 160, 120, 38, 'cancel()', 'ok', D), o2: tile(20, 104, 84, 38, '付款单', 'dim', W), o0: tile(20, 160, 84, 38, '学生', 'dim', W), a0: arrow(108, 123, 161, 123, 'ok'), a1: arrow(108, 179, 161, 179, 'ok') } },
    { say: '五件事从外到内：环境、架构、对象、模型、接口。', en: 'from the **outside** in', draw: funnel() },
    { say: '写代码、测试[bad:不在]这 5 件里。', en: '[bad:coding] and [bad:testing] are not in the list', draw: { ...each('f', seq(5), i => tile(14, 34 + i * 48, 156, 40, STAGE[i][0], 'dim', W)), x0: tile(220, 82, 120, 40, '写代码 coding ✕', 'bad', W), x1: tile(220, 154, 120, 40, '测试 testing ✕', 'bad', W), w: line(196, 30, 196, 268, 'dim') } },
  ],
  after: 5, at: { 'q07.0': 6, 'q07.1': 0, q08: 4 },
};

// ---- 环境模型、交互模型 ----
const AROUND = { bank: [14, 34, 100, 40, '银行'], kit: [246, 34, 100, 40, '厨房屏幕'], sms: [130, 226, 100, 40, '短信平台'] };
const around = tone => Object.fromEntries(Object.entries(AROUND).map(([k, v]) => [k, tile(...v, tone, W)]));
const mid = tone => ({ me: tile(120, 126, 120, 48, '点餐机', tone, W) });
const wires = tone => ({ w0: line(88, 74, 140, 126, tone), w1: line(272, 74, 220, 126, tone), w2: line(180, 174, 180, 226, tone) });
export const n06 = {
  cover: [1, '6 26 348 248'],
  frames: [
    { say: '食堂要装点餐机。它周围有哪些[a:别的系统]？', en: 'the **other systems** in the environment', draw: { ...mid('l'), ...around('a') } },
    { say: '把它们画出来、连起来，就是[a:环境模型]。', en: '[a:system context model]', draw: { ...mid('l'), ...around('a'), ...wires('a') } },
    { say: '线上还写有几个。**1..n** 是一个到很多个。', en: '**1..n**: one or many', draw: { ...mid('l'), ...around('a'), ...wires('dim'), m0: label(94, 96, '1', 'a', BIG), m1: label(268, 96, '1', 'a', BIG), m2: label(194, 210, '1', 'a', BIG), m3: text(248, 152, '1..n', 'l', BIG), m4: text(248, 172, '很多台点餐机', 'l') } },
    { say: '它只说**有谁**，不说先做什么。所以是[a:结构]模型。', en: 'a [a:structural] model', draw: { ...mid(''), ...around('a'), ...wires('a'), t: text(252, 152, '有谁 ✓', 'a', BIG), t2: text(252, 174, '先后 ✕', 'dim', BIG) } },
    { say: '换个问题：Aina 点一份饭时，它们[b:怎么来往]？', en: 'how the system **interacts**, as it is **used**', draw: { ...mid('l'), bank: tile(14, 34, 100, 40, '银行', '', W), kit: tile(246, 34, 100, 40, '厨房屏幕', '', W), u: disc(38, 150, 28, 'Aina', ''), a0: arrow(70, 150, 116, 150, 'b'), t0: label(93, 138, '1 点餐', 'b'), a1: arrow(144, 122, 98, 78, 'b', { wait: 400 }), t1: text(128, 92, '2 扣钱', 'b', { wait: 400 }), a2: arrow(216, 122, 262, 78, 'b', { wait: 800 }), t2: label(212, 92, '3 做饭', 'b', { wait: 800 }) } },
    { say: '这叫[b:交互模型]。有先后、有动作，是[b:动态]模型。', en: '[b:interaction model]: a [b:dynamic] model', draw: { ...lives(['Aina', '点餐机', '银行', '厨房'], { y: 34, h: 196, w: 78, tone: ['', 'l'] }), ...msg(0, 0, 1, 4, 100, '1 点餐', 'b'), ...msg(1, 1, 2, 4, 150, '2 扣钱', 'b', 300), ...msg(2, 1, 3, 4, 206, '3 做饭', 'b', 600, 1.5) } },
    { say: '看词认：说**有哪些系统**，还是说**怎么来往**。', en: 'match the **words** to the model', draw: cue([['other systems', '环境模型 → 结构', 'context → structural', 'a'], ['interacts,\nas it is used', '交互模型 → 动态', 'interaction → dynamic', 'b']], { w: 128 }) },
  ],
  after: 6, at: { 'q10.0': 3, 'q10.1': 5, q11: 5 },
};

// ---- 找对象类的 4 种方法 ----
const SAY = [['学生', 14, 60, 60], ['用', 78, 60, 34], ['手机', 116, 60, 60], ['点', 180, 60, 34], ['饭', 218, 60, 60], ['厨房', 14, 104, 60], ['看到', 78, 104, 50], ['订单', 132, 104, 60], ['就开始做', 196, 104, 84]], NOUN = [0, 2, 4, 5, 7];
const words = on => each('w', seq(9), i => tile(SAY[i][1], SAY[i][2], SAY[i][3], 34, SAY[i][0], on && NOUN.includes(i) ? 'a' : on ? 'dim' : '', W));
export const n10 = {
  cover: [1, '6 44 348 186'],
  frames: [
    { say: '要写点餐系统，该有哪些对象？先看[a:文字描述]。', en: 'a [a:natural language description]', draw: { ...words(false), t: text(14, 40, '老师写的说明：', 'dim') } },
    { say: '**语法法**：把句子里的[a:词]圈出来，当作对象。', en: '[a:grammatical approach]', draw: { ...words(true), g: arrow(180, 146, 180, 176, 'a'), ...each('o', seq(5), i => tile(14 + i * 68, 184, 60, 36, SAY[NOUN[i]][0], 'a', { ...W, from: { x: SAY[NOUN[i]][1], y: SAY[NOUN[i]][2] } })) } },
    { say: '**实物**：去食堂走一圈，[l:摸得着]的东西都算。', en: '[l:tangible things] in the **application domain**', draw: { r: box(20, 50, 320, 180, '食堂', 'dim'), ...each('i', seq(4), i => tile(50 + (i % 2) * 140, 88 + (i >> 1) * 70, 120, 48, ['餐盘', '取餐柜', '打印机', '桌子'][i], 'l', W)) } },
    { say: '**行为法**：看[b:谁]参与了什么行为，把他当作对象。', en: '[b:behavioural approach]: who **takes part**', draw: { ...each('u', seq(3), i => disc(66, 64 + i * 80, 30, ['学生', '厨师', '店员'][i], 'b')), ...each('g', seq(3), i => arrow(102, 64 + i * 80, 196, 64 + i * 80, 'dim', { wait: i * 160 })), ...each('v', seq(3), i => tile(204, 44 + i * 80, 120, 40, ['点餐', '做饭', '退钱'][i], '', W)) } },
    { say: '**场景分析**：一个场景一个场景看，连[ok:属性]和[ok:方法]也找出来。', en: '[ok:scenario-based]: objects, **attributes**, **methods**', draw: { s: tile(10, 104, 126, 92, '场景：\nAina 点错了，\n要退掉一份饭', '', W), g: arrow(142, 150, 170, 150, 'ok'), o: tile(178, 60, 100, 34, '订单', 'ok', W), a: tile(178, 98, 100, 56, '号码\n金额', '', W), m: tile(178, 158, 100, 56, 'pay()\ncancel()', '', D), to: text(288, 78, '对象', 'ok'), ta: text(288, 127, '属性', 'ok'), tm: text(288, 187, '方法', 'ok') } },
    { say: '最容易混：给你[a:一段话]，还是给你[l:一堆东西]？', en: '[a:description] or [l:tangible things]?', draw: { a: tile(20, 70, 150, 72, '“学生用手机点饭，\n厨房看到订单……”', 'a', W), at: label(95, 176, '语法法', 'a', BIG), ae: label(95, 198, 'grammatical', 'a'), ...each('i', seq(3), i => tile(196 + i * 50, 70, 44, 72, ['餐\n盘', '桌\n子', '打\n印\n机'][i], 'l', W)), bt: label(268, 176, '实物', 'l', BIG), be: label(268, 198, 'tangible things', 'l'), m: line(183, 56, 183, 210, 'dim') } },
    { say: '四种方法，看词认。', en: 'match the **words** to the approach', draw: cue([['written\ndescription', '语法法', 'grammatical approach', 'a'], ['real items', '实物', 'tangible things', 'l'], ['who takes part\nin a behaviour', '行为法', 'behavioural approach', 'b'], ['for each scenario', '场景分析', 'scenario-based analysis', 'ok']], { w: 128 }) },
  ],
  after: 6, at: { 'q17.0': 1, 'q17.1': 2, 'q17.2': 3 },
};

// ---- 结构模型、动态模型 ----
const three = (tone = 'a', y = 110) => ({ c0: tile(16, y, 88, 44, '学生', tone, W), c1: tile(136, y, 88, 44, '订单', tone, W), c2: tile(256, y, 88, 44, '菜', tone, W), r0: line(104, y + 22, 136, y + 22, tone), r1: line(224, y + 22, 256, y + 22, tone) });
const ORDER = ['学生', '订单', '厨房'];
export const n12 = {
  cover: [2, '6 24 348 224'],
  frames: [
    { say: '第一种图：有哪些[a:类]，它们是什么[a:关系]。', en: '**object classes** and **relationships**', draw: { ...three(), t0: label(120, 96, '下单', 'a'), t1: label(240, 96, '包含', 'a') } },
    { say: '早上看、晚上看，它都一样。这是[a:结构模型]，讲静态。', en: '[a:structural model]: the **static structure**', draw: { ...three(), a: label(60, 66, '早上 8 点', 'dim'), b: label(300, 66, '晚上 8 点', 'dim'), g: line(96, 62, 262, 62, 'dim'), s: label(180, 200, '一直是这个样子', 'a', BIG) } },
    { say: '第二种图：对象之间[b:先做什么、再做什么]。', en: '**interactions** between objects', draw: { ...lives(ORDER, { y: 34, h: 176 }), ...msg(0, 0, 1, 3, 100, '1 下单', 'b'), ...msg(1, 1, 2, 3, 146, '2 通知', 'b', 300), ...msg(2, 2, 1, 3, 192, '3 做好了', 'b', 600) } },
    { say: '有来有往、有先后。这是[b:动态模型]。', en: '[b:dynamic model]: the **dynamic interactions**', draw: { ...lives(ORDER, { y: 34, h: 176, tone: ['b', 'b', 'b'] }), ...msg(0, 0, 1, 3, 100, '1 下单', 'b'), ...msg(1, 1, 2, 3, 146, '2 通知', 'b'), ...msg(2, 2, 1, 3, 192, '3 做好了', 'b'), tm: arrow(18, 78, 18, 226, 'l'), tt: text(26, 220, '时间', 'l') } },
    { say: '判断办法：图里有没有“[b:先后]”和“[b:变化]”？', en: 'any **order** or **change** in the diagram?', draw: { q: tile(90, 40, 180, 44, '有先后、有变化吗？', 'l', W), g0: arrow(140, 88, 92, 134, 'dim'), g1: arrow(220, 88, 268, 134, 'dim'), y0: text(82, 112, '没有', 'dim'), y1: text(256, 112, '有', 'dim'), s: tile(24, 140, 136, 52, '结构 structural', 'a', W), d: tile(200, 140, 136, 52, '动态 dynamic', 'b', W) } },
    { say: '所以[a:类图]是结构，[b:时序图、状态图]是动态。', en: '[a:class] → static; [b:sequence, state] → dynamic', draw: { s: tile(24, 60, 136, 44, '结构 structural', 'a', W), d: tile(200, 60, 136, 44, '动态 dynamic', 'b', W), a0: tile(24, 128, 136, 44, '类图\nclass diagram', '', W), b0: tile(200, 128, 136, 44, '时序图\nsequence diagram', '', W), b1: tile(200, 184, 136, 44, '状态图\nstate diagram', '', W), m: line(180, 52, 180, 236, 'dim') } },
  ],
  after: 5, at: { 'q19.0': 1, 'q19.1': 5, q20: 3 },
};

// ---- 三种主要的设计模型 ----
const OBJ = ['学生', '订单', '菜', '价钱', '付款单', '银行卡'], heap = [[30, 60], [226, 176], [130, 118], [30, 176], [226, 60], [130, 218]], home = [[24, 92], [24, 148], [140, 92], [140, 148], [256, 92], [256, 148]];
const state = (on, tone = 'l') => each('s', seq(3), i => tile(10 + i * 124, 120, 92, 52, ['已下单\nOrdered', '在做\nCooking', '可以取\nReady'][i], on === i || on === null ? tone : 'dim', W));
const event = on => ({ ...each('g', seq(2), i => arrow(104 + i * 124, 146, 131 + i * 124, 146, on === i || on === null ? 'b' : 'dim')), ...each('ev', seq(2), i => label(118 + i * 124, 104, ['start()', 'finish()'][i], on === i || on === null ? 'b' : 'dim')) });
export const n13 = {
  cover: [1, '6 56 348 154'],
  frames: [
    { say: '对象一多就乱。哪几个是一伙的？', en: 'many **objects** in one design', draw: each('o', seq(6), i => tile(...heap[i], 80, 38, OBJ[i], '', W)) },
    { say: '**子系统模型**：按逻辑把它们[a:分成一组一组]。', en: '**subsystem model**: [a:logical groupings]', draw: { ...each('b', seq(3), i => box(12 + i * 116, 64, 104, 138, ['点餐', '菜单', '付款'][i], 'a')), ...each('o', seq(6), i => tile(...home[i], 80, 38, OBJ[i], '', W)) } },
    { say: '**时序模型**：对象之间，按什么[b:先后]来往。', en: '**sequence model**: the [b:order] of interactions', draw: { ...lives(ORDER, { y: 34, h: 176 }), ...msg(0, 0, 1, 3, 100, '1 下单', 'b'), ...msg(1, 1, 2, 3, 146, '2 通知', 'b', 300), ...msg(2, 2, 1, 3, 192, '3 做好了', 'b', 600) } },
    { say: '**状态机模型**：盯住[l:一张订单]，看它怎么变。', en: '**state machine model**: how one object [l:changes state]', draw: { ...state(0), ...event(-1), t: label(180, 60, '同一张订单', 'l', BIG) } },
    { say: '来一个[b:事件]，它就换一个[l:状态]。', en: 'each [b:event] **changes** the [l:state]', draw: { ...state(1), ...event(0), t: label(180, 60, '同一张订单', 'l', BIG), v: label(118, 86, '事件', 'b'), z: label(180, 194, '现在的状态', 'l') } },
    { say: '别混：时序看[b:很多个]对象，状态机看[l:一个]对象。', en: '**sequence**: [b:many objects]; **state machine**: [l:one]', draw: { a: tile(20, 60, 144, 40, '时序 sequence', 'b', W), ...each('x', seq(3), i => disc(44 + i * 48, 144, 18, '', 'b')), xa: arrow(62, 144, 72, 144, 'b'), xb: arrow(110, 144, 120, 144, 'b'), at: label(92, 196, '很多个对象来往', 'b', BIG), b: tile(196, 60, 144, 40, '状态机 state machine', 'l', W), y: disc(268, 144, 18, '', 'l'), bt: label(268, 196, '一个对象在变', 'l', BIG), m: line(180, 52, 180, 212, 'dim') } },
    { say: '另外还有三种，名字认得就行。', en: '**use-case**, **aggregation**, **generalisation** models', draw: each('z', seq(3), i => tile(50, 54 + i * 68, 260, 50, ['用例模型\nuse-case model', '聚合模型\naggregation model', '泛化模型\ngeneralisation model'][i], '', W)) },
    { say: '三种主要的，看词认。', en: 'match the **words** to the model', draw: cue([['logical\ngroupings', '子系统模型（结构）', 'subsystem model', 'a'], ['the order of\ninteractions', '时序模型（动态）', 'sequence model', 'b'], ['one object\nchanges state', '状态机模型（动态）', 'state machine model']], { w: 128 }) },
  ],
  after: 7, at: { 'q21.0': 4, 'q21.1': 1 },
};

// ---- 设计，实现 ----
const zig = (x, y, on = true) => ({ ...each('sq', seq(6), i => tile(x + i * 54, y + (i % 2) * 48, 48, 40, i % 2 ? '写' : '设计', on ? (i % 2 ? 'b' : 'a') : 'dim', { ...W, wait: i * 160 })) });
export const n01 = {
  cover: [0, '4 20 352 224'],
  frames: [
    { say: '学生想用手机点饭。先[a:设计]：分成哪几块，怎么连。', en: '[a:design]: **components and their relationships**', draw: { n: tile(110, 28, 140, 44, '想用手机点饭', '', W), g: arrow(180, 76, 180, 102, 'dim'), b: box(16, 108, 328, 128, '设计', 'a'), ...each('k', seq(3), i => tile(34 + i * 106, 148, 80, 50, ['点餐', '付款', '厨房'][i], 'a', { ...W, wait: i * 200 })), ...each('l', seq(2), i => line(114 + i * 106, 173, 140 + i * 106, 173, 'a')) } },
    { say: '再[b:实现]：把设计[b:变成程序]。', en: '[b:implementation]: **realizing the design as a program**', draw: { a: box(10, 60, 124, 160, '设计', 'a'), ...each('k', seq(3), i => tile(26, 90 + i * 42, 92, 34, ['点餐', '付款', '厨房'][i], 'a', W)), g: arrow(142, 140, 174, 140, 'b'), p: box(182, 60, 168, 160, '程序', 'b'), ...each('c', seq(3), i => tile(194, 90 + i * 42, 144, 34, ['order(food)', 'pay(total)', 'cook(order)'][i], 'b', { ...D, wait: 200 + i * 200 })) } },
    { say: '这个阶段做完，要有一个[ok:能运行]的系统。', en: 'an [ok:executable] software system', draw: { p: tile(14, 100, 96, 70, '程序', 'b', BIG), g: arrow(118, 135, 152, 135, 'ok'), b: box(162, 46, 184, 178, '手机上，真的能用', 'ok'), ...each('s', seq(3), i => tile(178, 78 + i * 46, 152, 38, ['选：鸡饭 1 份', '付款 ✓', '取餐号 27'][i], 'ok', { ...W, wait: 200 + i * 250 })) } },
    { say: '两件事[l:交错着做]：设计一点，写一点，再设计一点。', en: 'the two are always [l:inter-leaved]', draw: { ...zig(20, 88), ax: arrow(20, 200, 340, 200, 'dim'), t: label(180, 222, '时间', 'dim') } },
    { say: '[bad:不是]全部设计完，才开始写。', en: 'not one after the other', draw: { a: tile(20, 52, 156, 44, '全部设计完', 'dim', W), b: tile(184, 52, 128, 44, '全部写完', 'dim', W), x: label(334, 80, '✕', 'bad', BIG), l: line(20, 122, 340, 122, 'dim'), ...zig(20, 144), v: label(352, 200, '✓', 'ok', BIG) } },
    { say: '看词认说的是哪一件。', en: 'match the **words**', draw: cue([['components,\nrelationships', '设计', 'software design', 'a'], ['realize as\na program', '实现', 'implementation', 'b'], ['executable', '能运行的', 'you can run it', 'ok'], ['inter-leaved', '交错着做', 'not one after the other', 'l']], { w: 126 }) },
  ],
  after: 5, at: { 'q01.0': 1, 'q01.1': 0, 'q02.0': 3, 'q03.0': 2 },
};

// ---- 自己做，还是买现成的 ----
export const n02 = {
  cover: [1, '4 76 352 130'],
  frames: [
    { say: '食堂要一个点餐系统：[a:自己写]，还是[b:买现成的]？', en: '**build**, or **buy** an [b:off-the-shelf] system (**COTS**)', draw: { s: tile(105, 40, 150, 46, '食堂要点餐系统', '', W), g0: arrow(144, 92, 98, 136, 'dim'), g1: arrow(216, 92, 262, 136, 'dim'), a: tile(24, 142, 140, 58, '自己写', 'a', BIG), b: tile(196, 142, 140, 58, '买现成的', 'b', BIG), bt: label(266, 222, 'COTS', 'b', BIG) } },
    { say: '买来的，先[b:改一改]，改成食堂要的样子。', en: '[b:adapt and tailor] it to what the users need', draw: { a: box(12, 84, 140, 114, '买来的样子', 'dim'), ...each('k', seq(2), i => tile(26, 112 + i * 40, 112, 32, ['名字：某某店', '语言：英文'][i], 'dim', W)), g: arrow(160, 141, 198, 141, 'b'), gt: label(179, 128, '改', 'b', BIG), b: box(206, 84, 142, 114, '食堂的样子', 'b'), ...each('n', seq(2), i => tile(220, 112 + i * 40, 114, 32, ['名字：食堂', '语言：三种'][i], 'b', { ...W, wait: 300 + i * 250 })) } },
    { say: '这样可能[ok:更便宜、更快]。', en: 'it can be **cheaper** and **faster**', draw: { t0: text(14, 80, '自己写', 'a', BIG), a: tile(14, 90, 320, 42, '6 个月，9000 块', 'a', W), t1: text(14, 170, '买来改', 'b', BIG), b: tile(14, 180, 90, 42, '1 个月\n2000 块', 'b', { ...W, wait: 300 }), ok: text(118, 206, '便宜，又快 ✓', 'ok', BIG) } },
    { say: '买现成的，[bad:不等于]不用设计。', en: 'you still have **design** work to do', draw: { t0: tile(14, 62, 90, 48, '买来', 'b', BIG), g0: arrow(110, 86, 226, 86, 'dim'), x: label(168, 76, '不用设计 ✕', 'bad'), e0: tile(234, 62, 104, 48, '直接用', 'dim', BIG), l: line(14, 138, 338, 138, 'dim'), t1: tile(14, 166, 90, 48, '买来', 'b', BIG), g1: arrow(110, 190, 130, 190, 'dim'), d: tile(136, 166, 72, 48, '设计', 'l', BIG), g2: arrow(212, 190, 228, 190, 'dim'), e1: tile(234, 166, 104, 48, '再用 ✓', 'ok', BIG) } },
    { say: '设计的重点变了：怎么用好它的[l:配置功能]。', en: 'how to use its [l:configuration features]', draw: { b: box(30, 44, 300, 184, '设置', 'l'), ...each('n', seq(3), i => text(48, 98 + i * 50, ['学生怎么付钱', '什么时候关门', '打不打小票'][i], '', BIG)), ...each('v', seq(3), i => tile(196, 76 + i * 50, 118, 36, ['刷学生卡', '晚上 8 点', '不打'][i], 'l', { ...W, wait: i * 250 })) } },
    { say: '看词认说的是什么。', en: '**off-the-shelf** and **configuration**', draw: cue([['buy, adapt,\ntailor', '现成系统', 'off-the-shelf (COTS)', 'b'], ['configuration\nfeatures', '买来以后，设计的重点', 'how to meet the needs', 'l']], { w: 126 }) },
  ],
  after: 5, at: { 'q04.0': 4, 'q05.0': 0 },
};

// ---- 面向对象设计：什么时候值得 ----
const TEAM = [['点餐组', 14, 46], ['付款组', 252, 46], ['厨房组', 133, 214]];
const teams = tone => each('t', seq(3), i => tile(TEAM[i][1], TEAM[i][2], 94, 44, TEAM[i][0], tone, W));
export const n03 = {
  cover: [3, '8 38 344 226'],
  frames: [
    { say: '面向对象设计，要做[l:很多模型]。画和改，都很花工夫。', en: 'many **system models**: a lot of **effort**', draw: { ...each('m', seq(6), i => tile(24 + (i % 3) * 108, 66 + Math.floor(i / 3) * 76, 96, 60, ['环境图', '类图', '时序图', '状态图', '用例图', '子系统图'][i], 'l', { ...W, wait: i * 150 })), t: label(180, 236, '改一处，好几张都要跟着改', 'dim', BIG) } },
    { say: '[a:小系统]：为它画一大堆图，[bad:可能不划算]。', en: '[a:small systems]: may not be **cost-effective**', draw: { r: disc(56, 120, 34, 'Raj', 'a'), rt: label(56, 180, '一个人写', 'a', BIG), l: line(120, 60, 120, 220, 'dim'), t0: text(136, 86, '写程序', '', BIG), a: tile(136, 96, 74, 34, '3 天', 'a', W), t1: text(136, 162, '画图', '', BIG), b: tile(136, 172, 200, 34, '8 天', 'bad', { ...W, wait: 300 }) } },
    { say: '[b:大系统]：由[b:不同小组]一起做。', en: '[b:large systems]: developed by **different groups**', draw: { ...teams('b'), s: tile(114, 118, 132, 62, '全校的点餐系统', '', W), g0: line(92, 92, 128, 116, 'b'), g1: line(268, 92, 232, 116, 'b'), g2: line(180, 212, 180, 182, 'b') } },
    { say: '大家看[ok:同一张图]，才说得到一起。所以值得画。', en: 'design models: a [ok:communication mechanism]', draw: { ...teams('b'), s: box(114, 104, 132, 88, '设计模型', 'ok'), ...each('k', seq(2), i => tile(124 + i * 62, 132, 50, 34, ['学生', '订单'][i], 'ok', W)), kl: line(174, 149, 186, 149, 'ok'), g0: arrow(92, 92, 118, 106, 'b'), g1: arrow(268, 92, 242, 106, 'b'), g2: arrow(180, 212, 180, 196, 'b') } },
    { say: '题目问大系统为什么要画？答[ok:沟通]。', en: 'the key word is [ok:communication]', draw: { ...each('k', seq(3), i => tile(30, 56 + i * 64, 220, 48, ['方便各组沟通', '省钱', '跑得更快'][i], i ? 'dim' : 'ok', BIG)), ...each('v', seq(3), i => label(290, 85 + i * 64, i ? '✕' : '✓', i ? 'bad' : 'ok', BIG)) } },
    { say: '小的可能不划算，大的值得。', en: '**small** or **large**?', draw: cue([['small systems', '可能不划算', 'may not be cost-effective', 'a'], ['large systems,\ndifferent groups', '值得：方便沟通', 'communication mechanism', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q06.0': 3, 'q06.1': 1 },
};

// ---- 为什么先看系统的环境 ----
const OUT = [['学生的手机', 128, 14], ['厨房屏幕', 4, 226], ['短信平台', 252, 226]];
const outs = tone => each('o', seq(3), i => tile(OUT[i][1], OUT[i][2], 104, 40, OUT[i][0], tone, W));
const joins = tone => ({ j0: line(180, 56, 180, 88, tone), j1: line(70, 224, 110, 190, tone), j2: line(290, 224, 250, 190, tone) });
export const n05 = {
  cover: [1, '2 10 356 260'],
  frames: [
    { say: '先看[a:外面]：谁会和点餐系统来往？', en: 'the software and its [a:external environment]', draw: { ...outs('a'), ...joins('a'), s: tile(100, 90, 160, 98, '点餐系统', '', BIG) } },
    { say: '弄清了，才知道[l:里面怎么安排]，好和外面通信。', en: '**how to structure** the system to [l:communicate]', draw: { ...outs('a'), ...joins('a'), s: box(76, 90, 208, 98, '点餐系统', 'l'), i0: tile(140, 112, 80, 30, '收订单', 'l', W), i1: tile(86, 150, 88, 30, '通知厨房', 'l', { ...W, wait: 200 }), i2: tile(186, 150, 88, 30, '发短信', 'l', { ...W, wait: 400 }) } },
    { say: '还要画一条线，分清里外。这就是[b:边界]。', en: '[b:establish the boundaries] of the system', draw: { b: box(24, 44, 190, 196, '我们的系统', 'b'), ...each('k', seq(3), i => tile(44, 78 + i * 50, 150, 38, ['看菜单', '下单', '算总价'][i], '', W)), ...each('u', seq(2), i => tile(238, 104 + i * 54, 110, 38, ['发短信', '管学生名单'][i], 'dim', W)), t: label(293, 88, '外面', 'dim', BIG) } },
    { say: '线里面的[b:自己做]，外面的由[a:别的系统]做。', en: '[b:your system] | [a:other associated systems]', draw: { b: box(14, 52, 156, 170, '自己做', 'b'), ...each('k', seq(3), i => tile(28, 82 + i * 45, 128, 36, ['看菜单', '下单', '算总价'][i], 'b', W)), a: box(190, 52, 156, 170, '别的系统做', 'a'), a0: tile(204, 82, 128, 48, '短信平台：\n发短信', 'a', W), a1: tile(204, 146, 128, 48, '学生处的系统：\n管学生名单', 'a', W) } },
    { say: '题目问“这个功能[b:归谁]”，答的就是边界。', en: 'in our system, or in another one? → [b:boundaries]', draw: { q: tile(90, 40, 180, 48, '积分功能，归谁做？', '', W), g0: arrow(146, 94, 100, 138, 'dim'), g1: arrow(214, 94, 260, 138, 'dim'), a: tile(24, 144, 142, 50, '我们的系统', 'b', W), b: tile(194, 144, 142, 50, '别的系统', 'a', W), t: label(180, 230, '定的是边界 boundaries', 'b', BIG) } },
    { say: '先看外面，能定下两件事。', en: 'why **understand the context** first', draw: cue([['structure,\ncommunicate', '里面怎么安排', 'how to structure it', 'l'], ['which features,\nwhich system', '边界在哪', 'system boundaries', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q09.0': 4 },
};

// ---- 架构设计 ----
const SUB = ['Fault\nmanager', 'Configuration\nmanager', 'Power\nmanager', 'Communications', 'Data\ncollection', 'Instruments'];
const sx = i => 8 + (i % 3) * 118, bus = (on, tone = 'l') => ({ ...each('u', seq(6), i => tile(sx(i), i < 3 ? 50 : 196, 108, 46, SUB[i], on.includes(i) ? tone : 'dim', W)), ...each('v', seq(6), i => line(sx(i) + 54, i < 3 ? 96 : 196, sx(i) + 54, i < 3 ? 134 : 158, 'dim')), bar: tile(8, 134, 344, 24, 'Communication link', 'a', W) });
export const n08 = {
  cover: [3, '4 44 352 204'],
  frames: [
    { say: '看完外面，再找里面的[l:主要部件]，和它们怎么来往。', en: '**major components** and their [l:interactions]', draw: { ...each('k', seq(4), i => tile([24, 236, 24, 236][i], [62, 62, 178, 178][i], 100, 52, ['菜单', '点餐', '付款', '厨房'][i], 'l', { ...BIG, wait: i * 150 })), g0: line(124, 88, 236, 88, 'dim'), g1: line(236, 114, 124, 178, 'dim'), g2: line(286, 114, 286, 178, 'dim'), t0: label(180, 78, '有哪些菜', 'dim'), t2: text(296, 150, '新订单', 'dim') } },
    { say: '再用一种[a:架构模式]来组织，比如[a:分层]。', en: '[a:architectural pattern]: **layered**', draw: { ...each('k', seq(3), i => tile(50, 56 + i * 66, 260, 48, ['屏幕：给人看、给人按', '规矩：算总价、排队', '数据：存菜单、存订单'][i], 'a', { ...W, wait: i * 200 })), ...each('g', seq(2), i => arrow(180, 106 + i * 66, 180, 119 + i * 66, 'dim')) } },
    { say: '或者[b:客户端–服务器]：手机来问，服务器来答。', en: '[b:client-server]', draw: { ...each('k', seq(3), i => tile(16, 60 + i * 60, 96, 42, ['Aina 的手机', 'Raj 的手机', '厨房屏幕'][i], '', W)), ...each('g', seq(3), i => arrow(118, 81 + i * 60, 220, [124, 141, 158][i], 'b', { wait: i * 200 })), s: tile(228, 104, 116, 74, '服务器', 'b', BIG), t0: label(64, 246, 'client', '', BIG), t1: label(286, 246, 'server', 'b', BIG) } },
    { say: '课件的气象站：6 个[l:子系统]，都接在[a:同一条线]上。', en: 'six [l:subsystems], one [a:Communication link]', draw: bus(seq(6)) },
    { say: '有事就往线上[b:广播]，要用的自己听。不是一对一。', en: 'they [b:broadcast] messages on a common link', draw: { ...bus([2], 'b'), m: arrow(298, 98, 298, 132, 'b'), ...each('w', [3, 4, 5], (i, j) => arrow(sx(i) + 54, 160, sx(i) + 54, 193, 'b', { wait: 400 + j * 100 })), ...each('x', [0, 1], (i, j) => arrow(sx(i) + 54, 132, sx(i) + 54, 99, 'b', { wait: 400 + j * 100 })), t: label(180, 32, '发一次，大家都听得到', 'b', BIG) } },
    { say: '走进 Data collection：收、[l:装数据]、发。', en: '**Receiver → [l:WeatherData] → Transmitter**', draw: { b: box(8, 74, 344, 128, 'Data collection', 'dim'), ...each('k', seq(3), i => tile(18 + i * 113, 112, 98, 56, ['Receiver\n收', 'WeatherData\n装数据', 'Transmitter\n发'][i], i === 1 ? 'l' : '', { ...W, wait: i * 200 })), ...each('g', seq(2), i => arrow(118 + i * 113, 140, 129 + i * 113, 140, 'l')) } },
    { say: '看词认说的是什么。', en: 'match the **words**', draw: cue([['layered,\nclient-server', '架构模式', 'architectural pattern', 'a'], ['broadcast', '发给同一条线', 'on a common link', 'b'], ['WeatherData', '站在中间', 'between the other two', 'l']], { w: 126 }) },
  ],
  after: 6, at: { 'q14.0': 4, 'q14.1': 5 },
};

// ---- 找出对象类 ----
const TRY = [['学生', '手机', '时间'], ['学生', '订单', '时间'], ['学生', '订单', '菜']], GOOD = [[1, 0, 0], [1, 1, 0], [1, 1, 1]];
const tries = n => ({ ...each('n', seq(n), r => text(14, 91 + r * 62, `第 ${r + 1} 遍`, '', BIG)), ...Object.assign({}, ...seq(n).map(r => each(`t${r}`, seq(3), i => tile(84 + i * 88, 66 + r * 62, 80, 42, `${TRY[r][i]} ${GOOD[r][i] ? '✓' : '✕'}`, GOOD[r][i] ? 'ok' : 'bad', { ...W, wait: r === n - 1 ? i * 200 : 0 })))) });
export const n09 = {
  cover: [2, '8 58 344 180'],
  frames: [
    { say: '找[l:对象类]很难：[bad:没有万能公式]。', en: 'there is **no magic formula**', draw: { a: tile(14, 104, 96, 64, '一段需求', '', W), g: arrow(116, 136, 134, 136, 'dim'), f: tile(140, 104, 84, 64, '公式？', 'bad', BIG), x: label(182, 196, '没有这种东西 ✕', 'bad', BIG), g1: arrow(230, 136, 248, 136, 'dim'), b: tile(254, 104, 96, 64, '全部的类', 'dim', W) } },
    { say: '第一遍，很难就找对。', en: 'the **first attempt** is rarely right', draw: tries(1) },
    { say: '看看哪里不对，再来一遍。这叫[b:迭代]。', en: 'an [b:iterative] process', draw: tries(3) },
    { say: '靠的是人：[a:技能]、[a:经验]、[a:领域知识]。', en: '[a:skill], [a:experience], [a:domain knowledge]', draw: { r: disc(56, 142, 38, 'Raj', 'a'), ...each('g', seq(3), i => arrow(98, [128, 142, 156][i], 132, [88, 142, 196][i], 'a')), ...each('k', seq(3), i => tile(140, 64 + i * 54, 204, 46, ['技能：会画类图', '经验：做过 5 个系统', '领域知识：懂食堂怎么卖饭'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '选项说“有固定公式”“一次就找对”，都[bad:错]。', en: '**iterative**: repeat and improve', draw: { ...each('k', seq(3), i => tile(24, 56 + i * 64, 236, 48, ['有固定的公式', '一次就能找对', '反复做好几遍'][i], i === 2 ? 'ok' : 'bad', BIG)), ...each('v', seq(3), i => label(300, 85 + i * 64, i === 2 ? '✓' : '✕', i === 2 ? 'ok' : 'bad', BIG)) } },
  ],
  after: 4, at: { 'q15.0': 4, 'q16.0': 2 },
};

// ---- 子系统模型用“包”来画 ----
// 包：一个框，左上角一个小标签
const pkg = (k, x, y, w, h, name, tone, tw = 64) => ({ [`tab${k}`]: tile(x, y, tw, 22, name, tone, W), [`pk${k}`]: box(x, y + 22, w, h, '', tone) });
const CLS = ['订单', '菜', '付款单', '学生卡', '取餐号', '屏幕'], scat = [[20, 56], [240, 168], [132, 116], [244, 60], [24, 176], [130, 212]], sort = [[24, 104], [24, 156], [142, 104], [142, 156], [260, 104], [260, 156]];
const cls = (at, tone) => each('c', seq(6), i => tile(...at[i], 78, 38, CLS[i], tone(i), W));
export const n14 = {
  cover: [1, '6 58 348 162'],
  frames: [
    { say: '点餐系统里，类越来越多。哪几个是一伙的？', en: 'which objects are **logically related**?', draw: cls(scat, () => '') },
    { say: '把[b:逻辑上相关]的放一起：分成 3 组。', en: 'a **subsystem model**: [b:logically related] groups', draw: { ...cls(sort, i => ['a', 'b', 'ok'][Math.floor(i / 2)]), ...each('pp', seq(3), i => box(14 + i * 118, 84, 98, 124, '', ['a', 'b', 'ok'][i])), ...each('pt', seq(3), i => tile(14 + i * 118, 62, 50, 22, ['点餐', '付款', '取餐'][i], ['a', 'b', 'ok'][i], W)) } },
    { say: '这个带小标签的框，在 UML 里叫[b:包]。', en: 'a UML [b:package]', draw: { ...pkg('x', 90, 58, 180, 130, '点餐', 'b', 76), c0: tile(110, 118, 64, 42, '订单', '', W), c1: tile(186, 118, 64, 42, '菜', '', W), l0: line(56, 70, 86, 70, 'dim'), t0: text(12, 74, '小标签', 'dim'), t1: label(180, 238, '包 package', 'b', BIG) } },
    { say: '包是用来[b:装东西]的：一组东西，装在里面。', en: 'an [b:encapsulation construct]', draw: { ...pkg('x', 150, 58, 190, 150, '付款', 'b', 76), c2: tile(170, 104, 150, 40, '付款单', 'b', { ...W, from: { x: 10, y: 104 } }), c3: tile(170, 154, 150, 40, '学生卡', 'b', { ...W, from: { x: 10, y: 154 }, wait: 250 }), g0: arrow(60, 124, 142, 124, 'dim'), g1: arrow(60, 174, 142, 174, 'dim'), t: label(56, 90, '放进去', 'dim', BIG) } },
    { say: '这是[l:逻辑]模型。系统里[bad:实际]怎么摆，可以不一样。', en: '[l:logical model] ≠ the **actual** organization', draw: { t0: label(90, 52, '图上', 'l', BIG), ...pkg('a', 14, 68, 152, 50, '点餐', 'l', 56), a0: tile(24, 98, 62, 32, '订单', '', W), a1: tile(94, 98, 62, 32, '菜', '', W), ...pkg('b', 14, 158, 152, 50, '付款', 'l', 56), a2: tile(24, 188, 62, 32, '付款单', '', W), a3: tile(94, 188, 62, 32, '学生卡', '', W), l: line(182, 46, 182, 240, 'dim'), t1: label(272, 52, '实际上', 'bad', BIG), f0: box(200, 78, 146, 66, '1 号电脑', 'dim'), b0: tile(210, 102, 60, 32, '订单', '', W), b2: tile(276, 102, 60, 32, '付款单', '', W), f1: box(200, 164, 146, 66, '2 号电脑', 'dim'), b1: tile(210, 188, 60, 32, '菜', '', W), b3: tile(276, 188, 60, 32, '学生卡', '', W) } },
    { say: '子系统模型，用[b:包]来画。', en: '**subsystem models** → [b:packages]', draw: cue([['draw subsystem\nmodels', '用“包”', 'package', 'b'], ['actual\norganization', '可以和图上不一样', 'only a logical model', 'l']], { w: 124 }) },
  ],
  after: 5, at: { 'q22.0': 2 },
};

// ---- 时序图怎么读 ----
const WHO = ['手机', '点餐系统', '厨房'], bar3 = (tone, wait = 0) => ({ z0: tile(173, 92, 14, 124, '', tone, { wait }), z1: tile(293, 142, 14, 40, '', tone, { wait: wait * 2 }) });
const talk = tone => ({ ...msg(0, 0, 1, 3, 100, '下单', tone), ...msg(1, 1, 2, 3, 150, '开始做', tone, 200), ...msg(2, 2, 1, 3, 176, '做好了', tone, 400), ...msg(3, 1, 0, 3, 210, '来取', tone, 600) });
const FAR = ['信息系统', ':Sat\nComms', ':Weather\nStation', ':Comms\nlink', ':Weather\nData'], fx = i => 36 + i * 72;
export const n15 = {
  cover: [4, '10 24 340 220'],
  frames: [
    { say: '[a:横着]一排，是参加交互的[a:对象]。', en: '[a:objects] across the **top**', draw: { ...lives(WHO, { y: 30, h: 190, tone: ['a', 'a', 'a'] }) } },
    { say: '[b:竖着]是[b:时间]：从上往下，越下面越晚。', en: 'time runs [b:vertically], **from top to bottom**', draw: { ...lives(WHO, { y: 30, h: 190 }), tm: arrow(120, 76, 120, 224, 'b'), ta: text(130, 92, '早', 'b', BIG), tb: text(130, 220, '晚', 'b', BIG) } },
    { say: '[l:带字的箭头]，是一次[l:交互]。', en: '[l:labelled arrows]: interactions', draw: { ...lives(WHO, { y: 30, h: 190 }), ...talk('l') } },
    { say: '箭头的[l:样子]不同，交互的种类就不同。', en: 'different **arrow styles**, different kinds', draw: { ...each('n', seq(2), i => tile(24, 78 + i * 74, 76, 44, '手机', '', W)), ...each('m', seq(2), i => tile(260, 78 + i * 74, 76, 44, '点餐系统', '', W)), g0: arrow(106, 100, 254, 100, 'l'), g1: line(254, 174, 108, 174, 'l', { cls: 'dash' }), h1: { k: 'poly', x: 106, y: 174, pts: [[8, -5], [0, 0], [8, 5]], open: true, tone: 'l' }, t0: label(180, 90, '一种', 'l', BIG), t1: label(180, 164, '另一种', 'l', BIG) } },
    { say: '[ok:细长的方框]：这段时间，由它在[ok:控制]。', en: '[ok:thin rectangle]: the **controlling object**', draw: { ...lives(WHO, { y: 30, h: 190 }), ...bar3('ok', 250), a0: arrow(64, 100, 169, 100, 'dim'), a1: arrow(191, 150, 289, 150, 'dim'), a2: arrow(289, 176, 191, 176, 'dim'), a3: arrow(169, 210, 64, 210, 'dim') } },
    { say: '它[bad:不是]“对象存在的时间”。整条竖线都在，方框只有一段。', en: 'not how long the object **exists**', draw: { ...lives(['点餐系统'], { y: 30, h: 190 }), z0: tile(173, 110, 14, 60, '', 'ok'), a: line(150, 62, 150, 218, 'dim'), at: label(88, 144, '它一直都在', 'dim', BIG), b: line(210, 110, 210, 170, 'ok'), bt: label(274, 144, '只有这段在控制', 'ok', BIG) } },
    { say: '课件的气象站：请求[b:一层层传进去]，报告再[ok:一层层传回来]。', en: '[b:request →] **:WeatherData** | [ok:← report]', draw: { ...each('w', seq(5), i => tile(fx(i) - 33, 22, 66, 42, FAR[i], '', W)), ...each('l', seq(5), i => line(fx(i), 64, fx(i), 262, 'dim')), ...each('g', seq(4), i => arrow(fx(i) + 4, 88 + i * 20, fx(i + 1) - 4, 88 + i * 20, 'b', { wait: i * 250 })), s: tile(fx(4) - 34, 162, 64, 26, '汇总', 'l', { ...W, wait: 1000 }), ...each('r', seq(4), i => arrow(fx(4 - i) - 4, 200 + i * 18, fx(3 - i) + 4, 200 + i * 18, 'ok', { wait: 1200 + i * 250 })) } },
    { say: '四样东西，各代表什么。', en: 'how to **read** a sequence diagram', draw: cue([['across the top', '参加的对象', 'objects', 'a'], ['vertical', '时间，从上往下', 'top to bottom', 'b'], ['labelled arrow', '一次交互', 'interaction', 'l'], ['thin rectangle', '这段由谁控制', 'controlling object', 'ok']], { w: 126 }) },
  ],
  after: 7, at: { 'q23.0': 1, 'q23.1': 4 },
};

// ---- 状态图 ----
const ST = [['Shutdown', 8, 62], ['Running', 206, 62], ['Summarizing', 206, 190], ['Transmitting', 8, 190]], stn = (on, edges, tone = 'l') => ({
  ...each('s', seq(4), i => tile(ST[i][1], ST[i][2], 110, 46, ST[i][0], on === null || on.includes(i) ? tone : 'dim', W)),
  e0: arrow(122, 85, 202, 85, edges.includes(0) ? 'b' : 'dim'), w0: label(162, 74, 'restart()', edges.includes(0) ? 'b' : 'dim'),
  e1: arrow(286, 112, 286, 186, edges.includes(1) ? 'b' : 'dim'), w1: label(256, 142, 'report', edges.includes(1) ? 'b' : 'dim'), w1b: label(254, 156, 'Weather()', edges.includes(1) ? 'b' : 'dim'),
  e2: arrow(202, 213, 122, 213, edges.includes(2) ? 'b' : 'dim'), w2: label(162, 202, '汇总完', edges.includes(2) ? 'b' : 'dim'),
  e3: arrow(96, 186, 214, 112, edges.includes(3) ? 'b' : 'dim'), w3: label(126, 140, '发完', edges.includes(3) ? 'b' : 'dim'),
});
const KS = ['关着', '等人点', '正在点'], kiosk = (on, ev) => ({ ...each('k', seq(3), i => tile(10 + i * 124, 116, 92, 54, KS[i], on.includes(i) ? 'l' : 'dim', BIG)), ...each('y', seq(2), i => arrow(104 + i * 124, 143, 131 + i * 124, 143, ev.includes(i) ? 'b' : 'dim')), ...each('z', seq(2), i => label(118 + i * 124, 100, ['开机', '按屏幕'][i], ev.includes(i) ? 'b' : 'dim', BIG)) });
export const n16 = {
  cover: [5, '4 56 352 186'],
  frames: [
    { say: '盯住一台点餐机，看它[l:状态]怎么变。这就是[l:状态图]。', en: 'a [l:state diagram] of one object', draw: kiosk([0, 1, 2], []) },
    { say: '来一个[b:请求]，它就[l:换一个状态]。', en: '[b:service request] → [l:state transition]', draw: kiosk([0, 1], [0]) },
    { say: '它是[l:高层]的：只画[l:跑起来]时怎么变，不画细节。', en: '**high-level model** of **run-time behavior**', draw: { a: box(14, 60, 150, 156, '画', 'l'), a0: tile(28, 92, 122, 46, '等人点 → 正在点', 'l', W), a1: tile(28, 152, 122, 46, '正在点 → 等人点', 'l', W), b: box(196, 60, 150, 156, '不画', 'dim'), b0: tile(210, 92, 122, 46, 'total = 0', 'dim', D), b1: tile(210, 152, 122, 46, 'count += 1', 'dim', D) } },
    { say: '[bad:不用]每个对象都画。简单的画了，只是多出细节。', en: 'simple objects: only **unnecessary detail**', draw: { t0: label(92, 62, '点餐机', 'l', BIG), ...each('k', seq(3), i => tile(36, 78 + i * 50, 112, 36, KS[i], 'l', W)), ...each('y', seq(2), i => arrow(92, 116 + i * 50, 92, 126 + i * 50, 'dim')), at: label(92, 246, '会变：值得画 ✓', 'ok', BIG), l: line(180, 54, 180, 250, 'dim'), t1: label(268, 62, '菜名', 'dim', BIG), b: tile(212, 128, 112, 36, '鸡饭', 'dim', W), bt: label(268, 246, '一直这样：不用画', 'bad', BIG) } },
    { say: '课件的气象站：[b:restart()] 一来，[l:关机]就变成[l:运行]。', en: 'Shutdown → [b:restart()] → [l:Running]', draw: stn([0, 1], [0]) },
    { say: '[b:reportWeather()] 一来：去汇总，再发送，发完回到运行。', en: 'Running → Summarizing → Transmitting → Running', draw: stn([1, 2, 3], [1, 2, 3]) },
    { say: '填图别写反：箭头上是[b:事件]，框里是[l:状态]。', en: 'on the arrow: [b:event] | in the box: [l:state]', draw: { a: tile(8, 104, 110, 56, 'Shutdown', 'l', BIG), g: arrow(124, 132, 236, 132, 'b'), gt: label(180, 120, 'restart()', 'b', BIG), b: tile(242, 104, 110, 56, 'Running', 'l', BIG), t0: label(63, 186, '状态', 'l', BIG), t1: label(180, 160, '事件', 'b', BIG), t2: label(297, 186, '状态', 'l', BIG) } },
  ],
  after: 6, at: { 'q24.0': 3, 'q24.1': 4 },
};

// ---- 定好对象的接口 ----
const iface = (k, x, y, w, name, ops, tone) => ({ [`ib${k}`]: tile(x, y, w, 44, `«interface»\n${name}`, tone, W), ...each(`io${k}`, seq(ops.length), i => tile(x, y + 44 + i * 34, w, 34, ops[i], tone, W)) });
export const n17 = {
  cover: [1, '6 40 348 200'],
  frames: [
    { say: '没先说好怎么叫对方，Wei 只能[bad:等] Raj 写完。', en: 'no interface yet: one after the other', draw: { r: text(14, 98, 'Raj', 'a', BIG), a: tile(62, 74, 130, 40, '写点餐页', 'a', W), w: text(14, 168, 'Wei', 'b', BIG), z: tile(62, 144, 130, 40, '等……', 'bad', W), b: tile(200, 144, 140, 40, '写厨房屏幕', 'b', { ...W, wait: 400 }), ax: arrow(62, 212, 342, 212, 'dim'), t: label(200, 234, '时间', 'dim') } },
    { say: '[ok:接口先定好]，两个人就能[ok:同时]做。', en: 'objects can be [ok:designed in parallel]', draw: { i: tile(62, 40, 278, 44, '先说好：下单()、做好了()', 'ok', W), r: text(14, 128, 'Raj', 'a', BIG), a: tile(62, 104, 130, 40, '写点餐页', 'a', { ...W, wait: 200 }), w: text(14, 182, 'Wei', 'b', BIG), b: tile(62, 158, 140, 40, '写厨房屏幕', 'b', { ...W, wait: 200 }), ax: arrow(62, 220, 342, 220, 'dim'), t: label(200, 242, '时间', 'dim') } },
    { say: '里面怎么存，[l:藏起来]。外面只看到能叫它做什么。', en: 'the **representation** is [l:hidden] in the object', draw: { b: box(130, 56, 216, 164, '订单', 'l'), ...each('o', seq(2), i => tile(112, 92 + i * 62, 88, 40, ['加菜()', '取消()'][i], 'ok', W)), h: tile(216, 92, 114, 102, '怎么存的：\n藏在里面', 'dim', W), ...each('g', seq(2), i => arrow(62, 112 + i * 62, 106, 112 + i * 62, 'ok')), a: label(36, 146, '外面', 'ok', BIG) } },
    { say: '一个对象可以有[b:好几个接口]，每个是一个[b:角度]。', en: 'several interfaces, each a [b:viewpoint]', draw: { s: tile(134, 176, 92, 52, '点餐系统', '', W), ...iface('a', 14, 40, 136, '给学生', ['下单()', '取消()'], 'a'), ...iface('b', 210, 40, 136, '给经理', ['改菜单()', '看卖了多少()'], 'b'), g0: line(110, 152, 146, 174, 'a'), g1: line(250, 152, 214, 174, 'b') } },
    { say: '课件的气象站有两个接口：[a:报告]，和[b:远程控制]。', en: '[a:Reporting] | [b:Remote Control]', draw: { ...iface('a', 14, 62, 150, 'Reporting', ['天气报告', '状态报告'], 'a'), ...iface('b', 196, 62, 150, 'Remote Control', ['开关仪器', '收集数据', '提供数据'], 'b') } },
    { say: '接口图里只写[ok:操作]，[bad:没有属性]。属性要藏起来。', en: 'UML **class diagram**: operations, no **attributes**', draw: { t0: label(90, 46, '普通的类', 'dim', BIG), a: tile(24, 60, 132, 40, '订单', '', W), a1: tile(24, 100, 132, 48, '属性：\n总价、时间', 'bad', W), a2: tile(24, 148, 132, 48, '操作：\n加菜()、取消()', 'ok', W), l: line(180, 40, 180, 230, 'dim'), t1: label(270, 46, '接口', 'ok', BIG), b: tile(204, 60, 132, 40, '«interface»\n订单', 'ok', W), b2: tile(204, 100, 132, 48, '操作：\n加菜()、取消()', 'ok', W), t2: label(270, 182, '没有属性这一格', 'bad', BIG) } },
    { say: '看词认说的是哪一点。', en: '**interface specification**', draw: cue([['in parallel', '接口早点定好', 'design at the same time', 'ok'], ['representation', '藏在对象里', 'hidden in the object', 'l'], ['viewpoint', '一个对象，几个接口', 'several interfaces', 'b']], { w: 126 }) },
  ],
  after: 6, at: { 'q25.0': 1, 'q25.1': 2 },
};
