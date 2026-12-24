// 第 3 章 ②：Scrum、放大敏捷
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, versus, item, vote } from './parts.js';
const DASH = { cls: 'word dash' };
const list = (rows, h = 42, top = 28, gap = 50) => each('k', seq(rows.length), i => tile(30, top + i * gap, 300, h, rows[i][0], rows[i][1], { ...W, wait: i * 150 }));

// ---- Scrum 的 3 个阶段 ----
export const n02 = {
  cover: [3, '6 40 348 214'],
  frames: [
    { say: '第 1 阶段，[a:大概计划]：定大目标，设计架构。', en: '[a:outline planning]: objectives and **architecture**', draw: { p: box(14, 44, 332, 206, '大概计划', 'a'), a: tile(34, 84, 292, 60, '大目标：全校都能用手机点餐', '', W), b: tile(34, 164, 292, 60, '架构：手机、服务器、厨房屏幕', '', { ...W, wait: 300 }) } },
    { say: '第 2 阶段，[b:一轮轮冲刺]，每轮做出一个增量。', en: 'a series of [b:sprint cycles]', draw: { ...each('d', seq(4), i => disc(50 + i * 86, 110, 34, `第 ${i + 1} 轮`, 'b', { wait: i * 250 })), ...each('g', seq(3), i => arrow(87 + i * 86, 110, 99 + i * 86, 110, 'dim')), ...each('k', seq(4), i => tile(16 + i * 86, 176, 68, 46, ['点餐', '付款', '退款', '报表'][i], 'ok', { ...BIG, wait: 200 + i * 250 })) } },
    { say: '第 3 阶段，[ok:收尾]：补文档，说说学到什么。', en: '[ok:project closure]: documentation, **lessons learned**', draw: { a: tile(20, 100, 150, 84, '写完\n使用手册', 'ok', W), b: tile(190, 100, 150, 84, '下次要早一点\n问厨房', 'ok', { ...W, wait: 300 }), t: label(265, 220, 'lessons learned', 'ok') } },
    { say: '三个阶段连起来。', en: '**planning → sprints → closure**', draw: { a: tile(8, 108, 96, 80, '大概计划\noutline\nplanning', 'a', W), g: arrow(108, 148, 126, 148, 'dim'), p: box(130, 90, 110, 116, '冲刺', 'b'), ...each('d', seq(3), i => disc(152 + i * 33, 156, 14, `${i + 1}`, 'b')), ga: arrow(244, 148, 260, 148, 'dim'), c: tile(264, 108, 90, 80, '收尾\nproject\nclosure', 'ok', W) } },
    { say: 'Scrum [l:管项目]，XP 讲[a:怎么写代码]。', en: 'Scrum [l:manages]; XP has the [a:practices]', draw: { ...pair('Scrum', 'XP', 'l', 'a', { y: 40, h: 212 }), ...each('a', seq(3), i => tile(24, 76 + i * 54, 134, 44, ['冲刺', '待办清单', '每日例会'][i], 'l', BIG)), ...each('b', seq(3), i => tile(202, 76 + i * 54, 134, 44, ['重构', '结对编程', '测试优先'][i], 'a', BIG)) } },
  ],
  after: 3, at: { 'q02.0': 4, 'q02.1': 0, 'q02.2': 2, q03: 1 },
};

