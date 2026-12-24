// 第 11 章 ①：项目规划。例子：Raj 和 Wei 给食堂做点餐系统，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, vote } from './parts.js';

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
    { say: '[ok:进度]：活要 10 周，只剩 6 周。截止日能不能动？', en: '[ok:schedule]: enough **time**? is the **deadline fixed**?', draw: { t0: text(10, 97, '活', '', BIG), ...each('a', seq(10), i => tile(44 + i * 30, 74, 26, 36, '', i < 6 ? 'ok' : 'bad')), t1: text(10, 167, '时间', '', BIG), ...each('b', seq(6), i => tile(44 + i * 30, 144, 26, 36, '', 'dim')), l: line(222, 60, 222, 206, 'bad', { cls: 'dash' }), d: label(222, 224, '截止日', 'bad', BIG) } },
    { say: '缺[l:人]，是资源。人都在，但[b:不会新技术]，是技术。', en: '[l:no people] or [b:new technology]?', draw: { a: tile(16, 74, 150, 54, '要 3 个人，只有 1 个', 'l', W), g0: arrow(91, 134, 91, 160, 'l'), a1: tile(16, 166, 150, 46, '资源 Resource', 'l', W), l: line(180, 62, 180, 224, 'dim'), b: tile(194, 74, 150, 54, '3 个人都在，\n都没用过新技术', 'b', W), g1: arrow(269, 134, 269, 160, 'b'), b1: tile(194, 166, 150, 46, '技术 Technological', 'b', W) } },
    { say: '看词认是哪一样。', en: 'match the **words**', draw: cue([['culture', '组织', 'organizational', 'a'], ['new technology,\ntraining', '技术', 'technological', 'b'], ['skilled people\navailable', '资源', 'resource', 'l'], ['deadline, time', '进度', 'schedule', 'ok']], { w: 126 }) },
  ],
  after: 6, at: { 'q18.0': 5, 'q18.1': 4, 'q18.2': 1 },
};

// ===== 下面是应会的图 =====
const DASH = { cls: 'word dash' };
// 三行“原来 → 现在”。rows：[[哪一样, 原来, 现在, 颜色], …]
const was = rows => ({ h0: label(142, 52, '原来', 'dim', BIG), h1: label(286, 52, '现在', '', BIG), ...each('n', seq(rows.length), i => text(12, 95 + i * 62, rows[i][0], rows[i][3], BIG)), ...each('o', seq(rows.length), i => tile(80, 68 + i * 62, 124, 44, rows[i][1], 'dim', W)), ...each('g', seq(rows.length), i => arrow(208, 90 + i * 62, 220, 90 + i * 62, rows[i][3])), ...each('v', seq(rows.length), i => tile(226, 68 + i * 62, 124, 44, rows[i][2], rows[i][3], { ...W, wait: i * 200 })) });

