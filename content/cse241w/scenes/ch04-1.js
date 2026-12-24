// 第 4 章 ①：需求的种类、谁来读、非功能需求的 3 类、需求工程 4 件事
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, item, vote } from './parts.js';
const DASH = { cls: 'word dash' };
const list = (rows, h = 42, top = 28, gap = 50) => each('k', seq(rows.length), i => tile(30, top + i * gap, 300, h, rows[i][0], rows[i][1], { ...W, wait: i * 150 }));

// ---- 用户需求和系统需求 ----
export const n04 = {
  cover: [4, '6 24 348 244'],
  frames: [
    { say: '[a:用户需求]：用日常的话写，客户看得懂。', en: '[a:user requirements]: **natural language**, for customers', draw: { q: tile(20, 70, 220, 74, '学生能把喜欢的菜收藏起来', 'a', W), g: arrow(244, 107, 268, 107, 'dim'), u: disc(308, 107, 36, 'Siti', ''), t: label(180, 200, '“看得懂，就是这个意思”', 'a', BIG) } },
    { say: '还可以配[a:一张图]。写得粗，不讲技术。', en: 'plus [a:diagrams]', draw: { u: disc(60, 148, 34, 'Aina', ''), g: arrow(98, 148, 140, 148, 'a'), a: tile(148, 116, 90, 64, '收藏一道菜', 'a', W), ga: arrow(242, 148, 258, 148, 'a'), b: tile(264, 116, 88, 64, '收藏清单', 'a', W) } },
    { say: '[b:系统需求]：把同一件事[b:写细]。', en: '[b:system requirements]: **detailed descriptions**', draw: { p: box(14, 34, 332, 226, '系统需求', 'b'), ...each('k', seq(4), i => tile(28, 64 + i * 48, 304, 40, ['点一下心形，就收藏这道菜', '一个学生，最多收藏 50 道', '菜下架了，清单里写“已停售”', '清单按收藏的时间排，新的在上面'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '写细了，就可以放进[b:合同]。', en: 'may be part of the [b:contract]', draw: { a: disc(62, 148, 40, 'Siti', ''), b: disc(298, 148, 40, 'Raj', ''), c: tile(122, 96, 116, 104, '合同\n\n第 1 条……\n第 2 条……', 'b', W), g: arrow(104, 148, 118, 148, 'dim'), ga: arrow(256, 148, 242, 148, 'dim'), t: label(62, 222, '客户', '', BIG), t2: label(298, 222, '承包商', '', BIG) } },
    { say: '两种放一起看。', en: '[a:user] vs [b:system] requirements', draw: { ...pair('用户需求', '系统需求', 'a', 'b', { y: 30, h: 232 }), ...each('a', seq(3), i => tile(18, 62 + i * 64, 146, 52, ['日常的话 + 图\nnatural language', '写得粗\nhigh-level', '给客户看\nfor customers'][i], 'a', W)), ...each('b', seq(3), i => tile(196, 62 + i * 64, 146, 52, ['有结构的文档\nstructured document', '写得细\ndetailed', '可以当合同\npart of a contract'][i], 'b', W)) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['natural language', '用户需求', 'user requirements', 'a'], ['for customers', '用户需求', 'user requirements', 'a'], ['detailed', '系统需求', 'system requirements', 'b'], ['contract', '系统需求', 'system requirements', 'b']]) },
  ],
  after: 4, at: { 'q04.0': 0, 'q04.1': 3, 'q04.2': 0, q05: 2 },
};

// ---- 谁读哪种需求 ----
const RD = ['Client managers', 'Contractor managers', 'System end-users', 'Client engineers', 'System architects', 'Software developers'];
const rd = (l, r) => ({ ...pair('User requirements', 'System requirements', 'a', 'b', { y: 18, h: 260 }), ...each('a', seq(5), i => tile(18, 46 + i * 38, 146, 32, RD[i], l.includes(i) ? 'a' : 'dim', W)), ...each('b', [2, 3, 4, 5], i => tile(196, 46 + i * 38, 146, 32, RD[i], r.includes(i) ? 'b' : 'dim', W)) });
export const n06 = {
  cover: [2, '2 12 356 272'],
  frames: [
    { say: '读[a:用户需求]的，有 [a:5 种]人。', en: 'readers of [a:user requirements]', draw: rd([0, 1, 2, 3, 4], []) },
    { say: '读[b:系统需求]的，有 [b:4 种]人。', en: 'readers of [b:system requirements]', draw: rd([], [2, 3, 4, 5]) },
    { say: '中间 3 种，[l:两边都读]。', en: 'end-users, client engineers, architects: [l:both]', draw: rd([2, 3, 4], [2, 3, 4]) },
    { say: '只在一边的：两种[a:经理]，还有[b:开发者]。', en: '[a:managers] only left, [b:developers] only right', draw: rd([0, 1], [5]) },
    { say: '[a:经理]要知道[a:大概]做什么；[b:开发者]要[b:细节]才写得出代码。', en: 'managers: the big picture; developers: **details**', draw: { a: disc(56, 92, 36, '经理', 'a'), at: tile(108, 62, 236, 60, '“这个系统有收藏功能吗？”', 'a', W), b: disc(56, 212, 36, 'Raj', 'b'), bt: tile(108, 182, 236, 60, '“最多收藏几道？满了怎么办？”', 'b', W) } },
    { say: '不读[a:用户需求]的，是谁？', en: 'who does **not** read [a:user requirements]?', draw: vote([['写程序的\nsoftware developers', true], ['客户经理\nclient managers', false], ['系统架构师\nsystem architects', false]]) },
  ],
  after: 3, at: { 'q07.0': 5, 'q07.1': 3, 'q07.2': 2 },
};

// ---- 3 种需求 ----
export const n10 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '[a:功能需求]：系统[a:做什么]，碰到事怎么反应。', en: '[a:functional]: **services** and how the system **reacts**', draw: { u: disc(50, 100, 34, 'Aina', ''), g: arrow(88, 100, 128, 100, 'a'), a: tile(134, 70, 100, 60, '按“取消”', '', W), ga: arrow(238, 100, 254, 100, 'a'), b: tile(258, 70, 94, 60, '取消这一单', 'a', W), c: tile(134, 176, 100, 60, '菜卖完了', '', W), gb: arrow(238, 206, 254, 206, 'a'), d: tile(258, 176, 94, 60, '写“已售完”', 'a', { ...W, wait: 300 }) } },
    { say: '也可以写系统[a:不该]做什么。', en: 'what the system [a:should not do]', draw: { u: disc(56, 148, 38, 'Wei', ''), g: arrow(98, 148, 150, 148, 'bad'), x: label(124, 134, '✕', 'bad', BIG), p: tile(158, 110, 188, 76, 'Aina 买过什么', 'a', BIG), t: label(180, 226, '不能让别人看到', 'a', BIG) } },
    { say: '[b:非功能需求]：对服务的[b:限制]，多半管整个系统。', en: '[b:non-functional]: **constraints**, on the **whole system**', draw: { p: box(14, 96, 332, 100, '整个点餐系统', 'b'), ...each('k', seq(3), i => tile(28 + i * 106, 128, 94, 50, ['菜单', '付款', '通知'][i], '', BIG)), ...each('t', seq(3), i => tile(14 + i * 114, 30, 104, 46, ['多快', '用哪种标准', '用什么语言写'][i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(3), i => arrow(66 + i * 114, 78, 66 + i * 114, 93, 'b')) } },
    { say: '[ok:领域需求]：[ok:这一行]本来就有的规矩。', en: '[ok:domain]: from the **domain of operation**', draw: { p: box(14, 40, 332, 212, '卖食物这一行', 'ok'), a: tile(34, 80, 292, 60, '含花生的菜，一定要标出来', 'ok', W), b: tile(34, 164, 292, 60, '熟食放太久，不能再卖', 'ok', { ...W, wait: 300 }) } },
    { say: '同一件事，拆开看。', en: '**what** it does vs **how well**', draw: { a: tile(14, 60, 158, 70, '发取餐通知', 'a', BIG), b: tile(188, 60, 158, 70, '一天不能停', 'b', BIG), at: label(93, 156, '做什么', 'a', BIG), bt: label(267, 156, '受什么限制', 'b', BIG), ax: label(93, 184, 'functional', 'a'), bx: label(267, 184, 'non-functional', 'b') } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['services,\nreact to inputs', '功能需求', 'functional', 'a'], ['constraints,\ntiming, standards', '非功能需求', 'non-functional', 'b'], ['domain of\noperation', '领域需求', 'domain', 'ok']]) },
  ],
  after: 5, at: { 'q11.0': 0, 'q11.1': 4, 'q11.2': 1, q12: 3 },
};