// ---- Scrum 的词 ----
export const n03 = {
  cover: [0, '6 28 348 236'],
  frames: [
    { say: '[a:产品待办清单]：整个项目[a:要做的事]。', en: '[a:product backlog]: the **to-do list** of the project', draw: { p: box(50, 36, 260, 220, 'Product backlog', 'a'), ...each('k', seq(4), i => tile(68, 68 + i * 45, 224, 38, ['点餐', '付款', '写使用手册', '定架构'][i], 'a', { ...BIG, wait: i * 150 })) } },
    { say: '[b:冲刺]：一轮开发，固定 [b:2 到 4 周]。', en: '[b:sprint]: **fixed length**, 2–4 weeks', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 100, 100, 70, `冲刺 ${i + 1}\n2 周`, 'b', { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(116 + i * 116, 135, 128 + i * 116, 135, 'dim')), t: label(180, 214, '每一轮一样长', 'b', BIG) } },
    { say: '[ok:可以交付的增量]：[ok:已经做完]，不用再测。', en: '[ok:potentially shippable]: a **finished state**', draw: vote([['写好了，测过了', true], ['写好了，下一轮再测', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '[l:Scrum]：每天开的[l:短会]。', en: '[l:Scrum]: a short **daily meeting**', draw: { ...each('u', seq(4), i => disc(66 + i * 76, 110, 30, ['Raj', 'Wei', 'Aina', '甲'][i], 'l')), t: label(180, 186, '站着开，15 分钟', 'l', BIG), t2: label(180, 220, '说进度，排今天的事', '', BIG) } },
    { say: '[a:速度]：一个冲刺能做完[a:多少]待办的量。', en: '[a:velocity]: how much backlog in **one sprint**', draw: { ...each('t', seq(3), i => text(14, 82 + i * 62, `冲刺 ${i + 1}`, '', BIG)), ...each('k', seq(3), i => tile(86, 58 + i * 62, [200, 230, 215][i], 42, ['28 点', '32 点', '30 点'][i], 'a', { ...W, wait: i * 200 })), t: label(180, 256, '所以下一轮，大约排 30 点', 'a', BIG) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['to-do list', '产品待办清单', 'product backlog', 'a'], ['2–4 weeks', '冲刺', 'sprint', 'b'], ['finished state', '可以交付的', 'shippable', 'ok'], ['daily meeting', '每日例会', 'Scrum', 'l'], ['how much in one', '速度', 'velocity', 'a']]) },
  ],
  after: 5, at: { 'q04.0': 4, 'q04.1': 2, 'q04.2': 0, q05: 0 },
};

// ---- Scrum 的 3 种人 ----
export const n04 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '[a:开发团队]：自己组织自己，[a:最多 7 个人]。', en: '[a:development team]: self-organizing, **no more than 7**', draw: { ...each('u', seq(8), i => disc(58 + (i % 4) * 82, 90 + Math.floor(i / 4) * 86, 30, i < 7 ? `${i + 1}` : '✕', i < 7 ? 'a' : 'bad', { wait: i * 80 })), t: label(180, 250, '第 8 个：要分成两队', 'bad', BIG) } },
    { say: '[b:产品负责人]：定要什么功能，[b:排先后]。', en: '[b:product owner]: **prioritizes** the backlog', draw: { u: disc(54, 148, 40, 'Siti', 'b'), g: arrow(98, 148, 140, 148, 'b'), ...each('k', seq(4), i => tile(148, 40 + i * 56, 198, 46, ['1  点餐', '2  付款', '3  退款', '4  换背景颜色'][i], i ? '' : 'b', { ...W, wait: i * 150 })) } },
    { say: '[ok:Scrum Master]：[ok:挡住外面的干扰]，护着团队。', en: '[ok:ScrumMaster]: protects from **outside interference**', draw: { ...each('q', seq(3), i => tile(8, 56 + i * 66, 112, 48, ['“帮个小忙”', '“来开个会”', '“改个颜色”'][i], 'bad', W)), ...each('g', seq(3), i => arrow(124, 80 + i * 66, 152, 80 + i * 66, 'bad')), m: tile(158, 50, 64, 196, 'Scrum\nMaster', 'ok', W), p: box(236, 50, 116, 196, '团队', 'a'), ...each('u', seq(3), i => disc(294, 106 + i * 50, 22, ['Raj', 'Wei', 'Aina'][i], 'a')) } },
    { say: 'Scrum Master 是[ok:引导人]，不该当成[bad:项目经理]。', en: 'a [ok:facilitator], not a [bad:project manager]', draw: vote([['引导大家照 Scrum 做', true], ['给每个人派活的老板', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '三种人放一起。', en: 'three **roles**', draw: cue([['develop', '开发团队', 'development team', 'a'], ['prioritize', '产品负责人', 'product owner', 'b'], ['protect', '引导人', 'ScrumMaster', 'ok']]) },
  ],
  after: 4, at: { 'q06.0': 1, 'q06.1': 2, 'q06.2': 0 },
};

// ---- Scrum 冲刺循环的图 ----
const TOP = [['Review work\nto be done', 4, 84], ['Select\nitems', 104, 54], ['Plan\nsprint', 158, 54], ['Sprint', 228, 52], ['Review\nsprint', 296, 58]], BOT = [['Product\nbacklog', 62, 70], ['Sprint\nbacklog', 174, 70], ['Potentially\nshippable\nsoftware', 268, 86]];
const cyc = (t, b, on = [], bon = [], back = false) => ({ ...each('k', seq(t), i => tile(TOP[i][1], 92, TOP[i][2], 54, TOP[i][0], on.includes(i) ? 'a' : '', W)), ...each('v', seq(b), i => tile(BOT[i][1], 214, BOT[i][2], 56, BOT[i][0], bon.includes(i) ? 'b' : '', W)), ...(t > 2 ? { g0: arrow(89, 119, 102, 119, 'dim') } : {}), ...(b > 0 ? { h0: arrow(54, 148, 78, 211, 'dim') } : {}), ...(b > 0 && t > 2 ? { h1: arrow(108, 211, 126, 149, 'dim') } : {}), ...(b > 1 ? { h2: arrow(186, 148, 198, 211, 'dim') } : {}), ...(t > 3 ? { g1: arrow(213, 119, 226, 119, 'dim'), h3: arrow(246, 148, 228, 211, 'dim'), h3b: arrow(228, 211, 246, 148, 'dim'), s: tile(230, 58, 48, 24, 'Scrum', on.includes(3) ? 'a' : 'dim', W) } : {}), ...(b > 2 ? { h4: arrow(264, 148, 298, 211, 'dim') } : {}), ...(t > 4 ? { g2: arrow(282, 119, 294, 119, 'dim') } : {}), ...(back ? { r0: line(325, 90, 325, 36, 'l'), r1: line(325, 36, 46, 36, 'l'), r2: arrow(46, 36, 46, 88, 'l') } : {}) });
export const n05 = {
  cover: [4, '0 26 360 252'],
  frames: [
    { say: '先[a:检查要做的事]，写进[b:产品待办清单]。', en: '[a:Review work to be done] → [b:Product backlog]', draw: cyc(1, 1, [0], [0]) },
    { say: '全队和客户，从清单里[a:挑条目]，再[a:计划冲刺]。', en: '[a:Select items], [a:Plan sprint]', draw: cyc(3, 1, [1, 2], [0]) },
    { say: '挑好的，写进[b:冲刺待办清单]：只有这一轮的。', en: '[b:Sprint backlog]', draw: cyc(3, 2, [2], [1]) },
    { say: '[a:冲刺]：照着清单做，每天开 Scrum。做出[b:能交付的软件]。', en: '[a:Sprint] → [b:Potentially shippable software]', draw: cyc(4, 3, [3], [2]) },
    { say: '最后[a:评审冲刺]，给大家看，[l:再回到开头]。图齐了。', en: '[a:Review sprint] → back to the start', draw: cyc(5, 3, [4], [], true) },
    { say: '合上想：上面 4 步，下面 3 个框。', en: '**review → select, plan → sprint → review sprint**', draw: cyc(5, 3, [0, 1, 2, 3, 4], [0, 1, 2], true) },
    { say: '两张清单：[a:product] 是整个项目，[b:sprint] 是这一轮。', en: '[a:product backlog] vs [b:sprint backlog]', draw: { ...pair('Product backlog', 'Sprint backlog', 'a', 'b', { y: 36, h: 222 }), ...each('a', seq(4), i => tile(24, 70 + i * 45, 134, 38, ['点餐', '付款', '退款', '报表'][i], i < 2 ? 'b' : 'a', BIG)), ...each('b', seq(2), i => tile(202, 70 + i * 45, 134, 38, ['点餐', '付款'][i], 'b', { ...BIG, wait: 200 + i * 200 })), t: label(269, 206, '只有这一轮的', 'b', BIG) } },
  ],
  after: 5, at: { 'q07.0': 1, 'q07.1': 4, 'q07.2': 1, q08: 2 },
};

// ---- Scrum 的 5 个好处 ----
export const n07 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '好处一：大东西拆成[a:小块]，好管、好懂。', en: '[a:manageable and understandable chunks]', draw: { a: tile(14, 88, 120, 120, '点餐系统', 'dim', BIG), g: arrow(140, 148, 176, 148, 'a'), ...each('k', seq(6), i => tile(184 + (i % 2) * 84, 58 + Math.floor(i / 2) * 64, 76, 54, ['菜单', '点餐', '付款', '退款', '通知', '报表'][i], 'a', { ...BIG, wait: i * 120 })) } },
    { say: '好处二：需求[b:没定好]，进度也[ok:不会卡住]。', en: '[b:unstable requirements] do not **hold up** progress', draw: { ...each('k', seq(4), i => tile(12 + i * 86, 110, 78, 60, ['点餐 ✓', '付款 ✓', '退款…', '送餐？'][i], ['ok', 'ok', 'a', 'dim'][i], i === 3 ? DASH : W)), t: label(309, 204, '还没定', 'b', BIG), t2: label(137, 204, '先做定好的', 'ok', BIG) } },
    { say: '好处三：全队[l:什么都看得到]，沟通更好。', en: 'the team has [l:visibility] of everything', draw: { p: box(80, 40, 200, 110, '墙上的板子', 'l'), ...each('k', seq(3), i => tile(92 + i * 62, 76, 54, 54, ['要做', '在做', '做完'][i], 'l', W)), ...each('u', seq(3), i => disc(80 + i * 100, 220, 30, ['Raj', 'Wei', 'Aina'][i], '')), ...each('g', seq(3), i => arrow(80 + i * 100, 188, 118 + i * 62, 154, 'dim')) } },
    { say: '好处四：客户[ok:准时]拿到，还能给反馈。', en: '[ok:on-time delivery] and **feedback**', draw: { ...each('k', seq(3), i => tile(14, 58 + i * 64, 130, 48, `第 ${(i + 1) * 2} 周 ✓`, 'ok', { ...W, wait: i * 250 })), g: arrow(152, 148, 206, 148, 'ok'), u: disc(256, 148, 44, 'Siti', ''), t: label(256, 224, '“这里想大一点”', 'b', BIG) } },
    { say: '好处五：客户和开发者之间有[b:信任]。', en: '[b:trust] and a **positive culture**', draw: { a: disc(80, 140, 44, 'Siti', 'b'), b: disc(280, 140, 44, 'Raj', 'b'), g: arrow(130, 128, 230, 128, 'b'), ga: arrow(230, 154, 130, 154, 'b'), t: label(180, 224, '大家都觉得会成功', 'b', BIG) } },
    { say: '5 个放一起。', en: 'five **benefits**', draw: list([['拆成小块  manageable chunks', 'a'], ['不会卡住  unstable requirements', 'b'], ['看得见  visibility, communication', 'l'], ['准时、有反馈  on time, feedback', 'ok'], ['有信任  trust', 'b']]) },
  ],
  after: 5, at: { 'q10.0': 1, 'q10.1': 2, 'q10.2': 5 },
};