// ---- 项目规划是什么 ----
const BITS = ['菜单', '订单', '付款', '小票'];
export const n01 = {
  cover: [0, '6 32 340 238'],
  frames: [
    { say: '一整个系统太大。先把活[a:拆成小块]。', en: '[a:break down] the work', draw: { s: tile(14, 114, 104, 72, '点餐系统', 'a', BIG), ...each('g', seq(4), i => arrow(124, 150, 206, 62 + i * 58, 'dim')), ...each('k', seq(4), i => tile(214, 40 + i * 58, 120, 44, BITS[i], 'a', { ...BIG, from: { x: 14, y: 128 }, wait: i * 120 })) } },
    { say: '每一块，[b:分给]一个人。', en: '[b:assign] the parts to people', draw: { ...each('k', seq(4), i => tile(24, 40 + i * 58, 120, 44, BITS[i], '', BIG)), ...each('g', seq(4), i => arrow(150, 62 + i * 58, 250, [84, 100, 196, 212][i], 'b')), ...each('u', seq(2), i => disc(292, 92 + i * 112, 36, ['Raj', 'Wei'][i], 'b')) } },
    { say: '再提前想：可能会出[bad:什么问题]？', en: '[bad:anticipate] problems', draw: { u: disc(54, 148, 36, 'Raj', ''), ...each('g', seq(3), i => arrow(94, 148, 142, 82 + i * 66, 'dim')), ...each('q', seq(3), i => tile(150, 58 + i * 66, 190, 48, ['Wei 可能会生病', '打印机可能晚到', '付款可能连不上'][i], 'bad', { ...W, wait: i * 200 })) } },
    { say: '先备好办法。是[l:暂时的]，不是最后定下来的。', en: '[l:tentative solutions]', draw: { ...each('q', seq(3), i => tile(14, 58 + i * 60, 140, 44, ['Wei 生病', '打印机晚到', '付款连不上'][i], 'bad', W)), ...each('g', seq(3), i => arrow(160, 80 + i * 60, 194, 80 + i * 60, 'l')), ...each('v', seq(3), i => tile(202, 58 + i * 60, 144, 44, ['Raj 先顶上', '先借一台', '先收现金'][i], 'l', { ...DASH, wait: i * 200 })), t: label(274, 254, '以后还能换', 'l', BIG) } },
    { say: '这些写成计划书。项目[ok:一开始]就写。', en: 'the [ok:project plan]: at the [ok:start]', draw: { l: arrow(20, 180, 346, 180, 'dim'), p: tile(18, 88, 108, 60, '计划书', 'ok', BIG), ga: line(72, 150, 72, 180, 'ok'), ...each('d', seq(3), i => disc(72 + i * 116, 180, 8, '', i ? 'dim' : 'ok')), ...each('t', seq(3), i => label(72 + i * 116, 216, ['开始', '做到一半', '做完'][i], i ? 'dim' : 'ok', BIG)) } },
    { say: '用处一：告诉[a:团队]和[b:客户]，活打算怎么做。', en: 'tells the [a:team] and the [b:customers] **how** the work will be done', draw: { p: box(122, 62, 116, 172, '计划书', 'ok'), ...each('k', seq(3), i => tile(134, 96 + i * 44, 92, 36, ['先做菜单', '再做付款', '最后测试'][i], '', W)), a: disc(44, 148, 34, 'Raj', 'a'), b: disc(316, 148, 34, 'Siti', 'b'), ga: arrow(118, 148, 84, 148, 'a'), gb: arrow(242, 148, 276, 148, 'b'), at: label(44, 210, '团队', 'a', BIG), bt: label(316, 210, '客户', 'b', BIG) } },
    { say: '用处二：拿来[a:对照]，看做到哪了。', en: '[a:assess progress]', draw: { h0: text(10, 101, '计划', '', BIG), h1: text(10, 183, '实际', 'a', BIG), ...each('p', seq(4), i => tile(56 + i * 74, 74, 68, 44, BITS[i], 'dim', W)), ...each('r', seq(4), i => tile(56 + i * 74, 156, 68, 44, i < 2 ? `${BITS[i]} ✓` : '', i < 2 ? 'a' : 'dim', i < 2 ? { ...W, wait: i * 250 } : DASH)), l: line(275, 56, 275, 222, 'bad'), t: label(275, 44, '今天', 'bad', BIG), t1: label(180, 250, '付款还没做，比计划慢', 'bad', BIG) } },
    { say: '看词认。规划里有这几样。', en: 'match the **words**', draw: cue([['break down', '拆成小块', '', 'a'], ['assign', '分给组员', '', 'b'], ['anticipate', '想到可能的问题', '', 'bad'], ['tentative', '暂时的、先备着的', '', 'l'], ['assess progress', '看做到哪了', '', 'ok']], { w: 130 }) },
  ],
  after: 7, at: { 'q01.0': 3, 'q01.1': 6 },
};

