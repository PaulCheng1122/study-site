// 第 2 章 ①：软件过程、过程模型、4 项活动
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, versus, item, vote } from './parts.js';
const DASH = { cls: 'word dash' };
// 一排竖着的流程：rows [[中文, 英文], …]，on：亮到第几个（从 0 数），-1 是全亮
const down = (rows, on = -1, tone = 'a', { x = 60, w = 240, top = 24, h = 42, gap = 10 } = {}) => ({ ...each('f', seq(rows.length), i => tile(x, top + i * (h + gap), w, h, rows[i].join('\n'), on < 0 || i === on ? tone : i < on ? '' : 'dim', W)), ...each('fg', seq(rows.length - 1), i => arrow(x + w / 2, top + i * (h + gap) + h, x + w / 2, top + (i + 1) * (h + gap) - 1, 'dim')) });

// ---- 软件过程和过程模型 ----
export const n01 = {
  cover: [4, '6 40 348 214'],
  frames: [
    { say: '做一个系统，要做[a:一整套活动]。这一套，叫软件过程。', en: 'a [a:structured set of activities]', draw: { p: box(14, 40, 332, 210, '软件过程', 'a'), ...each('k', seq(4), i => tile(30 + (i % 2) * 154, 78 + Math.floor(i / 2) * 82, 146, 66, ['规格', '设计和实现', '确认', '演化'][i], '', { ...BIG, wait: i * 200 })) } },
    { say: '过程有很多种，可是[a:这 4 项都有]。', en: '**specification**, **design and implementation**, **validation**, **evolution**', draw: { ...each('n', seq(2), i => text(14, 60 + i * 116, ['Raj 的团队', 'Wei 的团队'][i], '', BIG)), ...each('k', seq(8), i => tile(14 + (i % 4) * 84, 76 + Math.floor(i / 4) * 116, 78, 48, ['规格', '设计实现', '确认', '演化'][i % 4], i < 4 ? 'a' : 'b', { ...W, wait: i * 80 })) } },
    { say: '[l:过程模型]：把真的过程，[l:简单地画出来]。', en: 'process model: an [l:abstract representation]', draw: { a: box(14, 44, 150, 206, '真的过程', ''), ...each('k', seq(6), i => tile(24 + (i % 2) * 68, 78 + Math.floor(i / 2) * 54, 62, 46, ['开会', '画图', '写代码', '吵架', '测试', '改来改去'][i], '', W)), g: arrow(172, 148, 206, 148, 'l'), b: box(214, 44, 132, 206, '过程模型', 'l'), ...each('m', seq(3), i => tile(232, 80 + i * 56, 96, 38, ['定要求', '做', '查'][i], 'l', { ...W, wait: 300 + i * 150 })), ...each('mg', seq(2), i => arrow(280, 120 + i * 56, 280, 134 + i * 56, 'l')) } },
    { say: '只从[l:一个角度]看，所以不是全部。', en: 'from [l:one particular perspective]', draw: { p: tile(120, 108, 120, 80, '同一个过程', '', BIG), u: disc(40, 80, 28, '甲', 'l'), v: disc(320, 80, 28, '乙', 'b'), g: arrow(70, 92, 116, 116, 'l'), ga: arrow(290, 92, 244, 116, 'b'), t: label(70, 220, '看先后顺序', 'l', BIG), t2: label(290, 220, '看谁负责什么', 'b', BIG) } },
    { say: '过程是[a:真的在做]的事，模型是[l:画出来]的样子。', en: '[a:process] vs process [l:model]', draw: { ...pair('过程', '过程模型', 'a', 'l', { y: 50, h: 190 }), a: tile(24, 96, 134, 60, '一套活动\nactivities', 'a', W), at: label(91, 196, '要去做', '', BIG), b: tile(202, 96, 134, 60, '简化的描述\nabstract', 'l', W), bt: label(269, 196, '用来看、来谈', '', BIG) } },
    { say: '模型[bad:不是]原型，也不是需求文档。', en: 'not a **prototype**', draw: vote([['从一个角度，简化地描述过程\na view of a process', true], ['给客户试的样品\nprototype', false], ['列出需求的文档\nrequirements document', false]]) },
  ],
  after: 4, at: { 'q01.0': 5, 'q01.1': 0, q02: 0 },
};

// ---- 描述过程还要写 3 样 ----
export const n02 = {
  cover: [4, '6 30 348 236'],
  frames: [
    { say: '说一个过程，先说[l:做什么事、谁先谁后]。', en: '[l:activities] and their order', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 112, 96, 72, ['问需求', '设计\n菜单页', '写代码'][i], 'l', { ...W, wait: i * 200 })), ...each('g', seq(2), i => arrow(113 + i * 118, 148, 129 + i * 118, 148, 'l')) } },
    { say: '还可以写[a:产物]：这件事[a:做出来的东西]。', en: '[a:products]: the **outcomes** of an activity', draw: { k: tile(14, 112, 120, 72, '设计菜单页', 'l', BIG), g: arrow(140, 148, 214, 148, 'a'), t: label(178, 130, '做出', 'a', BIG), p: tile(222, 104, 124, 88, '一张设计图', 'a', { ...BIG, from: { x: 60 } }) } },
    { say: '[b:角色]：参加的人，各有什么[b:责任]。', en: '[b:roles]: the **responsibilities** of the people', draw: { k: tile(120, 116, 120, 64, '设计菜单页', 'l', BIG), a: disc(54, 72, 34, 'Aina', 'b'), at: label(54, 130, '画图', 'b', BIG), b: disc(306, 72, 34, 'Siti', 'b'), bt: label(306, 130, '点头', 'b', BIG), c: disc(180, 236, 34, 'Raj', 'b'), ct: label(252, 242, '回答问题', 'b', BIG) } },
    { say: '[ok:前置条件]：开始[ok:以前]，一定是真的。[ok:后置]：做完[ok:以后]。', en: '[ok:pre-condition] → activity → [ok:post-condition]', draw: { a: tile(8, 104, 104, 88, '需求\n已经定了 ✓', 'ok', W), g: arrow(116, 148, 130, 148, 'dim'), k: tile(134, 112, 92, 72, '设计\n菜单页', 'l', W), ga: arrow(230, 148, 244, 148, 'dim'), b: tile(248, 104, 104, 88, '设计图\n写好了 ✓', 'ok', { ...W, wait: 400 }), at: label(60, 224, 'before', 'ok'), bt: label(300, 224, 'after', 'ok') } },
    { say: '合起来：活动，加上这 [l:3 样]。', en: 'products, roles, **pre- and post-conditions**', draw: { p: box(14, 34, 332, 222, '过程描述', 'l'), k: tile(30, 68, 300, 40, '活动和顺序  activities', 'l', W), ...each('v', seq(3), i => tile(30, 118 + i * 44, 300, 38, ['产物  products', '角色  roles', '前置和后置条件  pre- and post-conditions'][i], ['a', 'b', 'ok'][i], { ...W, wait: i * 200 })) } },
    { say: '出题人常改一个词。', en: 'roles = **responsibilities**', draw: vote([['roles：各人的责任', true], ['roles：对人的限制', false], ['conditions：只有做完以后', false]]) },
  ],
  after: 4, at: { 'q03.0': 2, 'q03.1': 3, 'q03.2': 1, q04: 3 },
};

