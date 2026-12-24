// 第 6 章 ①：架构设计、3 个好处、5 种特性、4 + 1 视图、5 种模式
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, item, vote, man } from './parts.js';
const DASH = { cls: 'word dash' };
const list = (rows, h = 42, top = 28, gap = 50) => each('k', seq(rows.length), i => tile(30, top + i * gap, 300, h, rows[i][0], rows[i][1], { ...W, wait: i * 150 }));

// ---- 架构设计 ----
export const n01 = {
  cover: [1, '6 30 348 236'],
  frames: [
    { say: '先问：系统[a:分成哪几大块]？', en: 'how the system is [a:organized]', draw: { p: box(14, 40, 332, 212, '点餐系统', ''), ...each('k', seq(4), i => tile([34, 200, 34, 200][i], [74, 74, 170, 170][i], 126, 60, ['手机画面', '订单', '付款', '厨房屏幕'][i], 'a', { ...BIG, wait: i * 200 })) } },
    { say: '再问：它们[b:怎么连]？这就是架构模型。', en: '[b:architectural model]: **communicating components**', draw: { p: box(14, 40, 332, 212, '架构模型', 'b'), ...each('k', seq(4), i => tile([34, 200, 34, 200][i], [74, 74, 170, 170][i], 126, 60, ['手机画面', '订单', '付款', '厨房屏幕'][i], 'a', BIG)), g0: arrow(162, 104, 197, 104, 'b'), g1: arrow(263, 136, 263, 167, 'b'), g2: arrow(200, 140, 162, 167, 'b') } },
    { say: '它连接[a:需求工程]和[ok:设计]。', en: 'the **critical link**', draw: { a: tile(8, 110, 96, 72, '需求工程\n要什么', 'a', W), g: arrow(108, 146, 124, 146, 'dim'), b: tile(128, 96, 104, 100, '架构设计\n\n哪几大块\n怎么连', 'b', W), ga: arrow(236, 146, 252, 146, 'dim'), c: tile(256, 110, 96, 72, '详细设计\n每块怎么做', 'ok', W) } },
    { say: '只管[b:整体]，不管每块[bad:里面]。', en: 'the **overall structure**', draw: vote([['订单和付款怎么连', true], ['退款那个函数怎么写', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { 'q01.0': 2, 'q01.1': 1 },
};

// ---- 3 个好处 ----
export const n04 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '一，[a:好沟通]：大家围着一张图谈。', en: '[a:stakeholder communication]', draw: { t: tile(120, 104, 120, 84, '架构图', 'a', BIG), ...each('u', seq(4), i => disc([54, 306, 54, 306][i], [80, 80, 216, 216][i], 32, ['Siti', 'Raj', '厨师', 'Wei'][i], '')), ...each('g', seq(4), i => line([84, 276, 84, 276][i], [94, 94, 202, 202][i], [118, 242, 118, 242][i], [114, 114, 180, 180][i], 'a')) } },
    { say: '二，[b:能分析]：还没写，就看得出[b:够不够快]。', en: '[b:system analysis]: **non-functional requirements**', draw: { ...each('k', seq(5), i => tile(8 + i * 71, 100, 60, 52, ['画面', '订单', '付款', '银行', '厨房'][i], i === 3 ? 'bad' : '', W)), ...each('g', seq(4), i => arrow(69 + i * 71, 126, 78 + i * 71, 126, 'dim')), t: label(251, 176, '等 9 秒', 'bad', BIG), t1: label(180, 222, '要求是 3 秒：现在就要改', 'b', BIG) } },
    { say: '三，[ok:大规模复用]：别的系统也能用。', en: '[ok:large-scale reuse]', draw: { m: tile(110, 40, 140, 60, '同一套架构', 'ok', BIG), ...each('g', seq(3), i => arrow(180, 104, 66 + i * 114, 148, 'dim')), ...each('k', seq(3), i => tile(14 + i * 114, 154, 104, 70, ['食堂', '咖啡店', '面包店'][i], 'ok', { ...BIG, wait: i * 200 })) } },
    { say: '3 个放一起。', en: 'three **advantages**', draw: { ...item(0, '好沟通', 'stakeholder communication', 'a', { y: 70 }), ...item(1, '能分析非功能需求', 'system analysis', 'b', { y: 146 }), ...item(2, '大规模复用', 'large-scale reuse', 'ok', { y: 222 }) } },
    { say: '架构[bad:不会]自己变成代码。', en: 'it does **not** become code by itself', draw: vote([['看得出够不够快', true], ['别的系统也能用', true], ['直接变成代码', false]]) },
  ],
  after: 3, at: { 'q04.0': 1, 'q04.1': 2, 'q04.2': 4, q05: 1 },
};

// ---- 5 种特性怎么组织 ----
export const n10 = {
  cover: [2, '6 30 348 236'],
  frames: [
    { say: '要[a:快]：关键的放一起，用[a:大部件]，少来回。', en: '[a:performance]: localize, **large components**', draw: { t0: text(14, 58, '慢', 'bad', BIG), ...each('a', seq(5), i => tile(50 + i * 62, 34, 48, 44, '', 'bad')), ...each('g', seq(4), i => arrow(99 + i * 62, 56, 111 + i * 62, 56, 'bad')), t1: text(14, 168, '快', 'a', BIG), b: tile(50, 130, 296, 80, '一个大部件，自己做完', 'a', BIG), t2: label(180, 244, '少传话，就快', 'a', BIG) } },
    { say: '[bad:不被入侵]：分层，重要的放[bad:最里面]。', en: '[bad:security]: critical assets in the **inner layers**', draw: { a: box(30, 24, 300, 240, '第 1 层：登录', ''), b: box(70, 60, 220, 168, '第 2 层：查权限', ''), c: tile(120, 104, 120, 84, '学生的\n付款资料', 'bad', BIG), g: arrow(2, 146, 28, 146, 'bad') } },
    { say: '[l:不伤人]：和安全有关的，[l:集中]在少数几块。', en: '[l:safety]: few **sub-systems**', draw: { ...each('k', seq(8), i => tile(14 + (i % 4) * 86, 60 + Math.floor(i / 4) * 86, 74, 66, i === 5 ? '关煤气\n火警' : '', i === 5 ? 'l' : 'dim', W)), t: label(180, 254, '只要死盯这一块', 'l', BIG) } },
    { say: '[ok:一直能用]：[ok:多备一份]。[b:好维护]：小的，换得掉。', en: '[ok:availability]: redundant; [b:maintainability]: fine-grain', draw: { ...pair('一直能用', '好维护', 'ok', 'b', { y: 34, h: 226 }), a: tile(24, 70, 134, 50, '服务器 A ✕', 'bad', W), g: arrow(91, 124, 91, 148, 'ok'), a1: tile(24, 154, 134, 50, '服务器 B 接手', 'ok', W), at: label(91, 232, 'redundant', 'ok'), ...each('b', seq(6), i => tile(206 + (i % 2) * 68, 66 + Math.floor(i / 2) * 50, 58, 42, i === 3 ? '换' : '', i === 3 ? 'b' : '', BIG)), bt: label(269, 232, 'replaceable', 'b') } },
    { say: '5 种放一起。', en: 'five **characteristics**', draw: { ...each('q', seq(5), i => tile(4, 24 + i * 52, 148, 42, ['快  performance', '防入侵  security', '不伤人  safety', '能用  availability', '好改  maintainability'][i], ['a', 'bad', 'l', 'ok', 'b'][i], W)), ...each('v', seq(5), i => tile(158, 24 + i * 52, 194, 42, ['大部件，少来回', '分层，重要的放里面', '集中在少数几块', '多备一份 redundant', '小而可换 fine-grain'][i], '', { ...W, wait: i * 150 })) } },
    { say: '[a:快]要大，[b:好改]要小：[bad:打架]，要取舍。', en: '[a:large] vs [b:fine-grain]', draw: { a: tile(20, 80, 130, 120, '快\n\n一大块', 'a', BIG), x: label(180, 146, '✕', 'bad', BIG), ...each('b', seq(9), i => tile(212 + (i % 3) * 46, 80 + Math.floor(i / 3) * 42, 40, 36, '', 'b')), t: label(276, 226, '好改：很多小块', 'b', BIG) } },
  ],
  after: 4, at: { 'q11.0': 3, 'q11.1': 1, 'q11.2': 5, q12: 3 },
};

// ---- 4 + 1 视图 ----
export const n12 = {
  cover: [4, '6 14 348 268'],
  frames: [
    { say: '[a:逻辑视图]：关键概念，画成[a:类和对象]。', en: '[a:logical view]: **objects or object classes**', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 110, 96, 70, ['Student', 'Order', 'Dish'][i], 'a', W)), ...each('g', seq(2), i => line(110 + i * 118, 145, 132 + i * 118, 145, 'dim')) } },
    { say: '[b:进程视图]：[b:跑起来]时，谁在跑，怎么来往。', en: '[b:process view]: interacting processes at **run-time**', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 100, 96, 80, ['«process»\n收订单', '«process»\n扣钱', '«process»\n通知厨房'][i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(2), i => arrow(112 + i * 118, 128, 130 + i * 118, 128, 'b')), ...each('h', seq(2), i => arrow(130 + i * 118, 152, 112 + i * 118, 152, 'b')), t: label(180, 222, '同时在跑', 'b', BIG) } },
    { say: '[l:开发视图]：为了[l:开发]，怎么拆给人做。', en: '[l:development view]: **decomposed for development**', draw: { ...each('k', seq(3), i => box(14 + i * 116, 60, 100, 130, ['menu 包', 'order 包', 'pay 包'][i], 'l')), ...each('u', seq(3), i => disc(64 + i * 116, 140, 28, ['Raj', 'Wei', 'Aina'][i], '')), t: label(180, 226, '一人写一包', 'l', BIG) } },
    { say: '[ok:物理视图]：[ok:硬件]，什么跑在哪一台上。', en: '[ok:physical view]: **hardware**, processors', draw: { ...each('k', seq(3), i => box(14 + i * 116, 70, 100, 130, ['学生的手机', '学校服务器', '厨房电脑'][i], 'ok')), ...each('v', seq(3), i => tile(24 + i * 116, 114, 80, 60, ['点餐画面', '订单\n付款', '厨房画面'][i], '', W)), ...each('g', seq(2), i => line(114 + i * 116, 144, 130 + i * 116, 144, 'ok')) } },
    { say: '[bad:+1]：用[bad:用例]，把 4 张串起来。', en: '[bad:+1]: **use cases or scenarios**', draw: { m: tile(120, 116, 120, 62, '+1  用例\nuse cases', 'bad', W), ...each('k', seq(4), i => tile([10, 230, 10, 230][i], [22, 22, 214, 214][i], 120, 60, ['逻辑 logical\n类', '物理 physical\n硬件', '开发 development\n怎么拆', '进程 process\n跑起来'][i], ['a', 'ok', 'l', 'b'][i], { ...W, wait: i * 150 })), ...each('g', seq(4), i => line([130, 230, 130, 230][i], [82, 82, 214, 214][i], [146, 214, 146, 214][i], [114, 114, 180, 180][i], 'dim')) } },
    { say: '看词认视图。', en: 'match the **words**', draw: cue([['object classes', '逻辑视图', 'logical', 'a'], ['run-time', '进程视图', 'process', 'b'], ['decomposed', '开发视图', 'development', 'l'], ['hardware', '物理视图', 'physical', 'ok']], { w: 116 }) },
  ],
  after: 4, at: { 'q14.0': 3, 'q14.1': 0, 'q14.2': 2, q15: 1 },
};

