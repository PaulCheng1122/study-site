// 第 10 章 ①：项目管理和风险。例子：Raj 和 Wei 给食堂做点餐系统，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, vote } from './parts.js';

// ---- 成功的 4 条标准 ----
const GOAL = [['按时', 'time', 'a'], ['不超预算', 'costs within budget', 'b'], ['客户满意', "customer's expectations", 'l'], ['团队合得来', 'a coherent team', 'ok']];
export const n02 = {
  cover: [4, '4 22 352 236'],
  frames: [
    { say: '第 1 条，[a:按时]：在约好的那天交。', en: 'delivered at the [a:agreed time]', draw: { ...each('d', seq(5), i => tile(20 + i * 66, 100, 56, 56, `${i + 1} 号`, i === 4 ? 'a' : 'dim', W)), t: label(312, 84, '约好的', 'a', BIG), b: tile(284, 172, 56, 40, '交了 ✓', 'ok', { ...W, from: { x: 20, y: 172 } }), l: arrow(24, 192, 276, 192, 'dim') } },
    { say: '第 2 条，花的钱[b:不超预算]。', en: '**costs** stay [b:within budget]', draw: { b0: box(60, 60, 80, 150, '预算', 'dim'), f: tile(66, 116, 68, 90, 'RM 900', 'b', W), t0: label(100, 236, '一共 RM 1000', 'dim'), y: label(100, 46, '没花完 ✓', 'ok', BIG), b1: box(220, 60, 80, 150, '预算', 'dim'), f1: tile(226, 36, 68, 170, 'RM 1300', 'bad', W), n: label(260, 26, '超了 ✕', 'bad', BIG) } },
    { say: '第 3 条，做出来的，[l:符合客户想要的]。', en: "**meets** the [l:customer's expectations]", draw: { u: disc(50, 140, 34, 'Siti', 'l'), w: box(104, 74, 108, 132, '想要的', 'l'), ...each('w', seq(3), i => tile(114, 102 + i * 33, 88, 27, ['点餐', '付款', '退款'][i], 'l', W)), d: box(240, 74, 108, 132, '做出来的', 'ok'), ...each('d', seq(3), i => tile(250, 102 + i * 33, 88, 27, ['点餐', '付款', '退款'][i], 'ok', { ...W, wait: i * 200 })), e: label(226, 144, '=', 'ok', BIG) } },
    { say: '第 4 条最容易忘：[ok:团队]团结，运作得好。', en: 'a [ok:coherent] and **well-functioning** team', draw: { ...each('l', seq(3), i => line([180, 100, 260][i], [96, 186, 186][i], [100, 260, 180][i], [186, 186, 96][i], 'ok')), a: disc(180, 96, 32, 'Raj', 'ok'), b: disc(100, 186, 32, 'Wei', 'ok'), c: disc(260, 186, 32, '测试的', 'ok'), t: label(180, 244, '交得准，人却吵散了，也不算成功', 'dim') } },
    { say: '四条都做到，项目才算成功。', en: '**time**, **costs**, **customer**, **team**', draw: { ...each('g', seq(4), i => tile(20, 32 + i * 58, 150, 44, GOAL[i][0], GOAL[i][2], BIG)), ...each('e', seq(4), i => text(186, 59 + i * 58, GOAL[i][1], GOAL[i][2])) } },
    { say: '“用最新的工具”[bad:不在]里面。', en: 'the newest tools: not a **success criterion**', draw: { ...each('g', seq(4), i => tile(14, 32 + i * 58, 130, 44, GOAL[i][0], 'dim', BIG)), l: line(168, 30, 168, 252, 'dim'), x: tile(192, 110, 150, 52, '用最新的开发工具', 'bad', W), xt: label(267, 190, '✕ 不算标准', 'bad', BIG) } },
  ],
  after: 4, at: { 'q02.0': 3, 'q02.1': 5, q03: 1 },
};

// ---- 和盖房子有什么不一样 ----
const house = (x, y, n) => each('hw', seq(n), i => tile(x, y - i * 36, 92, 36, '', 'ok'));
export const n03 = {
  cover: [0, '4 40 352 190'],
  frames: [
    { say: '盖房子，看一眼就知道盖到第几层。', en: 'a building: you can **see** the **progress**', draw: { ...house(56, 170, 2), hd: tile(56, 98, 92, 36, '还没盖', 'dim', { cls: 'word dash' }), t: label(102, 230, '盖到第 2 层', 'ok', BIG), l: line(190, 50, 190, 230, 'dim'), s: tile(226, 96, 100, 82, '？', 'dim', BIG), st: label(276, 230, '软件：做到哪了？', 'dim') } },
    { say: '第 1 点：软件[a:看不见、摸不着]。站在旁边也看不出进度。', en: 'the product is [a:intangible]', draw: { u: disc(56, 140, 34, 'Siti', ''), q: label(56, 88, '做到哪了？', ''), g: arrow(96, 140, 148, 140, 'dim'), ...each('p', seq(2), i => tile(160, 84 + i * 66, 90, 48, ['Raj 在打字', 'Wei 在打字'][i], '', W)), r: tile(270, 106, 76, 70, '进度\n？？？', 'a', W) } },
    { say: '第 2 点：很多项目[b:只做一次]。以前的经验，帮不上多少。', en: '[b:one-off] projects: hard to **anticipate** problems', draw: { ...each('o', seq(3), i => tile(14, 58 + i * 58, 120, 44, ['做过：图章机', '做过：考勤', '做过：订票'][i], 'dim', W)), n: tile(216, 104, 128, 70, '这次：点餐系统\n第一次做', 'b', W), g: arrow(142, 139, 208, 139, 'dim'), x: label(175, 126, '用不上', 'b'), t: label(280, 204, '会出什么问题？不知道', 'b') } },
    { say: '第 3 点：[l:过程会变]，每家公司也不一样。', en: '[l:variable], **organization specific**', draw: { t0: text(14, 72, '甲公司', '', BIG), ...each('a', seq(4), i => tile(70 + i * 70, 50, 60, 38, ['设计', '写', '测', '交'][i], 'l', W)), t1: text(14, 142, '乙公司', '', BIG), ...each('b', seq(3), i => tile(70 + i * 70, 120, 60, 38, ['先写', '再测', '又写'][i], 'l', W)), t2: text(14, 212, '下一次', '', BIG), ...each('c', seq(4), i => tile(70 + i * 70, 190, 60, 38, ['写', '设计', '写', '测'][i], 'l', W)) } },
    { say: '所以说不准，[l:哪一步]什么时候会出问题。', en: 'hard to **predict** which **process** leads to problems', draw: { ...each('a', seq(4), i => tile(20 + i * 84, 116, 72, 48, ['设计', '写', '测', '交'][i], 'l', W)), ...each('q', seq(4), i => label(56 + i * 84, 98, '？', 'bad', { ...BIG, wait: i * 250 })), t: label(180, 204, '上次是“测”出问题，这次呢？', 'l', BIG) } },
    { say: '3 点都对，看题干[l:说的是哪一点]。', en: 'match the **words** to the point', draw: cue([['cannot see\nprogress', '看不见', 'intangible', 'a'], ['experience does\nnot help', '只做一次', 'one-off projects', 'b'], ['hard to predict\nwhich process', '过程会变', 'variable processes', 'l']], { w: 132 }) },
  ],
  after: 5, at: { 'q04.0': 1, 'q04.1': 2, q05: 1 },
};