// ---- 敏捷和维护 ----
export const n12 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '难处一：[a:文档少]，后来的人看不懂。', en: '[a:lack of product documentation]', draw: { a: tile(14, 100, 120, 96, '五年前的代码', '', W), b: tile(154, 100, 80, 96, '文档？', 'a', DASH), u: disc(298, 148, 40, '新人', ''), t: label(298, 222, '“这是什么？”', 'a', BIG) } },
    { say: '难处二：系统能用了，[b:客户就不来了]。', en: 'keeping [b:customers involved]', draw: { l: arrow(20, 190, 344, 190, 'dim'), ...each('u', seq(4), i => disc(50 + i * 86, 120, 30, i < 2 ? 'Siti' : '', i < 2 ? 'b' : 'dim')), ...each('t', seq(4), i => label(50 + i * 86, 220, ['开发', '开发', '用了一年', '用了三年'][i], i < 2 ? 'b' : 'dim', BIG)) } },
    { say: '难处三：原来的人走了，[bad:连不下去]。', en: '[bad:continuity] of the development team', draw: { ...each('u', seq(3), i => disc(66 + i * 114, 100, 36, ['Raj', 'Wei', 'Aina'][i], 'dim')), ...each('t', seq(3), i => label(66 + i * 114, 162, '走了', 'bad', { ...BIG, wait: i * 250 })), q: tile(60, 196, 240, 48, '当时为什么这样写？没人记得', 'bad', W) } },
    { say: '敏捷靠[l:人记得]。用得越久，问题越大。', en: 'agile relies on the team **knowing**', draw: { x: line(40, 240, 340, 240, 'dim'), y: line(40, 240, 40, 50, 'dim'), l: line(44, 230, 330, 70, 'bad'), t: label(250, 74, '看不懂的地方', 'bad', BIG), xt: label(300, 262, '用了几年', 'dim') } },
    { say: '3 个难处放一起。', en: 'three **challenges**', draw: { ...item(0, '缺少文档', 'lack of documentation', 'a', { y: 70 }), ...item(1, '客户难继续参与', 'keeping customers involved', 'b', { y: 146 }), ...item(2, '团队连不下去', 'team continuity', 'bad', { y: 222 }) } },
  ],
  after: 4, at: { 'q15.0': 2, 'q15.1': 1, q16: 2 },
};

