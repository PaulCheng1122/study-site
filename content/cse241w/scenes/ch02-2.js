// 第 2 章 ②：应付变化、原型、增量交付、过程改进
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, versus, item, vote } from './parts.js';
const DASH = { cls: 'word dash' };
// 左边做什么、右边出什么。rows [[左, 右], …]，on：只亮第几行
const io = (rows, { on = -1, l = 'a', r = 'ok', top = 40, h = 48, gap = 12, w = 160 } = {}) => ({ ...each('k', seq(rows.length), i => tile(8, top + i * (h + gap), w, h, rows[i][0], on < 0 || on === i ? l : 'dim', W)), ...each('g', seq(rows.length), i => arrow(w + 14, top + h / 2 + i * (h + gap), w + 34, top + h / 2 + i * (h + gap), 'dim')), ...each('v', seq(rows.length), i => tile(w + 42, top + i * (h + gap), 352 - w - 42, h, rows[i][1], on < 0 || on === i ? r : 'dim', { ...W, wait: i * 200 })) });

// ---- 变化从 3 个地方来 ----
export const n01 = {
  cover: [3, '4 22 352 256'],
  frames: [
    { say: '一，[a:业务变了]：食堂改成自助，要新功能。', en: '[a:business changes] → **new and changed requirements**', draw: { a: tile(14, 60, 140, 60, '以前：阿姨打饭', 'dim', W), g: arrow(160, 90, 200, 90, 'a'), b: tile(208, 60, 138, 60, '现在：自己拿', 'a', W), h: arrow(277, 124, 277, 160, 'a'), c: tile(150, 168, 196, 60, '系统要能称重算钱', 'a', { ...W, wait: 400 }) } },
    { say: '二，[ok:新技术]：有了它，可以做得[ok:更好]。', en: '[ok:new technologies] → **new possibilities**', draw: { a: tile(14, 112, 124, 72, '用手输入菜名', 'dim', W), g: arrow(144, 148, 214, 148, 'ok'), t: label(179, 128, '新技术', 'ok', BIG), b: tile(222, 112, 124, 72, '拍一下就知道', 'ok', { ...W, wait: 300 }) } },
    { say: '三，[b:平台变了]：手机系统换新，应用[b:也得改]。', en: '[b:changing platforms] → change the application', draw: { a: tile(60, 60, 240, 60, '点餐应用', 'bad', BIG), b: tile(60, 150, 240, 60, '手机系统：新的一版', 'b', W), x: label(180, 140, '对不上了', 'bad', BIG), t: label(180, 246, '下面变，上面跟着变', 'b', BIG) } },
    { say: '合起来 3 个来源。', en: 'three **sources** of change', draw: { s: tile(120, 112, 120, 72, '点餐系统', '', BIG), ...each('k', seq(3), i => tile([10, 226, 118][i], [30, 30, 220][i], 124, 50, ['业务\nbusiness', '新技术\ntechnologies', '平台\nplatforms'][i], ['a', 'ok', 'b'][i], { ...W, wait: i * 200 })), ga: arrow(100, 82, 134, 108, 'a'), gb: arrow(260, 82, 226, 108, 'ok'), gc: arrow(180, 216, 180, 188, 'b') } },
    { say: '大项目里，变化[bad:躲不掉]。计划再好也一样。', en: 'change is [bad:inevitable]', draw: vote([['一定会变\ninevitable', true], ['计划得好，就不会变', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '看词认来源。先问：是谁先变的？', en: 'match the **words**', draw: cue([['new way of\nworking', '业务的变化', 'business changes', 'a'], ['new possibilities', '新技术', 'new technologies', 'ok'], ['operating system', '平台的变化', 'changing platforms', 'b']]) },
  ],
  after: 3, at: { 'q01.0': 0, 'q01.1': 2, 'q01.2': 4 },
};

// ---- 少返工的 2 个办法 ----
export const n03 = {
  cover: [4, '6 40 348 214'],
  frames: [
    { say: '办法一，[a:预料]：真正开工[a:以前]，先想到会怎么变。', en: '[a:change anticipation]: **before** much rework', draw: { l: arrow(20, 200, 344, 200, 'dim'), a: tile(20, 100, 130, 60, '先给 Siti 看样子', 'a', W), b: tile(200, 100, 140, 60, '真正开工', '', BIG), ga: line(85, 162, 85, 198, 'a'), gb: line(270, 162, 270, 198, 'dim'), t: label(85, 226, '问题先出来', 'a', BIG), t2: label(270, 226, '不用重做', '', BIG) } },
    { say: '比如先做一个[a:原型]。Siti 说：字太小。', en: 'for example, a [a:prototype]', draw: { p: box(30, 50, 120, 196, '原型', 'a'), ...each('k', seq(3), i => tile(42, 86 + i * 50, 96, 40, ['菜单', '付款', '完成'][i], 'a', W)), g: arrow(156, 148, 206, 148, 'dim'), u: disc(254, 148, 40, 'Siti', ''), t: label(254, 224, '“字太小了”', 'bad', BIG) } },
    { say: '办法二，[ok:容纳]：过程设计好，[ok:改起来便宜]。', en: '[ok:change tolerance]: changes at a **low cost**', draw: { ...each('k', seq(4), i => tile(12 + i * 86, 110, 78, 60, `第 ${i + 1} 块`, i < 2 ? 'ok' : 'dim', i < 2 ? W : DASH)), at: label(94, 204, '做好了', 'ok', BIG), bt: label(266, 204, '还没做', 'dim', BIG) } },
    { say: '要改的，放进[ok:还没做的那一块]。前面不用动。', en: 'into an increment **not yet developed**', draw: { ...each('k', seq(4), i => tile(12 + i * 86, 130, 78, 60, `第 ${i + 1} 块`, i < 2 ? 'ok' : i === 2 ? 'b' : 'dim', i < 3 ? W : DASH)), q: tile(140, 40, 180, 46, '“我想加送餐”', 'b', BIG), g: arrow(223, 90, 223, 126, 'b'), at: label(94, 224, '不用动', 'ok', BIG) } },
    { say: '两个办法，差在[l:时间]：变之前，还是变了以后。', en: '[a:anticipation] vs [ok:tolerance]', draw: { ...pair('预料', '容纳', 'a', 'ok', { y: 50, h: 190 }), a: tile(24, 92, 134, 60, '变之前先想到', 'a', W), at: label(91, 184, '靠：原型', '', BIG), at2: label(91, 218, 'anticipation', 'a'), b: tile(202, 92, 134, 60, '变了也不怕', 'ok', W), bt: label(269, 184, '靠：增量', '', BIG), bt2: label(269, 218, 'tolerance', 'ok') } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['before,\npossible changes', '预料变化', 'change anticipation', 'a'], ['low cost,\nincremental', '容纳变化', 'change tolerance', 'ok']]) },
  ],
  after: 4, at: { 'q04.0': 0, 'q04.1': 2, 'q04.2': 3, q05: 2 },
};

// ---- 原型和增量交付，各配哪一个 ----
export const n04 = {
  cover: [2, '2 50 356 222'],
  frames: [
    { say: '[a:原型]：很快做出[a:一部分]，拿去核对需求。', en: '[a:system prototyping]: developed **quickly**', draw: { a: tile(14, 112, 110, 72, '三天做出\n两个画面', 'a', W), g: arrow(130, 148, 190, 148, 'a'), u: disc(240, 148, 42, 'Siti', ''), t: label(240, 224, '“对，就是这样”', 'ok', BIG), t2: label(160, 128, '看看', 'a', BIG) } },
    { say: '也查设计[a:行不行得通]。', en: 'the [a:feasibility] of design decisions', draw: { a: tile(60, 50, 240, 56, '想法：拍照认菜', 'a', W), g: arrow(180, 110, 180, 138, 'dim'), b: tile(60, 146, 240, 56, '试一下：认得出来吗？', '', W), m: label(180, 236, '行得通 ✓', 'ok', BIG) } },
    { say: '[a:原型]支持[a:预料]；[b:增量交付]支持[b:避免]和[b:容纳]。', en: '1 → **anticipation**; 2 → **avoidance + tolerance**', draw: { a: tile(8, 58, 130, 60, '系统原型\nprototyping', 'a', W), ga: arrow(144, 88, 178, 88, 'a'), a1: tile(186, 58, 166, 60, '预料变化\nanticipation', 'a', W), b: tile(4, 176, 144, 60, '增量交付\nincremental delivery', 'b', W), gb: arrow(152, 196, 180, 176, 'b'), gc: arrow(152, 216, 180, 236, 'b'), b1: tile(186, 148, 166, 52, '避免变化\navoidance', 'b', { ...W, wait: 200 }), b2: tile(186, 212, 166, 52, '容纳变化\ntolerance', 'b', { ...W, wait: 400 }) } },
    { say: '[b:增量交付]：先交一块，客户[b:边用边说]。', en: 'for **comment and experimentation**', draw: { ...each('k', seq(3), i => tile(14, 54 + i * 68, 110, 52, `第 ${i + 1} 块`, i ? 'dim' : 'b', i ? DASH : W)), g: arrow(130, 80, 206, 124, 'b'), u: disc(256, 148, 44, 'Siti', ''), t: label(256, 224, '“用着不错，可是……”', 'b', BIG) } },
    { say: '题目说“快速做一部分，核对需求”，选[a:原型]。', en: '**quickly** + check requirements → [a:prototyping]', draw: vote([['系统原型\nprototyping', true], ['增量交付\nincremental delivery', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { 'q06.0': 2, 'q06.1': 2, 'q06.2': 1 },
};

// ---- 增量开发 和 增量交付 ----
export const n11 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '[a:增量开发]：做一块，请[a:客户代表]来评价。', en: '[a:incremental development]: a **customer proxy** evaluates', draw: { p: box(14, 44, 332, 206, '团队里面', 'a'), a: disc(80, 140, 36, 'Raj', ''), k: tile(136, 112, 90, 60, '第 1 块', 'a', W), g: arrow(118, 142, 132, 142, 'dim'), u: disc(288, 140, 38, '代表', 'a'), ga: arrow(230, 142, 246, 142, 'dim'), t: label(180, 222, '替 Siti 看，不是 Siti 在用', 'a', BIG) } },
    { say: '[b:增量交付]：把这一块[b:装给用户]，天天真的用。', en: '[b:incremental delivery]: **deploy** for end-users', draw: { k: tile(14, 112, 90, 72, '第 1 块', 'b', W), g: arrow(110, 148, 148, 148, 'b'), p: box(156, 44, 190, 206, '食堂里', 'b'), ...each('u', seq(6), i => disc(192 + (i % 3) * 58, 108 + Math.floor(i / 3) * 62, 22, '', 'b', { wait: i * 100 })), t: label(251, 228, '每天 500 人用', 'b', BIG) } },
    { say: '两个放一起看。', en: '[a:development] vs [b:delivery]', draw: versus('增量开发', '增量交付', [['谁来看', '客户代表', '真的用户', 'a', 'b'], ['在哪用', '团队里', '装给用户', 'a', 'b'], ['评价', '看一看', '更真实', 'a', 'b']], { w: 90, top: 74, h: 52 }) },
    { say: '交付的难处：要[bad:换掉旧系统]时，新的一块[bad:功能比较少]。', en: 'hard for [bad:replacement systems]: **less functionality**', draw: { t0: text(14, 74, '旧系统', '', BIG), ...each('k', seq(4), i => tile(14 + i * 84, 88, 78, 46, ['点餐', '付款', '退款', '报表'][i], '', BIG)), t1: text(14, 184, '新系统第 1 块', 'bad', BIG), v: tile(14, 198, 78, 46, '点餐', 'bad', BIG), t: text(110, 226, '用户：那我还是用旧的', 'bad', BIG) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['evaluate, proxy', '增量开发', 'incremental development', 'a'], ['deploy, end-users', '增量交付', 'incremental delivery', 'b']]) },
  ],
  after: 2, at: { 'q14.0': 1, 'q14.1': 3, 'q14.2': 0 },
};

// ---- 过程改进的循环 ----
const ring = on => ({ a: tile(110, 28, 140, 54, '量\nmeasure', on === 0 || on === 9 ? 'a' : '', W), b: tile(212, 184, 140, 54, '分析\nanalyze', on === 1 || on === 9 ? 'b' : '', W), c: tile(8, 184, 140, 54, '改\nchange', on === 2 || on === 9 ? 'ok' : '', W), g0: arrow(244, 88, 284, 178, on === 0 ? 'a' : 'dim'), g1: arrow(206, 211, 154, 211, on === 1 ? 'b' : 'dim'), g2: arrow(76, 178, 116, 88, on === 2 ? 'ok' : 'dim') });
export const n16 = {
  cover: [3, '2 20 356 226'],
  frames: [
    { say: '第一步，[a:量]：先记下现在是多少。这叫[a:基线]。', en: '[a:process measurement] → a [a:baseline]', draw: { ...ring(0), t: label(180, 140, '改一个错要 5 天', 'a', BIG) } },
    { say: '第二步，[b:分析]：找出[b:弱点和瓶颈]。', en: '[b:process analysis]: **weaknesses, bottlenecks**', draw: { ...ring(1), t: label(180, 140, '卡在：等人审查', 'b', BIG) } },
    { say: '第三步，[ok:改]：提出改法。改完，[ok:回去再量]。', en: '[ok:process change], then the **cycle resumes**', draw: { ...ring(2), t: label(180, 140, '每天早上先审查', 'ok', BIG) } },
    { say: '三步转成一个圈：量、分析、改。', en: '**measure** → **analyze** → **change**', draw: ring(9) },
    { say: '有了[a:基线]，才知道有没有变好。', en: 'compare with the [a:baseline]', draw: { t0: text(14, 82, '改之前（基线）', 'a', BIG), a: tile(14, 96, 300, 44, '5 天', 'a', W), t1: text(14, 186, '改之后', 'ok', BIG), b: tile(14, 200, 120, 44, '2 天', 'ok', { ...W, from: { w: 300 } }), t: text(150, 228, '变好了 ✓', 'ok', BIG) } },
    { say: '先量，不是先改。', en: '[a:measure] first', draw: vote([['先量现在的过程\nmeasure', true], ['先改最弱的一项\nchange', false], ['先分析瓶颈\nanalyze', false]]) },
  ],
  after: 3, at: { 'q19.0': 5, 'q19.1': 1, 'q19.2': 4 },
};

// ---- 成熟度 5 级 ----
const LV = [['Initial', '没人管'], ['Repeatable', '管产品'], ['Defined', '管过程'], ['Managed', '管质量'], ['Optimising', '一直改进']];
const steps = on => ({ ...each('k', seq(5), i => tile(8 + i * 62, 214 - i * 44, 96, 40, `${i + 1} ${LV[i][0]}`, on === 9 || on === i ? 'l' : i < on ? '' : 'dim', W)), ...each('t', seq(5), i => text(i < 3 ? 112 + i * 62 : [142, 186][i - 3], i < 3 ? 238 - i * 44 : 104 - (i - 3) * 44, LV[i][1], on === 9 || on === i ? 'l' : 'dim', BIG)) });
export const n19 = {
  cover: [5, '2 28 356 236'],
  frames: [
    { say: '第 1 级，[l:Initial]：基本上[l:没人管]。', en: '[l:initial]: essentially **uncontrolled**', draw: steps(0) },
    { say: '第 2 级，[l:Repeatable]：管[l:产品]的步骤，定了也在用。', en: '[l:repeatable]: **product** management procedures', draw: steps(1) },
    { say: '第 3 级，[l:Defined]：管[l:过程]。', en: '[l:defined]: **process** management procedures', draw: steps(2) },
    { say: '第 4 级，[l:Managed]：管[l:质量]。', en: '[l:managed]: **quality** management strategies', draw: steps(3) },
    { say: '第 5 级，[l:Optimising]：[l:一直改进]过程。', en: '[l:optimising]: **process improvement** strategies', draw: steps(4) },
    { say: '顺序：没人管 → 产品 → 过程 → 质量 → 改进。', en: 'five **maturity levels**', draw: steps(9) },
    { say: '两页名字不一样：看到 [bad:Managed]，先看是哪一套。', en: 'level 2 or level 4: [bad:managed]', draw: versus('第 54 页的图', '第 55 页的列表', [['1', 'Initial', 'Initial', '', ''], ['2', 'Managed', 'Repeatable', 'bad', ''], ['3', 'Defined', 'Defined', '', ''], ['4', 'Quantitatively\nmanaged', 'Managed', '', 'bad'], ['5', 'Optimizing', 'Optimising', '', '']], { w: 34, top: 40, h: 40, gap: 5 }) },
  ],
  after: 5, at: { 'q22.0': 0, 'q22.1': 3, 'q22.2': 4, q23: 2 },
};

// ===== 下面是应会的图 =====

// ---- 改一次，要花两份钱 ----
export const n02 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '已经写了一半，Siti 说要加送餐。', en: 'a **change** arrives', draw: { ...each('k', seq(4), i => tile(12 + i * 86, 130, 78, 56, ['需求 ✓', '设计 ✓', '代码', '测试'][i], i < 2 ? 'ok' : i === 2 ? 'a' : 'dim', W)), q: tile(90, 46, 180, 48, '“要能送餐”', 'b', BIG), g: arrow(180, 98, 180, 126, 'b') } },
    { say: '第一份钱，[bad:返工]：需求、设计，要[bad:再看一遍]。', en: '[bad:rework]: for example, **re-analysing requirements**', draw: { ...each('k', seq(4), i => tile(12 + i * 86, 110, 78, 56, ['需求', '设计', '代码', '测试'][i], i < 2 ? 'bad' : 'dim', BIG)), h: arrow(223, 196, 51, 196, 'bad'), u: line(223, 170, 223, 196, 'bad'), t: label(140, 226, '回头，再做一遍', 'bad', BIG) } },
    { say: '第二份钱：把[a:新功能]做出来。', en: '+ [a:new functionality]', draw: { a: tile(14, 84, 150, 60, '返工', 'bad', BIG), p: label(180, 120, '+', '', BIG), b: tile(196, 84, 150, 60, '写送餐功能', 'a', { ...BIG, wait: 300 }), g: arrow(180, 160, 180, 190, 'dim'), c: tile(80, 198, 200, 52, '改这一次的成本', '', BIG) } },
    { say: '只算写新代码的钱，[bad:不够]。', en: '**rework** + new functionality', draw: vote([['返工，加上新功能\nrework + new functionality', true], ['只有新功能\nonly new functionality', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { 'q02.0': 3, q03: 1 },
};

// ---- 原型：先做一个来试 ----
export const n05 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '[a:原型]：系统的[a:最初版本]，拿来试想法。', en: 'a [a:prototype]: an **initial version**', draw: { p: box(24, 50, 130, 196, '原型', 'a'), ...each('k', seq(3), i => tile(38, 86 + i * 50, 102, 40, ['菜单', '（还没做）', '付款'][i], i === 1 ? 'dim' : 'a', i === 1 ? DASH : W)), g: arrow(162, 148, 198, 148, 'dim'), ...each('v', seq(2), i => tile(206, 92 + i * 66, 140, 52, ['演示想法\nconcepts', '试设计\ndesign options'][i], '', { ...W, wait: i * 200 })) } },
    { say: '用处一，[b:需求]：帮忙[b:问出来]、核对。', en: 'requirements **elicitation and validation**', draw: { a: tile(14, 108, 100, 80, '原型', 'a', BIG), g: arrow(120, 148, 170, 148, 'dim'), u: disc(218, 148, 40, 'Siti', 'b'), ...each('t', seq(2), i => label(290, 90 + i * 126, ['“少了退款”', '“这个对了”'][i], i ? 'ok' : 'b', { ...BIG, wait: 300 + i * 300 })) } },
    { say: '用处二，[l:设计]：几种做法都[l:试一试]。', en: '[l:explore options], develop a **UI design**', draw: { ...each('p', seq(3), i => box(14 + i * 116, 56, 100, 150, ['样子一', '样子二', '样子三'][i], i === 1 ? 'l' : '')), ...each('a', seq(4), i => tile(24 + (i % 2) * 42, 92 + Math.floor(i / 2) * 50, 38, 44, '', '')), ...each('b', seq(3), i => tile(140, 92 + i * 34, 80, 28, '', 'l')), c: tile(256, 92, 80, 96, '', ''), t: label(180, 240, '大家最喜欢这个', 'l', BIG) } },
    { say: '用处三，[ok:测试]：同样的输入，[ok:比两个结果]。', en: '[ok:back-to-back tests]', draw: { i: tile(10, 118, 84, 60, '炒饭 2 份', '', W), ga: arrow(100, 136, 130, 96, 'dim'), gb: arrow(100, 160, 130, 200, 'dim'), a: tile(136, 62, 90, 60, '原型', 'a', BIG), b: tile(136, 174, 90, 60, '真的系统', '', BIG), gc: arrow(230, 92, 256, 92, 'dim'), gd: arrow(230, 204, 256, 204, 'dim'), c: tile(262, 66, 84, 52, 'RM 12', 'ok', W), d: tile(262, 178, 84, 52, 'RM 12', 'ok', W), t: label(304, 154, '一样 ✓', 'ok', BIG) } },
    { say: '3 个用处放一起。', en: 'three **uses** of a prototype', draw: { ...item(0, '问出、核对需求', 'requirements elicitation, validation', 'b', { y: 70 }), ...item(1, '试几种设计', 'explore design options', 'l', { y: 146 }), ...item(2, '和真的系统比结果', 'back-to-back tests', 'ok', { y: 222 }) } },
  ],
  after: 4, at: { 'q07.0': 3, 'q07.1': 2 },
};

// ---- 原型的 5 个好处 ----
export const n06 = {
  cover: [3, '6 26 348 246'],
  frames: [
    { say: '先试过，所以[a:更好用]，也[a:更合用户的需要]。', en: 'better [a:usability], closer to **real needs**', draw: { ...pair('没试过', '先做原型', 'dim', 'a', { y: 50, h: 190 }), a: tile(24, 96, 134, 60, '字太小，找不到', 'bad', W), at: label(91, 196, '做好才发现', 'dim', BIG), b: tile(202, 96, 134, 60, '字大，一眼看到', 'ok', W), bt: label(269, 196, '早就改好了', 'a', BIG) } },
    { say: '[ok:设计]更好，以后也[ok:好维护]。', en: 'better [ok:design quality], better [ok:maintainability]', draw: { a: tile(30, 70, 300, 62, '几种设计试过，挑了最好的', 'ok', W), b: tile(30, 164, 300, 62, '结构清楚，以后好改', 'ok', { ...W, wait: 300 }) } },
    { say: '多一步，反而[l:省力气]：少了后面的返工。', en: '[l:reduced] development effort', draw: { t0: text(14, 70, '没做原型', '', BIG), a: tile(14, 84, 180, 44, '开发', '', BIG), a1: tile(198, 84, 144, 44, '返工', 'bad', BIG), t1: text(14, 176, '先做原型', 'l', BIG), b: tile(14, 190, 60, 44, '原型', 'l', BIG), b1: tile(78, 190, 160, 44, '开发', '', BIG), t: text(250, 218, '早做完', 'l', BIG) } },
    { say: '5 个好处放一起。', en: 'five **benefits**', draw: each('k', seq(5), i => tile(30, 28 + i * 50, 300, 42, ['更好用  usability', '更合需要  real needs', '设计好  design quality', '好维护  maintainability', '省力气  reduced effort'][i], ['a', 'a', 'ok', 'ok', 'l'][i], { ...W, wait: i * 150 })) },
  ],
  after: 3, at: { 'q08.0': 0, 'q08.1': 2 },
};

// ---- 做原型的 4 步 ----
const P4 = [['定目的\nestablish objectives', '原型计划\nprototyping plan'], ['定做哪些功能\ndefine functionality', '大概的定义\noutline definition'], ['做出来\ndevelop prototype', '能跑的原型\nexecutable prototype'], ['评价\nevaluate prototype', '评价报告\nevaluation report']];
export const n07 = {
  cover: [4, '4 26 352 244'],
  frames: [
    { say: '第一步，[a:定目的]：为什么要做这个原型？', en: 'establish prototype [a:objectives]', draw: { ...io(P4, { on: 0, top: 32, h: 50 }), } },
    { say: '第二步，[a:定做哪些]：只挑要试的功能。', en: 'define prototype [a:functionality]', draw: io(P4, { on: 1, top: 32, h: 50 }) },
    { say: '第三步，[a:做出来]：要能跑。', en: '[a:develop] prototype → **executable prototype**', draw: io(P4, { on: 2, top: 32, h: 50 }) },
    { say: '第四步，[a:评价]：写成一份报告。', en: '[a:evaluate] prototype → **evaluation report**', draw: io(P4, { on: 3, top: 32, h: 50 }) },
    { say: '4 步，每步出一样东西。', en: '4 steps, 4 [ok:outputs]', draw: io(P4, { top: 32, h: 50 }) },
    { say: '目的没定好，Siti 会以为[bad:这就是真的系统]。', en: '**objectives** first', draw: { a: tile(14, 108, 110, 80, '原型', 'a', BIG), g: arrow(130, 148, 186, 148, 'dim'), u: disc(236, 148, 42, 'Siti', ''), t: label(236, 222, '“做好了？明天就用！”', 'bad', BIG) } },
  ],
  after: 4, at: { 'q09.0': 0, 'q09.1': 3 },
};

// ---- 原型里可以省掉什么 ----
export const n08 = {
  cover: [3, '6 40 348 214'],
  frames: [
    { say: '重点放在大家[a:还没弄懂]的地方。', en: 'focus on what is [a:not well understood]', draw: { ...each('k', seq(3), i => tile(30, 56 + i * 66, 200, 52, ['看菜单（早就会做）', '拍照认菜（没做过）', '登录（早就会做）'][i], i === 1 ? 'a' : 'dim', W)), ...each('m', seq(3), i => label(290, 88 + i * 66, ['不用试', '要试 ✓', '不用试'][i], i === 1 ? 'a' : 'dim', BIG)) } },
    { say: '[bad:查错和恢复]，可以先不做。', en: '[bad:error checking and recovery] may be left out', draw: { a: tile(14, 108, 130, 80, '输入“−3 份”', '', W), g: arrow(150, 148, 206, 148, 'dim'), b: tile(214, 108, 132, 80, '原型：不管它', 'dim', DASH), t: label(180, 232, '真的系统才要拦住', 'bad', BIG) } },
    { say: '先看[ok:做什么]，不看[b:多可靠、多安全]。', en: '[ok:functional], not [b:non-functional] requirements', draw: { ...pair('先看', '先不管', 'ok', 'dim', { y: 50, h: 190 }), ...each('a', seq(2), i => tile(24, 90 + i * 66, 134, 52, ['能点餐', '能付款'][i], 'ok', BIG)), ...each('b', seq(2), i => tile(202, 90 + i * 66, 134, 52, ['可靠\nreliability', '安全\nsecurity'][i], 'dim', W)) } },
    { say: '做什么、省什么。', en: '**in** or **out**?', draw: { ...pair('放进原型', '可以省', 'a', 'dim', { y: 40, h: 212 }), ...each('a', seq(2), i => tile(24, 86 + i * 72, 134, 56, ['没弄懂的地方', '主要的功能'][i], 'a', W)), ...each('b', seq(3), i => tile(202, 76 + i * 56, 134, 46, ['查错、恢复', '可靠、安全', '早就会做的'][i], 'dim', W)) } },
  ],
  after: 3, at: { 'q10.0': 1, 'q10.1': 2 },
};

// ---- 原型用完要扔 ----
export const n09 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: 'Siti 很喜欢原型：“下周就用吧！”[bad:不行]。', en: 'not a good basis for a **production system**', draw: { a: tile(14, 108, 110, 80, '原型', 'a', BIG), g: arrow(130, 148, 218, 148, 'bad'), x: label(174, 128, '✕', 'bad', BIG), b: tile(226, 108, 120, 80, '正式系统', '', BIG), t: label(180, 232, '有 4 个原因', 'bad', BIG) } },
    { say: '一，调不到[bad:那么快、那么安全]。', en: 'cannot be **tuned** for [bad:non-functional requirements]', draw: { ...each('t', seq(2), i => text(14, 88 + i * 90, ['10 个人用', '500 人一起用'][i], '', BIG)), a: tile(130, 60, 60, 46, '快', 'ok', BIG), b: tile(130, 150, 210, 46, '很慢很慢', 'bad', { ...BIG, from: { w: 60 } }) } },
    { say: '二，[bad:没有文档]。以后没人看得懂。', en: 'normally [bad:undocumented]', draw: { a: tile(14, 100, 120, 96, '原型的代码', 'a', W), b: tile(154, 100, 80, 96, '文档？', 'dim', DASH), u: disc(296, 148, 40, 'Wei', ''), t: label(296, 224, '“看不懂”', 'bad', BIG) } },
    { say: '三，改得太快，[bad:结构已经乱了]。', en: 'structure [bad:degraded] through rapid change', draw: { ...each('b', seq(3), i => box(8 + i * 118, 60, 108, 170, ['第一天', '第二天', '第五天'][i], ['ok', 'b', 'bad'][i])), k0: tile(24, 104, 76, 44, '', 'ok'), k1: tile(24, 164, 76, 44, '', 'ok'), m0: tile(138, 100, 56, 44, '', 'b'), m1: tile(168, 140, 52, 44, '', 'b'), x0: tile(254, 92, 50, 34, '', 'bad'), x1: tile(288, 112, 50, 34, '', 'bad'), x2: tile(256, 140, 60, 34, '', 'bad'), x3: tile(292, 168, 46, 34, '', 'bad') } },
    { say: '四，多半不合公司的[bad:质量标准]。', en: 'below the [bad:quality standards]', draw: { l: line(20, 100, 340, 100, 'ok'), t: text(24, 84, '公司的质量标准', 'ok', BIG), a: tile(70, 160, 110, 80, '原型', 'bad', BIG), b: tile(210, 100, 110, 140, '正式系统', 'ok', BIG) } },
    { say: '4 个原因放一起。', en: 'four **reasons** to throw it away', draw: { ...item(0, '快、安全调不好', 'non-functional requirements', 'bad'), ...item(1, '没有文档', 'undocumented', 'bad'), ...item(2, '结构乱了', 'degraded structure', 'bad'), ...item(3, '不合质量标准', 'quality standards', 'bad') } },
  ],
  after: 5, at: { 'q11.0': 5, 'q11.1': 3 },
};

