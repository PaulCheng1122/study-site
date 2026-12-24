// 第 11 章 ②：进度和估算。例子：Raj 和 Wei 给食堂做点餐系统
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, versus, item, vote } from './parts.js';

const JOB = ['画菜单页', '写点餐', '测试'], DAY = ['2 天', '4 天', '1 天'];
// 一棵小树：上面一个，下面三个
const tree = (x, y, w, kids, tone, top = '点餐系统') => ({ tr: tile(x + w / 2 - 42, y, 84, 34, top, tone, W), ...each('tl', seq(3), i => line(x + w / 2, y + 34, x + w / 6 + i * w / 3, y + 66, tone)), ...each('tk', seq(3), i => tile(x + i * w / 3 + 2, y + 66, w / 3 - 4, 44, kids[i], tone, W)) });
// 三条横条：开始在第几格、几格长
const BAR = [[0, 2], [2, 4], [6, 1]];
const gantt = (x, y, u, tone, { wait = 0, names = null } = {}) => each('gb', seq(3), i => tile(x + BAR[i][0] * u, y + i * 38, BAR[i][1] * u, 28, names ? names[i] : '', tone, { ...W, wait: wait && i * wait }));

// ---- 详细进度表 3 步 ----
export const n04 = {
  cover: [2, '8 56 344 172'],
  frames: [
    { say: '第 1 步：把一大块活，[a:拆]成小任务。', en: 'develop a [a:WBS]', draw: { ...tree(40, 80, 280, JOB, 'a') } },
    { say: '第 2 步：每个任务[b:估]要几天，再看谁先谁后。', en: '[b:estimate] effort, identify **dependencies**', draw: { ...each('tk', seq(3), i => tile(14 + i * 122, 116, 88, 44, JOB[i], '', W)), ...each('d', seq(3), i => label(58 + i * 122, 184, DAY[i], 'b', { ...BIG, wait: i * 200 })), ...each('g', seq(2), i => arrow(106 + i * 122, 138, 132 + i * 122, 138, 'b')), t: label(119, 100, '先', 'b'), t2: label(241, 100, '先', 'b') } },
    { say: '第 3 步，也是最后一步：画成[ok:甘特图]。', en: 'create a [ok:Gantt chart]', draw: { ...each('d', seq(7), i => label(109 + i * 34, 80, `${i + 1}`, 'dim')), ...each('n', seq(3), i => text(16, 115 + i * 38, JOB[i], '')), ...gantt(92, 96, 34, 'ok', { wait: 250, names: DAY }), ax: line(92, 212, 330, 212, 'dim') } },
    { say: '为什么先拆？一大块，[bad:没法估]；拆小了，才估得出。', en: 'first the **WBS**, then the **estimate**', draw: { a: tile(20, 70, 140, 130, '点餐系统', '', BIG), at: label(90, 226, '要几天？说不出 ✕', 'bad', BIG), l: line(180, 60, 180, 236, 'dim'), ...each('k', seq(3), i => tile(200, 70 + i * 46, 86, 38, JOB[i], 'ok', W)), ...each('d', seq(3), i => text(298, 94 + i * 46, DAY[i], 'ok', BIG)), bt: label(268, 226, '估得出 ✓', 'ok', BIG) } },
    { say: '[a:拆] → [b:估] → [ok:画]。甘特图在最后。', en: 'the [ok:Gantt chart] is the **last** step', draw: { ...each('f', seq(3), i => tile(24, 40 + i * 78, 110, 48, ['1 拆任务', '2 估时间、排先后', '3 画甘特图'][i], ['a', 'b', 'ok'][i], W)), ...each('e', seq(3), i => text(150, 69 + i * 78, ['Develop a WBS', 'Estimate, find dependencies', 'Create a Gantt chart'][i], ['a', 'b', 'ok'][i])), ...each('g', seq(2), i => arrow(79, 91 + i * 78, 79, 114 + i * 78, 'dim')) } },
  ],
  after: 4, at: { 'q04.0': 1, 'q04.1': 2 },
};

// ---- WBS 和甘特图 ----
const NOUN = ['菜单页', '点餐页', '小票'];
export const n09 = {
  cover: [0, '4 60 352 150'],
  frames: [
    { say: '同一个项目，两张图。[a:WBS] 像一棵树，[b:甘特图]是一条条横条。', en: '[a:hierarchical], like a tree | [b:linear], horizontal bars', draw: { ...tree(8, 80, 162, NOUN, 'a'), l: line(180, 60, 180, 216, 'dim'), ...gantt(194, 84, 22, 'b', { wait: 200 }), a: label(89, 224, 'WBS', 'a', BIG), b: label(271, 224, '甘特图', 'b', BIG) } },
    { say: '[a:WBS] 说的是[a:交出什么]，所以写名词。', en: '**what** the project delivers: **nouns**', draw: { ...tree(40, 70, 280, NOUN, 'a'), t: label(180, 212, '都是东西', 'a', BIG) } },
    { say: '[b:甘特图]说的是[b:什么时候做]，所以写动词。', en: '**when** tasks occur: **verbs**', draw: { ...each('d', seq(7), i => label(109 + i * 34, 70, `${i + 1} 号`, 'dim')), ...each('n', seq(3), i => text(16, 105 + i * 38, JOB[i], 'b')), ...gantt(92, 86, 34, 'b', { wait: 200 }), t: label(180, 222, '都是动作：画、写、测', 'b', BIG) } },
    { say: '日期、长短、谁先谁后，[b:甘特图]才看得出。', en: '[b:dates], [b:durations], [b:dependencies], [b:critical path]', draw: { ...tree(8, 80, 162, NOUN, 'dim'), q: label(89, 224, '哪天做？看不出', 'dim', BIG), l: line(180, 60, 180, 216, 'dim'), ...each('d', [0, 2, 6], (d, i) => label([194, 249, 337][i], 72, `${d + 1} 号`, 'b')), ...gantt(194, 84, 22, 'b', { names: ['2 天', '4 天', ''] }), g0: arrow(232, 114, 246, 120, 'ok'), g1: arrow(318, 152, 334, 158, 'ok'), t: label(271, 224, '哪天、几天、谁先', 'b', BIG) } },
    { say: '[a:WBS] 适合定范围；[b:甘特图]适合跟进度。', en: '[a:scope] | [b:tracking progress]', draw: { r: box(8, 64, 104, 146, '要做的', 'a'), ...each('k', seq(3), i => tile(18, 90 + i * 38, 84, 30, NOUN[i], 'a', W)), x: tile(120, 128, 48, 30, '积分', 'dim', W), xt: label(144, 176, '不做', 'dim'), l: line(180, 60, 180, 216, 'dim'), ...gantt(194, 90, 22, 'b'), n: line(271, 70, 271, 206, 'ok'), nt: label(271, 62, '今天', 'ok', BIG), a: label(89, 238, '定范围', 'a', BIG), b: label(271, 238, '做到哪了', 'b', BIG) } },
    { say: '一行一行对着看。', en: '[a:WBS] or [b:Gantt chart]?', draw: versus('WBS', '甘特图', [['说什么', '交出什么', '什么时候做'], ['样子', '树', '横条'], ['用什么词', '名词', '动词'], ['日期', '没有', '有'], ['谁先谁后', '看不出', '看得出'], ['适合', '定范围', '跟进度']].map(r => [...r, 'a', 'b']), { w: 90, top: 42, h: 34, gap: 5 }) },
    { say: '看到这些词，就知道说的是哪一张。', en: 'match the **words** to the chart', draw: cue([['scope, tree,\ndeliverable', 'WBS', 'work breakdown structure', 'a'], ['date, duration,\ncritical path', '甘特图', 'Gantt chart', 'b']], { w: 130 }) },
  ],
  after: 6, at: { 'q09.0': 3, 'q09.1': 0, 'q09.2': 1 },
};