// ---- 非功能需求 3 类 ----
export const n16 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '[a:产品需求]：做出来的系统，[a:要怎么表现]。', en: '[a:product]: **behave in a particular way**', draw: { p: tile(100, 96, 160, 90, '点餐系统', 'a', BIG), ...each('k', seq(2), i => tile(20 + i * 178, 30, 142, 42, ['每秒处理 20 张单', '一个月最多坏一次'][i], 'a', { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(100 + i * 160, 74, 130 + i * 100, 93, 'a')), t: label(180, 222, '规矩从系统自己来', 'a', BIG) } },
    { say: '[b:组织需求]：从[b:公司]的政策和步骤来。', en: '[b:organizational]: **policies and procedures**', draw: { p: box(14, 40, 332, 212, 'Siti 的公司', 'b'), a: tile(30, 76, 300, 50, '公司规定：新系统都用同一套登录', 'b', W), g: arrow(180, 130, 180, 160, 'b'), s: tile(100, 166, 160, 62, '点餐系统照做', '', BIG) } },
    { say: '[ok:外部需求]：从系统[ok:外面]来，比如法律。', en: '[ok:external]: **legislation**, **interoperability**', draw: { a: tile(14, 44, 150, 56, '国家的税法', 'ok', BIG), b: tile(196, 44, 150, 56, '银行的系统', 'ok', BIG), g: arrow(90, 104, 140, 160, 'ok'), ga: arrow(270, 104, 220, 160, 'ok'), t: label(64, 140, '要照着收', 'ok'), t2: label(298, 140, '要接得上', 'ok'), s: tile(100, 166, 160, 62, '点餐系统', '', BIG) } },
    { say: '分的时候只问一句：[l:规矩从哪来？]', en: 'where does the rule **come from**?', draw: { m: tile(110, 34, 140, 50, '规矩从哪来？', 'l', BIG), ...each('g', seq(3), i => arrow(180, 88, 66 + i * 114, 128, 'dim')), ...each('k', seq(3), i => tile(14 + i * 114, 134, 104, 96, ['系统自己\n\nproduct', '公司\n\norganizational', '外面\n\nexternal'][i], ['a', 'b', 'ok'][i], { ...W, wait: i * 200 })) } },
    { say: '都在讲[l:保密]，来源不同，类就不同。', en: 'same topic, different **source**', draw: { t: label(180, 34, '三条都讲“保密”', 'l', BIG), ...each('q', seq(3), i => tile(8, 56 + i * 72, 216, 56, ['付款资料要加密', '公司规定：不准带走名单', '照某条法律保存资料'][i], '', W)), ...each('g', seq(3), i => arrow(228, 84 + i * 72, 244, 84 + i * 72, 'dim')), ...each('v', seq(3), i => tile(250, 56 + i * 72, 104, 56, ['product', 'organizational', 'external'][i], ['a', 'b', 'ok'][i], { ...W, wait: 200 + i * 250 })) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['speed, reliability', '产品需求', 'product', 'a'], ['company policy', '组织需求', 'organizational', 'b'], ['law, legislation', '外部需求', 'external', 'ok'], ['as set out in…', '外部需求', 'external', 'ok']]) },
  ],
  after: 3, at: { 'q19.0': 2, 'q19.1': 1, 'q19.2': 0, q20: 1 },
};

// ---- 3 类再往下分 ----
const COL = [['Product', ['Usability', 'Efficiency', '>Performance', '>Space', 'Dependability', 'Security']], ['Organizational', ['Environmental', 'Operational', 'Development']], ['External', ['Regulatory', 'Ethical', 'Legislative', '>Accounting', '>Safety/security']]];
const tree = on => ({ r: tile(78, 10, 204, 30, 'Non-functional requirements', 'l', W), ...each('g', seq(3), i => line(180, 40, 60 + i * 120, 58, 'dim')), ...Object.assign({}, ...COL.map(([n, ks], i) => { const t = on.includes(i) ? ['a', 'b', 'ok'][i] : 'dim'; return { [`h${i}`]: tile(4 + i * 120, 58, 112, 32, n, t, W), ...Object.fromEntries(ks.map((k, j) => { const sub = k[0] === '>'; return [`c${i}${j}`, tile(4 + i * 120 + (sub ? 6 : 0), 100 + j * 32, sub ? 106 : 112, 27, k.replace('>', ''), sub && on.includes(i) ? '' : t, W)]; })) }; })) });
export const n16b = {
  cover: [3, '0 4 360 292'],
  frames: [
    { say: '[a:产品]下面 [a:4 个]。效率再分：性能、空间。', en: '[a:product]: usability, efficiency, dependability, security', draw: tree([0]) },
    { say: '[b:组织]下面 [b:3 个]：使用环境、怎么运行、怎么开发。', en: '[b:organizational]: environmental, operational, development', draw: tree([1]) },
    { say: '[ok:外部]下面 [ok:3 个]：审批法规、道德、法律。', en: '[ok:external]: regulatory, ethical, legislative', draw: tree([2]) },
    { say: '一共 [a:4] + [b:3] + [ok:3]。图齐了。', en: 'the whole **tree**', draw: tree([0, 1, 2]) },
    { say: '陷阱：environmental 是[b:组织]的，不是外部。', en: '[b:environmental] → **organizational**', draw: { ...item(0, '系统在哪种环境里用', 'environmental → organizational', 'b', { y: 80 }), ...item(1, '听着像“外面”，不是外部', 'not external', 'bad', { y: 160, good: false }), t: label(180, 236, '例：厨房又湿又热，屏幕要防水', 'b', BIG) } },
    { say: '安全有两处：[a:产品]的 security，[ok:外部]的 safety/security。', en: '[a:security] vs [ok:safety/security] (legislative)', draw: { ...pair('Product', 'External', 'a', 'ok', { y: 40, h: 212 }), a: tile(24, 90, 134, 60, 'Security', 'a', W), at: label(91, 190, '系统自己守得住', 'a', BIG), b: tile(202, 80, 134, 40, 'Legislative', 'ok', W), g: arrow(269, 122, 269, 136, 'ok'), b2: tile(202, 140, 134, 40, 'Safety/security', 'ok', W), bt: label(269, 214, '法律要求的', 'ok', BIG) } },
    { say: '哪三个是[ok:外部]？', en: 'three kinds of [ok:external] requirements', draw: vote([['regulatory, ethical,\nlegislative', true], ['regulatory, ethical,\nenvironmental', false], ['security, ethical,\nlegislative', false]]) },
  ],
  after: 3, at: { 'q21.0': 4, 'q21.1': 1, 'q21.2': 0 },
};