// ---- 大型系统的 6 个因素 ----
export const n17 = {
  cover: [6, '2 20 356 256'],
  frames: [
    { say: '一，[a:系统的系统]：几个系统，几个团队，几个地方。', en: '[a:system of systems]: **separate** teams', draw: { p: box(14, 44, 332, 206, '全校的大系统', 'a'), ...each('k', seq(3), i => tile(30 + i * 104, 90, 92, 60, ['选课', '点餐', '宿舍'][i], '', BIG)), ...each('t', seq(3), i => tile(30 + i * 104, 170, 92, 56, ['槟城队', '新加坡队', '吉隆坡队'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '二，[b:棕地开发]：要和一堆[b:旧系统]打交道。', en: '[b:brownfield]: interact with **existing systems**', draw: { n: tile(120, 110, 120, 76, '新系统', 'a', BIG), ...each('k', seq(4), i => tile([10, 256, 10, 256][i], [44, 44, 204, 204][i], 94, 48, ['旧的付款', '旧的名单', '旧的门禁', '旧的报表'][i], 'b', W)), ...each('g', seq(4), i => line([106, 254, 106, 254][i], [92, 92, 204, 204][i], [130, 230, 130, 230][i], [108, 108, 188, 188][i], 'b')) } },
    { say: '三，[l:系统配置]：花力气[l:设置、拼接]，不是写新代码。', en: '[l:system configuration], not original code', draw: { t0: text(14, 82, '写新代码', '', BIG), a: tile(100, 58, 70, 44, '', ''), t1: text(14, 172, '设置、拼接', 'l', BIG), b: tile(100, 148, 240, 44, '大部分的时间', 'l', { ...W, from: { w: 70 } }) } },
    { say: '四，[bad:法规限制]：外面的规定，管着怎么做。', en: '[bad:regulatory constraints]: **external rules**', draw: { a: tile(100, 40, 160, 50, '外面的规定', 'bad', BIG), ...each('g', seq(3), i => arrow(180, 92, 66 + i * 114, 138, 'bad')), ...each('k', seq(3), i => tile(14 + i * 114, 146, 104, 70, ['每一步要写\n文档', '要请人审查', '改了要再批'][i], '', { ...W, wait: i * 200 })) } },
    { say: '五，[a:采购时间长]：拖很多年，人都换了。', en: '[a:prolonged procurement]', draw: { l: arrow(20, 180, 344, 180, 'dim'), ...each('k', seq(4), i => tile(14 + i * 86, 80, 76, 56, ['第 1 年\nRaj', '第 3 年\nWei', '第 6 年\n甲', '第 9 年\n乙'][i], 'a', { ...W, wait: i * 250 })), t: label(180, 220, '留不住同一个团队', 'a', BIG) } },
    { say: '六，[ok:各种利益相关者]：太多，请不完。', en: '[ok:diverse stakeholders]', draw: { s: tile(130, 116, 100, 64, '系统', '', BIG), ...each('u', seq(8), i => disc([40, 110, 250, 320, 40, 110, 250, 320][i], [80, 56, 56, 80, 216, 240, 240, 216][i], 26, ['学生', '家长', '厨师', '校长', '银行', '保安', '政府', '老师'][i], 'ok', { wait: i * 80 })) } },
    { say: '6 个因素放一起。', en: 'six **factors in large systems**', draw: { m: tile(110, 120, 140, 56, 'Large software\nsystem', 'l', W), ...each('k', seq(6), i => tile([4, 122, 240, 4, 122, 240][i], i < 3 ? 40 : 206, 116, 54, ['System of\nsystems', 'Brownfield\ndevelopment', 'Diverse\nstakeholders', 'Prolonged\nprocurement', 'System\nconfiguration', 'Regulatory\nconstraints'][i], ['a', 'b', 'ok', 'a', 'l', 'bad'][i], { ...W, wait: i * 150 })) } },
  ],
  after: 6, at: { 'q22.0': 1, 'q22.1': 4, 'q22.2': 5, q23: 1 },
};

// ===== 下面是应会的图 =====

export const n01 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '经理的责任：[ok:按时]交，[ok:不超预算]。', en: '[ok:on time] and [ok:within budget]', draw: { u: disc(60, 148, 42, '经理', ''), ...each('g', seq(2), i => arrow(108, 148, 160, 104 + i * 88, 'dim')), a: tile(168, 74, 170, 60, '10 月 1 日以前', 'ok', W), b: tile(168, 162, 170, 60, '不超过 RM 9000', 'ok', W) } },
    { say: '一般的管法：先写好[a:交什么、何时、谁做]。', en: 'plan-driven: [a:what], [a:when], [a:who]', draw: { p: box(30, 40, 300, 212, '计划书', 'a'), ...each('k', seq(3), i => tile(48, 74 + i * 56, 264, 46, ['交什么：点餐、付款', '何时：10 月 1 日', '谁做：Raj 和 Wei'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '敏捷的管法：配合[b:增量开发]，一轮一轮管。', en: '[b:adapted to incremental development]', draw: { ...each('k', seq(4), i => tile(12 + i * 86, 110, 78, 70, `第 ${i + 1} 轮\n${['做完', '在做', '再定', '再定'][i]}`, ['ok', 'b', 'dim', 'dim'][i], W)), t: label(180, 222, '每一轮，再看下一轮做什么', 'b', BIG) } },
    { say: '敏捷也[bad:要管]，目标一样。', en: 'same **goal**, different approach', draw: vote([['目标一样，管法不同', true], ['敏捷不用管项目', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 3, at: { q01: 0 },
};

export const n06 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '冲刺当中，团队和外面[a:隔开]。话都经过 Scrum Master。', en: 'the team is [a:isolated]', draw: { u: disc(48, 148, 36, 'Siti', ''), g: arrow(88, 148, 118, 148, 'dim'), m: tile(124, 108, 70, 80, 'Scrum\nMaster', 'ok', W), ga: arrow(198, 148, 222, 148, 'dim'), p: box(228, 56, 120, 184, '团队', 'a'), ...each('v', seq(3), i => disc(288, 108 + i * 48, 21, ['Raj', 'Wei', 'Aina'][i], 'a')) } },
    { say: '每日例会，每人说 [b:3 样]。', en: '**progress**, **problems**, the [b:plan]', draw: { u: disc(54, 148, 40, 'Wei', 'b'), ...each('g', seq(3), i => arrow(98, 148, 138, 82 + i * 66, 'dim')), ...each('k', seq(3), i => tile(146, 58 + i * 66, 200, 50, ['昨天：付款做好了', '问题：打印机连不上', '今天：做退款'][i], ['ok', 'bad', 'b'][i], { ...W, wait: i * 250 })) } },
    { say: '有问题，马上[l:重排]短期的活。', en: '[l:re-plan] short-term work', draw: { a: tile(14, 60, 140, 56, '打印机连不上', 'bad', W), g: arrow(160, 88, 200, 88, 'l'), b: tile(208, 60, 138, 56, 'Raj 今天来帮忙', 'l', W), c: tile(14, 170, 140, 56, '本来：Raj 做报表', 'dim', W), ga: arrow(160, 198, 200, 198, 'l'), d: tile(208, 170, 138, 56, '报表明天再做', 'l', { ...W, wait: 300 }) } },
    { say: '客户要加需求，等[b:下一轮挑条目]的时候。', en: 'wait for the next **selection phase**', draw: vote([['记下来，下一轮再挑', true], ['冲刺当中直接加', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { 'q09.0': 0, 'q09.1': 1 },
};

export const n08 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: 'Scrum Master 要和开发团队[ok:在一起]。', en: 'ScrumMaster: [ok:located with the team]', draw: { ...pair('槟城', '新加坡', 'ok', '', { y: 44, h: 200 }), ...each('u', seq(2), i => disc(58 + i * 66, 104, 26, ['Raj', 'Wei'][i], '')), m: tile(30, 154, 122, 50, 'Scrum Master', 'ok', W), o: disc(269, 134, 40, 'Siti', 'b'), t: label(269, 206, '产品负责人', 'b', BIG) } },
    { say: '产品负责人常[b:去探望]，平时开[b:视频会议]。', en: 'the product owner [b:visits]; [b:videoconferencing]', draw: { a: disc(60, 110, 38, 'Siti', 'b'), b: disc(300, 110, 38, 'Raj', ''), g: arrow(102, 98, 258, 98, 'b'), t: label(180, 82, '每月去一次', 'b', BIG), ga: arrow(258, 126, 102, 126, 'dim'), t2: label(180, 152, '每周视频', '', BIG), c: tile(100, 190, 160, 48, '有了信任', 'ok', { ...BIG, wait: 400 }) } },
    { say: '大家用[a:同一个开发环境]，代码[a:持续集成]。', en: '[a:common development environment], [a:continuous integration]', draw: { s: tile(120, 176, 120, 64, '同一份代码', 'a', W), ...each('k', seq(3), i => tile(14 + i * 116, 50, 100, 60, ['槟城', '新加坡', '怡保'][i], '', BIG)), ...each('g', seq(3), i => arrow(64 + i * 116, 114, [146, 180, 214][i], 172, 'a')) } },
    { say: '谁在一起，谁去探望？', en: '**located** vs **visits**', draw: cue([['located with', '引导人', 'ScrumMaster', 'ok'], ['visit', '产品负责人', 'product owner', 'b'], ['real-time', '即时消息、视频', 'instant messaging', 'a']]) },
  ],
  after: 3, at: { q11: 0 },
};

export const n09 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '敏捷最拿手的：[ok:小团队]，在[ok:同一个地方]。', en: '[ok:small co-located team]', draw: { p: box(80, 50, 200, 180, '一间办公室', 'ok'), ...each('u', seq(5), i => disc([124, 180, 236, 152, 208][i], [110, 110, 110, 178, 178][i], 24, '', 'ok')) } },
    { say: '[a:往上放大]：用敏捷做一个[a:大系统]。', en: '[a:scaling up]: **large systems**', draw: { a: tile(20, 190, 60, 44, '小', 'dim', BIG), g: arrow(88, 212, 128, 212, 'a'), b: tile(140, 50, 190, 184, '很大的系统\n12 个团队', 'a', { ...W, from: { x: 20, y: 190, w: 60, h: 44 } }) } },
    { say: '[b:往外放大]：推到整个[b:大公司]。', en: '[b:scaling out]: across a **large organization**', draw: { c: tile(130, 116, 100, 64, '一个团队\n先用', 'b', W), ...each('k', seq(4), i => tile([14, 236, 14, 236][i], [44, 44, 206, 206][i], 110, 48, ['财务部', '销售部', '人事部', '仓库'][i], 'b', { ...BIG, wait: 200 + i * 150 })), ...each('g', seq(4), i => arrow([146, 214, 146, 214][i], [112, 112, 184, 184][i], [104, 256, 104, 256][i], [94, 94, 204, 204][i], 'b')) } },
    { say: '放大时，这 [l:5 样]要保住。', en: 'maintain the **agile fundamentals**', draw: list([['灵活的计划  flexible planning', 'l'], ['常常发布  frequent releases', 'l'], ['持续集成  continuous integration', 'l'], ['测试驱动  test-driven development', 'l'], ['沟通好  good communication', 'l']]) },
    { say: '[a:up] 看系统，[b:out] 看公司。', en: '[a:up] = system; [b:out] = organization', draw: cue([['large system', '往上放大', 'scaling up', 'a'], ['large\norganization', '往外放大', 'scaling out', 'b']]) },
  ],
  after: 4, at: { 'q12.0': 2, 'q12.1': 3 },
};

export const n10 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '问题一，[a:合同]：敏捷不正式，和法律的做法合不来。', en: '[a:informality] ↔ **legal approach**', draw: { ...pair('敏捷', '法律部门', 'a', 'bad', { y: 50, h: 190 }), a: tile(24, 96, 134, 60, '边做边定', 'a', BIG), b: tile(202, 96, 134, 60, '先写清楚才签', 'bad', W), at: label(180, 264, '合不来', 'bad', BIG) } },
    { say: '问题二，[b:维护]：钱多半花在旧系统，敏捷不拿手。', en: 'best for **new** software; most cost is [b:maintenance]', draw: { t0: text(14, 82, '做新的', 'ok', BIG), a: tile(90, 58, 70, 44, '', 'ok'), t1: text(14, 172, '维护旧的', 'b', BIG), b: tile(90, 148, 250, 44, '大公司的钱，多半在这', 'b', { ...W, from: { w: 70 } }) } },
    { say: '问题三，[l:团队分散]：在世界各地，不在一起。', en: '[l:worldwide distributed teams]', draw: { ...each('u', seq(4), i => disc([60, 300, 60, 300][i], [84, 84, 212, 212][i], 34, ['槟城', '伦敦', '东京', '悉尼'][i], 'l')), g0: line(98, 84, 262, 84, 'dim'), g1: line(98, 212, 262, 212, 'dim'), g2: line(60, 122, 60, 174, 'dim'), g3: line(300, 122, 300, 174, 'dim'), t: label(180, 154, '没办法站着开会', 'l', BIG) } },
    { say: '看词认问题。', en: 'match the **words**', draw: cue([['informality, legal', '合同', 'contracts', 'a'], ['existing systems', '维护', 'maintenance', 'b'], ['worldwide', '团队分散', 'distributed teams', 'l']]) },
  ],
  after: 3, at: { 'q13.0': 0, 'q13.1': 1 },
};

export const n11 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '一般的合同，照着一份[a:规格]：列好要做什么。', en: 'based on a [a:specification]', draw: { p: box(60, 40, 240, 212, '合同', 'a'), ...each('k', seq(3), i => tile(78, 74 + i * 56, 204, 46, ['点餐', '付款', '报表'][i], 'a', BIG)) } },
    { say: '敏捷一开始[bad:说不准]会有哪些功能。', en: 'what will be delivered [bad:cannot be guaranteed]', draw: { p: box(60, 40, 240, 212, '合同', 'bad'), ...each('k', seq(3), i => tile(78, 74 + i * 56, 204, 46, ['点餐', '？', '？'][i], i ? 'dim' : 'a', i ? DASH : BIG)) } },
    { say: '所以要[ok:按时间付]，不是[bad:按功能付]。', en: 'pay for [ok:developer time], not [bad:functionality]', draw: vote([['Raj 做一个月，付一个月', true], ['做一个功能，付一次', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '法律部门觉得[bad:风险高]。', en: 'a [bad:high risk]', draw: { u: disc(70, 148, 46, '法律\n部门', ''), q: tile(140, 90, 206, 56, '“付了钱，会拿到什么？”', 'bad', W), q2: tile(140, 164, 206, 56, '“没有人能保证”', 'dim', { ...W, wait: 400 }) } },
  ],
  after: 2, at: { 'q14.0': 2, 'q14.1': 3 },
};

export const n13 = {
  cover: [3, '6 40 348 214'],
  frames: [
    { say: '问一：写代码以前，要[a:很细的规格]吗？要，就计划驱动。', en: 'a [a:very detailed specification] first?', draw: { q: tile(60, 50, 240, 56, '刹车系统：每一步先写清', '', W), g: arrow(180, 110, 180, 146, 'a'), a: tile(90, 154, 180, 60, '计划驱动', 'a', BIG) } },
    { say: '问二：能[b:一块块交]，很快有反馈吗？能，就敏捷。', en: '[b:incremental delivery], rapid feedback?', draw: { q: tile(60, 50, 240, 56, '点餐应用：每周给学生试', '', W), g: arrow(180, 110, 180, 146, 'b'), a: tile(90, 154, 180, 60, '敏捷', 'b', BIG) } },
    { say: '问三：系统[l:多大]？小团队在一起，敏捷；很大，计划驱动。', en: '[l:how large]?', draw: { ...pair('6 个人，一间房', '80 个人，5 个国家', 'b', 'a', { y: 50, h: 190 }), ...each('u', seq(6), i => disc(48 + (i % 3) * 42, 112 + Math.floor(i / 3) * 44, 15, '', 'b')), ...each('v', seq(20), i => disc(206 + (i % 5) * 31, 100 + Math.floor(i / 5) * 24, 9, '', 'a')), at: label(91, 220, '敏捷', 'b', BIG), bt: label(269, 220, '计划驱动', 'a', BIG) } },
    { say: '多数项目[ok:两种都用]，要定的是比例。', en: 'decide on the [ok:balance]', draw: { a: tile(20, 116, 190, 64, '计划驱动', 'a', BIG), b: tile(210, 116, 130, 64, '敏捷', 'b', BIG), t: label(180, 220, '不是二选一', 'ok', BIG) } },
  ],
  after: 3, at: { 'q17.0': 0, 'q17.1': 1 },
};

export const n14 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '[a:客户参与]：Siti 愿意，可是[bad:没空]。', en: '[a:customer involvement]: **willing and able**?', draw: { u: disc(60, 148, 42, 'Siti', 'a'), ...each('k', seq(3), i => tile(130, 58 + i * 64, 200, 50, ['管食堂：每天', '开会：每周三次', '陪团队：剩下一小时'][i], i === 2 ? 'bad' : '', { ...W, wait: i * 200 })) } },
    { say: '[b:拥抱变化]：人多，[bad:先做哪个]吵不完。', en: '[b:embrace change]: hard to **prioritize**', draw: { ...each('u', seq(4), i => disc(50 + i * 86, 90, 32, ['学生', '厨师', '财务', '校长'][i], 'b')), ...each('k', seq(4), i => tile(12 + i * 86, 150, 76, 56, ['送餐\n第一', '字大\n第一', '报表\n第一', '省钱\n第一'][i], 'bad', { ...W, wait: i * 150 })) } },
    { say: '[l:增量交付]：市场部要[l:提早几个月]知道有什么。', en: '[l:incremental delivery]: marketing plans **months in advance**', draw: { l: arrow(20, 150, 344, 150, 'dim'), a: tile(14, 70, 130, 56, '市场部：\n现在就要写广告', 'l', W), b: tile(216, 70, 130, 56, '团队：\n到时才知道', 'bad', W), t: label(80, 184, '6 月', 'dim'), t2: label(281, 184, '10 月', 'dim') } },
    { say: '[ok:保持简单]：赶着交，没时间整理。', en: '[ok:maintain simplicity]: **schedule pressure**', draw: vote([['先交再说，整理以后做', false], ['每天都整理一点', true]], { y: 84, gap: 80, h: 56 }) },
    { say: '[a:人，不是过程]：有人[bad:性格不合]，不爱一直一起做。', en: '[a:people not process]: **personalities**', draw: { a: disc(80, 130, 40, 'Raj', 'a'), b: disc(280, 130, 40, '甲', 'dim'), t: label(80, 204, '“一起写吧！”', 'a', BIG), t2: label(280, 204, '“我想一个人写”', 'bad', BIG) } },
  ],
  after: 2, at: { 'q18.0': 2, 'q18.1': 1 },
};