// ---- 盯着进展：一圈一圈地查 ----
const NODE = [['分活', 8, 40], ['问进展', 130, 40], ['做完了吗？', 252, 40], ['按计划吗？', 252, 130], ['算差多少', 252, 220], ['差得多吗？', 130, 220], ['动手改', 8, 220]];
const H = 44, NW = 100;
const EDGE = { // 名字 → 一段段线，最后一段带箭头
  a: [[108, 62, 126, 62]], b: [[230, 62, 248, 62]], y1: [[302, 40, 302, 12], [302, 12, 58, 12], [58, 12, 58, 36]], n1: [[302, 84, 302, 126]],
  y2: [[252, 152, 208, 152], [208, 152, 208, 88]], n2: [[302, 174, 302, 216]], c: [[252, 242, 234, 242]], n3: [[160, 220, 160, 88]], y3: [[130, 242, 112, 242]], d: [[58, 220, 58, 88]],
};
const WORD = { y1: ['做完', 180, 29], n1: ['没有', 322, 108], y2: ['是', 230, 142], n2: ['不是', 322, 198], n3: ['不多', 143, 160], y3: ['多', 121, 212] };
const loop = (nodes, edges, tone = 'l') => ({
  ...each('nd', seq(7), i => tile(NODE[i][1], NODE[i][2], NW, H, NODE[i][0], nodes === null ? (i > 1 && i !== 4 && i !== 6 ? 'l' : 'a') : nodes.includes(i) ? tone : 'dim', W)),
  ...Object.assign({}, ...Object.entries(EDGE).map(([k, s]) => { const t = edges === null ? 'a' : edges.includes(k) ? tone : 'dim'; return Object.assign({}, ...s.map((p, i) => ({ [`${k}${i}`]: (i === s.length - 1 ? arrow : line)(...p, t) }))); })),
  ...Object.fromEntries(Object.entries(WORD).map(([k, [t, x, y]]) => [`w${k}`, label(x, y, t, edges === null ? '' : edges.includes(k) ? tone : 'dim')])),
});
export const n12 = {
  cover: [7, '2 4 356 268'],
  frames: [
    { say: '先[a:分活]。过几天，[a:问进展]。', en: '**assign work** → **collect status**', draw: loop([0, 1], ['a'], 'a') },
    { say: '问 1：[ok:做完了吗]？做完了，就分新的活。', en: '**complete**? yes → [ok:assign new work]', draw: loop([2, 0], ['y1'], 'ok') },
    { say: '没做完，再问：[a:按计划吗]？是，就过几天再问进展。', en: '**on target**? yes → [a:collect status] again', draw: loop([3, 1], ['n1', 'y2'], 'a') },
    { say: '没按计划，也别急着改。先[b:算差多少]。', en: 'not **on target** → [b:analyze variance]', draw: loop([3, 4], ['n2'], 'b') },
    { say: '[a:差得不多]：不用改，过几天再问进展。', en: '**variance** not **significant** → [a:collect status] again', draw: loop([5, 1], ['c', 'n3'], 'a') },
    { say: '[bad:差得多]，才[bad:动手改]。', en: '**significant** → [bad:take corrective action]', draw: loop([5, 6], ['y3'], 'bad') },
    { say: '改完，回到[ok:分活]。不是回到问进展。', en: 'after the action → back to [ok:assigning work]', draw: loop([6, 0], ['d'], 'ok') },
    { say: '三个问题，一圈一圈地问：[l:做完、按计划、差得多]？', en: '**complete**? **on target**? **significant**?', draw: loop(null, null) },
  ],
  after: 7, at: { 'q12.0': 3, 'q12.1': 4, 'q12.2': 6 },
};

// ---- 估算：两种办法 ----
export const n14 = {
  cover: [2, '8 56 344 180'],
  frames: [
    { say: '点餐系统要花多少力气？有[l:两种]办法估。', en: 'two **estimation techniques**', draw: { q: tile(110, 44, 140, 48, '要花多少力气？', 'l', W), g0: arrow(140, 98, 96, 146, 'dim'), g1: arrow(220, 98, 264, 146, 'dim'), a: tile(24, 152, 136, 52, '凭经验', 'a', BIG), b: tile(200, 152, 136, 52, '用公式', 'b', BIG) } },
    { say: '[a:凭经验]：Raj 看以前的项目，判断这次要多久。', en: '[a:experience-based]: **informed judgment**, **past projects**', draw: { ...each('o', seq(3), i => tile(10, 66 + i * 54, 118, 42, ['考勤：20 天', '订票：35 天', '图章机：25 天'][i], 'dim', W)), g: arrow(134, 141, 162, 141, 'a'), r: disc(198, 141, 32, 'Raj', 'a'), g1: arrow(234, 141, 258, 141, 'a'), n: tile(264, 114, 88, 54, '这次：\n大约 30 天', 'a', { ...W, wait: 400 }) } },
    { say: '[b:用公式]：把大小、人员经验这些数，放进公式里算。', en: '[b:algorithmic cost modeling]: a **formula**', draw: { ...each('o', seq(3), i => tile(10, 66 + i * 54, 106, 42, ['大小', '人员经验', '过程'][i], 'b', W)), ...each('g', seq(3), i => arrow(120, 87 + i * 54, 146, [118, 141, 164][i], 'b')), f: tile(152, 100, 88, 82, '公式', 'b', BIG), gr: arrow(244, 141, 262, 141, 'b'), n: tile(268, 114, 84, 54, '工作量', 'b', { ...BIG, wait: 400 }) } },
    { say: '填进公式的数，也是[bad:估]出来的。所以算完[bad:不等于准]。', en: 'both give an **estimate**', draw: { o: tile(10, 112, 116, 58, '大小：\n大概 5000 行吧', 'bad', W), ot: label(68, 194, '估的', 'bad', BIG), g: arrow(130, 141, 150, 141, 'dim'), f: tile(156, 112, 72, 58, '公式', 'dim', BIG), g1: arrow(232, 141, 252, 141, 'dim'), n: tile(258, 112, 94, 58, '30.27 天', '', D), nt: label(305, 194, '看着准，还是估的', 'bad') } },
    { say: '看它靠的是[a:以前的项目]，还是[b:公式]。', en: 'match the **words** to the technique', draw: cue([['past projects,\njudgment', '凭经验估', 'experience-based', 'a'], ['formula,\nattributes', '用公式算', 'algorithmic cost modeling', 'b']], { w: 122 }) },
  ],
  after: 4, at: { 'q14.0': 1, 'q14.1': 2 },
};

// ---- 凭经验估：为什么不够好 ----
export const n17 = {
  cover: [1, '30 58 300 164'],
  frames: [
    { say: '凭经验估，靠的是[a:以前做过]的项目。', en: 'it rests on **past projects**', draw: { ...each('o', seq(3), i => tile(14, 66 + i * 54, 110, 42, ['考勤', '订票', '图章机'][i], 'a', W)), g: arrow(130, 141, 160, 141, 'a'), r: disc(196, 141, 32, 'Raj', 'a'), g1: arrow(232, 141, 256, 141, 'dim'), n: tile(262, 112, 88, 58, '点餐系统\n？', 'b', W) } },
    { say: '问题 1：新项目和以前的，[bad:没多少共同点]。', en: '**little in common** with earlier ones', draw: { a: disc(118, 140, 74, '', 'a'), at: label(100, 138, '以前的', 'a', BIG), b: disc(242, 140, 74, '', 'b'), bt: label(260, 138, '这一次', 'b', BIG), c: label(180, 246, '重叠的只有一点点', 'bad', BIG), l: line(180, 160, 180, 228, 'bad') } },
    { say: '问题 2：技术变得快，这次要用[b:没用过的]。', en: '[b:unfamiliar techniques]', draw: { a: box(14, 68, 150, 140, '以前用过的', 'a'), a0: tile(28, 98, 122, 38, '网页', 'a', W), a1: tile(28, 152, 122, 38, '数据库', 'a', W), b: box(196, 68, 150, 140, '这次要用的', 'b'), b0: tile(210, 98, 122, 38, '数据库', 'dim', W), b1: tile(210, 152, 122, 38, '刷脸付款', 'b', { ...W, wait: 300 }), t: label(271, 232, '没用过', 'b', BIG) } },
    { say: '问题 3：没做过，花多少钱、多少天，都[bad:很难估准]。', en: '**accurate estimates** are hard', draw: { t0: text(14, 103, '估的', '', BIG), a: tile(64, 78, 120, 40, '30 天', '', W), t1: text(14, 173, '其实', 'bad', BIG), b: tile(64, 148, 276, 40, '70 天', 'bad', { ...W, wait: 400 }) } },
    { say: '不怪经验少。做过再多，碰上[b:新技术]，一样估不准。', en: '**experience** does not cover what is new', draw: { a: tile(20, 60, 140, 50, 'Raj 做过 15 个项目', 'a', W), g: arrow(90, 116, 90, 146, 'dim'), b: tile(20, 152, 140, 50, '一个也没用过\n刷脸付款', 'b', W), g1: arrow(166, 177, 206, 177, 'bad'), c: tile(212, 152, 130, 50, '还是估不准', 'bad', BIG) } },
    { say: '一句话：经验是[a:旧的]，项目是[b:新的]。', en: 'three **problems**', draw: { ...item(0, '和以前不像', 'little in common', 'bad', { y: 76 }), ...item(1, '用的技术不熟', 'unfamiliar techniques', 'bad', { y: 146 }), ...item(2, '很难估准', 'hard to be accurate', 'bad', { y: 216 }) } },
  ],
  after: 5, at: { 'q17.0': 4, 'q17.1': 1 },
};

