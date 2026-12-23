// 第 8 章 ②：开发测试、发布测试、用户测试
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, versus, vote, lives, msg } from './parts.js';

// ---- 开发测试分 3 级 ----
const PT = [['订单', 60, 70], ['付款', 200, 70], ['菜单', 60, 180], ['小票', 200, 180]];
const four = tone => each('p', seq(4), i => tile(PT[i][1], PT[i][2], 100, 52, PT[i][0], tone(i), W));
export const n01 = {
  cover: [3, '10 30 340 220'],
  frames: [
    { say: '写程序的[a:团队自己]测，这叫**开发测试**，分三级。', en: '[a:development testing]: by the **development team**', draw: { ...each('u', seq(3), i => disc(80 + i * 100, 100, 32, ['Raj', 'Wei', 'Aina'][i], 'a')), ...each('g', seq(3), i => arrow(80 + i * 100, 136, 140 + i * 40, 178, 'dim')), s: tile(100, 184, 160, 48, '自己写的程序', '', W) } },
    { say: '第 1 级，[a:单元]：一次只测一个，看**功能**对不对。', en: '[a:unit testing] → **functionality**', draw: { ...four(i => (i === 1 ? 'a' : 'dim')), t: text(310, 96, '单独测', 'a') } },
    { say: '第 2 级，[l:部件]：几个拼起来，重点看[l:接口]。', en: '[l:component testing] → **interfaces**', draw: { ...four(i => (i < 2 ? 'l' : 'dim')), c: box(44, 44, 272, 92, '一个部件', 'l'), i0: line(160, 96, 200, 96, 'l'), it: disc(180, 96, 11, '', 'l'), t: label(180, 154, '接口：接得上吗？', 'l') } },
    { say: '第 3 级，[b:系统]：全部拼成**一个整体**，看[b:交互]。', en: '[b:system testing] → **interactions**', draw: { ...four(() => 'b'), c: box(30, 36, 300, 208, '整个系统', 'b'), i0: line(160, 96, 200, 96, 'b'), i1: line(160, 206, 200, 206, 'b'), i2: line(110, 122, 110, 180, 'b'), i3: line(250, 122, 250, 180, 'b') } },
    { say: '三级各有一个重点，别对错号。', en: 'one **focus** for each level', draw: cue([['unit', '功能', 'functionality', 'a'], ['component', '接口', 'interfaces'], ['system', '交互', 'interactions', 'b']], { w: 120 }) },
  ],
  after: 4, at: { 'q01.1': 0, q02: 1 },
};

// ---- 4 种接口 ----
const AB = (na = '订单', nb = '付款', ta = '', tb = '') => ({ a: tile(14, 112, 88, 60, na, ta, W), b: tile(258, 112, 88, 60, nb, tb, W) });
const TYPE = [['data is passed', '参数接口', 'parameter', 'a'], ['share a block\nof memory', '共享内存接口', 'shared memory', 'b'], ['call a set of\nprocedures', '过程接口', 'procedural', 'l'], ['request\na service', '消息传递接口', 'message passing', 'ok']];
export const n05 = {
  cover: [1, '4 60 352 164'],
  frames: [
    { say: '**参数接口**：一个方法把[a:数据]传给另一个。', en: '[a:parameter interface]: **data is passed**', draw: { ...AB(), g: arrow(106, 142, 253, 142, 'a'), d: tile(146, 102, 68, 30, '8 块', 'a', D) } },
    { say: '**共享内存接口**：两边都去读写[b:同一块内存]。', en: '[b:shared memory]: **share a block of memory**', draw: { ...AB(), m: tile(132, 78, 96, 128, '一块内存\n\n总价 = 8', 'b', W), g0: arrow(106, 134, 127, 134, 'b'), g1: arrow(127, 152, 106, 152, 'b'), g2: arrow(253, 134, 233, 134, 'b'), g3: arrow(233, 152, 253, 152, 'b') } },
    { say: '**过程接口**：一边包好[l:一组过程]，让别人来**调用**。', en: '[l:procedural]: a set of procedures that others **call**', draw: { a: tile(14, 112, 88, 60, '订单', '', W), bx: box(208, 62, 140, 164, '付款子系统', 'l'), ...each('f', seq(3), i => tile(222, 92 + i * 42, 112, 34, ['check()', 'pay()', 'cancel()'][i], 'l', D)), g: arrow(106, 142, 203, 148, 'l'), t: label(154, 130, '调用', 'l') } },
    { say: '**消息传递接口**：发一条消息，[ok:请求]对方帮忙。', en: '[ok:message passing]: **request services**', draw: { ...AB('订单', '打印'), m: tile(116, 72, 128, 38, '请帮我印小票', 'ok', W), g0: arrow(106, 132, 253, 132, 'ok'), g1: arrow(253, 156, 106, 156, 'dim', { wait: 500 }), r: label(180, 180, '印好了', 'dim', { wait: 500 }) } },
    { say: '后两种容易混，看动词：[l:call] 还是 [ok:request]。', en: '[l:call] a procedure, [ok:request] a service', draw: { a: tile(30, 80, 130, 50, 'call', 'l', BIG), at: label(95, 160, '过程接口', 'l', BIG), ae: label(95, 182, 'procedural', 'l'), l: line(180, 70, 180, 200, 'dim'), b: tile(200, 80, 130, 50, 'request', 'ok', BIG), bt: label(265, 160, '消息传递接口', 'ok', BIG), be: label(265, 182, 'message passing', 'ok') } },
    { say: '按**怎么传东西**，一共四种。', en: 'four **interface types**', draw: cue(TYPE, { w: 128 }) },
  ],
  after: 5, at: { 'q05.0': 1, 'q05.1': 3 },
};

