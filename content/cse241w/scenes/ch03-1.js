// 第 3 章 ①：敏捷方法、极限编程
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, versus, item, vote } from './parts.js';
const DASH = { cls: 'word dash' };

// ---- 敏捷开发的 5 个特点 ----
export const n02 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '规格、设计、写代码，[a:交织]着做。', en: 'specification, design, implementation: [a:interleaved]', draw: { ...each('t', seq(3), i => text(10, 83 + i * 66, ['规格', '设计', '代码'][i], '', BIG)), ...each('l', seq(3), i => line(56, 78 + i * 66, 350, 78 + i * 66, 'dim')), ...each('k', seq(9), i => tile(60 + i * 32, 60 + [0, 1, 2, 0, 1, 2, 1, 2, 2][i] * 66, 28, 36, '', 'a', { wait: i * 120 })) } },
    { say: '[b:一版一版]做，[b:Siti 每次都来看]。', en: 'a [b:series of versions], **stakeholders** involved', draw: { ...each('k', seq(3), i => tile(14 + i * 84, 120, 74, 56, `第 ${i + 1} 版`, 'b', { ...W, wait: i * 250 })), g: arrow(262, 148, 284, 148, 'dim'), u: disc(318, 148, 32, 'Siti', 'b'), t: label(180, 222, '一起定，一起评价', 'b', BIG) } },
    { say: '新版本[ok:常常交]出来。', en: '[ok:frequent delivery]', draw: { l: arrow(20, 170, 344, 170, 'dim'), ...each('k', seq(6), i => disc(50 + i * 52, 170, 14, '✓', 'ok', { wait: i * 150 })), ...each('t', seq(6), i => label(50 + i * 52, 214, `${(i + 1) * 2} 周`, 'dim')), t: label(180, 110, '每两周，Siti 都拿到能用的', 'ok', BIG) } },
    { say: '工具[ok:很多]，文档[bad:很少]。别对调。', en: '[ok:extensive] tool support, [bad:minimal] documentation', draw: { ...pair('工具：很多', '文档：很少', 'ok', 'bad', { y: 40, h: 212 }), ...each('a', seq(4), i => tile(24, 74 + i * 42, 134, 36, ['自动测试', '自动构建', '版本管理', '画面设计'][i], 'ok', { ...W, wait: i * 120 })), b: tile(202, 110, 134, 60, '只写必要的', 'bad', W) } },
    { say: '5 个特点放一起。', en: 'five **features** of agile development', draw: each('k', seq(5), i => tile(30, 28 + i * 50, 300, 42, ['交织  interleaved', '一版一版  series of versions', '常常交  frequent delivery', '工具多  extensive tool support', '文档少  minimal documentation'][i], ['a', 'b', 'ok', 'ok', 'bad'][i], { ...W, wait: i * 150 })) },
    { say: 'NOT 题：哪一个[bad:不是]敏捷的特点？', en: 'which is [bad:NOT] a feature?', draw: vote([['写代码以前，先写好全部文档', false], ['用很多工具', true], ['常常交新版本', true]]) },
  ],
  after: 4, at: { 'q02.0': 5, 'q02.1': 1, q03: 3 },
};

// ---- 敏捷宣言 ----
const MAN = [['人和互动\nindividuals and\ninteractions', '过程和工具\nprocesses and tools'], ['能用的软件\nworking software', '很全的文档\ncomprehensive docs'], ['和客户合作\ncollaboration', '谈合同\ncontract negotiation'], ['回应变化\nresponding to change', '照计划走\nfollowing a plan']];
const man = on => ({ ...each('k', seq(4), i => tile(6, 30 + i * 60, 158, 50, MAN[i][0], on === 9 || on === i ? 'a' : 'dim', W)), ...each('o', seq(4), i => label(180, 60 + i * 60, 'over', on === 9 || on === i ? 'a' : 'dim')), ...each('v', seq(4), i => tile(196, 30 + i * 60, 158, 50, MAN[i][1], on === 9 || on === i ? '' : 'dim', W)) });
export const n04 = {
  cover: [4, '2 24 356 242'],
  frames: [
    { say: '第 1 句：[a:人和互动]，胜过过程和工具。', en: '[a:individuals and interactions] over processes and tools', draw: man(0) },
    { say: '第 2 句：[a:能用的软件]，胜过很全的文档。', en: '[a:working software] over comprehensive documentation', draw: man(1) },
    { say: '第 3 句：[a:和客户合作]，胜过谈合同。', en: '[a:customer collaboration] over contract negotiation', draw: man(2) },
    { say: '第 4 句：[a:回应变化]，胜过照着计划走。', en: '[a:responding to change] over following a plan', draw: man(3) },
    { say: '四句放一起，一对一对记。', en: 'four **pairs**', draw: man(9) },
    { say: '[l:over] 是“更看重”。右边的[ok:也有价值]。', en: 'there **is value** in the items on the right', draw: { ...each('t', seq(2), i => text(14, 88 + i * 92, ['左边', '右边'][i], i ? '' : 'a', BIG)), a: tile(70, 60, 270, 46, '更看重', 'a', BIG), b: tile(70, 152, 150, 46, '也有价值', '', BIG), t: label(180, 240, '不是“不要文档、不要计划”', 'bad', BIG) } },
  ],
  after: 4, at: { 'q05.0': 1, 'q05.1': 5, 'q05.2': 2, q06: 3 },
};