// ---- 用公式估 ----
const fml = (on, y = 30) => { const t = (k, c) => (on === null || on === k ? c : 'dim'); return { f0: tile(8, y, 84, 46, 'Effort', on === null ? '' : 'dim', BIG), e0: label(106, y + 28, '=', 'dim', BIG), f1: tile(120, y, 44, 46, 'A', t('A', 'a'), BIG), e1: label(177, y + 28, '×', 'dim', BIG), f2: tile(190, y, 62, 46, 'Size', t('S', 'l'), BIG), f3: tile(254, y - 16, 34, 34, 'B', t('B', 'b'), BIG), e2: label(300, y + 28, '×', 'dim', BIG), f4: tile(312, y, 40, 46, 'M', t('M', 'ok'), BIG) }; };
export const n18 = {
  cover: [3, '0 6 360 254'],
  frames: [
    { say: '工作量 = [a:A] × 大小的 [b:B] 次方 × [ok:M]。一个一个看。', en: 'Effort = [a:A] × [l:Size]^[b:B] × [ok:M]', draw: { ...fml(null, 100), t0: label(50, 172, '工作量', ''), t1: label(142, 172, '常数', 'a'), t2: label(221, 172, '大小', 'l'), t3: label(271, 72, '次方', 'b'), t4: label(332, 172, '乘数', 'ok') } },
    { say: '[a:A] 是常数：看是哪家公司、做哪类软件。', en: '[a:A]: a **constant** for the **organization** and **software type**', draw: { ...fml('A'), g0: arrow(94, 150, 134, 82, 'a'), g1: arrow(222, 150, 150, 82, 'a'), a: tile(24, 156, 130, 50, '哪家公司', 'a', BIG), b: tile(176, 156, 130, 50, '哪类软件', 'a', BIG) } },
    { say: '[l:Size] 是大小。最常用的，是[l:代码有多少]。', en: '[l:Size]: **code size** is used most', draw: { ...fml('S'), g: arrow(110, 126, 200, 82, 'l'), a: tile(20, 130, 150, 52, '代码多少', 'l', BIG), at: label(95, 206, '最常用', 'l'), b: tile(196, 130, 70, 52, '功能点', 'dim', W), c: tile(276, 130, 70, 52, '应用点', 'dim', W), bt: label(271, 206, '也可以用', 'dim') } },
    { say: '[b:B] 是次方：项目越大，多花的力气越[b:不成比例]。', en: '[b:B]: **disproportionate effort** of **large projects**', draw: { ...fml('B'), ...each('p', seq(3), i => tile(64 + i * 92, 226 - [20, 40, 80][i], 60, [20, 40, 80][i], '', 'dim')), ...each('q', seq(3), i => tile(64 + i * 92, 226 - [20, 40, 80][i] - [0, 10, 44][i], 60, [0, 10, 44][i] || 1, '', 'b', { wait: 300 })), ...each('n', seq(3), i => label(94 + i * 92, 246, ['大小 1', '大小 2', '大小 4'][i], 'dim')), t: text(8, 118, '橙色：多出来的力气', 'b') } },
    { say: '[ok:M] 是乘数：看[ok:产品、过程、人]。', en: '[ok:M]: a **multiplier** for **product, process and people**', draw: { ...fml('M'), ...each('k', seq(3), i => tile(14 + i * 116, 150, 100, 60, ['产品\n要多可靠', '过程\n怎么做', '人\n多有经验'][i], 'ok', { ...W, wait: i * 200 })), ...each('g', seq(3), i => line(64 + i * 116, 150, 330, 100, 'ok')), g: arrow(330, 100, 332, 82, 'ok') } },
    { say: '[b:B] 和 [ok:M] 最容易对调。看词认。', en: 'which **letter**?', draw: cue([['large projects', 'B 次方', 'disproportionate effort', 'b'], ['product,\nprocess, people', 'M 乘数', 'multiplier', 'ok'], ['organization,\nsoftware type', 'A 常数', 'constant', 'a'], ['code size', 'Size 大小', 'also function points', 'l']], { w: 124 }) },
  ],
  after: 5, at: { 'q18.0': 3, 'q18.1': 4, 'q18.2': 2 },
};

// ---- COCOMO 2 的 4 个子模型 ----
const WAY = ['需求', '设计架构', '写代码'];
const way = (done, y = 90) => ({ rd: line(14, y + 20, 350, y + 20, 'dim'), ...each('w', seq(3), i => tile(20 + i * 116, y, 88, 40, `${WAY[i]}${i < done ? ' ✓' : ''}`, i < done ? 'ok' : 'dim', W)) });
const FOUR = [['应用组合', 'application composition', 'a'], ['早期设计', 'early design', 'b'], ['复用', 'reuse', 'l'], ['架构之后', 'post-architecture', 'ok']];
export const n22 = {
  cover: [1, '8 50 344 170'],
  frames: [
    { say: 'COCOMO 2 有 [l:4 个模型]。看走到哪一步、手上有什么来选。', en: 'four **sub-models**', draw: { ...each('m', seq(4), i => tile(16, 34 + i * 58, 120, 44, FOUR[i][0], FOUR[i][2], BIG)), ...each('e', seq(4), i => text(152, 61 + i * 58, FOUR[i][1], FOUR[i][2])) } },
    { say: '[a:应用组合]：用现成的零件拼。数[a:应用点]。', en: '[a:application composition]: **application points**', draw: { ...each('p', seq(3), i => tile(14, 62 + i * 52, 92, 40, ['登录零件', '菜单零件', '付款零件'][i], 'a', W)), ...each('g', seq(3), i => arrow(110, 82 + i * 52, 150, 82 + i * 52, 'a')), s: box(158, 52, 188, 162, '点餐系统：拼起来', 'a'), ...each('q', seq(3), i => tile(172, 78 + i * 44, 160, 38, ['登录', '菜单', '付款'][i], 'a', { ...W, wait: 200 + i * 250 })) } },
    { say: '[b:早期设计]：需求有了，设计[bad:还没开始]。数[b:功能点]。', en: '[b:early design]: **function points**', draw: { ...way(1), g: arrow(122, 186, 122, 136, 'b'), t: label(122, 206, '现在在这里', 'b', BIG) } },
    { say: '[l:复用]：把拿来的代码接进来。数[l:这些代码]的行数。', en: '[l:reuse]: **reusable** or **generated code**', draw: { a: tile(14, 100, 120, 70, '拿来的代码\n800 行', 'l', W), g: arrow(140, 135, 186, 135, 'l'), s: box(194, 70, 152, 130, '点餐系统', ''), b: tile(208, 100, 124, 34, '自己写的', 'dim', W), c: tile(208, 148, 124, 34, '接进来', 'l', { ...W, wait: 400 }), t: label(74, 194, '数这 800 行', 'l', BIG) } },
    { say: '[ok:架构之后]：架构定好了。数[ok:源代码]的行数。', en: '[ok:post-architecture]: **lines of source code**', draw: { ...way(2), g: arrow(238, 186, 238, 136, 'ok'), t: label(238, 206, '现在在这里', 'ok', BIG) } },
    { say: '早期设计，是设计[b:还没开始]，[bad:不是]做到一半。', en: '[b:early design]: the design has **not started**', draw: { ...way(1, 120), g: arrow(122, 66, 122, 114, 'b'), t: label(122, 54, '✓ 早期设计', 'ok', BIG), g2: arrow(180, 216, 180, 166, 'bad'), t2: label(180, 236, '✕ 设计做到一半', 'bad', BIG) } },
    { say: '看它[l:数的是什么]，就认得出模型。', en: 'match the **words** to the sub-model', draw: cue([['application\npoints', '应用组合', 'application composition', 'a'], ['function points', '早期设计', 'early design', 'b'], ['reused code', '复用', 'reuse', 'l'], ['lines of\nsource code', '架构之后', 'post-architecture', 'ok']], { w: 114 }) },
  ],
  after: 6, at: { 'q22.0': 2, 'q22.1': 1, 'q22.2': 3 },
};

