// 第 4 章 ②：需求获取、访谈、人种志、场景、怎么写需求
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, item, vote } from './parts.js';
const DASH = { cls: 'word dash' };
const list = (rows, h = 42, top = 28, gap = 50) => each('k', seq(rows.length), i => tile(30, top + i * gap, 300, h, rows[i][0], rows[i][1], { ...W, wait: i * 150 }));

// ---- 需求获取 ----
export const n01 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '技术人员和客户[a:一起]，把需求[a:弄清楚]。', en: 'work with customers to [a:find out]', draw: { a: disc(70, 130, 44, 'Raj', 'a'), b: disc(290, 130, 44, 'Siti', ''), g: arrow(120, 118, 240, 118, 'a'), ga: arrow(240, 146, 120, 146, 'dim'), t: label(180, 100, '问', 'a', BIG), t2: label(180, 172, '答', '', BIG), t3: label(180, 226, 'elicitation = 问出来', 'a', BIG) } },
    { say: '弄清楚第 1 样：[a:应用领域]，这一行怎么运作。', en: '[a:application domain]', draw: { p: box(14, 40, 332, 212, '食堂这一行', 'a'), ...each('k', seq(3), i => tile(30, 74 + i * 56, 300, 46, ['中午一个半小时，要出 400 份', '菜单每个星期换', '生的和熟的要分开放'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '第 2 样：要什么[b:服务]。第 3 样：受什么[ok:限制]。', en: '[b:services] and [ok:operational constraints]', draw: { ...pair('服务', '限制', 'b', 'ok', { y: 40, h: 212 }), ...each('a', seq(2), i => tile(24, 80 + i * 78, 134, 62, ['手机点餐', '看今天的菜'][i], 'b', BIG)), ...each('b', seq(2), i => tile(202, 80 + i * 78, 134, 62, ['厨房只有\n旧电脑', '要接学校的\n付款系统'][i], 'ok', W)) } },
    { say: '3 样放一起。', en: 'domain, services, constraints', draw: { ...item(0, '应用领域：这一行怎么运作', 'application domain', 'a', { y: 70 }), ...item(1, '服务：系统提供什么', 'services', 'b', { y: 146 }), ...item(2, '运行上的限制：性能、硬件', 'operational constraints', 'ok', { y: 222 }) } },
    { say: '要问[l:很多种]人，不只是老板。', en: 'many kinds of [l:stakeholders]', draw: { m: disc(180, 148, 36, 'Raj', 'a'), ...each('u', seq(5), i => tile([8, 246, 8, 246, 128][i], [40, 40, 212, 212, 236][i], 106, 44, ['用户\nend-users', '经理\nmanagers', '维护工程师\nengineers', '懂这行的人\ndomain experts', '工会\ntrade unions'][i], 'l', { ...W, wait: i * 150 })), ...each('g', seq(5), i => line([114, 246, 114, 246, 180][i], [84, 84, 212, 212, 236][i], [152, 208, 152, 208, 180][i], [126, 126, 172, 172, 186][i], 'dim')) } },
    { say: '看到 [a:find out]，就是获取。', en: 'match the **words**', draw: cue([['find out', '获取：问出来', 'elicitation', 'a'], ['write down', '规格：写下来', 'specification', 'b'], ['check', '确认：查对不对', 'validation', 'ok']], { w: 110 }) },
  ],
  after: 3, at: { 'q01.0': 5, 'q01.1': 3, 'q01.2': 0 },
};

// ---- 获取和分析的循环图 ----
const RB = [['1. Requirements\ndiscovery', 112, 26, 136], ['2. Requirements\nclassification and\norganization', 222, 114, 132], ['3. Requirements\nprioritization and\nnegotiation', 112, 210, 136], ['4. Requirements\nspecification', 6, 114, 132]];
const ring = (n, on, back) => ({ ...each('k', seq(n), i => tile(RB[i][1], RB[i][2], RB[i][3], 62, RB[i][0], on.includes(i) ? ['a', 'b', 'l', 'ok'][i] : '', W)), ...(n > 1 ? { g0: arrow(252, 62, 284, 110, 'dim') } : {}), ...(n > 2 ? { g1: arrow(284, 180, 252, 236, 'dim') } : {}), ...(n > 3 ? { g2: arrow(108, 236, 74, 180, 'dim') } : {}), ...(back ? { g3: arrow(74, 110, 108, 62, 'ok') } : {}) });
export const n02 = {
  cover: [4, '2 18 356 262'],
  frames: [
    { say: '第 1 步，[a:发现]：和大家谈，把需求找出来。', en: '[a:Requirements discovery]: **interact** with stakeholders', draw: { ...ring(1, [0]), q: tile(20, 130, 150, 44, '“要能请假不吃”', '', W), q1: tile(190, 130, 150, 44, '“要看得到热量”', '', { ...W, wait: 200 }), q2: tile(20, 190, 150, 44, '“页面要开得快”', '', { ...W, wait: 400 }), q3: tile(190, 190, 150, 44, '“要能提早取餐”', '', { ...W, wait: 600 }) } },
    { say: '第 2 步，[b:分类、整理]：有关的放一组。', en: '[b:classification and organization]: **coherent clusters**', draw: { ...ring(2, [1]), p: box(10, 104, 196, 86, '取餐', 'b'), a: tile(22, 128, 84, 48, '请假不吃', 'b', W), b: tile(112, 128, 84, 48, '提早取餐', 'b', W), p2: box(10, 200, 196, 74, '画面', 'b'), c: tile(22, 224, 84, 40, '看热量', 'b', W), d: tile(112, 224, 84, 40, '开得快', 'b', W) } },
    { say: '第 3 步，[l:排先后、谈妥]：解决冲突。', en: '[l:prioritization and negotiation]: **resolve conflicts**', draw: { ...ring(3, [2]), a: tile(6, 96, 160, 40, '先做：提早取餐', 'l', W), b: tile(6, 144, 160, 40, '后做：看热量', '', { ...W, wait: 300 }) } },
    { say: '第 4 步，[ok:写下来]：成为文档。', en: '[ok:specification]: requirements are **documented**', draw: ring(4, [3]) },
    { say: '再[ok:回到第 1 步]，又转一圈。图齐了。', en: 'input into the **next round**', draw: { ...ring(4, [0, 1, 2, 3], true), c: label(180, 150, '一圈一圈转', 'ok', BIG) } },
    { say: '合上想：每一步的关键词。', en: 'discover → group → resolve → document', draw: cue([['discover,\ninteract', '1 发现', 'discovery', 'a'], ['group, clusters', '2 分类、整理', 'classification, organization', 'b'], ['resolve\nconflicts', '3 排先后、谈妥', 'prioritization, negotiation', 'l'], ['documented', '4 写下来', 'specification', 'ok']], { w: 116 }) },
  ],
  after: 4, at: { 'q02.0': 4, 'q02.1': 2, 'q02.2': 4, q03: 1, q04: 1 },
};

// ---- 5 个难处 ----
export const n03 = {
  cover: [5, '6 18 348 262'],
  frames: [
    { say: '一，[a:不知道自己要什么]。', en: "[a:don't know] what they really want", draw: { u: disc(70, 148, 42, 'Siti', ''), q: tile(130, 108, 214, 80, '“嗯……弄得方便一点？”', 'a', W) } },
    { say: '二，用[b:自己那一行的话]说。', en: '[b:in their own terms]', draw: { u: disc(60, 100, 36, '厨师', ''), q: tile(106, 74, 180, 52, '“汤底要先吊两小时”', 'b', W), v: disc(300, 206, 36, 'Raj', ''), w: tile(110, 180, 144, 52, '“吊？挂起来吗？”', 'bad', W) } },
    { say: '三，不同的人，要求[bad:打架]。', en: '[bad:conflicting requirements]', draw: { a: disc(56, 110, 36, 'Aina', ''), at: tile(8, 166, 150, 50, '“取餐口多开几个”', '', W), b: disc(304, 110, 36, 'Siti', ''), bt: tile(202, 166, 150, 50, '“取餐口只留一个”', '', W), g: arrow(98, 110, 160, 110, 'bad'), ga: arrow(262, 110, 200, 110, 'bad'), x: label(180, 116, '✕', 'bad', BIG) } },
    { say: '四，[l:组织和政治]：谁说了算。', en: '[l:organizational and political factors]', draw: { u: disc(180, 70, 38, '校长', 'l'), ...each('g', seq(2), i => arrow([152, 208][i], 98, [94, 266][i], 146, 'l')), a: tile(20, 152, 148, 60, '食堂要用新系统', '', W), b: tile(192, 152, 148, 60, '“用我表弟公司的”', 'l', { ...W, wait: 300 }) } },
    { say: '五，分析到一半，需求[ok:又变了]。', en: 'requirements [ok:change] during the analysis', draw: { l: arrow(16, 190, 346, 190, 'dim'), ...each('k', seq(3), i => tile(14 + i * 116, 90, 104, 70, ['3 月\n只做点餐', '4 月\n来了新经理', '5 月\n学费系统也要接'][i], i ? 'ok' : '', { ...W, wait: i * 300 })) } },
    { say: '5 个放一起。', en: 'five **problems of elicitation**', draw: list([["不知道要什么  don't know what they want", 'a'], ['说行话  in their own terms', 'b'], ['打架  conflicting requirements', 'bad'], ['组织和政治  political factors', 'l'], ['中途又变  requirements change', 'ok']]) },
  ],
  after: 5, at: { 'q05.0': 2, 'q05.1': 3, 'q05.2': 1, q06: 2 },
};

// ---- 两种访谈 ----
export const n05 = {
  cover: [2, '6 28 348 238'],
  frames: [
    { say: '[a:封闭式]：照[a:定好的问题]，一题一题问。', en: '[a:closed]: a **pre-determined list** of questions', draw: { u: disc(54, 148, 36, 'Raj', ''), p: box(104, 44, 242, 208, '问题单（昨天写好的）', 'a'), ...each('k', seq(4), i => tile(118, 72 + i * 43, 214, 36, ['1  一天卖几份？', '2  几个人收钱？', '3  几点最忙？', '4  收不收现金？'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '[b:开放式]：没有固定的问题，聊到哪，[b:探讨]到哪。', en: '[b:open]: various issues are **explored**', draw: { ...each('k', seq(4), i => tile([14, 120, 40, 196][i], [40, 98, 156, 214][i], [150, 160, 170, 150][i], 42, ['“最近忙吗？”', '“收钱的人走了……”', '“那谁来收？”', '“常常排到门口”'][i], i % 2 ? '' : 'b', { ...W, wait: i * 300 })), ...each('g', seq(3), i => arrow([110, 170, 170][i], [84, 142, 200][i], [150, 140, 220][i], [96, 154, 212][i], 'dim')) } },
    { say: '放一起看。', en: '[a:closed] vs [b:open]', draw: { ...pair('封闭式 closed', '开放式 open', 'a', 'b', { y: 34, h: 226 }), ...each('a', seq(3), i => tile(20, 68 + i * 62, 142, 50, ['问题先写好', '照顺序问', '好比较答案'][i], 'a', W)), ...each('b', seq(3), i => tile(198, 68 + i * 62, 142, 50, ['话题不固定', '随着对方走', '会听到没想到的'][i], 'b', W)) } },
    { say: '实际上，多半[l:混着用]。', en: 'normally [l:a mix]', draw: { ...each('k', seq(5), i => tile(14 + i * 67, 110, 62, 70, ['定好的\n问题', '定好的\n问题', '随便聊', '定好的\n问题', '随便聊'][i], ['a', 'a', 'b', 'a', 'b'][i], { ...W, wait: i * 150 })), t: label(180, 222, '一次访谈里，两种都有', 'l', BIG) } },
    { say: 'closed 说的是[a:问题]，不是门。', en: 'closed **questions**, not a closed door', draw: vote([['closed：问题先定好', true], ['closed：关起门来谈', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { 'q08.0': 0, 'q08.1': 1, 'q08.2': 3, q09: 0 },
};

// ---- 人种志 ----
export const n08 = {
  cover: [0, '6 34 348 228'],
  frames: [
    { say: '人在旁边[a:看]，看很久，[a:不打断]。', en: '[a:observing and analysing]', draw: { p: box(120, 40, 226, 212, '厨房', ''), ...each('u', seq(3), i => disc(170 + i * 64, 100 + (i % 2) * 70, 26, ['甲', '乙', '丙'][i], '')), o: disc(54, 148, 36, 'Wei', 'a'), g: arrow(94, 148, 138, 148, 'a'), t: label(54, 212, '看，记下来', 'a', BIG), t2: label(233, 234, '照常工作', '', BIG) } },
    { say: '看的是[a:实际上]怎么做，不是规定怎么写。', en: 'how people [a:actually work]', draw: { ...pair('规定写的', '实际看到的', 'b', 'a', { y: 40, h: 212 }), ...each('a', seq(3), i => tile(24, 74 + i * 56, 134, 44, ['先收单', '再煮', '再叫号'][i], 'b', BIG)), ...each('v', seq(3), i => tile(202, 74 + i * 56, 134, 44, ['先煮好三十份', '边收单边给', '忙的时候不叫号'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '大家[ok:不用解释]：说不出来的事，也看得到。', en: 'people do [ok:not have to explain]', draw: { u: disc(60, 110, 38, '厨师', ''), q: tile(110, 84, 90, 52, '“……”', 'dim', BIG), v: disc(300, 110, 38, 'Wei', 'a'), w: tile(100, 180, 250, 56, '看到了：两个人用手势传话', 'ok', W) } },
    { say: '还看得到[l:人和组织]的因素。', en: '[l:social and organizational factors]', draw: { ...each('u', seq(3), i => disc(66 + i * 114, 110, 36, ['老厨师', '新来的', '收钱的'][i], i ? '' : 'l')), ...each('g', seq(2), i => arrow(255 - i * 114, 110, 221 - i * 114, 110, 'l')), t: label(180, 196, '有事都先问老厨师，不问经理', 'l', BIG) } },
    { say: '真实的工作，比画出来的[b:复杂得多]。', en: '[b:richer and more complex] than simple models', draw: { t0: label(78, 44, '画出来的', '', BIG), t1: label(262, 44, '真的', 'b', BIG), ...each('k', seq(3), i => tile(38, 66 + i * 66, 80, 46, ['收单', '煮', '给'][i], '', BIG)), ...each('g', seq(2), i => arrow(78, 114 + i * 66, 78, 130 + i * 66, 'dim')), ...each('v', seq(6), i => tile([180, 280][i % 2], 66 + Math.floor(i / 2) * 66, 70, 46, ['收单', '先煮', '补货', '插队', '换菜', '给'][i], 'b', { ...W, wait: i * 100 })), ...each('h', seq(7), i => i < 3 ? arrow(i % 2 ? 278 : 252, 89 + i * 66, i % 2 ? 252 : 278, 89 + i * 66, 'b') : arrow(i % 2 ? 215 : 315, 114 + (i > 4 ? 66 : 0), i % 2 ? 215 : 315, 130 + (i > 4 ? 66 : 0), 'b')) } },
    { say: '访谈是[b:问]，人种志是[a:看]。', en: '[b:ask] vs [a:watch]', draw: cue([['actually work,\nobserving', '人种志：看', 'ethnography', 'a'], ['list of questions', '封闭式访谈：问', 'closed interview', 'b'], ['explore issues', '开放式访谈：聊', 'open interview', 'b']], { w: 126 }) },
  ],
  after: 5, at: { 'q12.0': 5, 'q12.1': 2, 'q12.2': 4, q13: 0 },
};

// ---- 自然语言的 3 个毛病 ----
export const n20 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '一，[a:不清楚]：想写准，就变得难读。', en: '[a:lack of clarity]: precise, but **difficult to read**', draw: { a: tile(14, 54, 332, 44, '“要快一点出餐。”  好读，可是不准', '', W), g: arrow(180, 102, 180, 126, 'dim'), b: tile(14, 132, 332, 96, '“在付款成功并且厨房未满载的情况下，\n除周五外，系统须于收到订单后\n十二分钟之内……”', 'a', { ...W, wait: 300 }), t: label(180, 256, '准了，可是谁看得下去？', 'a', BIG) } },
    { say: '二，[b:混在一起]：[b:功能]和[b:非功能]写成一团。', en: '[b:requirements confusion]', draw: { q: tile(14, 50, 332, 50, '“系统要很稳、好看，能退单”', '', W), g: arrow(110, 104, 90, 138, 'b'), ga: arrow(250, 104, 270, 138, 'b'), a: tile(14, 144, 158, 70, '功能\n能退单', 'b', W), b: tile(188, 144, 158, 70, '非功能\n很稳、好看', 'b', W), t: label(180, 246, '种类混了', 'b', BIG) } },
    { say: '三，[l:挤成一条]：[l:好几条]写进同一句。', en: '[l:requirements amalgamation]', draw: { q: tile(14, 44, 332, 50, '“能换座位、能留言、能投诉”', '', W), ...each('g', seq(3), i => arrow(100 + i * 80, 98, 66 + i * 114, 138, 'l')), ...each('k', seq(3), i => tile(14 + i * 114, 144, 104, 64, ['1  能换座位', '2  能留言', '3  能投诉'][i], 'l', { ...W, wait: i * 200 })), t: label(180, 244, '条数挤了，应该拆成 3 条', 'l', BIG) } },
    { say: '3 个放一起。', en: 'clarity, confusion, amalgamation', draw: { ...item(0, '不清楚：准了就难读', 'lack of clarity', 'a', { y: 70 }), ...item(1, '混在一起：两种需求', 'requirements confusion', 'b', { y: 146 }), ...item(2, '挤成一条：好几条', 'requirements amalgamation', 'l', { y: 222 }) } },
    { say: '分不清的两个：看[b:种类]，还是看[l:条数]。', en: '[b:confusion] vs [l:amalgamation]', draw: cue([['functional +\nnon-functional', '种类混了', 'confusion', 'b'], ['several in\none sentence', '条数挤了', 'amalgamation', 'l']], { w: 130 }) },
  ],
  after: 3, at: { 'q24.0': 2, 'q24.1': 1, 'q24.2': 0, q25: 2 },
};

// ===== 下面是应会的图 =====

export const n04 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '先[a:收集]：现在用的，和想要的，都看。', en: '[a:gather information]: **required and existing**', draw: { ...pair('现在用的', '想要的', '', 'a', { y: 40, h: 212 }), ...each('a', seq(3), i => tile(24, 74 + i * 56, 134, 44, ['手写的订单', '贴在墙上的菜单', '每月的账本'][i], '', W)), ...each('b', seq(3), i => tile(202, 74 + i * 56, 134, 44, ['手机上点', '不用排队', '自动算账'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '再[b:提炼]：从一堆资料里，挑出需求。', en: '[b:distil] the requirements', draw: { ...each('k', seq(6), i => tile(10 + (i % 2) * 74, 62 + Math.floor(i / 2) * 60, 68, 50, ['账本', '闲聊', '菜单', '抱怨', '照片', '笔记'][i], 'dim', BIG)), g: arrow(166, 148, 204, 148, 'b'), t: label(185, 128, '提炼', 'b'), a: tile(212, 78, 134, 60, '用户需求', 'b', BIG), b: tile(212, 158, 134, 60, '系统需求', 'b', { ...BIG, wait: 300 }) } },
    { say: '要找的人，从[l:经理]一直到[l:外面的监管机关]。', en: 'from [l:managers] to [l:external regulators]', draw: { p: box(8, 60, 230, 170, '食堂里面', ''), ...each('u', seq(3), i => disc(56 + i * 68, 148, 28, ['经理', '厨师', 'Aina'][i], i ? '' : 'l')), v: disc(304, 148, 38, '卫生局', 'l'), g: line(242, 148, 262, 148, 'dim'), t: label(304, 214, '外面', 'l', BIG) } },
    { say: '两步：收集，提炼。', en: 'gather → distil', draw: { a: tile(14, 100, 146, 96, '收集资料\n\ngather\ninformation', 'a', W), g: arrow(164, 148, 192, 148, 'dim'), b: tile(200, 100, 146, 96, '提炼需求\n\ndistil the\nrequirements', 'b', W) } },
  ],
  after: 3, at: { q07: 0 },
};

export const n06 = {
  cover: [1, '6 34 348 228'],
  frames: [
    { say: '第 1，[a:心要开放]：不先下结论，愿意听。', en: '[a:open-minded], **willing to listen**', draw: vote([['“你平常怎么收单？”', true], ['“你一定想要扫码，对吧？”', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '第 2，[b:抛个话头]，对方才说得出来。', en: '[b:prompt] the interviewee', draw: { ...each('k', seq(3), i => tile(14, 44 + i * 72, 332, 56, ['问一个开场的问题\nspringboard question', '提一条需求，问好不好\nrequirements proposal', '一起玩原型\nprototype'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '光问[bad:“你要什么”]，常常问不出来。', en: 'not **simply asking** what they want', draw: { a: tile(14, 50, 170, 50, '“你要什么？”', 'bad', BIG), a2: tile(224, 50, 122, 50, '“不知道……”', '', W), g: arrow(188, 75, 218, 75, 'dim'), b: tile(14, 150, 170, 64, '“收单时顺便\n写座位号，好吗？”', 'ok', W), b2: tile(224, 150, 122, 64, '“好啊！还有\n要不要辣”', '', { ...W, wait: 300 }), ga: arrow(188, 182, 218, 182, 'dim') } },
    { say: '访谈擅长：[ok:大概的了解]。', en: 'good for an [ok:overall understanding]', draw: { ...each('k', seq(3), i => tile(30, 54 + i * 62, 230, 48, ['大家大概在做什么', '会怎么用系统', '这一行很细的知识'][i], i < 2 ? 'ok' : 'dim', W)), ...each('m', seq(3), i => label(300, 84 + i * 62, i < 2 ? '✓' : '✕', i < 2 ? 'ok' : 'bad', BIG)) } },
  ],
  after: 1, at: { 'q10.0': 1, 'q10.1': 0 },
};

export const n07 = {
  cover: [1, '6 32 348 236'],
  frames: [
    { say: '难处一：对方讲[a:行话]，工程师[a:听不懂]。', en: '[a:specific domain terminology]', draw: { u: disc(56, 110, 36, '厨师', ''), q: tile(100, 84, 160, 52, '“先焯水，再过油”', 'a', W), v: disc(304, 200, 36, 'Raj', ''), w: tile(130, 176, 128, 48, '“？？？”', 'bad', BIG) } },
    { say: '难处二：太[b:熟]了，[b:说不出来]，或者觉得不用说。', en: 'so [b:familiar] that it is **hard to articulate**', draw: { p: box(14, 40, 332, 104, '厨师说出来的', ''), a: tile(30, 72, 300, 56, '“煮好就给学生”', '', W), p2: box(14, 156, 332, 104, '没有说的', 'b'), b: tile(30, 188, 300, 56, '过敏的学生，要另外用干净的锅', 'b', { ...W, wait: 400 }) } },
    { say: '所以访谈[bad:不擅长]弄懂[bad:领域需求]。', en: 'not good for [bad:domain requirements]', draw: vote([['大概知道大家在做什么\noverall understanding', true], ['弄懂这一行的规矩\ndomain requirements', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '那怎么办？去现场[ok:看]。', en: 'watch instead: [ok:ethnography]', draw: { a: tile(14, 104, 140, 88, '问不到的事', 'bad', BIG), g: arrow(160, 148, 196, 148, 'ok'), b: tile(204, 104, 142, 88, '人种志\nethnography', 'ok', W) } },
  ],
  after: 1, at: { 'q11.0': 1, 'q11.1': 2 },
};

export const n09 = {
  cover: [3, '6 40 348 214'],
  frames: [
    { say: '找得到：大家[ok:实际]的做法。', en: 'the way people [ok:actually work]', draw: { ...pair('规定', '实际', '', 'ok', { y: 50, h: 190 }), a: tile(24, 100, 134, 80, '收了钱才煮', '', BIG), b: tile(202, 100, 134, 80, '熟客先煮，\n吃完才收钱', 'ok', W) } },
    { say: '找得到：看见别人在忙什么，就[ok:跟着配合]。', en: '[ok:cooperation and awareness]', draw: { a: disc(66, 120, 40, '甲', ''), at: label(66, 184, '盘子快没了', '', BIG), g: arrow(112, 120, 238, 120, 'ok'), t: label(176, 104, '看到了', 'ok', BIG), b: disc(286, 120, 40, '乙', 'ok'), bt: label(286, 184, '马上去洗盘子', 'ok', BIG), t2: label(180, 228, '没有人开口说', 'dim', BIG) } },
    { say: '找[bad:不]到：该加什么[bad:新功能]。', en: 'cannot identify [bad:new features]', draw: { a: tile(14, 90, 130, 110, '看了一个月\n\n看到的都是\n现在的做法', '', W), g: arrow(150, 146, 194, 146, 'bad'), x: label(172, 132, '✕', 'bad', BIG), b: tile(202, 90, 144, 110, '手机上看\n取餐倒数', 'bad', DASH) } },
    { say: '[ok:现在的]看得到，[bad:新的]看不到。', en: '[ok:existing processes] ✓, [bad:new features] ✕', draw: vote([['现在怎么做\nexisting processes', true], ['大家怎么配合\ncooperation', true], ['该加什么新功能\nnew features', false]]) },
  ],
  after: 3, at: { q14: 2 },
};

export const n10 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '[a:人种志]，加上[b:做原型]。', en: '[a:ethnography] + [b:prototyping]', draw: { a: tile(14, 100, 140, 96, '去看\nethnography', 'a', W), p: label(180, 154, '+', '', BIG), b: tile(206, 100, 140, 96, '做原型\nprototyping', 'b', W) } },
    { say: '做原型时[b:答不出]的，就是回去要[a:看]的。', en: '[b:unanswered questions] **focus** the analysis', draw: { b: tile(14, 60, 120, 60, '做原型', 'b', BIG), g: arrow(138, 90, 172, 90, 'b'), q: tile(180, 54, 166, 72, '“忙的时候，\n谁来按完成？”', 'b', W), ga: arrow(262, 130, 262, 168, 'a'), a: tile(180, 174, 166, 64, '回厨房，\n只看这件事', 'a', { ...W, wait: 300 }), gb: arrow(176, 206, 74, 206, 'dim'), gc: arrow(74, 206, 74, 124, 'dim'), t: label(112, 226, '改原型', 'dim') } },
    { say: '毛病：看到的做法，可能[bad:早就没必要了]。', en: '[bad:historical basis … no longer relevant]', draw: { a: tile(14, 60, 332, 56, '现在：每张单都盖两次章', '', W), g: arrow(180, 120, 180, 150, 'bad'), b: tile(14, 156, 332, 56, '原因：八年前有两个老板', 'bad', { ...W, wait: 300 }), t: label(180, 244, '照着做进系统，就错了', 'bad', BIG) } },
    { say: '是从研究[l:空中交通管制]来的。', en: '[l:air traffic control]', draw: { ...each('p', seq(3), i => tile(30 + i * 110, 50 + (i % 2) * 24, 80, 34, `飞机 ${i + 1}`, '', W)), ...each('g', seq(3), i => line(70 + i * 110, 84 + (i % 2) * 24, 180, 168, 'dim')), u: disc(180, 200, 34, '管制员', 'l'), o: disc(300, 200, 30, '观察', 'a'), h: arrow(266, 200, 220, 200, 'a') } },
  ],
  after: 1, at: { 'q15.0': 0, 'q15.1': 2 },
};

const EF = { e: ['Ethnographic\nanalysis', 2, 60, 92], d: ['Debriefing\nmeetings', 112, 60, 80], f: ['Focused\nethnography', 210, 60, 88], g: ['Generic system\ndevelopment', 40, 196, 104], s: ['System\nprototyping', 210, 196, 88], v: ['Prototype\nevaluation', 270, 128, 86] };
const ef = on => ({ ...Object.fromEntries(Object.entries(EF).map(([k, [t, x, y, w]]) => [k, tile(x, y, w, 46, t, on.includes(k) ? (k === 'g' || k === 's' ? 'b' : k === 'v' ? 'ok' : 'a') : 'dim', W)])), a0: arrow(95, 83, 110, 83, 'dim'), a1: arrow(193, 83, 208, 83, 'dim'), a2: arrow(240, 107, 240, 194, 'dim'), a3: arrow(284, 107, 306, 126, 'dim'), a4: arrow(145, 219, 208, 219, 'dim'), a5: arrow(218, 194, 160, 108, 'dim'), a6: arrow(284, 194, 306, 176, 'dim') });
export const n11 = {
  cover: [2, '0 50 360 200'],
  frames: [
    { say: '上面一条线：[a:看] → [a:开会讲] → [a:聚焦地看]。', en: '[a:analysis → debriefing → focused ethnography]', draw: ef(['e', 'd', 'f']) },
    { say: '下面一条线：[b:做一般的系统] → [b:做原型]。', en: '[b:generic system development → system prototyping]', draw: ef(['g', 's']) },
    { say: '两条线，都走到[ok:评估原型]。', en: 'both → [ok:prototype evaluation]', draw: ef(['e', 'd', 'f', 'g', 's', 'v']) },
    { say: '原型还会[b:回到会议]：一起谈看到了什么。', en: 'prototyping → [a:debriefing meetings]', draw: ef(['s', 'd']) },
    { say: '[a:debriefing] = 看完回来[a:汇报]。', en: '[a:debriefing] meeting', draw: { a: tile(14, 104, 104, 88, 'Wei 看了\n一个星期', '', W), g: arrow(122, 148, 146, 148, 'a'), p: box(152, 60, 194, 176, '汇报会', 'a'), ...each('u', seq(3), i => disc(190 + i * 58, 118, 24, ['Wei', 'Raj', 'Siti'][i], i ? '' : 'a')), q: tile(166, 168, 166, 48, '“我看到三件怪事……”', 'a', W) } },
  ],
  after: 2, at: { q16: 0 },
};

export const n12 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '讲一个人，为了[a:一件事]，怎么用系统。', en: 'a system used for a [a:particular task]', draw: { u: disc(54, 148, 36, 'Aina', 'a'), ...each('k', seq(4), i => tile(104, 44 + i * 54, 242, 44, ['下节课在三楼，只有 10 分钟', '在课室里先点了面', '手机响：可以取了', '拿了就走，没有迟到'][i], 'a', { ...W, wait: i * 300 })) } },
    { say: '因为[ok:像真的]，大家一看就懂。', en: 'stakeholders can [ok:relate to] them', draw: { q: tile(90, 40, 180, 50, 'Aina 的故事', 'a', BIG), ...each('g', seq(3), i => arrow(66 + i * 114, 152, 130 + i * 50, 94, 'dim')), ...each('u', seq(3), i => disc(66 + i * 114, 186, 32, ['Siti', '厨师', '老师'][i], '')), t: label(180, 250, '“对，每天都这样！”', 'ok', BIG) } },
    { say: '所以能[b:提意见]。', en: 'and [b:comment] on them', draw: { u: disc(60, 110, 38, '厨师', ''), q: tile(110, 78, 236, 64, '“面放 10 分钟会糊，\n要改成到了才下锅”', 'b', W), g: arrow(228, 146, 228, 178, 'b'), n: tile(110, 184, 236, 50, '多了一条新的需求', 'ok', { ...BIG, wait: 300 }) } },
    { say: '故事讲[ok:怎么用]，不讲里面怎么做。', en: 'how it **may be used**', draw: vote([['学生按两下，就点好了', true], ['数据存进第三张表', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { q17: 1 },
};

const SC = [['开头  starting situation', 'a'], ['正常  normal flow of events', 'ok'], ['出错  what can go wrong', 'bad'], ['同时  concurrent activities', 'b'], ['结尾  state when it finishes', 'l']];
export const n13 = {
  cover: [4, '6 18 348 262'],
  frames: [
    { say: '[a:开头]：开始以前，情况是怎样。', en: 'the [a:starting situation]', draw: { t: label(180, 52, '场景：退掉一单', '', BIG), a: tile(40, 90, 280, 90, '一单已经付了钱，\n厨房还没开始煮', 'a', W) } },
    { say: '[ok:正常]：一步一步，顺利地走完。', en: 'the [ok:normal flow of events]', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 104, 98, 88, ['打开订单', '按“退单”', '钱退回卡里'][i], 'ok', { ...W, wait: i * 300 })), ...each('g', seq(2), i => arrow(114 + i * 118, 148, 130 + i * 118, 148, 'ok')) } },
    { say: '[bad:出错]：中间可能哪里不对，怎么办。', en: 'what [bad:can go wrong]', draw: { a: tile(14, 70, 160, 64, '厨房刚好开始煮了', 'bad', W), g: arrow(178, 102, 196, 102, 'dim'), b: tile(202, 70, 144, 64, '不能退，写明原因', '', W), c: tile(14, 160, 160, 64, '学生卡过期了', 'bad', { ...W, wait: 300 }), ga: arrow(178, 192, 196, 192, 'dim'), d: tile(202, 160, 144, 64, '改成退现金', '', { ...W, wait: 300 }) } },
    { say: '[b:同时]：别的什么也在进行。[l:结尾]：最后是什么样。', en: '[b:concurrent activities], final [l:state]', draw: { a: tile(14, 60, 332, 70, '同时：别的学生还在点餐', 'b', W), b: tile(14, 160, 332, 70, '结尾：这一单写着“已退”，钱回到卡里', 'l', { ...W, wait: 300 }) } },
    { say: '5 样，合起来就是一个场景。', en: 'a **structured** form of user story', draw: list(SC) },
  ],
  after: 4, at: { 'q18.0': 2, 'q18.1': 0, 'q18.2': 4 },
};

export const n15 = {
  cover: [1, '6 22 348 248'],
  frames: [
    { say: '先[a:问出来]，再[b:写下来]。这一步是写。', en: '[a:elicitation] → [b:specification]', draw: { a: tile(14, 104, 136, 88, '问出来\nelicitation', 'a', W), g: arrow(156, 148, 202, 148, 'b'), b: tile(210, 104, 136, 88, '写进文档\nspecification', 'b', W) } },
    { say: '两种都要写：[a:用户需求]，[b:系统需求]。', en: '[a:user] and [b:system] requirements', draw: { p: box(40, 30, 280, 232, '需求文档', ''), a: tile(58, 62, 244, 82, '用户需求\n不懂技术的人，也看得懂', 'a', W), b: tile(58, 160, 244, 82, '系统需求\n更细，可以写技术的内容', 'b', { ...W, wait: 300 }) } },
    { say: '可能放进[l:合同]，所以越[l:完整]越好。', en: 'part of a contract → [l:as complete as possible]', draw: { a: tile(14, 70, 150, 130, '合同里写了\n\n点餐 ✓\n付款 ✓', 'l', W), b: tile(196, 70, 150, 130, '合同里没写\n\n退款', 'bad', DASH), t: label(180, 238, '漏写的，对方可以不做', 'bad', BIG) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['find out', '问出来', 'elicitation', 'a'], ['write down', '写下来', 'specification', 'b'], ['what customers\nreally want?', '查对不对', 'validation', 'ok']], { w: 126 }) },
  ],
  after: 1, at: { 'q19.0': 0, 'q19.1': 1 },
};

export const n16 = {
  cover: [5, '6 18 348 262'],
  frames: [
    { say: '1 [a:自然语言]：编号的句子，一句一条。', en: '[a:natural language]: **numbered sentences**', draw: { ...each('k', seq(3), i => tile(14, 62 + i * 62, 332, 48, ['2.1  系统要显示今天的汤。', '2.2  系统要记住学生喜欢的口味。', '2.3  系统要在 3 点关门。'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '2 [b:结构化自然语言]：照固定的[b:表格]填。', en: '[b:structured]: a **standard form or template**', draw: { p: box(40, 34, 280, 226, '表格', 'b'), ...each('q', seq(4), i => tile(54, 64 + i * 47, 90, 38, ['功能', '输入', '动作', '输出'][i], 'b', BIG)), ...each('v', seq(4), i => tile(150, 64 + i * 47, 156, 38, ['显示今天的汤', '日期', '查汤的清单', '汤的名字'][i], '', { ...W, wait: i * 150 })) } },
    { say: '3 [l:设计描述语言]：像[l:写程序]。现在很少用。', en: '[l:design description language]: rarely used', draw: { p: tile(40, 70, 280, 130, 'IF day = Friday\nTHEN show FishSoup\nELSE show TodaySoup', 'l', W), t: label(180, 236, '写接口时，还有用', 'l', BIG) } },
    { say: '4 [ok:图形]：画图，再加几句文字。', en: '[ok:graphical]: UML use case, sequence diagrams', draw: { u: disc(60, 148, 32, 'Aina', ''), ...each('g', seq(2), i => line(94, 140 + i * 16, 158, 108 + i * 80, 'dim')), a: tile(162, 80, 170, 54, '看今天的汤', 'ok', BIG), b: tile(162, 162, 170, 54, '选口味', 'ok', { ...BIG, wait: 200 }) } },
    { say: '5 [bad:数学]：最没歧义，可是客户[bad:看不懂]。', en: '[bad:mathematical]: customers **don\'t understand**', draw: { a: tile(40, 60, 280, 60, '∀ s ∈ Soup : hot(s) ⇒ temp(s) > 70', 'bad', W), u: disc(80, 190, 38, 'Siti', ''), q: tile(134, 164, 200, 52, '“这个我不敢签”', 'bad', BIG) } },
    { say: '5 种，从像说话，到像数学。', en: 'five ways of **writing requirements**', draw: list([['自然语言  natural language', 'a'], ['结构化自然语言  structured', 'b'], ['设计描述语言  design description', 'l'], ['图形  graphical notations', 'ok'], ['数学  mathematical specifications', 'bad']]) },
  ],
  after: 5, at: { 'q20.0': 1, 'q20.1': 4, 'q20.2': 5 },
};

export const n17 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '原则上：需求说[a:做什么]，设计说[b:怎么做]。', en: 'requirements: [a:what]; design: [b:how]', draw: { ...pair('需求 what', '设计 how', 'a', 'b', { y: 50, h: 190 }), a: tile(24, 100, 134, 80, '取餐时\n要能认出是谁', 'a', W), b: tile(202, 100, 134, 80, '扫学生卡上的\n二维码', 'b', W) } },
    { say: '实际一：先画[b:架构]，才好[a:整理需求]。', en: 'an [b:architecture] to **structure** the requirements', draw: { ...each('b', seq(3), i => box(14 + i * 114, 50, 104, 190, ['手机', '厨房', '付款'][i], 'b')), ...each('k', seq(6), i => tile(22 + (i % 3) * 114, 90 + Math.floor(i / 3) * 70, 88, 50, ['看菜单', '看新单', '扣钱', '选口味', '按完成', '退钱'][i], 'a', { ...W, wait: 200 + i * 100 })) } },
    { say: '实际二：要接[l:别的系统]，就得照它的办法来。', en: 'must [l:inter-operate] with other systems', draw: { a: tile(14, 104, 120, 88, '点餐系统', '', BIG), g: arrow(140, 148, 206, 148, 'l'), t: label(173, 130, '只收 XML', 'l'), b: tile(212, 104, 134, 88, '学校的付款系统\n（早就有了）', 'l', W), t2: label(180, 232, '一个设计，变成了需求', 'l', BIG) } },
    { say: '实际三：[ok:法规]指定，[ok:一定要用]某种架构。', en: 'a [ok:regulatory requirement]', draw: { a: tile(90, 44, 180, 52, '法规：付款资料分开放', 'ok', W), g: arrow(180, 100, 180, 134, 'ok'), b: box(30, 140, 140, 96, '付款', 'ok'), c: box(190, 140, 140, 96, '其他', ''), b1: tile(46, 172, 108, 46, '付款资料', 'ok', W), c1: tile(206, 172, 108, 46, '菜单、订单', '', W) } },
    { say: '所以实际上，[bad:分不开]。', en: 'in practice: [bad:inseparable]', draw: vote([['原则上：what 和 how 分开', true], ['实际上：分得一清二楚', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 0, at: { 'q21.0': 0, 'q21.1': 1 },
};

export const n18 = {
  cover: [3, '6 40 348 214'],
  frames: [
    { say: '好处一：[a:表达力强]，什么都说得出来。', en: '[a:expressive]', draw: { ...each('k', seq(4), i => tile(14 + (i % 2) * 172, 60 + Math.floor(i / 2) * 92, 160, 72, ['“要像在家里吃饭”', '“每份不超过 6 元”', '“下雨天多备汤”', '“先来的先拿”'][i], 'a', { ...W, wait: i * 150 })) } },
    { say: '好处二：[b:直觉就懂]，不用先学。', en: '[b:intuitive]', draw: { u: disc(66, 148, 42, 'Siti', ''), q: tile(126, 62, 218, 56, '“下雨天多备汤”', 'b', BIG), t: label(236, 146, '✓ 一看就懂', 'ok', BIG), q2: tile(126, 178, 218, 56, 'rain ⇒ soup ≥ 1.5 × n', 'dim', W), t2: label(236, 262, '✕ 要先学', 'bad', BIG) } },
    { say: '好处三：[ok:谁都会]，用户、客户都看得懂。', en: '[ok:universal]', draw: { q: tile(90, 40, 180, 50, '日常的话', 'ok', BIG), ...each('g', seq(4), i => arrow(150 + i * 20, 94, 50 + i * 87, 148, 'dim')), ...each('u', seq(4), i => disc(50 + i * 87, 184, 32, ['Siti', '厨师', 'Aina', 'Raj'][i], 'ok', { wait: i * 120 })) } },
    { say: '3 个好处，都是[l:好懂]，不是[bad:准确]。', en: 'expressive, intuitive, universal', draw: vote([['什么都说得出来  expressive', true], ['直觉就懂、谁都会\nintuitive, universal', true], ['很准，不会有歧义\nprecise', false]]) },
    { say: '还要[l:配图和表格]。', en: '[l:supplemented by diagrams and tables]', draw: { a: tile(14, 70, 150, 150, '句子\n\n“下雨天多备汤”', 'a', W), p: label(180, 150, '+', '', BIG), b: tile(196, 70, 150, 66, '一张图', 'l', BIG), c: tile(196, 154, 150, 66, '一张表格', 'l', { ...BIG, wait: 200 }) } },
  ],
  after: 3, at: { q22: 2 },
};

export const n19 = {
  cover: [5, '6 18 348 262'],
  frames: [
    { say: '一，定个[a:标准格式]，每条都照着写。', en: 'a [a:standard format]', draw: { ...each('k', seq(3), i => tile(14, 62 + i * 62, 332, 48, `编号 ${i + 1}  |  要求  |  理由  |  谁提的`, 'a', { ...W, wait: i * 200 })) } },
    { say: '二，[b:shall] 是[b:一定要]，[l:should] 是[l:最好有]。', en: '[b:shall]: mandatory; [l:should]: desirable', draw: { ...pair('shall', 'should', 'b', 'l', { y: 44, h: 200 }), a: tile(24, 84, 134, 60, '要能取消', 'b', BIG), at: label(91, 180, '没有，就不收货', 'b', BIG), b: tile(202, 84, 134, 60, '有夜间模式', 'l', BIG), bt: label(269, 180, '没有，也还行', 'l', BIG), ax: label(91, 214, 'mandatory', 'b'), bx: label(269, 214, 'desirable', 'l') } },
    { say: '三，重点[ok:标出来]。四，[bad:不用]电脑术语。', en: '[ok:highlight] key parts; avoid [bad:jargon]', draw: { a: tile(14, 70, 150, 60, '在 [ 关门以前 ]\n都能取消', 'ok', W), at: label(89, 160, '✓', 'ok', BIG), b: tile(196, 70, 150, 60, '回滚事务并\n清空缓存', 'bad', W), bt: label(271, 160, '✕ 谁看得懂', 'bad', BIG), t: label(180, 222, '写给客户看的，用客户的话', '', BIG) } },
    { say: '五，写上[l:理由]：为什么要有这一条。', en: 'include a [l:rationale]', draw: { a: tile(14, 64, 332, 56, '每 10 分钟重新算一次剩下几份', '', W), g: arrow(180, 124, 180, 150, 'l'), b: tile(14, 156, 332, 64, '理由：太久，学生会点到卖完的；\n太密，厨房的旧电脑受不了', 'l', { ...W, wait: 300 }) } },
    { say: '有理由，以后要改，才知道[l:能不能动]。', en: 'why the requirement is **necessary**', draw: { u: disc(54, 110, 34, 'Wei', ''), q: tile(98, 84, 250, 52, '“改成 1 分钟，行吗？”', '', W), g: arrow(180, 140, 180, 170, 'l'), r: tile(60, 176, 240, 56, '看理由：旧电脑受不了 → 不行', 'l', W) } },
    { say: '5 条放一起。', en: 'five **guidelines**', draw: list([['统一格式  standard format', 'a'], ['shall / should 分清楚', 'b'], ['标重点  highlight', 'ok'], ['不用术语  no jargon', 'bad'], ['写理由  rationale', 'l']]) },
  ],
  after: 5, at: { 'q23.0': 1, 'q23.1': 4 },
};

export const n21 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '随便写：每个人写的，[bad:都不一样]。', en: 'free text: everyone writes differently', draw: { ...each('k', seq(3), i => tile([14, 60, 30][i], 54 + i * 66, [230, 280, 200][i], 50, ['“门要会自己开”', '“关于门：有人来就开，对吧”', '“开门！！”'][i], 'bad', { ...W, wait: i * 200 })) } },
    { say: '结构化：写法[a:受限制]，都是[a:同一个样子]。', en: 'limited freedom, a [a:standard way]', draw: { ...each('k', seq(3), i => box(14 + i * 114, 50, 104, 190, `门 ${i + 1}`, 'a')), ...each('v', seq(9), i => tile(22 + Math.floor(i / 3) * 114, 84 + (i % 3) * 50, 88, 42, ['什么时候', '做什么', '多久'][i % 3], 'a', { ...W, wait: i * 60 })) } },
    { say: '适合[ok:嵌入式控制系统]：动作少，要很准。', en: '[ok:embedded control systems]', draw: { a: tile(14, 100, 100, 92, '冰箱里的\n温度', '', W), g: arrow(118, 146, 140, 146, 'ok'), b: tile(146, 100, 100, 92, '超过 5 度？', 'ok', W), ga: arrow(250, 146, 270, 146, 'ok'), c: tile(276, 100, 76, 92, '开压缩机', '', W) } },
    { say: '写[bad:业务系统]，有时太[bad:死板]。', en: 'sometimes [bad:too rigid] for business systems', draw: { p: box(80, 60, 200, 150, '表格', 'a'), ...each('k', seq(3), i => tile(94, 90 + i * 38, 172, 32, ['什么时候', '做什么', '多久'][i], 'a', W)), q: tile(4, 224, 352, 44, '“看情况，熟客可以先欠着”  ← 填不进去', 'bad', W) } },
  ],
  after: 1, at: { q26: 2 },
};

const FM = [['Function', '算出要找多少钱'], ['Description', '学生付现金时，算找零'], ['Inputs', '收到的钱、总价'], ['Source', '收银员按的、订单'], ['Outputs', '要找的钱'], ['Destination', '收银的屏幕']];
const form = (on, n = 6) => ({ ...each('q', seq(n), i => tile(14, 24 + i * 42, 100, 36, FM[i][0], on.includes(i) ? 'b' : '', W)), ...each('v', seq(n), i => tile(120, 24 + i * 42, 226, 36, FM[i][1], on.includes(i) ? 'b' : '', W)) });
export const n22 = {
  cover: [2, '6 16 348 262'],
  frames: [
    { say: '先写[b:功能]是什么，[b:说明]一句。', en: '[b:Function], [b:Description]', draw: form([0, 1], 2) },
    { say: '[b:输入]：进来的。[b:来源]：从哪来。', en: '[b:Inputs] and [b:Source]', draw: form([2, 3], 4) },
    { say: '[b:输出]：出去的。[b:去处]：到哪去。', en: '[b:Outputs] and [b:Destination]', draw: form([4, 5], 6) },
    { say: '画出来：[a:来源] → 输入 → 功能 → 输出 → [ok:去处]。', en: '[a:source] → input → output → [ok:destination]', draw: { a: tile(8, 60, 104, 56, '收银员、订单\nsource', 'a', W), g: arrow(60, 120, 60, 150, 'a'), t: text(68, 140, '收到的钱、总价', 'a'), f: tile(8, 156, 140, 60, '算找零\nfunction', 'b', W), ga: arrow(152, 186, 238, 186, 'ok'), t2: label(195, 174, '要找的钱', 'ok'), d: tile(244, 156, 108, 60, '收银的屏幕\ndestination', 'ok', W) } },
    { say: '再写：[l:还需要什么]、[l:动作]、[l:前后条件]、[l:副作用]。', en: '[l:Requirements, Action, Pre-/Post-condition, Side effects]', draw: { ...each('q', seq(5), i => tile(14, 30 + i * 50, 112, 42, ['Requirements', 'Action', 'Pre-condition', 'Post-condition', 'Side effects'][i], 'l', W)), ...each('v', seq(5), i => tile(132, 30 + i * 50, 214, 42, ['零钱盒里有多少零钱', '收到的钱 − 总价', '收到的钱 ≥ 总价', '零钱盒里的钱变少了', '没有'][i], '', { ...W, wait: i * 150 })) } },
    { say: '陷阱：source 是[a:输入从哪来]，不是源代码。', en: '[a:source] ≠ source code', draw: vote([['source：输入从哪来', true], ['source：源代码', false], ['source：输出到哪去', false]]) },
  ],
  after: 3, at: { 'q27.0': 5, 'q27.1': 2, 'q27.2': 4 },
};

export const n23 = {
  cover: [2, '6 24 348 244'],
  frames: [
    { say: '有好几种情况，写成句子，[bad:很绕]。', en: 'several **alternative** cases', draw: { q: tile(14, 70, 332, 120, '“血糖在降就不打，不变也不打，\n升了但是升得比较慢也不打，\n要是升得一样快或者更快，就要算……”', 'bad', W), t: label(180, 226, '读到一半就乱了', 'bad', BIG) } },
    { say: '画成表：左边[a:条件]，右边[b:动作]。', en: '[a:condition] → [b:action]', draw: { h0: label(120, 58, 'Condition', 'a', BIG), h1: label(294, 58, 'Action', 'b', BIG), a: tile(14, 74, 216, 50, '血糖在降', 'a', BIG), b: tile(238, 74, 108, 50, '不打', 'b', BIG), a1: tile(14, 132, 216, 50, '', 'dim', DASH), b1: tile(238, 132, 108, 50, '', 'dim', DASH) } },
    { say: '课件的例子：4 种情况，只有[ok:最后一种]要算。', en: 'CompDose: only the **last case** is computed', draw: { ...each('q', seq(4), i => tile(14, 38 + i * 56, 216, 46, ['在降\nfalling', '不变\nstable', '在升，升得比较慢了\nrate of increase decreasing', '在升，一样快或更快\nstable or increasing'][i], i === 3 ? 'ok' : 'a', W)), ...each('v', seq(4), i => tile(238, 38 + i * 56, 108, 46, i === 3 ? '算出剂量' : '0，不打', i === 3 ? 'ok' : 'b', { ...W, wait: i * 200 })) } },
    { say: '它是[l:补充]：句子照样有，情况多才加表。', en: 'used to [l:supplement] natural language', draw: { a: tile(14, 60, 332, 60, '3.4  系统要照血糖算出剂量（见表 2）', '', W), g: arrow(180, 124, 180, 150, 'l'), b: box(80, 156, 200, 90, '表 2', 'l'), ...each('k', seq(4), i => tile(94 + (i % 2) * 88, 180 + Math.floor(i / 2) * 30, 84, 26, ['条件', '动作', '条件', '动作'][i], 'l', W)) } },
    { say: 'tabular 和 form-based，[bad:别混]。', en: '[a:tabular] vs [b:form-based]', draw: cue([['tabular', '看条件，选动作', 'conditions → actions', 'a'], ['form-based', '一个功能填一张', 'inputs, outputs, action', 'b']], { w: 110 }) },
  ],
  after: 2, at: { q28: 1 },
};
