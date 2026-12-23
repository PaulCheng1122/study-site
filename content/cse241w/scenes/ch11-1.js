// 第 11 章 ①：项目规划。例子：Raj 和 Wei 给食堂做点餐系统，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue } from './parts.js';

// ---- 3 个时候要做规划 ----
const WHEN = [['投标时', 'Planning', 'a'], ['启动时', 'Project startup', 'b'], ['之后定期', 'Periodic planning', 'ok']];
const road = on => ({ rd: arrow(14, 62, 350, 62, 'dim'), ...each('w', seq(3), i => tile(14 + i * 112, 42, 96, 40, WHEN[i][0], on === null || on === i ? WHEN[i][2] : 'dim', BIG)) });
export const n04 = {
  cover: [1, '6 34 348 226'],
  frames: [
    { say: '规划不是只做一次。一共有 [l:3 个时候]要做。', en: 'three planning **stages**', draw: { rd: arrow(14, 150, 350, 150, 'dim'), ...each('w', seq(3), i => tile(14 + i * 112, 124, 96, 52, WHEN[i][0], WHEN[i][2], BIG)), ...each('n', seq(3), i => disc(62 + i * 112, 96, 14, `${i + 1}`, WHEN[i][2])), ...each('e', seq(3), i => label(62 + i * 112, 200, WHEN[i][1], WHEN[i][2])) } },
    { say: '第 1 个：[a:投标时]。为了抢到合同，先算好，给 Siti 报价。', en: '[a:planning]: **bid for a contract**, prepare the **quotation**', draw: { ...road(0), r: disc(50, 180, 32, 'Raj', 'a'), p: tile(122, 130, 116, 100, '报价单\nRM 9000\n\n人手够 ✓', 'a', W), g0: arrow(86, 180, 116, 180, 'a'), g1: arrow(244, 180, 274, 180, 'a'), s: disc(312, 180, 32, 'Siti', ''), t: label(312, 236, '选哪一家？', 'dim') } },
    { say: '第 2 个：[b:启动时]。合同拿到了，定谁做什么，分成几段。', en: '[b:project startup]: **roles**, **phases**, **allocate resources**', draw: { ...road(1), a: disc(44, 146, 26, 'Raj', 'b'), a1: tile(80, 126, 84, 40, '管设计', 'b', W), c: disc(44, 220, 26, 'Wei', 'b'), c1: tile(80, 200, 84, 40, '写程序', 'b', W), l: line(184, 116, 184, 250, 'dim'), ...each('p', seq(3), i => tile(206, 116 + i * 46, 138, 38, ['第 1 段：点餐', '第 2 段：付款', '第 3 段：预约'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '第 3 个：做的时候，[ok:定期]看实际做到哪，把计划改准。', en: '[ok:periodic planning]: **update** from **real progress**', draw: { ...road(2), t0: text(14, 137, '原来想', 'dim', BIG), b0: tile(82, 116, 90, 34, '5 天', 'dim', W), t1: text(14, 187, '其实', '', BIG), b1: tile(82, 166, 150, 34, '8 天', '', { ...W, wait: 250 }), t2: text(14, 237, '改计划', 'ok', BIG), b2: tile(82, 216, 150, 34, '下一段也算 8 天', 'ok', { ...W, wait: 600 }), g: arrow(248, 183, 248, 232, 'ok', { wait: 600 }), t3: text(262, 212, '照实际改', 'ok') } },
    { say: '[a:报价]在拿到合同[bad:之前]。启动的时候，合同已经有了。', en: '**quotation**: before the contract is won', draw: { ax: arrow(14, 150, 350, 150, 'dim'), c: tile(142, 124, 76, 52, '拿到合同', 'l', W), a: tile(20, 60, 104, 44, '报价', 'a', BIG), y: label(72, 128, '✓ 投标时', 'ok', BIG), b: tile(236, 60, 104, 44, '报价', 'dim', BIG), n: label(288, 128, '✕ 启动时', 'bad', BIG), t: label(288, 186, '这时分人、分段', 'b') } },
    { say: '看题里的词，认是哪个时候。', en: 'match the **words** to the stage', draw: cue([['bid, quotation', '投标时', 'planning', 'a'], ['assign roles,\nphases', '启动时', 'project startup', 'b'], ['real progress,\nupdate', '之后定期', 'periodic planning', 'ok']], { w: 126 }) },
  ],
  after: 5, at: { 'q04.0': 1, 'q04.1': 3, 'q04.2': 2 },
};

// ---- 计划驱动：好处和坏处 ----
const PC = [['公司的事先想到', '问题早发现'], ['早写的计划要改', '要返工', '越晚越难改']];
export const n06 = {
  cover: [4, '6 66 346 150'],
  frames: [
    { say: '好处 1：[ok:公司的事]能提前想到。Wei 三月要去做别的项目。', en: '[ok:organizational issues]: **availability of staff**', draw: { ...each('m', seq(4), i => label(118 + i * 68, 76, `${i + 1} 月`, 'dim', BIG)), n0: text(16, 123, 'Raj', '', BIG), n1: text(16, 185, 'Wei', '', BIG), ...each('r', seq(4), i => tile(88 + i * 68, 96, 60, 44, '有空', 'dim', W)), ...each('w', seq(4), i => tile(88 + i * 68, 158, 60, 44, i === 2 ? '去别的\n项目' : '有空', i === 2 ? 'bad' : 'dim', W)), t: label(254, 228, '早知道，早安排人', 'ok', BIG) } },
    { say: '好处 2：开工前就[ok:看到问题]。付款要等菜单先做完。', en: '[ok:discover] problems and **dependencies** before the start', draw: { p: box(14, 66, 220, 140, '计划', 'ok'), a: tile(28, 112, 78, 48, '菜单', '', BIG), g: arrow(110, 136, 138, 136, 'ok'), b: tile(142, 112, 78, 48, '付款', '', BIG), t: label(124, 190, '付款要等菜单', 'ok'), l: line(256, 50, 256, 220, 'dim'), s: tile(272, 112, 74, 48, '开工', 'dim', BIG), t1: label(124, 236, '还没开工，就看到了', 'ok', BIG) } },
    { say: '坏处 1：Siti 改了主意，早写好的计划[bad:要改]。', en: '**changing requirements** force a [bad:revision]', draw: { u: disc(46, 140, 32, 'Siti', ''), q: label(80, 88, '不要排队，要预约', ''), g: arrow(82, 140, 118, 140, 'bad'), p0: box(126, 96, 90, 110, '计划 1', 'dim'), l0: tile(136, 126, 70, 30, '排队 ✕', 'bad', W), l1: tile(136, 164, 70, 30, '付款', 'dim', W), g1: arrow(222, 150, 250, 150, 'bad'), p1: box(258, 96, 90, 110, '计划 2', 'bad', { wait: 300 }), k0: tile(268, 126, 70, 30, '预约', 'bad', { ...W, wait: 300 }), k1: tile(268, 164, 70, 30, '付款', '', { ...W, wait: 300 }) } },
    { say: '坏处 2：当初[b:以为]的不对了，做好的要[bad:返工]。', en: '**assumptions** change → [bad:rework]', draw: { a: tile(14, 60, 150, 48, '以为：都付现金', 'b', W), g: arrow(170, 84, 196, 84, 'dim'), b: tile(202, 60, 144, 48, '其实：都用手机付', 'b', W), c: tile(14, 160, 150, 48, '收现金的部分\n做好了', '', W), g1: arrow(170, 184, 196, 184, 'bad'), d: tile(202, 160, 144, 48, '重做', 'bad', { ...BIG, wait: 400 }) } },
    { say: '坏处 3：越到[bad:后面]，越难改。', en: '[bad:less flexible] when **late changes** come', draw: { ...each('b', seq(4), i => tile(30 + i * 80, 206 - [22, 48, 84, 126][i], 60, [22, 48, 84, 126][i], '', ['ok', 'b', 'b', 'bad'][i], { wait: i * 180 })), ...each('t', seq(4), i => label(60 + i * 80, 228, ['刚写计划', '设计完', '写到一半', '快做完'][i], 'dim')), ax: line(20, 207, 344, 207, 'dim'), h: text(24, 72, '改一处有多难', 'dim', BIG) } },
    { say: '“开工前就发现问题”，是[ok:计划驱动]的好处，[bad:不是]敏捷的。', en: 'problems found early: **plan-driven**', draw: { q: tile(70, 50, 220, 46, '开工前就看到问题和依赖', 'l', W), g0: arrow(130, 102, 96, 142, 'ok'), g1: arrow(230, 102, 264, 142, 'dim'), a: tile(20, 148, 140, 50, '计划驱动', 'ok', BIG), b: tile(200, 148, 140, 50, '敏捷', 'dim', BIG), y: label(90, 224, '✓', 'ok', BIG), n: label(270, 224, '✕', 'bad', BIG) } },
    { say: '好处 2 个，坏处 3 个。坏处都是因为[bad:会变]。', en: '**plan-driven**: [ok:pros] and [bad:cons]', draw: { bl: box(8, 40, 166, 206, '好处 pros', 'ok'), br: box(186, 40, 166, 206, '坏处 cons', 'bad'), ...each('p', seq(2), i => tile(20, 72 + i * 58, 142, 46, PC[0][i], 'ok', W)), ...each('c', seq(3), i => tile(198, 72 + i * 56, 142, 46, PC[1][i], 'bad', W)) } },
  ],
  after: 6, at: { 'q06.0': 1, 'q06.1': 3, 'q06.2': 4 },
};

// ---- 敏捷分两步规划 ----
const months = tone => ({ ...each('m', seq(4), i => tile(16 + i * 82, 42, 78, 30, `${i + 2} 月`, tone, W)) });
export const n08 = {
  cover: [1, '8 34 344 218'],
  frames: [
    { say: '敏捷分两步规划：一步看得[a:远]，一步看得[b:近]。', en: '[a:release planning], then [b:iteration planning]', draw: { ...months('dim'), a: tile(16, 104, 324, 48, '发布规划：几个月', 'a', BIG), b: tile(16, 180, 78, 48, '迭代规划', 'b', W), t: text(106, 209, '2–4 周', 'b', BIG) } },
    { say: '[a:发布规划]：往前看几个月，定这一版要有哪些[a:功能]。', en: '[a:release planning]: **several months**, **features**', draw: { ...months('a'), r: box(16, 92, 216, 150, '5 月的版本', 'a'), ...each('f', seq(3), i => tile(30, 118 + i * 40, 188, 32, ['看菜单、点餐', '预约', '学生卡付款'][i], 'a', { ...W, wait: i * 200 })), x: tile(252, 118, 88, 32, '会员积分', 'dim', W), t: label(296, 172, '这一版不做', 'dim') } },
    { say: '[b:迭代规划]：只计划[b:下一个]增量，一般 2–4 周。', en: '[b:iteration planning]: the **next increment**', draw: { ...each('i', seq(4), i => tile(16 + i * 82, 42, 78, 44, i ? '以后再说' : '这两周', i ? 'dim' : 'b', W)), l0: line(16, 90, 16, 122, 'b'), l1: line(94, 90, 232, 122, 'b'), r: box(16, 122, 216, 130, '只排这两周', 'b'), ...each('k', seq(3), i => tile(30, 146 + i * 34, 188, 28, ['Wei：画菜单页', 'Raj：存菜名和价钱', '一起测'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '这两周做完了，再计划[b:下一个]。', en: 'then plan the **next** one', draw: { ...each('i', seq(4), i => tile(16 + i * 82, 100, 78, 56, ['做完 ✓', '现在排', '以后再说', '以后再说'][i], ['ok', 'b', 'dim', 'dim'][i], W)), g: arrow(137, 200, 137, 162, 'b'), t: label(137, 222, '计划到这里', 'b', BIG) } },
    { say: '两句话放在一起，看它说的[l:时间]有多长。', en: 'look at the **time**', draw: { a: tile(16, 70, 210, 48, '5 月的版本要能预约', '', W), a1: text(238, 99, '几个月 → 发布', 'a', BIG), b: tile(16, 160, 210, 48, '这两周先做菜单页', '', W), b1: text(238, 189, '几周 → 迭代', 'b', BIG) } },
    { say: '看词认。', en: 'match the **words** to the plan', draw: cue([['several months,\nfeatures', '发布规划', 'release planning', 'a'], ['2–4 weeks,\nnext increment', '迭代规划', 'iteration planning', 'b']], { w: 132 }) },
  ],
  after: 5, at: { 'q08.0': 1, 'q08.1': 2 },
};

// ---- 什么时候用哪一种 ----
const pick2 = (on, t) => ({ pa: tile(40, 24, 130, 36, '计划驱动', on ? 'dim' : 'a', BIG), pb: tile(190, 24, 130, 36, '敏捷', on ? 'b' : 'dim', BIG), t: label(180, 254, t, on ? 'b' : 'a', BIG) });
const rail = { ...each('rl', seq(9), i => line(14 + i * 40, 196, 34 + i * 40, 196, 'dim')), rx: line(8, 188, 352, 188, 'dim') };
export const n09 = {
  cover: [0, '8 18 344 200'],
  frames: [
    { say: '[a:又大又要紧]：火车信号系统，一出错就会伤人。', en: '**large**, [a:safety-critical] or **security-critical** systems', draw: { ...pick2(0, '出错会伤人 → 计划驱动'), ...rail, ...each('c', seq(3), i => tile(24 + i * 62, 138, 56, 42, i === 2 ? '火车' : '', 'a', W)), ...each('o', seq(6), i => disc(38 + i * 31, 184, 5, '', 'a')), s: line(290, 118, 290, 186, ''), s0: disc(290, 104, 14, '', 'bad') } },
    { say: '要先拿到[a:认证]才准用：电梯的控制系统。', en: 'systems requiring [a:certification]', draw: { ...pick2(0, '要认证 → 计划驱动'), a: tile(14, 112, 92, 66, '电梯\n控制系统', '', W), g: arrow(110, 145, 134, 145, 'dim'), b: tile(140, 112, 86, 66, '检查机构\n一项项看', 'l', W), g1: arrow(230, 145, 254, 145, 'dim'), c: tile(260, 112, 86, 66, '认证 ✓', 'a', { ...BIG, wait: 400 }) } },
    { say: '[a:几家公司]、几个地方一起做：靠计划来[a:协调]。', en: 'multi-company, multi-site: [a:coordination]', draw: { ...pick2(0, '人分散 → 计划驱动'), p: tile(136, 128, 88, 48, '同一份计划', 'a', W), ...each('c', seq(4), i => tile([14, 260, 14, 260][i], [82, 82, 184, 184][i], 86, 40, ['甲公司', '乙公司', '丙公司', '丁公司'][i], '', W)), ...each('l', seq(4), i => line([100, 260, 100, 260][i], [106, 106, 200, 200][i], [136, 224, 136, 224][i], [134, 134, 170, 170][i], 'a')) } },
    { say: '[b:中小型]的系统：食堂点餐，两个人做。', en: '[b:small to medium-size] systems', draw: { ...pick2(1, '中小型 → 敏捷'), a: disc(66, 145, 32, 'Raj', 'b'), c: disc(140, 145, 32, 'Wei', 'b'), g: arrow(178, 145, 216, 145, 'b'), s: tile(224, 112, 116, 66, '点餐系统', 'b', W) } },
    { say: '[b:业务变得很快]：每个月，卖法都不一样。', en: '[b:rapidly changing] business environments', draw: { ...pick2(1, '变得快 → 敏捷'), ...each('m', seq(4), i => label(50 + i * 87, 104, `${i + 1} 月`, 'dim')), ...each('c', seq(4), i => tile(14 + i * 87, 118, 72, 54, ['排队买', '预约', '送餐', '自己取'][i], 'b', { ...W, wait: i * 250 })), ...each('g', seq(3), i => arrow(88 + i * 87, 145, 99 + i * 87, 145, 'dim')) } },
    { say: '看词认。“几家公司一起做”也归[a:计划驱动]。', en: '[a:plan-driven] or [b:agile]?', draw: cue([['safety-critical', '计划驱动', 'plan-driven', 'a'], ['certification', '计划驱动', 'plan-driven', 'a'], ['multi-company,\nmulti-site', '计划驱动', 'plan-driven', 'a'], ['small to medium', '敏捷', 'agile', 'b'], ['rapidly changing', '敏捷', 'agile', 'b']], { w: 130 }) },
  ],
  after: 5, at: { 'q09.0': 2, 'q09.1': 4, 'q09.2': 1 },
};

// ---- 计划书里的 7 个部分 ----
const PART = ['引言', '项目组织', '风险分析', '软硬件', '工作分解', '项目进度', '监控和汇报'];
const book = (on, tone, more) => ({ ...each('s', seq(7), i => tile(8, 20 + i * 37, 96, 31, PART[i], i === on ? tone : 'dim', W)), pg: box(124, 20, 228, 253, '', tone), ...more });
export const n10 = {
  cover: [5, '2 12 356 268'],
  frames: [
    { say: '计划书有 7 个部分。[l:引言]：写清目标和限制。', en: '[l:Introduction]: **objectives** and limits', draw: book(0, 'l', { a: tile(140, 70, 196, 50, '目标：中午不用排长队', 'l', W), b: tile(140, 146, 196, 50, '限制：最多花 RM 9000', 'l', W) }) },
    { say: '[a:项目组织]：谁在组里，各做什么。', en: '[a:Project organization]: people and **roles**', draw: book(1, 'a', { a: disc(176, 92, 28, 'Raj', 'a'), a1: tile(218, 72, 116, 40, '管设计', 'a', W), b: disc(176, 182, 28, 'Wei', 'a'), b1: tile(218, 162, 116, 40, '写程序', 'a', W) }) },
    { say: '[bad:风险分析]：可能会出什么事，怎么办。', en: '[bad:Risk analysis]', draw: book(2, 'bad', { a: tile(140, 70, 196, 46, '可能：Wei 生病', 'bad', W), g: arrow(238, 122, 238, 146, 'dim'), b: tile(140, 152, 196, 46, '怎么办：Raj 也会写', 'bad', W) }) },
    { say: '[b:软硬件]：要用哪些机器、哪些软件。', en: '[b:Hardware and software] **resource requirements**', draw: book(3, 'b', { ...each('h', seq(4), i => tile(140 + (i % 2) * 102, 78 + (i >> 1) * 66, 94, 54, ['2 台电脑', '1 台打印机', '数据库', '测试软件'][i], 'b', W)) }) },
    { say: '[a:工作分解]：一共拆成[a:哪些活动]。', en: '[a:Work breakdown]: **activities**', draw: book(4, 'a', { r: tile(184, 54, 108, 40, '点餐系统', 'a', W), ...each('l', seq(3), i => line(238, 94, 172 + i * 66, 138, 'a')), ...each('k', seq(3), i => tile(142 + i * 66, 138, 60, 44, ['画页面', '写程序', '测试'][i], 'a', { ...W, wait: i * 200 })), t: label(238, 220, '只说有哪些活', 'a', BIG) }) },
    { say: '[ok:项目进度]：活动的[ok:先后、时间、谁来做]。', en: '[ok:Project schedule]: order, time, **who**', draw: book(5, 'ok', { ...each('d', seq(4), i => label(206 + i * 38, 58, `${i + 1} 周`, 'dim')), ...each('n', seq(3), i => text(134, 93 + i * 48, ['画页面', '写程序', '测试'][i], '')), ...each('b', seq(3), i => tile([188, 226, 302][i], 72 + i * 48, [38, 76, 38][i], 34, ['Wei', 'Raj', 'Wei'][i], 'ok', { ...W, wait: i * 200 })), t: label(238, 240, '什么时候做、谁做', 'ok', BIG) }) },
    { say: '[l:监控和汇报]：怎么盯进度，多久报告一次。', en: '[l:Monitoring and reporting] **mechanisms**', draw: book(6, 'l', { ...each('w', seq(4), i => tile(140, 60 + i * 46, 86, 36, `第 ${i + 1} 周`, 'dim', W)), ...each('r', seq(4), i => tile(248, 60 + i * 46, 88, 36, '写报告', 'l', { ...W, wait: i * 200 })), ...each('g', seq(4), i => arrow(230, 78 + i * 46, 244, 78 + i * 46, 'dim')) }) },
    { say: '最容易换着问：[a:有哪些活]，还是[ok:什么时候做、谁做]？', en: '[a:work breakdown] or [ok:project schedule]?', draw: { ...cue([['activities', '工作分解', 'work breakdown', 'a'], ['order, time,\nwho', '项目进度', 'project schedule', 'ok']], { w: 126, top: 150 }) } },
  ],
  after: 7, at: { 'q10.0': 5, 'q10.1': 0, 'q10.2': 4 },
};

// ---- 做不做得成：看 4 样 ----
const LOOK = [['组织', 'Organizational', 'a'], ['技术', 'Technological', 'b'], ['资源', 'Resource', 'l'], ['进度', 'Schedule', 'ok']];
export const n18 = {
  cover: [4, '8 60 344 180'],
  frames: [
    { say: '开工前先问：这个系统[l:做不做得成]？一共看 4 样。', en: '**feasibility**: four things to check', draw: { q: tile(110, 40, 140, 46, '做得成吗？', '', BIG), ...each('l', seq(4), i => line(180, 86, 48 + i * 88, 150, 'dim')), ...each('t', seq(4), i => tile(8 + i * 88, 150, 80, 48, LOOK[i][0], LOOK[i][2], BIG)), ...each('e', seq(4), i => label(48 + i * 88, 220, ['company', 'technology', 'people', 'time'][i], LOOK[i][2])) } },
    { say: '[a:组织]：合不合公司的习惯？厨房只爱看纸，不爱看屏幕。', en: '[a:organizational]: fits the **organizational culture**?', draw: { a: tile(20, 76, 130, 60, '厨房的习惯：\n看纸条', '', W), b: tile(210, 76, 130, 60, '新系统：\n全在屏幕上', 'a', W), x: label(180, 111, '≠', 'bad', BIG), t: label(180, 184, '大家不愿意用，就难做成', 'a', BIG) } },
    { say: '[b:技术]：没人做过刷脸付款。做得出来吗？有[b:培训]吗？', en: '[b:technological]: can the team **build** it? **training**?', draw: { r: disc(56, 104, 30, 'Raj', ''), w: disc(56, 184, 30, 'Wei', ''), q0: label(126, 109, '没做过', 'b'), q1: label(126, 189, '没做过', 'b'), g: arrow(166, 144, 206, 144, 'dim'), s: tile(214, 112, 130, 64, '刷脸付款\n？', 'b', BIG) } },
    { say: '[l:资源]：要的东西、[l:有本事的人]，有没有？', en: '[l:resource]: **skilled people** **available**?', draw: { t0: label(76, 66, '要', 'dim', BIG), t1: label(270, 66, '有', 'dim', BIG), ...each('a', seq(3), i => tile(16, 82 + i * 48, 120, 38, ['会做付款的人', '会测试的人', '2 台电脑'][i], '', W)), ...each('g', seq(3), i => arrow(142, 101 + i * 48, 204, 101 + i * 48, 'dim')), ...each('b', seq(3), i => tile(210, 82 + i * 48, 120, 38, ['✕ 没有', '✓ 有', '✓ 有'][i], i ? 'ok' : 'bad', { ...W, wait: i * 200 })) } },
    { say: '[ok:进度]：活要 10 周，只剩 6 周。截止日能不能动？', en: '[ok:schedule]: enough **time**? is the **deadline fixed**?', draw: { t0: text(16, 97, '活', '', BIG), ...each('a', seq(10), i => tile(44 + i * 30, 74, 26, 36, '', i < 6 ? 'ok' : 'bad')), t1: text(16, 167, '时间', '', BIG), ...each('b', seq(6), i => tile(44 + i * 30, 144, 26, 36, '', 'dim')), l: line(222, 60, 222, 206, 'bad', { cls: 'dash' }), d: label(222, 224, '截止日', 'bad', BIG) } },
    { say: '缺[l:人]，是资源。人都在，但[b:不会新技术]，是技术。', en: '[l:no people] or [b:new technology]?', draw: { a: tile(16, 74, 150, 54, '要 3 个人，只有 1 个', 'l', W), g0: arrow(91, 134, 91, 160, 'l'), a1: tile(16, 166, 150, 46, '资源 Resource', 'l', W), l: line(180, 62, 180, 224, 'dim'), b: tile(194, 74, 150, 54, '3 个人都在，\n都没用过新技术', 'b', W), g1: arrow(269, 134, 269, 160, 'b'), b1: tile(194, 166, 150, 46, '技术 Technological', 'b', W) } },
    { say: '看词认是哪一样。', en: 'match the **words**', draw: cue([['culture', '组织', 'organizational', 'a'], ['new technology,\ntraining', '技术', 'technological', 'b'], ['skilled people\navailable', '资源', 'resource', 'l'], ['deadline, time', '进度', 'schedule', 'ok']], { w: 126 }) },
  ],
  after: 6, at: { 'q18.0': 5, 'q18.1': 4, 'q18.2': 1 },
};