// ===== 下面是应会的图 =====
const DASH = { cls: 'word dash' };

// ---- 规划和监控：5 项活动 ----
const ACT5 = [['搭环境', 'a'], ['排进度', 'b'], ['安排人', 'l'], ['评办法', 'ok'], ['盯进展', 'bad']];
const act5 = (on, more) => ({ ...each('s', seq(5), i => tile(6 + i * 72, 26, 58, 36, ACT5[i][0], on === null || on === i ? ACT5[i][1] : 'dim', W)), ...each('a', seq(4), i => arrow(66 + i * 72, 44, 76 + i * 72, 44, 'dim')), ...more });
export const n01 = {
  cover: [1, '4 20 352 226'],
  frames: [
    { say: '项目一批准，先[a:搭好环境]：怎么沟通、在哪干活、按什么步骤。', en: '[a:establish] the project **environment**', draw: act5(0, each('k', seq(3), i => tile(10 + i * 117, 114, 106, 84, ['怎么沟通\n每天 9 点碰头', '在哪干活\n2 台电脑', '按什么步骤\n先测，再交'][i], 'a', { ...W, wait: i * 200 }))) },
    { say: '再[b:排进度]。', en: '[b:schedule] the work', draw: act5(1, { ...each('d', seq(7), i => label(109 + i * 34, 104, `${i + 1}`, 'dim')), ...each('n', seq(3), i => text(16, 139 + i * 38, JOB[i], '')), ...gantt(92, 120, 34, 'b', { wait: 250 }) }) },
    { say: '然后[l:安排人和资源]。', en: '[l:staff] and **allocate resources**', draw: act5(2, { ...each('u', seq(3), i => disc(64, 112 + i * 60, 24, ['Raj', 'Wei', '平板'][i], '')), ...each('g', seq(3), i => arrow(94, 112 + i * 60, 142, 112 + i * 60, 'l')), ...each('k', seq(3), i => tile(150, 90 + i * 60, 170, 44, ['画菜单页、写点餐', '测试', '借给 Wei 测试用'][i], 'l', { ...W, wait: i * 200 })) }) },
    { say: '做的时候，看看[ok:做事的办法]好不好。', en: '[ok:evaluate] **work processes**', draw: act5(3, { a: tile(90, 88, 180, 42, '每天 9 点碰头', '', W), ga: arrow(180, 134, 180, 152, 'dim'), b: tile(90, 156, 180, 42, '老有人赶不到', 'bad', W), gb: arrow(180, 202, 180, 220, 'ok'), c: tile(90, 224, 180, 42, '改成 10 点', 'ok', { ...W, wait: 300 }) }) },
    { say: '还要[bad:盯着进展]，偏了就改。', en: '[bad:monitor] progress and **make corrections**', draw: act5(4, { h0: text(12, 121, '计划', 'dim', BIG), a: tile(60, 94, 120, 42, '写点餐：4 天', 'dim', W), h1: text(12, 185, '实际', 'bad', BIG), b: tile(60, 158, 180, 42, '写点餐：6 天', 'bad', { ...W, wait: 200 }), g: arrow(150, 204, 150, 222, 'ok'), c: tile(60, 226, 180, 40, '请 Wei 来帮忙', 'ok', { ...W, wait: 400 }) }) },
    { say: '这一套[a:贯穿整个项目]：开头力气最大，后面每一轮都有。', en: 'it goes on until the [a:end] of the project', draw: act5(null, { ...each('b', seq(5), i => tile(24 + i * 66, 222 - [110, 62, 54, 48, 44][i], 48, [110, 62, 54, 48, 44][i], '', 'a', { wait: i * 150 })), ax: line(14, 223, 346, 223, 'dim'), ...each('t', seq(5), i => label(48 + i * 66, 248, `第 ${i + 1} 轮`, '')) }) },
  ],
  after: 5, at: { 'q01.0': 0, 'q01.1': 5 },
};