// ---- 5 种模式 ----
export const n16 = {
  cover: [3, '6 34 348 230'],
  frames: [
    { say: '[a:MVC]：一份数据，[a:好几种显示]。', en: '[a:MVC]: several ways to **view** the data', draw: { m: tile(120, 180, 120, 56, '今天的销量', 'a', BIG), ...each('g', seq(3), i => arrow(180, 176, 66 + i * 114, 122, 'dim')), ...each('k', seq(3), i => tile(14 + i * 114, 62, 104, 56, ['表格', '柱状图', '一句话'][i], 'a', { ...BIG, wait: i * 200 })) } },
    { say: '[b:分层]：每一层，给[b:上面一层]服务。', en: '[b:layered]: serves the **layer above**', draw: { ...each('k', seq(4), i => tile(60, 34 + i * 60, 240, 42, ['画面', '登录、权限', '点餐的规则', '数据库、操作系统'][i], 'b', BIG)), ...each('g', seq(3), i => arrow(180, 92 + i * 60, 180, 78 + i * 60, 'b')) } },
    { say: '[l:仓库]：数据[l:都放中间]，大家来拿。', en: '[l:repository]: one **central** store', draw: { m: tile(125, 116, 110, 64, '仓库', 'l', BIG), ...each('k', seq(4), i => tile([8, 248, 8, 248][i], [40, 40, 210, 210][i], 104, 48, ['编辑器', '检查器', '画图', '报告'][i], '', BIG)), ...each('g', seq(4), i => line([112, 248, 112, 248][i], [84, 84, 212, 212][i], [140, 220, 140, 220][i], [114, 114, 182, 182][i], 'l')) } },
    { say: '[ok:客户端–服务器]：一台台服务器，[ok:各给一种服务]。', en: '[ok:client-server]: separate **servers**, services', draw: { ...each('c', seq(3), i => tile(20 + i * 112, 40, 96, 40, ['手机', '电脑', '平板'][i], '', BIG)), n: tile(20, 122, 320, 34, '网络  network', 'dim', W), ...each('s', seq(3), i => tile(20 + i * 112, 198, 96, 54, ['印东西的\n服务器', '发邮件的\n服务器', '放照片的\n服务器'][i], 'ok', { ...W, wait: i * 200 })), ...each('g', seq(3), i => line(68 + i * 112, 82, 68 + i * 112, 120, 'dim')), ...each('h', seq(3), i => line(68 + i * 112, 158, 68 + i * 112, 196, 'dim')) } },
    { say: '[bad:管道和过滤器]：数据[bad:流过]一步步。', en: '[bad:pipe and filter]: data flows through **steps**', draw: { ...each('k', seq(4), i => tile(8 + i * 88, 112, 74, 70, ['收集', '去掉错的', '加起来', '印出来'][i], 'bad', { ...W, wait: i * 250 })), ...each('g', seq(3), i => arrow(83 + i * 88, 147, 94 + i * 88, 147, 'bad')) } },
    { say: '看词认模式。', en: 'match the **words**', draw: cue([['several views', '一份数据几种显示', 'MVC', 'a'], ['layer above', '分层', 'layered', 'b'], ['central store', '仓库', 'repository', 'l'], ['servers, services', '客户端–服务器', 'client-server', 'ok'], ['flows through', '管道和过滤器', 'pipe and filter', 'bad']], { w: 124 }) },
  ],
  after: 5, at: { 'q19.0': 0, 'q19.1': 4, 'q19.2': 3, q20: 2 },
};

