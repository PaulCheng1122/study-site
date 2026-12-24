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
