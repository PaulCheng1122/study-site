// 第 11 章 ②：进度和估算。例子：Raj 和 Wei 给食堂做点餐系统
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, versus, item } from './parts.js';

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
