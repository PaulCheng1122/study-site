// 第 8 章 ②：开发测试、发布测试、用户测试
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, versus } from './parts.js';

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