// ---- 项目刚启动时的计划 ----
export const n02 = {
  cover: [0, '6 34 348 226'],
  frames: [
    { say: '到了[b:启动时]，需求比投标的时候[ok:知道得多一点]。', en: 'more about the [ok:requirements]', draw: { ...road(1), a: box(14, 108, 156, 146, '投标时知道', 'dim'), a0: tile(28, 142, 128, 30, '能点餐', 'dim', W), b: box(190, 108, 156, 146, '启动时知道', 'b'), ...each('k', seq(3), i => tile(204, 142 + i * 36, 128, 30, ['能点餐', '能付款', '能退款'][i], i ? 'ok' : '', { ...W, wait: i * 200 })) } },
    { say: '可是[bad:还没有设计]，也没有写程序的信息。', en: 'no [bad:design] or implementation information yet', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 112, 96, 62, ['需求', '设计', '程序'][i], i ? 'dim' : 'ok', { cls: i ? 'big dash' : 'big' })), ...each('g', seq(2), i => arrow(113 + i * 118, 143, 128 + i * 118, 143, 'dim')), ...each('t', seq(3), i => label(62 + i * 118, 204, ['知道一些 ✓', '还没有 ✕', '还没有 ✕'][i], i ? 'bad' : 'ok', BIG)) } },
    { say: '要细到能定两样：[a:多少钱]，[b:用多少人]。', en: 'enough detail for the [a:budget] and the [b:staffing]', draw: { p: tile(100, 44, 160, 50, '启动时的计划', '', BIG), ga: arrow(146, 98, 104, 138, 'a'), gb: arrow(214, 98, 256, 138, 'b'), a: tile(20, 146, 150, 66, '预算\nRM 9000', 'a', W), b: tile(190, 146, 150, 66, '人手\n2 个人', 'b', W), at: label(95, 238, 'budget', 'a'), bt: label(265, 238, 'staffing', 'b') } },
    { say: '人和东西怎么分，也[l:照着它来]。', en: 'the [l:basis] for [l:resource allocation]', draw: { p: tile(10, 116, 82, 60, '计划', 'l', BIG), ...each('g', seq(3), i => arrow(96, 146, 118, 82 + i * 64, 'l')), ...each('a', seq(3), i => tile(126, 60 + i * 64, 96, 44, ['Raj', 'Wei', '测试平板'][i], '', W)), ...each('h', seq(3), i => arrow(226, 82 + i * 64, 246, 82 + i * 64, 'l')), ...each('b', seq(3), i => tile(254, 60 + i * 64, 96, 44, ['做订单', '做付款', '给 Wei 用'][i], 'l', { ...W, wait: i * 200 })) } },
    { say: '还要写清楚：以后[ok:怎么监控]这个项目。', en: 'project [ok:monitoring mechanisms]', draw: { p: box(60, 40, 240, 206, '怎么监控', 'ok'), ...each('k', seq(3), i => tile(78, 74 + i * 56, 204, 44, ['每周五，看做完几块', '每个月，算花了多少钱', '晚了，马上告诉经理'][i], '', { ...W, wait: i * 250 })) } },
    { say: '项目往前走，计划就要[b:经常改]。', en: '[b:regularly revised]: schedule, cost estimate, risks', draw: was([['进度', '10 周做完', '12 周做完', 'a'], ['成本', 'RM 9000', 'RM 9500', 'b'], ['风险', '打印机晚到', '付款连不上', 'bad']]) },
    { say: '启动时还没有设计，所以计划[bad:不能]照着设计写。', en: 'not based on the [bad:detailed design]', draw: vote([['照着现在知道的需求写\nrequirements', true], ['照着详细设计写\ndetailed design', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 6, at: { 'q02.0': 1, 'q02.1': 2 },
};

// ---- 计划驱动开发 ----
const PLAN4 = [['做什么', 'the work', '付款'], ['谁做', 'who', 'Wei'], ['进度', 'schedule', '第 3 到 5 周'], ['交出什么', 'work products', '能用的付款部分']];
export const n05 = {
  cover: [0, '6 40 346 212'],
  frames: [
    { say: '先把整个过程[a:详细计划好]，再照着做。', en: '**plan-driven** (plan-based): [a:planned in detail]', draw: { p: box(14, 44, 180, 204, '计划书', 'a'), ...each('k', seq(4), i => tile(28, 76 + i * 42, 152, 34, ['第 1 到 2 周：菜单', '第 3 到 5 周：付款', '第 6 到 8 周：小票', '第 9 周：测试'][i], 'a', { ...W, wait: i * 200 })), g: arrow(202, 148, 238, 148, 'a'), s: tile(246, 114, 100, 68, '照着做', '', { ...BIG, wait: 800 }) } },
    { say: '这套做法，来自[b:工程项目管理]。好比先画图纸，再盖楼。', en: 'from [b:engineering project management]', draw: { h0: text(12, 109, '盖楼', 'b', BIG), a0: tile(74, 78, 112, 52, '图纸', 'b', BIG), g0: arrow(192, 104, 224, 104, 'b'), b0: tile(232, 78, 112, 52, '一栋楼', 'b', BIG), h1: text(12, 199, '写软件', '', BIG), a1: tile(74, 168, 112, 52, '计划书', '', BIG), g1: arrow(192, 194, 224, 194, 'dim'), b1: tile(232, 168, 112, 52, '点餐系统', '', BIG) } },
    { say: '管[b:大型]软件项目，[b:传统]上就这么做。', en: 'the [b:traditional] way for [b:large] projects', draw: { b: box(14, 42, 332, 204, '12 个食堂，用同一个系统', 'b'), ...each('k', seq(12), i => tile(28 + (i % 4) * 78, 78 + Math.floor(i / 4) * 54, 70, 44, `食堂 ${i + 1}`, 'b', { ...W, wait: i * 60 })) } },
    { say: '计划书写 [a:4 样]：做什么、谁做、进度、交出什么。', en: 'the work, **who**, the **schedule**, the **work products**', draw: { p: box(14, 30, 332, 230, '计划书', 'a'), ...each('k', seq(4), i => tile(28, 60 + i * 49, 134, 41, `${PLAN4[i][0]}\n${PLAN4[i][1]}`, 'a', W)), ...each('v', seq(4), i => tile(172, 60 + i * 49, 160, 41, PLAN4[i][2], '', { ...W, wait: i * 200 })) } },
    { say: '经理用它[l:做决定]，也用它[ok:量进度]。', en: '[l:decision making] and [ok:measuring progress]', draw: { u: disc(46, 148, 34, '经理', ''), g: arrow(84, 148, 100, 148, 'dim'), p: tile(106, 118, 76, 60, '计划书', 'a', BIG), ga: arrow(188, 136, 214, 100, 'l'), gb: arrow(188, 160, 214, 196, 'ok'), a: tile(220, 64, 130, 66, '要不要加人？\n做决定', 'l', W), b: tile(220, 166, 130, 66, '付款晚了几天？\n量进度', 'ok', W) } },
    { say: '计划驱动[ok:也会改计划]，只是改起来麻烦。', en: 'the plan **can** change', draw: vote([['会改，只是麻烦\nthe plan can change', true], ['一个字都不能改\nthe plan never changes', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { 'q05.0': 0, 'q05.1': 3 },
};

// ---- 敏捷规划 ----
export const n07 = {
  cover: [0, '6 32 348 226'],
  frames: [
    { say: '软件分成一块块[a:增量]。做好一块，就交给客户一块。', en: '[a:iterative]: software in [a:increments]', draw: { ...each('k', seq(4), i => tile(18 + i * 84, 40, 72, 38, `第 ${i + 1} 块`, 'a', W)), ...each('g', seq(4), i => arrow(54 + i * 84, 82, 54 + i * 84, 106, 'a')), ...each('s', seq(10), n => { const c = n < 1 ? 0 : n < 3 ? 1 : n < 6 ? 2 : 3, r = n - [0, 1, 3, 6][c]; return tile(18 + c * 84, 202 - r * 29, 72, 25, `${r + 1}`, r === c ? 'a' : '', { ...W, wait: c * 250 }); }), t: label(180, 254, 'Siti 手上的系统，一次比一次大', '', BIG) } },
    { say: '每一块有什么功能，[b:不事先定死]。', en: '**functionality** [b:not planned in advance]', draw: { ...each('k', seq(4), i => tile(18 + i * 84, 104, 72, 72, i ? '？' : '点餐', i ? 'b' : 'a', { cls: i ? 'big dash' : 'big' })), t0: label(54, 206, '正在做', 'a', BIG), t1: label(222, 206, '到时候再定', 'b', BIG), ...each('n', seq(4), i => label(54 + i * 84, 90, `第 ${i + 1} 块`, 'dim')) } },
    { say: '下一块放什么？先看[l:进展]：小票没做完，挪过去。', en: '[l:progress]', draw: { a: box(14, 46, 150, 196, '这一块', ''), ...each('k', seq(3), i => tile(28, 82 + i * 52, 122, 42, ['菜单 ✓', '付款 ✓', '小票：没做完'][i], i === 2 ? 'l' : 'ok', i === 2 ? DASH : W)), g: arrow(170, 206, 192, 206, 'l'), b: box(198, 46, 148, 196, '下一块', 'l'), b0: tile(212, 186, 120, 42, '小票', 'l', { ...W, from: { x: 28, y: 186 }, wait: 300 }) } },
    { say: '再看[a:客户觉得什么最要紧]。Siti 说，预约最急。', en: "the [a:customer's priorities]", draw: { u: disc(38, 146, 30, 'Siti', 'a'), a: box(78, 46, 130, 196, 'Siti 觉得', 'a'), ...each('p', seq(3), i => tile(90, 82 + i * 52, 106, 42, ['预约：最急', '退款：不急', '换颜色：不急'][i], i ? 'dim' : 'a', W)), g: arrow(212, 104, 228, 104, 'a'), b: box(234, 46, 114, 196, '下一块', ''), b1: tile(246, 82, 90, 42, '预约', 'a', { ...W, from: { x: 90, y: 82 }, wait: 300 }), b0: tile(246, 186, 90, 42, '小票', 'l', W) } },
    { say: '客户又改主意了？计划[ok:灵活]，跟着换就行。', en: 'a [ok:flexible plan] can **accommodate** changes', draw: { u: disc(46, 72, 32, 'Siti', 'b'), q: tile(92, 50, 190, 44, '“不对，退款更急！”', 'b', W), h0: text(12, 157, '原来', 'dim', BIG), h1: text(12, 225, '现在', 'ok', BIG), ...each('o', seq(3), i => tile(70 + i * 96, 130, 88, 42, ['预约', '退款', '外送'][i], 'dim', W)), ...each('v', seq(3), i => tile(70 + i * 96, 198, 88, 42, ['退款', '预约', '外送'][i], i < 2 ? 'ok' : '', { ...W, from: { x: 70 + [1, 0, 2][i] * 96, y: 130 }, wait: 300 })) } },
    { say: '敏捷[bad:不是没有计划]，是计划灵活，分两步做。', en: 'agile **has** a plan: a [ok:flexible] one', draw: vote([['有计划，而且灵活\na flexible plan', true], ['没有计划\nno plan', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { 'q07.0': 3, 'q07.1': 4 },
};

// ---- 另外 5 份补充计划 ----
const FIVE = ['配置管理', '部署', '维护', '质量', '确认'];
const supp = (on, tone, more) => ({ ...each('s', seq(5), i => tile(8, 30 + i * 48, 96, 40, FIVE[i], i === on ? tone : 'dim', W)), pg: box(122, 30, 230, 232, '', tone), ...more });
export const n11 = {
  cover: [1, '4 26 352 240'],
  frames: [
    { say: '主计划以外，还有 5 份。[a:配置管理]：管版本和改动。', en: '[a:Configuration management plan]', draw: supp(0, 'a', { ...each('k', seq(3), i => tile(136, 58 + i * 64, 76, 46, `第 ${i + 1} 版`, 'a', W)), ...each('g', seq(2), i => arrow(174, 107 + i * 64, 174, 119 + i * 64, 'a')), ...each('t', seq(3), i => text(224, 86 + i * 64, ['Raj 做好点餐', 'Wei 加了付款', 'Raj 改了小票'][i], '')) }) },
    { say: '[b:部署]：怎么装到客户那边，要不要配硬件。', en: "[b:Deployment plan]: the **customer's environment**", draw: supp(1, 'b', { a: tile(170, 48, 134, 42, '做好的点餐系统', '', W), g: arrow(237, 94, 237, 122, 'b'), b: box(136, 128, 202, 118, 'Siti 的食堂', 'b'), ...each('k', seq(3), i => tile(146 + i * 63, 172, 57, 50, ['系统', '平板', '打印机'][i], i ? 'b' : '', { ...W, wait: i * 200 })) }) },
    { say: '[l:维护]：预测以后要花多少钱、多少力气。', en: '[l:Maintenance plan] **predicts** costs and effort', draw: supp(2, 'l', { t: label(237, 56, '先估一估', 'l', BIG), ...each('b', seq(3), i => tile(142 + i * 68, 216 - [80, 104, 132][i], 60, [80, 104, 132][i], ['RM 800\n5 天', 'RM 1000\n6 天', 'RM 1300\n8 天'][i], 'l', { ...DASH, wait: i * 200 })), ...each('y', seq(3), i => label(172 + i * 68, 240, `第 ${i + 1} 年`, '')) }) },
    { say: '[ok:质量]：质量上的步骤和标准。', en: '[ok:Quality plan]: **procedures** and **standards**', draw: supp(3, 'ok', { h0: text(138, 60, '步骤', 'ok', BIG), a0: tile(136, 72, 202, 36, '写完，先请别人看一遍', '', W), a1: tile(136, 114, 202, 36, '再测一遍，才能交', '', W), h1: text(138, 184, '标准', 'ok', BIG), b0: tile(136, 196, 202, 36, '点一次，2 秒内要有反应', '', W) }) },
    { say: '[a:确认]：怎么确认系统做对了。方法、资源、时间都写上。', en: '[a:Validation plan]: approach, resources, schedule', draw: supp(4, 'a', { ...each('k', seq(3), i => tile(136, 58 + i * 64, 62, 46, ['方法', '资源', '时间'][i], 'a', W)), ...each('v', seq(3), i => tile(206, 58 + i * 64, 132, 46, ['请 Siti 试用', '2 台平板', '第 9 周'][i], '', { ...W, wait: i * 200 })) }) },
    { say: '[b:部署]是“装过去”。[l:维护]是“装好以后一直照顾”。', en: '[b:deployment], then [l:maintenance]', draw: { l: line(20, 172, 346, 172, 'dim'), a: tile(20, 100, 96, 56, '装过去', 'b', BIG), b: tile(128, 100, 218, 56, '装好以后，一直照顾', 'l', { ...BIG, wait: 300 }), at: label(68, 200, 'deployment', 'b'), bt: label(237, 200, 'maintenance', 'l'), t0: label(68, 226, '那几天', 'dim', BIG), t1: label(237, 226, '后面好几年', 'dim', BIG) } },
    { say: '看词认是哪一份。', en: 'match the **words** to the plan', draw: cue([['versions,\nchanges', '配置管理', 'configuration management', 'a'], ['customer site,\nhardware', '部署', 'deployment', 'b'], ['predict costs,\neffort', '维护', 'maintenance', 'l'], ['procedures,\nstandards', '质量', 'quality', 'ok'], ['system validation', '确认', 'validation', 'a']], { w: 128 }) },
  ],
  after: 6, at: { 'q11.0': 2, 'q11.1': 1 },
};

// ---- 计划一定会变 ----
export const n12 = {
  cover: [1, '10 30 340 206'],
  frames: [
    { say: '启动时，写[a:第一份]计划。从这里开始。', en: 'an [a:initial project plan]', draw: { l: arrow(20, 190, 346, 190, 'dim'), d: disc(70, 190, 9, '', 'a'), t: label(70, 226, '启动', 'a', BIG), p: tile(16, 78, 108, 76, '第一份计划', 'a', BIG), ga: line(70, 156, 70, 180, 'a'), ...each('k', seq(2), i => tile(146 + i * 104, 78, 92, 76, '以后还要改', 'dim', DASH)) } },
    { say: '然后[b:反复]：做一段，看做到哪，再改计划。', en: 'planning is [b:iterative]', draw: { a: tile(118, 38, 124, 48, '改计划', 'b', BIG), b: tile(222, 172, 122, 48, '做一段', '', BIG), c: tile(16, 172, 122, 48, '看做到哪', '', BIG), ga: arrow(236, 92, 284, 164, 'b'), gb: arrow(214, 196, 146, 196, 'b', { wait: 250 }), gc: arrow(76, 164, 124, 92, 'b', { wait: 500 }) } },
    { say: '知道得越多，越要[b:回头改]：需求、进度、风险。', en: '[b:revise] the requirements, the schedule and the risks', draw: was([['需求', '排队取餐', '要能预约', 'a'], ['进度', '付款 2 周', '付款 3 周', 'b'], ['风险', '打印机晚到', 'Wei 要请假', 'bad']]) },
    { say: '公司的[l:业务目标]变了，可能[l:所有项目]都要重新计划。', en: '[l:business goals] change → [l:re-planned]', draw: { a: tile(20, 44, 140, 52, '目标：多开店', 'dim', W), ga: arrow(166, 70, 192, 70, 'l'), b: tile(200, 44, 140, 52, '目标：先省钱', 'l', { ...W, wait: 200 }), ...each('g', seq(3), i => arrow([240, 262, 284][i], 100, [72, 180, 296][i], 150, 'l', { wait: 400 })), ...each('k', seq(3), i => tile(16 + i * 114, 158, 100, 62, `${['点餐', '进货', '排班'][i]}项目\n重新计划`, 'l', { ...W, wait: 400 })) } },
    { say: '[b:inevitable] 是“避免不了的”。计划做得好，也会变。', en: 'changes are [b:inevitable]', draw: vote([['计划一定会变\nchanges are inevitable', true], ['做得好，就不会变\na good plan never changes', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4,
};

// ---- 立项：4 件事 ----
const ID4 = [['看清问题', 'problem', 'a'], ['算一算', 'quantify', 'b'], ['看风险', 'risk', 'bad'], ['客户点头', 'approval', 'ok']];
const id4 = (on, more) => ({ ...each('s', seq(4), i => tile(10 + i * 89, 28, 72, 44, `${ID4[i][0]}\n${ID4[i][1]}`, i === on ? ID4[i][2] : 'dim', W)), ...each('a', seq(3), i => arrow(84 + i * 89, 50, 97 + i * 89, 50, 'dim')), ...more });
export const n13 = {
  cover: [0, '4 22 352 232'],
  frames: [
    { say: '第 1 件：[a:看清问题]，定好系统管[a:多大范围]。', en: 'define the **problem** and the [a:scope]', draw: id4(0, { q: tile(12, 134, 138, 66, '问题：\n中午排队太长', 'a', W), g: arrow(156, 167, 180, 167, 'a'), b: box(188, 98, 160, 150, '系统管什么', 'a'), ...each('k', seq(3), i => tile(202, 130 + i * 37, 132, 30, ['点餐 ✓', '付款 ✓', '进货：不管'][i], i === 2 ? 'dim' : 'a', { cls: i === 2 ? 'word dash' : 'word', wait: i * 200 })) }) },
    { say: '第 2 件：[b:算一算]要多久、花多少、有什么好处。', en: '[b:quantify]: time, cost, benefits', draw: id4(1, { ...each('k', seq(3), i => tile(12 + i * 116, 122, 104, 76, ['时间\n3 个月', '花费\nRM 9000', '好处\n每月省 RM 500'][i], 'b', { ...W, wait: i * 200 })), ...each('t', seq(3), i => label(64 + i * 116, 226, ['time', 'cost', 'benefits'][i], 'b')) }) },
    { say: '第 3 件：有什么[bad:风险]？[ok:做不做得成]？', en: '[bad:risk] and [ok:feasibility]', draw: id4(2, { a: tile(14, 126, 146, 72, '风险：\nWei 可能会走', 'bad', W), g: arrow(166, 162, 194, 162, 'dim'), b: tile(202, 126, 144, 72, '钱够，人也够\n做得成 ✓', 'ok', { ...W, wait: 300 }) }) },
    { say: '第 4 件：和客户一起看，[ok:拿到批准]。', en: 'review with the client, [ok:obtain approval]', draw: id4(3, { a: disc(52, 166, 34, 'Raj', ''), p: tile(120, 128, 120, 76, '问题、花费\n风险', '', W), b: disc(308, 166, 34, 'Siti', 'ok'), ga: arrow(90, 166, 114, 166, 'dim'), gb: arrow(268, 166, 246, 166, 'ok'), t: label(308, 226, '“好，做吧”', 'ok', { ...BIG, wait: 300 }) }) },
    { say: '立项是 6 个核心过程里的[a:第 1 个]，力气主要花在[a:第一轮]。', en: 'mostly in the [a:first iteration]', draw: { ...each('c', seq(6), i => tile(10 + i * 58, 32, 50, 36, i ? `${i + 1}` : '立项', i ? 'dim' : 'a', W)), ...each('b', seq(5), i => tile(24 + i * 66, 222 - [120, 30, 14, 8, 8][i], 48, [120, 30, 14, 8, 8][i], '', i ? 'dim' : 'a', { wait: i * 150 })), ax: line(14, 223, 346, 223, 'dim'), ...each('t', seq(5), i => label(48 + i * 66, 246, `第 ${i + 1} 轮`, i ? 'dim' : 'a')), h: text(92, 116, '立项花的力气', 'a', BIG) } },
    { say: '[a:范围]在第 1 步就定，[bad:不是]排进度的时候才定。', en: 'when is the [a:scope] defined?', draw: vote([['看清问题的时候\nidentify the problem', true], ['排进度的时候\nscheduling', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 3, at: { 'q13.0': 0, 'q13.1': 4 },
};

// ---- 项目为什么会开始 ----
const WHY = [['抓住机会', 'opportunity', 'a'], ['解决问题', 'problem', 'b'], ['外面的要求', 'external directive', 'l']];
export const n14 = {
  cover: [0, '6 44 348 206'],
  frames: [
    { say: '一个项目会开始，原因有 [l:3 种]。', en: '**three** reasons', draw: { ...each('w', seq(3), i => tile(12, 50 + i * 68, 152, 54, `${WHY[i][0]}\n${WHY[i][1]}`, WHY[i][2], { ...W, wait: i * 200 })), ...each('g', seq(3), i => arrow(170, 77 + i * 68, 226, [120, 145, 170][i], WHY[i][2])), s: tile(234, 108, 112, 74, '开始做\n新系统', '', BIG) } },
    { say: '[a:抓住机会]：公司[a:主动]的，想比对手强。', en: '[a:opportunity]: **strategic initiative**, **competitive advantage**', draw: { a: box(12, 56, 160, 150, 'Siti 的食堂', 'a'), a0: tile(28, 92, 128, 44, '能提前预约', 'a', W), a1: tile(28, 146, 128, 44, '不用排队', 'a', { ...W, wait: 250 }), b: box(188, 56, 160, 150, '对面的食堂', 'dim'), b0: tile(204, 92, 128, 44, '只能排队', 'dim', W), t: label(92, 236, '“我要比它强”', 'a', BIG) } },
    { say: '[b:解决问题]：老是出毛病，或者用户的需要没满足。', en: '[b:problem]: **operational issues**, **user needs** not met', draw: { ...each('d', seq(3), i => text(12, 87 + i * 60, ['周一', '周二', '周三'][i], '', BIG)), ...each('k', seq(3), i => tile(60, 60 + i * 60, 160, 44, '小票打不出来', 'b', { ...W, wait: i * 250 })), u: disc(296, 130, 36, 'Aina', ''), t: label(296, 194, '“又坏了！”', 'b', { ...BIG, wait: 700 }) } },
    { say: '[l:外面的要求]：法律、税务规定变了，不做不行。', en: '[l:external directive]: **legislation**, **tax laws**', draw: { a: tile(50, 40, 260, 46, '新法律：菜单要写会过敏的东西', 'l', W), g: arrow(180, 90, 180, 114, 'l'), m0: tile(20, 124, 130, 76, '旧菜单\n炒面', 'dim', W), ga: arrow(156, 162, 200, 162, 'l'), m1: tile(208, 124, 132, 76, '新菜单\n炒面（有花生）', 'l', { ...W, wait: 300 }), t: label(180, 234, '不改不行', 'l', BIG) } },
    { say: '分不清时，看是[l:谁在推动]。', en: '**who** pushes it?', draw: { ...each('q', seq(3), i => tile(12, 50 + i * 68, 144, 54, ['公司自己：\n“我想赢”', '用户：\n“又坏了”', '政府：\n“一定要改”'][i], WHY[i][2], W)), ...each('g', seq(3), i => arrow(162, 77 + i * 68, 190, 77 + i * 68, WHY[i][2])), ...each('w', seq(3), i => tile(198, 50 + i * 68, 150, 54, `${WHY[i][0]}\n${WHY[i][1]}`, WHY[i][2], { ...W, wait: i * 200 })) } },
    { say: '看词认是哪一种。', en: 'match the **words** to the reason', draw: cue([['competitive\nadvantage', '抓住机会', 'opportunity', 'a'], ['operational issues,\nuser needs', '解决问题', 'problem', 'b'], ['legislation,\ntax laws', '外面的要求', 'external directive', 'l']], { w: 146 }) },
  ],
  after: 5, at: { 'q14.0': 3, 'q14.1': 2 },
};

// ---- 系统愿景文档 ----
const SVD = [['问题', 'problem', 'a'], ['能力', 'capabilities', 'b'], ['好处', 'benefits', 'ok']];
const vision = (on, more) => ({ ...each('s', seq(3), i => tile(8, 44 + i * 70, 100, 58, `${SVD[i][0]}\n${SVD[i][1]}`, i === on ? SVD[i][2] : 'dim', W)), pg: box(126, 44, 226, 198, '', SVD[on][2]), ...more });
export const n15 = {
  cover: [0, '80 26 200 232'],
  frames: [
    { say: '开工前，写一份[l:短]文档，说清 3 样。', en: '[l:System Vision Document]', draw: { p: box(84, 30, 192, 224, '系统愿景文档', 'l'), ...each('s', seq(3), i => tile(100, 64 + i * 61, 160, 50, `${SVD[i][0]}\n${SVD[i][1]}`, SVD[i][2], { ...W, wait: i * 200 })) } },
    { say: '第 1 样，[a:问题]：遇到什么，打算怎么解决。', en: '[a:Problem description]', draw: vision(0, { q: tile(142, 70, 194, 52, '问题：中午排队太长', 'a', W), g: arrow(239, 126, 239, 152, 'a'), v: tile(142, 160, 194, 52, '想法：用手机先点好', 'a', { ...W, wait: 300 }) }) },
    { say: '第 2 样，[b:能力]：新系统能做什么。帮忙定[b:范围]。', en: '[b:System capabilities] help define the [b:scope]', draw: vision(1, { r: box(140, 60, 198, 118, '范围', 'b'), ...each('k', seq(2), i => tile(154 + i * 88, 98, 82, 58, ['手机点餐', '手机付款'][i], 'b', { ...W, wait: i * 200 })), o: tile(180, 192, 118, 38, '管进货：不做', 'dim', DASH) }) },
    { say: '第 3 样，[ok:好处]：公司能得到什么。', en: '[ok:Business benefits]', draw: vision(2, { ...each('k', seq(3), i => tile(142, 62 + i * 57, 194, 46, ['中午能多卖 50 份', '每月省 RM 500', '名声更好'][i], 'ok', { ...W, wait: i * 200 })) }) },
    { say: '好处分两种：[ok:tangible] 能算成钱，[l:intangible] 算不出来。', en: '[ok:tangible] and [l:intangible] benefits', draw: { a: box(12, 56, 160, 170, 'tangible', 'ok'), a0: tile(26, 96, 132, 56, '每月省\nRM 500', 'ok', W), at: label(92, 196, '算得出多少钱', 'ok', BIG), b: box(188, 56, 160, 170, 'intangible', 'l'), b0: tile(202, 96, 132, 56, '名声更好', 'l', BIG), bt: label(268, 196, '值多少钱？', 'l', BIG) } },
    { say: '第 10 章的 [l:intangible] 说软件“看不见摸不着”，是同一个词。', en: 'the same word: [l:intangible]', draw: { w: tile(100, 44, 160, 44, 'intangible', 'l', W), ga: arrow(146, 92, 104, 130, 'l'), gb: arrow(214, 92, 256, 130, 'l'), a: tile(16, 138, 156, 76, '说软件：\n看不见，摸不着', '', W), b: tile(188, 138, 156, 76, '说好处：\n算不成钱', 'l', W), at: label(94, 240, '第 10 章', 'dim', BIG), bt: label(266, 240, '这里', 'l', BIG) } },
    { say: '看词认是哪一部分。', en: 'match the **words** to the part', draw: cue([['problem,\nidea', '问题描述', 'problem description', 'a'], ['what it can do,\nscope', '系统能力', 'system capabilities', 'b'], ['tangible,\nintangible', '业务好处', 'business benefits', 'ok']], { w: 132 }) },
  ],
  after: 6, at: { 'q15.0': 2, 'q15.1': 4 },
};

// ---- 估时间，估花费 ----
const YEAR = [['托管', 'hosting'], ['改程序', 'programming'], ['帮助台', 'help desk']];
export const n16 = {
  cover: [3, '6 38 348 212'],
  frames: [
    { say: '估[a:时间]：每个子系统要几轮、几周，再加[a:最后的测试]。', en: '[a:time]: subsystems, iterations, final testing', draw: { ...each('n', seq(3), i => text(10, 85 + i * 58, ['订单', '付款', '最后测试'][i], '', BIG)), k0: tile(80, 58, 58, 44, '第 1 轮\n2 周', 'a', W), k1: tile(140, 58, 58, 44, '第 2 轮\n2 周', 'a', W), k2: tile(200, 116, 88, 44, '第 1 轮\n3 周', 'a', { ...W, wait: 200 }), k3: tile(290, 174, 58, 44, '2 周', 'ok', { ...W, wait: 400 }), l: line(80, 230, 348, 230, 'dim'), t: label(214, 254, '一共 9 周', 'a', BIG) } },
    { say: '[b:开发的钱]：做的时候，一次花掉。', en: '[b:development cost]: salaries, equipment, training, licenses', draw: { b: box(24, 44, 312, 196, '做系统的时候', 'b'), ...each('k', seq(4), i => tile(42 + (i % 2) * 142, 80 + Math.floor(i / 2) * 76, 134, 62, ['工资\nsalaries', '设备\nequipment', '培训\ntraining', '许可证\nlicenses'][i], 'b', { ...W, wait: i * 150 })) } },
    { say: '[l:以后每年]都要花的：托管、改程序、帮助台。', en: '[l:support cost]: hosting, programming, help desk', draw: { ...each('y', seq(3), i => label(164 + i * 78, 60, `第 ${i + 1} 年`, 'l', BIG)), ...each('n', seq(3), r => tile(10, 74 + r * 58, 104, 46, `${YEAR[r][0]}\n${YEAR[r][1]}`, '', W)), ...each('k', seq(9), n => tile(130 + (n % 3) * 78, 74 + Math.floor(n / 3) * 58, 68, 46, '付钱', 'l', { ...W, wait: (n % 3) * 300 })) } },
    { say: '[b:开发]花一次。[l:以后]一年又一年，叫 recurring。', en: '[b:once], or [l:recurring] every year', draw: { ...each('b', seq(4), i => tile(28 + i * 80, 214 - [140, 52, 52, 52][i], 62, [140, 52, 52, 52][i], i ? '再付' : '一次\n付完', i ? 'l' : 'b', { ...W, wait: i * 250 })), l: line(16, 215, 344, 215, 'dim'), ...each('t', seq(4), i => label(59 + i * 80, 240, i ? `第 ${i} 年` : '开发', i ? 'l' : 'b', BIG)), h: label(219, 140, '年年都有', 'l', BIG) } },
    { say: '最容易选错：[l:帮助台]、[l:托管]年年付；[b:培训]算开发的钱。', en: '[l:help desk], [l:hosting]: recurring; [b:training]: development', draw: { ...each('k', seq(3), i => tile(14, 54 + i * 66, 144, 52, ['帮助台\nhelp desk', '托管\nhosting', '培训\ntraining'][i], i === 2 ? 'b' : 'l', W)), ...each('g', seq(3), i => arrow(164, 80 + i * 66, 192, 80 + i * 66, i === 2 ? 'b' : 'l')), ...each('v', seq(3), i => tile(200, 54 + i * 66, 146, 52, ['以后每年的钱', '以后每年的钱', '开发的钱'][i], i === 2 ? 'b' : 'l', { ...W, wait: i * 200 })) } },
    { say: '看词认是哪一样。', en: 'match the **words**', draw: cue([['subsystems,\niterations', '估时间', 'time', 'a'], ['salaries, training,\nlicenses', '开发的钱', 'development cost', 'b'], ['hosting,\nhelp desk', '以后每年的钱', 'support cost', 'l']], { w: 144 }) },
  ],
  after: 5, at: { q16: 4 },
};