// ---- 看影响：项目、产品、业务 ----
const HIT = [['项目 project', '进度、人手', 'a'], ['产品 product', '质量、性能', 'b'], ['业务 business', '公司', 'l']];
const targets = on => ({ ...each('h', seq(3), i => box(226, 32 + i * 80, 124, 66, HIT[i][0], on === null || on === i ? HIT[i][2] : 'dim')), ...each('k', seq(3), i => label(288, 74 + i * 80, HIT[i][1], on === null || on === i ? HIT[i][2] : 'dim', BIG)) });
const hit = (i, what, more) => ({ c: tile(10, 106, 122, 72, what, HIT[i][2], W), g: arrow(138, 142, 220, 65 + i * 80, HIT[i][2]), ...targets(i), ...more });
export const n07 = {
  cover: [3, '4 24 352 246'],
  frames: [
    { say: '最懂系统的 Wei 走了。交货要拖。这是[a:项目]风险。', en: '[a:project risk]: **schedule** or **resources**', draw: hit(0, 'Wei 走了') },
    { say: '买来的打印部件老出错。软件变差。这是[b:产品]风险。', en: '[b:product risk]: **quality** or **performance**', draw: hit(1, '买来的部件\n老出错') },
    { say: '别的公司出了新的点餐软件。公司受伤。这是[l:业务]风险。', en: '[l:business risk]: the **organisation**', draw: hit(2, '对手出了\n新产品') },
    { say: '一件事发生了，看它最后[bad:伤到谁]。', en: 'what does the risk **affect**?', draw: { c: tile(10, 106, 122, 72, '出事了', 'bad', BIG), ...each('g', seq(3), i => arrow(138, 142, 220, 65 + i * 80, HIT[i][2], { wait: i * 250 })), ...targets(null) } },
    { say: '别看是什么坏了。同样是人走了，也要看伤到什么。', en: 'not what went wrong, but what is **affected**', draw: { a: tile(20, 76, 130, 50, '什么坏了？', 'dim', BIG), x: label(85, 154, '✕ 不看这个', 'dim', BIG), b: tile(210, 76, 130, 50, '伤到谁？', 'ok', BIG), y: label(275, 154, '✓ 看这个', 'ok', BIG), l: line(180, 60, 180, 180, 'dim') } },
    { say: '看词认是哪一种。', en: 'match the **words** to the risk', draw: cue([['schedule,\nresources', '项目风险', 'project risk', 'a'], ['quality,\nperformance', '产品风险', 'product risk', 'b'], ['organisation,\nsales', '业务风险', 'business risk', 'l']], { w: 124 }) },
  ],
  after: 5, at: { 'q09.0': 0, 'q09.1': 1, 'q09.2': 2 },
};

// ---- 风险管理 4 步 ----
const STEP = [['识别', 'Risk identification', 'a'], ['分析', 'Risk analysis', 'l'], ['规划', 'Risk planning', 'b'], ['监控', 'Risk monitoring', 'ok']];
const four = on => ({ ...each('s', seq(4), i => tile(8 + i * 90, 40, 74, 42, STEP[i][0], on === null || on === i ? STEP[i][2] : 'dim', BIG)), ...each('g', seq(3), i => arrow(84 + i * 90, 61, 95 + i * 90, 61, 'dim')) });
const RISK = ['Wei 生病', '打印机坏', '下大雨'];
export const n08 = {
  cover: [4, '4 32 352 220'],
  frames: [
    { say: '第 1 步，[a:识别]：想到什么，都写进清单。', en: '[a:identification] → **list of potential risks**', draw: { ...four(0), l: box(100, 112, 160, 146, '可能的风险', 'a'), ...each('r', seq(3), i => tile(114, 138 + i * 38, 132, 30, RISK[i], 'a', { ...W, wait: i * 200 })) } },
    { say: '第 2 步，[l:分析]：多可能、多严重？给清单[l:排先后]。', en: '[l:analysis] → **prioritized risk list**', draw: { ...four(1), l: box(100, 112, 160, 146, '排好先后的清单', 'l'), r1: tile(114, 138, 132, 30, '1 打印机坏', 'l', { ...W, from: { x: 114, y: 176 } }), r0: tile(114, 176, 132, 30, '2 Wei 生病', 'l', { ...W, from: { x: 114, y: 138 } }), r2: tile(114, 214, 132, 30, '3 下大雨', 'l', W) } },
    { say: '第 3 步，[b:规划]：想好怎么躲开，躲不开怎么办。', en: '[b:planning] → **avoidance** and **contingency plans**', draw: { ...four(2), r1: tile(20, 160, 100, 44, '打印机坏', 'l', W), pg0: arrow(126, 172, 168, 146, 'b'), pg1: arrow(126, 192, 168, 222, 'b'), p0: tile(174, 118, 170, 50, '规避：平时多保养', 'b', W), p1: tile(174, 198, 170, 50, '应急：坏了就叫号', 'b', W) } },
    { say: '第 4 步，[ok:监控]：项目做多久，就盯多久。', en: '[ok:monitoring] → **risk assessment**', draw: { ...four(3), ax: arrow(20, 226, 344, 226, 'dim'), ...each('m', seq(6), i => disc(44 + i * 52, 180, 17, ['✓', '✓', '✓', '!', '✓', '✓'][i], i === 3 ? 'bad' : 'ok', { wait: i * 150 })), t0: text(20, 250, '项目开始', 'dim'), t1: label(318, 250, '结束', 'dim'), t: label(200, 146, '打印机最近常卡纸', 'bad') } },
    { say: '监控完，回到[l:分析]，再排一次先后。', en: 'from [ok:monitoring] back to [l:analysis]', draw: { ...four(null), l0: line(315, 86, 315, 130, 'ok'), l1: line(315, 130, 135, 130, 'ok'), l2: arrow(135, 130, 135, 87, 'ok'), t: label(225, 150, '回到分析 ✓', 'ok', BIG), m0: line(327, 86, 327, 190, 'bad', { cls: 'dash' }), m1: line(327, 190, 45, 190, 'bad', { cls: 'dash' }), m2: arrow(45, 190, 45, 87, 'bad'), t2: label(186, 212, '不是回到识别 ✕', 'bad', BIG) } },
    { say: '每一步交出什么，也要认得。', en: 'the **output** of each step', draw: cue([['Risk\nidentification', '可能的风险清单', 'list of potential risks', 'a'], ['Risk analysis', '排好先后的清单', 'prioritized risk list', 'l'], ['Risk planning', '规避和应急计划', 'avoidance, contingency plans', 'b'], ['Risk monitoring', '风险评估', 'risk assessment', 'ok']], { w: 124 }) },
  ],
  after: 5, at: { 'q10.0': 2, 'q10.1': 1, 'q10.2': 4, q11: 0 },
};