// ---- 5 条原则 ----
export const n05 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '一，[a:客户参与]：Siti [a:从头到尾都在]。', en: '[a:customer involvement] **throughout** the process', draw: { l: arrow(20, 190, 344, 190, 'dim'), ...each('k', seq(4), i => tile(14 + i * 86, 60, 78, 46, ['提需求', '排先后', '看第 1 版', '看第 2 版'][i], 'a', { ...W, wait: i * 200 })), ...each('u', seq(4), i => disc(53 + i * 86, 190, 26, 'Siti', 'a', { wait: i * 200 })) } },
    { say: '二，[b:增量交付]：每一块放什么，[b:客户来定]。', en: '[b:incremental delivery]: the **customer specifies** each increment', draw: { u: disc(54, 148, 40, 'Siti', 'b'), ...each('g', seq(3), i => arrow(98, 148, 148, 82 + i * 66, 'b')), ...each('k', seq(3), i => tile(156, 58 + i * 66, 190, 50, ['第 1 块：点餐', '第 2 块：付款', '第 3 块：退款'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '三，[ok:人，不是过程]：团队用[ok:自己的办法]做。', en: '[ok:people not process]: their **own ways** of working', draw: { ...each('u', seq(2), i => disc(90 + i * 180, 88, 40, ['Raj', 'Wei'][i], 'ok')), ...each('k', seq(2), i => tile(20 + i * 180, 152, 140, 56, ['站着开会', '晚上写代码'][i], 'ok', { ...BIG, wait: i * 200 })), t: label(180, 246, '没有人规定每一步怎么做', '', BIG) } },
    { say: '四，[l:拥抱变化]：早就[l:料到会变]，先留好位置。', en: '[l:embrace change]: **expect** requirements to change', draw: { p: box(14, 50, 332, 190, '点餐系统', ''), ...each('k', seq(4), i => tile(30 + (i % 2) * 154, 86 + Math.floor(i / 2) * 72, 146, 60, ['点餐', '付款', '以后加的', '以后加的'][i], i < 2 ? '' : 'l', i < 2 ? BIG : DASH)) } },
    { say: '五，[a:保持简单]：[a:软件]要简单，[a:过程]也要简单。', en: '[a:maintain simplicity]: software **and** process', draw: { ...pair('软件', '过程', 'a', 'a', { y: 50, h: 190 }), ...each('a', seq(2), i => tile(24, 92 + i * 64, 134, 50, ['3 个按钮', '8 个按钮 ✕'][i], i ? 'dim' : 'a', W)), ...each('b', seq(2), i => tile(202, 92 + i * 64, 134, 50, ['一个短会', '五张表格 ✕'][i], i ? 'dim' : 'a', W)) } },
    { say: '5 条放一起。', en: 'five **principles**', draw: each('k', seq(5), i => tile(30, 28 + i * 50, 300, 42, ['客户参与  customer involvement', '增量交付  incremental delivery', '人，不是过程  people not process', '拥抱变化  embrace change', '保持简单  maintain simplicity'][i], ['a', 'b', 'ok', 'l', 'a'][i], { ...W, wait: i * 150 })) },
    { say: '两条都有客户：看重点是[a:一直在]，还是[b:定内容]。', en: '[a:involvement] vs [b:incremental delivery]', draw: { ...pair('客户参与', '增量交付', 'a', 'b', { y: 50, h: 190 }), a: tile(24, 100, 134, 60, '一直在，来评价', 'a', W), b: tile(202, 100, 134, 60, '定这一块放什么', 'b', W), at: label(91, 204, 'closely involved', 'a'), bt: label(269, 204, 'in each increment', 'b') } },
  ],
  after: 5, at: { 'q07.0': 2, 'q07.1': 6, 'q07.2': 4, q08: 3 },
};

// ---- XP 的发布循环 ----
const XP = [['Select user\nstories for\nthis release', 10, 40], ['Break down\nstories to\ntasks', 140, 40], ['Plan\nrelease', 258, 40], ['Develop/\nintegrate/test\nsoftware', 238, 190], ['Release\nsoftware', 130, 190], ['Evaluate\nsystem', 14, 190]], XW = [104, 92, 92, 112, 84, 92];
const ZH = ['挑故事', '拆任务', '计划', '做、合、测', '发布', '评价'];
const xp = (n, on, tone = 'a') => ({ ...each('k', seq(n), i => tile(XP[i][1], XP[i][2], XW[i], 62, XP[i][0], on === 9 || on === i ? tone : '', W)), ...each('t', seq(n), i => label(XP[i][1] + XW[i] / 2, i < 3 ? 120 : 180, ZH[i], on === 9 || on === i ? tone : 'dim', BIG)), ...(n > 1 ? { g0: arrow(116, 71, 137, 71, 'dim') } : {}), ...(n > 2 ? { g1: arrow(234, 71, 255, 71, 'dim') } : {}), ...(n > 3 ? { g2: arrow(341, 104, 341, 186, 'dim') } : {}), ...(n > 4 ? { g3: arrow(236, 221, 217, 221, 'dim') } : {}), ...(n > 5 ? { g4: arrow(128, 221, 109, 221, 'dim'), g5: arrow(24, 186, 24, 106, 'l') } : {}) });
export const n08 = {
  cover: [5, '2 34 356 220'],
  frames: [
    { say: '第 1 步：[a:挑]这一版要做的用户故事。', en: '[a:Select user stories for this release]', draw: xp(1, 0) },
    { say: '第 2 步：把故事[a:拆成任务]。先拆，才好计划。', en: '[a:Break down stories to tasks]', draw: xp(2, 1) },
    { say: '第 3 步：[a:计划]这一版。', en: '[a:Plan release]', draw: xp(3, 2) },
    { say: '第 4 步：[b:开发、集成、测试]，写在同一个框里。', en: '[b:Develop/integrate/test software]', draw: xp(4, 3, 'b') },
    { say: '第 5 步：[ok:发布]软件。', en: '[ok:Release software]', draw: xp(5, 4, 'ok') },
    { say: '第 6 步：[l:评价系统]，再回到第 1 步。圈齐了。', en: '[l:Evaluate system] → back to **Select**', draw: xp(6, 5, 'l') },
    { say: '合上想一遍：挑、拆、计划、做、发布、评价。', en: '**select → break down → plan → develop → release → evaluate**', draw: xp(6, 9) },
    { say: '填图要写[l:原词]。最后一格是[l:评价系统]，不是“拿新故事”。', en: 'use the **exact words**', draw: vote([['Evaluate system', true], ['Get new user stories', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 6, at: { 'q11.0': 1, 'q11.1': 7, 'q11.2': 3, q12: 5 },
};

// ---- XP 最有影响的 4 个做法 ----
export const n12 = {
  cover: [5, '6 26 348 246'],
  frames: [
    { say: '一，[a:用户故事]：需求写成一张小卡片。', en: '[a:user stories] for specification', draw: { p: box(50, 60, 260, 170, '故事卡', 'a'), ...each('k', seq(3), i => tile(68, 96 + i * 42, 224, 34, ['作为学生', '我想先在手机上点餐', '这样就不用排队'][i], 'a', { ...W, wait: i * 250 })) } },
    { say: '二，[ok:重构]：代码一直改好。', en: '[ok:refactoring]', draw: { a: tile(14, 112, 130, 72, 'x1 = a * b', '', { cls: 'data' }), g: arrow(150, 148, 206, 148, 'ok'), t: label(178, 128, '改名', 'ok', BIG), b: tile(214, 112, 132, 72, '总价 = 单价 × 份数', 'ok', W) } },
    { say: '三，[b:测试优先]：先写测试，再写代码。', en: '[b:test-first development]', draw: { a: tile(20, 112, 140, 72, '一，写测试', 'b', W), g: arrow(166, 148, 192, 148, 'dim'), b: tile(200, 112, 140, 72, '二，写代码', '', W) } },
    { say: '四，[l:结对编程]：两个人，一台电脑。', en: '[l:pair programming]', draw: { a: disc(80, 110, 40, 'Raj', 'l'), b: disc(280, 110, 40, 'Wei', 'l'), c: tile(130, 176, 100, 60, '一台电脑', '', BIG), ga: line(108, 140, 146, 174, 'l'), gb: line(252, 140, 214, 174, 'l') } },
    { say: '整套 XP 很少人用：很难和公司的[bad:管理]合在一起。', en: 'a **technical focus**: hard to integrate with [bad:management practice]', draw: vote([['大家只挑这 4 个来用', true], ['大公司都用整套 XP', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '4 个放一起。', en: 'four **key practices**', draw: { ...item(0, '用户故事', 'user stories', 'a'), ...item(1, '重构', 'refactoring', 'ok'), ...item(2, '测试优先', 'test-first development', 'b'), ...item(3, '结对编程', 'pair programming', 'l') } },
  ],
  after: 5, at: { 'q16.0': 5, 'q16.1': 4 },
};

// ---- 用户故事 ----
export const n13 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '故事写三样：[a:谁]、[a:想做什么]、[a:为了什么]。', en: 'As a …, I want …, **so that** …', draw: { p: box(30, 50, 300, 196, '故事卡', 'a'), ...each('t', seq(3), i => text(48, 104 + i * 52, ['As a', 'I want', 'so that'][i], 'l')), ...each('k', seq(3), i => tile(112, 80 + i * 52, 202, 40, ['学生', '先在手机上点餐', '不用排队'][i], 'a', { ...W, wait: i * 250 })) } },
    { say: '[b:团队]把故事[b:拆成任务]。', en: 'the [b:team] breaks it into [b:tasks]', draw: { s: tile(14, 108, 110, 80, '故事：\n手机点餐', 'a', W), ...each('g', seq(3), i => arrow(130, 148, 178, 82 + i * 66, 'b')), ...each('k', seq(3), i => tile(186, 58 + i * 66, 160, 50, ['任务一：显示菜单', '任务二：存订单', '任务三：通知厨房'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '任务用来[l:排进度、估成本]。', en: 'tasks → [l:schedule and cost estimates]', draw: { ...each('k', seq(3), i => tile(14, 58 + i * 58, 150, 46, ['显示菜单', '存订单', '通知厨房'][i], 'b', BIG)), ...each('v', seq(3), i => tile(184, 58 + i * 58, [60, 100, 40][i], 46, ['3 天', '5 天', '2 天'][i], 'l', { ...W, wait: i * 200 })), t: label(230, 254, '一共 10 天', 'l', BIG) } },
    { say: '下一版做哪些，由[ok:客户]挑。', en: 'the [ok:customer] chooses by **priority**', draw: { u: disc(54, 148, 40, 'Siti', 'ok'), g: arrow(98, 148, 140, 148, 'ok'), ...each('k', seq(4), i => tile(148, 44 + i * 54, 150, 44, ['手机点餐', '付款', '换背景颜色', '生日优惠'][i], i < 2 ? 'ok' : 'dim', W)), ...each('m', seq(2), i => label(326, 72 + i * 54, '✓', 'ok', BIG)) } },
    { say: '别对调：客户[ok:挑]，团队[b:拆]。', en: '[ok:customer chooses], [b:team breaks down]', draw: { ...pair('客户', '团队', 'ok', 'b', { y: 50, h: 190 }), a: tile(24, 100, 134, 60, '挑故事', 'ok', BIG), b: tile(202, 100, 134, 60, '拆任务', 'b', BIG), at: label(91, 204, 'choose', 'ok'), bt: label(269, 204, 'break down', 'b') } },
  ],
  after: 4, at: { 'q17.0': 3, 'q17.1': 2, 'q17.2': 0 },
};

// ---- 重构 ----
export const n14 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '以前的想法：[b:提前]为变化做设计。XP 说：[bad:料不准]。', en: 'changes [bad:cannot be reliably anticipated]', draw: { a: tile(14, 60, 150, 56, '猜：会要送餐', 'b', W), g: arrow(170, 88, 200, 88, 'dim'), b: tile(208, 60, 138, 56, '先留好送餐', 'b', W), c: tile(14, 176, 150, 56, '结果：要的是订座', 'bad', W), ga: arrow(170, 204, 200, 204, 'dim'), d: tile(208, 176, 138, 56, '白做了', 'bad', BIG) } },
    { say: '所以[ok:一直改好]代码，等变化真的来，就好改。', en: '[ok:constant code improvement]', draw: { l: arrow(20, 200, 344, 200, 'dim'), ...each('k', seq(4), i => tile(16 + i * 84, 110, 76, 56, ['改名', '去重复', '拆小', '整理'][i], 'ok', { ...BIG, wait: i * 250 })), ...each('g', seq(4), i => line(54 + i * 84, 168, 54 + i * 84, 198, 'dim')), t: label(180, 236, '每天都改一点', 'ok', BIG) } },
    { say: '眼下[l:不急]，也主动改。功能[l:不变]。', en: 'even with [l:no immediate need]', draw: { ...pair('改之前', '改之后', '', 'ok', { y: 40, h: 210 }), a: tile(24, 80, 134, 60, 'x1、tmp、aa', '', W), b: tile(202, 80, 134, 60, '总价、折扣、份数', 'ok', W), at: tile(24, 164, 134, 50, '点餐能用', '', BIG), bt: tile(202, 164, 134, 50, '点餐能用', '', BIG), t: label(180, 274, '功能一样，代码好懂', 'ok', BIG) } },
    { say: '更[ok:好懂]，就少要文档。', en: 'better [ok:understandability], less documentation', draw: { a: tile(14, 112, 110, 72, '清楚的代码', 'ok', W), g: arrow(130, 148, 168, 148, 'dim'), u: disc(212, 148, 38, 'Wei', ''), t: label(212, 222, '“一看就懂”', 'ok', BIG), d: tile(268, 112, 80, 72, '说明书\n不用厚', 'dim', DASH) } },
    { say: '可是动[bad:架构]的重构，[bad:贵很多]。', en: '[bad:architecture refactoring] is much more expensive', draw: { t0: text(14, 82, '改一个名字', '', BIG), a: tile(14, 96, 40, 44, '', 'ok'), t1: text(14, 186, '改架构', 'bad', BIG), b: tile(14, 200, 320, 44, '很多地方都要跟着动', 'bad', { ...W, from: { w: 40 } }) } },
    { say: '“没人要求，也把代码改清楚”，这是[ok:重构]。', en: '[ok:refactoring]', draw: vote([['重构\nrefactoring', true], ['发布小版本\nsmall releases', false], ['做原型\nprototyping', false]]) },
  ],
  after: 2, at: { 'q18.0': 5, 'q18.1': 0, 'q18.2': 4 },
};

// ===== 下面是应会的图 =====

// ---- 为什么要快 ----
export const n01 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '业务变得快：需求写到一半，[bad:又变了]。', en: 'no [bad:stable requirements]', draw: { ...each('k', seq(4), i => tile(14 + i * 86, 60, 76, 56, ['一月\n要点餐', '二月\n要扫码', '三月\n要送餐', '四月\n又要改'][i], i === 3 ? 'bad' : '', { ...W, wait: i * 250 })), a: tile(60, 176, 240, 56, '需求书：写到第 2 章', 'dim', W) } },
    { say: '所以，[a:快点做、快点交]最重要。', en: '[a:rapid development and delivery]', draw: { t0: text(14, 82, '以前', 'dim', BIG), a: tile(70, 58, 270, 44, '一年才交', 'dim', W), t1: text(14, 182, '敏捷', 'a', BIG), ...each('k', seq(6), i => tile(70 + i * 46, 158, 40, 44, '✓', 'a', { ...BIG, wait: i * 120 })), t: label(205, 238, '每两周交一次', 'a', BIG) } },
    { say: '敏捷想做到的：大大[ok:缩短交付时间]。', en: '[ok:reduce the delivery time] radically', draw: { t0: text(14, 82, '以前，第一次拿到', 'dim', BIG), a: tile(14, 96, 330, 44, '12 个月', 'dim', W), t1: text(14, 186, '现在，第一次拿到', 'ok', BIG), b: tile(14, 200, 60, 44, '2 周', 'ok', { ...W, from: { w: 330 } }) } },
    { say: '计划驱动还有用，[l:有些系统]非它不可。', en: 'plan-driven is still [l:essential for some systems]', draw: vote([['刹车系统：先计划清楚', true], ['计划驱动，没有人用了', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { 'q01.0': 2, 'q01.1': 3 },
};

// ---- 敏捷方法想做到什么 ----
export const n03 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '以前的方法，[bad:额外的事]太多。', en: 'too many [bad:overheads]', draw: { ...each('k', seq(6), i => tile(14 + (i % 3) * 114, 60 + Math.floor(i / 3) * 76, 104, 60, ['写报告', '填表', '开会', '画很多图', '再写报告', '写代码'][i], i === 5 ? 'ok' : 'bad', { ...BIG, wait: i * 120 })), t: label(180, 246, '真的在写代码的，只有一格', 'bad', BIG) } },
    { say: '目的一：[ok:减少额外的事]，比如少写文档。', en: 'aim 1: [ok:reduce overheads]', draw: { ...each('k', seq(6), i => tile(14 + (i % 3) * 114, 60 + Math.floor(i / 3) * 76, 104, 60, ['短报告', '写代码', '短会', '写代码', '写代码', '写代码'][i], i === 0 || i === 2 ? 'dim' : 'ok', { ...BIG, wait: i * 120 })) } },
    { say: '目的二：需求变了，[a:很快回应]，不用大返工。', en: 'aim 2: [a:respond quickly] without **excessive rework**', draw: { u: disc(54, 148, 40, 'Siti', ''), g: arrow(98, 148, 150, 148, 'dim'), t: label(124, 128, '改！', 'b', BIG), ...each('k', seq(3), i => tile(158 + i * 64, 116, 58, 64, ['旧的', '旧的', '新的'][i], i === 2 ? 'a' : '', { ...BIG, wait: i === 2 ? 400 : 0 })), t2: label(251, 222, '只加一块', 'a', BIG) } },
    { say: '三个特点：看重[a:代码]、[b:迭代]、快交[ok:能用的软件]。', en: '**code**, **iterative**, **working software**', draw: { ...item(0, '看重代码，多过设计', 'focus on the code', 'a', { y: 70 }), ...item(1, '一轮一轮地做', 'iterative approach', 'b', { y: 146 }), ...item(2, '很快交出能用的', 'deliver working software quickly', 'ok', { y: 222 }) } },
  ],
  after: 3, at: { q04: 1 },
};

// ---- 敏捷什么时候合适 ----
export const n06 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '第一种：做[a:中小型的产品]来卖。应用几乎都这样。', en: '[a:small or medium-sized] product', draw: { a: tile(14, 112, 120, 72, '记账应用', 'a', BIG), ...each('g', seq(3), i => arrow(140, 148, 196, 84 + i * 64, 'dim')), ...each('u', seq(3), i => disc(226, 84 + i * 64, 24, '', 'a')), t: text(262, 154, '很多人买', '', BIG) } },
    { say: '第二种：[b:公司里面]的定制系统，要合两个条件。', en: '[b:custom system] within an organization', draw: { p: box(14, 40, 332, 210, '学校里面', 'b'), a: tile(34, 80, 292, 62, 'Siti 答应每周来看\nclear commitment', 'ok', W), b: tile(34, 162, 292, 62, '外面的规定很少\nfew external rules', 'ok', { ...W, wait: 300 }) } },
    { say: '客户要[ok:肯来]，也要[ok:肯说]，不是给了钱就走。', en: '[ok:become involved] in the development process', draw: { ...pair('肯参与', '给了钱就走', 'ok', 'bad', { y: 50, h: 190 }), a: tile(24, 96, 134, 60, '每周来试一次', 'ok', W), b: tile(202, 96, 134, 60, '“做好了叫我”', 'bad', W), at: label(91, 200, '合适 ✓', 'ok', BIG), bt: label(269, 200, '不合适 ✕', 'bad', BIG) } },
    { say: '客户没空，或者法规很多，就[bad:不合适]。', en: '**two** conditions', draw: vote([['客户肯来，规定又少', true], ['客户没空谈', false], ['有很多法规的飞行系统', false]]) },
  ],
  after: 3, at: { q09: 0 },
};

// ---- XP 极端在哪 ----
export const n07 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '一天，可以[a:做出好几版]。', en: 'builds [a:several times per day]', draw: { l: arrow(20, 180, 344, 180, 'dim'), ...each('k', seq(4), i => tile(24 + i * 80, 100, 68, 50, `第 ${i + 1} 版`, 'a', { ...W, wait: i * 250 })), ...each('t', seq(4), i => label(58 + i * 80, 212, ['9 点', '11 点', '2 点', '5 点'][i], 'dim')) } },
    { say: '[b:每两周]，交一块给 Siti。', en: 'increments to customers [b:every 2 weeks]', draw: { ...each('k', seq(4), i => tile(14 + i * 62, 110, 54, 76, `${i * 2 + 1}–${i * 2 + 2}\n周`, 'b', { ...W, wait: i * 200 })), g: arrow(264, 148, 284, 148, 'b'), u: disc(318, 148, 32, 'Siti', '') } },
    { say: '每一版都跑[ok:所有测试]，[ok:全过]才收。', en: '[ok:all tests] must run successfully', draw: { ...pair('第 3 版', '第 4 版', 'bad', 'ok', { y: 40, h: 212 }), ...each('a', seq(4), i => tile(24 + (i % 2) * 70, 78 + Math.floor(i / 2) * 50, 64, 42, i === 3 ? '✕' : '✓', i === 3 ? 'bad' : 'ok', BIG)), at: label(91, 220, '不收', 'bad', BIG), ...each('b', seq(4), i => tile(202 + (i % 2) * 70, 78 + Math.floor(i / 2) * 50, 64, 42, '✓', 'ok', BIG)), bt: label(269, 220, '收', 'ok', BIG) } },
    { say: '两个数字别对调。', en: 'build vs delivery', draw: cue([['build', '一天好几次', 'several times per day', 'a'], ['deliver', '每两周一次', 'every 2 weeks', 'b'], ['accept', '测试全过', 'all tests pass', 'ok']]) },
  ],
  after: 3, at: { 'q10.0': 2, 'q10.1': 1 },
};

// ---- XP 做法：前 5 个 ----
export const n09 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '[a:增量计划]：故事卡，看[a:时间和优先级]放进来。', en: '[a:incremental planning]: **story cards**', draw: { ...each('k', seq(4), i => tile(14, 44 + i * 54, 140, 44, ['点餐', '付款', '退款', '生日优惠'][i], i < 2 ? 'a' : 'dim', BIG)), g: arrow(160, 100, 206, 130, 'a'), p: box(214, 70, 132, 150, '这一版', 'a'), ...each('v', seq(2), i => tile(228, 108 + i * 52, 104, 42, ['点餐', '付款'][i], 'a', { ...BIG, wait: 200 + i * 200 })) } },
    { say: '[b:小版本]：先交[b:最少但有用]的，以后常常加。', en: '[b:small releases]: the **minimal useful set**', draw: { ...each('b', seq(3), i => box(14 + i * 116, 56, 100, 180, ['第 1 版', '第 2 版', '第 3 版'][i], 'b')), ...each('k', [0, 1, 2, 3, 4, 5], i => { const c = [0, 1, 1, 2, 2, 2][i], r = [0, 0, 1, 0, 1, 2][i]; return tile(24 + c * 116, 92 + r * 46, 80, 38, ['点餐', '付款', '退款'][r], r === c ? 'b' : '', { ...BIG, wait: c * 250 }); }) } },
    { say: '[l:简单设计]：够[l:现在]用就好，不多做。', en: '[l:simple design]: enough **and no more**', draw: vote([['现在要的：付现金、扫码', true], ['明年可能要的：付金币', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '[ok:测试优先]：先写测试。[ok:重构]：代码一直改好。', en: '[ok:test-first], [ok:refactoring]', draw: { ...pair('测试优先', '重构', 'ok', 'ok', { y: 50, h: 190 }), ...each('a', seq(2), i => tile(24, 92 + i * 64, 134, 50, ['一，写测试', '二，写功能'][i], i ? '' : 'ok', W)), ...each('b', seq(2), i => tile(202, 92 + i * 64, 134, 50, ['x1', '改名：总价'][i], i ? 'ok' : '', W)) } },
    { say: '看词认做法。', en: 'match the **words**', draw: cue([['story cards', '增量计划', 'incremental planning', 'a'], ['minimal useful set', '小版本', 'small releases', 'b'], ['no more', '简单设计', 'simple design', 'l'], ['test before code', '测试优先', 'test-first', 'ok']]) },
  ],
  after: 4, at: { 'q13.0': 2, 'q13.1': 1 },
};

// ---- XP 做法：后 5 个 ----
export const n10 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '[l:结对编程]：两个人一起写，[l:互相检查]。', en: '[l:pair programming]: **check each other**', draw: { a: disc(80, 110, 40, 'Raj', 'l'), b: disc(280, 110, 40, 'Wei', 'l'), g: arrow(124, 100, 236, 100, 'l'), ga: arrow(236, 122, 124, 122, 'l'), c: tile(110, 184, 140, 52, '同一段代码', '', BIG) } },
    { say: '[a:集体所有]：代码是大家的，[a:谁都能改]。', en: '[a:collective ownership]: **anyone can change anything**', draw: { ...each('u', seq(3), i => disc(60 + i * 120, 76, 32, ['Raj', 'Wei', 'Aina'][i], 'a')), ...each('k', seq(3), i => tile(14 + i * 116, 180, 100, 56, ['菜单', '付款', '订单'][i], 'a', BIG)), ...each('g', seq(9), i => line(60 + Math.floor(i / 3) * 120, 110, 64 + (i % 3) * 116, 178, 'a')) } },
    { say: '[ok:持续集成]：做完一个任务，[ok:马上合进去]，再测一遍。', en: '[ok:continuous integration]', draw: { a: tile(14, 60, 110, 56, '退款做好了', 'ok', W), g: arrow(130, 88, 170, 110, 'ok'), p: box(178, 50, 168, 130, '整个系统', ''), ...each('k', seq(3), i => tile(190 + (i % 2) * 76, 84 + Math.floor(i / 2) * 46, 68, 38, ['点餐', '付款', '退款'][i], i === 2 ? 'ok' : '', BIG)), t: tile(178, 200, 168, 44, '单元测试：全过 ✓', 'ok', { ...W, wait: 500 }) } },
    { say: '[b:能持续的步调]：[bad:不长期加班]，代码才好。', en: '[b:sustainable pace]: no large amounts of **overtime**', draw: { ...pair('每天到半夜', '准时回家', 'bad', 'b', { y: 50, h: 190 }), a: tile(24, 96, 134, 56, '错越来越多', 'bad', W), b: tile(202, 96, 134, 56, '代码质量好', 'b', W), at: label(91, 200, '撑不久', 'bad', BIG), bt: label(269, 200, '一直撑得下去', 'b', BIG) } },
    { say: '[l:驻场客户]：Siti [l:全职]在团队里。', en: '[l:on-site customer]: a **full-time** team member', draw: { p: box(14, 50, 332, 190, 'XP 团队', ''), ...each('u', seq(4), i => disc(64 + i * 78, 146, 34, ['Raj', 'Wei', 'Aina', 'Siti'][i], i === 3 ? 'l' : '')), t: label(298, 212, '客户', 'l', BIG) } },
    { say: '看词认做法。', en: 'match the **words**', draw: cue([['anyone can change', '集体所有', 'collective ownership', 'a'], ['integrated at once', '持续集成', 'continuous integration', 'ok'], ['no overtime', '能持续的步调', 'sustainable pace', 'b'], ['full-time', '驻场客户', 'on-site customer', 'l']]) },
  ],
  after: 5, at: { 'q14.0': 1, 'q14.1': 3, 'q14.2': 2 },
};