// ---- 3 种接口错误 ----
export const n06 = {
  cover: [2, '4 44 352 200'],
  frames: [
    { say: '**误用**：接口要先金额、后卡号，他[a:顺序写反]了。', en: '[a:misuse]: parameters in the **wrong order**', draw: { t0: text(20, 74, '接口规定', 'dim'), a0: tile(20, 86, 150, 40, '金额', 'ok', W), a1: tile(180, 86, 150, 40, '卡号', 'ok', W), t1: text(20, 166, '他传过去的', 'dim'), b0: tile(20, 178, 150, 40, '卡号 4321', 'bad', W), b1: tile(180, 178, 150, 40, '金额 8', 'bad', W), x: arrow(110, 130, 230, 174, 'bad'), y: arrow(240, 130, 120, 174, 'bad') } },
    { say: '**误解**：二分查找只收排好的。他[b:以为]乱的也行。', en: '[b:misunderstanding]: **wrong assumptions**', draw: { u: disc(46, 80, 30, 'Raj', 'b'), t: tile(92, 60, 168, 40, '“没排好也能找吧？”', 'b', W), ...each('n', seq(4), i => tile(20 + i * 38, 160, 34, 40, ['7', '2', '9', '4'][i], 'bad', D)), g: arrow(178, 180, 210, 180, 'bad'), s: tile(216, 154, 128, 52, '二分查找\n要先排好序', '', W), x: label(280, 232, '找不到 ✕', 'bad', BIG) } },
    { say: '**时间错误**：两边[l:速度不同]，拿到的是[bad:过时]的数。', en: '[l:timing errors]: **out-of-date information**', draw: { k: tile(16, 70, 130, 56, '库存（慢）\n还没更新完', '', W), s: tile(214, 70, 130, 56, '屏幕（快）\n先读了', '', W), g: arrow(150, 98, 209, 98, 'l'), v0: label(81, 160, '其实：0 份', 'ok', BIG), v1: label(279, 160, '显示：5 份', 'bad', BIG), c: label(180, 212, '读早了，数是旧的', 'l', BIG) } },
    { say: '前两种怎么分：[a:手上]用错，还是[b:脑子里]想错。', en: '[a:misuse] or [b:misunderstanding]?', draw: { a: tile(20, 70, 144, 60, '顺序、个数、\n类型不对', 'a', W), at: label(92, 164, '手上用错', 'a', BIG), ae: label(92, 186, 'misuse', 'a'), l: line(180, 60, 180, 200, 'dim'), b: tile(196, 70, 144, 60, '对它的表现，\n想当然了', 'b', W), bt: label(268, 164, '脑子里想错', 'b', BIG), be: label(268, 186, 'misunderstanding', 'b') } },
    { say: '三种错误，看词认。', en: 'match the **words** to the error', draw: cue([['parameters in\nthe wrong order', '误用', 'interface misuse', 'a'], ['wrong\nassumptions', '误解', 'misunderstanding', 'b'], ['different speeds,\nout-of-date', '时间错误', 'timing errors']], { w: 134 }) },
  ],
  after: 4, at: { 'q06.0': 0, 'q06.1': 1, 'q06.2': 2 },
};

// ---- 发布测试、系统测试 ----
const team = (a, b) => ({ da: box(10, 50, 130, 96, '开发团队', a), a0: disc(48, 106, 24, 'Raj', a), a1: disc(104, 106, 24, 'Wei', a), db: box(10, 172, 130, 96, '另一个团队', b), b0: disc(48, 228, 24, 'Mei', b), b1: disc(104, 228, 24, 'Ali', b), s: tile(238, 126, 108, 64, '点餐系统', '', W) });
export const n13 = {
  cover: [1, '4 42 352 234'],
  frames: [
    { say: '[a:系统测试]：开发团队自己来，目标是**找 bug**。', en: '[a:system testing]: **discover bugs**', draw: { ...team('a', 'dim'), g: arrow(146, 100, 232, 146, 'a'), t: label(222, 102, '哪里有 bug？', 'a') } },
    { say: '[b:发布测试]：换一个**没参加开发**的团队来测。', en: '[b:release testing]: a [b:separate team]', draw: { ...team('dim', 'b'), g: arrow(146, 218, 232, 172, 'b'), t: label(226, 226, '没写过它，看得清', 'b') } },
    { say: '他们要看的是：系统[b:符不符合需求]。', en: 'does it **meet the requirements**?', draw: { r: box(10, 60, 150, 170, '需求', 'b'), ...each('q', seq(3), i => tile(22, 90 + i * 46, 126, 36, ['能点餐', '能退款', '3 秒内出单'][i], 'b', W)), g: arrow(166, 144, 226, 144, 'b'), gt: label(196, 132, '对照', 'b'), s: tile(232, 114, 112, 60, '点餐系统', '', W) } },
    { say: '所以一个是[a:缺陷测试]，一个是[b:确认测试]。', en: '[a:defect testing] vs [b:validation testing]', draw: { a: tile(16, 70, 150, 44, '系统测试', 'a', W), g0: arrow(91, 118, 91, 148, 'a'), a1: tile(16, 154, 150, 52, '缺陷测试\ndefect testing', 'a', W), l: line(180, 60, 180, 216, 'dim'), b: tile(194, 70, 150, 44, '发布测试', 'b', W), g1: arrow(269, 118, 269, 148, 'b'), b1: tile(194, 154, 150, 52, '确认测试\nvalidation testing', 'b', W) } },
    { say: '不过，发布测试也算系统测试的**一种**。', en: 'release testing is a **form of** system testing', draw: { o: box(40, 56, 280, 176, '系统测试 system testing', 'a'), i: tile(90, 116, 180, 80, '发布测试\nrelease testing', 'b', W) } },
    { say: '分清**谁来做**、**为什么做**。', en: '**who** and **why**', draw: versus('系统测试', '发布测试', [['谁来做', '开发团队\ndevelopment team', '另一个团队\nseparate team', 'a', 'b'], ['为什么', '找 bug\ndiscover bugs', '符合需求吗\nrequirements', 'a', 'b'], ['属于', '缺陷测试\ndefect', '确认测试\nvalidation', 'a', 'b']], { w: 66, top: 70, h: 52, gap: 6 }) },
  ],
  after: 5, at: { 'q14.0': 1, 'q14.1': 2 },
};