// ---- 6 类风险 ----
const six = [['估计', 'Estimation'], ['组织', 'Organizational'], ['人', 'People'], ['需求', 'Requirements'], ['技术', 'Technology'], ['工具', 'Tools']];
export const n10 = {
  cover: [6, '4 40 352 200'],
  frames: [
    { say: '[a:估计]：以为 3 天做完，结果要 9 天。[a:估少了]。', en: '[a:Estimation]: **underestimated**', draw: { t0: text(20, 80, '以为', 'dim', BIG), a: tile(70, 56, 80, 40, '3 天', 'dim', W), t1: text(20, 160, '其实', 'a', BIG), b: tile(70, 136, 240, 40, '9 天', 'a', { ...W, wait: 300 }), t: label(190, 214, '时间、大小、修理，都可能估少', 'a') } },
    { say: '[b:组织]：公司重组，或者公司没钱了。', en: '[b:Organizational]: **restructured**, **financial problems**', draw: { a: tile(30, 60, 130, 50, '部门 A', 'dim', W), b: tile(200, 60, 130, 50, '部门 B', 'dim', W), g0: arrow(95, 114, 150, 160, 'b'), g1: arrow(265, 114, 210, 160, 'b'), c: tile(110, 166, 140, 54, '合成一个\n经理也换了', 'b', W) } },
    { say: '[l:人]：招不到会做的人，或者关键的人病了。', en: '[l:People]: cannot **recruit**, **staff are ill**', draw: { a: disc(70, 130, 34, 'Raj', ''), b: disc(180, 130, 34, 'Wei', 'bad'), bt: label(180, 188, '病了', 'bad', BIG), c: disc(290, 130, 34, '？', 'l'), ct: label(290, 188, '招不到人', 'l', BIG) } },
    { say: '[a:需求]：客户改主意，做好的要[bad:大返工]。', en: '[a:Requirements]: changes mean **major rework**', draw: { u: disc(48, 140, 32, 'Siti', 'a'), t: label(70, 90, '不要排队，改成预约', 'a'), g: arrow(84, 140, 122, 140, 'a'), ...each('m', seq(4), i => tile(132 + (i % 2) * 74, 100 + (i >> 1) * 46, 66, 38, ['点餐', '排队', '叫号', '打印'][i], i === 3 ? '' : 'bad', W)), r: label(314, 146, '3 块\n重做', 'bad', BIG) } },
    { say: '[b:技术]：系统[b:里面]用的东西不行，比如数据库太慢。', en: '[b:Technology]: **database**, **reused component**', draw: { s: box(70, 56, 220, 160, '点餐系统', ''), a: tile(90, 90, 180, 46, '数据库：太慢', 'b', W), c: tile(90, 152, 180, 46, '拿来用的部件：有毛病', 'b', W) } },
    { say: '[ok:工具]：写程序的人[ok:手上]用的东西不好用。', en: '[ok:Tools]: **inefficient**, do not work together', draw: { u: disc(56, 140, 34, 'Raj', ''), a: tile(110, 78, 96, 46, '画图工具', 'ok', W), b: tile(110, 158, 96, 46, '生成代码\n的工具', 'ok', W), x: label(158, 146, '✕ 配不上', 'bad'), s: box(236, 78, 110, 126, '点餐系统', 'dim'), l: arrow(210, 140, 232, 140, 'dim') } },
    { say: '6 类放在一起。[b:技术]在系统里，[ok:工具]在手上。', en: 'six **types of risk**', draw: each('t', seq(6), i => tile(10 + (i % 3) * 116, 50 + (i > 2 ? 100 : 0), 108, 76, `${six[i][0]}\n${six[i][1]}`, ['a', 'b', 'l', 'a', 'b', 'ok'][i], W)) },
  ],
  after: 6, at: { 'q13.0': 5, 'q13.1': 0, 'q13.2': 1 },
};

// ---- 3 种对策 ----
const gauge = (p, x, name, h, from, tone) => ({ [`${p}n`]: label(x + 28, 232, name, tone === 'dim' ? 'dim' : '', BIG), [`${p}o`]: tile(x, 210 - from, 56, from, '', 'dim', { cls: 'word dash' }), [`${p}h`]: tile(x, 210 - h, 56, h, '', tone) });
export const n13 = {
  cover: [1, '20 22 320 200'],
  frames: [
    { say: '担心打印机坏。一个风险有两样：[a:多可能]，[b:多严重]。', en: '[a:probability] and [b:impact]', draw: { r: tile(110, 30, 140, 40, '打印机可能会坏', 'bad', W), ...gauge('p', 80, '可能', 110, 110, 'a'), ...gauge('i', 224, '影响', 110, 110, 'b'), ax: line(40, 211, 320, 211, 'dim') } },
    { say: '[a:规避]：平时多保养。坏的[a:可能]变小。', en: '[a:avoidance]: the **probability** goes down', draw: { r: tile(110, 30, 140, 40, '每周保养一次', 'a', W), ...gauge('p', 80, '可能 ↓', 40, 110, 'a'), ...gauge('i', 224, '影响', 110, 110, 'dim'), ax: line(40, 211, 320, 211, 'dim') } },
    { say: '[b:最小化]：放两台。坏一台，[b:影响]也不大。', en: '[b:minimization]: the **impact** goes down', draw: { r: tile(110, 30, 140, 40, '放两台打印机', 'b', W), ...gauge('p', 80, '可能', 110, 110, 'dim'), ...gauge('i', 224, '影响 ↓', 40, 110, 'b'), ax: line(40, 211, 320, 211, 'dim') } },
    { say: '[l:应急]：真的坏了，就照着这张纸做。', en: '[l:contingency plan]: **if the risk arises**', draw: { a: tile(16, 108, 100, 64, '真的坏了', 'bad', W), g: arrow(122, 140, 160, 140, 'l'), p: box(168, 62, 176, 156, '应急计划', 'l'), ...each('p', seq(3), i => tile(182, 92 + i * 40, 148, 32, ['1 写号码牌', '2 大声叫号', '3 打电话修'][i], 'l', { ...W, wait: i * 200 })) } },
    { say: '题干写着[l:如果发生了]，就是应急。', en: '[l:if it happens ...] → contingency', draw: { a: tile(20, 40, 320, 38, '每周保养，让它少坏', 'a', W), at: label(180, 95, '降可能 → 规避', 'a'), b: tile(20, 122, 320, 38, '放两台，坏一台也没事', 'b', W), bt: label(180, 177, '降影响 → 最小化', 'b'), c: tile(20, 204, 320, 38, '如果坏了，就改成叫号', 'l', W), ct: label(180, 259, '如果……就…… → 应急', 'l') } },
    { say: '看句子降的是什么。', en: 'match the **words** to the strategy', draw: cue([['probability ↓', '规避', 'avoidance strategies', 'a'], ['impact ↓', '最小化', 'minimization strategies', 'b'], ['if it happens', '应急计划', 'contingency plans', 'l']], { w: 124 }) },
  ],
  after: 5, at: { 'q16.0': 2, 'q16.1': 3, 'q16.2': 1, q17: 3 },
};

