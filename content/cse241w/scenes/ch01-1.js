// 第 1 章 ①：软件工程是什么
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, versus, item, vote } from './parts.js';

// ---- 软件工程是什么 ----
const PARTS = [['写规格', 'specification'], ['设计、写代码', 'development'], ['测试', 'testing'], ['维护', 'maintenance']];
export const n01 = {
  cover: [6, '6 30 348 236'],
  frames: [
    { say: 'Raj 要做点餐系统。他要做的事，[bad:不只是写代码]。', en: 'not [bad:only] writing code', draw: { u: disc(50, 148, 36, 'Raj', ''), g: arrow(92, 148, 126, 148, 'dim'), p: box(134, 40, 212, 216, '做一个点餐系统', ''), c: tile(150, 76, 180, 44, '写代码', 'a', BIG), ...each('k', seq(2), i => tile(150, 132 + i * 56, 180, 44, '还有别的？', 'dim', { cls: 'word dash', wait: 200 + i * 200 })) } },
    { say: '它是一门[a:工程学科]：用合适的[a:理论和方法]解决问题。', en: 'an [a:engineering discipline]: **theories and methods**', draw: { q: tile(14, 112, 98, 72, '中午排队\n太长', 'bad', W), g: arrow(118, 148, 136, 148, 'dim'), m: box(142, 78, 100, 140, '方法', 'a'), ...each('k', seq(2), i => tile(152, 112 + i * 50, 80, 42, ['先问清楚', '再设计'][i], 'a', W)), ga: arrow(248, 148, 266, 148, 'dim'), s: tile(272, 112, 78, 72, '点餐系统', 'ok', W) } },
    { say: '还要顾到[b:组织]和[b:钱]的限制。', en: '**organizational** and **financial** [b:constraints]', draw: { s: tile(120, 112, 120, 72, '点餐系统', '', BIG), a: tile(14, 38, 150, 48, '食堂开学前要用', 'b', W), b: tile(196, 38, 150, 48, '只有 RM 9000', 'b', W), ga: arrow(104, 88, 150, 108, 'b'), gb: arrow(256, 88, 210, 108, 'b'), t: label(180, 222, '不能想怎么做就怎么做', 'b', BIG) } },
    { say: '从最早写[l:规格]，到用了以后的[l:维护]，都要管。', en: 'from early [l:specification] to [l:maintenance]', draw: { l: line(40, 38, 40, 262, 'dim'), ...each('d', seq(4), i => disc(40, 62 + i * 58, 9, '', i % 3 ? '' : 'l')), ...each('k', seq(4), i => tile(66, 40 + i * 58, 140, 44, PARTS[i][0], i % 3 ? '' : 'l', { ...BIG, wait: i * 200 })), ...each('t', seq(4), i => text(218, 62 + i * 58, PARTS[i][1], i % 3 ? 'dim' : 'l')) } },
    { say: '[ok:管项目]也算：排进度、算钱、分工。', en: '[ok:project management]', draw: { u: disc(50, 148, 36, 'Raj', 'ok'), ...each('g', seq(3), i => arrow(90, 148, 136, 84 + i * 64, 'dim')), ...each('k', seq(3), i => tile(144, 60 + i * 64, 196, 48, ['12 周做完', '最多花 RM 9000', '付款那块给 Wei'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '做[ok:工具]、想[ok:方法]，也算。', en: 'developing [ok:tools and methods]', draw: { u: disc(50, 148, 36, 'Wei', 'ok'), ...each('g', seq(2), i => arrow(90, 148, 136, 104 + i * 88, 'dim')), ...each('k', seq(2), i => tile(144, 70 + i * 88, 196, 66, ['自动测试的小程序\ntool', '大家一起查代码的办法\nmethod'][i], 'ok', { ...W, wait: i * 250 })) } },
    { say: '合起来：软件生产的[l:所有方面]。', en: '[l:all aspects] of software production', draw: { p: box(10, 36, 340, 226, '软件工程', 'l'), ...each('k', seq(4), i => tile(24 + (i % 2) * 160, 72 + Math.floor(i / 2) * 58, 152, 48, PARTS[i][0], 'a', W)), m: tile(24, 194, 152, 50, '管项目', 'ok', W), t: tile(184, 194, 152, 50, '工具和方法', 'ok', W) } },
    { say: '看到 [bad:only]，先怀疑。', en: '**all aspects**, not [bad:only] the technical process', draw: vote([['软件生产的所有方面\nall aspects', true], ['只有写代码\nonly coding', false], ['只有技术上的工作\nonly technical work', false]]) },
  ],
  after: 6, at: { 'q01.0': 7, 'q01.1': 4, q02: 1 },
};

// ---- 4 项活动 ----
const ACT = [['规格', 'specification', '定要做什么'], ['开发', 'development', '设计、写程序'], ['确认', 'validation', '查是不是客户要的'], ['演化', 'evolution', '跟着需要改']];
export const n05 = {
  cover: [0, '6 26 348 246'],
  frames: [
    { say: '不管做什么软件，都有这 [l:4 项活动]。', en: 'four [l:fundamental activities]', draw: { ...each('k', seq(4), i => tile(20, 32 + i * 62, 150, 48, `${ACT[i][0]}\n${ACT[i][1]}`, 'l', { ...W, wait: i * 200 })), ...each('g', seq(3), i => arrow(95, 81 + i * 62, 95, 92 + i * 62, 'dim')), ...each('t', seq(4), i => text(190, 56 + i * 62, ACT[i][2], '', BIG)) } },
    { say: '第一项，[a:规格]：[a:客户和工程师]一起定做什么、有什么限制。', en: '[a:specification]: **customers and engineers**, **constraints**', draw: { a: disc(46, 100, 34, 'Siti', 'b'), b: disc(46, 200, 34, 'Raj', ''), at: label(46, 150, '一起定', 'dim'), ga: arrow(86, 104, 118, 122, 'dim'), gb: arrow(86, 196, 118, 178, 'dim'), p: box(126, 46, 220, 206, '规格', 'a'), ...each('k', seq(3), i => tile(140, 80 + i * 54, 192, 44, ['能点餐', '能付款', '限制：要能 500 人一起用'][i], i === 2 ? 'b' : 'a', { ...W, wait: i * 200 })) } },
    { say: '第二项，[b:开发]：先[b:设计]，再[b:写程序]。', en: '[b:development]: **designed and programmed**', draw: { p: tile(8, 118, 84, 60, '规格', 'dim', BIG), g: arrow(98, 148, 116, 148, 'dim'), a: tile(122, 118, 96, 60, '设计图', 'b', BIG), ga: arrow(224, 148, 242, 148, 'b'), b: tile(248, 118, 102, 60, '程序', 'b', { ...BIG, wait: 300 }), at: label(170, 206, 'design', 'b'), bt: label(299, 206, 'program', 'b') } },
    { say: '第三项，[ok:确认]：查一查，是不是[ok:客户要的]。', en: '[ok:validation]: **checked** against what the customer **requires**', draw: { s: tile(14, 96, 100, 104, '点餐系统', '', BIG), g: arrow(120, 148, 148, 148, 'dim'), ...each('k', seq(3), i => tile(156, 58 + i * 64, 144, 48, ['能点餐', '能付款', '500 人一起用'][i], 'ok', W)), ...each('m', seq(3), i => label(326, 87 + i * 64, '✓', 'ok', { ...BIG, wait: 200 + i * 250 })), t: label(64, 236, 'Siti 来看', 'ok', BIG) } },
    { say: '第四项，[l:演化]：要求变了，软件[l:跟着改]。', en: '[l:evolution]: **modified** as requirements **change**', draw: { q: tile(90, 34, 180, 48, '学生想送到宿舍', 'bad', BIG), g: arrow(180, 86, 180, 112, 'dim'), a: box(14, 122, 140, 124, '第 1 版', ''), a0: tile(28, 158, 112, 34, '点餐、付款', '', W), ga: arrow(160, 184, 198, 184, 'l'), b: box(206, 122, 140, 124, '第 2 版', 'l'), b0: tile(220, 158, 112, 34, '点餐、付款', '', W), b1: tile(220, 200, 112, 34, '送餐', 'l', { ...W, wait: 400 }) } },
    { say: '客户和工程师在说话，也[bad:别选访谈]。它不是 4 项活动之一。', en: 'an [bad:interview] is a way to work, not one of the four', draw: vote([['规格\nspecification', true], ['访谈\ninterview', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '看词认活动。', en: 'match the **words**', draw: cue([['define,\nconstraints', '规格', 'specification', 'a'], ['design,\nprogram', '开发', 'development', 'b'], ['checked,\ncustomer requires', '确认', 'validation', 'ok'], ['modified,\nchanging', '演化', 'evolution', 'l']]) },
  ],
  after: 6, at: { 'q06.0': 5, 'q06.1': 4, 'q06.2': 3, q07: 0 },
};

// ---- 三个大难题 ----
export const n07 = {
  cover: [4, '6 40 348 214'],
  frames: [
    { say: '难题一：[a:种类越来越多]。手机、平板、大屏，都要能用。', en: 'increasing [a:diversity]', draw: { s: tile(14, 112, 112, 72, '点餐系统', '', BIG), ...each('g', seq(4), i => arrow(132, 148, 200, 62 + i * 58, 'dim')), ...each('k', seq(4), i => tile(208, 40 + i * 58, 138, 44, ['手机', '平板', '门口的大屏', '厨房的打印机'][i], 'a', { ...BIG, wait: i * 200 })) } },
    { say: '难题二：[b:交付时间缩短]，客户越来越急。', en: '[b:reduced delivery times]', draw: { t0: text(14, 82, '以前', 'dim', BIG), a: tile(14, 98, 330, 44, '6 个月', 'dim', W), t1: text(14, 178, '现在', 'b', BIG), b: tile(14, 194, 120, 44, '2 个月', 'b', { ...W, from: { w: 330 } }), g: arrow(340, 216, 146, 216, 'b') } },
    { say: '难题三：要做出[ok:让人信得过]的软件。', en: '[ok:trustworthy] software', draw: { ...pair('信不过', '信得过', 'bad', 'ok', { y: 40, h: 208 }), a: tile(24, 78, 134, 50, '饭 RM 5', '', W), a1: tile(24, 138, 134, 50, '扣了 RM 50', 'bad', W), at: label(91, 224, '没人敢用', 'bad', BIG), b: tile(202, 78, 134, 50, '饭 RM 5', '', W), b1: tile(202, 138, 134, 50, '扣了 RM 5', 'ok', W), bt: label(269, 224, '放心用', 'ok', BIG) } },
    { say: '别看反：时间是[ok:更短]，种类是[ok:更多]。', en: '**reduced** times, **increasing** diversity', draw: vote([['交付时间更短\nreduced', true], ['交付时间更长\nlonger', false], ['设备种类更少\nless diversity', false]]) },
    { say: '三个一起来，所以难。', en: '**diversity**, **delivery times**, **trust**', draw: { u: disc(56, 148, 40, 'Raj', ''), ...each('g', seq(3), i => arrow(136, 72 + i * 76, 102, 124 + i * 24, ['a', 'b', 'ok'][i])), ...each('k', seq(3), i => tile(144, 46 + i * 76, 202, 54, ['种类越来越多\ndiversity', '时间越来越短\nreduced delivery times', '还要信得过\ntrustworthy'][i], ['a', 'b', 'ok'][i], { ...W, wait: i * 200 })) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['many kinds', '越来越多样', 'diversity', 'a'], ['sooner, shorter', '交付时间缩短', 'reduced delivery times', 'b'], ['rely on it', '信得过', 'trustworthy', 'ok']]) },
  ],
  after: 4, at: { 'q09.0': 3, 'q09.1': 0, q10: 2 },
};

// ---- 影响软件的 4 个大问题 ----
export const n09 = {
  cover: [3, '6 60 348 190'],
  frames: [
    { say: '第一个，[a:异构性]：设备[a:种类不一样]，还要连在一起用。', en: '[a:heterogeneity]: **different types** of computers and phones', draw: { n: tile(120, 120, 120, 56, '网络', 'dim', BIG), a: tile(14, 44, 116, 50, '旧电脑', 'a', BIG), b: tile(232, 44, 114, 50, '新手机', 'a', BIG), c: tile(14, 204, 116, 50, '平板', 'a', BIG), d: tile(232, 204, 114, 50, '智能手表', 'a', BIG), ga: line(100, 96, 136, 118, 'a'), gb: line(262, 96, 226, 118, 'a'), gc: line(100, 202, 136, 178, 'a'), gd: line(262, 202, 226, 178, 'a') } },
    { say: '第二个，[b:商业和社会的变化]：外面变得快，软件要赶上。', en: 'business and social [b:change]', draw: { h0: text(14, 58, '大家怎么付钱', '', BIG), ...each('k', seq(3), i => tile(14 + i * 116, 76, 100, 50, ['现金', '刷卡', '扫码'][i], i === 2 ? 'b' : 'dim', { ...BIG, wait: i * 250 })), h1: text(14, 172, '点餐系统', '', BIG), ...each('v', seq(2), i => tile(14 + i * 170, 190, 154, 56, ['改旧的软件', '很快做出新的'][i], 'b', { ...BIG, wait: 700 + i * 200 })) } },
    { say: '第三个，[ok:安全和信任]：到处都靠软件，要[ok:信得过]。', en: '[ok:security and trust]', draw: { ...each('k', seq(3), i => tile(14, 58 + i * 62, 130, 48, ['付钱', '看病', '坐车'][i], '', BIG)), ...each('g', seq(3), i => arrow(150, 82 + i * 62, 208, 124 + i * 20, 'dim')), s: tile(216, 104, 130, 80, '软件', 'ok', BIG), t: label(281, 222, '信得过吗？', 'ok', BIG) } },
    { say: '第四个，[l:规模]：从[l:很小]的，到[l:全球]用的。', en: '[l:scale]: tiny embedded → Internet-scale', draw: { a: disc(40, 150, 14, '', 'l'), b: disc(134, 150, 34, '', 'l', { wait: 200 }), c: disc(270, 150, 76, '云系统', 'l', { wait: 400 }), at: label(44, 204, '手表里的', '', BIG), bt: label(134, 218, '一个食堂', '', BIG), ct: label(270, 252, '全球都用', '', BIG) } },
    { say: '最容易混的两个：[a:种类]不一样，还是[l:大小]不一样。', en: '[a:heterogeneity] = types; [l:scale] = size', draw: { ...pair('种类', '大小', 'a', 'l', { y: 40, h: 212 }), ...each('k', seq(3), i => tile(28, 76 + i * 46, 126, 38, ['电脑', '手机', '手表'][i], 'a', W)), at: label(91, 236, 'heterogeneity', 'a'), s0: disc(212, 146, 9, '', 'l'), s1: disc(246, 146, 18, '', 'l'), s2: disc(306, 146, 32, '', 'l'), bt: label(269, 236, 'scale', 'l') } },
    { say: '合起来是这 4 个。', en: 'four **general issues**', draw: { ...item(0, '种类不一样', 'heterogeneity', 'a'), ...item(1, '商业和社会的变化', 'business and social change', 'b'), ...item(2, '安全和信任', 'security and trust', 'ok'), ...item(3, '有大有小', 'scale', 'l') } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['different types', '异构性', 'heterogeneity', 'a'], ['changes quickly', '商业和社会变化', 'business and social', 'b'], ['trust', '安全和信任', 'security and trust', 'ok'], ['tiny → global', '规模', 'scale', 'l']], { w: 130 }) },
  ],
  after: 5, at: { 'q12.0': 0, 'q12.1': 3, 'q12.2': 1, q13: 0 },
};

// ---- 通用产品和定制产品 ----
export const n12 = {
  cover: [0, '6 34 348 230'],
  frames: [
    { say: '[a:通用产品]：做一个，[a:谁想买都行]。', en: '[a:generic product]: sold to **any customer**', draw: { s: tile(14, 112, 116, 72, '记账软件', 'a', BIG), ...each('g', seq(4), i => arrow(136, 148, 210, 62 + i * 58, 'dim')), ...each('k', seq(4), i => tile(218, 40 + i * 58, 128, 44, ['Aina', '一家小店', '一位老师', '别的人'][i], '', { ...W, wait: i * 150 })) } },
    { say: '[b:定制产品]：[b:一个客户]出钱订做。', en: '[b:customized product]: **commissioned** by one customer', draw: { a: disc(50, 148, 36, 'Siti', 'b'), g: arrow(92, 148, 126, 148, 'b'), t: label(110, 126, '订做', 'b'), b: tile(132, 118, 84, 60, 'Raj 的团队', '', W), ga: arrow(222, 148, 246, 148, 'dim'), s: tile(252, 108, 96, 80, '食堂的\n点餐系统', 'b', { ...W, wait: 300 }), c: label(180, 232, '只给这一个食堂用', 'b', BIG) } },
    { say: '关键：[l:规格归谁]？通用的，归[a:开发者]。', en: 'the [a:developer] owns the **specification**', draw: { p: box(120, 74, 120, 148, '规格', 'l'), ...each('k', seq(2), i => tile(132, 110 + i * 50, 96, 40, ['能记账', '能画图表'][i], '', W)), u: disc(50, 148, 36, '开发者', 'a'), g: arrow(116, 148, 92, 148, 'a'), t: label(50, 214, '归他们', 'a', BIG), ...each('c', seq(3), i => disc(306, 84 + i * 64, 24, '客户', 'dim')) } },
    { say: '定制的，规格归[b:客户]。', en: 'the [b:customer] owns the **specification**', draw: { p: box(120, 74, 120, 148, '规格', 'l'), ...each('k', seq(2), i => tile(132, 110 + i * 50, 96, 40, ['能点餐', '能付款'][i], '', W)), u: disc(50, 148, 36, '开发者', 'dim'), v: disc(310, 148, 36, 'Siti', 'b'), g: arrow(244, 148, 268, 148, 'b'), t: label(310, 214, '归客户', 'b', BIG) } },
    { say: '所以要不要改，也是[l:规格归谁，谁决定]。', en: 'who decides on **changes**?', draw: { ...pair('记账软件', '点餐系统', 'a', 'b', { y: 40, h: 208 }), a: tile(24, 78, 134, 50, '要加深色吗？', '', W), ga: arrow(91, 134, 91, 158, 'a'), a1: tile(24, 166, 134, 50, '开发者决定', 'a', W), b: tile(202, 78, 134, 50, '要加送餐吗？', '', W), gb: arrow(269, 134, 269, 158, 'b'), b1: tile(202, 166, 134, 50, 'Siti 决定', 'b', W) } },
    { say: '给牙医用的预约软件，很多牙医都能买，还是[a:通用产品]。', en: 'a special market, but still [a:generic]', draw: { s: tile(14, 108, 124, 80, '预约软件\n给牙医用', 'a', W), ...each('g', seq(3), i => arrow(144, 148, 212, 84 + i * 64, 'dim')), ...each('k', seq(3), i => tile(220, 60 + i * 64, 126, 48, `牙医 ${'甲乙丙'[i]}`, '', { ...W, wait: i * 200 })), t: label(76, 226, '谁都能买 ✓', 'a', BIG) } },
    { say: '两种放在一起看。', en: '[a:generic] vs [b:customized]', draw: versus('通用', '定制', [['卖给谁', '任何人', '一个客户', 'a', 'b'], ['规格归谁', '开发者', '客户', 'a', 'b'], ['谁决定怎么改', '开发者', '客户', 'a', 'b'], ['例子', '画图软件', '空中交通管制', '', '']], { w: 100, top: 62, h: 46 }) },
  ],
  after: 6, at: { 'q16.0': 2, 'q16.1': 3, 'q16.2': 5, q17: 1 },
};

// ---- 好软件的 4 个特征 ----
export const n15 = {
  cover: [2, '6 36 348 222'],
  frames: [
    { say: '第一个，[a:可维护性]：需要变了，能[a:跟着改]。', en: '[a:maintainability]: it can **evolve**', draw: { a: box(14, 60, 140, 176, '现在', ''), ...each('k', seq(2), i => tile(28, 96 + i * 44, 112, 36, ['点餐', '付款'][i], '', W)), g: arrow(160, 148, 198, 148, 'a'), t: label(179, 128, '改', 'a', BIG), b: box(206, 60, 140, 176, '下个月', 'a'), ...each('v', seq(3), i => tile(220, 96 + i * 44, 112, 36, ['点餐', '付款', '素食菜单'][i], i === 2 ? 'a' : '', { ...W, wait: i === 2 ? 300 : 0 })) } },
    { say: '第二个，[ok:可信赖性]：就算坏了，也[ok:不伤人、不亏钱]。', en: '[ok:dependability]: no **physical or economic damage**', draw: { s: tile(120, 40, 120, 56, '系统坏了', 'bad', BIG), ga: arrow(150, 100, 100, 138, 'dim'), gb: arrow(210, 100, 260, 138, 'dim'), a: tile(20, 146, 150, 60, '没有人受伤', 'ok', BIG), b: tile(190, 146, 150, 60, '钱没有少', 'ok', { ...BIG, wait: 200 }), at: label(95, 234, 'physical', 'ok'), bt: label(265, 234, 'economic', 'ok') } },
    { say: '这一条还有[ok:安全性]：坏人[bad:进不来]。', en: '**security**: [bad:malicious users] cannot get in', draw: { u: disc(48, 148, 34, '坏人', 'bad'), g: arrow(88, 148, 164, 148, 'bad'), w: line(176, 70, 176, 226, 'ok', {}), x: label(134, 126, '✕', 'bad', BIG), s: box(200, 70, 146, 156, '点餐系统', 'ok'), ...each('k', seq(2), i => tile(214, 106 + i * 54, 118, 44, ['学生的资料', '付款记录'][i], '', W)) } },
    { say: '[ok:dependability] 是大词，里面装着这三个。', en: 'includes **reliability, security and safety**', draw: { p: box(30, 40, 300, 212, 'dependability', 'ok'), ...each('k', seq(3), i => tile(48, 76 + i * 56, 264, 46, ['不出故障  reliability', '坏人进不来  security', '不伤人  safety'][i], '', { ...W, wait: i * 200 })) } },
    { say: '第三个，[b:效率]：不[b:浪费]内存和处理器，反应也快。', en: '[b:efficiency]: memory, processor, **responsiveness**', draw: { ...each('t', seq(2), i => text(14, 78 + i * 70, ['内存', '处理器'][i], '', BIG)), ...each('q', seq(2), i => box(80, 58 + i * 70, 264, 40, '', 'dim')), ...each('v', seq(2), i => tile(82, 60 + i * 70, [70, 50][i], 36, '', 'b', { wait: i * 200 })), r: tile(80, 200, 110, 46, '点一下', '', BIG), g: arrow(196, 223, 222, 223, 'b'), r1: tile(230, 200, 114, 46, '马上有反应', 'b', { ...W, wait: 400 }) } },
    { say: '第四个，[l:可接受性]：看得懂、会用，和别的系统[l:合得来]。', en: '[l:acceptability]: **understandable, usable, compatible**', draw: { u: disc(48, 148, 36, 'Aina', 'l'), ...each('g', seq(3), i => arrow(88, 148, 126, 82 + i * 66, 'dim')), ...each('k', seq(3), i => tile(134, 56 + i * 66, 212, 52, ['一看就懂\nunderstandable', '会用\nusable', '能连学校的付款系统\ncompatible'][i], 'l', { ...W, wait: i * 200 })) } },
    { say: '反应慢，用户也不喜欢。可是它算[b:效率]，不算可接受性。', en: '**responsiveness** → [b:efficiency]', draw: { q: tile(90, 40, 180, 50, '反应慢', 'bad', BIG), ga: arrow(140, 94, 100, 134, 'b'), gb: arrow(220, 94, 260, 134, 'dim'), a: tile(20, 142, 150, 60, '效率\nefficiency', 'b', W), b: tile(190, 142, 150, 60, '可接受性\nacceptability', 'dim', W), at: label(95, 234, '✓', 'ok', BIG), bt: label(265, 234, '✕', 'bad', BIG) } },
    { say: '看词认特征。', en: 'match the **words**', draw: cue([['evolve', '可维护性', 'maintainability', 'a'], ['damage,\nmalicious', '可信赖和安全', 'dependability, security', 'ok'], ['memory,\nresponse', '效率', 'efficiency', 'b'], ['understandable,\ncompatible', '可接受性', 'acceptability', 'l']], { w: 130 }) },
  ],
  after: 7, at: { 'q20.0': 5, 'q20.1': 6, 'q20.2': 3, q21: 0 },
};

// ===== 下面是应会的图 =====
const DASH = { cls: 'word dash' };

// ---- 为什么需要软件工程 ----
export const n02 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '现在很多东西，都由[a:软件控制]。', en: 'more and more systems are [a:software controlled]', draw: { s: tile(130, 116, 100, 64, '软件', 'a', BIG), ...each('k', seq(4), i => tile([14, 236, 14, 236][i], [44, 44, 206, 206][i], 110, 48, ['电梯', '汽车', '银行', '红绿灯'][i], '', BIG)), ...each('g', seq(4), i => line([110, 250, 110, 250][i], [94, 94, 204, 204][i], [146, 214, 146, 214][i], [114, 114, 182, 182][i], 'a')) } },
    { say: '所以要做得[ok:可靠、信得过]，还要[b:又省又快]。', en: '[ok:reliable and trustworthy], [b:economically and quickly]', draw: { ...pair('做出来要', '做的时候要', 'ok', 'b', { y: 50, h: 190 }), ...each('k', seq(2), i => tile(24, 90 + i * 66, 134, 52, ['可靠', '信得过'][i], 'ok', BIG)), ...each('v', seq(2), i => tile(202, 90 + i * 66, 134, 52, ['省钱', '快'][i], 'b', BIG)) } },
    { say: '不用方法，刚开始[b:便宜]；可是以后要改，越改越[bad:贵]。', en: 'without methods: [b:cheap] first, [bad:expensive] later', draw: { x: line(40, 250, 340, 250, 'dim'), y: line(40, 250, 40, 40, 'dim'), yt: text(48, 52, '一共花了多少钱', 'dim'), xt: label(300, 270, '时间', 'dim'), l: line(44, 236, 320, 70, 'bad'), t: label(236, 78, '不用方法', 'bad', BIG), d: label(88, 172, '开始便宜', 'b', BIG) } },
    { say: '用软件工程的方法，[ok:长远看]更便宜。', en: '**cheaper** [ok:in the long run]', draw: { x: line(40, 250, 340, 250, 'dim'), y: line(40, 250, 40, 40, 'dim'), yt: text(48, 52, '一共花了多少钱', 'dim'), xt: label(300, 270, '时间', 'dim'), l: line(44, 236, 320, 70, 'bad'), t: label(236, 78, '不用方法', 'bad', BIG), m: line(44, 200, 320, 150, 'ok'), mt: label(276, 186, '用方法', 'ok', BIG) } },
    { say: '为什么？大多数系统，钱主要花在[l:用了以后的修改]。', en: 'most of the cost: **changing** the software [l:after] it is in use', draw: { t0: text(20, 82, '写出来', '', BIG), a: tile(20, 96, 90, 46, '小', '', BIG), t1: text(20, 180, '用了以后，一次次改', 'l', BIG), b: tile(20, 194, 310, 46, '大', 'l', { ...BIG, from: { w: 90 } }) } },
    { say: '看到便宜、贵，先想是[ok:长远看]，还是只看开头。', en: '[ok:in the long run]', draw: vote([['长远看，用方法更便宜\ncheaper in the long run', true], ['赶快写完最便宜\njust write the program', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 3, at: { 'q03.0': 4, 'q03.1': 5 },
};

// ---- 软件不只是程序 ----
export const n03 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '点餐系统的[a:程序]，当然是软件。', en: '[a:computer programs]', draw: { p: box(60, 44, 240, 206, '软件', ''), a: tile(80, 84, 200, 60, '点餐的程序', 'a', BIG), b: tile(80, 164, 200, 60, '还有呢？', 'dim', DASH) } },
    { say: '和它配套的[ok:文档]，也算软件。', en: '[ok:associated documentation]', draw: { p: box(60, 44, 240, 206, '软件', ''), a: tile(80, 84, 200, 44, '点餐的程序', 'a', BIG), ...each('k', seq(2), i => tile(80, 140 + i * 50, 200, 42, ['安装说明', '使用手册'][i], 'ok', { ...W, wait: i * 250 })) } },
    { say: '机器和人，[bad:不算]软件。', en: 'hardware and people are [bad:not] software', draw: { p: box(14, 44, 160, 206, '软件', 'ok'), a: tile(28, 84, 132, 60, '程序', 'ok', BIG), b: tile(28, 164, 132, 60, '文档', 'ok', BIG), ...each('x', seq(2), i => tile(200, 84 + i * 80, 108, 60, ['平板', '收银员'][i], 'dim', BIG)), ...each('m', seq(2), i => label(332, 119 + i * 80, '✕', 'bad', BIG)) } },
    { say: '可以给[b:一个客户]做，也可以给[l:整个市场]做。', en: '[b:a particular customer] or [l:a general market]', draw: { a: tile(14, 60, 120, 60, '点餐系统', 'b', BIG), ga: arrow(140, 90, 206, 90, 'b'), u: disc(250, 90, 34, 'Siti', 'b'), b: tile(14, 178, 120, 60, '手机游戏', 'l', BIG), gb: arrow(140, 208, 206, 208, 'l'), ...each('v', seq(4), i => disc(226 + i * 34, 208, 14, '', 'l', { wait: i * 120 })) } },
    { say: '定义要写全：程序，[ok:加上文档]。', en: '**programs** + **documentation**', draw: vote([['程序和相关的文档\nprograms and documentation', true], ['只有程序\nonly programs', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4, at: { 'q04.0': 1, 'q04.1': 3 },
};

// ---- 三门长得像的学科 ----
export const n04 = {
  cover: [3, '6 26 348 246'],
  frames: [
    { say: '[a:计算机科学]，讲[a:理论和基础]。', en: '[a:computer science]: **theory and fundamentals**', draw: { a: tile(100, 40, 160, 48, '计算机科学', 'a', BIG), ...each('k', seq(2), i => tile(40, 120 + i * 66, 280, 52, ['这个问题，电脑算不算得出来？', '怎么排序最快？'][i], '', { ...W, wait: i * 250 })) } },
    { say: '[l:软件工程]，讲怎么把软件[l:做出来、交出去]。', en: '[l:software engineering]: **practicalities**, **delivering** useful software', draw: { a: tile(100, 40, 160, 48, '软件工程', 'l', BIG), k0: tile(14, 144, 96, 60, 'Raj 的团队', '', W), g: arrow(116, 174, 134, 174, 'dim'), k1: tile(140, 144, 96, 60, '点餐系统', 'l', BIG), ga: arrow(242, 174, 260, 174, 'l'), k2: disc(306, 174, 38, 'Siti', '', { wait: 300 }) } },
    { say: '[b:系统工程]，[b:硬件、软件、流程]都管。', en: '[b:system engineering]: **hardware, software and process**', draw: { a: tile(100, 40, 160, 48, '系统工程', 'b', BIG), ...each('k', seq(3), i => tile(14 + i * 114, 130, 104, 76, ['平板和\n打印机', '点餐系统', '员工怎么\n出餐'][i], 'b', { ...W, wait: i * 200 })), ...each('t', seq(3), i => label(66 + i * 114, 234, ['硬件', '软件', '流程'][i], '', BIG)) } },
    { say: '谁包含谁？[l:软件工程]是[b:系统工程]的一部分。', en: '[l:software engineering] is **part of** [b:system engineering]', draw: { p: box(14, 30, 332, 232, '系统工程', 'b'), h: tile(30, 66, 130, 60, '硬件', '', BIG), r: tile(30, 180, 130, 60, '流程', '', BIG), s: box(178, 66, 152, 174, '软件工程', 'l'), ...each('k', seq(2), i => tile(190, 100 + i * 66, 128, 52, ['写规格', '写代码、测试'][i], 'l', W)) } },
    { say: '看词认是哪一门。', en: 'match the **words**', draw: cue([['theory', '计算机科学', 'computer science', 'a'], ['practicalities,\ndeliver', '软件工程', 'software engineering', 'l'], ['hardware,\nprocess', '系统工程', 'system engineering', 'b']]) },
  ],
  after: 4, at: { 'q05.0': 2, 'q05.1': 0, 'q05.2': 3 },
};

// ---- 钱花在哪 ----
export const n06 = {
  cover: [0, '6 60 348 176'],
  frames: [
    { say: '做软件的钱：[a:开发]大约 60%，[b:测试]大约 40%。', en: '[a:development] 60%, [b:testing] 40%', draw: { a: tile(20, 108, 192, 80, '开发 60%', 'a', W), b: tile(212, 108, 128, 80, '测试 40%', 'b', { ...W, wait: 300 }), t: label(180, 72, '做软件的钱', '', BIG) } },
    { say: '别记反：60 是[a:开发]。', en: '60% = [a:development]', draw: vote([['开发 60%，测试 40%', true], ['开发 40%，测试 60%', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '[l:定制软件]：以后修改的钱，常常[l:超过]开发的钱。', en: '**custom software**: [l:evolution] often > development', draw: { t0: text(20, 82, '开发点餐系统', '', BIG), a: tile(20, 96, 224, 44, 'RM 9000', 'a', W), t1: text(20, 178, '以后每年改', 'l', BIG), ...each('k', seq(4), i => tile(20 + i * 76, 192, 72, 44, 'RM 3000', 'l', { ...W, wait: i * 250 })) } },
    { say: '用很多年的系统，维护的钱可能是开发的[l:好几倍]。', en: 'long life → maintenance is [l:several times] the development cost', draw: { a: tile(20, 100, 66, 44, '开发', 'a', BIG), ...each('k', seq(8), i => tile(20 + (i % 4) * 80, 160 + Math.floor(i / 4) * 48, 74, 42, `第 ${i + 1} 年`, 'l', { ...W, wait: i * 100 })), t: text(20, 72, '用了 8 年的系统', '', BIG) } },
    { say: '就算是一台电脑，[b:软件]常常也比[ok:硬件]贵。', en: 'on a PC, [b:software] often costs more than the [ok:hardware]', draw: { t0: text(20, 90, '硬件', 'ok', BIG), a: tile(80, 68, 120, 46, '电脑', 'ok', BIG), t1: text(20, 190, '软件', 'b', BIG), b: tile(80, 168, 260, 46, '装在上面的软件', 'b', BIG) } },
  ],
  after: 0, at: { 'q08.0': 1, 'q08.1': 3 },
};

// ---- 没有一种方法什么都管用 ----
export const n08 = {
  cover: [3, '6 40 348 214'],
  frames: [
    { say: '有没有一种方法，[bad:什么系统]都最好？没有。', en: '[bad:no universal set] of techniques', draw: { m: tile(14, 112, 110, 72, '一种方法', 'bad', BIG), ...each('g', seq(3), i => arrow(130, 148, 200, 84 + i * 64, 'dim')), ...each('k', seq(3), i => tile(208, 60 + i * 64, 104, 48, ['游戏', '刹车', '网店'][i], '', BIG)), ...each('m', seq(3), i => label(334, 90 + i * 64, i === 0 ? '✓' : '✕', i === 0 ? 'ok' : 'bad', { ...BIG, wait: 300 + i * 200 })) } },
    { say: '做[a:游戏]：一个接一个地做[a:原型]，边玩边改。', en: 'games → a series of [a:prototypes]', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 100, 96, 96, ['原型一', '原型二', '原型三'][i], 'a', { ...BIG, wait: i * 300 })), ...each('g', seq(2), i => arrow(113 + i * 118, 148, 129 + i * 118, 148, 'a')), t: label(180, 236, '试玩，再改', '', BIG) } },
    { say: '做[b:出错会伤人]的控制系统：先写[b:完整、能分析]的规格。', en: 'safety-critical → a [b:complete, analyzable specification]', draw: { p: box(14, 44, 150, 206, '规格', 'b'), ...each('k', seq(3), i => tile(26, 80 + i * 54, 126, 44, ['踩下去就要停', '最多晚 0.1 秒', '坏了要报警'][i], 'b', { ...W, wait: i * 200 })), g: arrow(172, 148, 216, 148, 'dim'), s: tile(224, 112, 122, 72, '刹车系统', '', BIG), t: label(285, 220, '写清楚才动手', 'b', BIG) } },
    { say: '选哪种方法，看 [l:3 样]。', en: 'type of **application**, **customer**, **team**', draw: { ...each('k', seq(3), i => tile(14, 46 + i * 72, 180, 56, ['应用是哪一类\napplication', '客户要什么\nrequirements', '团队会什么\nbackground'][i], 'l', { ...W, wait: i * 200 })), ...each('g', seq(3), i => arrow(200, 74 + i * 72, 240, 124 + i * 24, 'l')), m: tile(248, 112, 98, 72, '选方法', '', BIG) } },
    { say: '看到 [bad:best for all]，就是错的。', en: 'the right method **depends on** the type of system', draw: vote([['用哪种，看系统的类型\ndepends on the type', true], ['一种方法对所有系统最好\nthe best for all systems', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 3, at: { 'q11.0': 4, 'q11.1': 2 },
};

// ---- 8 种应用：前 4 种 ----
export const n10 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '[a:单机应用]：就在自己的电脑上跑，[a:不用联网]。', en: '[a:stand-alone]: local computer, no network', draw: { p: box(80, 56, 200, 156, '自己的电脑', 'a'), a: tile(100, 104, 160, 72, '计算器', 'a', BIG), t: label(180, 246, '断网也能用', 'a', BIG) } },
    { say: '[b:交互式事务应用]：程序在[b:远处]，大家连过去用，比如网店。', en: '[b:interactive transaction-based]: a **remote** computer', draw: { ...each('k', seq(3), i => tile(14, 54 + i * 68, 110, 52, ['Aina 的手机', 'Raj 的电脑', 'Wei 的平板'][i], '', W)), ...each('g', seq(3), i => arrow(130, 80 + i * 68, 214, 124 + i * 24, 'b')), s: tile(222, 104, 124, 88, '网店\n在远处的电脑', 'b', W) } },
    { say: '[l:嵌入式控制]：装在设备里，[l:控制硬件]。数量可能最多。', en: '[l:embedded control]: controls **hardware devices**', draw: { ...each('k', seq(3), i => box(14 + i * 114, 70, 104, 130, ['洗衣机', '电梯', '空调'][i], '')), ...each('s', seq(3), i => tile(28 + i * 114, 116, 76, 52, '软件', 'l', { ...BIG, wait: i * 200 })), t: label(180, 240, '到处都是，数量最多', 'l', BIG) } },
    { say: '[ok:批处理]：攒一大批，[ok:一起处理]。', en: '[ok:batch processing]: data in **large batches**', draw: { ...each('k', seq(12), i => tile(14 + (i % 3) * 38, 70 + Math.floor(i / 3) * 40, 32, 32, '', '', { wait: i * 50 })), at: label(66, 252, '一个月的成绩', '', BIG), g: arrow(138, 148, 164, 148, 'dim'), m: tile(170, 112, 70, 72, '半夜\n一起算', 'ok', W), ga: arrow(246, 148, 270, 148, 'dim'), ...each('v', seq(6), i => tile(278 + (i % 2) * 36, 92 + Math.floor(i / 2) * 40, 30, 32, '', 'ok', { wait: 600 + i * 60 })), bt: label(308, 252, '成绩单', 'ok', BIG) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['no network', '单机应用', 'stand-alone', 'a'], ['remote computer', '交互式事务', 'transaction-based', 'b'], ['control hardware', '嵌入式控制', 'embedded control', 'l'], ['large batches', '批处理', 'batch processing', 'ok']]) },
  ],
  after: 4, at: { 'q14.0': 1, 'q14.1': 3, 'q14.2': 2 },
};

// ---- 8 种应用：后 4 种 ----
export const n11 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '[a:娱乐系统]：给[a:个人]玩的。', en: '[a:entertainment]: **personal use**', draw: { u: disc(80, 148, 44, 'Aina', ''), g: arrow(130, 148, 186, 148, 'dim'), s: tile(194, 106, 140, 84, '手机游戏', 'a', BIG) } },
    { say: '[b:建模和模拟]：在电脑里[b:模仿]真的东西。', en: '[b:modeling and simulation]: model **physical processes**', draw: { ...pair('真的', '电脑里', '', 'b', { y: 50, h: 190 }), a: tile(24, 104, 134, 80, '火山喷发', '', BIG), at: label(91, 216, '不能拿来试', 'dim', BIG), b: tile(202, 104, 134, 80, '火山喷发', 'b', DASH), bt: label(269, 216, '想试几次都行', 'b', BIG) } },
    { say: '[ok:数据采集]：用[ok:传感器]收集，再[ok:送出去]。', en: '[ok:data collection]: **sensors** → send the data', draw: { ...each('k', seq(3), i => disc(44, 74 + i * 74, 28, ['水温', '水位', '流速'][i], 'ok', { wait: i * 150 })), ...each('g', seq(3), i => arrow(78, 74 + i * 74, 118, 128 + i * 20, 'dim')), s: tile(126, 112, 100, 72, '河边的系统', 'ok', W), ga: arrow(232, 148, 256, 148, 'ok'), t: tile(262, 112, 86, 72, '别的系统\n去处理', '', W) } },
    { say: '[l:系统的系统]：好几个软件系统[l:合成一个]。', en: '[l:systems of systems]: **composed of** other systems', draw: { p: box(14, 44, 332, 206, '学校的大系统', 'l'), ...each('k', seq(3), i => tile(30 + i * 104, 104, 92, 92, ['选课\n系统', '点餐\n系统', '宿舍\n系统'][i], '', { ...W, wait: i * 200 })), ...each('g', seq(2), i => line(122 + i * 104, 150, 134 + i * 104, 150, 'l')) } },
    { say: '都有传感器：只[ok:收集]，还是会去[b:控制]设备？', en: '**collect** → [ok:data collection]; **control** → [b:embedded control]', draw: { ...pair('只收集', '还会控制', 'ok', 'b', { y: 40, h: 212 }), a: tile(24, 78, 134, 44, '量水温', '', BIG), ga: arrow(91, 126, 91, 146, 'dim'), a1: tile(24, 152, 134, 44, '送出去', 'ok', BIG), at: label(91, 228, 'data collection', 'ok'), b: tile(202, 78, 134, 44, '量水温', '', BIG), gb: arrow(269, 126, 269, 146, 'dim'), b1: tile(202, 152, 134, 44, '自己开加热器', 'b', W), bt: label(269, 228, 'embedded control', 'b') } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['personal use', '娱乐系统', 'entertainment', 'a'], ['model a process', '建模和模拟', 'modeling, simulation', 'b'], ['sensors, send', '数据采集', 'data collection', 'ok'], ['composed of', '系统的系统', 'systems of systems', 'l']]) },
  ],
  after: 5, at: { 'q15.0': 2, 'q15.1': 3, 'q15.2': 1 },
};

// ---- 网络、网络服务、云 ----
export const n13 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '网络现在是[a:跑应用的平台]，不只是看网页。', en: 'the Web is a [a:platform] for running applications', draw: { p: tile(14, 190, 332, 56, '网络', 'a', BIG), ...each('k', seq(3), i => tile(22 + i * 112, 80, 92, 64, ['点餐', '写文档', '看视频'][i], '', { ...BIG, wait: i * 200 })), ...each('g', seq(3), i => line(68 + i * 112, 146, 68 + i * 112, 188, 'a')) } },
    { say: '[b:网络服务]：通过网络，用[b:别人的功能]。', en: '[b:web services]: **access application functionality** over the web', draw: { a: tile(14, 108, 124, 80, '点餐系统', '', BIG), g: arrow(144, 134, 214, 134, 'b'), gb: arrow(214, 164, 144, 164, 'ok'), t: label(180, 118, '帮我收款', 'b'), t2: label(180, 186, '收好了', 'ok'), b: tile(220, 108, 126, 80, '银行的\n收款功能', 'b', W) } },
    { say: '[l:云计算]：应用在[l:远处]跑，自己不用买服务器。', en: '[l:cloud computing]: applications **run remotely**', draw: { c: box(150, 40, 196, 130, '云', 'l'), s: tile(170, 80, 156, 64, '点餐系统在这里跑', 'l', W), u: disc(54, 220, 36, 'Siti', ''), g: arrow(92, 196, 156, 160, 'dim'), t: text(110, 226, '只要能上网', '', BIG) } },
    { say: '不买软件，[l:用多少，付多少]。', en: '**pay according to use**', draw: { ...each('t', seq(3), i => text(14, 78 + i * 72, ['九月', '十月', '十二月（放假）'][i], '', BIG)), ...each('k', seq(3), i => tile(124, 56 + i * 72, [150, 200, 50][i], 44, ['RM 150', 'RM 200', 'RM 50'][i], 'l', { ...W, wait: i * 250 })) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['platform', '网络', 'the Web', 'a'], ['access\nfunctionality', '网络服务', 'web services', 'b'], ['run remotely,\npay by use', '云计算', 'cloud computing', 'l']]) },
  ],
  after: 4, at: { 'q18.0': 3, 'q18.1': 1 },
};