const F10 = [['系统\nSystem', ['种类\nType', '用多久\nLifetime', '多大\nScale', '法规\nRegulation'], 'a'], ['团队\nTeam', ['技术\nTechnology', '分散\nDistribution', '能力\nCompetence'], 'b'], ['组织\nOrganization', ['合同\nContracts', '交付\nDelivery', '文化\nCulture'], 'ok']];
const f10 = on => Object.assign({}, ...F10.map(([n, l, c], g) => ({ [`h${g}`]: tile(4 + g * 119, 34, 114, 36, n, on === 9 || on === g ? c : 'dim', W), ...each(`f${g}`, seq(l.length), i => tile(4 + g * 119, 84 + i * 46, 114, 38, l[i], on === 9 || on === g ? c : 'dim', W)) })));
export const n15 = {
  cover: [3, '0 26 360 246'],
  frames: [
    { say: '[a:系统] 4 个：种类、多久、多大、法规。', en: '[a:system]: type, lifetime, scale, regulation', draw: f10(0) },
    { say: '[b:团队] 3 个：技术、分散、能力。', en: '[b:team]: technology, distribution, competence', draw: f10(1) },
    { say: '[ok:组织] 3 个：合同、交付、文化。', en: '[ok:organization]: contracts, delivery, culture', draw: f10(2) },
    { say: '一共 10 个：[a:4] + [b:3] + [ok:3]。', en: 'ten **factors**', draw: f10(9) },
    { say: '最容易站错的三个。', en: 'which **group**?', draw: cue([['distribution', '团队：在不在一起', 'team', 'b'], ['regulation', '系统：要不要审批', 'system', 'a'], ['contracts', '组织：怎么签', 'organization', 'ok']]) },
  ],
  after: 3, at: { 'q19.0': 1, 'q19.1': 0 },
};