// ---- 做法对应哪条原则 ----
const MP = [['增量开发', '小版本，常常发', 'a'], ['客户参与', '客户全职在团队', 'b'], ['人，不是过程', '结对、共有、不加班', 'ok'], ['应付变化', '定期发布', 'l'], ['保持简单', '一直重构', 'a']];
export const n11 = {
  cover: [0, '4 20 352 256'],
  frames: [
    { say: '左边是[a:原则]，右边是 XP [a:怎么做到]。', en: '**principles** → **XP practices**', draw: { ...each('k', seq(5), i => tile(10, 28 + i * 50, 136, 42, MP[i][0], MP[i][2], BIG)), ...each('g', seq(5), i => arrow(152, 49 + i * 50, 178, 49 + i * 50, 'dim')), ...each('v', seq(5), i => tile(186, 28 + i * 50, 164, 42, MP[i][1], MP[i][2], { ...W, wait: i * 200 })) } },
    { say: '比如[b:客户参与]：别的方法只开几次会，XP 让 Siti [b:天天在]。', en: '[b:customer involvement] → a **full-time** customer', draw: { t0: text(14, 82, '开几次会', 'dim', BIG), ...each('a', seq(5), i => tile(100 + i * 50, 58, 44, 44, i === 0 ? '来' : '', i === 0 ? 'b' : 'dim', W)), t1: text(14, 182, 'XP', 'b', BIG), ...each('b', seq(5), i => tile(100 + i * 50, 158, 44, 44, '来', 'b', { ...W, wait: i * 120 })), ...each('d', seq(5), i => label(122 + i * 50, 238, `周${'一二三四五'[i]}`, 'dim')) } },
    { say: '[ok:人，不是过程]：结对、代码共有、不加班。', en: '[ok:people not process]: pairs, shared code, no long hours', draw: { ...each('k', seq(3), i => tile(30, 56 + i * 66, 300, 52, ['两个人一起写  pair programming', '谁都能改  collective ownership', '准时回家  no long working hours'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '保持简单，靠[ok:一直]重构，不是最后才来一次。', en: '[ok:constant] refactoring', draw: { t0: text(14, 74, '对', 'ok', BIG), ...each('k', seq(8), i => tile(50 + i * 37, 52, 32, 40, '', 'ok', { wait: i * 80 })), t0b: text(50, 118, '每天都改一点', 'ok', BIG), t1: text(14, 194, '错', 'bad', BIG), ...each('v', seq(8), i => tile(50 + i * 37, 172, 32, 40, '', i === 7 ? 'bad' : 'dim')), t1b: text(50, 238, '最后才改一次', 'bad', BIG) } },
  ],
  after: 0, at: { 'q15.0': 3 },
};

// ---- 重构的 3 个例子 ----
export const n15 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '例子一：[bad:重复的代码]，合成一份。', en: 'remove [bad:duplicate code]', draw: { ...each('k', seq(3), i => tile(14, 50 + i * 68, 120, 52, '算折扣', 'bad', BIG)), ...each('g', seq(3), i => arrow(140, 76 + i * 68, 206, 124 + i * 24, 'dim')), b: tile(214, 112, 132, 72, '算折扣（一份）', 'ok', W) } },
    { say: '例子二：[ok:改名字]，一看就懂。', en: '[ok:rename] attributes and methods', draw: { a: tile(20, 70, 130, 56, 'x1', '', { cls: 'data' }), b: tile(20, 166, 130, 56, 'doIt()', '', { cls: 'data' }), g: arrow(156, 98, 204, 98, 'ok'), ga: arrow(156, 194, 204, 194, 'ok'), c: tile(212, 70, 130, 56, 'totalPrice', 'ok', { cls: 'data' }), d: tile(212, 166, 130, 56, 'printBill()', 'ok', { cls: 'data' }) } },
    { say: '例子三：直接写的代码，换成[l:调用库里的方法]。', en: 'inline code → [l:calls to library methods]', draw: { p: box(14, 50, 140, 190, '原来', ''), ...each('k', seq(4), i => tile(26, 84 + i * 36, [110, 84, 100, 70][i], 26, '', '')), g: arrow(162, 148, 200, 148, 'l'), b: tile(208, 84, 138, 44, '调用 sort()', 'l', W), ga: arrow(277, 132, 277, 168, 'l'), c: tile(208, 174, 138, 56, '程序库', 'l', BIG) } },
    { say: '加新功能，[bad:不是]重构。', en: 'refactoring **adds no function**', draw: vote([['给方法起更清楚的名字', true], ['加一个退款功能', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 3, at: { q19: 3 },
};

// ---- 测试优先 ----
export const n16 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '[a:先写测试]，再写代码。', en: '[a:tests before code]', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 112, 96, 72, ['写测试', '写代码', '跑测试'][i], i === 1 ? '' : 'a', { ...BIG, wait: i * 250 })), ...each('g', seq(2), i => arrow(113 + i * 118, 148, 129 + i * 118, 148, 'dim')) } },
    { say: '写测试的时候，[ok:需求就清楚了]。', en: 'it [ok:clarifies the requirements]', draw: { a: tile(14, 60, 150, 56, '需求：学生打折', '', W), g: arrow(170, 88, 200, 88, 'dim'), b: tile(208, 60, 138, 56, '测试怎么写？', 'b', W), q: tile(60, 150, 240, 44, '打几折？毕业了还算吗？', 'bad', { ...W, wait: 300 }), c: tile(60, 210, 240, 44, '问清楚：9 折，在校才算', 'ok', { ...W, wait: 700 }) } },
    { say: '测试是[l:程序]，不是数据，所以[l:自动跑]。', en: '[l:programs], not data', draw: vote([['能自动跑的程序\nprograms', true], ['给人手工检查的数据\ndata', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '加了新功能，[ok:旧的、新的]测试一起跑。', en: '[ok:all previous and new tests]', draw: { ...each('k', seq(6), i => tile(14 + (i % 3) * 114, 64 + Math.floor(i / 3) * 70, 104, 54, i < 5 ? `旧测试 ${i + 1}` : '新测试', i < 5 ? '' : 'a', { ...W, wait: i * 80 })), ...each('m', seq(6), i => label(108 + (i % 3) * 114, 82 + Math.floor(i / 3) * 70, i === 1 ? '✕' : '✓', i === 1 ? 'bad' : 'ok', { ...BIG, wait: 500 + i * 100 })), t: label(180, 236, '新代码弄坏了旧功能，马上知道', 'bad', BIG) } },
  ],
  after: 0, at: { 'q20.0': 1, 'q20.1': 2 },
};

// ---- 客户在测试里做什么 ----
export const n17 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '客户帮忙写[a:验收测试]，给下一版的故事用。', en: '[a:acceptance tests] for the next release', draw: { u: disc(54, 148, 40, 'Siti', 'a'), g: arrow(98, 148, 140, 148, 'a'), p: box(148, 60, 198, 176, '验收测试', 'a'), ...each('k', seq(3), i => tile(162, 94 + i * 46, 170, 38, ['点两份饭，付 RM 10', '付款失败，要说明', '厨房要收到单'][i], '', { ...W, wait: i * 200 })) } },
    { say: '这样，新代码都[ok:确认]过，是 Siti 要的。', en: 'new code is [ok:validated]', draw: { a: tile(14, 112, 96, 72, '新代码', '', BIG), g: arrow(116, 148, 138, 148, 'dim'), b: tile(144, 112, 96, 72, 'Siti 的\n验收测试', 'a', W), ga: arrow(246, 148, 268, 148, 'ok'), c: tile(274, 112, 74, 72, '通过 ✓', 'ok', W) } },
    { say: '麻烦一：客户[bad:没空]，没办法全职。', en: '[bad:limited time]', draw: { ...each('k', seq(5), i => tile(14 + i * 67, 110, 60, 64, `周${'一二三四五'[i]}\n${i === 2 ? '来' : '忙'}`, i === 2 ? 'ok' : 'dim', W)), t: label(180, 222, 'Siti 还要管食堂', 'bad', BIG) } },
    { say: '麻烦二：觉得给了需求就够了，[bad:不太愿意]。', en: 'customers may be [bad:reluctant]', draw: { u: disc(70, 148, 44, 'Siti', ''), q: tile(140, 100, 200, 60, '“需求都给你们了呀”', 'bad', W), t: label(240, 200, 'reluctant = 不太愿意', 'bad', BIG) } },
  ],
  after: 0, at: { q21: 3 },
};