// ---- 网页系统怎么做 ----
export const n14 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '网页系统很复杂，又分散在很多电脑上。可是[ok:基本原则一样]。', en: 'complex **distributed systems**, but the same [ok:fundamentals] apply', draw: { p: tile(60, 190, 240, 56, '软件工程的基本原则', 'ok', BIG), ...each('k', seq(3), i => tile(22 + i * 112, 76, 92, 64, ['单机软件', '嵌入式', '网页系统'][i], i === 2 ? 'a' : '', { ...W, wait: i * 200 })), ...each('g', seq(3), i => arrow([110, 180, 250][i], 186, 68 + i * 112, 144, 'ok')) } },
    { say: '一，[a:复用]：拿[a:现成的部件]拼起来。这是最主要的办法。', en: '[a:software reuse]: the **dominant approach**', draw: { ...each('k', seq(3), i => tile(14, 50 + i * 68, 116, 52, ['现成的登录', '现成的付款', '现成的地图'][i], 'a', W)), ...each('g', seq(3), i => arrow(136, 76 + i * 68, 190, 124 + i * 24, 'a')), s: box(198, 60, 148, 176, '点餐网站', ''), ...each('v', seq(3), i => tile(212, 94 + i * 44, 120, 36, ['登录', '付款', '地图'][i], 'a', { ...W, wait: 300 + i * 200 })) } },
    { say: '二，[b:增量和敏捷]：做一点，交一点。', en: '[b:incremental and agile development]', draw: { ...each('k', seq(3), i => box(14 + i * 116, 60, 100, 176, ['第 1 次交', '第 2 次交', '第 3 次交'][i], 'b')), ...each('v', [0, 1, 2, 3, 4, 5], i => { const c = [0, 1, 1, 2, 2, 2][i], r = [0, 0, 1, 0, 1, 2][i]; return tile(24 + c * 116, 96 + r * 44, 80, 36, ['看菜单', '点餐', '付款'][r], r === c ? 'b' : '', { ...W, wait: c * 250 }); }) } },
    { say: '因为一开始就写全所有需求，[bad:不现实]。', en: 'all requirements **in advance** is [bad:impractical]', draw: vote([['先做一部分，边做边加\nin increments', true], ['开工前写全所有需求\nall in advance', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '三，[l:面向服务]：部件就是一个个[l:独立的网络服务]。', en: '[l:service-oriented]: **stand-alone web services**', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 72, 100, 64, ['登录服务', '付款服务', '通知服务'][i], 'l', { ...W, wait: i * 200 })), ...each('g', seq(3), i => line(64 + i * 116, 138, [140, 180, 220][i], 188, 'l')), s: tile(100, 190, 160, 56, '点餐网站', '', BIG) } },
    { say: '四，[ok:丰富的界面]：用 AJAX、HTML5，在浏览器里做。', en: '[ok:rich interfaces]: **AJAX and HTML5**', draw: { p: box(40, 44, 280, 206, '浏览器', 'ok'), a: tile(58, 82, 116, 60, '拖菜进购物车', '', W), b: tile(186, 82, 116, 60, '地图能放大', '', W), c: tile(58, 162, 116, 60, '价钱马上变', '', W), d: tile(186, 162, 116, 60, 'AJAX\nHTML5', 'ok', W) } },
    { say: '合起来 4 条。', en: 'web software engineering: **4 points**', draw: { ...item(0, '用现成的', 'software reuse', 'a'), ...item(1, '一点一点做', 'incremental and agile', 'b'), ...item(2, '一个个服务', 'service-oriented', 'l'), ...item(3, '界面丰富', 'rich interfaces', 'ok') } },
  ],
  after: 6, at: { 'q19.0': 1, 'q19.1': 0, 'q19.2': 3 },
};