export const n16 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '[a:多大]？小的、在一起的，敏捷最好用。', en: '[a:scale]: small, co-located → agile', draw: { ...pair('小', '很大', 'ok', 'bad', { y: 50, h: 190 }), ...each('u', seq(4), i => disc(66 + (i % 2) * 50, 118 + Math.floor(i / 2) * 44, 17, '', 'ok')), ...each('v', seq(20), i => disc(206 + (i % 5) * 31, 106 + Math.floor(i / 5) * 24, 9, '', 'bad')), at: label(91, 222, '随时能聊', 'ok', BIG), bt: label(269, 222, '聊不过来', 'bad', BIG) } },
    { say: '[b:哪一种]？要先分析很多的，要[b:比较细的设计]。', en: '[b:type]: much analysis → **detailed design**', draw: { a: tile(14, 112, 110, 72, '刹车系统', '', BIG), g: arrow(130, 148, 156, 148, 'dim'), b: tile(162, 112, 84, 72, '先分析', 'b', BIG), ga: arrow(252, 148, 268, 148, 'dim'), c: tile(274, 112, 76, 72, '细设计', 'b', BIG) } },
    { say: '[l:用多久]？用得久，写[l:文档]给后来的人。', en: '[l:lifetime]: documentation for the **support team**', draw: { l: arrow(20, 200, 344, 200, 'dim'), a: disc(60, 130, 36, 'Raj', ''), d: tile(140, 100, 80, 60, '文档', 'l', BIG), b: disc(300, 130, 36, '后来\n的人', 'l'), g: arrow(100, 130, 134, 130, 'l'), ga: arrow(226, 130, 260, 130, 'l'), t: label(60, 228, '第 1 年', 'dim'), t2: label(300, 228, '第 15 年', 'dim') } },
    { say: '[bad:有没有法规]？有，写[bad:很细的文档]给审批的人。', en: '[bad:regulation]: a **safety case**', draw: { d: tile(14, 90, 130, 116, '很厚的文档\n证明安全', 'bad', W), g: arrow(150, 148, 206, 148, 'bad'), u: disc(258, 148, 46, '审批\n的人', ''), t: label(258, 226, '看过才准用', 'bad', BIG) } },
    { say: '答案越往右，越偏向计划驱动。', en: 'agile → plan-driven', draw: versus('敏捷', '计划驱动', [['多大', '小', '很大', 'ok', 'a'], ['先分析', '不多', '很多', 'ok', 'a'], ['用多久', '不久', '很久', 'ok', 'a'], ['法规', '没有', '有', 'ok', 'a']], { w: 90, top: 62, h: 46 }) },
  ],
  after: 4, at: { q20: 2 },
};

