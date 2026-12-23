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