// ---- 目标和能检验的需求 ----
export const n18 = {
  cover: [2, '6 36 348 222'],
  frames: [
    { say: '[b:目标]：用户大概的[b:心愿]。', en: '[b:goal]: a **general intention**', draw: { u: disc(60, 148, 40, 'Siti', ''), q: tile(120, 104, 224, 88, '“新来的厨师也要很快会用”', 'b', W), t: label(232, 222, '多快算快？没说', 'b', BIG) } },
    { say: '两个人测，会吵起来：[bad:没有标准]。', en: 'difficult to [bad:verify]', draw: { q: tile(100, 34, 160, 48, '“很快会用”', 'b', BIG), a: disc(80, 160, 40, 'Raj', ''), b: disc(280, 160, 40, 'Siti', ''), at: label(80, 226, '一天，很快啊', 'ok', BIG), bt: label(280, 226, '一天，太久了', 'bad', BIG) } },
    { say: '[ok:能检验的需求]：给一个[ok:量法]，写上数字。', en: '[ok:verifiable]: uses some **measure**', draw: { a: tile(14, 64, 136, 64, '很快会用', 'b', BIG), g: arrow(156, 96, 182, 96, 'ok'), b: tile(190, 64, 156, 64, '训练 1 小时以内\n10 张单不出错', 'ok', W), t: tile(60, 176, 240, 54, '谁来测，结果都一样', 'ok', BIG) } },
    { say: '这叫[ok:客观地测]：看数字，不看感觉。', en: '[ok:objectively tested]', draw: { ...each('t', seq(3), i => text(14, 82 + i * 66, ['厨师甲', '厨师乙', '厨师丙'][i], '', BIG)), ...each('k', seq(3), i => tile(76, 58 + i * 66, [130, 170, 230][i], 42, ['40 分钟 ✓', '55 分钟 ✓', '75 分钟 ✕'][i], ['ok', 'ok', 'bad'][i], { ...W, wait: i * 200 })), l: line(262, 40, 262, 246, 'l'), lt: label(262, 266, '1 小时', 'l', BIG) } },
    { say: '目标[b:还是有用]：告诉开发者，用户想要什么。', en: 'goals **convey the intentions** of users', draw: { a: disc(66, 148, 40, 'Siti', ''), g: arrow(112, 148, 150, 148, 'b'), q: tile(156, 116, 84, 64, '目标', 'b', BIG), ga: arrow(246, 148, 262, 148, 'b'), b: disc(306, 148, 40, 'Raj', ''), t: label(180, 226, '“哦，画面不要太复杂”', 'b', BIG) } },
    { say: '哪一条能检验？', en: 'which one is **verifiable**?', draw: vote([['每天停机不超过 5 分钟', true], ['系统要很稳定', false], ['画面要好看', false]]) },
  ],
  after: 2, at: { 'q23.0': 3, 'q23.1': 0, 'q23.2': 4, q24: 1 },
};

// ---- 需求工程 4 件事 ----
export const n20 = {
  cover: [4, '6 30 348 236'],
  frames: [
    { say: '[a:获取]：把需求从人那里[a:问出来]。', en: 'requirements [a:elicitation]', draw: { a: disc(64, 148, 40, 'Raj', 'a'), g: arrow(110, 134, 158, 134, 'a'), ga: arrow(158, 162, 110, 162, 'dim'), b: disc(204, 148, 40, 'Siti', ''), q: tile(8, 44, 180, 44, '“中午最忙的是什么？”', 'a', W), r: tile(172, 214, 180, 44, '“找零钱”', '', BIG) } },
    { say: '[b:分析]：把问来的[b:理清楚]，去掉打架的。', en: 'requirements [b:analysis]', draw: { ...each('k', seq(4), i => tile(14, 42 + i * 56, 140, 46, ['不收现金', '要能收现金', '显示余额', '余额不够要提醒'][i], i < 2 ? 'bad' : '', W)), g: arrow(162, 148, 196, 148, 'b'), ...each('v', seq(2), i => tile(204, 78 + i * 84, 142, 60, ['只收学生卡', '余额：显示、提醒'][i], 'b', { ...W, wait: 300 + i * 200 })) } },
    { say: '[ok:确认]：查写下来的，[ok:是不是客户要的]。', en: 'requirements [ok:validation]', draw: { p: box(130, 44, 216, 204, '写好的需求', 'ok'), ...each('k', seq(3), i => tile(144, 76 + i * 54, 188, 44, ['只收学生卡  ✓', '显示余额  ✓', '不够要提醒  ✓'][i], 'ok', { ...BIG, wait: i * 250 })), u: disc(62, 148, 40, 'Siti', '') } },
    { say: '[l:管理]：以后需求[l:变了]，怎么处理。', en: 'requirements [l:management]', draw: { a: tile(14, 112, 130, 72, '只收学生卡', '', BIG), g: arrow(150, 148, 206, 148, 'l'), t: label(178, 130, '变了', 'l', BIG), b: tile(214, 112, 132, 72, '也收手机付款', 'l', W), t2: label(180, 224, '记下来：谁要改，花多少钱', 'l', BIG) } },
    { say: '4 件合起来，每个项目都有。', en: '[a:elicitation], [b:analysis], [ok:validation], [l:management]', draw: { ...each('k', seq(4), i => tile(14 + (i % 2) * 172, 50 + Math.floor(i / 2) * 104, 160, 84, ['获取\nelicitation', '分析\nanalysis', '确认\nvalidation', '管理\nmanagement'][i], ['a', 'b', 'ok', 'l'][i], { ...W, wait: i * 200 })) } },
    { say: '实际上[l:来回做]，几件事[l:交织]着。', en: '[l:iterative] and [l:interleaved]', draw: { ...each('t', seq(3), i => text(14, 84 + i * 62, ['获取', '分析', '确认'][i], ['a', 'b', 'ok'][i], BIG)), ...each('k', seq(9), i => tile(62 + Math.floor(i / 3) * 98 + (i % 3) * 26, 60 + (i % 3) * 62, 44, 42, '', ['a', 'b', 'ok'][i % 3], { wait: i * 120 })), t: label(200, 258, '第 1 轮，第 2 轮，第 3 轮……', 'l', BIG) } },
    { say: '哪一个不是？', en: 'which one is **not** a generic activity?', draw: vote([['确认  validation', true], ['管理  management', true], ['算开发成本  costing', false]]) },
  ],
  after: 4, at: { 'q26.0': 6, 'q26.1': 0, 'q26.2': 5, q27: 0 },
};

// ===== 下面是应会的图 =====