export const n16b = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '团队：[a:本事]够高吗？有人说敏捷要的更高。', en: '[a:skill level]', draw: { ...pair('计划驱动', '敏捷', '', 'a', { y: 50, h: 190 }), a: tile(24, 96, 134, 70, '照细设计\n翻成代码', '', W), b: tile(202, 96, 134, 70, '自己想设计\n也自己写', 'a', W) } },
    { say: '[b:分散]吗？分散，就可能要[b:设计文档]。', en: '[b:distributed] → design documents', draw: { a: disc(60, 148, 38, '槟城', 'b'), d: tile(130, 112, 100, 72, '设计文档', 'b', BIG), b: disc(300, 148, 38, '伦敦', 'b'), g: arrow(102, 148, 126, 148, 'dim'), ga: arrow(258, 148, 234, 148, 'dim') } },
    { say: '没有设计文档，[l:工具]就很要紧。', en: '[l:IDE support] is essential', draw: { d: tile(14, 104, 100, 88, '设计文档', 'dim', DASH), x: label(64, 90, '没有', 'bad', BIG), g: arrow(122, 148, 158, 148, 'dim'), p: box(166, 56, 180, 184, '写程序的工具', 'l'), ...each('k', seq(3), i => tile(180, 92 + i * 48, 152, 38, ['画出谁调用谁', '找出哪里用到', '看出没用的代码'][i], 'l', { ...W, wait: i * 200 })) } },
    { say: '组织：习惯写[a:细规格]吗？有人[b:给反馈]吗？[ok:文化]合吗？', en: '[a:contract], [b:delivery], [ok:culture]', draw: list([['合同：一定要写细规格吗', 'a'], ['交付：有客户代表给反馈吗', 'b'], ['文化：能接受不正式吗', 'ok']], 54, 52, 70) },
  ],
  after: 3, at: { q21: 2 },
};

