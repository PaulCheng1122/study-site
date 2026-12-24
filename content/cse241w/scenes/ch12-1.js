// 第 12 章 ①：质量管理和标准。例子：Raj 和 Wei 给食堂做点餐系统，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, pair, vote } from './parts.js';

// ---- 两个层面：组织和项目 ----
const PRJ = ['点餐系统', '考勤', '订票'];
const firm = (a, b) => ({ co: box(20, 24, 320, 84, '组织 = 整个公司', a), ...each('p', seq(3), i => tile(20 + i * 112, 186, 96, 52, PRJ[i], b, W)) });
export const n02 = {
  cover: [1, '12 16 336 230'],
  frames: [
    { say: '[a:组织]是整个公司，[b:项目]是其中一件活。两层都管质量。', en: '[a:organizational level] | [b:project level]', draw: { ...firm('a', 'b'), ...each('l', seq(3), i => line(68 + i * 112, 108, 68 + i * 112, 186, 'dim')), t: label(180, 262, '项目', 'b', BIG) } },
    { say: '[a:组织]定过程和标准，全公司用[a:同一套]。', en: '[a:organizational processes and standards]', draw: { ...firm('a', ''), s: tile(100, 54, 160, 40, '过程和标准', 'a', BIG), ...each('g', seq(3), i => arrow(68 + i * 112, 112, 68 + i * 112, 180, 'a', { wait: i * 200 })) } },
    { say: '这一套是个[a:框架]。有了它，才做得出好软件。', en: 'a **common framework** for good software', draw: { f: box(8, 40, 344, 210, '同一个框架', 'a'), ...each('p', seq(3), i => tile(20 + i * 112, 100, 96, 52, PRJ[i], '', W)), ...each('g', seq(3), i => arrow(68 + i * 112, 158, 68 + i * 112, 188, 'ok')), ...each('k', seq(3), i => label(68 + i * 112, 214, '质量好 ✓', 'ok', { ...BIG, wait: i * 200 })) } },
    { say: '[b:项目]把这一套拿来，[b:照着用]。', en: 'the project [b:applies] the quality processes', draw: { a: tile(14, 100, 130, 84, '公司定好的\n过程和标准', 'a', W), g: arrow(150, 142, 200, 142, 'b'), p: box(208, 76, 138, 132, '点餐系统', 'b'), c: tile(222, 108, 110, 84, '照着用', 'b', { ...BIG, wait: 400 }) } },
    { say: '还要[b:查]：计划好的过程，真的在做吗？', en: 'are the **planned processes** **followed**?', draw: { t0: label(105, 62, '计划好的', 'dim', BIG), t1: label(280, 62, '真的做了吗', 'b', BIG), ...each('a', seq(3), i => tile(20, 78 + i * 54, 170, 42, ['写完互相看一遍', '每周测一次', '改动写下来'][i], '', W)), ...each('b', seq(3), i => tile(220, 78 + i * 54, 120, 42, ['✓ 做了', '✕ 没做', '✓ 做了'][i], i === 1 ? 'bad' : 'ok', { ...W, wait: i * 250 })) } },
    { say: '再写一份[b:质量计划]：目标、用哪些过程和标准。', en: '[b:quality plan]: **quality goals**, processes, standards', draw: { r: disc(54, 146, 32, 'Raj', 'b'), g: arrow(92, 146, 122, 146, 'b'), p: box(130, 50, 214, 192, '点餐系统的质量计划', 'b'), ...each('k', seq(3), i => tile(144, 82 + i * 50, 186, 40, ['目标：不能算错钱', '过程：写完互相看', '标准：用公司那一套'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '[a:标准]是组织定的，[b:质量计划]是项目写的。别站错边。', en: '[a:standards]: organization | [b:quality plan]: project', draw: { a: tile(20, 66, 110, 54, '组织', 'a', BIG), g0: arrow(136, 93, 186, 93, 'a'), a1: tile(194, 66, 146, 54, '定标准', 'a', BIG), b: tile(20, 170, 110, 54, '项目', 'b', BIG), g1: arrow(136, 197, 186, 197, 'b'), b1: tile(194, 170, 146, 54, '写质量计划', 'b', BIG), l: line(20, 145, 340, 145, 'dim') } },
  ],
  after: 6, at: { 'q02.0': 1, 'q02.1': 5 },
};

// ---- 用过程保证质量 ----
const NODE = [['定过程', 8, 34], ['做产品', 130, 34], ['评产品质量', 252, 34], ['质量行吗？', 252, 124], ['改进过程', 130, 124], ['定成标准', 252, 214]];
const EDGE = { a: [108, 56, 126, 56], b: [230, 56, 248, 56], c: [302, 78, 302, 120], no: [252, 146, 234, 146], up: [180, 124, 180, 82], yes: [302, 168, 302, 210] };
const flow = (nodes, edges, tone, eg) => ({
  ...each('nd', seq(6), i => tile(NODE[i][1], NODE[i][2], 100, 44, NODE[i][0], nodes === null ? ['a', 'a', 'a', 'l', 'bad', 'ok'][i] : nodes.includes(i) ? tone : 'dim', W)),
  ...Object.fromEntries(Object.entries(EDGE).map(([k, p]) => [`e${k}`, arrow(...p, edges === null ? '' : edges.includes(k) ? tone : 'dim')])),
  wn: label(241, 133, '不', edges === null ? 'bad' : edges.includes('no') ? tone : 'dim'), wy: label(318, 194, '行', edges === null ? 'ok' : edges.includes('yes') ? tone : 'dim'),
  ...(eg ? { eg: tile(8, 206, 224, 56, eg, '', W) } : {}),
});
export const n11 = {
  cover: [6, '2 24 356 242'],
  frames: [
    { say: '第 1 步，[a:定过程]：说好每次怎么做。', en: '[a:Define process]', draw: flow([0], [], 'a', '说好：写完，互相看一遍') },
    { say: '第 2 步，照着它[a:做产品]。', en: '[a:Develop product]', draw: flow([1], ['a'], 'a', 'Raj 写，Wei 看') },
    { say: '第 3 步，[l:评]一评：做出来的，质量行吗？', en: '[l:Assess product quality]', draw: flow([2, 3], ['b', 'c'], 'l', '20 个人试用，5 个人下错单') },
    { say: '不行：[bad:改进过程]。不是直接去改产品。', en: 'No → [bad:improve process]', draw: flow([3, 4], ['no'], 'bad', '加一条：每次先请 3 个学生试用') },
    { say: '过程改好了，[b:再做一次产品]。不是回到定过程。', en: 'then [b:develop product] again', draw: flow([4, 1], ['up'], 'b', '照新的过程，再做一次') },
    { say: '行了：把这个过程[ok:定成标准]，以后都照它做。', en: 'Yes → [ok:standardize process]', draw: flow([3, 5], ['yes'], 'ok', '以后每个项目，都先请学生试用') },
    { say: '整张图：不行就[bad:改过程]，行就[ok:定成标准]。', en: '**Quality OK**? No → [bad:improve]. Yes → [ok:standardize]', draw: flow(null, null, '') },
  ],
  after: 6, at: { 'q11.0': 3, 'q11.1': 4, 'q11.2': 5, 'q25.0': 5 },
};

// ---- 质量管理的 4 类活动 ----
const run = (y, tone, names = ['设计', '写', '测']) => ({ ...each('s', seq(names.length), i => tile(28 + i * 112, y, 80, 44, names[i], tone, W)), ...each('sg', seq(names.length - 1), i => arrow(112 + i * 112, y + 22, 136 + i * 112, y + 22, tone)) });
export const n13 = {
  cover: [4, '6 24 348 230'],
  frames: [
    { say: '[a:质量计划]：选标准、定目标、估要花多少力气。', en: '[a:quality planning]: **standards**, **goals**, **effort**', draw: { p: box(60, 48, 240, 196, '开工前写好', 'a'), ...each('k', seq(3), i => tile(76, 80 + i * 52, 208, 42, ['标准：用公司那一套', '目标：不能算错钱', '力气：两个人，5 天'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '[l:质量保证 SQA]：看[l:过程]合不合适。', en: '[l:SQA]: are the **processes** **adequate**?', draw: { f: box(10, 82, 340, 100, '整套做法', 'l'), ...run(116, 'l'), g: arrow(180, 220, 180, 188, 'l'), t: label(180, 240, '这样做，够不够好？', 'l', BIG) } },
    { say: '[b:质量控制 SQC]：拿[b:具体的东西]来查，半成品也查。', en: '[b:SQC]: **specific artifacts**, **intermediate** and **final**', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 96, 100, 74, ['需求文档', '写了一半\n的程序', '做好的程序'][i], 'b', W)), ...each('v', seq(3), i => label(64 + i * 116, 200, '查 ✓', 'b', { ...BIG, wait: i * 250 })), t0: label(122, 78, '半成品', 'dim'), t1: label(296, 78, '成品', 'dim') } },
    { say: '[ok:过程改进 SPI]：让过程更有效、更省力。', en: '[ok:SPI]: **effectiveness** and **efficiency**', draw: { t0: text(12, 70, '以前：来回改 3 次', 'dim', BIG), ...each('a', seq(6), i => tile(12 + i * 57, 84, 50, 40, ['写', '改', '写', '改', '写', '改'][i], 'dim', W)), t1: text(12, 168, '现在：先问清楚再写', 'ok', BIG), ...each('b', seq(3), i => tile(12 + i * 57, 182, 50, 40, ['问', '写', '改'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '最容易混：SQA 看[l:过程]，SQC 看[b:东西]。', en: '[l:SQA]: processes | [b:SQC]: artifacts', draw: { f: box(10, 28, 340, 88, 'SQA 看这一排：怎么做', 'l'), ...run(60, 'l'), ...each('d', seq(3), i => arrow(68 + i * 112, 120, 68 + i * 112, 156, 'dim')), h: box(10, 160, 340, 88, 'SQC 看这一排：做出来的东西', 'b'), ...each('k', seq(3), i => tile(28 + i * 112, 192, 80, 44, ['设计图', '程序', '测试记录'][i], 'b', W)) } },
    { say: '看词认是哪一类活动。', en: 'match the **words** to the activity', draw: cue([['standards,\nquality goals', '质量计划', 'quality planning', 'a'], ['adequate\nprocesses', '质量保证 SQA', 'quality assurance', 'l'], ['specific\nartifacts', '质量控制 SQC', 'quality control', 'b'], ['effectiveness,\nefficiency', '过程改进 SPI', 'process improvement', 'ok']], { w: 124 }) },
  ],
  after: 5, at: { 'q13.0': 4, 'q13.1': 0, 'q13.2': 3 },
};

// ---- SQA 不是测试 ----
export const n14 = {
  cover: [4, '6 40 348 206'],
  frames: [
    { say: '[l:SQA]：先规定过程该怎样，再看它[l:够不够好]。', en: '**defines** the **processes**, **assesses** their [l:adequacy]', draw: { a: box(14, 60, 156, 160, '1 规定', 'l'), ...each('k', seq(3), i => tile(28, 90 + i * 42, 128, 34, ['先写设计', '写完互相看', '每天测一次'][i], 'l', W)), g: arrow(176, 140, 206, 140, 'l'), b: box(214, 60, 132, 160, '2 评一评', 'l'), q: label(280, 136, '这样做', 'l', BIG), q2: label(280, 160, '够好吗？', 'l', BIG) } },
    { say: '它拿出[l:证据]，让 Siti 对做出来的软件有[ok:信心]。', en: '[l:evidence] → [ok:confidence]', draw: { ...each('k', seq(3), i => tile(14, 74 + i * 50, 148, 40, ['谁看过哪一段 ✓', '每天的测试记录 ✓', '改过什么 ✓'][i], 'l', { ...W, wait: i * 200 })), t: label(88, 238, '证据', 'l', BIG), g: arrow(168, 144, 218, 144, 'ok'), s: disc(262, 144, 38, 'Siti', 'ok'), t2: label(262, 210, '这样做，我放心', 'ok') } },
    { say: '[a:产品]和[b:开发过程]，它都关心。', en: 'both the [a:product] and the [b:development process]', draw: { q: tile(130, 44, 100, 44, 'SQA', 'l', BIG), g0: arrow(150, 94, 96, 138, 'a'), g1: arrow(210, 94, 264, 138, 'b'), a: tile(20, 144, 150, 62, '产品\n做出来的软件', 'a', W), b: tile(190, 144, 150, 62, '开发过程\n怎么做出来的', 'b', W) } },
    { say: '[a:测试]是什么？[a:运行]软件，[a:找错]。', en: '[a:testing]: run the software, find errors', draw: { w: disc(48, 140, 32, 'Wei', 'a'), g: arrow(84, 140, 114, 140, 'a'), s: tile(120, 106, 116, 68, '点餐系统\n正在运行', '', W), g1: arrow(242, 140, 262, 140, 'bad'), e: tile(268, 114, 82, 52, '找到 1 个错', 'bad', { ...W, wait: 400 }) } },
    { say: '所以“SQA 就是测试”，一定是[bad:错]的。', en: '**SQA** is **not** the same as **testing**', draw: { f: box(10, 50, 340, 118, 'SQA 看整套做法', 'l'), ...each('s', seq(4), i => tile(24 + i * 80, 92, 68, 46, ['需求', '设计', '写', '测试'][i], i === 3 ? 'a' : 'l', W)), ...each('sg', seq(3), i => arrow(93 + i * 80, 115, 103 + i * 80, 115, 'dim')), g: arrow(298, 202, 298, 144, 'a'), t: label(284, 224, '测试只是其中一步', 'a'), x: label(96, 224, 'SQA ≠ 测试', 'bad', BIG) } },
  ],
  after: 4, at: { 'q14.0': 4, 'q14.1': 0 },
};

// ---- SQA 的两类任务 ----
const road = (l, r) => ({ rd: arrow(14, 160, 350, 160, 'dim'), m: line(206, 130, 206, 190, 'dim'), mt: label(206, 210, '做完了', 'dim'), a: tile(24, 136, 156, 48, '正在开发', l, BIG), b: tile(232, 136, 100, 48, '做出来了', r, BIG) });
export const n17 = {
  cover: [2, '6 54 350 176'],
  frames: [
    { say: 'SQA 的任务分两类：一类[b:防]，一类[a:查]。', en: '[b:constructive] | [a:analytical]', draw: { a: tile(20, 88, 150, 62, '防\n别让它出错', 'b', W), b: tile(190, 88, 150, 62, '查\n看它对不对', 'a', W), at: label(95, 178, '建设类', 'b', BIG), ae: label(95, 198, 'constructive', 'b'), bt: label(265, 178, '分析类', 'a', BIG), be: label(265, 198, 'analytical', 'a') } },
    { say: '[a:分析类]：拿做出来的，看它[a:合不合要求]。', en: '[a:analytical]: **evaluate and verify** the **conformity**', draw: { t0: label(82, 62, '要求', 'dim', BIG), t1: label(278, 62, '做出来的', 'a', BIG), ...each('r', seq(3), i => tile(14, 78 + i * 52, 136, 40, ['3 秒内打开', '能退款', '能看菜单'][i], '', W)), ...each('g', seq(3), i => line(154, 98 + i * 52, 206, 98 + i * 52, 'dim')), ...each('k', seq(3), i => tile(210, 78 + i * 52, 136, 40, ['2 秒 ✓', '没有退款 ✕', '能看 ✓'][i], i === 1 ? 'bad' : 'a', { ...W, wait: i * 200 })) } },
    { say: '[b:建设类]：[b:一边做]，一边用办法保证做得到要求。', en: '[b:constructive]: **technical and organizational means**', draw: { a: tile(14, 78, 158, 56, '技术上：\n用工具提醒写错的地方', 'b', W), b: tile(14, 158, 158, 56, '组织上：\n每天早上碰头 10 分钟', 'b', W), g0: arrow(178, 106, 222, 132, 'b'), g1: arrow(178, 186, 222, 160, 'b'), s: box(230, 86, 118, 120, '点餐系统', ''), s1: tile(242, 122, 94, 48, '正在写……', '', W) } },
    { say: '看[l:时间]：还在做的时候保证，还是做出来再查？', en: '**during development**, or after?', draw: { ...road('b', 'a'), t0: label(102, 100, '边做边保证', 'b', BIG), t1: label(282, 100, '拿来查', 'a', BIG), e0: label(102, 236, '建设类', 'b', BIG), e1: label(282, 236, '分析类', 'a', BIG) } },
    { say: 'constructive 在这里[bad:不是]盖房子，是[b:边做边防]。', en: 'match the **words** to the task', draw: cue([['evaluate, verify,\nconformity', '分析类：查', 'analytical tasks', 'a'], ['during development,\nmeans', '建设类：防', 'constructive tasks', 'b']], { w: 142 }) },
  ],
  after: 4, at: { 'q17.0': 2, 'q17.1': 1 },
};

// ---- 产品标准，过程标准 ----
const doc = (x, y, w, rows, tone, name) => ({ [`dc${name}`]: box(x, y, w, 34 + rows.length * 38, name, tone), ...each(`d${name}`, seq(rows.length), i => tile(x + 12, y + 26 + i * 38, w - 24, 30, rows[i], tone, W)) });
export const n21 = {
  cover: [0, '4 34 352 214'],
  frames: [
    { say: '[a:产品标准]管长什么样，[b:过程标准]管怎么做。', en: '[a:WHAT] it looks like | [b:HOW] it is developed', draw: { ...pair('产品标准', '过程标准', 'a', 'b', { y: 42, h: 198 }), ...each('k', seq(3), i => tile(26, 78 + i * 50, 130, 38, ['封面', '目录', '正文'][i], 'a', W)), ...each('s', seq(3), i => tile(204, 78 + i * 50, 130, 38, ['1 先写规格', '2 再设计', '3 再验证'][i], 'b', W)), ...each('g', seq(2), i => arrow(269, 117 + i * 50, 269, 126 + i * 50, 'b')) } },
    { say: '[a:产品标准]：需求文档要有[a:哪几节]、怎么排。', en: '**requirements document structure**', draw: { ...doc(80, 40, 200, ['1 为什么要做', '2 要有哪些功能', '3 要多快、多稳', '4 词的解释'], 'a', '需求文档'), t: label(180, 254, '每个项目都照这个样子排', 'a') } },
    { say: '[a:产品标准]：[a:代码]长什么样，比如注释怎么写。', en: '**coding standards**: **comment headers**', draw: { b: box(50, 54, 260, 168, '一段代码', 'a'), c0: tile(66, 86, 228, 32, '// 写的人：Raj', 'a', W), c1: tile(66, 124, 228, 32, '// 做什么：算总价', 'a', W), c2: tile(66, 168, 228, 40, 'total = price × n', 'dim', D), t: label(180, 246, '开头两行，每个人都这样写', 'a') } },
    { say: '[b:过程标准]：写规格、设计、验证，[b:一步步]怎么做。', en: '**specification, design and validation processes**', draw: { ...each('s', seq(3), i => tile(14 + i * 120, 104, 92, 60, ['写规格', '设计', '验证'][i], 'b', BIG)), ...each('g', seq(2), i => arrow(110 + i * 120, 134, 130 + i * 120, 134, 'b')), ...each('e', seq(3), i => label(60 + i * 120, 190, ['客户看过', '两个人都同意', '对着规格查'][i], 'dim')) } },
    { say: '[b:过程标准]还管：用什么[b:工具]、必须写[b:哪些文档]。', en: '**process support tools**, **required** documents', draw: { a: box(14, 62, 156, 156, '用这些工具', 'b'), a0: tile(28, 94, 128, 42, '存代码的工具', 'b', W), a1: tile(28, 152, 128, 42, '记错误的工具', 'b', W), b: box(190, 62, 156, 156, '必须写这些', 'b'), b0: tile(204, 94, 128, 42, '设计文档', 'b', W), b1: tile(204, 152, 128, 42, '测试计划', 'b', W) } },
    { say: '两边都有“文档”：[a:长什么样]，还是[b:要写哪几份]？', en: '[a:format] of a document, or [b:which documents]?', draw: { ...doc(20, 56, 140, ['封面', '目录', '正文'], 'a', '一份文档'), at: label(90, 232, '怎么排 → 产品标准', 'a'), l: line(180, 50, 180, 240, 'dim'), ...each('b', seq(3), i => tile(204, 62 + i * 50, 136, 40, ['需求文档 要写', '设计文档 要写', '测试计划 要写'][i], 'b', W)), bt: label(272, 232, '写哪几份 → 过程标准', 'b') } },
    { say: '看词认是哪一种标准。', en: 'match the **words** to the standard', draw: cue([['structure,\ncomment headers', '产品标准', 'WHAT it looks like', 'a'], ['tools, required\ndocuments', '过程标准', 'HOW it is developed', 'b']], { w: 134 }) },
  ],
  after: 6, at: { 'q21.0': 2, 'q21.1': 0, 'q21.2': 5 },
};

// ---- ISO 9001 的核心过程 ----
const MAKE = [['接到生意', 'Business acquisition'], ['设计和开发', 'Design and development'], ['测试', 'Test'], ['生产和交付', 'Production and delivery'], ['服务和支持', 'Service and support']];
const HELP = [['业务管理', 'Business management'], ['供应商管理', 'Supplier management'], ['库存管理', 'Inventory management'], ['配置管理', 'Configuration management']];
const five = on => ({ ...each('m', seq(5), i => tile(20, 24 + i * 50, 112, 38, MAKE[i][0], on.includes(i) ? 'a' : 'dim', W)), ...each('e', seq(5), i => text(150, 48 + i * 50, MAKE[i][1], on.includes(i) ? 'a' : 'dim')), ...each('g', seq(4), i => arrow(76, 62 + i * 50, 76, 72 + i * 50, 'dim')) });
export const n24 = {
  cover: [0, '4 52 352 176'],
  frames: [
    { say: 'ISO 9001 分两组：[a:做出产品]的，在旁边[b:支持]的。', en: '[a:product delivery] | [b:supporting] processes', draw: { ...each('m', seq(5), i => tile(10 + i * 70, 78, 58, 50, `${i + 1}`, 'a', BIG)), ...each('g', seq(4), i => arrow(69 + i * 70, 103, 78 + i * 70, 103, 'a')), mt: label(180, 64, '产品交付过程：5 个', 'a', BIG), ...each('h', seq(4), i => tile(24 + i * 81, 172, 68, 46, `${i + 1}`, 'b', BIG)), ...each('u', seq(4), i => arrow(58 + i * 81, 168, 58 + i * 81, 134, 'b')), ht: label(180, 242, '支持过程：4 个', 'b', BIG) } },
    { say: '[a:产品交付]前 3 个：接到生意，做出来，测一测。', en: '[a:product delivery processes]: 1–3', draw: five([0, 1, 2]) },
    { say: '后 2 个：[a:交给客户]，卖出去以后还要[a:服务]。', en: '[a:product delivery processes]: 4–5', draw: five([3, 4]) },
    { say: '[b:支持过程] 4 个，名字后面都是 [b:management]。', en: 'business, supplier, inventory, configuration [b:management]', draw: { ...each('h', seq(4), i => tile(20, 36 + i * 58, 112, 44, HELP[i][0], 'b', W)), ...each('e', seq(4), i => text(150, 63 + i * 58, HELP[i][1], 'b')) } },
    { say: '支持过程在旁边帮忙，[b:不直接]做出产品。', en: 'they do not [b:directly] make the product', draw: { a: tile(14, 66, 190, 52, '产品交付过程', 'a', BIG), g: arrow(210, 92, 244, 92, 'a'), p: tile(252, 60, 94, 64, '产品', 'ok', BIG), b: tile(14, 178, 190, 52, '支持过程', 'b', BIG), u: arrow(109, 172, 109, 124, 'b'), ut: text(120, 152, '帮忙', 'b', BIG), x: arrow(210, 204, 292, 132, 'dim'), xt: label(276, 190, '✕ 不直接做', 'bad') } },
    { say: '[a:服务和支持]有“支持”两个字，却在[a:产品交付]那边。', en: '[a:Service and support] → **product delivery**', draw: { q: tile(90, 48, 180, 54, '服务和支持\nService and support', 'a', W), g0: arrow(140, 108, 96, 154, 'ok'), g1: arrow(220, 108, 264, 154, 'dim'), a: tile(20, 160, 146, 52, '产品交付', 'a', BIG), b: tile(194, 160, 146, 52, '支持过程', 'dim', BIG), y: label(93, 238, '✓', 'ok', BIG), n: label(267, 238, '✕', 'bad', BIG) } },
    { say: '带 [b:management] 的 4 个是支持，剩下 5 个是[a:产品交付]。', en: '... [b:management] → supporting process', draw: { ...pair('产品交付 5 个', '支持 4 个', 'a', 'b', { y: 24, h: 238 }), ...each('m', seq(5), i => tile(22, 52 + i * 41, 138, 34, MAKE[i][0], 'a', W)), ...each('h', seq(4), i => tile(200, 52 + i * 41, 138, 34, HELP[i][0], 'b', W)) } },
  ],
  after: 6, at: { 'q24.0': 3, 'q24.1': 5, 'q24.2': 4 },
};

// ===== 下面是应会的图 =====
const DASH = { cls: 'word dash' };

// ---- 软件质量管理，管什么 ----
export const n01 = {
  cover: [0, '6 54 348 188'],
  frames: [
    { say: '质量管理问的是：这个软件，[l:适合它的用途]吗？', en: 'is it [l:fit for purpose]?', draw: { s: tile(14, 112, 114, 72, '点餐系统', '', BIG), g: arrow(134, 148, 196, 148, 'l'), t: label(165, 134, '适合吗', 'l'), b: box(204, 62, 142, 172, '它的用途', 'l'), ...each('k', seq(3), i => tile(218, 94 + i * 44, 114, 36, ['中午点餐', '付钱', '取餐'][i], 'l', W)) } },
    { say: '一：满足[a:用户的需要]。', en: 'the [a:needs of its users]', draw: { u: disc(48, 148, 34, 'Aina', 'a'), ...each('g', seq(3), i => arrow(88, 148, 138, 82 + i * 66, 'dim')), ...each('k', seq(3), i => tile(146, 58 + i * 66, 196, 48, ['要看得到菜单 ✓', '要能写“不放辣” ✓', '要知道几点能取 ✓'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '二：跑得[b:快]，也[b:靠得住]。', en: 'runs [b:efficiently and reliably]', draw: { ta: text(14, 66, '快', 'b', BIG), a: tile(14, 78, 130, 50, '点一下“付款”', '', W), ga: arrow(150, 103, 190, 103, 'b'), b: tile(198, 78, 148, 50, '1 秒就好', 'b', W), tb: text(14, 178, '靠得住', 'b', BIG), ...each('d', seq(5), i => tile(14 + i * 67, 190, 62, 46, `周${'一二三四五'[i]} ✓`, 'b', { ...W, wait: i * 150 })) } },
    { say: '三：[ok:按时]交，[ok:不超预算]。', en: '[ok:on time] and [ok:within budget]', draw: { ta: text(14, 58, '按时', 'ok', BIG), l: line(20, 112, 346, 112, 'dim'), d: disc(190, 112, 9, '', 'ok'), dt: label(190, 144, '第 10 周交了', 'ok', BIG), e: line(292, 92, 292, 132, 'dim'), et: label(292, 80, '说好第 12 周', 'dim'), tb: text(14, 190, '不超预算', 'ok', BIG), et2: label(300, 190, '预算 RM 9000', 'dim'), b0: box(14, 202, 332, 44, '', 'dim'), b1: tile(14, 202, 284, 44, '花了 RM 8000', 'ok', W) } },
    { say: '没有 bug，可是[bad:晚交]、[bad:超预算]？也算没管好。', en: '[bad:late] or [bad:over budget]: quality is **not** well managed', draw: { ...each('n', seq(3), i => tile(14, 58 + i * 66, 200, 48, ['bug：0 个', '说好 3 月交，5 月才交', '预算 9000，花了 12000'][i], i ? 'bad' : 'ok', W)), ...each('r', seq(3), i => text(234, 88 + i * 66, ['✓ 好', '✕ 晚交', '✕ 超预算'][i], i ? 'bad' : 'ok', { ...BIG, wait: i * 200 })) } },
    { say: '看词认。这几样都算质量管理。', en: 'match the **words**', draw: cue([['needs of its users', '用户的需要', '', 'a'], ['efficiently', '跑得快', '', 'b'], ['reliably', '靠得住', '', 'b'], ['on time', '按时交', '', 'ok'], ['within budget', '不超预算', '', 'ok']]) },
  ],
  after: 5, at: { 'q01.0': 0, 'q01.1': 4, 'q26.0': 0 },
};

// ---- 查质量的人，要独立 ----
export const n03 = {
  cover: [0, '8 34 344 226'],
  frames: [
    { say: '查质量的人，要和写程序的人[l:分开]。', en: '[l:separate] from the development team', draw: { a: box(14, 60, 146, 172, '开发团队', 'a'), ...each('u', seq(2), i => disc(50 + i * 74, 126, 30, ['Raj', 'Wei'][i], 'a')), at: tile(28, 176, 118, 40, '写程序', 'a', W), l: line(180, 40, 180, 252, 'l'), b: box(200, 60, 146, 172, '质量团队', 'b'), ...each('q', seq(2), i => disc(236 + i * 74, 126, 30, '甲乙'[i], 'b')), bt: tile(214, 176, 118, 40, '查质量', 'b', W) } },
    { say: '质量团队自己去查[a:开发过程]。', en: 'an [a:independent check] of the development process', draw: { t: label(180, 48, '开发过程', 'a', BIG), ...run(64, 'a'), ...each('g', seq(3), i => arrow(180 + (i - 1) * 30, 176, 68 + i * 112, 114, 'b', { wait: i * 200 })), q: disc(180, 212, 34, '质量', 'b') } },
    { say: '再看[b:交出来的东西]，合不合[b:组织的标准和目标]。', en: '[b:deliverables] against [b:organizational standards]', draw: { h0: label(74, 54, '交出来的', '', BIG), h1: label(276, 54, '合不合标准', 'b', BIG), ...each('k', seq(3), i => tile(14, 70 + i * 60, 120, 46, ['需求文档', '设计图', '代码'][i], '', W)), ...each('g', seq(3), i => arrow(140, 93 + i * 60, 198, 93 + i * 60, 'dim')), ...each('v', seq(3), i => tile(206, 70 + i * 60, 140, 46, ['每一节都有 ✓', '画法一样 ✓', '没写注释 ✕'][i], i === 2 ? 'bad' : 'ok', { ...W, wait: i * 200 })) } },
    { say: '分开了，看软件才[ok:客观]。', en: 'an [ok:objective view] of the software', draw: { u: disc(46, 94, 34, 'Raj', ''), a: tile(96, 62, 248, 64, '“我自己写的，\n应该没问题吧。”', 'dim', W), q: disc(46, 202, 34, '质量', 'ok'), b: tile(96, 170, 248, 64, '“这一行，会算错钱。”', 'ok', { ...W, wait: 400 }) } },
    { say: '汇报质量时，[ok:不偏向]开发的人。', en: 'report without [ok:development bias]', draw: { q: disc(44, 148, 32, '质量', 'ok'), ga: arrow(82, 148, 104, 148, 'ok'), p: box(112, 60, 144, 176, '汇报', 'ok'), ...each('k', seq(3), i => tile(124, 92 + i * 46, 120, 38, ['菜单：好', '付款：好', '小票：有毛病'][i], i === 2 ? 'bad' : '', { ...W, wait: i * 200 })), gb: arrow(262, 148, 282, 148, 'ok'), m: disc(318, 148, 30, '经理', '') } },
    { say: '独立，是和[ok:开发团队]分开。没说要请公司外面的人。', en: '**independent** of the [ok:development team]', draw: vote([['和开发团队分开\nseparate from development', true], ['一定要请公司外面的人\npeople outside the company', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { 'q03.0': 3 },
};

// ---- 和开发同时走 ----
const STOP = [['需求', 'Requirements'], ['设计', 'Design'], ['实现', 'Implementation'], ['测试', 'Testing'], ['发布', 'Release']];
// pre：开工前有几样（1 标准、2 再加质量计划）；reps：出了几份报告；on：现在讲哪一样
const beside = (pre, reps, on) => ({
  tm: arrow(10, 20, 10, 268, 'dim'), pt: label(70, 58, '还没开工', 'dim'), sep: line(22, 92, 346, 92, 'dim'),
  ...each('s', seq(5), i => tile(22, 102 + i * 34, 96, 28, STOP[i][0], i < reps || reps === 0 && on === 'dev' ? 'a' : 'dim', W)),
  ...(pre > 0 ? { p0: tile(176, 20, 170, 30, '标准和步骤', on === 'std' || on === 'all' ? 'l' : 'dim', W) } : {}),
  ...(pre > 1 ? { p1: tile(176, 56, 170, 30, '质量计划', on === 'plan' || on === 'all' ? 'b' : 'dim', W) } : {}),
  ...each('g', seq(reps), i => arrow(124, 116 + i * 34, 168, 116 + i * 34, 'ok', { wait: i * 200 })),
  ...each('r', seq(reps), i => tile(176, 102 + i * 34, 170, 28, `${STOP[i][0]}：检查报告`, 'ok', { ...W, wait: i * 200 })),
});
export const n04 = {
  cover: [4, '4 14 348 260'],
  frames: [
    { say: '开发有 [a:5 站]，从需求一直到发布。', en: 'from [a:requirements] to [a:release]', draw: { ...each('s', seq(5), i => tile(22, 40 + i * 44, 120, 34, STOP[i][0], 'a', BIG)), ...each('e', seq(5), i => text(166, 62 + i * 44, STOP[i][1], 'a')) } },
    { say: '还没开工，先有[l:标准和步骤]。', en: 'first output: [l:standards and procedures]', draw: beside(1, 0, 'std') },
    { say: '接着写[b:质量计划]。这时候也还没开工。', en: 'then the [b:quality plan]', draw: beside(2, 0, 'plan') },
    { say: '需求做完，马上送去查，出一份[ok:检查报告]。', en: 'a [ok:quality review report]', draw: beside(2, 1, '') },
    { say: '每一站都这样：开发走一步，质量[ok:查一步]。', en: 'at [ok:defined stages], **in parallel** with development', draw: beside(2, 5, 'all') },
    { say: '[bad:不是]等软件写完了才查。', en: '**at each stage**, not only at the end', draw: vote([['每一站都查\nat each stage', true], ['全部写完才查\nonly at the end', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { 'q04.0': 4, 'q04.1': 1 },
};

// ---- 质量计划写什么 ----
const sheet = more => ({ sh: box(14, 30, 332, 232, '点餐系统的质量计划', ''), ...more });
export const n05 = {
  cover: [1, '8 22 344 246'],
  frames: [
    { say: '第 1 样：[a:想要什么样的质量]。', en: 'the [a:desired] product quality', draw: sheet({ t: text(36, 96, '想要的质量', 'a', BIG), a: tile(36, 112, 288, 48, '中午人再多，也不能停', 'a', W), b: tile(36, 172, 288, 48, '点一次，2 秒内有反应', 'a', W) }) },
    { say: '哪几个[a:质量属性]最重要，也要写明白。', en: 'the [a:key quality attributes]', draw: sheet({ ...each('k', seq(4), i => tile(36, 66 + i * 47, 164, 38, ['靠得住', '跑得快', '好改', '能复用'][i], i < 2 ? 'a' : 'dim', W)), ...each('m', seq(2), i => text(218, 91 + i * 47, '最重要 ★', 'a', { ...BIG, wait: 300 })) }) },
    { say: '第 2 样：[b:怎么评]。用什么过程，看质量够不够。', en: 'how quality is [b:assessed]', draw: { h0: label(84, 62, '想要的', '', BIG), h1: label(270, 62, '怎么评', 'b', BIG), ...each('a', seq(2), i => tile(14, 80 + i * 84, 140, 66, ['点一次\n2 秒内有反应', '不能算错钱'][i], '', W)), ...each('g', seq(2), i => arrow(160, 113 + i * 84, 186, 113 + i * 84, 'b')), ...each('b', seq(2), i => tile(194, 80 + i * 84, 152, 66, ['每周点 100 次\n看要几秒', '拿 50 张旧订单\n来对一对'][i], 'b', { ...W, wait: i * 250 })) } },
    { say: '第 3 样：用哪些标准。先用[l:组织的]，有需要才加[ok:新的]。', en: '[l:organizational standards], [ok:new] ones **if required**', draw: sheet({ ...each('k', seq(3), i => tile(34, 72 + i * 60, 190, 46, ['公司的代码标准', '公司的文档标准', '新加：付款的标准'][i], i === 2 ? 'ok' : 'l', i === 2 ? { ...DASH, wait: 400 } : W)), ...each('m', seq(3), i => text(240, 100 + i * 60, ['组织的', '组织的', '有需要才加'][i], i === 2 ? 'ok' : 'l', BIG)) }) },
    { say: '要写得[ok:短]。太长了，没有人会读。', en: '[ok:short and succinct]', draw: { a: tile(34, 72, 110, 130, '3 页', 'ok', W), at: label(89, 238, '有人读 ✓', 'ok', BIG), ...each('s', seq(4), i => tile(238 - i * 8, 48 + i * 8, 104, 130, i === 3 ? '90 页' : '', 'bad', W)), bt: label(270, 238, '没有人读 ✕', 'bad', BIG) } },
    { say: '看词认。质量计划里就是这几样。', en: 'match the **words**', draw: cue([['desired quality', '想要什么样的质量', '', 'a'], ['key attributes', '最重要的几个属性', '', 'a'], ['assessed', '怎么评', '', 'b'], ['standards', '用哪些标准', '', 'l'], ['short', '短，才有人读', '', 'ok']]) },
  ],
  after: 5, at: { 'q05.0': 4, 'q05.1': 2 },
};

// ---- 大系统和小系统，管法不同 ----
const MANY = ['点餐', '付款', '小票', '进货', '排班', '工资', '仓库', '报表', '外送', '会员', '退款', '预约'];
export const n07 = {
  cover: [0, '8 26 346 238'],
  frames: [
    { say: '系统[a:又大又复杂]，质量管理就非常重要。', en: '[a:large, complex] systems: **very important**', draw: { b: box(14, 34, 212, 222, '很大的系统', 'a'), ...each('k', seq(12), i => tile(24 + (i % 3) * 66, 66 + Math.floor(i / 3) * 46, 60, 38, MANY[i], 'a', { ...W, wait: i * 50 })), g: arrow(230, 145, 244, 145, 'a'), q: tile(250, 108, 98, 74, '质量管理\n非常重要', 'a', W) } },
    { say: '靠[a:文档]记下：做到哪了。', en: '[a:documentation]: a **record of progress**', draw: { b: box(60, 44, 240, 204, '记录', 'a'), ...each('k', seq(3), i => tile(78, 78 + i * 54, 204, 42, ['第 1 年：点餐做好了', '第 2 年：付款做好了', '第 3 年：仓库做了一半'][i], 'a', { ...W, wait: i * 250 })) } },
    { say: '[b:换了人]，看文档就接得上。', en: 'the team can [b:change], the work **goes on**', draw: { u: disc(46, 94, 30, 'Raj', 'dim'), ut: label(46, 146, '去了别的组', 'dim'), ga: arrow(82, 94, 104, 94, 'dim'), b: box(112, 50, 128, 196, '文档', 'a'), ...each('k', seq(3), i => tile(124, 82 + i * 52, 104, 40, ['点餐 ✓', '付款 ✓', '仓库：一半'][i], 'a', W)), gb: arrow(246, 206, 272, 206, 'b'), v: disc(312, 206, 32, 'Wei', 'b', { wait: 300 }), vt: label(312, 158, '接着做', 'b', BIG) } },
    { say: '系统[ok:比较小]，文档就可以[ok:少一些]。', en: '[ok:smaller] systems: [ok:less documentation]', draw: { ...pair('大系统', '小系统', 'a', 'ok'), ...each('a', seq(6), i => tile(22 + (i % 2) * 72, 54 + Math.floor(i / 2) * 64, 66, 52, '文档', 'a', W)), ...each('b', seq(2), i => tile(200 + i * 72, 54, 66, 52, '文档', 'ok', W)) } },
    { say: '重点是养成[ok:质量文化]：大家都在意质量。', en: 'a [ok:quality culture]: everyone cares', draw: { ...each('u', seq(2), i => disc(46, 90 + i * 84, 32, ['Raj', 'Wei'][i], 'ok')), ...each('t', seq(2), i => tile(94, 62 + i * 84, 250, 56, ['“交之前，我再看一遍。”', '“这里会算错，我现在就改。”'][i], 'ok', { ...W, wait: i * 300 })), t: label(180, 244, '不用人催，自己就在意', '', BIG) } },
    { say: '用[l:敏捷]开发，管质量的办法[l:也要跟着变]。', en: '[l:agile]: quality management has to [l:evolve]', draw: { h0: label(85, 82, '以前', 'dim', BIG), a: tile(14, 98, 142, 92, '花很多时间\n写文档', 'dim', W), g: arrow(162, 144, 196, 144, 'l'), h1: label(275, 82, '用敏捷', 'l', BIG), b: tile(204, 98, 142, 92, '不想花太多时间\n写文档', 'l', { ...W, wait: 300 }) } },
    { say: '小系统是文档[ok:少一些]，[bad:不是]不用管质量。', en: '**less documentation**, not less quality', draw: vote([['文档少一些\nless documentation', true], ['不用管质量\nno quality management', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 6, at: { 'q07.0': 4, 'q07.1': 2 },
};

// ---- “符合规格就是好”？有麻烦 ----
const wants = on => ({ ...pair('客户要', '开发的人要', 'a', on ? 'b' : 'dim'), ...each('a', seq(2), i => tile(20, 60 + i * 88, 142, 70, ['快\nefficiency', '可靠\nreliability'][i], 'a', W)), ...each('b', seq(2), i => tile(198, 60 + i * 88, 142, 70, on ? ['好改\nmaintainability', '能复用\nreusability'][i] : '？', on ? 'b' : 'dim', on ? { ...W, wait: i * 250 } : DASH)) });
export const n08 = {
  cover: [2, '2 8 356 254'],
  frames: [
    { say: '“[a:符合规格]，就是质量好。”听着对，可是有麻烦。', en: 'quality = **meeting the [a:specification]**?', draw: { a: tile(14, 112, 90, 72, '规格', 'a', BIG), ga: arrow(108, 148, 130, 148, 'a'), b: tile(136, 112, 90, 72, '软件\n符合 ✓', 'a', W), gb: arrow(230, 148, 252, 148, 'dim'), c: tile(258, 112, 90, 72, '质量好？', 'l', DASH) } },
    { say: '麻烦一：两边要的不一样。[a:客户]要快、要可靠。', en: '[a:customers]: [a:efficiency] and [a:reliability]', draw: wants(false) },
    { say: '[b:开发的人]要好改、要能复用。', en: '[b:developers]: [b:maintainability] and [b:reusability]', draw: wants(true) },
    { say: '麻烦二：有些质量要求，[l:很难写清楚]。', en: '[l:hard to specify]', draw: { u: disc(46, 148, 34, 'Siti', ''), t: tile(92, 116, 112, 64, '“要好用！”', '', W), g: arrow(208, 148, 228, 148, 'dim'), b: box(236, 68, 112, 160, '规格', 'l'), k0: tile(246, 100, 92, 48, '能点餐 ✓', 'dim', W), k1: tile(246, 162, 92, 48, '好用 = ？', 'l', { ...DASH, wait: 300 }) } },
    { say: '麻烦三：规格常常[bad:不全]，或者[bad:自相矛盾]。', en: 'often [bad:incomplete] or [bad:inconsistent]', draw: { ...pair('不全', '自相矛盾', 'bad', 'bad'), ...each('a', seq(3), i => tile(22, 56 + i * 64, 138, 50, ['能点餐', '能付款', '退款：忘了写'][i], i === 2 ? 'bad' : '', i === 2 ? { ...DASH, wait: 300 } : W)), ...each('b', seq(2), i => tile(200, 56 + i * 78, 138, 62, ['第 2 条：\n先付款，再取餐', '第 7 条：\n先取餐，再付款'][i], 'bad', { ...W, wait: 300 + i * 200 })), bt: label(269, 228, '听哪一条？', 'bad', BIG) } },
    { say: '所以重点可以放在：[ok:适不适合用]。', en: '[ok:fitness for purpose]', draw: { a: tile(30, 66, 300, 56, '只看：符不符合规格', 'dim', BIG), g: arrow(180, 128, 180, 162, 'ok'), b: tile(30, 170, 300, 64, '重点看：适不适合用', 'ok', { ...BIG, wait: 300 }) } },
    { say: '最容易混：是[a:客户]要的，还是[b:开发的人]要的？', en: '[a:customers] or [b:developers]?', draw: cue([['efficiency', '客户：要快', '', 'a'], ['reliability', '客户：要可靠', '', 'a'], ['maintainability', '开发的人：要好改', '', 'b'], ['reusability', '开发的人：要能复用', '', 'b']]) },
  ],
  after: 6, at: { 'q08.0': 6, 'q08.1': 4 },
};

// ---- 适不适合用？问 6 句 ----
const SIX = [['好好测过没有', 'tested'], ['够不够可靠', 'dependable'], ['速度行不行', 'performance'], ['好不好用', 'usable'], ['结构清不清楚', 'well-structured'], ['有没有守标准', 'standards followed']];
export const n09 = {
  cover: [6, '2 14 356 256'],
  frames: [
    { say: '第 1 句：好好[ok:测过]没有？', en: 'properly [ok:tested]?', draw: vote([['点餐：测过', true], ['付款：测过', true], ['退款：测过', true]]) },
    { say: '第 2 句：[b:够不够可靠]，能不能放心拿去用？', en: '[b:dependable] enough to be put into use?', draw: { t: label(74, 74, '很多人一起点', '', BIG), ...each('u', seq(12), i => disc(30 + (i % 4) * 30, 106 + Math.floor(i / 4) * 34, 11, '', 'dim', { wait: i * 50 })), ga: arrow(142, 140, 164, 140, 'b'), s: tile(170, 106, 88, 68, '点餐系统', 'b', W), gb: arrow(264, 140, 284, 140, 'b'), r: label(320, 146, '没停 ✓', 'b', { ...BIG, wait: 600 }) } },
    { say: '第 3 句：平常用起来，[l:速度]行不行？', en: '[l:performance] in normal use', draw: { ...each('t', seq(3), i => text(14, 91 + i * 62, ['看菜单', '下单', '付款'][i], '', BIG)), ...each('b', seq(3), i => tile(84, 64 + i * 62, [80, 80, 160][i], 44, ['1 秒', '1 秒', '2 秒'][i], 'l', { ...W, wait: i * 200 })) } },
    { say: '第 4 句：[ok:好不好用]？', en: '[ok:usable]?', draw: { u: disc(48, 88, 34, 'Aina', 'ok'), t: text(96, 94, '第一次用，也会点', 'ok', BIG), ...each('s', seq(3), i => tile(14 + i * 118, 160, 96, 56, ['选饭', '付款', '拿到号码'][i], 'ok', { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(113 + i * 118, 188, 129 + i * 118, 188, 'ok')) } },
    { say: '第 5 句：[a:结构清不清楚]，看不看得懂？', en: '[a:well-structured] and [a:understandable]?', draw: { b: box(14, 44, 180, 208, '点餐系统的代码', 'a'), ...each('k', seq(3), i => tile(28, 76 + i * 56, 152, 46, ['菜单', '付款', '小票'][i], 'a', W)), g: arrow(236, 112, 202, 112, 'dim'), u: disc(276, 112, 34, 'Wei', ''), t: tile(212, 170, 134, 54, '“一看就懂。”', 'a', { ...W, wait: 300 }) } },
    { say: '第 6 句：写代码、写文档，有没有[b:守标准]？', en: '[b:standards] followed?', draw: { h0: label(75, 72, '公司的标准', 'b', BIG), h1: label(275, 72, '真的做了吗', '', BIG), ...each('a', seq(2), i => tile(14, 90 + i * 74, 142, 58, ['代码：\n每一段写注释', '文档：\n每一节写编号'][i], 'b', W)), ...each('g', seq(2), i => arrow(162, 119 + i * 74, 196, 119 + i * 74, 'dim')), ...each('v', seq(2), i => tile(204, 90 + i * 74, 142, 58, ['写了注释 ✓', '写了编号 ✓'][i], 'ok', { ...W, wait: i * 250 })) } },
    { say: '一共 6 句。后 2 句看[b:代码和做法]，也算在里面。', en: 'is it **fit for purpose**?', draw: { a: box(8, 20, 344, 144, '前 4 句', 'a'), b: box(8, 176, 344, 88, '后 2 句：代码和做法', 'b'), ...each('k', seq(6), i => tile(20 + (i % 2) * 164, [48, 104, 204][Math.floor(i / 2)], 156, 50, `${SIX[i][0]}\n${SIX[i][1]}`, i < 4 ? 'a' : 'b', W)) } },
  ],
  after: 6, at: { 'q09.0': 6 },
};

// ---- 用户最受不了什么 ----
export const n10 = {
  cover: [4, '2 8 356 254'],
  frames: [
    { say: '少一个功能，用户会[ok:想办法绕过去]。', en: '[ok:work around] missing functions', draw: { s: tile(80, 44, 200, 50, '系统：不能分开付款', 'dim', DASH), a: disc(52, 196, 34, 'Aina', 'ok'), b: disc(308, 196, 34, 'Wei', 'ok'), ga: arrow(62, 156, 100, 100, 'ok'), ta: text(96, 140, 'Aina 先一起付', 'ok', BIG), gb: arrow(268, 196, 92, 196, 'ok', { wait: 400 }), tb: label(180, 184, 'Wei 再给现金', 'ok', { ...BIG, wait: 400 }) } },
    { say: '系统[bad:不可靠]，老是停？忍不了。', en: '**cannot tolerate**: [bad:unreliable]', draw: { ...each('t', seq(5), i => label(45 + i * 67, 68, `周${'一二三四五'[i]}`, 'dim')), ...each('d', seq(5), i => tile(14 + i * 67, 78, 62, 50, i % 2 ? '停了 ✕' : '✓', i % 2 ? 'bad' : '', W)), u: disc(48, 200, 34, 'Aina', 'bad'), q: tile(98, 170, 246, 60, '“不用了，我去窗口排队。”', 'bad', { ...W, wait: 300 }) } },
    { say: '系统[bad:太慢]？也忍不了。', en: '**cannot tolerate**: [bad:too slow]', draw: { a: tile(14, 78, 112, 50, '点“付款”', '', W), g: arrow(132, 103, 158, 103, 'dim'), b: tile(166, 78, 180, 50, '还在转…… 40 秒了', 'bad', { ...W, wait: 300 }), u: disc(48, 200, 34, 'Aina', 'bad'), q: tile(98, 170, 246, 60, '“太慢了，忍不了。”', 'bad', { ...W, wait: 600 }) } },
    { say: '慢和不稳，会让用户[l:做不成]想做的事。', en: 'can users [l:achieve their goals]?', draw: { t: label(180, 74, 'Aina 想做的事：12 点吃上饭', 'l', BIG), ...each('s', seq(3), i => tile(14 + i * 118, 104, 96, 60, ['点餐 ✓', '付款\n卡住了 ✕', '取餐'][i], ['ok', 'bad', 'dim'][i], i === 2 ? DASH : W)), ...each('g', seq(2), i => arrow(113 + i * 118, 134, 129 + i * 118, 134, 'dim')), r: label(180, 212, '没吃上', 'bad', { ...BIG, wait: 400 }) } },
    { say: '所以好不好，主要看[l:非功能特征]。', en: '[l:non-functional] characteristics', draw: { ...pair('功能', '非功能特征', 'dim', 'l'), ...each('a', seq(3), i => tile(22, 56 + i * 64, 138, 50, ['点餐', '付款', '退款'][i], 'dim', W)), ...each('b', seq(2), i => tile(200, 56 + i * 96, 138, 82, ['快不快', '可不可靠'][i], 'l', { ...BIG, wait: i * 250 })) } },
    { say: '直觉会选“缺功能最糟”。[bad:正好相反]。', en: 'missing function: **work around** it', draw: vote([['少一个功能：能绕过去\na missing function', true], ['不可靠：忍不了\nunreliable', false], ['太慢：忍不了\ntoo slow', false]]) },
  ],
  after: 5, at: { 'q10.0': 5, 'q10.1': 4 },
};

// ---- 过程好，产品就一定好吗 ----
export const n12 = {
  cover: [1, '6 48 348 200'],
  frames: [
    { say: '[a:过程]好，[l:产品]就一定好吗？', en: '[a:process quality] → [l:product quality]?', draw: { a: tile(20, 112, 116, 72, '过程好', 'a', BIG), g: arrow(142, 148, 214, 148, 'dim'), q: label(178, 134, '一定？', 'l', BIG), b: tile(222, 112, 118, 72, '产品好', 'l', { cls: 'big dash' }) } },
    { say: '不一定。两样的关系[l:很复杂]，还没弄明白。', en: 'a [l:complex] relationship', draw: { a: tile(14, 110, 116, 76, '用同一个\n好过程', 'a', W), ga: arrow(136, 134, 182, 92, 'dim'), gb: arrow(136, 162, 182, 206, 'dim'), b: tile(190, 60, 156, 60, '点餐系统：好 ✓', 'ok', { ...W, wait: 200 }), c: tile(190, 178, 156, 60, '订票系统：不好 ✕', 'bad', { ...W, wait: 400 }) } },
    { say: '原因一：设计软件是[a:创作]，很看[a:个人的本事]。', en: 'a [a:creative process]: [a:skills and experience]', draw: { t: label(180, 48, '同一件活：设计点餐的页面', '', BIG), ...each('u', seq(2), i => disc(46, 112 + i * 92, 34, ['Raj', 'Wei'][i], i ? '' : 'a')), ...each('k', seq(2), i => tile(92, 84 + i * 92, 112, 56, ['做过 10 个', '第一次做'][i], i ? '' : 'a', W)), ...each('g', seq(2), i => arrow(210, 112 + i * 92, 232, 112 + i * 92, 'dim')), ...each('v', seq(2), i => tile(240, 84 + i * 92, 106, 56, ['很好用', '还不太顺'][i], i ? 'dim' : 'ok', { ...W, wait: i * 250 })) } },
    { say: '原因二：东西[b:太新]，没人做过，质量难保证。', en: 'the [b:novelty] of an application', draw: { ...each('a', seq(2), i => tile(14, 72 + i * 88, 146, 64, ['用手机点餐\n很多人做过', '看一眼就付款\n没人做过'][i], i ? 'b' : '', W)), ...each('g', seq(2), i => arrow(166, 104 + i * 88, 196, 104 + i * 88, i ? 'b' : 'dim')), ...each('v', seq(2), i => tile(204, 72 + i * 88, 142, 64, ['有经验可以学', '质量难保证'][i], i ? 'b' : 'dim', { ...W, wait: i * 250 })) } },
    { say: '原因三：[bad:赶着卖]，要早点上市。', en: '[bad:commercial pressure] for an [bad:early release]', draw: { h0: text(10, 91, '原来', 'dim', BIG), h1: text(10, 163, '现在', 'bad', BIG), a0: tile(54, 62, 96, 46, '写', '', W), b0: tile(154, 62, 116, 46, '测 3 周', '', W), c0: tile(274, 62, 74, 46, '上市', '', W), a1: tile(54, 134, 96, 46, '写', '', W), b1: tile(154, 134, 46, 46, '测', 'bad', { ...W, wait: 300 }), c1: tile(204, 134, 74, 46, '上市', 'bad', { ...W, wait: 300 }), t: tile(54, 206, 294, 46, '“别家要先卖了，快一点！”', 'bad', W) } },
    { say: '新不新、赶不赶，是[b:外部因素]。换什么过程都会碰到。', en: '[b:external factors]: whatever process is used', draw: { ...each('p', seq(3), i => tile(14, 54 + i * 68, 104, 52, `过程 ${'ABC'[i]}`, 'a', W)), ...each('g', seq(3), i => arrow(206, 148, 126, 80 + i * 68, 'b', { wait: i * 200 })), b: box(212, 50, 134, 196, '外部因素', 'b'), ...each('x', seq(2), i => tile(224, 84 + i * 78, 110, 62, ['东西太新', '赶着卖'][i], 'b', W)) } },
    { say: '看词认。过程一样，质量也会被这 3 样影响。', en: 'match the **words**', draw: cue([['skills and\nexperience', '个人的本事', 'creative process', 'a'], ['novelty', '东西太新', 'external factor', 'b'], ['commercial\npressure', '赶着卖', 'external factor', 'bad']], { w: 124 }) },
  ],
  after: 6, at: { 'q12.0': 4, 'q12.1': 2 },
};

// ---- 3 条好习惯 ----
const whole = (names, tones, more) => ({ b: box(60, 36, 240, 222, '整个系统', ''), ...each('k', seq(4), i => tile(74 + (i % 2) * 110, 70 + Math.floor(i / 2) * 96, 102, 72, names[i], tones[i], W)), ...more });
export const n18 = {
  cover: [3, '54 30 252 234'],
  frames: [
    { say: '第 1 条：[a:提交前先查]。写好了，先不要放进系统。', en: '[a:check before check-in]', draw: { u: disc(42, 148, 32, 'Wei', 'a'), ga: arrow(80, 148, 98, 148, 'a'), c: tile(104, 118, 92, 60, '新代码', 'a', BIG), l: line(220, 74, 220, 222, 'bad'), s: box(242, 76, 104, 144, '系统', ''), t: label(220, 250, '先等一等', 'bad', BIG) } },
    { say: '自己找[ok:组员看过]，再放进去。', en: 'programmers organize their own [ok:code reviews]', draw: { u: disc(34, 148, 26, 'Wei', 'a'), ga: arrow(64, 148, 78, 148, 'a'), c: tile(84, 118, 70, 60, '新代码', 'a', W), gb: arrow(158, 148, 174, 148, 'ok'), r: disc(206, 148, 28, 'Raj', 'ok'), rt: label(206, 200, '看过 ✓', 'ok', BIG), gc: arrow(238, 148, 250, 148, 'ok'), s: box(256, 76, 92, 144, '系统', 'ok'), n: tile(265, 118, 74, 60, '新代码', 'ok', { ...W, from: { x: 84, y: 118 }, wait: 500 }) } },
    { say: '第 2 条：[b:别弄坏系统]。改了付款，小票可能跟着坏。', en: '[b:never break the build]', draw: whole(['菜单', '付款\n刚改过', '点餐', '小票\n坏了 ✕'], ['', 'b', '', 'bad'], { g: arrow(235, 145, 235, 163, 'bad') }) },
    { say: '所以改动要和[b:整个系统]一起测过。', en: 'test the changes against the [b:whole system]', draw: whole(['菜单\n测过 ✓', '付款\n测过 ✓', '点餐\n测过 ✓', '小票\n测过 ✓'], ['ok', 'ok', 'ok', 'ok']) },
    { say: '第 3 条：[ok:看到就修]。别人的代码有毛病，直接改。', en: '[ok:fix problems when you see them]', draw: { u: disc(44, 148, 32, 'Raj', 'ok'), ga: arrow(82, 148, 102, 148, 'ok'), b: box(110, 44, 236, 208, 'Wei 写的小票', ''), k0: tile(126, 82, 204, 54, '日期写反了 ✕', 'bad', W), g: arrow(228, 140, 228, 166, 'ok'), k1: tile(126, 172, 204, 54, 'Raj 直接改好 ✓', 'ok', { ...W, wait: 400 }) } },
    { say: '第 3 条最容易选错：[bad:不用]退给原来写的人。', en: 'fix it **directly**', draw: vote([['看到了，直接改\nfix it directly', true], ['退回去，等写的人改\nsend it back and wait', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '看词认是哪一条。', en: 'match the **words**', draw: cue([['check-in,\ncode reviews', '提交前先查', 'check before check-in', 'a'], ['whole system', '别弄坏整个系统', 'never break the build', 'b'], ["someone else's\ncode", '看到就修', 'fix problems directly', 'ok']], { w: 126 }) },
  ],
  after: 6, at: { 'q18.0': 5, 'q18.1': 1, 'q18.2': 3 },
};

// ---- 结对编程的好处 ----
const PAY = ['算总价', '扣饭卡的钱', '打小票'];
export const n19 = {
  cover: [0, '18 40 336 214'],
  frames: [
    { say: '[l:两个人]一起写，一起[l:负责]这段代码。', en: '[l:two people] are [l:responsible] for the code', draw: { u: disc(58, 92, 34, 'Raj', 'a'), v: disc(58, 204, 34, 'Wei', 'b'), ga: arrow(98, 98, 134, 122, 'a'), gb: arrow(98, 198, 134, 174, 'b'), b: box(142, 46, 204, 204, '付款的代码', 'l'), ...each('k', seq(3), i => tile(158, 80 + i * 54, 172, 44, PAY[i], '', { ...W, wait: i * 200 })) } },
    { say: '每个人写的，都[ok:一直有另一个人在看]。', en: '[ok:constantly examined and reviewed]', draw: { ...each('k', seq(3), i => tile(14, 66 + i * 62, 136, 46, PAY[i], '', W)), ...each('w', seq(3), i => text(166, 94 + i * 62, `${i % 2 ? 'Wei' : 'Raj'} 写`, i % 2 ? 'b' : 'a', BIG)), ...each('g', seq(3), i => arrow(218, 89 + i * 62, 240, 89 + i * 62, 'ok')), ...each('r', seq(3), i => text(252, 94 + i * 62, `${i % 2 ? 'Raj' : 'Wei'} 看 ✓`, 'ok', { ...BIG, wait: i * 250 })) } },
    { say: '两个人都把程序[l:懂得很透]。', en: 'a [l:deep knowledge] of the program', draw: { b: box(114, 46, 132, 204, '整个程序', 'l'), ...each('k', seq(3), i => tile(124, 80 + i * 54, 112, 44, PAY[i], 'l', W)), u: disc(42, 148, 32, 'Raj', 'a'), v: disc(318, 148, 32, 'Wei', 'b'), ga: arrow(80, 148, 106, 148, 'a'), gb: arrow(280, 148, 254, 148, 'b'), ut: label(42, 204, '全懂 ✓', 'a', BIG), vt: label(318, 204, '全懂 ✓', 'b', BIG) } },
    { say: '有的 bug，[a:正式审查]没看出来，结对[ok:能找到]。', en: 'finds bugs that [a:formal inspections] miss', draw: { q: tile(70, 44, 220, 50, 'bug：退款少算 1 块', 'bad', W), ga: arrow(136, 100, 104, 138, 'dim'), gb: arrow(224, 100, 256, 138, 'ok'), a: tile(14, 146, 158, 76, '正式审查\n没看出来', 'dim', W), b: tile(188, 146, 158, 76, '结对编程\n找到了 ✓', 'ok', { ...W, wait: 400 }) } },
    { say: '[bad:不是]一个写完，另一个再看。是[ok:边写边查]。', en: 'reviewed **constantly**, not afterwards', draw: vote([['一起写，边写边查\nconstantly reviewed', true], ['一个写完，另一个再看\nreviewed at the end', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '看词认。这几样都是结对编程的好处。', en: 'match the **words**', draw: cue([['responsible', '两个人一起负责', '', 'l'], ['constantly\nexamined', '一直有人在看', '', 'ok'], ['deep knowledge', '两个人都懂得很透', '', 'l'], ['bugs inspections\nmiss', '审查漏掉的也能找到', '', 'ok']], { w: 132 }) },
  ],
  after: 5, at: { 'q19.0': 2, 'q19.1': 3 },
};

// ---- 结对编程的 3 个弱点 ----
export const n20 = {
  cover: [0, '6 24 348 220'],
  frames: [
    { say: '弱点一：[a:一起想错]。两个人误会了同一条要求。', en: '[a:mutual misunderstandings]: the **same mistake**', draw: { q: tile(70, 32, 220, 48, '要求：钱退回饭卡', '', W), ga: arrow(128, 84, 98, 108, 'dim'), gb: arrow(232, 84, 262, 108, 'dim'), ...each('u', seq(2), i => disc(86 + i * 188, 142, 30, ['Raj', 'Wei'][i], 'a')), ...each('t', seq(2), i => tile(14 + i * 174, 186, 158, 50, '“退现金。” ✕', 'bad', { ...W, wait: 300 })) } },
    { say: '越讨论，[a:越相信]那个错的。', en: 'talking may [a:reinforce] the mistake', draw: { u: disc(44, 66, 30, 'Raj', 'a'), a: tile(84, 42, 180, 48, '“是退现金吧？”', 'a', W), v: disc(316, 130, 30, 'Wei', 'a'), b: tile(96, 106, 180, 48, '“对，就是退现金。”', 'a', { ...W, wait: 300 }), t: text(14, 232, '有多相信', 'bad', BIG), ...each('m', seq(3), i => tile(104 + i * 82, 248 - [20, 42, 68][i], 74, [20, 42, 68][i], '', 'bad', { wait: 500 + i * 200 })) } },
    { say: '弱点二：[b:怕拖慢]，丢面子。所以不太去找错。', en: '[b:pair reputation]: reluctant to **look for errors**', draw: { ...each('u', seq(2), i => disc(46, 90 + i * 88, 32, ['Raj', 'Wei'][i], 'b')), ...each('t', seq(2), i => tile(96, 60 + i * 88, 248, 58, ['“要不要再找找错？”', '“算了，会拖慢整个项目。”'][i], 'b', { ...W, wait: i * 400 })) } },
    { say: '弱点三：太熟了，[l:不好意思批评]。', en: '[l:working relationships]: reluctant to **criticize**', draw: { u: disc(48, 148, 34, 'Wei', 'l'), ut: label(48, 206, '和 Raj 很熟', 'dim'), h0: text(102, 58, '心里想', 'dim', BIG), a: tile(102, 68, 242, 56, '“Raj 这一段写错了……”', 'dim', DASH), h1: text(102, 164, '嘴上说', 'l', BIG), b: tile(102, 174, 242, 56, '“挺好的。”', 'l', { ...W, wait: 400 }) } },
    { say: '后两个都是“不愿意”。看原因：[b:进度]，还是[l:关系]？', en: '[b:slow down] the project, or [l:criticize] a partner?', draw: { h0: label(79, 62, '为什么不愿意', '', BIG), h1: label(269, 62, '哪个弱点', '', BIG), ...each('a', seq(2), i => tile(14, 80 + i * 82, 130, 62, ['怕拖慢进度', '怕伤了关系'][i], ['b', 'l'][i], W)), ...each('g', seq(2), i => arrow(150, 111 + i * 82, 184, 111 + i * 82, ['b', 'l'][i])), ...each('v', seq(2), i => tile(192, 80 + i * 82, 154, 62, ['pair\nreputation', 'working\nrelationships'][i], ['b', 'l'][i], { ...W, wait: i * 250 })) } },
    { say: '看词认是哪个弱点。', en: 'match the **words** to the weakness', draw: cue([['same mistake,\nreinforce', '一起想错', 'mutual misunderstandings', 'a'], ['slow down\nthe project', '怕拖慢，丢面子', 'pair reputation', 'b'], ['criticize\neach other', '太熟，不好意思说', 'working relationships', 'l']], { w: 124 }) },
  ],
  after: 5, at: { 'q20.0': 1, 'q20.1': 2, 'q20.2': 3 },
};

// ---- 质量的两个定义 ----
export const n22 = {
  cover: [3, '4 28 352 200'],
  frames: [
    { say: '[a:IEEE 610] 问的是：[a:有多]符合要求？', en: '[a:the degree to which] it meets the requirements', draw: { t: label(180, 74, 'IEEE 610', 'a', BIG), ta: text(14, 118, '符合要求', '', BIG), b0: box(14, 130, 332, 50, '', 'dim'), b1: tile(14, 130, 266, 50, '10 条要求，做到 8 条', 'a', W) } },
    { say: '也问：[a:有多]符合用户的需要？', en: '[a:the degree to which] it meets the **user needs**', draw: { t: label(180, 48, 'IEEE 610', 'a', BIG), ta: text(14, 88, '符合要求', 'dim', BIG), b0: box(14, 100, 332, 50, '', 'dim'), b1: tile(14, 100, 266, 50, '10 条要求，做到 8 条', 'dim', W), tc: text(14, 184, '符合用户的需要', '', BIG), c0: box(14, 196, 332, 50, '', 'dim'), c1: tile(14, 196, 200, 50, 'Siti 要 5 样，有 3 样', 'a', { ...W, wait: 300 }) } },
    { say: '这样问的，可以是系统、部件，也可以是过程。', en: 'a **system**, a **component** or a **process**', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 92, 100, 72, ['系统\nsystem', '部件\ncomponent', '过程\nprocess'][i], 'a', { ...W, wait: i * 200 })), t: label(180, 206, '都可以问：有多符合？', 'a', BIG) } },
    { say: '[b:ISO/IEC 9126] 换个说法：质量是[b:一组特征]。', en: '[b:a set of characteristics]', draw: { t: tile(110, 36, 140, 54, '质量', 'b', BIG), ...each('g', seq(4), i => arrow(180, 94, 52 + i * 86, 150, 'b')), ...each('k', seq(4), i => tile(12 + i * 86, 158, 78, 58, ['可靠性', '可用性', '效率', '……'][i], 'b', { ...W, wait: i * 150 })) } },
    { say: '每个特征，还能再分成[b:子特征]。', en: 'split into [b:sub-characteristics]', draw: { t: tile(110, 36, 140, 54, '可用性', 'b', BIG), ...each('g', seq(3), i => arrow(180, 94, 66 + i * 114, 150, 'b')), ...each('k', seq(3), i => tile(14 + i * 114, 158, 104, 58, ['好懂', '好学', '好操作'][i], 'b', { ...W, wait: i * 150 })) } },
    { say: '看词认是哪个定义。', en: 'match the **words** to the source', draw: cue([['the degree\nto which', 'IEEE 610', '有多符合', 'a'], ['a set of\ncharacteristics', 'ISO/IEC 9126', '一组特征', 'b'], ['sub-\ncharacteristics', 'ISO/IEC 9126', '再分成子特征', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q22.0': 4, 'q22.1': 1 },
};

// ---- ISO 9001 是什么 ----
export const n23 = {
  cover: [1, '8 28 348 206'],
  frames: [
    { say: '[a:ISO 9001] 是国际标准，教组织搭[a:质量管理体系]。', en: 'a basis for [a:quality management systems]', draw: { a: tile(14, 112, 108, 72, 'ISO 9001', 'a', W), g: arrow(128, 148, 172, 148, 'a'), t: label(150, 134, '教', 'a', BIG), b: box(180, 60, 166, 176, '一个组织', ''), c: tile(194, 108, 138, 80, '质量管理体系', 'a', { ...W, wait: 300 }) } },
    { say: '做产品的[a:组织]都能用，做[ok:软件]的也行。', en: '[a:organizations] that make products, [ok:including software]', draw: { a: tile(110, 36, 140, 50, 'ISO 9001', 'a', W), ...each('g', seq(3), i => arrow(180, 90, 64 + i * 116, 148, i === 2 ? 'ok' : 'dim')), ...each('k', seq(3), i => tile(14 + i * 116, 156, 100, 68, ['做椅子的\n公司', '做汽车的\n公司', '做软件的\n公司 ✓'][i], i === 2 ? 'ok' : '', { ...W, wait: i * 200 })) } },
    { say: '它是一个[l:框架]，讲的是[l:通用]的原则和过程。', en: 'a [l:standards framework]: [l:general quality principles]', draw: { b: box(14, 48, 190, 200, 'ISO 9001', 'l'), ...each('k', seq(2), i => tile(30, 86 + i * 78, 158, 62, ['通用的原则', '通用的过程'][i], 'l', { ...W, wait: i * 200 })), g: arrow(210, 148, 238, 148, 'l'), c: tile(246, 108, 102, 80, '每家公司\n都用得上', '', W) } },
    { say: '组织[b:自己的]标准和步骤，写进[b:质量手册]。', en: 'your own standards go into a [b:quality manual]', draw: { a: tile(12, 114, 72, 68, '公司', '', BIG), g: arrow(88, 148, 108, 148, 'b'), b: box(116, 40, 230, 216, '质量手册', 'b'), ...each('k', seq(3), i => tile(132, 76 + i * 58, 198, 46, ['标准：代码要写注释', '标准：文档要写编号', '步骤：先看，再提交'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '[a:9001] 管组织[a:怎么做事]，[b:9126] 说软件有[b:哪些特征]。', en: '[a:ISO 9001] | [b:ISO/IEC 9126]', draw: { ...pair('ISO 9001', 'ISO/IEC 9126'), a0: tile(22, 58, 138, 62, '组织\norganization', 'a', W), a1: tile(22, 142, 138, 62, '怎么做事\nprocesses', 'a', W), b0: tile(200, 58, 138, 62, '软件\nsoftware', 'b', W), b1: tile(200, 142, 138, 62, '哪些特征\ncharacteristics', 'b', W) } },
    { say: '看词认是哪一个 ISO。', en: 'match the **words** to the standard', draw: cue([['management system', 'ISO 9001', '质量管理体系', 'a'], ['quality manual', 'ISO 9001', '质量手册', 'a'], ['organizations', 'ISO 9001', '管组织怎么做事', 'a'], ['characteristics', 'ISO/IEC 9126', '软件有哪些特征', 'b']]) },
  ],
  after: 5, at: { 'q23.0': 0, 'q23.1': 3 },
};