// ---- 增量交付：分几次交 ----
export const n10 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '不是一次全交，[a:分成几块]交。', en: 'broken down into [a:increments]', draw: { t0: text(14, 72, '一次全交', 'dim', BIG), a: tile(230, 86, 116, 48, '全部', 'dim', BIG), l: line(14, 110, 226, 110, 'dim'), t1: text(14, 178, '分几次交', 'a', BIG), ...each('k', seq(4), i => tile(14 + i * 84, 192, 78, 48, `第 ${i + 1} 块`, 'a', { ...W, wait: i * 250 })) } },
    { say: '先[l:排先后]，[l:最优先]的放进早的块。', en: '**prioritised**: [l:highest priority] first', draw: { ...each('k', seq(4), i => tile(14, 40 + i * 56, 150, 46, ['1  点餐', '2  付款', '3  退款', '4  换背景颜色'][i], i ? '' : 'l', W)), ...each('g', seq(4), i => arrow(170, 63 + i * 56, 206, 63 + i * 56, i ? 'dim' : 'l')), ...each('v', seq(4), i => tile(214, 40 + i * 56, 132, 46, `第 ${i + 1} 块`, i ? 'dim' : 'l', W)) } },
    { say: '一块[b:开工]，它的需求就[b:冻结]。', en: 'requirements are [b:frozen]', draw: { ...each('k', seq(4), i => tile(12 + i * 86, 112, 78, 60, `第 ${i + 1} 块`, ['ok', 'b', '', ''][i], W)), ...each('t', seq(4), i => label(51 + i * 86, 204, ['交了', '冻结', '还能改', '还能改'][i], ['ok', 'b', '', ''][i], BIG)), u: label(137, 92, '正在做', 'b', BIG) } },
    { say: '冻结的只有[b:这一块]，后面的还能改。', en: '**later** increments can still change', draw: vote([['正在做的这一块，不能改', true], ['所有的需求，都不能改', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { 'q12.0': 2, 'q12.1': 1, q13: 2 },
};

// ---- 增量交付的图 ----
const D1 = ['定大概的需求\noutline requirements', '分给各块\nassign to increments', '定系统架构\nsystem architecture'], D2 = ['做一块\ndevelop', '查一块\nvalidate', '合进去\nintegrate', '查整个\nvalidate system', '部署\ndeploy'];
export const n12 = {
  cover: [2, '4 20 352 256'],
  frames: [
    { say: '开头三步：[a:大概的需求]、[a:分块]、[a:定架构]。只做一次。', en: '[a:outline requirements] → assign → [a:system architecture]', draw: { ...each('a', seq(3), i => tile(60, 40 + i * 76, 240, 54, D1[i], 'a', { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(180, 96 + i * 76, 180, 113 + i * 76, 'dim')) } },
    { say: '后面，[b:每一块]都走这五步。', en: 'for **each increment**', draw: { ...each('b', seq(5), i => tile(60, 24 + i * 52, 240, 42, D2[i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(4), i => arrow(180, 67 + i * 52, 180, 75 + i * 52, 'dim')) } },
    { say: '部署完问一句：[l:完整了吗]？没有，就再做一块。', en: '[l:system complete?]', draw: { a: tile(14, 40, 96, 50, '定架构', 'a', BIG), ga: arrow(114, 65, 136, 65, 'dim'), b: tile(142, 40, 96, 50, '做一块', 'b', BIG), gb: arrow(242, 65, 260, 65, 'dim'), c: tile(266, 40, 84, 50, '查、合', 'b', BIG), gc: arrow(308, 94, 308, 126, 'dim'), d: tile(266, 132, 84, 50, '部署', 'b', BIG), gd: arrow(262, 157, 246, 157, 'dim'), q: tile(130, 128, 110, 58, '完整了吗？', 'l', BIG), ge: arrow(190, 124, 190, 94, 'bad'), t: label(146, 112, '还没', 'bad', BIG), gf: arrow(185, 190, 185, 218, 'ok'), t2: label(216, 210, '完整', 'ok', BIG), f: tile(115, 224, 140, 46, '最终系统', 'ok', BIG) } },
    { say: '架构在第一块[a:以前]就定好。', en: 'architecture [a:before] the first increment', draw: vote([['做第一块以前\nbefore the first', true], ['部署最后一块以后\nafter the last', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { 'q15.0': 3, 'q15.1': 2 },
};

// ---- 增量交付的 4 个好处 ----
export const n13 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '好处一：每一块都有用，[a:早早就用上]。', en: '**customer value**, functions available [a:earlier]', draw: { l: arrow(20, 200, 344, 200, 'dim'), ...each('k', seq(3), i => tile(24 + i * 110, 110, 92, 56, ['点餐', '付款', '退款'][i], 'a', { ...BIG, wait: i * 250 })), ...each('g', seq(3), i => line(70 + i * 110, 168, 70 + i * 110, 198, 'dim')), ...each('t', seq(3), i => label(70 + i * 110, 226, ['2 月就能用', '3 月', '4 月'][i], i ? 'dim' : 'a', BIG)) } },
    { say: '好处二：早的块[b:像原型]，帮忙问出后面的需求。', en: 'early increments act as a [b:prototype]', draw: { a: tile(14, 112, 90, 72, '第 1 块', 'b', W), g: arrow(110, 148, 146, 148, 'dim'), u: disc(188, 148, 36, 'Siti', ''), ga: arrow(230, 148, 256, 148, 'b'), b: tile(262, 112, 86, 72, '第 2 块\n要加退款', '', { ...W, wait: 300 }), t: label(188, 218, '“付错了怎么办？”', 'b', BIG) } },
    { say: '好处三：整个项目[ok:失败的风险低]。', en: 'lower risk of [ok:overall project failure]', draw: { t0: text(14, 72, '一次全交，失败了', 'bad', BIG), ...each('k', seq(4), i => tile(14 + i * 84, 86, 78, 46, '✕', 'bad', BIG)), t1: text(14, 182, '分几次交，第 4 块失败', 'ok', BIG), ...each('v', seq(4), i => tile(14 + i * 84, 196, 78, 46, i < 3 ? '✓' : '✕', i < 3 ? 'ok' : 'bad', { ...BIG, wait: i * 150 })) } },
    { say: '好处四：最重要的先做，所以[l:测得最多]。', en: 'highest priority → [l:the most testing]', draw: { ...each('t', seq(3), i => text(14, 82 + i * 68, ['点餐', '付款', '退款'][i], i ? '' : 'l', BIG)), ...each('k', [0, 1, 2, 3, 4, 5], i => { const r = [0, 0, 0, 1, 1, 2][i], c = [0, 1, 2, 1, 2, 2][i]; return tile(70 + c * 94, 56 + r * 68, 86, 44, `测第 ${c - r + 1} 次`, r ? '' : 'l', { ...W, wait: c * 300 }); }) } },
    { say: '4 个好处放一起。', en: 'four **advantages**', draw: { ...item(0, '早用上', 'customer value earlier', 'a'), ...item(1, '像原型', 'act as a prototype', 'b'), ...item(2, '失败的风险低', 'lower risk of failure', 'ok'), ...item(3, '重要的测得最多', 'most testing', 'l') } },
  ],
  after: 4, at: { 'q16.0': 3, 'q16.1': 1 },
};

// ---- 增量交付的 2 个问题 ----
export const n14 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '问题一：[bad:共用的功能]，开头看不出来。', en: '[bad:common facilities] are hard to identify', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 50, 100, 56, ['第 2 块\n付款', '第 3 块\n退款', '第 4 块\n报表'][i], '', W)), ...each('g', seq(3), i => arrow(64 + i * 116, 110, [140, 180, 220][i], 172, 'bad')), c: tile(100, 180, 160, 56, '都要用：登录', 'bad', { ...W, wait: 400 }) } },
    { say: '因为每一块的需求，[b:要做时才写细]。', en: 'requirements are detailed **later**', draw: { ...each('k', seq(4), i => tile(12 + i * 86, 112, 78, 72, ['第 1 块\n写细了', '第 2 块\n大概', '第 3 块\n大概', '第 4 块\n大概'][i], i ? 'dim' : 'b', W)), t: label(223, 220, '还不知道要登录', 'bad', BIG) } },
    { say: '问题二：规格[l:边做边写]，合同却要[bad:完整的规格]。', en: 'conflict with the [bad:procurement] model', draw: { ...pair('增量的做法', '签合同要', 'l', 'bad', { y: 50, h: 190 }), ...each('a', seq(3), i => tile(24, 88 + i * 46, 134, 38, ['第 1 部分 ✓', '第 2 部分 …', '第 3 部分 …'][i], i ? 'dim' : 'l', W)), b: tile(202, 88, 134, 130, '全部的规格\n一次给齐', 'bad', W) } },
    { say: '看词认问题。', en: 'match the **words**', draw: cue([['used by many\nparts', '共用的功能', 'common facilities', 'bad'], ['contract,\ncomplete spec', '和采购冲突', 'procurement model', 'l']]) },
  ],
  after: 3, at: { 'q17.0': 2, 'q17.1': 0 },
};

// ---- 过程改进，2 种办法 ----
export const n15 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '过程改进：先[a:弄懂]现在怎么做，再[ok:改它]。', en: '[a:understanding] and [ok:changing] processes', draw: { a: tile(14, 112, 96, 72, '现在\n怎么做', 'a', W), g: arrow(116, 148, 138, 148, 'dim'), b: tile(144, 112, 80, 72, '改一改', 'ok', BIG), ga: arrow(230, 148, 252, 148, 'dim'), ...each('k', seq(3), i => tile(260, 66 + i * 58, 90, 46, ['质量好', '花得少', '做得快'][i], '', { ...BIG, wait: 300 + i * 150 })) } },
    { say: '办法一，[l:成熟度]：改进[l:管理]，引进[l:好的做法]。', en: '[l:process maturity approach]: **good practice**', draw: { p: box(14, 44, 332, 206, '成熟度的办法', 'l'), ...each('k', seq(3), i => tile(34, 80 + i * 54, 292, 44, ['先学会排进度、管版本', '写下大家都照着做的步骤', '用数字看质量'][i], '', { ...W, wait: i * 250 })) } },
    { say: '办法二，[b:敏捷]：减掉[b:额外的事]，交得快。', en: '[b:agile approach]: fewer **overheads**, rapid delivery', draw: { ...each('k', seq(3), i => tile(14, 56 + i * 64, 150, 50, ['每天三个会', '没人看的文档', '写代码'][i], i < 2 ? 'bad' : 'ok', W)), ...each('m', seq(3), i => label(190, 87 + i * 64, i < 2 ? '✕' : '✓', i < 2 ? 'bad' : 'ok', { ...BIG, wait: 200 + i * 150 })), g: arrow(214, 148, 240, 148, 'b'), b: tile(248, 108, 98, 80, '两周\n交一次', 'b', W) } },
    { say: '看词认办法。', en: 'match the **words**', draw: cue([['management,\ngood practice', '成熟度的办法', 'process maturity', 'l'], ['less overhead,\nrapid delivery', '敏捷的办法', 'agile approach', 'b']]) },
  ],
  after: 3, at: { 'q18.0': 2, 'q18.1': 1 },
};