export const n19 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '需求[bad:全靠]一点点来，大系统做不到。先做[ok:一些设计]。', en: 'some [ok:up-front design]', draw: { a: tile(14, 60, 330, 54, '先定：大的架构、谁和谁连', 'ok', W), ...each('k', seq(4), i => tile(14 + i * 84, 150, 78, 56, `第 ${i + 1} 轮`, 'a', { ...W, wait: 300 + i * 150 })), t: label(180, 242, '再一轮一轮做', 'a', BIG) } },
    { say: '不能只有[bad:一个]产品负责人。', en: 'no [bad:single product owner]', draw: { ...each('u', seq(4), i => disc(50 + i * 86, 100, 32, ['Siti', '甲', '乙', '丙'][i], 'b')), ...each('k', seq(4), i => tile(12 + i * 86, 160, 76, 50, ['点餐', '宿舍', '选课', '付款'][i], '', BIG)), ...each('g', seq(4), i => arrow(50 + i * 86, 134, 50 + i * 86, 156, 'dim')) } },
    { say: '团队之间怎么[l:沟通]，要先设计好。', en: '[l:cross-team communication]', draw: { ...each('k', seq(4), i => tile([14, 236, 14, 236][i], [50, 50, 190, 190][i], 110, 54, ['队一', '队二', '队三', '队四'][i], 'l', BIG)), g0: arrow(128, 77, 232, 77, 'l'), g1: arrow(291, 108, 291, 186, 'l'), g2: arrow(232, 217, 128, 217, 'l'), g3: arrow(69, 186, 69, 108, 'l'), t: label(180, 152, '每周一起开会', 'l', BIG) } },
    { say: '持续集成[bad:做不到]，但要[ok:常常构建、定期发布]。', en: '[ok:frequent builds] and [ok:regular releases]', draw: vote([['每周构建，每月发布', true], ['每个任务做完，马上全部合', false], ['最后才合一次', false]]) },
  ],
  after: 3, at: { q24: 3 },
};

export const n20 = {
  cover: [3, '6 40 348 214'],
  frames: [
    { say: '[a:角色各一份]：每队都有产品负责人和 Scrum Master。', en: '[a:role replication]', draw: { ...each('b', seq(3), i => box(8 + i * 118, 50, 108, 186, `队${'一二三'[i]}`, 'a')), ...each('o', seq(3), i => tile(18 + i * 118, 86, 88, 58, '产品\n负责人', 'a', W)), ...each('m', seq(3), i => tile(18 + i * 118, 158, 88, 58, 'Scrum\nMaster', 'a', W)) } },
    { say: '[b:架构师]一队一个，一起设计整体架构。', en: '[b:product architects] collaborate', draw: { ...each('u', seq(3), i => disc(64 + i * 116, 86, 34, `队${'一二三'[i]}`, 'b')), ...each('g', seq(3), i => arrow(64 + i * 116, 124, [140, 180, 220][i], 172, 'b')), c: tile(90, 180, 180, 56, '整体架构', 'b', BIG) } },
    { say: '[ok:日期对齐]：同一天发布，才拼得完整。', en: '[ok:release alignment]', draw: { ...each('t', seq(3), i => text(14, 82 + i * 60, `队${'一二三'[i]}`, '', BIG)), ...each('k', seq(3), i => tile(60 + [0, 50, 24][i], 60 + i * 60, [210, 160, 186][i], 40, ['点餐', '付款', '退款'][i], 'a', BIG)), l: line(274, 44, 274, 234, 'ok'), tt: label(312, 144, '10 月 1 日', 'ok') } },
    { say: '[l:例会的例会]：每天，各队[l:代表]再开一个会。', en: '[l:Scrum of Scrums]: **representatives**', draw: { ...each('b', seq(3), i => box(8 + i * 118, 150, 108, 100, `队${'一二三'[i]}`, '')), ...each('u', seq(6), i => disc(36 + Math.floor(i / 2) * 118 + (i % 2) * 52, 212, 18, '', '')), ...each('g', seq(3), i => arrow(62 + i * 118, 146, [130, 180, 230][i], 112, 'l')), ...each('r', seq(3), i => disc(120 + i * 60, 80, 24, '代表', 'l')) } },
  ],
  after: 3, at: { 'q25.0': 3, 'q25.1': 2 },
};

export const n21 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '难处一：没做过的经理，[bad:不敢冒险]。', en: '[bad:reluctant] to accept the risk', draw: { u: disc(70, 148, 44, '经理', ''), q: tile(140, 90, 206, 56, '“出事了谁负责？”', 'bad', W), q2: tile(140, 164, 206, 56, '“还是用旧办法吧”', 'dim', { ...W, wait: 300 }) } },
    { say: '难处二：[b:步骤标准]一大堆，很官僚。', en: '[b:bureaucratic] procedures', draw: { a: tile(8, 112, 60, 72, '改一行\n代码', '', W), ...each('k', seq(4), i => tile(80 + i * 56, 112, 48, 72, ['填表', '签名', '审批', '再填'][i], 'b', { ...W, wait: i * 200 })), g: arrow(306, 148, 320, 148, 'dim'), t: label(338, 154, '✓', 'ok', BIG), t2: label(192, 224, '敏捷：今天就要改好', 'bad', BIG) } },
    { say: '难处三：大公司里，[l:本事高低都有]。', en: 'a [l:wide range of skills]', draw: { l: line(20, 240, 340, 240, 'dim'), ...each('k', seq(7), i => tile(30 + i * 45, 240 - [60, 150, 40, 110, 80, 170, 50][i], 36, [60, 150, 40, 110, 80, 170, 50][i], '', i === 1 || i === 5 ? 'ok' : 'l', { wait: i * 80 })), h: line(20, 110, 340, 110, 'ok'), t: text(118, 100, '敏捷想要的本事', 'ok') } },
    { say: '难处四：用惯旧办法，[a:文化上抗拒]。', en: '[a:cultural resistance]', draw: { a: tile(60, 60, 240, 60, '“我们三十年都这样做”', 'a', W), b: tile(60, 160, 240, 60, '“为什么要换？”', 'a', { ...W, wait: 300 }) } },
    { say: '看词认难处。', en: 'match the **words**', draw: cue([['no experience', '不敢冒险', 'reluctant, risk', 'bad'], ['many procedures', '官僚', 'bureaucratic', 'b'], ['high skill level', '本事不齐', 'wide range of skills', 'l'], ['long history', '文化抗拒', 'cultural resistance', 'a']]) },
  ],
  after: 4, at: { q26: 1 },
};