// ---- 3 种过程模型 ----
export const n04 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '[a:瀑布]：阶段[a:分开]，一段做完，再到下一段。', en: '[a:waterfall]: **separate, distinct phases**', draw: { ...each('k', seq(4), i => tile(20 + i * 74, 46 + i * 54, 96, 42, ['定要求', '设计', '写代码', '测试'][i], 'a', { ...BIG, wait: i * 250 })), ...each('g', seq(3), i => line(120 + i * 74, 67 + i * 54, 142 + i * 74, 67 + i * 54, 'dim')), ...each('h', seq(3), i => arrow(142 + i * 74, 67 + i * 54, 142 + i * 74, 98 + i * 54, 'dim')) } },
    { say: '[b:增量开发]：几项活动[b:交织]着，一版一版做。', en: '[b:incremental]: activities are **interleaved**', draw: { ...each('t', seq(3), i => text(12, 87 + i * 62, ['规格', '开发', '确认'][i], '', BIG)), ...each('k', seq(9), i => tile(66 + Math.floor(i / 3) * 96 + (i % 3) * 22, 64 + (i % 3) * 62, 46, 46, '', 'b', { wait: i * 120 })), ...each('v', seq(3), i => label(112 + i * 96, 262, `第 ${i + 1} 版`, 'b', BIG)) } },
    { say: '[ok:集成与配置]：拿[ok:现成的]部件，拼起来。', en: '[ok:integration and configuration]: **existing components**', draw: { ...each('k', seq(3), i => tile(14, 54 + i * 68, 120, 54, ['买来的菜单', '买来的付款', '买来的报表'][i], 'ok', W)), ...each('g', seq(3), i => arrow(140, 81 + i * 68, 196, 124 + i * 24, 'ok')), s: tile(204, 96, 142, 104, '点餐系统', '', BIG) } },
    { say: '合起来 3 种。', en: 'three **software process models**', draw: { ...item(0, '一段接一段', 'waterfall model', 'a', { y: 70 }), ...item(1, '交织着，一版一版', 'incremental development', 'b', { y: 146 }), ...item(2, '拿现成的拼', 'integration and configuration', 'ok', { y: 222 }) } },
    { say: '只有[a:瀑布]一定是计划驱动，另外两种[l:都行]。', en: '[a:plan-driven]; the others **may be plan-driven or agile**', draw: { ...each('k', seq(3), i => tile(14, 50 + i * 68, 140, 52, ['瀑布', '增量开发', '集成与配置'][i], ['a', 'b', 'ok'][i], BIG)), ...each('p', seq(3), i => tile(168, 50 + i * 68, 86, 52, '计划驱动', 'a', W)), ...each('q', [1, 2], i => tile(260, 50 + i * 68, 86, 52, '敏捷', 'l', W)), x: tile(260, 50, 86, 52, '✕', 'dim', DASH) } },
    { say: '真的大系统，多半[l:三种都用一点]。', en: 'most **large systems** use [l:all of these models]', draw: { p: box(14, 44, 332, 206, '一个很大的系统', 'l'), ...each('k', seq(3), i => tile(30 + i * 104, 84, 92, 68, ['核心部分', '界面', '付款'][i], '', { ...BIG, wait: i * 150 })), ...each('v', seq(3), i => tile(30 + i * 104, 166, 92, 62, ['瀑布', '增量', '买现成'][i], ['a', 'b', 'ok'][i], { ...BIG, wait: 300 + i * 150 })) } },
    { say: '看词认模型。', en: 'match the **words**', draw: cue([['separate phases', '瀑布', 'waterfall', 'a'], ['interleaved', '增量开发', 'incremental development', 'b'], ['existing\ncomponents', '集成与配置', 'integration, configuration', 'ok']], { w: 120 }) },
  ],
  after: 3, at: { 'q06.0': 1, 'q06.1': 2, 'q06.2': 4 },
};

// ---- 瀑布 5 个阶段 ----
const FALL = ['Requirements\ndefinition', 'System and\nsoftware design', 'Implementation\nand unit testing', 'Integration and\nsystem testing', 'Operation and\nmaintenance'];
const fall = (n, on, tone = 'a') => ({ ...each('k', seq(n), i => tile(10 + i * 56, 22 + i * 52, 116, 44, FALL[i], on.includes(i) ? tone : '', W)), ...each('g', seq(n - 1), i => line(128 + i * 56, 44 + i * 52, 154 + i * 56, 44 + i * 52, 'dim')), ...each('h', seq(n - 1), i => arrow(154 + i * 56, 44 + i * 52, 154 + i * 56, 72 + i * 52, 'dim')) });
export const n05 = {
  cover: [4, '4 12 352 274'],
  frames: [
    { say: '第一段：把[a:需求]问清楚，定下来。', en: '[a:requirements] analysis and definition', draw: { ...fall(1, [0]), t: tile(150, 150, 180, 60, '能点餐、能付款', 'a', W) } },
    { say: '第二段：[a:设计]系统和软件。', en: 'system and software [a:design]', draw: { ...fall(2, [1]), t: tile(150, 180, 180, 60, '画出三大块，怎么连', 'a', W) } },
    { say: '第三段：[b:写代码]，顺便测[b:每一小块]。', en: '[b:implementation] and [b:unit testing]', draw: { ...fall(3, [2], 'b'), t: tile(20, 220, 90, 44, '付款 ✓', 'b', W), t2: tile(118, 220, 90, 44, '菜单 ✓', 'b', W) } },
    { say: '第四段：[ok:合起来]，测[ok:整个系统]。', en: '[ok:integration] and [ok:system testing]', draw: { ...fall(4, [3], 'ok'), t: tile(14, 200, 140, 56, '付款 + 菜单 ✓', 'ok', W) } },
    { say: '第五段：[l:用起来]，以后一直[l:维护]。5 段齐了。', en: '[l:operation] and [l:maintenance]', draw: fall(5, [4], 'l') },
    { say: '测试分两次：[b:小块]跟写代码一起，[ok:整个]跟集成一起。', en: '[b:unit] testing, [ok:system] testing', draw: { ...pair('第三段', '第四段', 'b', 'ok', { y: 40, h: 212 }), a: tile(24, 78, 134, 50, '写代码', '', BIG), a1: tile(24, 140, 134, 56, '单元测试\nunit testing', 'b', W), at: label(91, 228, '一小块一小块', 'b', BIG), b: tile(202, 78, 134, 50, '集成', '', BIG), b1: tile(202, 140, 134, 56, '系统测试\nsystem testing', 'ok', W), bt: label(269, 228, '整个一起', 'ok', BIG) } },
    { say: '缺点：要[bad:做完]一段才能走。中途要改，很难。', en: 'hard to [bad:accommodate change]', draw: { ...each('k', seq(4), i => tile(10 + i * 88, 128, 76, 52, ['定义', '设计', '代码', '测试'][i], i < 2 ? '' : i === 2 ? 'b' : 'dim', BIG)), ...each('g', seq(3), i => arrow(88 + i * 88, 154, 96 + i * 88, 154, 'dim')), q: tile(150, 40, 170, 46, '“我想加送餐”', 'bad', BIG), l: line(150, 63, 48, 63, 'bad'), h: arrow(48, 63, 48, 122, 'bad'), t: label(180, 232, '前面几段都要重做', 'bad', BIG) } },
  ],
  after: 4, at: { 'q07.0': 2, 'q07.1': 5, q08: 3 },
};