// ===== 下面是应会的图 =====
// ---- 软件项目管理是什么 ----
export const n01 = {
  cover: [1, '4 96 352 104'],
  frames: [
    { say: '软件项目管理，先管一件事：[a:按时交付]。', en: 'software arrives [a:on time]', draw: { l: line(40, 180, 310, 180, 'dim'), d0: disc(40, 180, 9, '', 'dim'), t0: label(44, 212, '开工', '', BIG), d1: disc(310, 180, 13, '', 'a'), t1: label(306, 218, '约好的日子', 'a', BIG), s: tile(256, 96, 96, 52, '点餐系统', 'a', { ...BIG, from: { x: 12, y: 96 } }), v: label(304, 82, '✓', 'ok', { ...BIG, wait: 500 }) } },
    { say: '做出来的，还要符合[a:开发方]和[b:买方]的要求。', en: 'it fits the **requirements** of both sides', draw: { a: tile(8, 106, 106, 76, '开发方\nRaj 的公司', 'a', W), g0: arrow(118, 144, 134, 144, 'a'), s: tile(138, 114, 84, 60, '点餐系统', 'ok', W), g1: arrow(242, 144, 226, 144, 'b'), b: tile(246, 106, 106, 76, '买方\nSiti 的食堂', 'b', W), ta: label(61, 208, '“要好维护”', 'a'), tb: label(299, 208, '“要能退款”', 'b') } },
    { say: '[b:procure] 是“采购、买”，别看成 [bad:produce]“做出来”。', en: '[b:procure] = to buy', draw: { a: tile(16, 82, 154, 60, 'procure\n采购、买', 'b', W), at: label(93, 178, '买软件的那一方', 'b', BIG), l: line(180, 66, 180, 206, 'dim'), b: tile(190, 82, 154, 60, 'produce\n做出来', 'dim', W), bt: label(267, 178, '不是这个词 ✕', 'bad', BIG) } },
    { say: '做的时候，总有两样限制：[l:预算]和[l:进度]。', en: '[l:budget] and [l:schedule] **constraints**', draw: { b: tile(12, 106, 96, 76, '预算\nRM 5000', 'l', W), g0: arrow(112, 144, 132, 144, 'l'), s: tile(136, 114, 88, 60, '点餐系统', '', W), g1: arrow(248, 144, 228, 144, 'l'), c: tile(252, 106, 96, 76, '进度\n3 个月', 'l', W), tb: label(60, 208, 'budget', 'l'), tc: label(300, 208, 'schedule', 'l') } },
    { say: '这两样，是[a:开发软件的公司]定的。', en: 'set by the [a:organisation developing] the software', draw: { o: tile(106, 60, 148, 52, 'Raj 的公司', 'a', W), t: label(180, 48, '开发软件的公司', 'a', BIG), g0: arrow(150, 116, 100, 164, 'a'), g1: arrow(210, 116, 260, 164, 'a'), b: tile(28, 170, 136, 54, '预算：RM 5000', 'l', W), c: tile(196, 170, 136, 54, '进度：3 个月', 'l', W) } },
    { say: '题里问它主要管什么，看[a:按时]和[b:要求]。', en: '**on schedule** + **requirements**', draw: cue([['delivery', '按时交付', 'on schedule', 'a'], ['develop + procure', '两方的要求', 'requirements', 'b'], ['constraints', '预算和进度', 'budget and schedule', 'l']], { w: 134 }) },
  ],
  after: 5,
};

// ---- 影响管理方式的 6 个因素 ----
const FACT = [['公司大小', 'company size', 'a'], ['客户', 'software customers', 'b'], ['组织文化', 'organizational culture', 'l'], ['软件大小', 'software size', 'a'], ['软件类型', 'software type', 'b'], ['开发过程', 'development processes', 'ok']];
export const n04 = {
  cover: [3, '6 46 348 196'],
  frames: [
    { say: '第 1 个，[a:公司大小]。公司小，管理上的[a:额外开销]就少。', en: '[a:company size]: small → less **overhead**', draw: { a: box(12, 56, 160, 176, '小公司', 'a'), a0: tile(28, 90, 128, 32, '开会', 'a', W), b: box(188, 56, 160, 176, '大公司', 'dim'), ...each('k', seq(4), i => tile(204, 90 + i * 34, 128, 30, ['开会', '填表', '写报告', '等批准'][i], 'dim', { ...W, wait: i * 200 })) } },
    { say: '第 2 个，[b:客户]。是公司[b:里面]的，还是[a:外面]的？', en: '[b:internal] or [a:external] customers', draw: { c: box(12, 56, 212, 172, 'Raj 的公司', 'b'), r: disc(62, 146, 30, 'Raj', ''), g: arrow(130, 146, 98, 146, 'b'), i: disc(168, 146, 34, '财务部', 'b'), it: label(168, 204, '内部客户', 'b', BIG), e: disc(300, 146, 34, 'Siti', 'a'), et: label(300, 204, '外部客户', 'a', BIG) } },
    { say: '第 3 个，[l:组织文化]。是[ok:支持人]的，还是官僚的？', en: '[ok:supportive] or **bureaucratic**', draw: { a: box(12, 50, 160, 186, '支持人的', 'ok'), a0: tile(26, 88, 132, 44, '“我想学测试”', '', W), g0: arrow(92, 136, 92, 162, 'ok'), a1: tile(26, 168, 132, 44, '“好，去学吧”', 'ok', { ...W, wait: 250 }), b: box(188, 50, 160, 186, '官僚的', 'dim'), b0: tile(202, 88, 132, 44, '“我想学测试”', '', W), g1: arrow(268, 136, 268, 162, 'dim'), b1: tile(202, 168, 132, 44, '“先填 5 张表”', 'dim', { ...W, wait: 250 }) } },
    { say: '第 4 个，[a:软件大小]。系统大，可能要[a:好几个团队]。', en: '[a:software size]: large → **several teams**', draw: { s: tile(24, 64, 92, 46, '小系统', '', BIG), ga: arrow(70, 114, 70, 146, 'dim'), t: disc(70, 180, 28, '1 队', ''), l: line(140, 60, 140, 226, 'dim'), b: tile(160, 64, 186, 46, '大系统', 'a', BIG), ...each('g', seq(3), i => arrow(190 + i * 63, 114, 190 + i * 63, 146, 'a')), ...each('t', seq(3), i => disc(190 + i * 63, 180, 28, `${i + 1} 队`, 'a', { wait: i * 200 })) } },
    { say: '第 5 个，[b:软件类型]。它影响[b:记录]怎么做、怎么保存。', en: '[b:software type]: how you **keep records**', draw: { a: tile(14, 70, 130, 56, '管饭卡里的钱', 'b', W), g0: arrow(150, 98, 186, 98, 'b'), a1: tile(194, 62, 152, 72, '每次改动都记下\n存好几年', 'b', W), b: tile(14, 172, 130, 56, '食堂的小游戏', '', W), g1: arrow(150, 200, 186, 200, 'dim'), b1: tile(194, 164, 152, 72, '简单记几句', '', W) } },
    { say: '第 6 个，[ok:开发过程]。[ok:敏捷]用的是“轻量”的管理。', en: '**agile** → [ok:lightweight] management', draw: { a: box(12, 50, 160, 190, '计划驱动', 'dim'), ...each('k', seq(5), i => tile(32, 82 + i * 30, 120, 26, `文件 ${i + 1}`, 'dim', W)), b: box(188, 50, 160, 190, '敏捷', 'ok'), b0: tile(208, 202, 120, 26, '一张任务板', 'ok', W), t: label(268, 150, '很轻', 'ok', BIG) } },
    { say: '这 6 个是[l:因素]。和前面的 3 点“不同”，是两张清单。', en: '**6** [l:factors], not the **3** distinctions', draw: { ...each('f', seq(6), i => tile(10 + (i % 2) * 174, 26 + Math.floor(i / 2) * 52, 166, 44, `${FACT[i][0]}\n${FACT[i][1]}`, FACT[i][2], W)), l: line(10, 192, 350, 192, 'dim'), ...each('d', seq(3), i => tile(10 + i * 100, 208, 92, 36, ['看不见', '只做一次', '过程会变'][i], 'dim', W)), x: label(332, 231, '✕', 'bad', BIG) } },
  ],
  after: 6, at: { q06: 3 },
};