export const n01 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '先弄清楚，客户要什么[a:服务]。', en: 'the [a:services] a customer requires', draw: { u: disc(58, 148, 40, 'Siti', ''), g: arrow(104, 148, 138, 148, 'a'), ...each('k', seq(3), i => tile(146, 58 + i * 66, 200, 50, ['学生能用手机看菜单', '厨房看得到新订单', '每天算一次账'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '再弄清楚，系统受什么[b:限制]。', en: 'the [b:constraints]', draw: { ...pair('用的时候', '开发的时候', 'b', 'b', { y: 50, h: 190 }), a: tile(24, 100, 134, 80, '厨房只有\n一个小屏幕', 'b', W), b: tile(202, 100, 134, 80, '只有 3 个月\n只有 2 个人', 'b', { ...W, wait: 300 }) } },
    { say: '这个过程，叫[l:需求工程]。写出来的，叫[ok:系统需求]。', en: '[l:requirements engineering] → [ok:system requirements]', draw: { a: tile(10, 70, 100, 56, '服务\nservices', 'a', W), b: tile(10, 170, 100, 56, '限制\nconstraints', 'b', W), g: arrow(114, 98, 138, 128, 'dim'), ga: arrow(114, 198, 138, 168, 'dim'), p: tile(142, 108, 96, 80, '需求工程\n（过程）', 'l', W), gb: arrow(242, 148, 258, 148, 'dim'), d: tile(262, 108, 92, 80, '系统需求\n（描述）', 'ok', W) } },
    { say: '一个是[l:过程]，一个是[ok:写出来的东西]。', en: 'a [l:process] vs [ok:descriptions]', draw: cue([['process of\nestablishing', '需求工程', 'requirements engineering', 'l'], ['descriptions of\nthe services', '系统需求', 'system requirements', 'ok']], { w: 126 }) },
  ],
  after: 2, at: { 'q01.0': 2, 'q01.1': 1 },
};

export const n02 = {
  cover: [2, '6 26 348 202'],
  frames: [
    { say: '需求可以很[a:粗]：一句话。', en: 'a [a:high-level abstract statement]', draw: { q: tile(40, 110, 280, 76, '“学生能用手机点餐”', 'a', BIG) } },
    { say: '也可以很[b:细]，甚至写成数学式子。', en: 'a [b:detailed mathematical specification]', draw: { ...each('k', seq(3), i => tile(30, 60 + i * 62, 300, 50, ['总价 = 单价 × 份数', '余额 ≥ 总价，才可以下单', '新余额 = 余额 − 总价'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '都叫需求，因为有[l:两个用处]。', en: 'a [l:dual function]', draw: { m: tile(130, 34, 100, 46, '需求', 'l', BIG), g: arrow(160, 84, 100, 118, 'a'), ga: arrow(200, 84, 260, 118, 'b'), a: tile(14, 124, 158, 96, '拿来招标\nbid for a contract', 'a', W), b: tile(188, 124, 158, 96, '就是合同\nthe contract itself', 'b', W) } },
    { say: '[a:招标]：写粗，几家公司才能[a:各出主意]。', en: '[a:open to interpretation]', draw: { q: tile(100, 30, 160, 50, '“要能点餐”', 'a', BIG), ...each('g', seq(3), i => arrow(180, 84, 66 + i * 114, 122, 'dim')), ...each('k', seq(3), i => tile(14 + i * 114, 128, 104, 84, ['甲公司：\n手机程序', '乙公司：\n网页', '丙公司：\n点餐机'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '[b:合同]：写细，以后才[b:不会吵]。', en: '[b:defined in detail]', draw: { a: disc(58, 148, 38, 'Siti', ''), b: disc(302, 148, 38, 'Raj', ''), c: tile(112, 70, 136, 156, '合同\n\n1.1 看菜单\n1.2 下单\n1.3 取消\n1.4 退钱', 'b', W) } },
    { say: '哪一句对？', en: '[a:bid] → abstract; [b:contract] → detailed', draw: vote([['招标写粗，合同写细', true], ['招标写细，合同写粗', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { 'q02.0': 3, 'q02.1': 4, 'q02.2': 2 },
};

export const n03 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '第 1 步，[a:客户]写得粗，不先定死做法。', en: 'the [a:client] writes **abstract** needs', draw: { u: disc(60, 148, 40, 'Siti', 'a'), g: arrow(106, 148, 140, 148, 'a'), d: tile(148, 104, 198, 88, '一页纸：\n中午不想再排队', 'a', W) } },
    { say: '第 2 步，几家[b:承包商]来投标，办法各不同。', en: '[b:contractors] bid with different ideas', draw: { d: tile(130, 28, 100, 48, '一页纸', 'a', BIG), ...each('g', seq(3), i => arrow(66 + i * 114, 128, 140 + i * 40, 80, 'b')), ...each('k', seq(3), i => tile(14 + i * 114, 134, 104, 84, ['甲：\n手机先点', '乙：\n多开窗口', '丙：\n自动点餐机'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '第 3 步，选中一家：[ok:得标]。', en: 'the contract is [ok:awarded]', draw: { ...each('k', seq(3), i => tile(14 + i * 114, 90, 104, 84, ['甲', '乙', '丙'][i], i ? 'dim' : 'ok', BIG)), t: label(66, 210, '就这一家', 'ok', BIG) } },
    { say: '第 4 步，[b:得标的]写细，客户看得懂、查得到。', en: 'the contractor writes **more detail**', draw: { u: disc(60, 148, 40, '甲公司', 'b'), g: arrow(106, 148, 140, 148, 'b'), p: box(148, 44, 198, 208, '细的那一份', 'b'), ...each('k', seq(4), i => tile(160, 74 + i * 43, 174, 36, ['几点以前能点', '怎么付钱', '在哪里取', '取消怎么办'][i], 'b', { ...W, wait: i * 150 })) } },
    { say: '粗的[a:客户]写，细的[b:承包商]写。两份都叫需求文档。', en: '[a:client]: abstract → [b:contractor]: detailed', draw: { a: tile(14, 90, 130, 110, '粗\n\n客户写\nclient', 'a', W), g: arrow(150, 145, 210, 145, 'dim'), t: label(180, 128, '得标', 'ok', BIG), b: tile(216, 90, 130, 110, '细\n\n承包商写\ncontractor', 'b', W) } },
  ],
  after: 4, at: { q03: 3 },
};

export const n05 = {
  cover: [2, '6 24 348 248'],
  frames: [
    { say: '一条[a:用户需求]，一句话。', en: 'one [a:user requirement]', draw: { n: disc(40, 148, 20, '1', 'a'), q: tile(74, 116, 272, 64, '学生能给吃过的菜打分', 'a', BIG) } },
    { say: '写程序的人看了，[bad:一堆问题]。', en: 'not detailed enough for [bad:developers]', draw: { q: tile(60, 30, 240, 44, '1  学生能给吃过的菜打分', 'a', W), u: disc(60, 168, 38, 'Raj', ''), ...each('k', seq(3), i => tile(122, 100 + i * 52, 222, 42, ['最高几分？', '能不能改？', '谁看得到？'][i], 'bad', { ...BIG, wait: i * 200 })) } },
    { say: '拆成几条[b:系统需求]，每条答一个问题。', en: 'several [b:system requirements]', draw: { q: tile(60, 30, 240, 44, '1  学生能给吃过的菜打分', 'a', W), ...each('g', seq(4), i => line(40, 74, 40, 108 + i * 46, 'dim')), ...each('n', seq(4), i => text(14, 112 + i * 46, `1.${i + 1}`, 'b', BIG)), ...each('k', seq(4), i => tile(54, 88 + i * 46, 292, 38, ['分数是 1 到 5', '取餐以后 24 小时内能改', '每个人都看得到平均分', '只有厨师看得到是谁打的'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '编号会说话：[a:1] 是粗的，[b:1.1、1.2] 是从它拆出来的。', en: '[a:1] → [b:1.1, 1.2, 1.3]', draw: { a: disc(80, 148, 34, '1', 'a'), ...each('g', seq(3), i => arrow(118, 148, 204, 74 + i * 74, 'dim')), ...each('k', seq(3), i => disc(236, 74 + i * 74, 28, `1.${i + 1}`, 'b')), t: label(80, 214, '粗', 'a', BIG), t2: label(306, 152, '细', 'b', BIG) } },
  ],
  after: 2, at: { q06: 2 },
};

export const n07 = {
  cover: [0, '6 20 348 256'],
  frames: [
    { say: '[l:利益相关者]：[l:受系统影响]的人或组织。', en: '[l:stakeholder]: **affected by the system**', draw: { s: tile(125, 116, 110, 64, '点餐系统', 'l', BIG), ...each('u', seq(6), i => disc([50, 180, 310, 50, 180, 310][i], i < 3 ? 56 : 240, 32, ['学生', '厨师', 'Siti', '家长', 'Raj', '卫生局'][i], '', { wait: i * 120 })), ...each('g', seq(6), i => line([78, 180, 282, 78, 180, 282][i], i < 3 ? [76, 90, 76][i] : [220, 206, 220][i - 3], [130, 180, 230, 130, 180, 230][i], i < 3 ? 114 : 182, 'dim')) } },
    { say: '有[ok:正当的理由]关心它。', en: 'a [ok:legitimate interest]', draw: { ...each('k', seq(3), i => tile(14, 56 + i * 66, 100, 50, ['家长', '卫生局', '厨师'][i], '', BIG)), ...each('g', seq(3), i => arrow(118, 81 + i * 66, 138, 81 + i * 66, 'ok')), ...each('v', seq(3), i => tile(144, 56 + i * 66, 202, 50, ['孩子吃了什么、花多少', '食物干不干净', '订单会不会漏掉'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '分 4 种。', en: '**four types** of stakeholders', draw: { ...each('k', seq(4), i => tile(14 + (i % 2) * 172, 50 + Math.floor(i / 2) * 104, 160, 84, ['最终用户\nend users', '管系统的人\nsystem managers', '系统的主人\nsystem owners', '外面的相关者\nexternal stakeholders'][i], ['a', 'b', 'ok', 'l'][i], { ...W, wait: i * 200 })) } },
    { say: '对上食堂的人。', en: 'who is who', draw: { ...each('q', seq(4), i => tile(14, 34 + i * 60, 130, 46, ['Aina 天天点餐', 'IT 部门管电脑', '学校出钱买的', '卫生局来查'][i], '', W)), ...each('g', seq(4), i => arrow(150, 57 + i * 60, 172, 57 + i * 60, 'dim')), ...each('v', seq(4), i => tile(180, 34 + i * 60, 166, 46, ['end user', 'system manager', 'system owner', 'external stakeholder'][i], ['a', 'b', 'ok', 'l'][i], { ...W, wait: i * 200 })) } },
    { say: '[l:不用]系统的，也可能是。', en: 'not only the people who **use** it', draw: vote([['家长：不登录，但受影响', true], ['卫生局：是组织，不是人', true], ['只有天天用的人才算', false]]) },
  ],
  after: 2, at: { 'q08.0': 0, 'q08.1': 4 },
};

export const n08 = {
  cover: [2, '6 24 348 248'],
  frames: [
    { say: '诊所里 4 种：[a:病人、医生、护士、前台]。', en: '[a:patients, doctors, nurses, receptionists]', draw: { s: tile(120, 118, 120, 60, 'Mentcare', 'l', BIG), ...each('k', seq(4), i => tile([8, 232, 8, 232][i], [36, 36, 206, 206][i], 120, 56, ['病人\npatients', '医生\ndoctors', '护士\nnurses', '前台\nreceptionists'][i], 'a', { ...W, wait: i * 200 })), ...each('g', seq(4), i => line([128, 232, 128, 232][i], [80, 80, 216, 216][i], [148, 212, 148, 212][i], [116, 116, 180, 180][i], 'dim')) } },
    { say: '各做各的事。', en: 'what each one **does**', draw: { ...each('q', seq(4), i => tile(14, 34 + i * 60, 100, 46, ['病人', '医生', '护士', '前台'][i], 'a', BIG)), ...each('g', seq(4), i => arrow(118, 57 + i * 60, 138, 57 + i * 60, 'dim')), ...each('v', seq(4), i => tile(144, 34 + i * 60, 202, 46, ['资料记在系统里\ninformation is recorded', '看病、治疗\nassess and treat', '安排看诊\ncoordinate consultations', '管预约\nmanage appointments'][i], '', { ...W, wait: i * 200 })) } },
    { say: '后面还有 4 种，[b:平时看不到]。', en: 'IT staff, ethics, health care, records', draw: { ...each('q', seq(4), i => tile(8, 34 + i * 60, 166, 46, ['IT 人员\nIT staff', '医疗道德经理\nmedical ethics manager', '医护管理人员\nhealth care managers', '病历人员\nmedical records staff'][i], 'b', W)), ...each('g', seq(4), i => arrow(178, 57 + i * 60, 194, 57 + i * 60, 'dim')), ...each('v', seq(4), i => tile(200, 34 + i * 60, 152, 46, ['装系统、维护', '合不合道德规定', '看管理数据', '把病历保存好'][i], '', { ...W, wait: i * 200 })) } },
    { say: '[a:病人]自己不登录，为什么也算？', en: '**affected** by the system', draw: { u: disc(60, 148, 40, '病人', 'a'), g: arrow(192, 148, 106, 148, 'a'), s: tile(200, 104, 146, 88, '名字、病情、\n吃什么药', 'l', W), t: label(180, 226, '资料在里面，就受影响', 'a', BIG) } },
  ],
  after: 1, at: { 'q09.0': 3, 'q09.1': 2 },
};

export const n09 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '很细的文档，写完就[bad:过时]了。', en: 'always [bad:out of date]', draw: { l: arrow(16, 220, 346, 220, 'dim'), a: tile(20, 90, 100, 76, '写了一个月\n100 页', '', W), g: arrow(126, 128, 160, 128, 'dim'), b: tile(168, 64, 178, 56, '学校改了午休时间', 'bad', W), c: tile(168, 138, 178, 56, '30 页要重写', 'bad', { ...W, wait: 300 }), t: label(300, 246, '时间', 'dim') } },
    { say: '敏捷：需求[a:一点一点]来，写成[a:用户故事]。', en: '[a:incremental], written as [a:user stories]', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 80, 100, 120, ['这一轮\n\nAina 想\n再点一次\n昨天的餐', '下一轮\n\nSiti 想\n看哪道菜\n卖得最好', '再下一轮\n\n还没写'][i], i === 2 ? 'dim' : 'a', { ...W, wait: i * 250 })) } },
    { say: '[ok:业务系统]这样做，行得通。', en: 'practical for [ok:business systems]', draw: vote([['点餐、报名、卖票的系统', true], ['控制火车的系统', false], ['五个团队合做的系统', false]]) },
    { say: '麻烦一：[bad:交付前要先分析]的关键系统。', en: 'needs [bad:pre-delivery analysis]', draw: { a: tile(14, 104, 100, 88, '火车刹车\n系统', 'bad', W), g: arrow(118, 148, 134, 148, 'dim'), b: tile(140, 104, 100, 88, '先证明\n不会出事', 'l', W), ga: arrow(244, 148, 260, 148, 'dim'), c: tile(264, 104, 88, 88, '才能\n交出去', '', W), t: label(190, 226, '要有很细的需求才查得了', 'l', BIG) } },
    { say: '麻烦二：[bad:几个团队]一起做。', en: 'developed by [bad:several teams]', draw: { ...each('u', seq(3), i => disc(66 + i * 114, 100, 38, ['槟城队', '怡保队', '新山队'][i], '')), ...each('g', seq(2), i => line(108 + i * 114, 100, 138 + i * 114, 100, 'bad')), t: label(180, 180, '不坐在一起，问不到', 'bad', BIG), t2: label(180, 214, '所以要写清楚', 'l', BIG) } },
  ],
  after: 1, at: { 'q10.0': 0, 'q10.1': 3 },
};

export const n11 = {
  cover: [2, '6 24 348 248'],
  frames: [
    { say: '功能的[a:用户需求]：[a:粗]一点可以。', en: 'functional [a:user] requirement: **high-level**', draw: { u: disc(60, 148, 38, 'Siti', ''), q: tile(114, 112, 232, 72, '学生能找到想吃的菜', 'a', BIG) } },
    { say: '功能的[b:系统需求]：要[b:写细]。', en: 'functional [b:system] requirement: **in detail**', draw: { p: box(14, 40, 332, 212, '同一个功能', 'b'), ...each('k', seq(3), i => tile(30, 74 + i * 56, 300, 46, ['打两个字，就开始找', '找菜名，也找材料', '没有找到，就列出相近的'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '两个问题分开看：写[l:什么]，写给[l:谁]。', en: '**what** it states vs **who** reads it', draw: { h0: label(130, 58, '用户需求', 'a', BIG), h1: label(272, 58, '系统需求', 'b', BIG), t0: text(8, 112, '功能', '', BIG), t1: text(8, 188, '非功能', '', BIG), a: tile(64, 76, 132, 64, '能找到菜', 'a', W), b: tile(206, 76, 140, 64, '打两个字就开始找', 'b', W), c: tile(64, 152, 132, 64, '要很快', 'a', W), d: tile(206, 152, 140, 64, '1 秒内列出来', 'b', W), t: label(180, 250, '每一格都有', 'l', BIG) } },
    { say: '写什么，看 3 样。', en: 'type of **software**, **users**, type of **system**', draw: { ...item(0, '哪一种软件', 'type of software', 'a', { y: 70 }), ...item(1, '谁会用', 'expected users', 'b', { y: 146 }), ...item(2, '用在什么系统上', 'type of system', 'ok', { y: 222 }) } },
    { say: 'Mentcare 的 3 个例子。', en: '**search**, **daily list**, **identify**', draw: list([['在所有诊所里查预约\nsearch', 'a'], ['每天每个诊所，出一份病人名单\ndaily list', 'b'], ['每个职员有自己的 8 位编号\nuniquely identified', 'ok']], 56, 40, 74) },
  ],
  after: 2, at: { q13: 0 },
};

export const n12 = {
  cover: [1, '2 20 356 230'],
  frames: [
    { say: '一句话：“[l:删掉]旧的菜单”。', en: 'one requirement: [l:“delete old menus”]', draw: { q: tile(70, 110, 220, 76, '系统要能删掉旧的菜单', 'l', BIG) } },
    { say: '[a:用户]想的和[b:开发者]想的，不一样。', en: '**interpreted in different ways**', draw: { q: tile(100, 28, 160, 44, '删掉旧的菜单', 'l', BIG), a: disc(70, 124, 34, 'Siti', 'a'), b: disc(290, 124, 34, 'Raj', 'b'), at: tile(8, 178, 160, 64, '学生看不到就行\n以后还要查', 'a', W), bt: tile(192, 178, 160, 64, '从数据库里\n永远删掉', 'b', { ...W, wait: 300 }) } },
    { say: '结果：做出来[bad:不是]客户要的。', en: 'problems **arise**', draw: { u: disc(62, 148, 40, 'Siti', 'bad'), q: tile(120, 104, 226, 88, '“去年的菜单呢？\n我还要拿来比较！”', 'bad', W) } },
    { say: '写[ok:准]了，就只有一种读法。', en: 'state it [ok:precisely]', draw: { a: tile(14, 50, 332, 50, '删掉旧的菜单', 'dim', BIG), g: arrow(180, 104, 180, 128, 'ok'), b: tile(14, 134, 332, 72, '超过 30 天的菜单不再给学生看，\n资料保留两年', 'ok', W), t: label(180, 240, 'ambiguous → precise', 'ok') } },
    { say: 'Mentcare 的例子：“搜索”两种读法。', en: 'the term **“search”**', draw: { ...pair('用户', '开发者', 'a', 'b', { y: 40, h: 212 }), a: tile(24, 90, 134, 110, '一次找\n所有诊所', 'a', BIG), b: tile(202, 78, 134, 54, '先选一家诊所', 'b', W), g: arrow(269, 136, 269, 156, 'b'), b2: tile(202, 160, 134, 54, '再在里面找', 'b', W) } },
  ],
  after: 1, at: { 'q14.0': 1, 'q14.1': 3, q15: 1 },
};

export const n13 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '[a:完整]：该写的[a:都写了]，没有漏。', en: '[a:complete]: **all the facilities** required', draw: { t0: label(90, 48, '客户要的', '', BIG), t1: label(270, 48, '文档里写的', 'a', BIG), ...each('k', seq(3), i => tile(20, 66 + i * 60, 140, 48, ['看菜单', '订位子', '领优惠券'][i], '', BIG)), ...each('v', seq(3), i => tile(200, 66 + i * 60, 140, 48, i < 2 ? ['看菜单', '订位子'][i] : '漏了', i < 2 ? 'a' : 'bad', i < 2 ? BIG : DASH)), ...each('g', seq(3), i => arrow(164, 90 + i * 60, 196, 90 + i * 60, 'dim')) } },
    { say: '[b:一致]：前后[b:不打架]。', en: '[b:consistent]: **no conflicts or contradictions**', draw: { a: tile(14, 90, 150, 90, '第 3 页：\n学生不能带走', 'b', W), b: tile(196, 90, 150, 90, '第 8 页：\n每单送一个\n外带盒', 'b', W), x: label(180, 142, '✕', 'bad', BIG), t: label(180, 222, '两页打架了', 'bad', BIG) } },
    { say: '一个看[a:漏]，一个看[b:打架]。', en: '[a:missing] vs [b:conflicting]', draw: cue([['something is\nmissing', '不完整', 'incomplete', 'a'], ['two pages say\ndifferent things', '不一致', 'inconsistent', 'b']], { w: 134 }) },
    { say: '[ok:原则上]，两样都要。', en: '[ok:in principle]: both', draw: { ...each('k', seq(2), i => tile(40, 70 + i * 86, 200, 64, ['完整  complete', '一致  consistent'][i], ['a', 'b'][i], W)), ...each('m', seq(2), i => label(290, 108 + i * 86, '✓', 'ok', BIG)) } },
    { say: '[bad:实际上]做不到：系统和环境太[bad:复杂]。', en: '[bad:in practice]: impossible, because of **complexity**', draw: { ...each('u', seq(8), i => disc(52 + (i % 4) * 85, 80 + Math.floor(i / 4) * 116, 28, ['学生', '厨师', '家长', '银行', '学校', '卫生局', 'Raj', 'Siti'][i], '', { wait: i * 60 })), ...each('g', seq(5), i => line([80, 165, 250, 52, 222][i], [90, 90, 90, 110, 110][i], [114, 198, 280, 212, 222][i], [186, 186, 186, 166, 166][i], 'bad')), t: label(180, 264, '人这么多，总有漏的、打架的', 'bad', BIG) } },
  ],
  after: 2, at: { 'q16.0': 1, 'q16.1': 0, 'q16.2': 4 },
};

export const n14 = {
  cover: [4, '6 24 348 248'],
  frames: [
    { say: '它说[a:系统的性质]：可靠、反应快、装得下。', en: '[a:system properties]', draw: list([['可靠性  reliability', 'a'], ['反应时间  response time', 'a'], ['存储空间  storage', 'a']], 52, 50, 68) },
    { say: '也说[b:限制]：设备做得到什么、数据怎么表示。', en: '[b:constraints]: device capability, representations', draw: { a: tile(14, 100, 150, 90, '厨房的打印机\n一行只印 20 个字', 'b', W), b: tile(196, 100, 150, 90, '日期都写成\n2026-12-24', 'b', { ...W, wait: 300 }) } },
    { say: '[l:过程需求]也算：规定[l:怎么开发]。', en: '[l:process requirements]: **IDE, language, method**', draw: { u: disc(60, 148, 38, 'Siti', ''), g: arrow(102, 148, 136, 148, 'l'), ...each('k', seq(3), i => tile(144, 54 + i * 68, 202, 52, ['一定要用 Eclipse\nIDE', '一定要用 Python\nprogramming language', '一定要结对编程\ndevelopment method'][i], 'l', { ...W, wait: i * 200 })) } },
    { say: '功能都有，可是[bad:慢到不能用]：等于没有。', en: 'if not met, the system may be [bad:useless]', draw: { ...each('k', seq(4), i => tile(14 + i * 85, 50, 76, 48, ['菜单 ✓', '点餐 ✓', '付款 ✓', '取餐 ✓'][i], 'ok', W)), b: tile(14, 140, 331, 56, '每按一下，等 5 分钟', 'bad', W), t: label(180, 236, '没有人会用', 'bad', BIG) } },
    { say: '所以它[bad:可能更关键]。', en: 'may be [bad:more critical]', draw: { a: tile(14, 70, 158, 70, '少一个小功能', 'a', BIG), at: label(93, 166, '还能绕过去', 'a', BIG), b: tile(188, 70, 158, 70, '整个系统太慢', 'bad', BIG), bt: label(267, 166, '全部没法用', 'bad', BIG), ax: label(93, 200, 'functional', 'a'), bx: label(267, 200, 'non-functional', 'bad') } },
    { say: '规定[l:开发方法]，算哪一种？', en: 'a given **development method**', draw: vote([['非功能：过程需求\nprocess requirement', true], ['领域需求\ndomain requirement', false], ['功能需求\nfunctional requirement', false]]) },
  ],
  after: 4, at: { 'q17.0': 5, 'q17.1': 3 },
};

export const n15 = {
  cover: [1, '6 34 348 222'],
  frames: [
    { say: '部件一直[bad:来回传话]，就很慢。', en: 'too much **communication** between components', draw: { ...each('k', seq(4), i => tile([20, 250, 20, 250][i], [50, 50, 190, 190][i], 90, 56, ['菜单', '订单', '付款', '厨房'][i], '', BIG)), a: arrow(114, 72, 246, 72, 'bad'), b: arrow(246, 86, 114, 86, 'bad'), c: arrow(114, 212, 246, 212, 'bad'), d: arrow(246, 226, 114, 226, 'bad'), e: arrow(65, 110, 65, 186, 'bad'), f: arrow(295, 186, 295, 110, 'bad'), t: label(180, 154, '一单传 6 次', 'bad', BIG) } },
    { say: '想快，就要[ok:重新安排整个架构]。', en: 'affects the [ok:overall architecture]', draw: { p: box(30, 50, 180, 190, '放在一起', 'ok'), ...each('k', seq(3), i => tile(48, 84 + i * 50, 144, 40, ['菜单', '订单', '付款'][i], 'ok', BIG)), g: arrow(216, 146, 248, 146, 'ok'), b: tile(256, 114, 90, 64, '厨房', '', BIG), t: label(302, 214, '只传 1 次', 'ok', BIG) } },
    { say: '一条[b:非功能]需求，会带出几条[a:功能]需求。', en: 'one [b:non-functional] → several [a:functional]', draw: { a: tile(8, 116, 120, 64, '断电也不能\n丢订单', 'b', W), ...each('g', seq(3), i => arrow(132, 148, 176, 78 + i * 70, 'dim')), ...each('k', seq(3), i => tile(182, 52 + i * 70, 164, 52, ['每分钟自动存一次', '开机时找回没做完的', '断电时提醒 Siti'][i], 'a', { ...W, wait: i * 250 })) } },
    { say: '它还会[bad:限制]原来的需求。', en: 'may [bad:restrict] existing requirements', draw: { a: tile(14, 70, 332, 50, '原来：点餐以后马上显示“成功”', '', W), g: arrow(180, 124, 180, 152, 'bad'), b: tile(14, 160, 332, 50, '现在：要先存好，才能显示“成功”', 'bad', W) } },
    { say: '影响的是[ok:整体]，不只是[bad:一个部件]。', en: '[ok:overall architecture], not only one component', draw: vote([['整体架构\noverall architecture', true], ['只有一个部件\nan individual component', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 1, at: { 'q18.0': 4, 'q18.1': 2 },
};

export const n17 = {
  cover: [3, '6 24 348 248'],
  frames: [
    { say: '[a:产品]：诊所上班的时间，系统[a:都能用]。', en: '[a:product]: available during **working hours**', draw: { ...each('k', seq(5), i => tile(14 + i * 67, 80, 62, 90, `${['周一', '周二', '周三', '周四', '周五'][i]}\n\n8:30\n到\n17:30`, 'a', { ...W, wait: i * 100 })), t: label(180, 206, '一天最多停 5 秒', 'a', BIG), t2: label(180, 236, '讲系统怎么表现', '', BIG) } },
    { say: '[b:组织]：用[b:机构自己的证件]登录。', en: '[b:organizational]: use an **identity card**', draw: { u: disc(60, 148, 38, '护士', ''), g: arrow(102, 148, 130, 148, 'b'), c: tile(136, 112, 100, 72, '机构的\n证件', 'b', W), ga: arrow(240, 148, 256, 148, 'b'), s: tile(262, 112, 90, 72, '系统', '', BIG), t: label(180, 226, '机构自己的规定', 'b', BIG) } },
    { say: '[ok:外部]：照一份[ok:医疗标准]来保密。', en: '[ok:external]: **privacy** rules in a health standard', draw: { a: tile(100, 36, 160, 56, '国家的医疗标准', 'ok', W), g: arrow(180, 96, 180, 132, 'ok'), s: tile(100, 138, 160, 64, 'Mentcare', '', BIG), t: label(180, 238, '规矩从外面来', 'ok', BIG) } },
    { say: '三条放一起，看[l:从哪来]。', en: 'look at the **source** of the rule', draw: { ...each('q', seq(3), i => tile(8, 48 + i * 72, 190, 56, ['上班时间都能用', '用机构的证件登录', '照医疗标准保密'][i], '', W)), ...each('g', seq(3), i => arrow(202, 76 + i * 72, 220, 76 + i * 72, 'dim')), ...each('v', seq(3), i => tile(226, 48 + i * 72, 126, 56, ['系统自己\nproduct', '机构\norganizational', '外面\nexternal'][i], ['a', 'b', 'ok'][i], { ...W, wait: i * 200 })) } },
    { say: '看到 [ok:as set out in]，多半是外部。', en: '[ok:as set out in] a law or standard', draw: { q: tile(14, 100, 332, 60, '… as set out in the Food Act', 'ok', W), g: arrow(180, 166, 180, 196, 'ok'), v: tile(100, 202, 160, 46, 'external', 'ok', W), t: label(180, 72, '“照……里写的”', 'ok', BIG) } },
  ],
  after: 3, at: { q22: 1 },
};

export const n19 = {
  cover: [5, '6 14 348 264'],
  frames: [
    { say: '[a:速度]：每秒处理几笔，反应要几秒。', en: '[a:speed]: **transactions/second**, **response time**', draw: { ...each('k', seq(6), i => tile(14 + i * 56, 90, 50, 50, `单 ${i + 1}`, 'a', { ...W, wait: i * 120 })), l: line(14, 164, 344, 164, 'dim'), t: label(180, 196, '1 秒 6 笔', 'a', BIG) } },
    { say: '[a:大小]：占多少 MB。[b:好用]：训练多久才会。', en: '[a:size]: **Mbytes**; [b:ease of use]: **training time**', draw: { ...pair('大小', '好用', 'a', 'b', { y: 50, h: 190 }), a: tile(34, 116, 114, 60, '48 MB', 'a', BIG), b: tile(204, 92, 130, 50, '训练 40 分钟', 'b', W), b2: tile(204, 160, 130, 50, '3 页帮助', 'b', W) } },
    { say: '[ok:可靠]：平均[ok:多久坏一次]。', en: '[ok:reliability]: **mean time to failure**', draw: { l: line(14, 150, 346, 150, 'dim'), ...each('x', seq(3), i => label([90, 210, 320][i], 156, '✕', 'bad', { ...BIG, wait: i * 200 })), ...each('g', seq(2), i => arrow([102, 222][i], 126, [198, 308][i], 126, 'ok')), ...each('t', seq(2), i => label([150, 265][i], 108, ['30 天', '28 天'][i], 'ok', BIG)), t9: label(180, 210, '两次坏掉中间，隔多久', 'ok', BIG) } },
    { say: '[l:健壮]：坏了以后，[l:多久能恢复]。', en: '[l:robustness]: **time to restart** after failure', draw: { a: tile(14, 116, 90, 64, '在跑', 'ok', BIG), x: tile(112, 116, 136, 64, '坏了 ✕', 'bad', BIG), b: tile(256, 116, 90, 64, '又在跑', 'ok', BIG), g: arrow(114, 204, 246, 204, 'l'), t: label(180, 232, '2 分钟', 'l', BIG) } },
    { say: '[b:可移植]：能在[b:几种系统]上跑。', en: '[b:portability]: number of **target systems**', draw: { m: tile(120, 44, 120, 56, '点餐系统', 'b', BIG), ...each('g', seq(3), i => arrow(180, 104, 66 + i * 114, 154, 'dim')), ...each('k', seq(3), i => tile(14 + i * 114, 160, 104, 60, ['Android', 'iPhone', 'Windows'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '6 种性质，6 种量法。', en: 'six **properties** and their **measures**', draw: { ...each('q', seq(6), i => tile(8, 20 + i * 43, 130, 36, ['速度  speed', '大小  size', '好用  ease of use', '可靠  reliability', '健壮  robustness', '可移植  portability'][i], ['a', 'a', 'b', 'ok', 'l', 'b'][i], W)), ...each('g', seq(6), i => arrow(142, 38 + i * 43, 158, 38 + i * 43, 'dim')), ...each('v', seq(6), i => tile(164, 20 + i * 43, 188, 36, ['每秒几笔、反应时间', '多少 MB', '训练多久', '多久坏一次', '坏了多久恢复', '几种系统'][i], '', W)) } },
    { say: '最容易混的两个。', en: '[ok:reliability] vs [l:robustness]', draw: cue([['time TO failure', '可靠性', 'reliability', 'ok'], ['time to restart\nAFTER failure', '健壮性', 'robustness', 'l']], { w: 130 }) },
  ],
  after: 5, at: { 'q25.0': 2, 'q25.1': 1 },
};

// ---- 螺旋图：3 块扇区，顺时针往外转 ----
const CX = 124, CY = 146, AT = p => { const r = 8 + p * 0.1, a = (150 + p) * Math.PI / 180; return [CX + r * Math.cos(a), CY + r * Math.sin(a)].map(v => Math.round(v * 10) / 10); };
const spiral = p => poly(0, 0, seq(Math.round(p / 5) + 1).map(i => AT(i * 5)), 'l', { open: true, cls: 'open' });
const NODE = [120, 240, 360, 480, 600, 720, 840, 960].map(AT);
const sector = on => ({ ...each('s', seq(3), i => line(CX, CY, CX + Math.round(116 * Math.cos([210, 330, 90][i] * Math.PI / 180)), CY + Math.round(116 * Math.sin([210, 330, 90][i] * Math.PI / 180)), 'dim')), sa: label(CX, 20, 'Specification', on.includes(0) ? 'a' : 'dim'), sb: label(48, 286, 'Elicitation', on.includes(1) ? 'b' : 'dim'), sc: label(206, 286, 'Validation', on.includes(2) ? 'ok' : 'dim') });
const TN = i => ['a', 'ok', 'b'][i % 3];
const node = (n, on) => each('d', seq(n), i => disc(...NODE[i], 11, `${i + 1}`, on.includes(i) ? TN(i) : 'dim'));
const names = rows => each('r', seq(rows.length), i => tile(238, 48 + i * 74, 116, 62, rows[i][0], rows[i][1], { ...W, wait: i * 250 }));
export const n21 = {
  cover: [3, '0 6 360 288'],
  frames: [
    { say: '分 3 块：[a:写下来]、[b:问出来]、[ok:查对不对]。', en: '[a:specification], [b:elicitation], [ok:validation]', draw: { ...sector([0, 1, 2]), c: disc(CX, CY, 20, 'Start', 'l'), ...names([['上面：写下来\nspecification', 'a'], ['左下：问出来\nelicitation', 'b'], ['右下：查一查\nvalidation', 'ok']]) } },
    { say: '第 1 圈：写[a:业务需求]，再做[ok:可行性研究]。', en: '1 [a:business requirements], 2 [ok:feasibility study]', draw: { ...sector([0, 2]), sp: spiral(255), ...node(2, [0, 1]), ...names([['1 业务需求\nBusiness\nrequirements', 'a'], ['2 可行性研究\nFeasibility\nstudy', 'ok']]) } },
    { say: '第 2 圈：问[b:用户需求]，写下来，做[ok:原型]试。', en: '3 [b:elicit], 4 [a:specify], 5 [ok:prototyping]', draw: { ...sector([0, 1, 2]), sp: spiral(615), ...node(5, [2, 3, 4]), ...names([['3 问用户需求\nUser req.\nelicitation', 'b'], ['4 写用户需求\nUser req.\nspecification', 'a'], ['5 做原型\nPrototyping', 'ok']]) } },
    { say: '第 3 圈：换成[b:系统需求]，问、写、[ok:审查]。', en: '6 [b:elicit], 7 [a:specify], 8 [ok:reviews]', draw: { ...sector([0, 1, 2]), sp: spiral(975), ...node(8, [5, 6, 7]), ...names([['6 问系统需求\nSystem req.\nelicitation', 'b'], ['7 写系统需求\nSpecification\nand modeling', 'a'], ['8 审查\nReviews', 'ok']]) } },
    { say: '最后从下面出来：[l:系统需求文档]。', en: 'exit: [l:system requirements document]', draw: { ...sector([]), sp: spiral(1020), ...node(8, []), o: tile(238, 196, 116, 76, '系统需求文档\nSystem\nrequirements\ndocument', 'l', W), g: arrow(130, 258, 234, 244, 'l') } },
    { say: '一圈比一圈细：[a:业务] → [a:用户] → [a:系统]。', en: '[a:business → user → system]', draw: { ...each('t', seq(3), i => tile(6, 40 + i * 78, 104, 62, ['写下来\nspecification', '问出来\nelicitation', '查对不对\nvalidation'][i], ['a', 'b', 'ok'][i], W)), ...each('x', seq(3), i => tile(118 + i * 79, 40, 74, 62, ['业务\nbusiness', '用户\nuser', '系统\nsystem'][i], 'a', W)), ...each('y', seq(2), i => tile(197 + i * 79, 118, 74, 62, ['用户\nuser', '系统\nsystem'][i], 'b', W)), ...each('z', seq(3), i => tile(118 + i * 79, 196, 74, 62, ['可行性\nstudy', '原型\nprototype', '审查\nreviews'][i], 'ok', W)), ...each('n', seq(3), i => label(155 + i * 79, 28, `第 ${i + 1} 圈`, 'dim')) } },
  ],
  after: 5, at: { 'q28.0': 4, 'q28.1': 0, 'q28.2': 5 },
};