// ---- 增量开发的图 ----
const mid = on => ({ m: box(104, 34, 128, 236, '', 'b'), mt: label(168, 56, 'Concurrent activities', 'b'), ...each('a', seq(3), i => tile(114, 70 + i * 66, 108, 46, ['Specification', 'Development', 'Validation'][i], on ? 'b' : '', W)), ...each('u', seq(2), i => arrow(154, 134 + i * 66, 154, 120 + i * 66, 'b')), ...each('d', seq(2), i => arrow(182, 118 + i * 66, 182, 132 + i * 66, 'b')) });
const out = (n, tone = 'ok') => ({ ...each('o', seq(n), i => tile(266, 70 + i * 66, 88, 46, ['Initial\nversion', 'Intermediate\nversions', 'Final\nversion'][i], tone, { ...W, wait: i * 200 })), ...each('r', seq(n), i => arrow(236, (i === 2 ? 93 : 84) + i * 66, 262, (i === 2 ? 93 : 84) + i * 66, 'ok')), ...each('b', seq(Math.min(n, 2)), i => arrow(262, 104 + i * 66, 236, 104 + i * 66, 'dim')) });
const start = tone => ({ s: tile(4, 136, 80, 46, 'Outline\ndescription', tone, W), sg: arrow(86, 159, 101, 159, 'dim') });
export const n07 = {
  cover: [3, '2 28 356 250'],
  frames: [
    { say: '开头，只有一个[a:大概的描述]。', en: '[a:outline description]', draw: { u: disc(70, 90, 40, 'Siti', ''), q: tile(126, 62, 214, 56, '“我想要一个点餐的东西”', 'a', W), s: tile(40, 180, 130, 56, 'Outline\ndescription', 'a', W), t: text(184, 212, '不用写全', 'a', BIG) } },
    { say: '中间：规格、开发、确认，[b:同时来回]做。', en: '[b:concurrent activities]', draw: { ...start(''), ...mid(true) } },
    { say: '做出[ok:最初版]，给客户看。看完，又回到中间改。', en: '[ok:initial version]', draw: { ...start(''), ...mid(false), ...out(1) } },
    { say: '改出很多个[ok:中间版]，最后才是[ok:最终版]。图齐了。', en: '[ok:intermediate versions] → [ok:final version]', draw: { ...start('a'), ...mid(true), ...out(3) } },
    { say: '记法：左 [a:1]，中 [b:3]，右 [ok:3]。', en: '1 → 3 → 3', draw: { ...each('n', seq(3), i => label([44, 168, 298][i], 62, ['1', '3', '3'][i], ['a', 'b', 'ok'][i], BIG)), a: tile(4, 122, 80, 52, '大概的\n描述', 'a', W), ...each('k', seq(3), i => tile(114, 84 + i * 48, 108, 40, ['规格', '开发', '确认'][i], 'b', W)), ...each('v', seq(3), i => tile(250, 84 + i * 48, 100, 40, ['最初版', '中间版', '最终版'][i], 'ok', W)), g: arrow(88, 148, 108, 148, 'dim'), ga: arrow(226, 148, 244, 148, 'dim') } },
    { say: '点餐系统这样长大：每一版，多一点。', en: 'one **version** after another', draw: { ...each('v', seq(3), i => box(14 + i * 116, 56, 100, 180, ['最初版', '中间版', '最终版'][i], 'ok')), ...each('k', [0, 1, 2, 3, 4, 5], i => { const c = [0, 1, 1, 2, 2, 2][i], r = [0, 0, 1, 0, 1, 2][i]; return tile(24 + c * 116, 92 + r * 46, 80, 38, ['看菜单', '点餐', '付款'][r], r === c ? 'ok' : '', { ...W, wait: c * 250 }); }) } },
  ],
  after: 3, at: { 'q10.0': 1, 'q10.1': 0, 'q10.2': 3, q11: 1 },
};

