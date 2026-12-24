// 第 4 章 ③：用例、需求文档、确认需求、变更管理
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, item, vote } from './parts.js';
const DASH = { cls: 'word dash' };
const list = (rows, h = 42, top = 28, gap = 50) => each('k', seq(rows.length), i => tile(30, top + i * gap, 300, h, rows[i][0], rows[i][1], { ...W, wait: i * 150 }));
// 小人：p 是 id 的前缀，(x, y) 是头的中心
const man = (p, x, y, name, tone) => ({ [`${p}h`]: disc(x, y, 9, '', tone), [`${p}b`]: line(x, y + 9, x, y + 32, tone), [`${p}a`]: line(x - 13, y + 18, x + 13, y + 18, tone), [`${p}l`]: line(x, y + 32, x - 11, y + 48, tone), [`${p}r`]: line(x, y + 32, x + 11, y + 48, tone), [`${p}t`]: label(x, y + 66, name, tone) });
// 椭圆：中心 (x, y)，半宽 a、半高 b
const oval = (p, x, y, t, tone, a = 56, b = 21, more = {}) => ({ [`${p}o`]: poly(x, y, seq(36).map(i => [Math.round(a * Math.cos(i * Math.PI / 18) * 10) / 10, Math.round(b * Math.sin(i * Math.PI / 18) * 10) / 10]), tone, more), [`${p}w`]: label(x, y + 4 - (t.includes('\n') ? 7 : 0), t, tone, more) });