// ---- 4 条基本原则 ----
export const n16 = {
  cover: [4, '6 40 348 220'],
  frames: [
    { say: '一，用一个[a:管得住、大家都懂]的过程。', en: 'a [a:managed and understood] development process', draw: { ...each('k', seq(4), i => tile(14 + i * 86, 60, 74, 50, ['问需求', '设计', '写代码', '测试'][i], 'a', W)), ...each('g', seq(3), i => arrow(90 + i * 86, 85, 98 + i * 86, 85, 'a')), ...each('u', seq(3), i => disc(84 + i * 96, 190, 32, ['Raj', 'Wei', 'Siti'][i], '')), t: label(180, 250, '每个人都知道下一步做什么', 'a', BIG) } },
    { say: '二，[ok:可信赖]和[ok:性能]，对哪种系统都重要。', en: '[ok:dependability and performance] matter for **all** systems', draw: { ...each('k', seq(3), i => tile(14, 60 + i * 62, 130, 48, ['网页系统', '嵌入式', '游戏'][i], '', BIG)), ...each('v', seq(6), i => tile(164 + (i % 2) * 94, 60 + Math.floor(i / 2) * 62, 86, 48, ['可信赖 ✓', '跑得快 ✓'][i % 2], 'ok', { ...W, wait: i * 100 })) } },
    { say: '三，弄懂并管好[b:规格和需求]。', en: 'manage the [b:specification and requirements]', draw: { p: box(14, 50, 160, 200, '需求', 'b'), ...each('k', seq(3), i => tile(28, 86 + i * 52, 132, 42, ['能点餐', '能付款', '能退款'][i], 'b', W)), g: arrow(182, 148, 214, 148, 'dim'), u: disc(258, 120, 38, 'Raj', ''), t: label(262, 196, '先弄懂，', '', BIG), t2: label(262, 220, '改了要记下来', '', BIG) } },
    { say: '四，合适的时候，[l:复用]现成的，不重写。', en: 'where it fits, [l:reuse] existing software', draw: { a: tile(14, 70, 150, 60, '现成的付款部件', '', W), b: tile(196, 70, 150, 60, '重新写一个', 'dim', DASH), ga: arrow(110, 136, 150, 176, 'l'), s: tile(100, 184, 160, 56, '点餐系统', 'l', BIG), m: label(89, 54, '✓', 'ok', BIG), x: label(271, 54, '✕', 'bad', BIG) } },
    { say: '4 条[ok:都适用]，不管哪种系统。', en: 'four **fundamentals** for every type of system', draw: { ...item(0, '管得住、大家懂的过程', 'managed and understood process', 'a'), ...item(1, '可信赖和性能', 'dependability and performance', 'ok'), ...item(2, '规格和需求', 'specification and requirements', 'b'), ...item(3, '合适就复用', 'reuse software', 'l') } },
    { say: '原则一样，[b:过程可以不一样]。', en: '**different processes** for different types of software', draw: vote([['用管得住的过程\na managed process', true], ['每个系统用同一个过程\nthe same process for all', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4, at: { 'q22.0': 5, 'q22.1': 3 },
};

// ---- 软件项目为什么失败 ----
export const n17 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '原因一：系统[bad:越来越复杂]。方法进步了，能做更大的。', en: '[bad:increasing system complexity]', draw: { t0: text(14, 74, '方法', 'ok', BIG), a: tile(70, 52, 90, 44, '以前', 'dim', BIG), g: arrow(166, 74, 186, 74, 'ok'), b: tile(194, 52, 150, 44, '更好的方法', 'ok', BIG), t1: text(14, 188, '系统', '', BIG), c: tile(70, 166, 90, 44, '小系统', 'dim', BIG), ga: arrow(166, 188, 186, 188, 'dim'), d: tile(194, 142, 150, 92, '更大的系统', '', BIG) } },
    { say: '可是[bad:要求也跟着涨]：更大、更快、还要新功能。', en: 'the [bad:demands change] too', draw: { u: disc(56, 148, 40, 'Siti', 'b'), ...each('g', seq(3), i => arrow(100, 148, 140, 84 + i * 64, 'bad')), ...each('k', seq(3), i => tile(148, 60 + i * 64, 196, 48, ['12 个食堂都要用', '下个月就要', '还要猜学生想吃什么'][i], 'bad', { ...W, wait: i * 250 })) } },
    { say: '原因二：[b:没用软件工程的方法]。不用，也写得出程序。', en: '[b:failure to use] software engineering methods', draw: { a: tile(14, 112, 128, 72, '一家玩具厂', '', BIG), g: arrow(148, 148, 176, 148, 'dim'), b: tile(184, 112, 162, 72, '慢慢开始写软件', 'b', W), t: label(180, 228, '一直没学过怎么做软件工程', 'b', BIG) } },
    { say: '结果常常是：[bad:更贵]，也[bad:更不可靠]。', en: '[bad:more expensive] and [bad:less reliable]', draw: { a: tile(100, 44, 160, 52, '没用方法', 'b', BIG), ga: arrow(140, 100, 104, 142, 'dim'), gb: arrow(220, 100, 256, 142, 'dim'), b: tile(20, 150, 150, 72, '花的钱更多', 'bad', { ...BIG, wait: 200 }), c: tile(190, 150, 150, 72, '常常出错', 'bad', { ...BIG, wait: 400 }) } },
    { say: '两个原因放在一起。', en: 'two **reasons**', draw: cue([['larger, faster,\nnew capabilities', '越来越复杂', 'increasing complexity', 'bad'], ['no methods in\neveryday work', '没用方法', 'failure to use methods', 'b']], { w: 134 }) },
  ],
  after: 4, at: { 'q23.0': 1, 'q23.1': 3 },
};