// ---- 设计过程的图 ----
const IN = ['Platform\ninformation', 'Requirements\nspecification', 'Data\ndescription'], OUT = ['System architecture', 'Database specification', 'Interface specification', 'Component specification'];
const dIn = t => ({ i: box(24, 12, 312, 78, 'Design inputs', t), ...each('p', seq(3), i => tile(36 + i * 98, 38, 92, 42, IN[i], t, W)) });
const dAct = (t, one = null) => { const c = i => (one === null ? t : one.includes(i) ? 'b' : ''); return { a: box(24, 104, 312, 92, 'Design activities', t), ...each('q', seq(3), i => tile([32, 144, 240][i], 126, [100, 84, 88][i], 30, ['Architectural', 'Interface', 'Component'][i], c(i), W)), q3: tile(130, 162, 100, 28, 'Database', c(3), W), ...each('w', seq(2), i => arrow([133, 229][i], 141, [142, 238][i], 141, 'dim')), w2: arrow(90, 157, 128, 170, 'dim'), w3: arrow(266, 157, 232, 170, 'dim') }; };
const dOut = t => ({ o: box(6, 210, 348, 78, 'Design outputs', t), ...each('r', seq(4), i => tile(11 + (i % 2) * 171, 232 + Math.floor(i / 2) * 27, 167, 24, OUT[i], t, W)) });
const dg = { j0: arrow(180, 91, 180, 102, 'dim'), j1: arrow(180, 197, 180, 208, 'dim') };
export const n15 = {
  cover: [3, '2 6 356 288'],
  frames: [
    { say: '[a:输入 3 个]：平台信息、需求规格、数据描述。', en: '[a:design inputs]', draw: { ...dIn('a'), ...each('z', seq(3), i => label(82 + i * 98, 118, ['用什么机器跑', '要做什么', '有哪些数据'][i], '')) } },
    { say: '[b:活动 4 个]：架构、接口、部件，加上数据库。', en: '[b:design activities]', draw: { ...dIn(''), ...dAct('b'), j0: dg.j0 } },
    { say: '上排往右走；[b:架构]和[b:部件]，都指向下面的数据库设计。', en: 'both point to [b:database design]', draw: { ...dIn(''), ...dAct('', [0, 2, 3]), j0: dg.j0 } },
    { say: '[ok:输出 4 个]：一份架构，三份规格。图齐了。', en: '[ok:design outputs]', draw: { ...dIn('a'), ...dAct('b'), ...dOut('ok'), ...dg } },
    { say: '做什么，就[ok:出什么]。', en: 'each **activity** has its [ok:output]', draw: { ...each('k', seq(4), i => tile(10, 34 + i * 62, 126, 46, ['架构设计\narchitectural', '数据库设计\ndatabase', '接口设计\ninterface', '部件设计\ncomponent'][i], 'b', W)), ...each('g', seq(4), i => arrow(142, 57 + i * 62, 170, 57 + i * 62, 'dim')), ...each('v', seq(4), i => tile(177, 34 + i * 62, 174, 46, ['系统架构\nsystem architecture', '数据库规格\ndatabase specification', '接口规格\ninterface specification', '部件规格\ncomponent specification'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '带 specification 的不都是输出。[a:需求规格]是[a:输入]。', en: '[a:requirements specification] = [a:input]', draw: vote([['输入：需求规格\nrequirements specification', true], ['输入：接口规格\ninterface specification', false], ['输入：系统架构\nsystem architecture', false]]) },
  ],
  after: 3, at: { 'q20.0': 0, 'q20.1': 4, 'q20.2': 2 },
};

// ---- 测试 3 阶段 ----
const T3 = ['部件测试\ncomponent', '系统测试\nsystem', '验收测试\nacceptance'];
const t3 = (on, back) => ({ ...each('k', seq(3), i => tile(10 + i * 120, 112, 100, 60, T3[i], on === i || on === 9 ? ['a', 'b', 'ok'][i] : '', W)), ...each('g', seq(2), i => arrow(112 + i * 120, 142, 128 + i * 120, 142, 'dim')), ...(back ? { l0: line(300, 174, 300, 214, 'bad'), l1: line(300, 214, 60, 214, 'bad'), l2: arrow(60, 214, 60, 176, 'bad') } : {}) });
export const n17 = {
  cover: [4, '4 96 352 128'],
  frames: [
    { say: '第一个，[a:部件测试]：一个个[a:单独]测。', en: '[a:component testing]: tested **independently**', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 96, 96, 72, ['菜单', '购物车', '付款'][i], 'a', BIG)), ...each('m', seq(3), i => label(62 + i * 118, 204, '✓', 'ok', { ...BIG, wait: 200 + i * 250 })) } },
    { say: '第二个，[b:系统测试]：[b:整个]一起测。', en: '[b:system testing]: the system **as a whole**', draw: { p: box(14, 70, 332, 130, '点餐系统', 'b'), ...each('k', seq(3), i => tile(30 + i * 104, 108, 92, 66, ['菜单', '购物车', '付款'][i], '', BIG)), ...each('g', seq(2), i => line(122 + i * 104, 141, 134 + i * 104, 141, 'b')), t: label(180, 236, '合起来才有的特性，这时才看得到', 'b', BIG) } },
    { say: '第三个，[ok:客户测试]：用[ok:客户的数据]。图里叫验收测试。', en: '[ok:customer testing] = **acceptance testing**', draw: { u: disc(60, 148, 42, 'Siti', 'ok'), g: arrow(108, 148, 156, 148, 'ok'), t: label(132, 128, '真的菜单', 'ok'), p: tile(164, 104, 182, 88, '点餐系统', '', BIG), t2: label(255, 224, '合不合食堂的需要？', 'ok', BIG) } },
    { say: '顺序：[a:部件] → [b:系统] → [ok:验收]。', en: 'component → system → acceptance', draw: t3(9, false) },
    { say: '验收查出问题，[bad:回到开头]，从部件测试再来。', en: 'back to [bad:component testing]', draw: { ...t3(9, true), t: label(180, 238, '改好的部件，要从头测', 'bad', BIG) } },
    { say: '别选成回到系统测试。', en: '**component → system → acceptance → component**', draw: vote([['回到部件测试\ncomponent testing', true], ['回到系统测试\nsystem testing', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '看词认阶段。', en: 'match the **words**', draw: cue([['independently', '部件测试', 'component testing', 'a'], ['as a whole,\nemergent', '系统测试', 'system testing', 'b'], ["customer's data", '客户（验收）测试', 'customer / acceptance', 'ok']]) },
  ],
  after: 4, at: { 'q22.0': 4, 'q22.1': 1, 'q22.2': 2, q23: 0 },
};

// ===== 下面是应会的图 =====

// ---- 计划驱动和敏捷 ----
export const n03 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '[a:计划驱动]：所有事[a:提前计划好]，再对照着看进度。', en: '[a:plan-driven]: **planned in advance**, progress **measured against** the plan', draw: { t0: text(10, 81, '计划', 'a', BIG), t1: text(10, 191, '实际', '', BIG), ...each('p', seq(4), i => tile(56 + i * 74, 54, 68, 48, ['需求', '设计', '代码', '测试'][i], 'a', W)), ...each('r', seq(2), i => tile(56 + i * 74, 164, 68, 48, ['需求 ✓', '设计 ✓'][i], '', { ...W, wait: 300 + i * 200 })), ...each('l', seq(2), i => line(90 + i * 74, 104, 90 + i * 74, 162, 'dim')), t: label(180, 248, '对照一下，做到第二格', 'a', BIG) } },
    { say: '[b:敏捷]：计划[b:一点一点]做，要改就改。', en: '[b:agile]: planning is **incremental**', draw: { ...each('k', seq(3), i => box(14 + i * 116, 70, 100, 150, ['这两周', '下两周', '再下两周'][i], i ? 'dim' : 'b')), ...each('v', seq(2), i => tile(24, 106 + i * 50, 80, 42, ['菜单', '点餐'][i], 'b', W)), ...each('q', [1, 2], i => label(64 + i * 116, 152, i === 1 ? '到时再定' : '？', 'dim', BIG)) } },
    { say: '实际上，多半[l:两种都有一点]。', en: '**elements of both**', draw: { a: tile(20, 64, 150, 60, '大的时间：先定好', 'a', W), b: tile(190, 64, 150, 60, '每两周做什么：再说', 'b', W), ga: arrow(95, 128, 150, 172, 'a'), gb: arrow(265, 128, 210, 172, 'b'), c: tile(90, 180, 180, 60, 'Raj 的团队', 'l', W) } },
    { say: '没有哪一种就是[ok:对]的，哪一种就是[bad:错]的。', en: 'no [ok:right] or [bad:wrong] software processes', draw: vote([['看情况选，也可以混着用', true], ['敏捷总是比计划驱动好', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '看词认。', en: 'match the **words**', draw: cue([['in advance,\nmeasured against', '计划驱动', 'plan-driven', 'a'], ['incremental,\neasier to change', '敏捷', 'agile', 'b']]) },
  ],
  after: 4, at: { 'q05.0': 0, 'q05.1': 3 },
};

// ---- 瀑布什么时候合适 ----
export const n06 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '阶段分得[bad:太死]，要求一变就很难应付。', en: '[bad:inflexible] stages', draw: { ...each('k', seq(3), i => box(14 + i * 116, 90, 100, 110, ['需求', '设计', '代码'][i], '')), ...each('x', seq(3), i => label(64 + i * 116, 156, ['锁上了', '锁上了', '在做'][i], i < 2 ? 'dim' : 'a', BIG)), q: tile(80, 28, 200, 44, '“要求改一下”', 'bad', BIG), t: label(180, 236, '回不去', 'bad', BIG) } },
    { say: '所以要求[ok:很清楚]、[ok:不太会变]，才合适。', en: '[ok:well understood], changes [ok:limited]', draw: { ...each('k', seq(2), i => tile(30, 66 + i * 90, 210, 66, ['需求弄得很清楚\nwell understood', '以后改得不多\nlimited changes'][i], 'ok', { ...W, wait: i * 200 })), ...each('m', seq(2), i => label(290, 104 + i * 90, '✓', 'ok', BIG)) } },
    { say: '公司的业务系统，需求[bad:很少]是稳定的。', en: '[bad:few] business systems have **stable** requirements', draw: { ...each('k', seq(10), i => tile(20 + (i % 5) * 66, 70 + Math.floor(i / 5) * 66, 56, 52, i === 0 ? '稳定' : '会变', i === 0 ? 'ok' : 'bad', { ...W, wait: i * 60 })), t: label(180, 236, 'few = 很少', 'bad', BIG) } },
    { say: '[l:很大]的项目，[l:几个地点]一起做：有计划，好协调。', en: '**large** projects at [l:several sites]: helps **coordinate**', draw: { p: tile(130, 116, 100, 64, '同一份计划', 'l', W), ...each('k', seq(4), i => tile([14, 236, 14, 236][i], [44, 44, 206, 206][i], 110, 48, ['槟城', '吉隆坡', '新加坡', '怡保'][i], '', { ...BIG, wait: i * 150 })), ...each('g', seq(4), i => line([110, 250, 110, 250][i], [94, 94, 204, 204][i], [146, 214, 146, 214][i], [114, 114, 182, 182][i], 'l')) } },
    { say: '什么时候选瀑布？', en: 'when to use **waterfall**', draw: vote([['需求清楚，几乎不变', true], ['客户每周都改', false], ['两周就要第一版', false]]) },
  ],
  after: 4, at: { 'q09.0': 4, 'q09.1': 3 },
};

// ---- 增量的 3 个好处 ----
export const n08 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '好处一：要求变了，要[a:重做的比较少]。', en: 'the **cost** of change is [a:reduced]', draw: { t0: text(14, 74, '瀑布', '', BIG), ...each('k', seq(4), i => tile(70 + i * 70, 50, 64, 44, ['需求', '设计', '代码', '文档'][i], 'bad', W)), t0b: text(70, 118, '全部重做', 'bad', BIG), t1: text(14, 194, '增量', 'a', BIG), ...each('v', seq(4), i => tile(70 + i * 70, 170, 64, 44, `第 ${i + 1} 块`, i === 2 ? 'a' : 'ok', W)), t1b: text(70, 238, '只改这一块', 'a', BIG) } },
    { say: '好处二：客户[b:看得到]，早早说出意见。', en: 'easier to get [b:customer feedback]', draw: { p: box(14, 70, 140, 156, '第 1 版', ''), k: tile(28, 110, 112, 44, '菜单', '', BIG), k2: tile(28, 166, 112, 44, '点餐', '', BIG), g: arrow(162, 148, 202, 148, 'dim'), u: disc(246, 148, 38, 'Siti', 'b'), t: label(270, 76, '“图片大一点”', 'b', BIG), t2: label(270, 226, '“价钱放前面”', 'b', BIG) } },
    { say: '好处三：有用的软件，[ok:更早]用得上。', en: '[ok:more rapid] delivery and deployment', draw: { l: arrow(20, 226, 344, 226, 'dim'), ...each('m', seq(6), i => label(52 + i * 54, 250, `${i + 1} 月`, 'dim')), t0: text(20, 66, '增量', 'ok', BIG), a: tile(106, 48, 230, 36, '2 月就开始用', 'ok', W), t1: text(20, 146, '瀑布', '', BIG), b: tile(292, 128, 56, 36, '才能用', '', W), h: line(106, 146, 288, 146, 'dim') } },
    { say: '别混：[bad:要写的软件变少]，是复用的好处，不是增量的。', en: 'less software → **reuse**', draw: vote([['改变的成本变低\ncost of change', true], ['要写的软件变少\nless software', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '3 个好处放一起。', en: 'three **benefits**', draw: { ...item(0, '改起来便宜', 'cost of change is reduced', 'a', { y: 70 }), ...item(1, '早早听到意见', 'customer feedback', 'b', { y: 146 }), ...item(2, '交得快、早用上', 'rapid delivery and deployment', 'ok', { y: 222 }) } },
  ],
  after: 4, at: { 'q12.0': 3, 'q12.1': 1 },
};

// ---- 增量的 2 个问题 ----
export const n09 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '问题一：经理[bad:看不见]过程。没有定期交的文档。', en: 'the process is [bad:not visible]', draw: { u: disc(54, 148, 40, '经理', ''), g: arrow(100, 148, 160, 148, 'dim'), p: box(168, 60, 178, 176, '开发过程', 'dim'), q: label(257, 158, '做到哪了？', 'bad', BIG), t: label(180, 264, '每版都写文档，又不划算', '', BIG) } },
    { say: '问题二：一块块往上加，[bad:结构越来越乱]。', en: 'structure tends to [bad:degrade]', draw: { ...each('b', seq(3), i => box(8 + i * 118, 50, 108, 190, ['第 1 版', '第 4 版', '第 9 版'][i], ['ok', 'b', 'bad'][i])), k0: tile(24, 100, 76, 44, '', 'ok'), k1: tile(24, 160, 76, 44, '', 'ok'), m0: tile(138, 90, 50, 40, '', 'b'), m1: tile(170, 124, 50, 40, '', 'b'), m2: tile(140, 172, 72, 40, '', 'b'), x0: tile(254, 84, 50, 34, '', 'bad'), x1: tile(288, 104, 52, 34, '', 'bad'), x2: tile(256, 132, 60, 34, '', 'bad'), x3: tile(292, 158, 46, 34, '', 'bad'), x4: tile(254, 184, 56, 34, '', 'bad') } },
    { say: '花时间和钱[ok:重构]，结构才不会坏下去。', en: 'spend time and money on [ok:refactoring]', draw: { a: box(14, 56, 130, 180, '乱', 'bad'), x0: tile(26, 92, 56, 38, '', 'bad'), x1: tile(66, 116, 60, 38, '', 'bad'), x2: tile(28, 146, 60, 38, '', 'bad'), x3: tile(70, 176, 56, 38, '', 'bad'), g: arrow(150, 148, 208, 148, 'ok'), t: label(179, 128, '重构', 'ok', BIG), b: box(216, 56, 130, 180, '整齐', 'ok'), ...each('k', seq(4), i => tile(228 + (i % 2) * 56, 98 + Math.floor(i / 2) * 58, 50, 48, '', 'ok', { wait: 200 + i * 100 })) } },
    { say: '看不见的是[bad:过程]，不是软件。', en: 'the **process**, not the software', draw: vote([['过程看不见\nprocess not visible', true], ['客户看不到软件\nsoftware not visible', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '看词认问题。', en: 'match the **words**', draw: cue([['no regular\ndeliverables', '过程看不见', 'not visible', 'bad'], ['harder to change', '结构变坏', 'structure degrades', 'b']]) },
  ],
  after: 4, at: { 'q13.0': 0, 'q13.1': 2 },
};

// ---- 集成与配置 ----
export const n10 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '拿现成的来用，自己写的就[ok:少]。', en: '[ok:software reuse]: less software **from scratch**', draw: { t0: text(14, 72, '全部自己写', '', BIG), ...each('k', seq(5), i => tile(14 + i * 67, 86, 62, 42, '自己写', '', W)), t1: text(14, 178, '用现成的', 'ok', BIG), ...each('v', seq(5), i => tile(14 + i * 67, 192, 62, 42, i < 4 ? '现成' : '自己写', i < 4 ? 'ok' : '', { ...W, wait: i * 100 })) } },
    { say: '所以[ok:成本低、风险小]，也[ok:交得快]。', en: '[ok:reduced costs and risks], [ok:faster delivery]', draw: { ...each('k', seq(3), i => tile(60, 54 + i * 68, 200, 52, ['成本低  costs', '风险小  risks', '交得快  faster'][i], 'ok', { ...W, wait: i * 200 })), ...each('m', seq(3), i => label(304, 86 + i * 68, '✓', 'ok', BIG)) } },
    { say: '坏处一：需求要[bad:妥协]，不一定合真正的需要。', en: '[bad:requirements compromises]', draw: { t0: text(14, 72, 'Siti 想要', '', BIG), ...each('k', seq(3), i => tile(14 + i * 114, 86, 104, 44, ['点餐', '付款', '素食标记'][i], '', W)), t1: text(14, 182, '现成的有', 'bad', BIG), ...each('v', seq(3), i => tile(14 + i * 114, 196, 104, 44, ['点餐', '付款', '没有'][i], i < 2 ? 'ok' : 'bad', { ...W, wait: i * 200 })) } },
    { say: '坏处二：以后怎么变，自己[bad:管不了]。', en: '[bad:loss of control] over evolution', draw: { a: disc(56, 148, 40, 'Siti', ''), g: arrow(102, 148, 200, 148, 'dim'), t: label(151, 128, '“请加这个”', '', BIG), b: tile(208, 108, 138, 80, '卖家：\n明年再说', 'bad', { ...W, wait: 300 }) } },
    { say: '好处、坏处放一起。', en: '[ok:advantages] and [bad:disadvantages]', draw: { ...pair('好处', '坏处', 'ok', 'bad', { y: 40, h: 212 }), ...each('a', seq(3), i => tile(22, 76 + i * 56, 138, 46, ['成本、风险低', '从头写的少', '交得快'][i], 'ok', W)), ...each('b', seq(3), i => tile(200, 76 + i * 56, 138, 46, ['需求要妥协', '不合真正需要', '以后管不了'][i], 'bad', W)) } },
  ],
  after: 4, at: { 'q14.0': 0, 'q14.1': 4 },
};