// ---- 两张进度表，一粗一细 ----
const ROUND = [['学生能点餐', '学生能付款'], ['学生能退款', '经理能改菜单'], ['学生能预约', '经理能看账']];
export const n03 = {
  cover: [1, '6 44 348 200'],
  frames: [
    { say: '进度表有两张。[a:粗]的管全部几轮，[b:细]的只管一轮。', en: '[a:iteration schedule] and [b:detailed work schedule]', draw: { h0: text(14, 58, '粗的', 'a', BIG), ...each('k', seq(3), i => tile(14 + i * 112, 70, 108, 50, `第 ${i + 1} 轮`, 'a', W)), ga: line(126, 122, 30, 176, 'dim'), gb: line(234, 122, 330, 176, 'dim'), h1: label(180, 162, '细的', 'b', BIG), b: box(30, 178, 300, 66, '第 2 轮', 'b'), ...each('t', seq(6), i => tile(42 + i * 47, 204, 41, 28, '', 'b')) } },
    { say: '[a:粗的]：有哪几轮，每一轮做哪些[a:用户故事]。', en: '[a:project iteration schedule]: **use cases** or [a:user stories]', draw: { ...each('n', seq(3), i => text(12, 91 + i * 62, `第 ${i + 1} 轮`, 'a', BIG)), ...each('k', seq(6), n => tile(78 + (n % 2) * 138, 62 + Math.floor(n / 2) * 62, 130, 46, ROUND[Math.floor(n / 2)][n % 2], 'a', { ...W, wait: Math.floor(n / 2) * 250 })) } },
    { say: '[b:细的]：一轮之内有哪些任务，谁先谁后。', en: '[b:detailed work schedule]: tasks and their **dependencies**', draw: { b: box(10, 66, 340, 150, '第 2 轮', 'b'), ...each('t', seq(3), i => tile(24 + i * 110, 112, 92, 60, ['画退款页\n2 天', '写退款\n3 天', '测试\n1 天'][i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(2), i => arrow(118 + i * 110, 142, 132 + i * 110, 142, 'b')), t: label(180, 198, '前一个做完，才能做后一个', 'b') } },
    { say: '细的[b:一轮一轮]写：这一轮做完，才写下一轮的。', en: 'prepared when an iteration [b:is finished]', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 60, 100, 50, `第 ${i + 1} 轮${i ? '' : ' ✓'}`, i ? 'dim' : 'ok', W)), ...each('g', seq(3), i => arrow(64 + i * 116, 114, 64 + i * 116, 146, i === 1 ? 'b' : 'dim')), ...each('v', seq(3), i => tile(14 + i * 116, 154, 100, 60, ['细的 ✓\n写过了', '细的\n现在写', '细的\n还不写'][i], ['ok', 'b', 'dim'][i], i === 2 ? DASH : { ...W, wait: i * 300 })) } },
    { say: '写的时候，要看上一轮的[l:反馈]和[l:进展]。', en: 'uses the [l:feedback] and the [l:progress] so far', draw: { a: tile(12, 72, 160, 58, '反馈\nSiti：“退款更急”', 'l', W), b: tile(12, 162, 160, 58, '进展\n上一轮晚了 2 天', 'l', W), ga: arrow(178, 101, 214, 128, 'l'), gb: arrow(178, 191, 214, 164, 'l'), c: tile(222, 110, 126, 72, '第 2 轮\n细的进度表', 'b', { ...W, wait: 300 }) } },
    { say: '项目刚开始，有的是[a:粗的]那张。细的还没写全。', en: 'which one exists at the **start**?', draw: vote([['全部几轮，各做什么\nproject iteration schedule', true], ['每一轮的详细任务\ndetailed work schedule', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { 'q03.0': 1, 'q03.1': 3 },
};

// ---- 关键路径 ----
// late：写点餐晚了几天；tone：三个任务的颜色；mx：说明书从第几天开始
const track = ({ late = 0, tones = ['', '', ''], mx = 0, mt = 'dim' } = {}, more) => ({ ...each('d', seq(8), i => label(40 + i * 40, 70, `${i + 1}`, 'dim')), k0: tile(20, 86, 78, 50, '画菜单页', tones[0], W), k1: tile(100, 86, 158 + late * 40, 50, '写点餐', tones[1], W), k2: tile(260 + late * 40, 86, 38, 50, '测试', tones[2], W), m: tile(20 + mx * 40, 160, 118, 44, '写说明书', mt, W), h: text(20, 48, '第几天', 'dim'), ...more });
export const n05 = {
  cover: [3, '10 40 344 176'],
  frames: [
    { say: '画菜单页、写点餐、测试，[a:一个接一个]，一共 7 天。', en: 'a [a:sequence of tasks]', draw: track({ tones: ['a', 'a', 'a'] }, { e: line(299, 78, 299, 224, 'a'), t: label(299, 246, '第 7 天做完', 'a', BIG) }) },
    { say: '写点餐晚一天，测试跟着晚，[bad:整个项目也晚一天]。', en: 'one is late → the [bad:entire project] is late', draw: track({ late: 1, tones: ['dim', 'bad', 'bad'] }, { e: line(339, 78, 339, 224, 'bad'), t: label(290, 246, '第 8 天才做完', 'bad', BIG) }) },
    { say: '说明书只要 3 天。[ok:晚几天开始]，也不要紧。', en: 'a delay here does **not** delay the project', draw: track({ tones: ['dim', 'dim', 'dim'], mx: 3, mt: 'ok' }, { g: arrow(24, 182, 134, 182, 'ok'), e: line(299, 78, 299, 224, 'dim'), t: label(200, 246, '还是第 7 天做完 ✓', 'ok', BIG) }) },
    { say: '[bad:拖不得]的那一串，就叫[bad:关键路径]。', en: '[bad:critical path]: cannot be **delayed**', draw: track({ tones: ['bad', 'bad', 'bad'], mx: 3 }, { t: label(160, 246, '关键路径：上面这 3 个', 'bad', BIG) }) },
    { say: '关键，说的是[bad:拖不得]，不是重要，也不是难。', en: 'a [bad:delay] here delays the project', draw: vote([['拖了它，整个项目就拖', true], ['它是最重要的任务', false], ['它是最难的任务', false]], { y: 48, gap: 70, h: 50 }) },
  ],
  after: 4, at: { 'q05.0': 3, 'q05.1': 2 },
};

// ---- WBS：把项目拆成树 ----
const PHASE = ['规划', '开发', '测试'], PACK = ['写需求', '做点餐页', '做付款页', '测点餐'], UP = [0, 1, 1, 2];
const deep = (on, more) => { const t = (i, c) => (on === null || on === i ? c : 'dim'); return { top: tile(130, 34, 100, 42, '点餐系统', t(0, 'a'), W), ...each('x', seq(3), i => line(180, 76, 62 + i * 118, 112, 'dim')), ...each('p', seq(3), i => tile(18 + i * 118, 112, 88, 42, PHASE[i], t(1, 'b'), W)), ...each('y', seq(4), i => line(62 + UP[i] * 118, 154, 50 + i * 87, 190, 'dim')), ...each('q', seq(4), i => tile(11 + i * 87, 190, 78, 42, PACK[i], t(2, 'ok'), W)), ...more }; };
export const n06 = {
  cover: [0, '4 28 352 210'],
  frames: [
    { say: 'WBS 从大目标，一层层拆到小块。画出来像[l:一棵树]。', en: 'work breakdown structure: like a [l:tree]', draw: deep(null) },
    { say: '最上面是[a:项目目标]：最后要交出什么。', en: '[a:project objective]: the final goal or **deliverable**', draw: deep(0) },
    { say: '中间是[b:大阶段]：很大的几类活。', en: '[b:major phases]: broad categories of work', draw: deep(1) },
    { say: '最下面是[ok:工作包]：小块的活，能分给一个人。', en: '[ok:work packages] can be **assigned** to people', draw: deep(2, each('u', seq(4), i => label(50 + i * 87, 260, ['Raj', 'Raj', 'Wei', 'Wei'][i], 'ok', { ...BIG, wait: i * 150 }))) },
    { say: '还有[l:任务依赖]：工作包之间，谁先谁后。', en: '[l:task dependencies]', draw: deep(2, { ga: arrow(16, 250, 344, 250, 'l'), t: label(180, 276, '先写需求，再做页面，最后测', 'l', BIG) }) },
    { say: '课件两页说法不一样。考对照题，按[ok:第 39 页]答。', en: 'in the comparison: **WBS** shows [bad:no] dependencies', draw: { a: tile(14, 90, 158, 76, '第 34 页\nWBS 里有任务依赖', 'dim', W), b: tile(188, 90, 158, 76, '第 39 页的对照表\nWBS 不显示依赖', 'ok', W), t: label(267, 196, '✓ 按这个答', 'ok', BIG) } },
    { say: '[ok:work package] 是一块“活”，不是软件的安装包。', en: '[ok:work package] = a unit of **work**', draw: vote([['一块活：做付款页', true], ['软件的安装包', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 6, at: { q06: 3 },
};

// ---- 怎么做出 WBS：6 步 ----
const STEP6 = [['定范围', 'a'], ['拆工作包', 'a'], ['分人、定先后', 'a'], ['定日期', 'b'], ['画甘特图', 'b'], ['跟进、调整', 'b']];
const six = (on, more) => ({ ...each('s', seq(6), i => tile(8, 26 + i * 41, 104, 34, `${i + 1} ${STEP6[i][0]}`, i === on ? STEP6[i][1] : 'dim', W)), pg: box(128, 26, 224, 239, '', STEP6[on][1]), ...more });
export const n07 = {
  cover: [3, '4 22 352 248'],
  frames: [
    { say: '第 1 步：定[a:范围]和目标。做什么，不做什么。', en: 'define the project [a:scope] and objectives', draw: six(0, { a: tile(144, 52, 192, 46, '目标：中午不排长队', 'a', W), b: tile(144, 118, 192, 46, '做：点餐、付款', 'a', W), c: tile(144, 184, 192, 46, '不做：进货', 'dim', DASH) }) },
    { say: '第 2 步：[a:拆]成工作包。', en: 'break down into [a:work packages]', draw: six(1, { t: tile(186, 56, 108, 42, '点餐系统', '', W), ...each('l', seq(3), i => line(240, 98, 170 + i * 70, 148, 'a')), ...each('k', seq(3), i => tile(138 + i * 70, 148, 64, 54, ['菜单页', '点餐页', '付款页'][i], 'a', { ...W, wait: i * 200 })) }) },
    { say: '第 3 步：[a:分给谁]，谁先谁后。', en: 'assign tasks and [a:dependencies]', draw: six(2, { ...each('k', seq(3), i => tile(144, 48 + i * 70, 96, 46, ['菜单页', '点餐页', '付款页'][i], 'a', W)), ...each('g', seq(2), i => arrow(192, 97 + i * 70, 192, 115 + i * 70, 'a')), ...each('u', seq(3), i => disc(300, 71 + i * 70, 24, ['Raj', 'Raj', 'Wei'][i], '', { wait: i * 200 })), ...each('l', seq(3), i => line(242, 71 + i * 70, 274, 71 + i * 70, 'dim')) }) },
    { say: '第 4 步：定起止日期，还有[b:里程碑]。', en: 'timelines and [b:milestones]', draw: six(3, { ...each('k', seq(3), i => tile(144, 48 + i * 48, 78, 38, ['菜单页', '点餐页', '付款页'][i], '', W)), ...each('d', seq(3), i => tile(230, 48 + i * 48, 106, 38, ['1 到 2 号', '3 到 6 号', '7 到 9 号'][i], 'b', { ...W, wait: i * 200 })), m: tile(144, 202, 192, 42, '6 号：能点餐了', 'l', { ...W, wait: 700 }) }) },
    { say: '第 5 步：画成[b:甘特图]。', en: 'visualize with a [b:Gantt chart]', draw: six(4, { ...each('t', seq(3), i => label(162 + [0, 60, 120][i], 62, ['1 号', '4 号', '7 号'][i], 'dim')), ...each('v', seq(3), i => line(152 + i * 60, 72, 152 + i * 60, 236, 'dim')), ...each('b', seq(3), i => tile(152 + [0, 2, 6][i] * 20, 86 + i * 50, [2, 4, 3][i] * 20, 36, ['菜单', '点餐页', '付款页'][i], 'b', { ...W, wait: i * 250 })) }) },
    { say: '第 6 步：跟着[b:进展]调整。', en: '**track** progress and [b:adjust]', draw: six(5, { h0: text(142, 58, '点餐页晚了 1 天', 'bad', BIG), a: tile(144, 76, 80, 38, '点餐页', 'bad', W), a1: tile(224, 76, 22, 38, '', 'bad', { wait: 200 }), g: arrow(239, 122, 239, 156, 'b'), t: text(250, 144, '往后挪', 'b', BIG), b: tile(224, 164, 66, 38, '付款页', 'dim', DASH), c: tile(246, 212, 66, 38, '付款页', 'b', { ...W, from: { x: 224, y: 164 }, wait: 500 }) }) },
    { say: '前 3 步[a:拆和分]，后 3 步[b:排时间、画图、跟进]。', en: 'first of all: define the [a:scope]', draw: { ba: box(10, 36, 164, 220, '拆和分', 'a'), bb: box(186, 36, 164, 220, '排、画、跟', 'b'), ...each('k', seq(6), i => tile(24 + Math.floor(i / 3) * 176, 74 + (i % 3) * 58, 136, 44, `${i + 1} ${STEP6[i][0]}`, STEP6[i][1], W)) } },
  ],
  after: 6, at: { q07: 0 },
};

// ---- 甘特图 ----
const day = i => 98 + i * 36;
const gbar = (tone, names, more) => ({ ...each('d', seq(7), i => label(day(i) + 18, 58, `${i + 1} 号`, 'dim')), ...each('n', seq(3), i => text(12, 97 + i * 56, JOB[i], '', W)), ...each('b', seq(3), i => tile(day(BAR[i][0]), 74 + i * 56, BAR[i][1] * 36, 36, names[i], tone, W)), ...more });
const NOTE = ['', '', ''];
export const n08 = {
  cover: [1, '4 40 352 192'],
  frames: [
    { say: '甘特图：日历上，一条条[b:横条]。', en: '[b:horizontal bars] on a **calendar**', draw: gbar('b', NOTE) },
    { say: '条越[b:长]，任务要做得越[b:久]。', en: 'the length shows the [b:duration]', draw: gbar('b', ['2 天', '4 天', '1 天']) },
    { say: '条从哪里开始，就是[a:哪天开始做]。', en: 'the [a:start date]', draw: gbar('b', NOTE, { ...each('g', seq(3), i => arrow(day(BAR[i][0]) + 4, 252, day(BAR[i][0]) + 4, 114 + i * 56, 'a')), ...each('t', seq(3), i => label([112, 176, 316][i], 272, ['1 号开始', '3 号开始', '7 号开始'][i], 'a')) }) },
    { say: '[l:predecessor]：前面要先做完的那个。', en: 'the [l:predecessor] of a task', draw: gbar('dim', NOTE, { b0: tile(day(0), 74, 72, 36, '先做完', 'l', W), b1: tile(day(2), 130, 144, 36, '才能开始', '', { ...W, wait: 300 }), g: arrow(166, 112, 176, 127, 'l'), t: label(216, 246, '画菜单页，是写点餐的 predecessor', 'l') }) },
    { say: '还看得到[ok:谁来做]。', en: 'the [ok:resources] assigned', draw: gbar('ok', ['Raj', 'Raj', 'Wei']) },
    { say: '[bad:关键路径]也能标出来：拖不得的那一串。', en: 'the [bad:critical path]', draw: gbar('bad', NOTE, { n3: text(12, 253, '写说明书', 'dim', W), m: tile(day(0), 230, 108, 36, '晚一点没关系', 'dim', W) }) },
    { say: '[l:predecessor] 说的是任务，不是人。', en: '[l:predecessor]: a **task** that must finish first', draw: vote([['排在前面、要先做完的任务', true], ['以前的员工', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 6, at: { 'q08.0': 1, 'q08.1': 3 },
};

// ---- 做事的办法好不好 ----
export const n11 = {
  cover: [4, '6 44 348 200'],
  frames: [
    { say: '停下来问自己。第 1 问：[a:沟通]够不够？', en: '[a:communication procedures]', draw: { a: disc(50, 146, 34, 'Raj', ''), t0: label(76, 88, '“菜单价钱我改了”', 'a'), g: arrow(90, 146, 164, 146, 'dim'), x: label(184, 152, '✕', 'bad', BIG), g1: line(204, 146, 266, 146, 'dim'), b: disc(306, 146, 34, 'Wei', 'a'), t1: label(284, 212, '“没人告诉我啊”', 'a', { wait: 400 }) } },
    { say: '第 2 问：和[b:用户]合作得好不好？', en: 'do we work well with the [b:user]?', draw: { u: disc(50, 146, 34, 'Siti', 'b'), ...each('q', seq(3), i => tile(100, 58 + i * 62, 138, 46, ['周一：能退款吗？', '周三：能退款吗？', '周五：能退款吗？'][i], 'b', { ...W, wait: i * 250 })), ...each('t', seq(3), i => text(254, 86 + i * 62, '没人回', 'bad', { ...BIG, wait: i * 250 + 100 })) } },
    { say: '第 3 问：[l:截止日]赶上了没有？为什么？', en: 'did we meet the [l:deadlines]? **why**?', draw: { l: arrow(16, 130, 348, 130, 'dim'), a: disc(130, 130, 10, '', 'l'), at: label(130, 100, '说好 10 号', 'l', BIG), b: disc(276, 130, 10, '', 'bad'), bt: label(276, 100, '其实 13 号', 'bad', BIG), w: tile(70, 180, 220, 46, '为什么？等价钱，等了 3 天', '', { ...W, wait: 400 }) } },
    { say: '第 4 问：有没有漏掉[bad:大问题]？以后怎么避免？', en: 'did we miss any [bad:major issues]?', draw: { ...each('k', seq(3), i => tile(40, 56 + i * 64, 210, 48, ['点餐，想到了', '付款，想到了', '200 个人同时用，没想到'][i], i === 2 ? 'bad' : 'dim', { ...W, wait: i * 200 })), ...each('v', seq(3), i => label(290, 85 + i * 64, i === 2 ? '✕' : '✓', i === 2 ? 'bad' : 'ok', BIG)) } },
    { say: '第 5 问：哪里做得[ok:特别好]？哪里[bad:卡住]了？', en: 'what [ok:went well]? where were the [bad:bottlenecks]?', draw: { ...each('n', seq(3), i => text(12, 87 + i * 62, ['设计', '写程序', '等批准'][i], '', BIG)), ...each('b', seq(3), i => tile(76, 58 + i * 62, [36, 72, 200][i], 46, ['1 天', '2 天', '8 天'][i], ['ok', 'ok', 'bad'][i], { ...W, wait: i * 250 })), t0: text(160, 87, '很顺', 'ok', BIG), t1: label(176, 250, '卡在这里', 'bad', BIG) } },
    { say: '评的是[ok:做事的办法]，[bad:不是]软件好不好。', en: '[ok:processes], not the software', draw: vote([['沟通够不够？', true], ['截止日赶上了没有？', true], ['这个按钮好不好用？', false]], { y: 48, gap: 70, h: 50 }) },
  ],
  after: 5, at: { 'q11.0': 5, 'q11.1': 4 },
};

// ---- 来不及了：砍功能，不推日期 ----
const LEFT4 = ['点餐 ✓', '付款 ✓', '小票', '换颜色'];
const fence = (tone, t) => ({ e: line(262, 50, 262, 236, tone), et: label(262, 40, t, tone, BIG) });
export const n13 = {
  cover: [2, '6 26 348 220'],
  frames: [
    { say: '每一轮结束，都交出一个[a:增量]。', en: 'an [a:increment] at the **end of each iteration**', draw: { l: arrow(12, 110, 350, 110, 'dim'), ...each('k', seq(3), i => tile(14 + i * 108, 84, 92, 52, `第 ${i + 1} 轮`, '', W)), ...each('g', seq(3), i => arrow(104 + i * 108, 140, 104 + i * 108, 172, 'a')), ...each('v', seq(3), i => tile(66 + i * 108, 178, 76, 44, `增量 ${i + 1}`, 'a', { ...W, wait: i * 300 })) } },
    { say: '两周的活，日子快到了，还有两样[bad:没做完]。', en: 'when **time is short**', draw: { ...fence('l', '交付日'), ...each('k', seq(4), i => tile(24, 62 + i * 44, 130, 36, LEFT4[i], i < 2 ? 'ok' : 'bad', i < 2 ? W : DASH)), ...each('t', seq(2), i => text(166, 173 + i * 44, '没做完', 'bad', BIG)) } },
    { say: '那就[ok:缩小范围]，少放几个功能。', en: 'the [ok:scope is reduced]', draw: { ...fence('l', '交付日'), b: box(14, 54, 170, 96, '', 'ok'), ...each('k', seq(4), i => (i < 2 ? tile(34, 62 + i * 44, 130, 36, LEFT4[i], 'ok', W) : tile(34, 170 + (i - 2) * 38, 130, 32, LEFT4[i], 'dim', { ...DASH, from: { x: 24, y: 62 + i * 44 } }))), g: arrow(190, 102, 254, 102, 'ok', { wait: 300 }), t: label(222, 90, '按时交', 'ok', { wait: 300 }), t1: text(174, 210, '这次不放', 'dim', BIG) } },
    { say: '交付日期，[bad:从来不往后推]。', en: 'the [bad:delivery schedule] is **never extended**', draw: { l: arrow(14, 150, 350, 150, 'dim'), a: disc(140, 150, 13, '', 'l'), at: label(140, 118, '说好 14 号', 'l', BIG), g: arrow(160, 190, 280, 190, 'bad'), x: label(220, 222, '✕ 不能推', 'bad', BIG), b: disc(290, 150, 13, '', 'dim'), bt: label(290, 118, '18 号？', 'dim', BIG) } },
    { say: '做不完，砍的是[ok:功能]，不是[bad:日期]。', en: 'reduce the [ok:scope], not extend the [bad:schedule]', draw: vote([['少放两样，按时交\nreduce the scope', true], ['晚几天，全做完再交\nextend the schedule', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '平常看到 [b:never] 要怀疑。这里，课件真的这么说。', en: '[b:never] extended: true here', draw: { a: tile(20, 80, 146, 64, 'never\n平常要怀疑', 'dim', W), at: label(93, 176, '常常说得太满', 'dim', BIG), b: tile(194, 80, 146, 64, 'never extended\n这里是对的', 'ok', W), bt: label(267, 176, '✓ 交付日期不推', 'ok', BIG) } },
  ],
  after: 4,
};

// ---- 越早估，越不准 ----
const CONE = [98, 62, 40, 20, 3], CX = i => 44 + i * 68, STAGE = ['可行性', '需求', '设计', '写代码', '交付'];
const cone = (n, tone, more) => ({ mid: line(20, 140, 344, 140, 'dim'), ...each('b', seq(5), i => (i < n ? tile(CX(i) - 14, 140 - CONE[i], 28, CONE[i] * 2, '', tone(i), { wait: i * 120 }) : null)), ...each('t', seq(5), i => label(CX(i), 264, STAGE[i], i < n ? '' : 'dim', BIG)), ...more });
export const n15 = {
  cover: [4, '10 34 344 216'],
  frames: [
    { say: '刚开始就估，可能差得很远：[bad:四分之一，到 4 倍]。', en: '**feasibility**: from [bad:0.25x] to [bad:4x]', draw: cone(1, () => 'bad', { a: text(68, 50, '4x：估多了', 'bad', BIG), m: text(68, 126, 'x：真实的数', 'ok', BIG), b: text(68, 240, '0.25x：估少了', 'bad', BIG) }) },
    { say: '比如真的要 [ok:40 天]，一开始可能估成 [bad:10 天，也可能 160 天]。', en: '**0.25** × 40 = [bad:10], **4** × 40 = [bad:160]', draw: { ...each('n', seq(3), i => text(12, 89 + i * 62, ['最少', '真的', '最多'][i], ['bad', 'ok', 'bad'][i], BIG)), ...each('b', seq(3), i => tile(64, 62 + i * 62, [17, 68, 272][i], 44, ['', '40 天', '160 天'][i], ['bad', 'ok', 'bad'][i], { ...W, wait: i * 250 })), t: text(90, 89, '10 天', 'bad', BIG) } },
    { say: '[a:越往后]，知道得越多，范围越窄。', en: 'requirements → design → code: the range gets [a:narrower]', draw: cone(4, i => (i ? 'a' : 'dim')) },
    { say: '到了[ok:交付]，才完全知道真正花了多少。', en: 'at [ok:delivery]: the real value **x**', draw: cone(5, i => (i === 4 ? 'ok' : 'dim'), { t: label(300, 112, '就是 x', 'ok', BIG) }) },
    { say: '连起来像个[l:漏斗]：[bad:左边宽]，[ok:右边窄]。', en: 'an early estimate is the [bad:least accurate]', draw: { mid: line(20, 140, 344, 140, 'dim'), f: poly(CX(0), 140, [...CONE.map((h, i) => [i * 68, -h]), ...[...CONE].map((h, i) => [i * 68, h]).reverse()], 'l'), ...each('t', seq(5), i => label(CX(i), 264, STAGE[i], ['bad', '', '', '', 'ok'][i], BIG)), a: text(56, 146, '最不准', 'bad', BIG), b: label(312, 112, '最准', 'ok', BIG) } },
    { say: 'x 是[ok:最后真正]花掉的力气，不是第一次估的数。', en: '**x** = the [ok:real effort]', draw: vote([['最后真正花掉的\nthe real effort', true], ['第一次估的数\nthe first estimate', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4, at: { 'q15.0': 4, 'q15.1': 1 },
};

// ---- 凭经验估：怎么做 ----
const PIECE = ['菜单页', '点餐页', '付款页', '说明书'], COST = [2, 4, 5, 1];
const sheet = (tone, tc, more) => ({ h0: tile(60, 34, 130, 32, '要做的', 'dim', W), h1: tile(192, 34, 108, 32, '几天', 'dim', W), ...each('r', seq(4), i => tile(60, 68 + i * 38, 130, 36, PIECE[i], tone, W)), ...each('c', seq(4), i => tile(192, 68 + i * 38, 108, 36, tc === null ? '' : `${COST[i]}`, tc === null ? 'dim' : tc, { ...W, wait: tc === null ? 0 : i * 250 })), ...more });
export const n16 = {
  cover: [3, '50 28 260 240'],
  frames: [
    { say: '先[a:列出]要交的东西和部件。', en: 'identify [a:deliverables] and **components**', draw: { u: disc(52, 146, 34, 'Raj', ''), ...each('g', seq(4), i => arrow(90, 146, 156, 64 + i * 54, 'dim')), ...each('r', seq(4), i => tile(164, 42 + i * 54, 150, 44, PIECE[i], 'a', { ...W, wait: i * 200 })) } },
    { say: '写进一张[a:表格]。', en: 'document them in a [a:spreadsheet]', draw: sheet('a', null) },
    { say: '再[b:一个一个]估。', en: 'estimate them [b:individually]', draw: sheet('', 'b') },
    { say: '最后[ok:加起来]，就是总的工作量。', en: 'compute the [ok:total effort]', draw: sheet('', '', { s0: tile(60, 226, 130, 40, '一共', 'ok', BIG), s1: tile(192, 226, 108, 40, '12 天', 'ok', { ...W, wait: 300 }) }) },
    { say: '最好找[l:几个人]一起估，让每个人[l:说说为什么]。', en: 'a [l:group]: each member [l:explains] the estimate', draw: { t: label(180, 48, '付款页要几天？', '', BIG), ...each('u', seq(3), i => disc(44, 98 + i * 68, 28, ['Raj', 'Wei', '经理'][i], 'l')), ...each('k', seq(3), i => tile(84, 76 + i * 68, 64, 44, ['5 天', '8 天', '5 天'][i], 'l', W)), ...each('v', seq(3), i => tile(158, 76 + i * 68, 188, 44, ['“上次做付款，用了 5 天”', '“还有退款，别忘了”', '“和考勤差不多大”'][i], '', { ...W, wait: i * 300 })) } },
    { say: '是一个个估再加，不是对整个项目[bad:随口说一个数]。', en: 'estimate each part, then **add**', draw: vote([['一个个估，再加起来\nindividually', true], ['整个项目，“大概两个月吧”', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { q16: 4 },
};

// ---- 大小要到最后才知道 ----
export const n19 = {
  cover: [4, '6 40 348 200'],
  frames: [
    { say: '软件[ok:做完了]，才知道到底有多大。', en: 'the exact size is known when it is [ok:finished]', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 100, 96, 70, ['刚开始\n说不准', '做到一半\n说不准', '做完\n8200 行'][i], i === 2 ? 'ok' : 'dim', { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(113 + i * 118, 135, 128 + i * 118, 135, 'dim')) } },
    { say: '多大，看 3 样。第 1 样：用了多少[a:现成的]。', en: '[a:reused systems and components]', draw: { h0: text(12, 89, '全自己写', '', BIG), a: tile(94, 62, 250, 44, '自己写 8000 行', '', W), h1: text(12, 171, '付款用', 'a', BIG), h2: text(12, 189, '现成的', 'a', BIG), b: tile(94, 156, 156, 44, '自己写 5000 行', '', W), c: tile(254, 156, 90, 44, '现成的', 'a', { ...DASH, wait: 300 }) } },
    { say: '第 2 样：用哪种[b:编程语言]。', en: '[b:programming language]', draw: { t: label(180, 50, '同一个功能：算总价', '', BIG), ...each('n', seq(2), i => text(12, 111 + i * 78, ['语言 1', '语言 2'][i], 'b', BIG)), a: tile(76, 82, 264, 48, '300 行', 'b', W), b: tile(76, 160, 92, 48, '100 行', 'b', { ...W, wait: 250 }) } },
    { say: '第 3 样：系统[l:分布在几个地方]。', en: '[l:distribution] of the system', draw: { a: tile(26, 116, 96, 64, '只在\n一个食堂', '', W), l: line(150, 60, 150, 236, 'dim'), k0: tile(214, 50, 86, 46, '食堂 1', 'l', W), k1: tile(166, 176, 86, 46, '食堂 2', 'l', W), k2: tile(264, 176, 86, 46, '食堂 3', 'l', W), ga: line(238, 98, 214, 174, 'l'), gb: line(276, 98, 302, 174, 'l'), gc: line(254, 199, 262, 199, 'l'), t: label(258, 250, '还要互相传数据', 'l', BIG) } },
    { say: '开发越往后，大小估得[ok:越准]。', en: 'the [ok:size estimate] becomes more **accurate**', draw: { ...each('n', seq(3), i => text(12, 89 + i * 62, ['刚开始', '设计完', '快做完'][i], '', BIG)), ...each('b', seq(3), i => tile([76, 130, 192][i], 62 + i * 62, [270, 150, 40][i], 44, ['3000 到 15000 行', '6000 到 11000 行', ''][i], ['dim', 'a', 'ok'][i], { ...W, wait: i * 250 })), t: text(242, 213, '约 8000 行', 'ok', BIG) } },
    { say: '公式里的 [bad:B 和 M] 是主观的：换个人估，结果就不一样。', en: '[bad:B and M] are **subjective**', draw: { t: label(180, 44, '同一个项目，同一条公式', '', BIG), ...each('u', seq(2), i => disc(42, 106 + i * 90, 30, ['Raj', 'Wei'][i], '')), ...each('b', seq(2), i => tile(86, 82 + i * 90, 70, 48, ['B = 1.1', 'B = 1.2'][i], 'bad', W)), ...each('m', seq(2), i => tile(164, 82 + i * 90, 70, 48, ['M = 1.0', 'M = 1.3'][i], 'bad', W)), ...each('g', seq(2), i => arrow(240, 106 + i * 90, 262, 106 + i * 90, 'dim')), ...each('r', seq(2), i => tile(270, 82 + i * 90, 78, 48, ['30', '47'][i], 'b', { ...W, wait: 300 })), rt: label(309, 252, '算出来的工作量', 'b') } },
  ],
  after: 5, at: { 'q19.0': 5, 'q19.1': 0 },
};

// ---- 公式法为什么少人用 ----
const ASK = ['多大？', '多可靠？', '人熟不熟？', '工具好吗？', '期限紧吗？', '用过没有？', '会变吗？', '多复杂？', '几个地方？'];
export const n20 = {
  cover: [2, '6 40 348 200'],
  frames: [
    { say: '用公式估，好处是[ok:有条理]：一步一步算出来。', en: 'a [ok:systematic] way', draw: { ...each('k', seq(3), i => tile(12 + i * 120, 108, 96, 68, ['填好\n每个数', '放进\n公式', '得出\n工作量'][i], 'ok', { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(112 + i * 120, 142, 128 + i * 120, 142, 'ok')) } },
    { say: '坏处：[bad:复杂]，难用。', en: '[bad:complex] and **difficult to use**', draw: { f: tile(60, 60, 240, 54, 'Effort = A × Size^B × M', 'bad', W), u: disc(180, 190, 34, 'Raj', ''), ...each('q', seq(3), i => label([76, 180, 284][i], [176, 144, 176][i], ['“B 填多少？”', '“M 又是什么？”', '“对不对啊？”'][i], 'bad', { wait: i * 250 })) } },
    { say: '要估的[b:属性]太多，[b:拿不准]的也多。', en: 'many [b:attributes], much [b:uncertainty]', draw: each('k', seq(9), i => tile(16 + (i % 3) * 112, 56 + Math.floor(i / 3) * 62, 104, 50, ASK[i], 'b', { ...DASH, wait: i * 100 })) },
    { say: '所以只有[l:少数大公司]在用，多半做[l:国防、航天]。', en: 'some [l:large companies]: **defense** and **aerospace**', draw: { ...each('k', seq(12), i => tile(14 + (i % 4) * 84, 56 + Math.floor(i / 4) * 60, 78, 48, i === 5 ? '国防' : i === 6 ? '航天' : '不用', i === 5 || i === 6 ? 'l' : 'dim', W)) } },
    { say: '“大多数公司都在用”，是[bad:错的]。', en: '**some** large companies, not **most** companies', draw: vote([['少数大公司在用\nsome large companies', true], ['大多数公司在用\nmost companies', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4, at: { q20: 1 },
};

// ---- 里程碑和交付物 ----
export const n23 = {
  cover: [3, '6 60 348 176'],
  frames: [
    { say: '[l:里程碑]：几项活动做完，到了[l:预期的一步]。', en: '[l:milestone]: a **predictable outcome** of activities', draw: { l: line(16, 180, 346, 180, 'dim'), ...each('k', seq(3), i => tile(16 + i * 76, 156, 70, 48, ['画页面', '写点餐', '测点餐'][i], '', W)), p: poly(272, 180, [[0, -20], [20, 0], [0, 20], [-20, 0]], 'l'), t: label(272, 138, '点餐能用了', 'l', BIG), t1: label(272, 226, '里程碑 1', 'l', BIG) } },
    { say: '到了里程碑，就向[l:上级]正式汇报。', en: 'a [l:formal report of progress] goes to **management**', draw: { a: disc(50, 146, 34, 'Raj', ''), g: arrow(90, 146, 116, 146, 'l'), p: tile(122, 108, 118, 76, '进度报告\n点餐能用了', 'l', W), g1: arrow(246, 146, 272, 146, 'l'), b: disc(312, 146, 34, '经理', 'l'), t: label(312, 210, '上级', 'l', BIG) } },
    { say: '[b:交付物]：交给[b:客户]的东西。', en: '[b:deliverable]: a **work product** for the [b:customer]', draw: { a: disc(50, 146, 34, 'Raj', ''), g: arrow(90, 146, 116, 146, 'b'), p: tile(122, 108, 118, 76, '点餐系统\n第 1 版', 'b', W), g1: arrow(246, 146, 272, 146, 'b'), b: disc(312, 146, 34, 'Siti', 'b'), t: label(312, 210, '客户', 'b', BIG) } },
    { say: '分不清时，看东西[a:最后交给谁]。', en: '**management** or **customer**?', draw: { ...each('p', seq(2), i => tile(10, 74 + i * 84, 100, 56, ['进度报告', '点餐系统\n第 1 版'][i], '', W)), ...each('g', seq(2), i => arrow(114, 102 + i * 84, 132, 102 + i * 84, ['l', 'b'][i])), ...each('w', seq(2), i => tile(138, 74 + i * 84, 80, 56, ['给上级', '给客户'][i], ['l', 'b'][i], W)), ...each('h', seq(2), i => arrow(222, 102 + i * 84, 240, 102 + i * 84, ['l', 'b'][i])), ...each('v', seq(2), i => tile(246, 74 + i * 84, 104, 56, ['里程碑\nmilestone', '交付物\ndeliverable'][i], ['l', 'b'][i], { ...W, wait: 300 })) } },
    { say: '总结还有两句：敏捷规划是[a:全队一起]做；最常用的图是[b:横条图]。', en: 'the [a:whole team]; [b:bar charts]', draw: { l: line(180, 60, 180, 230, 'dim'), ...each('u', seq(3), i => disc([50, 128, 89][i], [104, 104, 168][i], 28, ['Raj', 'Wei', '小林'][i], 'a')), t: label(89, 226, '敏捷规划', 'a', BIG), ...each('b', seq(3), i => tile(200 + [0, 40, 100][i], 78 + i * 38, [40, 60, 40][i], 28, '', 'b', { wait: i * 200 })), t1: label(270, 226, '最常用的进度图', 'b', BIG) } },
    { say: '看词认是哪一个。', en: 'match the **words**', draw: cue([['outcome,\nformal report', '里程碑', 'milestone', 'l'], ['work product,\ncustomer', '交付物', 'deliverable', 'b']], { w: 126 }) },
  ],
  after: 5, at: { 'q23.0': 2, 'q23.1': 1 },
};