// ---- 量过程时要注意 ----
export const n17 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '尽量收集[a:能用数字表示]的数据。', en: '[a:quantitative] process data', draw: vote([['改一个错，平均 5 天', true], ['大家觉得有点慢', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '过程没有写清楚，就[bad:不知道量什么]。', en: 'you do not know [bad:what to measure]', draw: { ...each('u', seq(3), i => disc(54, 70 + i * 76, 28, ['Raj', 'Wei', '甲'][i], '')), ...each('k', seq(3), i => tile(104, 48 + i * 76, 150, 44, ['写完才测', '边写边测', '不测'][i], '', { ...W, wait: i * 200 })), t: label(306, 152, '量哪个？', 'bad', BIG) } },
    { say: '所以要[l:先定好过程]，再量。', en: '[l:defined] first, then **measured**', draw: { a: tile(20, 112, 140, 72, '一，定好过程', 'l', W), g: arrow(166, 148, 192, 148, 'dim'), b: tile(200, 112, 140, 72, '二，再来量', 'a', W) } },
    { say: '数字用来[a:评价]；[ok:公司的目标]才用来推动。', en: 'measurements [a:assess]; [ok:objectives] **drive**', draw: { a: tile(14, 60, 140, 60, '公司的目标\nobjectives', 'ok', W), g: arrow(160, 90, 200, 90, 'ok'), t: label(180, 74, '推动', 'ok', BIG), b: tile(208, 60, 138, 60, '改进', '', BIG), c: tile(14, 176, 140, 60, '度量的数字\nmeasurements', 'a', W), ga: arrow(160, 196, 230, 126, 'a'), t2: label(236, 182, '评价好不好', 'a', BIG) } },
  ],
  after: 3, at: { 'q20.0': 3, 'q20.1': 1 },
};