// ---- 3 类能复用的软件 ----
export const n11 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '第一类，[a:整个应用系统]：买来，[a:设置一下]就能用。', en: '[a:stand-alone application systems] (**COTS**)', draw: { p: box(80, 50, 200, 190, '买来的收银系统', 'a'), ...each('k', seq(3), i => tile(98, 88 + i * 48, 164, 40, ['语言：中文', '钱：RM', '桌数：40'][i], '', { ...W, wait: i * 200 })) } },
    { say: '第二类，[b:一组对象]：打成一包，装进[b:部件框架]。', en: '[b:collections of objects] in a **component framework**', draw: { p: tile(14, 108, 110, 80, '一包对象', 'b', BIG), g: arrow(130, 148, 188, 148, 'b'), f: box(196, 50, 150, 196, '框架 .NET、J2EE', ''), ...each('k', seq(3), i => tile(210, 88 + i * 50, 122, 42, ['空位', '一包对象', '空位'][i], i === 1 ? 'b' : 'dim', i === 1 ? { ...W, wait: 300 } : DASH)) } },
    { say: '第三类，[ok:网络服务]：在远处，要用时[ok:调用]。', en: '[ok:web services]: **remote invocation**', draw: { a: tile(14, 108, 120, 80, '点餐系统', '', BIG), g: arrow(140, 136, 218, 136, 'ok'), ga: arrow(218, 164, 140, 164, 'dim'), t: label(179, 118, '今天天气？', 'ok'), t2: label(179, 186, '下雨', 'dim'), b: tile(226, 108, 120, 80, '天气服务', 'ok', BIG) } },
    { say: '看词认是哪一类。', en: 'match the **words**', draw: cue([['configured', '整个应用系统', 'stand-alone application', 'a'], ['package,\nframework', '一组对象', 'collections of objects', 'b'], ['remote, invoke', '网络服务', 'web services', 'ok']]) },
  ],
  after: 3, at: { 'q15.0': 2, 'q15.1': 0 },
};