// ---- 性能测试、压力测试 ----
const bars = (h, tone, wait = 0) => each('b', seq(h.length), i => tile(40 + i * 56, 236 - h[i], 40, h[i], '', tone(i), { wait: i * wait }));
const axis = { ax: line(26, 236, 340, 236, 'dim'), lim: line(26, 96, 340, 96, 'l'), lt: text(30, 86, '最多受得了这么多人', 'l') };
export const n15 = {
  cover: [1, '20 80 326 166'],
  frames: [
    { say: '[a:性能测试]：同时点餐的人，[a:一点点加]。', en: '[a:performance testing]: load **steadily increased**', draw: { ...axis, ...bars([26, 52, 78, 104], () => 'a', 250), t: label(180, 258, '10 人、20 人、30 人、40 人……', 'a') } },
    { say: '加到慢得[bad:不能接受]，就知道它的极限在哪。', en: 'until performance is [bad:unacceptable]', draw: { ...axis, ...bars([26, 52, 78, 104, 148], i => (i === 4 ? 'bad' : 'a')), t: label(284, 72, '太慢了', 'bad', BIG) } },
    { say: '[b:压力测试]：**故意**[b:超载]，一下来好多倍的人。', en: '[b:stress testing]: **deliberately overload**', draw: { ...axis, z: tile(140, 30, 80, 206, '一下\n来\n400 人', 'b', W), lt: text(30, 86, '受得了的量', 'l') } },
    { say: '想看的是：撑不住的时候，它[b:怎么坏]。', en: 'watch its **failure behaviour**', draw: { s: tile(20, 116, 104, 60, '撑不住了', 'b', W), g0: arrow(130, 134, 178, 100, 'dim'), g1: arrow(130, 158, 178, 192, 'dim'), a: tile(184, 74, 160, 50, '请稍后再来，\n订单都还在', 'ok', W), b: tile(184, 168, 160, 50, '整个死机，\n订单全丢了', 'bad', W) } },
    { say: '测的都是**整体**才有的特性，要像[l:真实使用]那样测。', en: '**emergent properties**; the [l:profile of use]', draw: { a: tile(20, 62, 150, 44, '性能 performance', 'a', W), b: tile(190, 62, 150, 44, '可靠性 reliability', 'a', W), t: text(20, 146, '食堂平时一百次操作里：', 'dim'), p0: tile(20, 160, 160, 44, '点餐 50', 'l', W), p1: tile(180, 160, 96, 44, '付款 30', 'l', W), p2: tile(276, 160, 64, 44, '退款 20', 'l', W), q: label(180, 232, '测试也照这个比例来', 'l', BIG) } },
    { say: '压力测试是性能测试的一种，看词分开。', en: 'match the **words** to the test', draw: cue([['steadily\nincreased', '性能测试', 'performance testing', 'a'], ['deliberately\noverloaded', '压力测试', 'stress testing', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q16.0': 2, 'q16.1': 0, q17: 2 },
};

// ---- 3 种用户测试 ----
export const n17 = {
  cover: [1, '4 44 352 190'],
  frames: [
    { say: '[a:Alpha]：用户来到**开发者那里**，和团队[a:一起]测。', en: "[a:alpha]: at the **developer's site**", draw: { o: box(40, 44, 280, 200, '开发者的办公室', 'a'), u0: disc(100, 112, 28, 'Siti', 'b'), u1: disc(100, 180, 28, 'Aina', 'b'), ut: label(100, 230, '用户', 'b'), dt: label(260, 230, '开发团队', 'a'), d0: disc(260, 112, 28, 'Raj', 'a'), d1: disc(260, 180, 28, 'Wei', 'a'), s: tile(148, 118, 64, 56, '系统', '', W) } },
    { say: '[b:Beta]：发一个版本出去，用户在家[b:自己试]。', en: '[b:beta]: a **release is made available** to users', draw: { d: tile(14, 112, 84, 60, '开发者', '', W), ...each('u', seq(3), i => disc(306, 66 + i * 76, 28, ['Aina', 'Ben', 'Mei'][i], 'b')), ...each('g', seq(3), i => arrow(102, 128 + i * 14, 272, 66 + i * 76, 'b', { wait: i * 180 })) } },
    { say: '碰到问题，就[b:报给]开发者。', en: 'users **experiment** and **raise problems**', draw: { d: tile(14, 112, 84, 60, '开发者', '', W), ...each('u', seq(3), i => disc(306, 66 + i * 76, 28, ['Aina', 'Ben', 'Mei'][i], 'b')), h: arrow(272, 142, 104, 142, 'bad'), t: tile(134, 90, 112, 40, '点两次就死机', 'bad', W) } },
    { say: '[ok:验收]：客户试过以后，决定[ok:收不收]。', en: '[ok:acceptance]: **customers decide**', draw: { c: disc(56, 142, 34, 'Siti', 'ok'), s: tile(112, 112, 88, 60, '做好的系统', '', W), g0: arrow(204, 130, 248, 98, 'ok'), g1: arrow(204, 154, 248, 188, 'bad'), a: tile(254, 70, 92, 46, '收下，装上', 'ok', W), b: tile(254, 168, 92, 46, '退回去改', 'bad', W) } },
    { say: '验收主要用在[ok:定制系统]：专门给一个客户做的。', en: 'mainly for [ok:custom systems]', draw: { d: tile(20, 116, 100, 56, '开发者', '', W), g: arrow(126, 144, 204, 144, 'ok'), t: label(165, 130, '只做一套', 'ok'), c: tile(210, 116, 130, 56, 'Siti 的食堂', 'ok', W) } },
    { say: '看地点和目的，三种就分开了。', en: 'look at the **place** and the **purpose**', draw: cue([["at the\ndeveloper's site", 'Alpha', '和开发团队一起', 'a'], ['experiment,\nraise problems', 'Beta', '自己试，报问题', 'b'], ['customers decide\nto accept or not', '验收', 'acceptance testing', 'ok']], { w: 134 }) },
  ],
  after: 5, at: { 'q19.0': 1, 'q19.1': 0, 'q19.2': 3 },
};

// ---- 单元测试 ----
// 一个类：名字、属性、方法三格
const uml = (k, x, y, w, name, at, op, [tn = '', ta = tn, to = tn] = []) => ({ [`${k}n`]: tile(x, y, w, 32, name, tn, BIG), [`${k}a`]: tile(x, y + 34, w, 14 + at.length * 16, at.join('\n'), ta, W), [`${k}o`]: tile(x, y + 50 + at.length * 16, w, 14 + op.length * 16, op.join('\n'), to, W) });
export const n02 = {
  cover: [0, '4 46 352 190'],
  frames: [
    { say: '单元测试：把一个部件[a:单独]拿出来测。', en: 'one component, [a:in isolation]', draw: { s: box(12, 52, 190, 176, '点餐系统', ''), ...each('p', seq(4), i => tile(26 + (i % 2) * 86, 84 + Math.floor(i / 2) * 68, 76, 56, ['订单', '付款', '菜单', '小票'][i], 'dim', W)), g: arrow(192, 112, 240, 128, 'a'), o: tile(246, 108, 100, 70, '付款', 'a', { ...BIG, from: { x: 112, y: 84 }, wait: 200 }), t: label(296, 206, '只测它', 'a', BIG) } },
    { say: '目的是[bad:找缺陷]。', en: 'to find [bad:defects]', draw: { i: tile(10, 112, 96, 56, '给 10 块\n买 8 块的', '', W), g0: arrow(110, 140, 134, 140, 'dim'), o: tile(140, 104, 84, 72, '付款', 'a', BIG), g1: arrow(228, 140, 252, 140, 'dim'), r: tile(258, 112, 92, 56, '找回 3 块', 'bad', { ...W, wait: 300 }), t: label(304, 92, '该找 2 块', 'ok'), x: label(180, 214, '找到一个缺陷', 'bad', BIG) } },
    { say: '“单元”多大？最小是一个[a:函数或方法]。', en: 'a [a:function or method]', draw: { ...uml('c', 100, 56, 160, '订单', ['编号', '份数'], ['加菜()', ' '], ['dim', 'dim', 'dim']), f: tile(112, 162, 136, 24, '算钱()', 'a', W), t: label(180, 228, '只测这一个', 'a', BIG) } },
    { say: '也可以是一整个[b:类]，有属性，也有方法。', en: 'an [b:object class]: **attributes** and **methods**', draw: { ...uml('c', 100, 56, 160, '订单', ['编号', '份数'], ['加菜()', '算钱()'], ['b']), t0: text(276, 116, '属性', 'b', BIG), t1: text(276, 168, '方法', 'b', BIG) } },
    { say: '还可以是[l:复合部件]：几样合成一个，接口定好了。', en: 'a [l:composite component] with **defined interfaces**', draw: { b: box(130, 58, 210, 164, '收钱的部件', 'l'), k0: tile(196, 90, 126, 48, '付款', '', W), k1: tile(196, 156, 126, 48, '找钱', '', W), l0: line(259, 138, 259, 156, 'dim'), p: disc(130, 140, 13, '', 'l'), g: arrow(60, 140, 112, 140, 'l'), t: label(60, 122, '从接口进', 'l', BIG) } },
    { say: '题里说[bad:两个连起来]测，就不是单元测试了。', en: '[ok:in isolation], not joined together', draw: { a: tile(44, 100, 90, 60, '付款', 'ok', BIG), at: label(89, 200, '单元测试 ✓', 'ok', BIG), l: line(168, 60, 168, 226, 'dim'), b0: tile(190, 100, 66, 60, '订单', '', BIG), b1: tile(284, 100, 66, 60, '付款', '', BIG), j: line(256, 130, 284, 130, 'bad'), bt: label(270, 200, '不是单元测试 ✕', 'bad', BIG) } },
  ],
  after: 0,
};

// ---- 一个类要测全 ----
const card = t => uml('c', 16, 58, 130, '饭卡', ['卡号', '余额'], ['充钱()', '付款()', '挂失()'], t);
export const n03 = {
  cover: [3, '10 50 342 190'],
  frames: [
    { say: '一个类有没有测全，看[l:3 件事]。', en: 'testing a class: **3** things', draw: { ...card(['', 'b', 'a']), now: tile(16, 212, 130, 32, '现在：能用', 'ok', W), ...each('g', seq(3), i => arrow(152, [118, 166, 222][i], 206, [98, 148, 202][i], ['b', 'a', 'ok'][i])), ...each('k', seq(3), i => tile(212, 76 + i * 50, 132, 40, ['所有属性', '所有操作', '所有状态'][i], ['b', 'a', 'ok'][i], BIG)) } },
    { say: '第 1 件，[a:所有操作]都用一遍。', en: 'test [a:all operations]', draw: { ...card(['dim', 'dim', 'a']), ...each('k', seq(3), i => tile(206, 72 + i * 54, 140, 42, ['充 20 块 ✓', '付 5 块 ✓', '挂失 ✓'][i], 'a', { ...W, wait: i * 250 })), g: arrow(152, 170, 200, 148, 'a') } },
    { say: '第 2 件，[b:所有属性]，写进去，再读出来。', en: '[b:set and interrogate] all **attributes**', draw: { ...card(['dim', 'b', 'dim']), s0: tile(206, 78, 140, 44, '写：余额 = 20', 'b', W), g: arrow(276, 126, 276, 158, 'b'), s1: tile(206, 164, 140, 44, '读：20 ✓', 'ok', { ...W, wait: 350 }) } },
    { say: '第 3 件，[ok:每一种状态]都进去过。', en: 'exercise it in [ok:all possible states]', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 104, 92, 62, ['能用', '挂失', '注销'][i], 'ok', { ...BIG, wait: i * 300 })), ...each('g', seq(2), i => arrow(110 + i * 118, 135, 128 + i * 118, 135, 'ok')), ...each('t', seq(3), i => label(60 + i * 118, 196, ['付得了 ✓', '付不了 ✓', '付不了 ✓'][i], '', BIG)), h: label(180, 76, '一张饭卡的 3 种状态', 'dim', BIG) } },
    { say: '例子：每人付 = 总价 ÷ 人数。填 0 个人，[bad:崩溃]。', en: 'try **0** as the number you divide by', draw: { ...each('k', seq(3), i => tile(24, 62 + i * 60, 160, 46, ['30 ÷ 3 个人', '30 ÷ 2 个人', '30 ÷ 0 个人'][i], i === 2 ? 'bad' : '', BIG)), ...each('g', seq(3), i => arrow(190, 85 + i * 60, 226, 85 + i * 60, 'dim')), ...each('r', seq(3), i => tile(232, 62 + i * 60, 110, 46, ['10 ✓', '15 ✓', '崩溃 ✕'][i], i === 2 ? 'bad' : 'ok', { ...BIG, wait: i * 250 })) } },
    { say: '三件里最容易漏的，是[ok:状态]。', en: '**operations**, **attributes**, [ok:states]', draw: cue([['call every method', '操作', 'all operations', 'a'], ['set, then read', '属性', 'all attributes', 'b'], ['every state', '状态，别漏了', 'all possible states', 'ok']], { w: 130 }) },
  ],
  after: 5, at: { 'q04.1': 4 },
};

// ---- 部件测试看接口 ----
const PAY = [['饭卡', 176, 84], ['账单', 262, 84], ['找钱', 219, 160]];
const inside = (tone, more) => ({ b: box(146, 48, 204, 178, '收钱的部件', 'l'), ...each('k', seq(3), i => tile(PAY[i][1] - 16, PAY[i][2], 76, 46, PAY[i][0], tone, W)), l0: line(236, 107, 246, 107, 'dim'), l1: line(212, 130, 230, 160, 'dim'), l2: line(272, 130, 254, 160, 'dim'), ...more });
export const n04 = {
  cover: [1, '6 42 350 190'],
  frames: [
    { say: '几个[a:互相来往的对象]，合成一个[l:部件]。', en: '[a:several interacting objects] → a [l:composite component]', draw: inside('a', { t: label(72, 142, '3 个对象', 'a', BIG) }) },
    { say: '要用里面的功能，得从[b:接口]进去。', en: 'through the [b:component interface]', draw: inside('dim', { u: disc(42, 137, 28, '订单', ''), g: arrow(74, 137, 126, 137, 'b'), p: disc(146, 137, 14, '', 'b'), t: label(100, 122, '接口', 'b', BIG) }) },
    { say: '所以重点测[b:接口]：是不是照[ok:规格]来。', en: 'the [b:interface] works as its [ok:specification] says', draw: { r: tile(16, 62, 328, 46, '规格：给它金额，它要回答“付好了”', 'ok', W), i: tile(16, 150, 88, 48, '8 块', '', BIG), g0: arrow(108, 174, 128, 174, 'b'), p: disc(146, 174, 14, '', 'b'), b: tile(160, 140, 96, 68, '收钱的\n部件', 'l', W), g1: arrow(260, 174, 278, 174, 'b'), o: tile(282, 150, 68, 48, '付好了', 'ok', { ...W, wait: 300 }), t: label(180, 240, '和规格一样 ✓', 'ok', BIG) } },
    { say: '前提：里面每个对象，[a:单元测试]都已经做完。', en: 'the [a:unit tests] are already **completed**', draw: inside('ok', { ...each('v', seq(3), i => label(PAY[i][1] + 52, PAY[i][2] + 8, '✓', 'ok', BIG)), t: label(72, 132, '先一个个', 'a', BIG), t1: label(72, 154, '测过了', 'a', BIG) }) },
    { say: '先[a:单元]，后[l:部件]。[bad:不能]拿后面的代替前面的。', en: '[a:unit] first, then [l:component]', draw: { a: tile(20, 78, 140, 60, '1 单元测试\nunit', 'a', W), g: arrow(166, 108, 194, 108, 'dim'), b: tile(200, 78, 140, 60, '2 部件测试\ncomponent', 'l', W), x: tile(40, 180, 280, 44, '只做第 2 步，跳过第 1 步 ✕', 'bad', W) } },
  ],
  after: 2,
};

// ---- 测接口的 5 条建议 ----
export const n07 = {
  cover: [3, '10 60 340 160'],
  frames: [
    { say: '参数有范围，就试[a:两头的极端值]。', en: 'values at the [a:extreme ends] of the range', draw: { t: label(180, 62, '一次点 1 到 99 份', '', BIG), l: line(40, 140, 320, 140, 'dim'), ...each('k', seq(5), i => disc(40 + i * 70, 140, i % 4 ? 16 : 26, ['1', '25', '50', '75', '99'][i], i % 4 ? 'dim' : 'a')), a: label(46, 196, '试这个', 'a', BIG), b: label(314, 196, '试这个', 'a', BIG) } },
    { say: '参数是指针，一定要试[b:空指针]。', en: 'always try [b:null pointers]', draw: { p0: tile(20, 70, 110, 48, '指针', '', W), g0: arrow(136, 94, 206, 94, 'dim'), o: tile(214, 70, 126, 48, '一张订单', '', W), p1: tile(20, 166, 110, 48, '空指针 null', 'b', W), g1: arrow(136, 190, 206, 190, 'b'), n: tile(214, 166, 126, 48, '什么都没有', 'b', W) } },
    { say: '专门写会让它[bad:失败]的测试。', en: 'make the component [bad:fail]', draw: { ...each('k', seq(3), i => tile(16, 62 + i * 58, 128, 44, ['卡里没钱', '网断了', '打印机没纸'][i], 'bad', W)), ...each('g', seq(3), i => arrow(150, 84 + i * 58, 206, [126, 142, 158][i], 'bad', { wait: i * 150 })), s: tile(214, 106, 130, 72, '收钱的部件\n会怎么样？', 'l', W) } },
    { say: '靠[ok:发消息]的系统，做[ok:压力测试]：一下发很多。', en: '[ok:message passing] → **stress testing**', draw: { a: tile(12, 100, 90, 84, '订单', '', BIG), b: tile(258, 100, 90, 84, '厨房', '', BIG), ...each('g', seq(7), i => arrow(108, 82 + i * 20, 252, 82 + i * 20, 'ok', { wait: i * 90 })), t: label(180, 236, '一秒 500 条，受得了吗？', 'ok', BIG) } },
    { say: '[l:共享内存]的系统，把启动的[l:顺序换一换]。', en: '[l:shared memory] → **vary the order**', draw: { ...each('n', seq(2), i => text(14, 104 + i * 92, ['第 1 次', '第 2 次'][i], '', BIG)), a0: tile(78, 76, 76, 48, '订单', 'a', W), b0: tile(174, 76, 76, 48, '厨房', 'b', W), a1: tile(174, 168, 76, 48, '订单', 'a', { ...W, from: { x: 78, y: 168 } }), b1: tile(78, 168, 76, 48, '厨房', 'b', { ...W, from: { x: 174, y: 168 } }), ...each('g', seq(2), i => arrow(156, 100 + i * 92, 171, 100 + i * 92, 'dim')), ...each('h', seq(2), i => arrow(254, 100 + i * 92, 276, [124, 168][i], 'l')), m: tile(282, 106, 68, 80, '同一块\n内存', 'l', W) } },
    { say: '看到什么，试什么。后两条最容易配错。', en: '**5** guidelines', draw: cue([['a range', '试两头', 'the extreme ends', 'a'], ['a pointer', '试空指针', 'null pointers', 'b'], ['any component', '让它失败', 'make it fail', 'bad'], ['message passing', '压力测试', 'stress testing', 'ok'], ['shared memory', '换启动的顺序', 'vary the order', 'l']], { w: 126 }) },
  ],
  after: 5, at: { q07: 4 },
};

// ---- 系统测试 ----
const joined = (tone, more) => ({ s: box(60, 56, 240, 156, '一个版本', tone), ...each('p', seq(4), i => tile(78 + (i % 2) * 112, 86 + Math.floor(i / 2) * 62, 92, 48, ['订单', '付款', '厨房', '小票'][i], '', { ...W, from: { x: [6, 262, 6, 262][i], y: [20, 20, 220, 220][i] } })), ...more });
export const n08 = {
  cover: [0, '54 50 252 168'],
  frames: [
    { say: '把部件[b:合成一个版本]来测。重点看[b:交互]。', en: 'the [b:interactions] between components', draw: joined('b', { l0: line(170, 110, 190, 110, 'b'), l1: line(170, 172, 190, 172, 'b'), l2: line(124, 134, 124, 148, 'b'), l3: line(236, 134, 236, 148, 'b'), t: label(180, 240, '它们之间，配合得好吗？', 'b', BIG) }) },
    { say: '合得来吗？[ok:对的数据]，在[ok:对的时间]传到了吗？', en: '**compatible**; [ok:right data at the right time]', draw: { a: tile(12, 112, 92, 60, '订单', '', BIG), b: tile(256, 112, 92, 60, '厨房', '', BIG), g: arrow(110, 142, 250, 142, 'ok'), d: tile(136, 100, 88, 32, '鸡饭 2 份', 'ok', W), t0: label(58, 200, '12:00 下单', '', BIG), t1: label(302, 200, '12:00 收到', 'ok', BIG), h: label(180, 240, '菜没错，也没迟到 ✓', 'ok', BIG) } },
    { say: '有的行为，[l:合起来才出现]。', en: '[l:emergent behaviour]', draw: { ...each('k', seq(3), i => tile(14, 62 + i * 58, 118, 44, ['订单：1 秒', '付款：1 秒', '小票：1 秒'][i], '', W)), t0: label(73, 250, '分开都很快', 'dim', BIG), ...each('g', seq(3), i => arrow(138, 84 + i * 58, 190, [128, 142, 156][i], 'dim')), s: tile(198, 104, 148, 76, '合起来：\n要等 9 秒', 'l', { ...BIG, wait: 350 }), t1: label(272, 210, '这才看得到', 'l', BIG) } },
    { say: '[l:emergent] 是“合起来才冒出来”，[bad:不是]“紧急”。', en: '[l:emergent] is not **emergency**', draw: { a: tile(16, 86, 154, 52, 'emergent', 'l', BIG), at: label(93, 172, '合起来才出现 ✓', 'ok', BIG), l: line(180, 66, 180, 206, 'dim'), b: tile(190, 86, 154, 52, 'emergency', 'dim', BIG), bt: label(267, 172, '紧急 ✕', 'bad', BIG) } },
    { say: '[a:现成的]、[b:可复用的]，和[l:新写的]合在一起测。', en: '[b:reusable] + [a:off-the-shelf] + [l:new]', draw: { ...each('k', seq(3), i => tile(14, 62 + i * 58, 140, 44, ['买来的现成系统', '可复用的部件', '新写的部件'][i], ['a', 'b', 'l'][i], W)), ...each('g', seq(3), i => arrow(160, 84 + i * 58, 214, [126, 142, 158][i], ['a', 'b', 'l'][i])), s: tile(222, 100, 124, 84, '一起测', '', BIG) } },
    { say: '[a:不同小组]做的，也到这时才合起来。', en: 'from different [a:team members or sub-teams]', draw: { ...each('b', seq(2), i => box(14, 50 + i * 98, 160, 86, ['Raj 的小组', 'Wei 的小组'][i], ['a', 'b'][i])), ...each('k', seq(2), i => tile(30, 80 + i * 98, 128, 42, ['做订单', '做厨房屏幕'][i], ['a', 'b'][i], W)), ...each('g', seq(2), i => arrow(180, 94 + i * 98, 222, [126, 158][i], ['a', 'b'][i])), s: tile(230, 100, 116, 84, '合到一起\n再测', '', BIG) } },
  ],
  after: 0, at: { q08: 3 },
};

// ---- 用例测试 ----
const CH = ['订单', '付款', '厨房', '小票'], line4 = (tp, tg, wait = 0) => ({ uc: tile(100, 48, 160, 48, '用例：买一份饭', 'a', BIG), u: disc(44, 72, 28, 'Aina', ''), ug: arrow(76, 72, 95, 72, 'dim'), ...each('p', seq(4), i => tile(10 + i * 89, 156, 72, 52, CH[i], tp, W)), ...each('g', seq(3), i => arrow(84 + i * 89, 182, 96 + i * 89, 182, tg, { wait: i * wait })), d: arrow(150, 100, 50, 150, 'dim') });
export const n09 = {
  cover: [2, '4 40 352 176'],
  frames: [
    { say: '一个[a:用例]：Aina 买一份饭。', en: 'one [a:use case]', draw: line4('dim', 'dim') },
    { say: '做完它，要用到[b:好几个部件]。', en: 'it involves [b:several components]', draw: line4('b', 'dim') },
    { say: '测这一个用例，就[ok:逼]着它们互相来往。', en: 'it [ok:forces the interactions to occur]', draw: { ...line4('b', 'ok', 300), t: label(180, 242, '3 次来往，都测到了', 'ok', BIG) } },
    { say: '测了哪些部件、哪些来往？看[l:时序图]。', en: 'the [l:sequence diagram] shows them', draw: { ...lives(['Aina', '订单', '付款', '厨房'], { w: 74, tone: ['', 'b', 'b', 'b'] }), ...msg(0, 0, 1, 4, 100, '下单', 'l'), ...msg(1, 1, 2, 4, 146, '收钱', 'l', 200), ...msg(2, 1, 3, 4, 206, '做饭', 'l', 400, 1.5) } },
    { say: '问看哪种图，选[l:时序图]，[bad:不选]类图。', en: '[l:sequence diagram], not class diagram', draw: vote([['时序图：谁发消息给谁\nsequence diagram', true], ['类图：有哪些类\nclass diagram', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2,
};

// ---- 测试政策 ----
const RULE = [['菜单里的所有功能', 'all functions'], ['同一个菜单里的组合', 'combinations'], ['对的、错的输入', 'correct and incorrect']];
export const n10 = {
  cover: [2, '20 44 320 200'],
  frames: [
    { say: '要是每一种都测，[bad:测不完]。', en: '[bad:exhaustive testing is impossible]', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 70, 96, 60, ['20 种菜', '20 种加料', '20 种付法'][i], '', W)), ...each('x', seq(2), i => label(121 + i * 118, 106, '×', '', BIG)), g: arrow(180, 138, 180, 162, 'bad'), r: tile(90, 170, 180, 52, '8000 种', 'bad', { ...BIG, wait: 350 }) } },
    { say: '所以先定[l:政策]：要[l:测到什么程度]。', en: 'it [l:defines the required test coverage]', draw: { b: box(50, 50, 260, 180, '测试政策', 'l'), ...each('r', seq(3), i => tile(68, 82 + i * 48, 224, 38, `规矩 ${i + 1}`, 'l', W)) } },
    { say: '规矩 1：从菜单进得去的[a:所有功能]，都要测。', en: '[a:all functions] in the **menus**', draw: { b: box(60, 46, 190, 196, '菜单', 'a'), ...each('k', seq(4), i => tile(74, 74 + i * 41, 162, 34, ['点餐', '付款', '退款', '看历史'][i], 'a', W)), ...each('v', seq(4), i => label(280, 96 + i * 41, '✓', 'ok', { ...BIG, wait: i * 200 })) } },
    { say: '规矩 2：同一个菜单里的，还要测[b:组合]。', en: '[b:combinations] from the **same menu**', draw: { b: box(16, 60, 140, 164, '加料菜单', 'b'), ...each('k', seq(3), i => tile(30, 90 + i * 43, 112, 34, ['加饭', '加辣', '加蛋'][i], i < 2 ? 'b' : 'dim', W)), g: arrow(162, 130, 202, 130, 'b'), c: tile(210, 98, 134, 66, '加饭 + 加辣\n一起点', 'b', { ...W, wait: 300 }) } },
    { say: '规矩 3：要用户填的，[ok:对的]、[bad:错的]都试。', en: '[ok:correct] and [bad:incorrect] input', draw: { f: tile(16, 114, 120, 56, '要几份？', '', BIG), g0: arrow(142, 130, 196, 96, 'ok'), g1: arrow(142, 154, 196, 188, 'bad'), a: tile(204, 70, 140, 50, '填 3', 'ok', BIG), b: tile(204, 164, 140, 50, '填“很多”', 'bad', BIG) } },
    { say: '要有政策，是因为[bad:全测做不到]。', en: 'why? [bad:exhaustive testing is impossible]', draw: { b: box(50, 40, 260, 196, '测试政策', 'l'), ...each('r', seq(3), i => tile(68, 70 + i * 54, 224, 46, RULE[i].join('\n'), ['a', 'b', 'ok'][i], W)) } },
  ],
  after: 5, at: { q11: 0 },
};

// ---- 发布测试是什么 ----
export const n12 = {
  cover: [0, '6 48 348 186'],
  frames: [
    { say: '这个版本，要给[b:开发团队以外]的人用。', en: 'for use [b:outside the development team]', draw: { d: box(12, 56, 130, 170, '开发团队', ''), d0: disc(77, 112, 26, 'Raj', ''), d1: disc(77, 180, 26, 'Wei', ''), g: arrow(148, 142, 258, 142, 'l'), v: tile(166, 98, 72, 34, '第 1 版', 'l', { ...W, from: { x: 60, y: 98 } }), u0: disc(304, 96, 32, 'Siti', 'b'), u1: disc(304, 186, 32, 'Aina', 'b') } },
    { say: '目标：让[l:供应方]相信，它[ok:够好了]。', en: '[l:convince the supplier]: **good enough for use**', draw: { r: box(14, 60, 150, 160, '测试结果', 'ok'), ...each('k', seq(3), i => tile(28, 90 + i * 42, 122, 34, ['能点餐 ✓', '够快 ✓', '不死机 ✓'][i], 'ok', { ...W, wait: i * 200 })), g: arrow(170, 142, 214, 142, 'ok'), s: disc(272, 142, 46, '供应方', 'l'), t: label(272, 214, '“可以给人用了”', 'l', BIG) } },
    { say: '要证明这三样，正常使用[ok:不会失效]。', en: 'in **normal use** it does not fail', draw: cue([['该做的都做得到', '功能', 'functionality', 'a'], ['不让人等太久', '性能', 'performance', 'b'], ['靠得住', '可靠性', 'dependability', 'ok']], { w: 126 }) },
    { say: '通常是[a:黑盒]：用例只从[a:系统规格]来。', en: '[a:black-box]: only from the **system specification**', draw: { s: tile(14, 62, 130, 56, '系统规格', 'a', BIG), g0: arrow(79, 124, 79, 156, 'a'), c: tile(14, 162, 130, 50, '测试用例', 'a', W), g1: arrow(150, 187, 200, 160, 'a'), b: tile(208, 92, 136, 100, '看不见里面', 'dim', W), t: label(276, 78, '第 1 版', 'a', BIG) } },
    { say: '要说服的是 [l:supplier]，[bad:不是] customer。', en: '[l:supplier] or [b:customer]?', draw: { a: tile(16, 66, 154, 52, 'supplier\n供应方', 'l', W), g0: arrow(93, 124, 93, 156, 'l'), at: label(93, 182, '发布测试', 'l', BIG), ae: label(93, 204, 'release testing', 'l'), l: line(180, 56, 180, 220, 'dim'), b: tile(190, 66, 154, 52, 'customer\n客户', 'b', W), g1: arrow(267, 124, 267, 156, 'b'), bt: label(267, 182, '验收测试', 'b', BIG), be: label(267, 204, 'acceptance testing', 'b') } },
  ],
  after: 4, at: { 'q13.1': 3 },
};

// ---- 发布测试的 3 种做法 ----
const DAY = ['登录', '改菜单', '看卖了多少', '打印'];
const story = more => ({ u: disc(36, 74, 26, 'Siti', 'b'), t: text(74, 70, '早上开门前，先登录，把今天的', 'b'), t1: text(74, 90, '菜单改好，再看昨天的账，打印。', 'b'), ...each('k', seq(4), i => tile(8 + i * 88, 130, 80, 52, DAY[i], 'b', { ...W, wait: i * 200 })), ...more });
export const n14 = {
  cover: [2, '2 40 356 150'],
  frames: [
    { say: '第 1 种，[a:基于需求]：一条一条看，每条写测试。', en: '[a:requirements-based]: **examine each requirement**', draw: { ...each('r', seq(3), i => tile(14, 62 + i * 60, 140, 46, ['能退款', '3 秒内出单', '能换语言'][i], 'a', W)), ...each('g', seq(3), i => arrow(160, 85 + i * 60, 200, 85 + i * 60, 'a')), k0: tile(208, 62, 66, 46, '测试 1', 'ok', W), k1: tile(280, 62, 66, 46, '测试 2', 'ok', W), k2: tile(208, 122, 66, 46, '测试 3', 'ok', W), k3: tile(208, 182, 66, 46, '测试 4', 'ok', W) } },
    { say: '它是[a:确认]：证明做到了。[bad:不是]专门找缺陷。', en: '[a:validation], not **defect testing**', draw: vote([['证明需求做到了\nvalidation testing', true], ['想办法弄坏它\ndefect testing', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '第 2 种，[b:场景测试]：先编一个[b:使用的故事]。', en: '[b:scenario testing]: a **typical** [b:story] of use', draw: story() },
    { say: '从故事里写用例。一个故事，[ok:好几个功能]一起测。', en: 'one scenario, [ok:several functions]', draw: story({ ...each('v', seq(4), i => label(48 + i * 88, 208, '✓', 'ok', { ...BIG, wait: 300 + i * 200 })), h: label(180, 242, '1 个故事，测到 4 个功能', 'ok', BIG) }) },
    { say: '故事要[ok:真实]，用的人听了觉得“我就是这样”。', en: '[ok:realistic]; users can **relate to** it', draw: { a: tile(20, 76, 240, 54, '中午人多，Siti 边卖边改菜单', 'ok', W), av: label(300, 109, '✓', 'ok', BIG), b: tile(20, 162, 240, 54, 'Siti 一分钟改了 900 次菜单', 'dim', W), bv: label(300, 195, '✕', 'bad', BIG) } },
    { say: '第 3 种是[l:测性能]。看词分三种。', en: '**3** ways to do release testing', draw: cue([['each requirement', '基于需求', 'requirements-based', 'a'], ['a story of use', '场景测试', 'scenario testing', 'b'], ['speed and load', '性能测试', 'performance testing', 'l']], { w: 130 }) },
  ],
  after: 5, at: { 'q15.0': 2, 'q15.1': 0 },
};

// ---- 用户测试 ----
const place = (k, x, name, list, tone) => ({ [`${k}b`]: box(x, 52, 158, 176, name, tone), ...each(`${k}k`, seq(3), i => tile(x + 14, 82 + i * 48, 130, 38, list[i], tone, { ...W, wait: tone === 'dim' ? 0 : i * 180 })) });
const LAB = ['很安静', '网很快', '一个人在用'], REAL = ['又吵又热', '网老是断', '一百人排队'];
export const n16 = {
  cover: [2, '8 46 344 188'],
  frames: [
    { say: '请[b:用户或客户]来试，听他们的意见。', en: '[b:users or customers] give **input and advice**', draw: { u0: disc(56, 96, 32, 'Siti', 'b'), u1: disc(56, 188, 32, 'Aina', 'b'), k0: tile(104, 72, 138, 46, '“字太小了”', 'b', W), k1: tile(104, 164, 138, 46, '“退款找不到”', 'b', { ...W, wait: 250 }), g0: arrow(246, 98, 270, 124, 'b'), g1: arrow(246, 186, 270, 160, 'b'), s: tile(274, 106, 76, 72, '点餐\n系统', '', W) } },
    { say: '开发者测的时候，在[a:办公室]里。', en: 'the [a:testing environment]', draw: { ...place('a', 14, '测试的地方', LAB, 'a'), ...place('b', 188, '食堂', ['？', '？', '？'], 'dim') } },
    { say: '用户用的时候，在[bad:真正的食堂]里。', en: "the [bad:user's working environment]", draw: { ...place('a', 14, '测试的地方', LAB, 'a'), ...place('b', 188, '食堂', REAL, 'bad') } },
    { say: '环境不一样，这四样就会受影响。', en: 'the environment affects **4** things', draw: cue([['网老是断', '可靠性', 'reliability', 'a'], ['一百人一起点', '性能', 'performance', 'b'], ['手上有油，按不准', '易用性', 'usability', 'l'], ['有人乱按一通', '健壮性', 'robustness', 'ok']], { w: 130 }) },
    { say: '这些在测试的地方[bad:复制不出来]。所以这步少不了。', en: 'they [bad:cannot be replicated] in a **testing environment**', draw: { ...place('a', 14, '测试的地方', LAB, 'dim'), ...place('b', 188, '食堂', REAL, 'bad'), t: label(180, 256, '搬不过去 ✕', 'bad', BIG) } },
    { say: '理由是[ok:环境不一样]，不是开发者不会测。', en: 'why? the [ok:environment] is different', draw: vote([['用户的环境不一样', true], ['开发者不会测试', false], ['前面测得不够多', false]]) },
  ],
  after: 5,
};

// ---- 验收测试的 6 步 ----
const SIX = [['1 定标准', 'define', '测试标准', 'test criteria'], ['2 计划', 'plan', '测试计划', 'test plan'], ['3 写测试', 'derive', '测试', 'tests'], ['4 运行', 'run', '测试结果', 'test results'], ['5 商量', 'negotiate', '测试报告', 'testing report'], ['6 收下或拒绝', 'accept or reject', '', '']];
const six = (ts, to) => ({ ...each('s', seq(6), i => tile(30, 20 + i * 43, 140, 38, `${SIX[i][0]}\n${SIX[i][1]}`, ts(i), W)), ...each('g', seq(5), i => arrow(174, 39 + i * 43, 200, 39 + i * 43, to)), ...each('o', seq(5), i => tile(206, 20 + i * 43, 124, 38, `${SIX[i][2]}\n${SIX[i][3]}`, to, W)) });
export const n18 = {
  cover: [4, '24 14 312 264'],
  frames: [
    { say: '第 1 步，先[a:定标准]：做到什么程度才收。', en: '[a:define acceptance criteria]', draw: { u: disc(48, 142, 32, 'Siti', 'a'), g: arrow(86, 142, 114, 142, 'a'), b: box(122, 58, 220, 168, '验收标准', 'a'), ...each('k', seq(3), i => tile(136, 88 + i * 44, 192, 36, ['3 秒内出单', '能退款', '连开一天不死机'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '第 2 到 4 步：[b:计划]，[b:写测试]，[b:运行]。', en: '[b:plan] → [b:derive] → [b:run]', draw: { ...each('k', seq(3), i => tile(14, 62 + i * 60, 90, 46, ['计划', '写测试', '运行'][i], 'b', BIG)), ...each('g', seq(3), i => arrow(108, 85 + i * 60, 132, 85 + i * 60, 'dim')), ...each('v', seq(3), i => tile(138, 62 + i * 60, 206, 46, ['周三上午，在食堂里测', '点 3 份，看要几秒', '2 秒 ✓，小票的字太淡 ✕'][i], '', { ...W, wait: i * 250 })) } },
    { say: '第 5 步，[l:商量]：小问题，双方可以同意先收下。', en: '[l:negotiate] the test results', draw: { a: disc(46, 100, 30, 'Siti', 'l'), b: disc(314, 178, 30, 'Raj', 'a'), a1: tile(86, 78, 170, 44, '“小票的字太淡了”', 'l', W), b1: tile(104, 156, 170, 44, '“下星期改好，行吗？”', 'a', { ...W, wait: 300 }), t: label(180, 238, '“行，先收下”', 'ok', BIG) } },
    { say: '第 6 步，决定[ok:收下]还是[bad:拒绝]。', en: '[ok:accept] or [bad:reject] the system', draw: { s: tile(16, 112, 118, 60, '商量好了', 'l', BIG), g0: arrow(140, 130, 200, 98, 'ok'), g1: arrow(140, 154, 200, 188, 'bad'), a: tile(208, 72, 134, 50, '收下，装上', 'ok', BIG), b: tile(208, 164, 134, 50, '拒绝，退回去', 'bad', BIG) } },
    { say: '6 步的顺序。运行完先[l:商量]，才决定。', en: '**6** stages of acceptance testing', draw: six(i => (i === 4 ? 'l' : i === 5 ? 'ok' : 'a'), 'dim') },
    { say: '前 5 步，每一步都[b:留下一样东西]。', en: 'what each stage **produces**', draw: six(() => 'dim', 'b') },
  ],
  after: 4, at: { 'q20.1': 2, q21: 0 },
};