// ---- 用例 ----
export const n01 = {
  cover: [2, '6 20 348 260'],
  frames: [
    { say: '[a:参与者]：在系统[a:外面]，和它打交道的。', en: '[a:actor]: takes part in the interaction', draw: { p: box(150, 40, 200, 210, '点餐系统', ''), ...man('a', 70, 100, 'Aina', 'a'), g: arrow(96, 122, 144, 122, 'a'), t: label(70, 214, '外面的人', 'a', BIG) } },
    { say: '也可以是[a:别的系统]，不一定是人。', en: 'a person [a:or another system]', draw: { p: box(130, 40, 100, 210, '点餐系统', ''), ...man('a', 50, 100, 'Aina', 'a'), ...man('b', 310, 100, '银行系统', 'a'), g: line(74, 122, 128, 122, 'a'), ga: line(232, 122, 286, 122, 'a') } },
    { say: '[b:用例]：用系统做的[b:一件事]。', en: '[b:use case]: one **interaction**', draw: { p: box(130, 30, 170, 236, '点餐系统', ''), ...man('a', 56, 100, 'Aina', 'a'), ...oval('c', 214, 90, '收藏菜式', 'b'), ...oval('d', 214, 150, '写留言', 'b', 56, 21, { wait: 200 }), ...oval('e', 214, 210, '看消费记录', 'b', 56, 21, { wait: 400 }), ...each('g', seq(3), i => line(80, 122, 157, 92 + i * 58, 'dim')) } },
    { say: '一整套用例，要写到[ok:所有可能的]互动。', en: '[ok:all possible interactions]', draw: vote([['天天有人做的', true], ['一年才一次的', true], ['还没想到、漏掉的', false]]) },
    { say: '先画[a:粗的图]，再配[b:细的表]。', en: '[a:high-level] graph + [b:detailed] table', draw: { a: tile(14, 70, 140, 140, '用例图\n\n谁、做什么事', 'a', W), g: arrow(160, 140, 192, 140, 'dim'), p: box(200, 54, 146, 178, '收藏菜式', 'b'), ...each('k', seq(3), i => tile(210, 84 + i * 48, 126, 38, ['参与者：Aina', '资料：菜的编号', '反应：心形变红'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '要看[l:先后]，再加[l:时序图]。用例图不写先后。', en: '[l:sequence diagram]: the order of events', draw: cue([['who + what', '用例图', 'use case diagram', 'b'], ['order of events', '时序图', 'sequence diagram', 'l']], { w: 120 }) },
  ],
  after: 2, at: { 'q01.0': 1, 'q01.1': 3, 'q01.2': 5, q02: 0 },
};

// ---- 检查需求 5 项 ----
export const n09 = {
  cover: [5, '6 18 348 262'],
  frames: [
    { say: '[a:合用]：这功能，真的[a:帮得到客户]吗？', en: '[a:validity]: best **support the customer’s needs**', draw: { u: disc(56, 110, 36, 'Siti', ''), q: tile(100, 84, 246, 52, '“我的问题是排队太长”', '', W), a: tile(14, 176, 160, 60, '提早点餐 ✓', 'a', BIG), b: tile(186, 176, 160, 60, '会唱歌的菜单 ✕', 'bad', W) } },
    { say: '[b:一致]：两条需求[b:打架]吗？', en: '[b:consistency]: any **conflicts**?', draw: { a: tile(14, 96, 150, 80, '第 5 条\n不用登录就能点', 'b', W), b: tile(196, 96, 150, 80, '第 9 条\n点餐前要登录', 'b', W), x: label(180, 141, '✕', 'bad', BIG), t: label(180, 216, '打架了', 'bad', BIG) } },
    { say: '[ok:完整]：客户要的，[ok:全都写了]吗？', en: '[ok:completeness]: **all** included?', draw: { ...each('k', seq(4), i => tile(14, 44 + i * 54, 150, 44, ['看菜单', '点餐', '付款', '请假不吃'][i], '', BIG)), ...each('g', seq(4), i => arrow(168, 66 + i * 54, 192, 66 + i * 54, 'dim')), ...each('v', seq(4), i => tile(196, 44 + i * 54, 150, 44, i < 3 ? '写了 ✓' : '漏了', i < 3 ? 'ok' : 'bad', i < 3 ? BIG : DASH)) } },
    { say: '[l:现实]：有这点[l:钱和技术]，做得出来吗？', en: '[l:realism]: available **budget and technology**', draw: { a: tile(14, 70, 332, 50, '“机器人把饭送到课室”', 'l', BIG), t0: text(14, 170, '要花', '', BIG), b: tile(70, 148, 276, 34, 'RM 200000', 'bad', W), t1: text(14, 220, '只有', '', BIG), c: tile(70, 198, 60, 34, 'RM 9000', 'ok', W) } },
    { say: '[a:可检验]：做好以后，[a:查得出来]吗？', en: '[a:verifiability]: can it be **checked**?', draw: vote([['找零要对到一分钱', true], ['感觉要很温暖', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '5 项放一起。', en: 'five **checks**', draw: list([['合用  validity', 'a'], ['一致  consistency', 'b'], ['完整  completeness', 'ok'], ['现实  realism', 'l'], ['可检验  verifiability', 'a']]) },
    { say: '看词认。最容易混的，是头两个。', en: 'match the **words**', draw: cue([['support needs', '合用', 'validity', 'a'], ['all … included', '完整', 'completeness', 'ok'], ['conflicts', '一致', 'consistency', 'b'], ['budget,\ntechnology', '现实', 'realism', 'l']], { w: 116 }) },
  ],
  after: 5, at: { 'q11.0': 3, 'q11.1': 0, 'q11.2': 2, q12: 3 },
};

// ---- 确认需求的 3 种办法 ----
export const n10 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '第 1 种，[a:需求审查]：人坐下来，[a:一条条看]。', en: '[a:reviews]: **systematic manual analysis**', draw: { p: box(110, 34, 140, 190, '需求', 'a'), ...each('k', seq(4), i => tile(122, 60 + i * 40, 116, 32, ['第 1 条 ✓', '第 2 条 ✓', '第 3 条 ？', '第 4 条'][i], i === 2 ? 'bad' : i < 2 ? 'a' : 'dim', W)), u: disc(54, 130, 34, 'Siti', 'a'), v: disc(306, 130, 34, 'Raj', 'a'), t: label(180, 254, '客户和承包商一起看', 'a', BIG) } },
    { say: '第 2 种，[b:做原型]：用[b:能跑的模型]给人试。', en: '[b:prototyping]: an **executable model**', draw: { p: tile(20, 70, 130, 150, '样品画面\n\n[ 点这里 ]', 'b', W), g: arrow(248, 140, 156, 140, 'b'), u: disc(292, 140, 40, 'Aina', ''), t: label(292, 208, '“按钮太小了”', 'b', BIG) } },
    { say: '第 3 种，[ok:写测试]：看这条需求[ok:测不测得了]。', en: '[ok:test-case generation]: check **testability**', draw: { a: tile(14, 54, 150, 60, '退款三天内到账', '', W), g: arrow(168, 84, 192, 84, 'ok'), b: tile(196, 54, 150, 60, '退一次，等三天，查 ✓', 'ok', W), c: tile(14, 160, 150, 60, '退款要让人安心', '', W), ga: arrow(168, 190, 192, 190, 'bad'), d: tile(196, 160, 150, 60, '写不出来 ✕', 'bad', BIG), t: label(180, 256, '写不出测试，就要重写需求', 'bad', BIG) } },
    { say: '3 种放一起。', en: 'three **validation techniques**', draw: { ...item(0, '人来看', 'requirements reviews', 'a', { y: 70 }), ...item(1, '做个能跑的样品', 'prototyping', 'b', { y: 146 }), ...item(2, '写测试用例', 'test-case generation', 'ok', { y: 222 }) } },
    { say: '问[l:怎么查]，还是[bad:查什么]，还是[a:怎么获取]？', en: '**how** to check vs **what** to check', draw: { ...each('q', seq(3), i => tile(8, 44 + i * 74, 104, 58, ['怎么查\n（3 种）', '查什么\n（5 项）', '怎么获取'][i], ['l', 'bad', 'a'][i], W)), ...each('g', seq(3), i => arrow(116, 73 + i * 74, 132, 73 + i * 74, 'dim')), ...each('v', seq(3), i => tile(138, 44 + i * 74, 214, 58, ['reviews, prototyping,\ntest-case generation', 'validity, consistency,\ncompleteness, realism, …', 'interviews, ethnography,\nstories, scenarios'][i], ['l', 'bad', 'a'][i], { ...W, wait: i * 200 })) } },
  ],
  after: 3, at: { 'q13.0': 1, 'q13.1': 2, 'q13.2': 4 },
};

// ---- 审查时查 4 样 ----
export const n12 = {
  cover: [4, '6 26 348 252'],
  frames: [
    { say: '[a:可检验]：实际上[a:测得了]吗？', en: '[a:verifiability]: **realistically testable**?', draw: { a: tile(14, 100, 180, 80, '一百年不坏', 'a', BIG), g: arrow(200, 140, 226, 140, 'bad'), b: tile(234, 100, 112, 80, '谁等得了\n一百年？', 'bad', W) } },
    { say: '[b:可理解]：大家真的[b:看懂]了吗？', en: '[b:comprehensibility]: **properly understood**?', draw: { q: tile(60, 44, 240, 56, '“库存低于阈值时触发告警”', 'b', W), ...each('u', seq(3), i => disc(66 + i * 114, 160, 34, ['Siti', '厨师', 'Raj'][i], '')), ...each('t', seq(3), i => label(66 + i * 114, 224, ['“？”', '“？”', '“懂”'][i], i < 2 ? 'bad' : 'ok', BIG)) } },
    { say: '[l:可追溯]：[l:从哪来]，写清楚了吗？', en: '[l:traceability]: is the **origin** clear?', draw: { a: tile(14, 60, 150, 64, '第 8 条\n收据要印两张', '', W), g: arrow(168, 92, 192, 92, 'l'), b: tile(196, 60, 150, 64, '会计部\n五月十日提的', 'l', W), c: tile(14, 160, 150, 64, '第 9 条\n门口要放音乐', '', W), ga: arrow(168, 192, 192, 192, 'bad'), d: tile(196, 160, 150, 64, '谁提的？不知道', 'bad', DASH) } },
    { say: '[ok:可调整]：改一条，会不会[bad:牵动一大片]？', en: '[ok:adaptability]: no **large impact** on others', draw: { ...pair('好改', '难改', 'ok', 'bad', { y: 34, h: 226 }), ...each('a', seq(4), i => tile(24, 66 + i * 46, 134, 38, `第 ${i + 1} 条`, i === 1 ? 'ok' : '', W)), ...each('b', seq(4), i => tile(202, 66 + i * 46, 134, 38, `第 ${i + 1} 条`, 'bad', { ...W, wait: i * 200 })) } },
    { say: '4 样放一起。', en: 'four **review checks**', draw: list([['可检验  verifiability', 'a'], ['可理解  comprehensibility', 'b'], ['可追溯  traceability', 'l'], ['可调整  adaptability', 'ok']], 48, 34, 62) },
    { say: '看词认。', en: 'match the **words**', draw: cue([['testable', '可检验', 'verifiability', 'a'], ['understood', '可理解', 'comprehensibility', 'b'], ['origin', '可追溯', 'traceability', 'l'], ['large impact', '可调整', 'adaptability', 'ok']], { w: 110 }) },
  ],
  after: 4, at: { 'q15.0': 2, 'q15.1': 3, 'q15.2': 1, q16: 2 },
};

// ---- 管理计划 4 件事 ----
export const n16 = {
  cover: [4, '6 26 348 252'],
  frames: [
    { say: '一，[a:编号]：每条都有[a:唯一]的号码。', en: '[a:requirements identification]: **uniquely identified**', draw: { ...each('k', seq(3), i => tile(80, 50 + i * 66, 266, 50, ['能换取餐时间', '换了要通知厨房（见 C-01）', '每单最多换两次（见 C-01）'][i], '', W)), ...each('n', seq(3), i => tile(14, 50 + i * 66, 60, 50, `C-0${i + 1}`, 'a', { ...W, wait: i * 200 })) } },
    { say: '二，[b:变更管理过程]：评估[b:影响和成本]。', en: '[b:change management process]: **impact and cost**', draw: { q: tile(14, 60, 332, 50, '“改成可以换三次，好吗？”', '', BIG), ga: arrow(120, 114, 100, 146, 'dim'), gb: arrow(240, 114, 260, 146, 'dim'), a: tile(14, 152, 158, 76, '影响\n厨房要改两个画面', 'b', W), b: tile(188, 152, 158, 76, '成本\n一个人，两天', 'b', { ...W, wait: 300 }) } },
    { say: '三，[l:可追溯的规定]：要记下哪些[l:关系]。', en: '[l:traceability policies]: which **relationships**', draw: { a: tile(14, 60, 100, 56, 'C-01', 'l', W), b: tile(14, 180, 100, 56, 'C-02', 'l', W), g: line(64, 118, 64, 178, 'l'), t: text(74, 152, '需求和需求', 'l'), c: tile(236, 60, 110, 56, '设计：换时间', '', W), ga: line(118, 88, 232, 88, 'l'), t2: label(175, 78, '需求和设计', 'l') } },
    { say: '四，[ok:工具]：专门的系统，或者一张[ok:电子表格]。', en: '[ok:tool support]: from specialist systems to **spreadsheets**', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 90, 100, 110, ['很多需求\n\n专门的\n管理系统', '中等\n\n小数据库', '很少\n\n电子表格'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '4 件放一起。', en: 'four **decisions**', draw: list([['编号  requirements identification', 'a'], ['变更管理过程  change management process', 'b'], ['可追溯的规定  traceability policies', 'l'], ['工具  tool support', 'ok']], 48, 34, 62) },
    { say: '陷阱：identification 是[a:编号]，不是“发现”。', en: '[a:identification] ≠ discovery', draw: vote([['identification：\n给每条一个号码', true], ['identification：\n把需求找出来', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4, at: { 'q20.0': 0, 'q20.1': 3, 'q20.2': 2 },
};

// ---- 变更管理的图 ----
const CM = ['Problem analysis\nand change\nspecification', 'Change analysis\nand costing', 'Change\nimplementation'];
const cm = (n, on, { inn = true, out = false, y = 110 } = {}) => ({ ...(inn ? { i0: label(61, y - 30, 'Identified problem', on.includes('i') ? 'l' : ''), ig: arrow(61, y - 22, 61, y - 3, on.includes('i') ? 'l' : 'dim') } : {}), ...each('k', seq(n), i => tile([4, 129, 252][i], y, [112, 110, 104][i], 68, CM[i], on.includes(i) ? ['a', 'b', 'ok'][i] : '', { cls: 'word' })), ...each('g', seq(n - 1), i => arrow([117, 240][i], y + 34, [128, 251][i], y + 34, 'dim')), ...(out ? { o0: label(286, y + 106, 'Revised requirements', 'l'), og: arrow(302, y + 70, 302, y + 90, 'l') } : {}) });
export const n17 = {
  cover: [4, '0 60 360 170'],
  frames: [
    { say: '进来的，是一个[l:发现的问题]。', en: '[l:Identified problem]', draw: { u: disc(60, 110, 38, 'Siti', ''), q: tile(110, 78, 236, 64, '“学生常常带错袋子，\n收据能不能印座位号？”', 'l', W), g: arrow(228, 148, 228, 186, 'l'), t: label(228, 210, 'Identified problem', 'l') } },
    { say: '第 1 步，[a:分析问题]：这改动[a:有没有道理]？', en: '[a:Problem analysis and change specification]', draw: { ...cm(1, [0], { y: 60 }), a: tile(170, 60, 176, 50, '真的有人拿错吗？有', 'a', W), b: tile(170, 122, 176, 50, '说清楚：印在右上角', 'a', { ...W, wait: 300 }) } },
    { say: '结果[a:告诉提的人]：说得更具体，或者[bad:收回]。', en: 'feedback to the **requestor** → may [bad:withdraw]', draw: { a: disc(66, 148, 40, 'Wei', 'a'), g: arrow(112, 148, 176, 148, 'a'), t: label(144, 132, '告诉', 'a', BIG), b: disc(222, 148, 40, 'Siti', ''), ga: arrow(258, 128, 278, 104, 'ok'), gb: arrow(258, 168, 278, 192, 'bad'), c: tile(272, 56, 82, 44, '说具体点', 'ok', W), d: tile(272, 196, 82, 44, '不改了', 'bad', W) } },
    { say: '第 2 步，[b:分析改动、算成本]，然后[b:决定做不做]。', en: '[b:Change analysis and costing] → **decision**', draw: { ...cm(2, [1], { y: 40 }), a: tile(20, 140, 154, 50, '查关系：影响 3 条需求', 'b', W), b: tile(186, 140, 154, 50, '成本：一个人，一天', 'b', { ...W, wait: 200 }), g: arrow(180, 196, 180, 218, 'b'), c: tile(120, 222, 120, 46, '做！', 'b', { ...BIG, wait: 500 }) } },
    { say: '第 3 步，[ok:动手改]。出来[l:改好的需求]。图齐了。', en: '[ok:Change implementation] → [l:Revised requirements]', draw: cm(3, [0, 1, 2, 'i'], { out: true }) },
    { say: '第 3 步改的，[ok:先是文档]，需要时才改设计和代码。', en: '**requirements document**, then design, implementation', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 100, 98, 84, ['需求文档\n一定改', '设计\n需要时', '代码\n需要时'][i], ['ok', '', ''][i], { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(114 + i * 118, 142, 130 + i * 118, 142, 'dim')) } },
    { say: '合上想：[a:问题] → [b:改动、成本] → [ok:动手]。', en: 'problem → change, cost → implement', draw: cue([['valid?\ntell the requestor', '1 分析问题', 'problem analysis', 'a'], ['effect, cost,\ndecide', '2 分析改动、算成本', 'change analysis, costing', 'b'], ['modify the\ndocument', '3 动手改', 'change implementation', 'ok']], { w: 128 }) },
  ],
  after: 4, at: { 'q21.0': 3, 'q21.1': 2, 'q21.2': 4, q22: 4, q23: 3 },
};

// ===== 下面是应会的图 =====

export const n02 = {
  cover: [4, '4 12 352 280'],
  frames: [
    { say: '[a:小人]是参与者，画在系统[a:外面]。', en: '[a:stick figure] = actor', draw: { p: box(130, 30, 170, 236, '系统的范围', 'dim'), ...man('a', 60, 90, 'Aina', 'a') } },
    { say: '[b:椭圆]是用例，用动词开头。', en: '[b:ellipse] = use case', draw: { p: box(130, 30, 170, 236, '系统的范围', 'dim'), ...man('a', 60, 90, 'Aina', ''), ...oval('c', 214, 100, '换取餐时间', 'b'), ...oval('d', 214, 180, '写评语', 'b', 56, 21, { wait: 300 }) } },
    { say: '[l:线]：这个人会做这件事。', en: '[l:line] = this actor uses it', draw: { p: box(130, 30, 170, 236, '系统的范围', 'dim'), ...man('a', 60, 90, 'Aina', ''), ...oval('c', 214, 100, '换取餐时间', ''), ...oval('d', 214, 180, '写评语', ''), g: line(84, 112, 157, 102, 'l'), ga: line(84, 116, 157, 176, 'l') } },
    { say: '一件事，可以连着[ok:两个人]。', en: 'one use case, [ok:several actors]', draw: { p: box(110, 30, 140, 236, '系统的范围', 'dim'), ...man('a', 46, 90, 'Aina', 'ok'), ...man('b', 312, 90, 'Siti', 'ok'), ...oval('c', 180, 100, '看评语', 'ok'), ...oval('d', 180, 180, '写评语', ''), g: line(68, 110, 124, 102, 'ok'), ga: line(290, 110, 236, 102, 'ok'), gb: line(68, 116, 125, 174, 'dim') } },
    { say: 'Mentcare 的图：谁会做哪几件事。', en: 'Mentcare **use cases**', draw: { p: box(106, 12, 148, 280, 'Mentcare', 'dim'), ...man('a', 44, 48, 'Receptionist', 'a'), ...man('b', 44, 180, 'Nurse', 'ok'), ...man('d', 316, 48, 'Manager', 'l'), ...man('e', 316, 180, 'Doctor', 'b'), ...Object.assign({}, ...['Register patient', 'View personal info', 'View record', 'Edit record', 'Setup consultation'].map((t, i) => oval(`c${i}`, 180, 52 + i * 52, t, '', 66, 19))), g0: line(62, 66, 113, 54, 'a'), g1: line(62, 70, 114, 100, 'a'), g2: line(298, 70, 246, 100, 'l'), g3: line(62, 196, 114, 160, 'ok'), g4: line(62, 200, 114, 206, 'ok'), g5: line(298, 196, 246, 160, 'b'), g6: line(298, 200, 246, 206, 'b'), g7: line(298, 206, 246, 256, 'b') } },
  ],
  after: 2, at: { 'q03.0': 1, 'q03.1': 3 },
};

export const n03 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '[l:正式]写明：开发者要做出什么。', en: 'the [l:official statement] of what is required', draw: { d: tile(100, 40, 160, 90, '软件需求文档', 'l', BIG), g: arrow(180, 134, 180, 172, 'l'), u: disc(180, 214, 38, 'Raj', ''), t: label(284, 218, '照着这份做', 'l', BIG) } },
    { say: '里面两样：[a:用户需求]和[b:系统需求]。', en: '[a:user requirements] + [b:system requirements]', draw: { p: box(60, 30, 240, 236, '软件需求文档', 'l'), a: tile(78, 64, 204, 80, '用户需求的定义\n客户看得懂', 'a', W), b: tile(78, 162, 204, 80, '系统需求的规格\n写得很细', 'b', { ...W, wait: 300 }) } },
    { say: '写[ok:做什么]，不写[bad:怎么做]。', en: '[ok:WHAT], not [bad:HOW]', draw: { ...pair('WHAT ✓', 'HOW ✕', 'ok', 'bad', { y: 44, h: 204 }), a: tile(24, 86, 134, 60, '余额不够，\n要提醒学生', 'ok', W), a1: tile(24, 164, 134, 60, '每天记下\n卖了几份', 'ok', W), b: tile(202, 86, 134, 60, '用红色弹窗的\n一个新类', 'bad', W), b1: tile(202, 164, 134, 60, '存进\nMySQL 的表', 'bad', W) } },
    { say: '它[bad:不是]设计文档。', en: 'NOT a [bad:design document]', draw: vote([['需求文档：给两边的人看', true], ['需求文档 = 设计文档', false], ['需求文档只给开发者', false]]) },
  ],
  after: 2, at: { 'q04.0': 2, 'q04.1': 3 },
};

const UD = [['System customers', '提出需求，检查合不合用', 'a'], ['Managers', '准备投标，计划开发', 'b'], ['System engineers', '弄懂要做什么系统', 'l'], ['System test engineers', '写确认测试', 'ok'], ['Maintenance engineers', '弄懂各部分的关系', 'a']];
const ud = on => ({ ...each('q', seq(5), i => tile(6, 24 + i * 52, 150, 42, UD[i][0], on.includes(i) ? UD[i][2] : 'dim', W)), ...each('g', seq(5), i => arrow(160, 45 + i * 52, 180, 45 + i * 52, 'dim')), ...each('v', seq(5), i => tile(186, 24 + i * 52, 168, 42, UD[i][1], on.includes(i) ? UD[i][2] : 'dim', W)) });
export const n04 = {
  cover: [3, '0 14 360 262'],
  frames: [
    { say: '[a:客户]：提出需求，看合不合用，也提改动。', en: '[a:system customers]: **specify**, check, change', draw: ud([0]) },
    { say: '[b:经理]：准备[b:投标]，计划开发过程。', en: '[b:managers]: plan a **bid** and the process', draw: ud([1]) },
    { say: '三种工程师：[l:做]的、[ok:测]的、[a:维护]的。', en: 'system, test, maintenance **engineers**', draw: ud([2, 3, 4]) },
    { say: '5 种人放一起。', en: 'five **users of the document**', draw: ud([0, 1, 2, 3, 4]) },
    { say: '看事认人。', en: 'match the **task**', draw: cue([['plan a bid', '经理', 'managers', 'b'], ['validation tests', '测试工程师', 'system test engineers', 'ok'], ['relationships\nbetween parts', '维护工程师', 'maintenance engineers', 'a']], { w: 122 }) },
  ],
  after: 3, at: { 'q05.0': 2, 'q05.1': 1 },
};

export const n05 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '写多细，看[a:哪种系统]、[b:怎么开发]。', en: '[a:type of system], [b:development approach]', draw: { a: tile(14, 60, 150, 70, '哪种系统？', 'a', BIG), b: tile(196, 60, 150, 70, '怎么开发？', 'b', BIG), g: arrow(90, 134, 150, 176, 'dim'), ga: arrow(270, 134, 210, 176, 'dim'), c: tile(100, 182, 160, 60, '文档写多细', 'l', BIG) } },
    { say: '[ok:增量]开发：写得[ok:少一点]，边做边补。', en: '[ok:incremental]: **less detail**', draw: { ...each('k', seq(3), i => tile(30 + i * 110, 200 - 50 * (i + 1), 80, 50 * (i + 1), ['第 1 版', '第 2 版', '第 3 版'][i], 'ok', { ...W, wait: i * 250 })), l: line(20, 202, 340, 202, 'dim'), t: label(180, 236, '文档跟着一版一版长', 'ok', BIG) } },
    { say: '有[l:标准]可以照，比如 [l:IEEE]。', en: 'the [l:IEEE standard]', draw: { p: box(90, 40, 180, 210, 'IEEE 标准', 'l'), ...each('k', seq(5), i => tile(104, 68 + i * 35, 152, 28, ['1  前言', '2  引言', '3  词汇表', '4  ……', '5  ……'][i], 'l', W)) } },
    { say: '标准多半给[bad:很大]的工程项目。', en: 'for [bad:large systems engineering] projects', draw: vote([['造飞机：几百人，照标准写', true], ['食堂点餐：两个人，也要全照', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { q06: 1 },
};

const P1 = [['前言 Preface', '给谁看、第几版', 'a'], ['引言 Introduction', '为什么要这个系统', 'b'], ['词汇表 Glossary', '技术词的意思', 'l'], ['用户需求定义 User req.', '给用户的服务', 'ok'], ['系统架构 Architecture', '粗的整体图', 'a']];
const P2 = [['系统需求规格 System req.', '写得更细', 'b'], ['系统模型 System models', '图：部件和环境', 'l'], ['系统演化 System evolution', '假设、以后的变化', 'ok'], ['附录 Appendices', '硬件、数据库资料', 'a'], ['索引 Index', '查在哪一页', 'b']];
const part = (P, from, on) => ({ ...each('n', seq(5), i => label(16, 50 + i * 52, `${from + i}`, on.includes(i) ? P[i][2] : 'dim', BIG)), ...each('q', seq(5), i => tile(32, 24 + i * 52, 176, 42, P[i][0], on.includes(i) ? P[i][2] : 'dim', W)), ...each('v', seq(5), i => tile(214, 24 + i * 52, 140, 42, P[i][1], on.includes(i) ? '' : 'dim', W)) });
export const n06 = {
  cover: [2, '26 14 334 262'],
  frames: [
    { say: '先讲[a:这份文档]，再讲[b:这个系统]。', en: '1 [a:Preface], 2 [b:Introduction]', draw: part(P1, 1, [0, 1]) },
    { say: '[l:词汇表]解释词。[ok:用户需求]。[a:架构]是粗图。', en: '3 [l:Glossary], 4 [ok:User requirements], 5 [a:Architecture]', draw: part(P1, 1, [2, 3, 4]) },
    { say: '前 5 部分。', en: 'the first **five parts**', draw: part(P1, 1, [0, 1, 2, 3, 4]) },
    { say: '最容易混：[a:前言]和[b:引言]。', en: '[a:preface] vs [b:introduction]', draw: { ...pair('Preface', 'Introduction', 'a', 'b', { y: 40, h: 212 }), a: tile(24, 76, 134, 70, '这份文档\n给 Raj 和 Siti 看', 'a', W), a1: tile(24, 160, 134, 70, '第 3 版：\n加了退款', 'a', W), b: tile(202, 76, 134, 70, '这个系统\n为了不用排队', 'b', W), b1: tile(202, 160, 134, 70, '配合学校的目标：\n午休不迟到', 'b', W) } },
  ],
  after: 2, at: { 'q07.0': 0, 'q07.1': 1, 'q07.2': 3, q09: 1 },
};
export const n07 = {
  cover: [2, '26 14 334 262'],
  frames: [
    { say: '[b:系统需求]写细，[l:模型]画图。', en: '6 [b:System requirements], 7 [l:System models]', draw: part(P2, 6, [0, 1]) },
    { say: '[ok:系统演化]：靠哪些[ok:假设]，以后会怎么变。', en: '8 [ok:System evolution]: **assumptions**, changes', draw: { a: tile(14, 60, 150, 70, '现在的假设：\n一天 400 个学生', 'ok', W), g: arrow(168, 95, 192, 95, 'ok'), b: tile(196, 60, 150, 70, '以后：\n新宿舍开了，900 个', 'ok', { ...W, wait: 300 }), t: label(180, 176, '设计的人先知道，', '', BIG), t2: label(180, 202, '就不会做成只装得下 400 个', '', BIG) } },
    { say: '后 5 部分。', en: 'the last **five parts**', draw: part(P2, 6, [0, 1, 2, 3, 4]) },
    { say: '[l:词汇表]解释意思，[b:索引]查哪一页。', en: '[l:glossary] vs [b:index]', draw: { ...pair('Glossary（第 3）', 'Index（第 10）', 'l', 'b', { y: 50, h: 190 }), a: tile(18, 100, 146, 80, 'token：\n取餐用的号码', 'l', W), b: tile(196, 100, 146, 80, 'token：\n第 12、30 页', 'b', W) } },
  ],
  after: 2, at: { q08: 1 },
};

export const n08 = {
  cover: [2, '6 30 348 236'],
  frames: [
    { say: '查写下来的，[ok:是不是客户真正要的]。', en: 'the system the customer [ok:really wants]', draw: { p: tile(20, 96, 130, 104, '写下来的\n\n“要有大屏幕”', 'a', W), q: label(180, 154, '= ？', 'l', BIG), u: disc(270, 110, 36, 'Siti', ''), t: tile(204, 160, 140, 50, '“我要的是快一点”', 'ok', W) } },
    { say: '早发现，改[ok:一句话]就好。', en: 'early: change **one sentence**', draw: { a: tile(14, 100, 130, 80, '还在写需求', 'ok', BIG), g: arrow(150, 140, 190, 140, 'ok'), b: tile(198, 100, 148, 80, '划掉一句，\n重写一句', 'ok', W) } },
    { say: '[bad:交付以后]才发现，可能贵 [bad:100 倍]。', en: 'after delivery: [bad:up to 100 times] the cost', draw: { t0: text(10, 82, '改代码的错', 'ok', BIG), a: tile(100, 64, 8, 28, '', 'ok'), t1: text(114, 82, '1', 'ok', BIG), t2: text(10, 152, '改需求的错', 'bad', BIG), b: tile(100, 134, 246, 28, '最多 100', 'bad', W), t3: label(180, 214, '需求、设计、代码、测试，全要重来', 'bad', BIG) } },
    { say: '这时查的是[l:需求]，还没有软件可以测。', en: 'validate the [l:requirements], not the code', draw: vote([['看需求对不对', true], ['跑程序，找代码的错', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { 'q10.0': 0, 'q10.1': 2 },
};

export const n11 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '需求[a:还在写]，就[a:定期]审查。', en: '[a:regular reviews] while it is being written', draw: { l: arrow(14, 150, 346, 150, 'dim'), ...each('k', seq(4), i => tile(14 + i * 84, 86, 72, 46, `写第 ${i + 1} 段`, '', { ...W, wait: i * 200 })), ...each('r', seq(4), i => disc(76 + i * 84, 184, 18, '查', 'a', { wait: 100 + i * 200 })), t: label(180, 238, '不是全部写完才查一次', 'a', BIG) } },
    { say: '[ok:两边]的人都来。', en: 'both [ok:client and contractor staff]', draw: { t: tile(120, 110, 120, 70, '需求文档', 'l', BIG), ...each('u', seq(4), i => disc([50, 50, 310, 310][i], [90, 200, 90, 200][i], 32, ['Siti', '厨师', 'Raj', 'Wei'][i], i < 2 ? 'a' : 'b')), t1: label(50, 258, '客户', 'a', BIG), t2: label(310, 258, '承包商', 'b', BIG) } },
    { say: '可以[a:正式]，也可以[b:不正式]。', en: '[a:formal] or [b:informal]', draw: { ...pair('正式', '不正式', 'a', 'b', { y: 50, h: 190 }), a: tile(24, 100, 134, 90, '文档写好了，\n开会一条条过', 'a', W), b: tile(202, 100, 134, 90, '吃饭时聊：\n“第三条是说……？”', 'b', W) } },
    { say: '沟通好，问题[ok:早早解决]。', en: 'resolve problems at an [ok:early stage]', draw: vote([['定期、两边都来', true], ['交付以后审一次', false], ['只有开发者参加', false]]) },
  ],
  after: 1, at: { 'q14.0': 1, 'q14.1': 0 },
};

export const n13 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '一，装好以后，[a:外面的环境]一直在变。', en: 'the [a:environment] always changes', draw: { s: tile(120, 116, 120, 64, '点餐系统', '', BIG), ...each('k', seq(4), i => tile([8, 238, 8, 238][i], [40, 40, 210, 210][i], 114, 48, ['新硬件\nhardware', '新法规\nlegislation', '要接新系统\ninterface', '新的重点\npriorities'][i], 'a', { ...W, wait: i * 200 })), ...each('g', seq(4), i => arrow([122, 238, 122, 238][i], [90, 90, 208, 208][i], [140, 220, 140, 220][i], [113, 113, 183, 183][i], 'a')) } },
    { say: '二，[b:付钱的]和[ok:用的]，[bad:很少]是同一批人。', en: 'payers and users: [bad:rarely] the same people', draw: { a: disc(80, 110, 44, '校长', 'b'), at: label(80, 180, '“便宜就好”', 'b', BIG), b: disc(280, 110, 44, 'Aina', 'ok'), bt: label(280, 180, '“要好用”', 'ok', BIG), x: label(180, 116, '≠', 'bad', BIG), t: label(180, 236, '交付后，常常要再加功能', '', BIG) } },
    { say: '三，用户[l:太多样]，要的都不一样。', en: 'a [l:diverse user community]', draw: { ...each('u', seq(5), i => disc(44 + i * 68, 100, 28, ['学生', '老师', '厨师', '访客', '工友'][i], 'l')), ...each('t', seq(5), i => tile(12 + i * 68, 150, 64, 60, ['要快', '要安静', '要准', '要现金', '要早开'][i], '', { ...W, wait: i * 150 })), t9: label(180, 248, '最后只能各让一步', 'l', BIG) } },
    { say: '所以最后的需求，是[l:妥协]。', en: 'the final requirements are a [l:compromise]', draw: { ...item(0, '环境会变', 'environment changes', 'a', { y: 70 }), ...item(1, '付钱的不是用的人', 'payers ≠ users', 'b', { y: 146 }), ...item(2, '用户太多样', 'diverse user community', 'l', { y: 222 }) } },
  ],
  after: 3, at: { 'q17.0': 1, 'q17.1': 2 },
};

const EV = ['Initial\nunderstanding\nof problem', 'Initial\nrequirements', 'Changed\nunderstanding\nof problem', 'Changed\nrequirements'];
const ev = (n, on) => ({ ...each('k', seq(n), i => tile([20, 20, 216, 216][i], [40, 158, 40, 158][i], 124, i % 2 ? 50 : 70, EV[i], on.includes(i) ? ['a', 'b', 'a', 'b'][i] : '', W)), ...(n > 1 ? { g0: arrow(82, 112, 82, 155, 'dim') } : {}), ...(n > 2 ? { h0: line(146, 183, 190, 183, 'dim'), h1: line(190, 183, 190, 76, 'dim'), h2: arrow(190, 76, 213, 76, 'dim') } : {}), ...(n > 3 ? { g1: arrow(278, 112, 278, 155, 'dim') } : {}), t: arrow(20, 240, 344, 240, 'dim'), tt: label(324, 262, 'Time', 'dim') });
export const n14 = {
  cover: [2, '10 30 344 240'],
  frames: [
    { say: '先有[a:一开始的理解]，写出[b:最初的需求]。', en: '[a:initial understanding] → [b:initial requirements]', draw: ev(2, [0, 1]) },
    { say: '过了一阵子，[a:理解变了]。', en: '[a:changed understanding] of the problem', draw: ev(3, [2]) },
    { say: '理解变了，[b:需求]才跟着变。图齐了。', en: '→ [b:changed requirements]', draw: ev(4, [0, 1, 2, 3]) },
    { say: '例子：一开始以为是煮得慢。', en: 'an **example**', draw: { a: tile(14, 40, 158, 66, '以为：\n厨房煮得慢', 'a', W), g: arrow(93, 110, 93, 146, 'dim'), b: tile(14, 150, 158, 66, '需求：\n显示煮了多久', 'b', W), ga: arrow(176, 183, 190, 183, 'dim'), c: tile(194, 40, 152, 66, '其实：\n付款排队才慢', 'a', { ...W, wait: 300 }), gb: arrow(270, 110, 270, 146, 'dim'), d: tile(194, 150, 152, 66, '需求：\n先在手机付', 'b', { ...W, wait: 600 }) } },
  ],
  after: 2, at: { q18: 1 },
};

export const n15 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '开发时、用起来以后，都会[a:冒出新需求]。', en: '[a:new requirements emerge]', draw: { l: arrow(14, 200, 346, 200, 'dim'), ...each('t', seq(3), i => label(70 + i * 110, 226, ['写需求', '开发', '用起来'][i], '', BIG)), ...each('k', seq(5), i => disc([50, 90, 170, 250, 300][i], [140, 110, 130, 100, 150][i], 18, '新', i < 2 ? '' : 'a', { wait: i * 200 })) } },
    { say: '每条都[l:跟踪]，有关系的[l:连起来]。', en: '[l:keep track], [l:link] dependent requirements', draw: { ...each('k', seq(5), i => tile([14, 134, 254, 74, 194][i], [70, 70, 70, 170, 170][i], 92, 50, ['点餐', '付款', '退款', '菜单', '报表'][i], i === 1 ? 'bad' : i === 2 || i === 4 ? 'l' : '', BIG)), g: line(106, 95, 134, 95, 'dim'), ga: line(226, 95, 254, 95, 'l'), gb: line(190, 120, 230, 170, 'l'), gc: line(80, 120, 110, 170, 'dim'), t: label(180, 254, '动了付款，就去看退款和报表', 'l', BIG) } },
    { say: '提改动，走[ok:正式的过程]。', en: 'a [ok:formal process] for change proposals', draw: { u: disc(54, 148, 36, 'Siti', ''), g: arrow(94, 148, 118, 148, 'ok'), a: tile(122, 112, 104, 72, '改动提案\nchange\nproposal', 'ok', W), ga: arrow(230, 148, 250, 148, 'ok'), b: tile(254, 112, 98, 72, '大家评估\n再决定', 'ok', W), x: tile(100, 218, 160, 44, '走廊上说一声就改 ✕', 'bad', W) } },
    { say: '管理管的是[l:变动]，不是第一次问需求。', en: '[l:management] = changing requirements', draw: cue([['find out', '获取', 'elicitation', 'a'], ['changing', '管理', 'management', 'l']], { w: 100 }) },
  ],
  after: 1, at: { 'q19.0': 3, 'q19.1': 1 },
};