// ===== 下面是应会的图 =====

export const n02 = {
  cover: [2, '6 34 348 228'],
  frames: [
    { say: '敏捷也一样：[a:早期]就想好整体架构。', en: 'an [a:early stage] of agile processes', draw: { a: tile(8, 104, 100, 84, '整体架构', 'a', BIG), ...each('k', seq(3), i => tile(136 + i * 74, 112, 62, 68, `第 ${i + 1} 轮`, '', { ...W, wait: 200 + i * 200 })), g: arrow(112, 146, 132, 146, 'dim'), ...each('g', seq(2), i => arrow(199 + i * 74, 146, 208 + i * 74, 146, 'dim')) } },
    { say: '改[ok:一小段]代码：便宜。', en: 'refactoring a little code is cheap', draw: { ...each('k', seq(9), i => tile(90 + (i % 3) * 62, 60 + Math.floor(i / 3) * 62, 54, 54, i === 4 ? '改' : '', i === 4 ? 'ok' : '', BIG)), t: label(180, 266, '只动一格', 'ok', BIG) } },
    { say: '改[bad:整个架构]：牵动一大片，很贵。', en: 'refactoring the [bad:architecture] is **expensive**', draw: { ...each('k', seq(9), i => tile(90 + (i % 3) * 62, 60 + Math.floor(i / 3) * 62, 54, 54, '改', 'bad', { ...BIG, wait: i * 80 })), t: label(180, 266, '每一格都要动', 'bad', BIG) } },
    { say: '所以别等到最后。', en: 'think about it **early**', draw: vote([['早期先定整体架构', true], ['敏捷不用想架构', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { q02: 2 },
};

const PK = { v: ['Vision\nsystem', 10, 18, 92], o: ['Object\nidentification\nsystem', 5, 92, 101], a: ['Arm\ncontroller', 160, 92, 84], g: ['Gripper\ncontroller', 260, 92, 84], s: ['Packaging\nselection\nsystem', 110, 176, 92], p: ['Packing\nsystem', 110, 246, 92], c: ['Conveyor\ncontroller', 250, 236, 92] };
const pk = on => ({ ...Object.fromEntries(Object.entries(PK).map(([k, [t, x, y, w]]) => [k, tile(x, y, w, t.split('\n').length * 15 + 9 + (k === 'p' ? 4 : 0), t, on.includes(k) ? (['a', 'g', 'c'].includes(k) ? 'ok' : 'a') : 'dim', W)])), l0: line(104, 36, 250, 36, 'dim'), l1: arrow(250, 36, 250, 88, 'dim'), g0: arrow(56, 59, 56, 90, 'dim'), g1: arrow(104, 116, 156, 112, 'dim'), l2: line(56, 148, 56, 202, 'dim'), g2: arrow(56, 202, 107, 202, 'dim'), g3: arrow(156, 232, 156, 244, 'dim'), g4: arrow(204, 262, 247, 256, 'dim'), g5: arrow(204, 248, 250, 134, 'dim') });
export const n03 = {
  cover: [2, '0 10 360 284'],
  frames: [
    { say: '先[a:看]，再[a:认出]是什么东西。', en: '[a:Vision system] → [a:Object identification system]', draw: pk(['v', 'o']) },
    { say: '然后[a:选包装]，再[a:装起来]。', en: '[a:Packaging selection] → [a:Packing system]', draw: pk(['s', 'p']) },
    { say: '旁边 3 个[ok:控制器]：手臂、夹子、输送带。', en: '[ok:Arm, Gripper, Conveyor] controllers', draw: pk(['v', 'o', 's', 'p', 'a', 'g', 'c']) },
    { say: '图上只看得到[a:哪几块]、[b:怎么连]。', en: 'components and **connections**', draw: vote([['有哪几大块', true], ['资料往哪走', true], ['每块里面的代码', false]]) },
  ],
  after: 2, at: { q03: 0 },
};

export const n05 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '最常用：[a:框]是部件，[a:线]是关系。', en: '[a:block diagrams]: entities and relationships', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 112, 96, 70, ['订单', '付款', '通知'][i], 'a', BIG)), ...each('g', seq(2), i => line(110 + i * 118, 147, 132 + i * 118, 147, 'a')) } },
    { say: '被批评：这条线，[bad:到底是什么关系]？', en: 'they **lack** [bad:semantics]', draw: { a: tile(14, 90, 100, 70, '订单', '', BIG), b: tile(246, 90, 100, 70, '付款', '', BIG), g: line(114, 125, 246, 125, 'bad'), t: label(180, 108, '？', 'bad', BIG), ...each('q', seq(3), i => tile(14 + i * 114, 200, 104, 44, ['叫它做事？', '传资料？', '等它做完？'][i], 'bad', { ...W, wait: i * 200 })) } },
    { say: '可是[ok:好懂]：拿来谈、拿来排计划，正好。', en: 'useful for [ok:communication], [ok:project planning]', draw: { d: tile(120, 100, 120, 90, '三个框\n两条线', 'a', BIG), u: disc(58, 146, 36, 'Siti', ''), v: disc(302, 146, 36, 'Raj', ''), t: label(58, 210, '“看得懂”', 'ok', BIG), t1: label(302, 210, '“一人做一块”', 'ok', BIG) } },
    { say: '优点和缺点，来自同一件事：[l:很抽象]。', en: '[l:very abstract]', draw: vote([['适合沟通、规划项目', true], ['说清楚每条线的意思', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { 'q06.0': 1, 'q06.1': 2 },
};

export const n06 = {
  cover: [2, '6 30 348 236'],
  frames: [
    { say: '拿来[a:讨论]：粗一点，才看得到整体。', en: '[a:discussion]: not **cluttered with detail**', draw: { ...each('k', seq(3), i => tile(30 + i * 104, 90, 92, 70, ['点餐', '付款', '厨房'][i], 'a', BIG)), t: label(180, 206, '三个框，刚好谈整个系统', 'a', BIG) } },
    { say: '拿来[b:存档]：[b:全部]部件、接口、连接都要。', en: '[b:documenting]: a **complete system model**', draw: { ...each('k', seq(12), i => tile(12 + (i % 4) * 86, 50 + Math.floor(i / 4) * 66, 76, 46, ['菜单', '搜索', '订单', '退单', '付款', '银行', '对账', '退款', '厨房', '通知', '登录', '权限'][i], 'b', { ...W, wait: i * 40 })), ...each('g', seq(9), i => line(88 + (i % 3) * 86, 73 + Math.floor(i / 3) * 66, 98 + (i % 3) * 86, 73 + Math.floor(i / 3) * 66, 'b')) } },
    { say: '先问[l:拿来做什么]。', en: 'what is it **for**?', draw: { ...pair('讨论', '存档', 'a', 'b', { y: 40, h: 212 }), a: tile(24, 86, 134, 120, '抽象\n\n细节越少越好', 'a', W), b: tile(202, 86, 134, 120, '完整\n\n部件、接口、连接', 'b', W) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['as a whole', '讨论', 'facilitating discussion', 'a'], ['complete model', '存档', 'documenting', 'b']], { w: 118 }) },
  ],
  after: 2, at: { q07: 1 },
};

export const n07 = {
  cover: [1, '6 26 348 252'],
  frames: [
    { say: '它是[a:有创意]的过程：系统不同，做法不同。', en: 'a [a:creative process]', draw: { ...each('q', seq(3), i => tile(14 + i * 114, 60, 104, 50, ['食堂', '飞机', '游戏'][i], '', BIG)), ...each('g', seq(3), i => arrow(66 + i * 114, 114, 66 + i * 114, 140, 'dim')), ...each('v', seq(3), i => tile(14 + i * 114, 146, 104, 70, ['先想\n中午很多人', '先想\n不能出事', '先想\n画面要快'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '可是有些[b:决定]，每个系统都要做。', en: '[b:common decisions]', draw: list([['用哪种模式？', 'b'], ['分布在几台机器上？', 'b'], ['怎么拆成部件？', 'b'], ['怎么写成文档？', 'b']], 48, 34, 62) },
    { say: '决定错了，影响的是[bad:非功能特性]。', en: 'they affect [bad:non-functional characteristics]', draw: { a: tile(14, 100, 130, 90, '决定：\n全部放在\n一台旧电脑', '', W), g: arrow(148, 145, 180, 145, 'bad'), b: tile(186, 60, 160, 50, '慢', 'bad', BIG), c: tile(186, 122, 160, 50, '一坏就全停', 'bad', BIG), d: tile(186, 184, 160, 50, '点餐还是能点', 'ok', W) } },
    { say: '功能还在，可是[bad:不好用]。', en: 'quality, not functions', draw: vote([['影响快不快、安不安全', true], ['影响有没有“点餐”', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { q08: 0 },
};

const Q8 = ['有现成的\n架构可以套吗', '怎么分布在\n几台机器上', '用哪种模式', '基本上\n怎么组织', '怎么控制\n部件运作', '部件怎么\n再拆小', '怎样才满足\n非功能需求', '怎么写成\n文档'];
const q8 = on => ({ m: disc(180, 150, 32, '？', 'l'), ...each('k', seq(8), i => tile([4, 126, 248, 4, 248, 4, 126, 248][i], [24, 24, 24, 124, 124, 224, 224, 224][i], 108, 52, Q8[i], on.includes(i) ? 'a' : 'dim', W)), ...each('g', seq(8), i => line([112, 180, 248, 112, 248, 112, 180, 248][i], [76, 76, 76, 150, 150, 224, 224, 224][i], [156, 180, 204, 146, 214, 156, 180, 204][i], [126, 116, 126, 150, 150, 174, 184, 174][i], 'dim')) });
export const n08 = {
  cover: [2, '0 16 360 268'],
  frames: [
    { say: '一排：[a:套现成的]、[a:分布]、[a:模式]。', en: '[a:generic architecture, distribution, patterns]', draw: q8([0, 1, 2]) },
    { say: '左右：[a:怎么组织]、[a:怎么控制]。', en: '[a:basic approach, control strategy]', draw: q8([3, 4]) },
    { say: '下面：[a:拆小]、[a:非功能]、[a:文档]。8 个齐了。', en: '[a:decompose, non-functional, document]', draw: q8([0, 1, 2, 3, 4, 5, 6, 7]) },
    { say: '8 个都在问[l:整体]。', en: 'questions about the **whole system**', draw: vote([['分布在几台机器上？', true], ['这个变量叫什么？', false], ['用哪种架构模式？', true]]) },
  ],
  after: 2, at: { q09: 3 },
};

export const n09 = {
  cover: [1, '6 34 348 228'],
  frames: [
    { say: '[a:同一行]的系统，架构很像。', en: 'the [a:same domain], similar architectures', draw: { ...each('p', seq(3), i => box(14 + i * 114, 40, 104, 200, ['食堂', '饭店', '快餐店'][i], 'a')), ...each('k', seq(9), i => tile(24 + Math.floor(i / 3) * 114, 72 + (i % 3) * 54, 84, 44, ['菜单', '订单', '付款'][i % 3], '', { ...BIG, wait: i * 50 })) } },
    { say: '[b:产品线]：[b:核心]一样，[ok:变体]照客户改。', en: '[b:core architecture] + [ok:variants]', draw: { m: tile(90, 130, 180, 60, '核心：菜单、订单、付款', 'b', W), ...each('k', seq(3), i => tile(14 + i * 114, 40, 104, 50, ['+ 过敏提醒', '+ 订位子', '+ 外送'][i], 'ok', { ...W, wait: i * 200 })), ...each('g', seq(3), i => arrow(150 + i * 30, 126, 66 + i * 114, 94, 'dim')), t: label(180, 226, '三个客户，同一个核心', 'b', BIG) } },
    { say: '也可以照[l:架构模式]来设计。', en: '[l:architectural patterns or styles]', draw: { a: tile(14, 104, 130, 84, '现成的模式\n例如：分层', 'l', W), g: arrow(150, 146, 206, 146, 'l'), ...each('k', seq(3), i => tile(214, 74 + i * 52, 132, 44, ['画面', '规则', '数据库'][i], '', { ...BIG, wait: 200 + i * 150 })) } },
    { say: '大家一样的叫 [b:core]，改过的叫 [ok:variant]。', en: '[b:core] vs [ok:variant]', draw: cue([['the same for all', '核心', 'core architecture', 'b'], ['changed for one\ncustomer', '变体', 'variant', 'ok']], { w: 124 }) },
  ],
  after: 1, at: { q10: 1 },
};

export const n11 = {
  cover: [3, '6 34 348 228'],
  frames: [
    { say: '同一间食堂，[a:一张图]画不完。', en: 'one model shows only [a:one view]', draw: { p: box(100, 60, 160, 150, '食堂', 'a'), t: label(180, 140, '门？水管？电线？', 'a', W), t1: label(180, 244, '全画在一张上，谁也看不懂', 'bad', BIG) } },
    { say: '所以分开画：[a:座位图]、[b:水管图]、[l:电线图]。', en: '[a:multiple] views', draw: { ...each('p', seq(3), i => box(14 + i * 114, 60, 104, 150, ['座位图', '水管图', '电线图'][i], ['a', 'b', 'l'][i])), ...each('k', seq(4), i => tile(26 + (i % 2) * 42, 100 + Math.floor(i / 2) * 50, 34, 34, '', 'a')), l0: line(150, 100, 150, 190, 'b'), l1: line(150, 145, 220, 145, 'b'), l2: line(264, 110, 330, 110, 'l'), l3: line(296, 110, 296, 190, 'l') } },
    { say: '架构也一样：[a:模块]、[b:跑起来]、[ok:放在哪台机器]。', en: 'modules, run-time processes, network', draw: { ...each('k', seq(3), i => tile(14 + i * 114, 90, 104, 100, ['拆成\n哪些模块', '跑起来\n怎么来往', '分布在\n哪几台机器'][i], ['a', 'b', 'ok'][i], { ...BIG, wait: i * 200 })), t: label(180, 232, '一张，一个角度', 'l', BIG) } },
    { say: '设计、存档，都要[l:几张视图]。', en: 'design and documentation: [l:multiple views]', draw: vote([['几张图，各看一个角度', true], ['一张图，画完全部', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { q13: 2 },
};

export const n13 = {
  cover: [2, '6 34 348 230'],
  frames: [
    { say: '看到[ok:电脑、服务器]，是[ok:物理]视图。', en: '[ok:physical view]: machines', draw: { ...each('k', seq(3), i => tile(20 + i * 112, 44, 96, 50, ['窗口 1 电脑', '窗口 2 电脑', '窗口 3 电脑'][i], '', W)), s: tile(110, 170, 140, 60, '服务器', 'ok', BIG), ...each('g', seq(3), i => line(68 + i * 112, 96, 150 + i * 30, 168, 'ok')) } },
    { say: '看到 [b:«process»]，是[b:进程]视图。', en: '[b:process view]: «process»', draw: { a: tile(14, 104, 130, 84, '«process»\n收订单', 'b', W), b: tile(216, 104, 130, 84, '«process»\n数据库', 'b', W), g: arrow(148, 132, 212, 132, 'b'), ga: arrow(212, 160, 148, 160, 'b') } },
    { say: '看到[l:文件夹、包]，是[l:开发]视图。', en: '[l:development view]: packages', draw: { ...each('t', seq(3), i => tile(14 + i * 114, 76, 46, 18, '', 'l')), ...each('k', seq(3), i => tile(14 + i * 114, 94, 104, 84, ['screen', 'order', 'payment'][i], 'l', W)), ...each('g', seq(2), i => arrow(118 + i * 114, 136, 126 + i * 114, 136, 'dim')) } },
    { say: '看到[a:概念、类]，是[a:逻辑]视图。', en: '[a:logical view]: concepts', draw: cue([['computers,\nservers', '物理视图', 'physical', 'ok'], ['«process»', '进程视图', 'process', 'b'], ['packages,\nfolders', '开发视图', 'development', 'l'], ['concepts, classes', '逻辑视图', 'logical', 'a']], { w: 122 }) },
  ],
  after: 3, at: { q16: 2 },
};

const cv = on => ({ ...each('u', seq(2), i => disc(110 + i * 140, 30, 18, ['学生', '厨师'][i], on.includes(0) ? 'a' : 'dim')), ...each('f', seq(2), i => tile(59 + i * 140, 62, 102, 28, 'User interface', on.includes(1) ? 'b' : 'dim', W)), ...each('m', seq(3), i => box(8 + i * 118, 118, 108, 104, ['点餐模块', '付款模块', '厨房模块'][i], on.includes(2) ? 'l' : 'dim')), ...each('s', seq(6), i => tile(16 + (i % 3) * 118, 142 + Math.floor(i / 3) * 38, 92, 32, ['菜单', '扣款', '新单', '购物车', '退款', '叫号'][i], on.includes(2) ? 'l' : 'dim', W)), d: tile(120, 250, 120, 36, 'Database', on.includes(3) ? 'ok' : 'dim', W), ...each('h', seq(2), i => line(110 + i * 140, 48, 110 + i * 140, 62, 'dim')), g0: line(110, 90, 62, 118, 'dim'), g1: line(110, 90, 180, 118, 'dim'), g2: line(250, 90, 298, 118, 'dim'), ...each('v', seq(3), i => line(62 + i * 118, 222, 150 + i * 30, 250, 'dim')) });
export const n14 = {
  cover: [2, '0 6 360 290'],
  frames: [
    { say: '最上面：[a:用户]，和他们的[b:界面]。', en: '[a:users], [b:user interfaces]', draw: cv([0, 1]) },
    { say: '中间：[l:模块]，里面放[l:子系统]。', en: '[l:modules] with their **sub-systems**', draw: cv([2]) },
    { say: '最下面：[ok:数据库]，每个模块都连着。', en: 'one [ok:database]', draw: cv([0, 1, 2, 3]) },
    { say: '它只给[l:大概]的样子。', en: 'a [l:conceptual] view', draw: vote([['有哪些模块、怎么连', true], ['用几台服务器', false], ['跑起来有几个进程', false]]) },
  ],
  after: 2, at: { q17: 2 },
};

export const n15 = {
  cover: [0, '6 34 348 228'],
  frames: [
    { say: '很多人碰到[a:同一个问题]，用[a:同一种办法]解决。', en: '[a:good design practice]', draw: { ...each('u', seq(3), i => disc(56, 70 + i * 74, 30, ['甲', '乙', '丙'][i], '')), ...each('g', seq(3), i => arrow(90, 70 + i * 74, 196, 120 + i * 24, 'a')), t: tile(204, 100, 142, 90, '都分成三层，\n都好用', 'a', W) } },
    { say: '[ok:试过、证明好用]，就写下来。', en: '[ok:tried and tested] in different environments', draw: { ...each('k', seq(3), i => tile(14 + i * 114, 70, 104, 60, ['银行  ✓', '学校  ✓', '商店  ✓'][i], 'ok', { ...W, wait: i * 250 })), g: arrow(180, 134, 180, 164, 'dim'), b: tile(70, 170, 220, 60, '架构模式：分层', 'l', { ...BIG, wait: 700 }) } },
    { say: '写清楚：[ok:什么时候好用]，[bad:什么时候不好用]。', en: '[ok:when useful], [bad:when not]', draw: { p: box(60, 34, 240, 226, '一个模式的说明', 'l'), ...each('k', seq(5), i => tile(76, 62 + i * 39, 208, 32, ['名字、描述', '例子', '什么时候用 ✓', '好处', '坏处 ✕'][i], ['', '', 'ok', 'ok', 'bad'][i], { ...W, wait: i * 150 })) } },
    { say: '用处：[l:表示、分享、复用]知识。', en: '[l:representing, sharing and reusing] knowledge', draw: vote([['别人的好办法，拿来再用', true], ['拿别人的代码，直接复制', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { 'q18.0': 2, 'q18.1': 1 },
};
