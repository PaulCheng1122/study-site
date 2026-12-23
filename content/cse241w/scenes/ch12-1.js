// 第 12 章 ①：质量管理和标准。例子：Raj 和 Wei 给食堂做点餐系统，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, pair } from './parts.js';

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