// ---- 风险管理是什么 ----
const DO3 = [['预料', 'anticipate', 'a'], ['弄清影响', 'understand', 'l'], ['想办法避开', 'avoid', 'ok']];
const do3 = on => ({ ...each('s', seq(3), i => tile(10 + i * 120, 36, 100, 44, `${DO3[i][0]}\n${DO3[i][1]}`, on === i ? DO3[i][2] : 'dim', W)), ...each('a', seq(2), i => arrow(113 + i * 120, 58, 127 + i * 120, 58, 'dim')) });
export const n05 = {
  cover: [2, '6 30 348 200'],
  frames: [
    { say: '软件开发，[b:本来就有]很多不确定的事。', en: '[b:inherent] **uncertainties**', draw: { u: disc(180, 150, 38, 'Raj', ''), ...each('q', seq(4), i => tile([10, 226, 10, 226][i], [64, 64, 194, 194][i], 124, 44, ['有人会生病吗？', '客户会改主意吗？', '部件好用吗？', '来得及吗？'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '要做 3 件事。先[a:预料]：可能出什么事？', en: '[a:anticipate] risks', draw: { ...do3(0), u: disc(56, 170, 34, 'Raj', ''), g: arrow(96, 170, 132, 170, 'a'), r: tile(140, 142, 200, 56, '中午打印机可能会坏', 'a', W) } },
    { say: '再弄清[l:影响]：真坏了，会怎么样？', en: 'understand their [l:impact]', draw: { ...do3(1), r: tile(10, 142, 98, 56, '打印机坏', 'dim', W), g0: arrow(112, 170, 128, 170, 'l'), m: tile(132, 142, 98, 56, '出不了小票', 'l', { ...W, wait: 200 }), g1: arrow(234, 170, 250, 170, 'l'), e: tile(254, 142, 98, 56, '排很长的队', 'l', { ...W, wait: 400 }) } },
    { say: '然后[ok:动手]，想办法避开它。', en: '[ok:take steps] to **avoid** them', draw: { ...do3(2), m: tile(24, 142, 140, 56, '每周保养一次', 'ok', W), g: arrow(170, 170, 206, 170, 'ok'), r: tile(214, 142, 126, 56, '打印机坏', 'dim', { cls: 'word dash' }), t: label(277, 226, '少碰到了', 'ok', BIG) } },
    { say: '影响看三个方面：[a:项目]、[b:产品]、[l:业务]。', en: 'the [a:project], the [b:product], the [l:business]', draw: { c: tile(10, 116, 104, 60, '出事了', 'bad', BIG), ...each('g', seq(3), i => arrow(120, 146, 188, 72 + i * 72, ['a', 'b', 'l'][i])), ...each('k', seq(3), i => tile(196, 46 + i * 72, 150, 52, ['项目\nproject', '产品\nproduct', '业务\nbusiness'][i], ['a', 'b', 'l'][i], { ...W, wait: i * 200 })) } },
    { say: '目标是让影响[ok:最小]，不是保证[bad:完全没有]风险。', en: '[ok:minimise], not **remove all risks**', draw: vote([['让影响最小\nminimise their effect', true], ['一点风险都没有\nremove all risks', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { q07: 0 },
};

// ---- 风险分类的两个角度 ----
const quit = tone => tile(10, 106, 128, 76, '懂数据库的\n只有 Wei，走了', tone, W);
export const n06 = {
  cover: [3, '6 32 348 222'],
  frames: [
    { say: '同一个风险：只有 Wei 懂数据库，Wei [bad:辞职了]。', en: 'one risk, **two** ways to classify it', draw: { b: box(12, 66, 210, 150, 'Raj 的小组', ''), d0: disc(62, 146, 32, 'Raj', ''), d1: disc(138, 146, 32, 'Aina', ''), d2: disc(300, 146, 36, 'Wei', 'bad', { from: { x: 186, y: 146 } }), t: label(300, 208, '辞职了', 'bad', BIG) } },
    { say: '角度 1：它[a:是哪一类]？是[a:人]的风险。', en: '[a:type of risk]: technical, organizational, **people**', draw: { c: quit(''), g: arrow(144, 144, 196, 198, 'a'), t: label(275, 42, '是哪一类？', 'a', BIG), ...each('k', seq(3), i => tile(204, 58 + i * 60, 142, 48, ['技术\ntechnical', '组织\norganizational', '人\npeople'][i], i === 2 ? 'a' : 'dim', W)) } },
    { say: '角度 2：它[b:影响了什么]？进度会拖，是[b:项目]风险。', en: '[b:what is affected]: **project**, product, business', draw: { c: quit(''), g: arrow(144, 144, 196, 86, 'b'), t: label(275, 42, '影响了什么？', 'b', BIG), ...each('k', seq(3), i => tile(204, 58 + i * 60, 142, 48, ['项目\nproject', '产品\nproduct', '业务\nbusiness'][i], i === 0 ? 'b' : 'dim', W)) } },
    { say: '两个答案[ok:都对]。看题目问的是哪个角度。', en: '**type**, or **what is affected**?', draw: { c: tile(90, 40, 180, 48, 'Wei 辞职了', '', W), g0: arrow(140, 92, 96, 126, 'a'), g1: arrow(220, 92, 264, 126, 'b'), q0: tile(16, 132, 150, 42, '是哪一类？', 'a', W), q1: tile(194, 132, 150, 42, '影响了什么？', 'b', W), ...each('d', seq(2), i => arrow(91 + i * 178, 178, 91 + i * 178, 198, ['a', 'b'][i])), a0: tile(16, 204, 150, 44, '人 people ✓', 'a', { ...W, wait: 200 }), a1: tile(194, 204, 150, 44, '项目 project ✓', 'b', { ...W, wait: 200 }) } },
    { say: '题目问 [a:type]，答“项目”就[bad:错了]：那是另一个角度。', en: 'asked for the [a:type of risk]', draw: { q: tile(60, 44, 240, 44, 'Which type of risk?', 'a', W), ...vote([['人\npeople', true], ['项目\nproject', false]], { y: 112, gap: 70, h: 54 }) } },
    { say: '两个角度，各有自己的词。', en: 'match the **words** to the question', draw: cue([['type of risk', '是哪一类', 'people, technical ...', 'a'], ['what is affected', '影响了什么', 'project, product, business', 'b']], { w: 128 }) },
  ],
  after: 5,
};

// ---- 风险识别 ----
export const n09 = {
  cover: [4, '6 40 348 206'],
  frames: [
    { say: '第 1 步，找出会造成[bad:大威胁]的风险。', en: 'risks that are a [bad:major threat]', draw: { ...each('k', seq(3), i => tile(14, 66 + i * 58, 116, 40, ['少了一支笔', '屏幕有点脏', '椅子不够'][i], 'dim', W)), b: tile(164, 78, 182, 118, '数据库太慢\n中午谁都点不了', 'bad', W), t: label(255, 226, '找的是这种', 'bad', BIG) } },
    { say: '威胁到谁？[a:过程]、[b:产品]，或者[l:公司]。', en: 'the [a:process], the [b:product], the [l:organisation]', draw: { c: tile(10, 112, 96, 60, '大威胁', 'bad', BIG), ...each('g', seq(3), i => arrow(112, 142, 176, 72 + i * 72, ['a', 'b', 'l'][i])), ...each('k', seq(3), i => tile(184, 46 + i * 72, 162, 52, ['过程\nprocess', '产品\nproduct', '公司\norganisation'][i], ['a', 'b', 'l'][i], { ...W, wait: i * 200 })) } },
    { say: '可以[a:团队一起]想。', en: 'a [a:team activity]', draw: { ...each('u', seq(3), i => disc(42, 72 + i * 72, 28, ['Raj', 'Wei', 'Aina'][i], 'a')), ...each('g', seq(3), i => arrow(76, 72 + i * 72, 114, 72 + i * 72, 'a')), l: box(122, 30, 224, 230, '风险清单', ''), ...each('k', seq(3), i => tile(136, 62 + i * 62, 196, 46, ['数据库可能太慢', '可能有人生病', '客户可能改主意'][i], 'a', { ...W, wait: i * 250 })) } },
    { say: '也可以靠[b:经理自己的经验]。', en: "the [b:manager's experience]", draw: { u: disc(50, 146, 36, '经理', 'b'), ...each('k', seq(2), i => tile(104, 84 + i * 74, 110, 50, ['去年：\n数据库太慢', '前年：\n有人生病'][i], 'dim', W)), ...each('g', seq(2), i => arrow(218, 109 + i * 74, 242, [136, 156][i], 'b')), n: tile(248, 112, 104, 68, '这次\n也要小心', 'b', { ...W, wait: 300 }) } },
    { say: '从一张[ok:常见风险的清单]开始查。', en: 'a [ok:checklist] of **common risks**', draw: { b: box(60, 40, 240, 206, '常见的风险', 'ok'), ...each('k', seq(4), i => tile(76, 72 + i * 42, 166, 34, ['有人生病？', '需求会改？', '部件有毛病？', '时间估少了？'][i], '', W)), ...each('v', seq(4), i => label(272, 94 + i * 42, '✓', 'ok', { ...BIG, wait: i * 250 })) } },
    { say: '清单只是[ok:起点]。查完了，还要接着想。', en: 'only a [ok:starting point]', draw: { a: tile(14, 112, 106, 64, '查清单', 'ok', BIG), at: label(67, 204, '起点', 'ok', BIG), g0: arrow(126, 144, 150, 144, 'dim'), b: tile(156, 112, 106, 64, '接着想', 'a', { ...BIG, wait: 200 }), g1: arrow(268, 144, 290, 144, 'dim'), c: disc(320, 144, 26, '完', 'dim'), x: arrow(67, 104, 314, 104, 'bad', { wait: 500 }), xt: label(190, 86, '查完清单就算完 ✕', 'bad', { ...BIG, wait: 500 }) } },
  ],
  after: 5,
};

// ---- 风险分析：两样分几级 ----
const P5 = [['很低', 'very low'], ['低', 'low'], ['中等', 'moderate'], ['高', 'high'], ['很高', 'very high']];
const C4 = [['灾难性', 'catastrophic', 'bad'], ['严重', 'serious', 'b'], ['可以忍受', 'tolerable', 'l'], ['不要紧', 'insignificant', 'ok']];
export const n11 = {
  cover: [1, '6 60 350 190'],
  frames: [
    { say: '第 2 步，每个风险评两样：[a:多可能]，[b:多严重]。', en: '[a:probability] and [b:consequences]', draw: { r: tile(90, 48, 180, 50, '数据库可能太慢', 'bad', W), g0: arrow(140, 102, 100, 138, 'a'), g1: arrow(220, 102, 260, 138, 'b'), a: tile(20, 146, 150, 64, '多可能发生？\nprobability', 'a', W), b: tile(190, 146, 150, 64, '发生了多严重？\nconsequences', 'b', W), at: label(95, 236, '分 5 级', 'a', BIG), bt: label(265, 236, '分 4 级', 'b', BIG) } },
    { say: '[a:概率]分 5 级，从[a:很低]到[a:很高]。', en: 'from **very low** through **moderate** to **very high**', draw: { ...each('h', seq(5), i => tile(12 + i * 68, 172 - i * 28, 62, 40 + i * 28, P5[i][0], 'a', { ...W, wait: i * 180 })), ...each('t', seq(5), i => label(43 + i * 68, 234, P5[i][1], 'a')) } },
    { say: '[b:后果]分 4 级，最重的是[bad:灾难性]。', en: '**4** levels, from the most serious', draw: { ...each('c', seq(4), i => tile(10 + i * 87, 72 + i * 30, 78, 140 - i * 30, C4[i][0], C4[i][2], { ...W, wait: i * 200 })), ...each('t', seq(4), i => label(49 + i * 87, 234, C4[i][1], C4[i][2])) } },
    { say: '[l:tolerable] 可以忍受，比 [ok:insignificant] 不要紧[l:重一点]。', en: '[l:tolerable] is **worse** than [ok:insignificant]', draw: { a: tile(40, 104, 120, 96, '小票慢 5 秒\n忍一忍', 'l', W), b: tile(200, 156, 120, 44, '字的颜色淡', 'ok', W), l: line(24, 201, 336, 201, 'dim'), at: label(100, 226, 'tolerable', 'l'), bt: label(260, 226, 'insignificant', 'ok'), t: label(100, 88, '重一点', 'l', BIG) } },
    { say: '从重到轻，顺序要记住。', en: 'from the **most** serious to the **least**', draw: { ...each('c', seq(4), i => tile(16, 32 + i * 56, 136, 44, `${C4[i][0]}\n${C4[i][1]}`, C4[i][2], W)), ...each('g', seq(3), i => arrow(84, 77 + i * 56, 84, 87 + i * 56, 'dim')), ...each('e', seq(4), i => text(168, 60 + i * 56, ['整个系统没了', '中午一小时点不了餐', '小票慢 5 秒', '字的颜色淡一点'][i], C4[i][2], BIG)) } },
  ],
  after: 4,
};

// ---- 风险矩阵 ----
const MROW = [['必然', 'certain'], ['中等', 'moderate'], ['少见', 'rare']], MCOL = ['后果很轻', '灾难性'], MV = [['High', 'Extreme'], ['Low', 'Extreme'], ['Low', 'High']], MT = { Low: 'ok', High: 'b', Extreme: 'bad' };
const matrix = (tr, tc, tv, more) => ({ ...each('mc', seq(2), c => tile(126 + c * 112, 44, 104, 34, MCOL[c], tc(c), W)), ...each('mr', seq(3), r => tile(14, 86 + r * 54, 104, 46, MROW[r].join('\n'), tr(r), W)), ...each('mv', seq(6), k => { const r = Math.floor(k / 2), c = k % 2, on = tv(r, c); return tile(126 + c * 112, 86 + r * 54, 104, 46, on === null ? '' : MV[r][c], on === null ? 'dim' : on || MT[MV[r][c]], W); }), ...more });
const NONE = () => null, DIM = () => 'dim', FULL = () => '';
export const n12 = {
  cover: [3, '8 38 346 216'],
  frames: [
    { say: '竖着看[a:可能性]：越往上，越可能发生。', en: '[a:rare] → [a:moderate] → [a:certain]', draw: matrix(() => 'a', DIM, NONE, { g: arrow(350, 240, 350, 92, 'a') }) },
    { say: '横着看[b:后果]：越往右，越严重。', en: 'the [b:consequences] get worse to the right', draw: matrix(DIM, () => 'b', NONE, { g: arrow(130, 30, 338, 30, 'b') }) },
    { say: '两样[l:交叉]的那一格，就是风险等级。', en: '**moderate** + **catastrophic** → [bad:Extreme]', draw: matrix(r => (r === 1 ? 'a' : 'dim'), c => (c === 1 ? 'b' : 'dim'), (r, c) => (r === 1 && c === 1 ? '' : null)) },
    { say: '越往[bad:右]、越往[bad:上]，越危险。', en: '[ok:Low] → [b:High] → [bad:Extreme]', draw: matrix(FULL, FULL, FULL, { n: label(180, 268, '整张表是 5 × 5，这里只画了两头', 'dim') }) },
    { say: '[a:很少发生]，不等于不用管。碰上灾难性，还是 [b:High]。', en: '[a:rare] + [b:catastrophic] → [b:High]', draw: matrix(r => (r === 2 ? 'a' : 'dim'), c => (c === 1 ? 'b' : 'dim'), (r, c) => (r === 2 && c === 1 ? '' : null), { n: label(180, 268, '比如：食堂被水淹了，几十年才一次', 'b') }) },
    { say: '分析完，按[bad:后果]从重到轻排，先管重的。', en: 'the most serious **effects** first', draw: { ...each('k', seq(3), i => tile(56, 58 + i * 64, 184, 48, ['食堂被水淹了', '数据库太慢', '字的颜色淡'][i], ['bad', 'b', 'ok'][i], { ...W, from: { x: 56, y: [186, 58, 122][i] } })), ...each('n', seq(3), i => disc(30, 82 + i * 64, 14, `${i + 1}`, ['bad', 'b', 'ok'][i])), ...each('t', seq(3), i => text(254, 87 + i * 64, ['灾难性', '严重', '不要紧'][i], ['bad', 'b', 'ok'][i], BIG)) } },
  ],
  after: 3, at: { q15: 4 },
};

// ---- 什么风险配什么办法 ----
export const n14 = {
  cover: [1, '6 24 348 216'],
  frames: [
    { say: '公司没钱、要重组：写一份[a:说明]，给[a:高层]看。', en: 'a [a:briefing document] for **senior management**', draw: { r: tile(60, 38, 240, 38, '公司没钱了，可能要重组', 'bad', W), u: disc(44, 160, 32, 'Raj', ''), g0: arrow(82, 160, 104, 160, 'a'), d: box(112, 104, 136, 116, '说明', 'a'), d0: tile(122, 134, 116, 34, '这个项目很重要', 'a', W), d1: tile(122, 176, 116, 34, '能帮公司省钱', 'a', W), g1: arrow(254, 160, 276, 160, 'a'), h: disc(314, 160, 34, '高层', 'l') } },
    { say: '有人生病：让大家的工作[b:有重叠]，互相懂。', en: 'more [b:overlap] of work', draw: { r: tile(60, 30, 240, 36, 'Wei 可能会生病', 'bad', W), a: box(12, 84, 222, 150, 'Raj 懂的', 'a'), b: box(126, 84, 222, 150, '', 'l'), bt: label(310, 104, 'Wei 懂的', 'l'), k0: tile(24, 140, 92, 52, '订单', 'a', W), k1: tile(134, 140, 92, 52, '付款', 'b', BIG), k2: tile(244, 140, 92, 52, '厨房', 'l', W), t: label(180, 254, 'Wei 病了，付款这块 Raj 能顶上', 'b') } },
    { say: '[b:重叠]是都懂同一块，不是在做[bad:重复]的工。', en: '[b:overlap]: two people **understand** the same part', draw: vote([['两个人都懂付款这一块\noverlap', true], ['两个人各写一遍付款', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '部件有毛病：换成[l:可靠的、现成的]部件。', en: '[l:buy in] components of **known reliability**', draw: { s: box(12, 60, 196, 170, '点餐系统', ''), k0: tile(28, 94, 164, 44, '订单', 'dim', W), k1: tile(28, 160, 164, 48, '付款：买来的，靠得住', 'l', { ...W, from: { x: 200, y: 160 }, wait: 200 }), o: tile(238, 84, 110, 48, '付款：老出错', 'bad', { ...W, from: { x: 28, y: 160 } }), t: label(293, 158, '换下来', 'bad', BIG) } },
    { say: '需求会改：做到[a:可追溯]，再加[a:信息隐藏]。', en: '[a:traceability] and [a:information hiding]', draw: { ...each('q', seq(3), i => tile(12, 66 + i * 58, 110, 44, ['需求 1', '需求 2 改了', '需求 3'][i], i === 1 ? 'a' : 'dim', W)), ...each('g', seq(3), i => arrow(128, 88 + i * 58, 196, 88 + i * 58, i === 1 ? 'a' : 'dim')), ...each('p', seq(3), i => tile(204, 66 + i * 58, 110, 44, ['订单', '付款', '厨房'][i], i === 1 ? 'a' : 'dim', W)), t: label(162, 50, '查得到', 'a', BIG), n: label(180, 262, '只改付款里面，别的不用动', 'a', BIG) } },
    { say: '招不到人、时间估少了：[ok:提醒客户]，[ok:买现成的]。', en: '[ok:warn the customer]; [ok:buy in] components', draw: { r: tile(50, 36, 260, 38, '招不到人，时间也估少了', 'bad', W), a: disc(42, 126, 28, 'Raj', ''), m: tile(84, 104, 180, 44, '“可能会晚两个星期”', 'ok', W), g: arrow(268, 126, 288, 126, 'ok'), b: disc(320, 126, 28, 'Siti', 'b'), k0: tile(14, 190, 150, 48, '订单：自己写', '', W), k1: tile(196, 190, 150, 48, '付款：买现成的', 'ok', { ...W, wait: 300 }) } },
    { say: '什么风险，配什么办法。', en: 'match the **risk** to the strategy', draw: cue([['restructuring', '给高层写说明', 'a briefing document', 'a'], ['staff illness', '工作有重叠', 'more overlap', 'b'], ['defective\ncomponents', '买可靠的部件', 'known reliability', 'l'], ['requirements\nchanges', '可追溯、信息隐藏', 'traceability', 'a'], ['recruitment\nproblems', '提醒客户，买现成的', 'warn the customer', 'ok']], { w: 124 }) },
  ],
  after: 6, at: { q18: 0 },
};

// ---- 风险监控 ----
export const n15 = {
  cover: [1, '30 28 300 188'],
  frames: [
    { say: '第 4 步，[a:定期]回头看，每个风险变了没有。', en: 'check [a:regularly]', draw: { l: line(30, 170, 330, 170, 'dim'), ...each('d', seq(4), i => disc(54 + i * 84, 170, 24, `${i + 1}`, 'a', { wait: i * 250 })), ...each('t', seq(4), i => label(54 + i * 84, 214, `第 ${i + 1} 周`, '', BIG)), r: tile(90, 66, 180, 50, '打印机可能会坏', 'bad', W), ...each('g', seq(4), i => arrow(120 + i * 40, 120, 62 + i * 79, 144, 'dim')) } },
    { say: '第一样：变得[a:更可能]，还是更不可能了？', en: '[a:more or less probable]', draw: { r: tile(90, 34, 180, 40, '打印机可能会坏', 'bad', W), a: tile(70, 164, 70, 46, '', 'dim', W), g: arrow(152, 170, 208, 140, 'a'), b: tile(220, 104, 70, 106, '', 'a', { ...W, wait: 300 }), l: line(40, 211, 320, 211, 'dim'), at: label(105, 236, '上个月：低', 'dim', BIG), bt: label(255, 236, '现在：高', 'a', BIG) } },
    { say: '第二样：它的[b:影响]变了没有？', en: 'the [b:effects] **have changed**', draw: { ...each('n', seq(2), i => text(16, [98, 198][i], ['以前', '现在'][i], '', BIG)), a0: tile(64, 66, 80, 56, '打印机 1', 'bad', W), a1: tile(154, 66, 80, 56, '打印机 2', 'ok', W), at: label(300, 98, '还能用', 'ok', BIG), b0: tile(64, 166, 80, 56, '打印机 1', 'bad', W), b1: tile(154, 166, 80, 56, '借走了', 'dim', { cls: 'word dash' }), bt: label(300, 198, '全停了', 'b', { ...BIG, wait: 300 }) } },
    { say: '每个[l:关键]的风险，都拿到[l:进度会议]上讨论。', en: '[l:key risks] at **management progress meetings**', draw: { t: box(60, 92, 240, 100, '进度会议', 'l'), k: tile(84, 124, 192, 48, '关键风险：打印机', 'l', W), ...each('u', seq(4), i => disc([90, 270, 90, 270][i], [58, 58, 226, 226][i], 26, ['经理', 'Raj', 'Wei', 'Siti'][i], '')) } },
    { say: '两样都要看。只看一样，[bad:不完整]。', en: '**probability** [ok:and] **effects**', draw: vote([['可能性 + 影响\nprobability and effects', true], ['只看可能性\nprobability', false], ['只看影响\neffects', false]], { y: 48, gap: 70, h: 54 }) },
  ],
  after: 4,
};

// ---- 风险快来了的信号 ----
export const n16 = {
  cover: [2, '6 60 348 170'],
  frames: [
    { say: '约好的日子，[a:老是赶不上]：是[a:估计]的风险。', en: 'agreed schedule **not met** → [a:Estimation]', draw: { l: line(210, 50, 210, 216, 'dim'), lt: label(210, 236, '约好的日子', '', BIG), ...each('n', seq(3), i => text(12, 86 + i * 56, ['订单', '付款', '厨房'][i], '', BIG)), ...each('k', seq(3), i => tile(56, 62 + i * 56, 154, 38, '', 'dim', W)), ...each('z', seq(3), i => tile(210, 62 + i * 56, [60, 90, 120][i], 38, ['晚 2 天', '晚 3 天', '晚 4 天'][i], 'a', { ...W, wait: i * 250 })) } },
    { say: '公司里[b:有传言]，高层没有行动：是[b:组织]的风险。', en: '**gossip**, no action → [b:Organizational]', draw: { h: tile(110, 40, 140, 46, '高层：没有行动', 'dim', W), u0: disc(44, 178, 30, 'Raj', ''), u1: disc(316, 178, 30, 'Wei', ''), k0: tile(84, 128, 150, 40, '“听说部门要合并？”', 'b', W), k1: tile(126, 188, 150, 40, '“我也听说了……”', 'b', { ...W, wait: 300 }) } },
    { say: '[l:士气低]，走的人多：是[l:人]的风险。', en: 'poor **morale**, high **turnover** → [l:People]', draw: { b: box(12, 66, 214, 158, '小组', ''), ...each('u', seq(2), i => disc(64 + i * 100, 146, 32, ['Raj', 'Aina'][i], '')), t0: label(119, 206, '没什么劲', 'l', BIG), ...each('o', seq(2), i => disc(306, 108 + i * 80, 30, ['Wei', '小林'][i], 'l', { from: { x: 160, y: 146 }, wait: i * 250 })), t1: label(306, 250, '走了', 'l', BIG) } },
    { say: '[a:改动请求]很多，客户抱怨：是[a:需求]的风险。', en: '**change requests**, **complaints** → [a:Requirements]', draw: { u: disc(46, 146, 34, 'Siti', 'a'), t: label(52, 212, '“怎么还没好？”', 'a'), ...each('k', seq(4), i => tile(110 + i * 14, 52 + i * 46, 178, 38, ['改动 1：加退款', '改动 2：换颜色', '改动 3：加英文', '改动 4：又改回来'][i], 'a', { ...W, wait: i * 250 })) } },
    { say: '硬件、支持软件[b:迟到]：是[b:技术]的风险。', en: '**late delivery** of hardware → [b:Technology]', draw: { ...each('n', seq(2), i => text(12, 106 + i * 82, ['打印机', '数据库'][i], '', BIG)), ...each('a', seq(2), i => tile(74, 78 + i * 82, 104, 48, ['说好 1 号到', '说好 5 号到'][i], 'dim', W)), ...each('g', seq(2), i => arrow(184, 102 + i * 82, 214, 102 + i * 82, 'b')), ...each('b', seq(2), i => tile(222, 78 + i * 82, 126, 48, ['12 号还没到', '20 号还没到'][i], 'b', { ...W, wait: i * 250 })) } },
    { say: '大家[ok:不想用]那些工具：是[ok:工具]的风险。', en: '**do not want to use** them → [ok:Tools]', draw: { t: tile(120, 58, 120, 54, '画图工具', 'ok', BIG), ...each('u', seq(3), i => disc(70 + i * 110, 206, 30, ['Raj', 'Wei', 'Aina'][i], '')), ...each('k', seq(3), i => label(70 + i * 110, 160, ['“太慢”', '“难用”', '“不想开”'][i], 'ok', { ...BIG, wait: i * 200 })), ...each('g', seq(3), i => arrow([84, 180, 276][i], 142, [128, 180, 232][i], 118, 'dim')) } },
    { say: '[l:turnover] 是人员流动，[l:morale] 是士气，不是 moral。', en: '[l:staff turnover], [l:morale]', draw: { a: box(10, 50, 164, 180, 'turnover', 'l'), a0: disc(48, 110, 24, '走', 'bad'), a1: disc(134, 110, 24, '走', 'bad'), a2: disc(92, 170, 24, '新来', 'ok'), at: label(92, 220, '很多人走，又来新人', 'l'), b: tile(192, 66, 156, 54, 'morale\n士气 ✓', 'l', W), c: tile(192, 160, 156, 54, 'moral\n道德 ✕', 'dim', W) } },
    { say: '看到什么信号，是哪一类。', en: 'match the **sign** to the type', draw: cue([['schedule not met', '估计', 'Estimation', 'a'], ['gossip', '组织', 'Organizational', 'b'], ['staff turnover', '人', 'People', 'l'], ['change requests', '需求', 'Requirements', 'a'], ['late hardware', '技术', 'Technology', 'b'], ['unwanted tools', '工具', 'Tools', 'ok']], { w: 130 }) },
  ],
  after: 7, at: { 'q20.0': 2, 'q20.1': 0 },
};