// ---- 一个测试用例写什么 ----
export const n18 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '点餐“份数”的测试用例，写 [l:3 个部分]。', en: '[l:input], [l:tests], [l:output]', draw: { p: box(30, 40, 300, 212, '测试：份数', ''), ...each('k', seq(3), i => tile(48, 74 + i * 56, 264, 46, ['输入  input', '要测的情况  tests', '输出  output'][i], ['a', 'b', 'ok'][i], { ...W, wait: i * 200 })) } },
    { say: '[a:输入]：份数。[b:情况]：太少、刚好、太多。', en: '[b:too low, in range, too high]', draw: { tt: text(14, 72, '输入：份数', 'a', BIG), ...each('k', seq(3), i => tile(14 + i * 114, 92, 104, 64, ['0 份', '1 份', '99 份'][i], i === 1 ? 'ok' : 'bad', W)), ...each('t', seq(3), i => label(66 + i * 114, 186, ['太少', '刚好', '太多'][i], 'b', BIG)) } },
    { say: '[ok:输出]：OK，或者一句[bad:错误信息]。', en: '[ok:OK] or an [bad:error message]', draw: { ...each('k', seq(3), i => tile(14, 58 + i * 62, 110, 48, ['0 份', '1 份', '99 份'][i], '', W)), ...each('g', seq(3), i => arrow(130, 82 + i * 62, 176, 82 + i * 62, 'dim')), ...each('v', seq(3), i => tile(184, 58 + i * 62, 162, 48, ['数量不对', 'OK', '数量不对'][i], i === 1 ? 'ok' : 'bad', { ...W, wait: i * 200 })) } },
    { say: '里面[bad:没有]引言。', en: 'no [bad:introduction]', draw: vote([['输入、测试、输出\ninput, tests, output', true], ['引言、测试、输出\nintroduction, …', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 0, at: { q22: 3 },
};

// ---- 测试自动化 ----
export const n19 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '自动测试会：[a:送输入]，[ok:查结果]，自己跑。', en: '**simulate input**, [ok:check the result]', draw: { a: tile(14, 112, 90, 72, '送出\n“2 份”', 'a', W), g: arrow(110, 148, 134, 148, 'dim'), b: tile(140, 112, 90, 72, '点餐系统', '', BIG), ga: arrow(236, 148, 256, 148, 'dim'), c: tile(262, 112, 86, 72, 'RM 10？\n✓', 'ok', W) } },
    { say: '很快就跑完，所以可以[ok:常常跑]。', en: 'run [ok:quickly and easily]', draw: { t0: text(14, 82, '人手测', '', BIG), a: tile(90, 58, 250, 44, '2 天', 'bad', W), t1: text(14, 182, '自动测', 'ok', BIG), b: tile(90, 158, 40, 44, '', 'ok'), t: text(142, 186, '3 分钟', 'ok', BIG) } },
    { say: '一加功能就跑，新的错[bad:马上抓到]。', en: 'problems [bad:caught immediately]', draw: { l: arrow(20, 170, 344, 170, 'dim'), ...each('k', seq(3), i => tile(24 + i * 110, 90, 92, 52, ['加退款', '跑测试', '修好'][i], ['a', 'bad', 'ok'][i], { ...BIG, wait: i * 300 })), t: label(180, 214, '都在今天，不用等客户投诉', 'ok', BIG) } },
    { say: '测试还是要[l:人先写]，自动的是跑和查。', en: 'written **before** the task', draw: vote([['自动跑，自动查结果', true], ['自动把程序改好', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 0, at: { 'q23.0': 3, 'q23.1': 2 },
};

// ---- 测试优先的 3 个麻烦 ----
export const n21 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '麻烦一：程序员[bad:走捷径]，漏掉例外情况。', en: 'they [bad:take short cuts]', draw: { ...each('k', seq(3), i => tile(30, 56 + i * 66, 220, 52, ['正常付款', '钱不够', '付到一半断网'][i], i ? 'dim' : 'ok', W)), ...each('m', seq(3), i => label(300, 88 + i * 66, i ? '没测' : '测了 ✓', i ? 'bad' : 'ok', BIG)) } },
    { say: '麻烦二：有的[b:很难一点点写]，比如复杂的画面。', en: 'difficult for a [b:complex user interface]', draw: { ...each('k', seq(4), i => tile([14, 236, 14, 236][i], [50, 50, 190, 190][i], 110, 54, ['菜单', '购物车', '付款', '完成'][i], 'b', BIG)), g0: arrow(128, 77, 232, 77, 'dim'), g1: arrow(291, 108, 291, 186, 'dim'), g2: arrow(232, 217, 128, 217, 'dim'), g3: arrow(69, 186, 69, 108, 'dim'), g4: arrow(128, 104, 232, 188, 'dim'), g5: arrow(232, 104, 128, 188, 'dim') } },
    { say: '麻烦三：测试很多，也[bad:不知道全不全]。', en: 'hard to judge [bad:completeness]', draw: { p: box(14, 44, 332, 190, '所有的情况', ''), ...each('k', seq(24), i => tile(30 + (i % 8) * 38, 80 + Math.floor(i / 8) * 48, 32, 38, '', [5, 14, 19, 22].includes(i) ? 'bad' : 'ok', { wait: i * 30 })), t: label(180, 262, '还有几格没测到', 'bad', BIG) } },
    { say: '测试[b:多]，不等于测得[ok:全]。', en: 'many tests ≠ **complete coverage**', draw: vote([['不能确定有没有全覆盖', true], ['每个例外都测过了', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 3, at: { q24: 3 },
};

// ---- 结对编程的好处 ----
export const n22 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '每一行都有[a:两个人]看过，等于随时在审查。', en: 'an [a:informal review] of each line', draw: { ...each('k', seq(4), i => tile(100, 60 + i * 44, [160, 120, 150, 100][i], 32, '', i === 2 ? 'bad' : '')), a: disc(44, 140, 34, 'Raj', 'a'), b: disc(316, 140, 34, 'Wei', 'a'), t: label(180, 256, '“这行写错了”', 'bad', BIG) } },
    { say: '搭档[b:常常换]，知识就[b:传开]了。', en: '[b:spreads knowledge]; pairs are **dynamic**', draw: { ...each('t', seq(3), i => text(14, 82 + i * 66, ['周一', '周二', '周三'][i], '', BIG)), ...each('k', seq(6), i => tile(76 + (i % 2) * 138, 56 + Math.floor(i / 2) * 66, 128, 46, ['Raj + Wei', 'Aina + Siti', 'Raj + Aina', 'Wei + Siti', 'Raj + Siti', 'Wei + Aina'][i], i % 2 ? '' : 'b', { ...W, wait: Math.floor(i / 2) * 300 })) } },
    { say: '有人离开，别人也懂，[ok:风险小]。', en: '[ok:reduces the risk] when members leave', draw: { a: disc(60, 120, 38, 'Raj', 'dim'), at: label(60, 184, '走了', 'dim', BIG), ...each('u', seq(2), i => disc(190 + i * 110, 120, 38, ['Wei', 'Aina'][i], 'ok')), bt: label(245, 184, '都写过这一块', 'ok', BIG) } },
    { say: '两个人一起写，[l:不一定慢]。', en: '[l:not necessarily inefficient]', draw: vote([['不一定低效', true], ['一定慢一半', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { 'q25.0': 2, 'q25.1': 0 },
};