// ---- 3 类过程指标 ----
export const n18 = {
  cover: [3, '6 40 348 214'],
  frames: [
    { say: '第一类，[a:花多少时间]：看日历。', en: '[a:time taken]: calendar time', draw: { ...each('k', seq(7), i => tile(12 + i * 49, 100, 45, 56, `周${'一二三四五六日'[i]}`, i < 5 ? 'a' : 'dim', W)), t: label(133, 196, '过了 5 天', 'a', BIG) } },
    { say: '第二类，[b:用多少资源]：2 个人做 5 天 = 10 [b:人天]。', en: '[b:resources]: effort in **person-days**', draw: { ...each('t', seq(2), i => text(10, 103 + i * 70, ['Raj', 'Wei'][i], '', BIG)), ...each('k', seq(10), i => tile(52 + (i % 5) * 58, 74 + Math.floor(i / 5) * 70, 52, 48, `${i + 1}`, 'b', { ...W, wait: i * 80 })), t: label(195, 236, '10 人天，日历上只有 5 天', 'b', BIG) } },
    { say: '第三类，[l:出现几次]：发现几个缺陷。', en: '[l:number of occurrences] of an event', draw: { p: box(14, 50, 332, 150, '这个月的代码', ''), ...each('d', seq(7), i => disc(56 + i * 42, [110, 150, 100, 160, 120, 146, 106][i], 13, `${i + 1}`, 'l', { wait: i * 120 })), t: label(180, 238, '发现 7 个缺陷', 'l', BIG) } },
    { say: '看词认是哪一类。', en: 'match the **words**', draw: cue([['calendar time', '花多少时间', 'time taken', 'a'], ['person-days', '用多少资源', 'resources required', 'b'], ['number of defects', '出现几次', 'occurrences', 'l']]) },
  ],
  after: 3, at: { 'q21.0': 1, 'q21.1': 2 },
};