// ---- 复用的 5 个阶段 ----
export const n12 = {
  cover: [3, '6 20 348 260'],
  frames: [
    { say: '先写[a:大概的需求]。', en: '**requirements specification**', draw: { u: disc(60, 148, 42, 'Siti', ''), g: arrow(108, 148, 150, 148, 'dim'), p: box(158, 66, 188, 166, '大概的需求', 'a'), ...each('k', seq(2), i => tile(174, 104 + i * 58, 156, 48, ['点餐，用自己的图标', '付款，要能分期'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '再[b:找]现成的，看看[b:合不合适]。', en: '[b:software discovery and evaluation]', draw: { ...each('k', seq(3), i => tile(30, 60 + i * 64, 200, 48, ['系统甲：能点餐', '系统乙：能点餐、付款', '系统丙：已经停了'][i], i === 1 ? 'b' : 'dim', { ...W, wait: i * 200 })), ...each('m', seq(3), i => label(280, 90 + i * 64, i === 1 ? '✓' : '✕', i === 1 ? 'ok' : 'bad', BIG)) } },
    { say: '照找到的，[l:回头改需求]。这一步是它特别的地方。', en: '[l:requirements refinement]', draw: { ...pair('原来的需求', '改过的需求', 'dim', 'l', { y: 50, h: 186 }), ...each('a', seq(2), i => tile(22, 90 + i * 66, 138, 52, ['用自己的图标', '要能分期付款'][i], 'dim', W)), ...each('b', seq(2), i => tile(200, 90 + i * 66, 138, 52, ['用它的图标', '一次付清'][i], 'l', { ...W, wait: 200 + i * 200 })) } },
    { say: '最后[ok:二选一]：有整个系统就设置；只有部件，就改了再拼。', en: '**configure**, or **adapt and integrate**', draw: { a: tile(100, 26, 160, 44, '需求改好了', 'l', BIG), ga: arrow(140, 74, 94, 108, 'dim'), gb: arrow(220, 74, 266, 108, 'dim'), b: tile(10, 114, 160, 46, '有整个系统', 'ok', BIG), c: tile(190, 114, 160, 46, '只有部件', 'b', BIG), gc: arrow(90, 164, 90, 192, 'ok'), gd: arrow(270, 164, 270, 192, 'b'), d: tile(10, 200, 160, 60, '设置一下\nconfigure', 'ok', W), e: tile(190, 200, 160, 60, '改一改，合起来\nadapt, integrate', 'b', W) } },
    { say: '5 个阶段。', en: 'five **key process stages**', draw: down([['写需求', 'requirements specification'], ['找、评估', 'software discovery and evaluation'], ['改需求', 'requirements refinement'], ['设置系统', 'application system configuration'], ['改部件、集成', 'component adaptation and integration']], -1, 'a', { x: 40, w: 280 }) },
  ],
  after: 4, at: { 'q16.0': 2, 'q16.1': 3 },
};

// ---- 两种排法 ----
export const n13 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '瀑布：4 项[a:一个接一个]。', en: 'waterfall: [a:in sequence]', draw: { ...each('k', seq(4), i => tile(10 + i * 88, 118, 76, 60, ['规格', '开发', '确认', '演化'][i], 'a', { ...BIG, wait: i * 250 })), ...each('g', seq(3), i => arrow(88 + i * 88, 148, 96 + i * 88, 148, 'dim')) } },
    { say: '增量：[b:交织]着，来回做。', en: 'incremental: [b:interleaved]', draw: { ...each('t', seq(3), i => text(10, 83 + i * 66, ['规格', '开发', '确认'][i], '', BIG)), ...each('l', seq(3), i => line(60, 78 + i * 66, 350, 78 + i * 66, 'dim')), ...each('k', seq(9), i => tile(62 + i * 32, 60 + [0, 1, 2, 1, 0, 1, 2, 1, 2][i] * 66, 28, 36, '', 'b', { wait: i * 120 })) } },
    { say: '活动一样，[l:排法不一样]。', en: 'organized **differently**', draw: { ...pair('瀑布', '增量', 'a', 'b', { y: 50, h: 190 }), ...each('a', seq(4), i => tile(24 + i * 34, 126, 30, 44, '', 'a')), at: label(91, 212, 'in sequence', 'a'), ...each('b', seq(6), i => tile(204 + i * 22, [90, 126, 162, 126, 90, 126][i], 18, 34, '', 'b')), bt: label(269, 222, 'interleaved', 'b') } },
    { say: '真的过程里，[a:技术]、[b:合作]、[l:管理]的事也混在一起。', en: '[a:technical], [b:collaborative], [l:managerial]', draw: { ...each('k', seq(6), i => tile(14 + (i % 3) * 114, 70 + Math.floor(i / 3) * 80, 104, 62, ['写代码', '一起开会', '排进度', '测试', '问 Siti', '算花了多少'][i], ['a', 'b', 'l', 'a', 'b', 'l'][i], { ...W, wait: i * 120 })), t: label(180, 250, '一天里面，都会碰到', '', BIG) } },
  ],
  after: 2, at: { 'q17.0': 2 },
};

// ---- 需求工程 3 步 ----
export const n14 = {
  cover: [3, '6 20 348 260'],
  frames: [
    { say: '第一步，[a:获取和分析]：把需求[a:问出来]。', en: '[a:elicitation and analysis]: what do **stakeholders** expect?', draw: { u: disc(50, 148, 36, 'Raj', ''), ...each('g', seq(3), i => arrow(196, 84 + i * 64, 92, 126 + i * 22, 'a')), ...each('k', seq(3), i => tile(202, 60 + i * 64, 144, 48, ['Siti：要能看账', 'Aina：不想排队', '厨师：字要大'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '第二步，[b:规格说明]：[b:详细写下来]。', en: '[b:specification]: **in detail**', draw: { a: tile(14, 112, 110, 72, '不想排队', '', BIG), g: arrow(130, 148, 160, 148, 'b'), p: box(168, 56, 178, 184, '写下来', 'b'), ...each('k', seq(3), i => tile(180, 92 + i * 48, 154, 40, ['手机上能点餐', '10 秒内收到', '做好了会通知'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '第三步，[ok:确认]：[ok:查]写的对不对。', en: '[ok:validation]: are they **valid**?', draw: { p: box(14, 56, 190, 184, '写好的需求', ''), ...each('k', seq(3), i => tile(26, 92 + i * 48, 166, 40, ['手机上能点餐', '10 秒内收到', '做好了会打电话'][i], i === 2 ? 'bad' : 'ok', W)), u: disc(290, 120, 40, 'Siti', 'ok'), t: label(286, 196, '“不要打电话”', 'bad', { ...BIG, wait: 300 }) } },
    { say: '每一步都有产物，最后合成[l:需求文档]。', en: 'the [l:requirements document]', draw: { ...each('k', seq(3), i => tile(10, 34 + i * 62, 130, 48, ['获取和分析\nelicitation', '规格说明\nspecification', '确认\nvalidation'][i], ['a', 'b', 'ok'][i], W)), ...each('g', seq(2), i => arrow(75, 84 + i * 62, 75, 94 + i * 62, 'dim')), ...each('h', seq(2), i => arrow(144, 58 + i * 62, 180, 58 + i * 62, 'dim')), ...each('v', seq(2), i => tile(186, 34 + i * 62, 160, 48, ['系统描述', '用户和系统需求'][i], '', W)), gd: arrow(75, 208, 75, 226, 'dim'), d: tile(10, 230, 336, 44, '需求文档  requirements document', 'l', W) } },
    { say: '看手上有什么：在问、在写，还是[ok:写好了在查]？', en: 'match the **words**', draw: cue([['find out,\nexpect', '获取和分析', 'elicitation', 'a'], ['define in detail', '规格说明', 'specification', 'b'], ['check, valid', '确认', 'validation', 'ok']]) },
  ],
  after: 4, at: { 'q18.0': 0, 'q18.1': 2, q19: 0 },
};

// ---- 设计和实现，4 项设计活动 ----
export const n16 = {
  cover: [1, '6 36 348 224'],
  frames: [
    { say: '[a:设计]定结构，[b:实现]把结构变成程序。', en: '[a:design] a structure, [b:implement] it as a program', draw: { a: tile(14, 108, 90, 80, '规格', '', BIG), g: arrow(110, 148, 130, 148, 'dim'), b: tile(136, 108, 90, 80, '结构图', 'a', BIG), ga: arrow(232, 148, 252, 148, 'dim'), c: tile(258, 108, 90, 80, '能跑的\n程序', 'b', W), at: label(181, 222, 'design', 'a'), bt: label(303, 222, 'implementation', 'b') } },
    { say: '[a:架构设计]：定整体，有哪几大块、怎么连。', en: '[a:architectural design]: the **overall structure**', draw: { p: box(14, 40, 332, 216, '点餐系统', 'a'), ...each('k', seq(3), i => tile([30, 214, 122][i], [80, 80, 180][i], 116, 56, ['手机界面', '付款', '订单'][i], 'a', { ...BIG, wait: i * 200 })), l0: line(146, 108, 214, 108, 'a'), l1: line(100, 136, 150, 180, 'a'), l2: line(260, 136, 210, 180, 'a') } },
    { say: '[ok:数据库设计]：数据长什么样，怎么放。', en: '[ok:database design]: **data structures**', draw: { ...each('h', seq(3), i => tile(54 + i * 84, 70, 84, 38, ['单号', '菜', '价钱'][i], 'ok', BIG)), ...each('k', seq(9), i => tile(54 + (i % 3) * 84, 108 + Math.floor(i / 3) * 38, 84, 38, ['A01', '炒饭', 'RM 6', 'A02', '面', 'RM 5', 'A03', '汤', 'RM 3'][i], '', W)), t: label(180, 254, '订单表', 'ok', BIG) } },
    { say: '[b:接口设计]：部件[b:之间]怎么打交道。', en: '[b:interface design]: **between components**', draw: { a: tile(14, 108, 110, 80, '订单', '', BIG), b: tile(236, 108, 110, 80, '付款', '', BIG), g: arrow(130, 134, 230, 134, 'b'), ga: arrow(230, 164, 130, 164, 'b'), t: label(180, 116, '单号、多少钱', 'b'), t2: label(180, 186, '付了 / 没付', 'b'), n: label(180, 236, '不是给用户看的界面', 'bad', BIG) } },
    { say: '[l:部件的挑选和设计]：先[l:找现成的]，没有才自己设计。', en: '[l:component selection]: **reusable** first', draw: { a: tile(100, 36, 160, 50, '要一个付款部件', '', W), g: arrow(180, 90, 180, 112, 'dim'), b: tile(100, 118, 160, 50, '有没有现成的？', 'l', W), ga: arrow(130, 172, 94, 200, 'ok'), gb: arrow(230, 172, 266, 200, 'dim'), c: tile(20, 206, 146, 50, '有：拿来用', 'ok', BIG), d: tile(194, 206, 146, 50, '没有：自己设计', '', W) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['overall structure', '架构设计', 'architectural', 'a'], ['data structures', '数据库设计', 'database', 'ok'], ['between\ncomponents', '接口设计', 'interface', 'b'], ['search, reusable', '部件挑选和设计', 'component selection', 'l']]) },
  ],
  after: 5, at: { 'q21.0': 4, 'q21.1': 1 },
};

// ---- V & V ----
export const n18 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: 'V & V 要证明[l:两件事]。', en: '**verification and validation**', draw: { s: tile(120, 40, 120, 56, '点餐系统', '', BIG), ga: arrow(150, 100, 100, 140, 'a'), gb: arrow(210, 100, 260, 140, 'b'), a: tile(14, 148, 156, 72, '照规格做了\nspecification', 'a', { ...W, wait: 200 }), b: tile(190, 148, 156, 72, '是客户要的\ncustomer', 'b', { ...W, wait: 400 }) } },
    { say: '办法不只测试：[a:检查、评审]也算。', en: '[a:checking and review], **system testing**', draw: { ...each('k', seq(3), i => tile(60, 54 + i * 68, 240, 52, ['一起看需求文档\nreview', '一起看代码\nreview', '跑起来试\ntesting'][i], i < 2 ? 'a' : 'ok', { ...W, wait: i * 200 })) } },
    { say: '用得最多的，还是[ok:测试]。', en: '[ok:testing] is the **most commonly used**', draw: { ...each('t', seq(3), i => text(14, 82 + i * 68, ['测试', '评审', '检查'][i], i ? '' : 'ok', BIG)), ...each('k', seq(3), i => tile(70, 56 + i * 68, [270, 130, 90][i], 44, '', i ? 'dim' : 'ok', { from: { w: 20 }, wait: i * 200 })) } },
    { say: '测试用例从[l:规格]来，照着[l:真实的数据]。', en: '**test cases** from the [l:specification] of the [l:real data]', draw: { p: box(14, 60, 140, 176, '规格', 'l'), k: tile(28, 100, 112, 50, '学生打 9 折', '', W), k2: tile(28, 164, 112, 50, '价钱最多 RM 50', '', W), g: arrow(162, 148, 198, 148, 'l'), b: box(206, 60, 140, 176, '测试用例', 'ok'), v: tile(220, 100, 112, 50, 'RM 10 → 9', 'ok', { ...W, wait: 200 }), v2: tile(220, 164, 112, 50, 'RM 51 → 不行', 'ok', { ...W, wait: 400 }) } },
    { say: 'V & V 证明不了“[bad:一个缺陷都没有]”。', en: '**conforms to** the specification', draw: vote([['符合规格，也合客户的需要', true], ['一个缺陷都没有', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 0, at: { 'q24.0': 2, 'q24.1': 4 },
};

// ---- 写程序和调试 ----
export const n19 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '实现有两种：自己[a:写程序]，或者[b:设置现成的系统]。', en: '[a:developing a program] or [b:configuring] a system', draw: { ...pair('写程序', '设置现成的', 'a', 'b', { y: 50, h: 190 }), ...each('a', seq(3), i => tile(26, 92 + i * 46, [120, 90, 110][i], 34, '', 'a')), ...each('b', seq(3), i => tile(202, 92 + i * 46, 134, 36, ['语言：中文', '钱：RM', '桌数：40'][i], 'b', W)) } },
    { say: '写程序是[l:个人的活动]，没有标准的过程。', en: 'programming: an [l:individual activity]', draw: { ...each('u', seq(2), i => disc(80 + i * 200, 90, 40, ['Raj', 'Wei'][i], 'l')), ...each('k', seq(4), i => tile(20 + Math.floor(i / 2) * 200, 150 + (i % 2) * 48, 120, 40, ['先写最难的', '再写简单的', '先写界面', '再写数据'][i], '', { ...W, wait: i * 150 })) } },
    { say: '[a:测试]看有没有毛病；[bad:调试]是[bad:找到、改好]。', en: '**testing** vs [bad:debugging]', draw: { ...pair('测试', '调试', 'a', 'bad', { y: 40, h: 212 }), a: tile(24, 78, 134, 50, '付 RM 5', '', W), a1: tile(24, 140, 134, 50, '扣了 RM 50', 'bad', W), at: label(91, 226, '有毛病！', 'a', BIG), b: tile(202, 78, 134, 50, '找到：多乘了 10', 'bad', W), b1: tile(202, 140, 134, 50, '改好这一行', 'ok', { ...W, wait: 300 }), bt: label(269, 226, '找 + 改', 'bad', BIG) } },
    { say: '设计和实现，常常[ok:交织]着做。', en: 'design and implementation are [ok:interleaved]', draw: { ...each('k', seq(5), i => tile(14 + i * 68, i % 2 ? 160 : 90, 60, 50, i % 2 ? '写' : '设计', i % 2 ? 'b' : 'a', { ...BIG, wait: i * 200 })), ...each('g', seq(4), i => arrow(62 + i * 68, i % 2 ? 158 : 144, 96 + i * 68, i % 2 ? 144 : 158, 'dim')) } },
  ],
  after: 2, at: { 'q25.0': 2 },
};

// ---- V 模型 ----
const VL = ['需求、系统规格', '系统设计', '详细设计'], VR = ['验收测试', '系统集成测试', '子系统集成'];
const vee = (l, r, plan, b) => ({ ...each('l', seq(3), i => tile(8 + i * 26, 28 + i * 62, 108, 44, VL[i], l, W)), ...(b ? { b: tile(118, 222, 124, 44, '写代码、测小块', b, W) } : {}), ...each('r', seq(3), i => tile(244 - i * 26, 28 + i * 62, 108, 44, VR[i], r, W)), ...(plan ? each('p', seq(3), i => line(118 + i * 26, 50 + i * 62, 242 - i * 26, 50 + i * 62, 'ok')) : {}) });
export const n20 = {
  cover: [3, '4 18 352 258'],
  frames: [
    { say: '左边，[a:从上往下]：越来越细。', en: 'left side: **specification** → **detailed design**', draw: { ...vee('a', 'dim', false, 'dim'), ...each('g', seq(2), i => arrow(50 + i * 26, 74 + i * 62, 60 + i * 26, 88 + i * 62, 'a')) } },
    { say: '最底下：[b:写代码、测小块]。', en: '[b:module and unit code and test]', draw: vee('', 'dim', false, 'b') },
    { say: '右边，[ok:从下往上]：越测越大。', en: 'right side: testing goes back **up**', draw: { ...vee('', 'ok', false, 'dim'), ...each('g', seq(2), i => arrow(286 - (1 - i) * 26, 150 - i * 62, 296 - (1 - i) * 26, 136 - i * 62, 'ok')) } },
    { say: '重点：左边每做一步，就写好对面的[ok:测试计划]。', en: 'each step produces a [ok:test plan]', draw: { ...vee('a', 'ok', true, 'b'), t: label(180, 40, '计划', 'ok', BIG) } },
    { say: '所以测试计划，在[l:写代码以前]就有了。', en: 'test plans **before** coding', draw: { l: arrow(20, 170, 344, 170, 'dim'), ...each('k', seq(4), i => tile(14 + i * 86, 104, 78, 52, ['写规格', '写测试计划', '写代码', '照计划测'][i], ['a', 'ok', 'b', 'ok'][i], { ...W, wait: i * 250 })), t: label(142, 214, '早就写好了', 'ok', BIG) } },
    { say: '哪一步，配哪一份计划。', en: 'which **plan**?', draw: cue([['需求、系统规格', '验收测试计划', 'acceptance test plan', 'a'], ['系统规格、设计', '系统集成测试计划', 'system integration', 'b'], ['系统设计、详细设计', '子系统集成测试计划', 'sub-system integration', 'ok']], { w: 140 }) },
  ],
  after: 3, at: { 'q26.0': 4, 'q26.1': 5 },
};

// ---- 软件演化 ----
const EV = [['定系统需求', 'define system requirements'], ['看现有的系统', 'assess existing systems'], ['提出要改什么', 'propose system changes'], ['改系统', 'modify systems']];
export const n21 = {
  cover: [1, '6 26 348 246'],
  frames: [
    { say: '业务变了，软件也要[a:跟着变]，不然就没用了。', en: 'software must [a:evolve] to remain useful', draw: { a: tile(14, 60, 140, 56, '学校开始不收现金', 'b', W), g: arrow(160, 88, 200, 88, 'b'), b: tile(208, 60, 138, 56, '只收现金的系统', 'bad', W), h: arrow(277, 120, 277, 156, 'a'), c: tile(208, 164, 138, 56, '能扫码的系统', 'a', { ...W, wait: 300 }) } },
    { say: '4 步：定需求、看现有的、[l:提出修改]、改系统。', en: 'define → assess → [l:propose] → modify', draw: down(EV, -1, 'l', { top: 36, h: 46, gap: 14 }) },
    { say: '要[l:先提出]，再动手改。', en: '[l:propose] changes, then **modify**', draw: down(EV, 2, 'l', { top: 36, h: 46, gap: 14 }) },
    { say: '全新的系统[ok:越来越少]，多半是在旧的上面改。', en: '[ok:fewer] systems are completely new', draw: { ...each('k', seq(10), i => tile(20 + (i % 5) * 66, 70 + Math.floor(i / 5) * 66, 56, 52, i === 0 ? '全新' : '改旧的', i === 0 ? 'ok' : '', { ...W, wait: i * 60 })), t: label(180, 236, '开发和维护，越来越分不开', 'ok', BIG) } },
  ],
  after: 1, at: { 'q27.0': 3, 'q27.1': 2 },
};
