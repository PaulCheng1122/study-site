// 第 10 章 ①：项目管理和风险。例子：Raj 和 Wei 给食堂做点餐系统，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue } from './parts.js';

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
