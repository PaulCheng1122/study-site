// 第 6 章 ②：5 种架构模式、应用架构、事务处理、语言处理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, item, vote, act, acts } from './parts.js';
const DASH = { cls: 'word dash' };
const round = fs => fs.map(f => ({ ...f, draw: acts(f.draw) })); // act() 写的框换成圆角
const list = (rows, h = 42, top = 28, gap = 50) => each('k', seq(rows.length), i => tile(30, top + i * gap, 300, h, rows[i][0], rows[i][1], { ...W, wait: i * 150 }));
// 双向箭头
const both = (p, x, y, x2, y2, tone = 'dim') => ({ [`${p}x`]: arrow((x + x2) / 2, (y + y2) / 2, x2, y2, tone), [`${p}y`]: arrow((x + x2) / 2, (y + y2) / 2, x, y, tone) });

// ---- MVC ----
export const n01 = {
  cover: [3, '6 30 348 236'],
  frames: [
    { say: '[a:Model]：管[a:数据]。', en: '[a:Model]: the **system data**', draw: { m: tile(100, 100, 160, 96, 'Model\n\n鸡饭：剩 12 份', 'a', W), t: label(180, 228, '不管好不好看，只管对不对', 'a', BIG) } },
    { say: '[b:View]：管[b:怎么显示]。同一份数据，几个样子。', en: '[b:View]: how data is **presented**', draw: { m: tile(130, 196, 100, 50, '剩 12 份', 'a', BIG), ...each('g', seq(3), i => arrow(180, 192, 66 + i * 114, 132, 'dim')), ...each('k', seq(3), i => tile(14 + i * 114, 54, 104, 74, ['View\n12', 'View\n■■■□□', 'View\n“快卖完了”'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '[ok:Controller]：管用户的[ok:操作]，再告诉另外两个。', en: '[ok:Controller]: **user interaction**', draw: { u: disc(48, 146, 32, 'Siti', ''), g: arrow(84, 146, 116, 146, 'ok'), t: label(100, 128, '点', 'ok', BIG), c: tile(122, 112, 106, 68, 'Controller', 'ok', W), g1: arrow(230, 130, 262, 88, 'dim'), g2: arrow(230, 162, 262, 206, 'dim'), v: tile(262, 54, 88, 56, 'View\n换画面', 'b', W), m: tile(262, 184, 88, 56, 'Model\n改数据', 'a', W) } },
    { say: '三个放一起。', en: 'Model, View, Controller', draw: { ...each('k', seq(3), i => tile(14, 40 + i * 78, 110, 62, ['Model', 'View', 'Controller'][i], ['a', 'b', 'ok'][i], W)), ...each('v', seq(3), i => tile(132, 40 + i * 78, 214, 62, ['数据\nsystem data', '显示\npresentation', '操作\nuser interaction'][i], ['a', 'b', 'ok'][i], { ...W, wait: i * 200 })) } },
    { say: '好处：改[b:显示]，不用动[a:数据]。', en: 'pro: they change **independently**', draw: { m: tile(110, 170, 140, 60, 'Model 不动', 'a', W), v: tile(24, 60, 130, 56, '旧的 View', 'dim', DASH), v1: tile(206, 60, 130, 56, '新的 View', 'b', { ...W, wait: 300 }), g: arrow(220, 166, 262, 120, 'b'), t: label(180, 262, '以后要什么样子，现在不用知道', 'ok', BIG) } },
    { say: '坏处：东西很[bad:简单]时，反而多写代码。', en: 'con: extra **code** for simple data', draw: { a: tile(14, 90, 150, 100, '只显示\n今天几号', '', BIG), g: arrow(168, 140, 192, 140, 'bad'), ...each('k', seq(3), i => tile(200, 62 + i * 56, 146, 46, ['Model', 'View', 'Controller'][i], 'bad', { ...W, wait: i * 150 })), t: label(273, 252, '不值得', 'bad', BIG) } },
  ],
  after: 3, at: { 'q01.0': 2, 'q01.1': 4, 'q01.2': 5, q02: 0 },
};

// ---- 分层架构 ----
const L3 = ['画面', '点餐的规则', '数据库'];
export const n03 = {
  cover: [0, '56 40 248 206'],
  frames: [
    { say: '一层一层，每层给[a:上面]那层服务。', en: 'services to the [a:layer above]', draw: { ...each('k', seq(3), i => tile(70, 50 + i * 74, 220, 46, L3[i], ['a', 'b', 'ok'][i], BIG)), ...each('g', seq(2), i => arrow(180, 122 + i * 74, 180, 98 + i * 74, 'dim')), t: text(192, 112, '服务', 'dim'), t1: text(192, 186, '服务', 'dim') } },
    { say: '好处：[ok:接口]不变，就能[ok:换掉整层]。', en: 'pro: **replace** a layer, same [ok:interface]', draw: { ...each('k', seq(2), i => tile(70, 50 + i * 74, 220, 46, L3[i], '', BIG)), l: line(20, 185, 304, 185, 'ok'), t: text(310, 185, '接口', 'ok'), a: tile(20, 200, 150, 50, '旧数据库 ✕', 'dim', DASH), b: tile(190, 200, 150, 50, '新数据库 ✓', 'ok', { ...W, wait: 300 }) } },
    { say: '什么时候用：在旧的[b:上面加]、[b:几个团队]、[b:几道安全]。', en: 'when: on top of, **several teams**, multi-level **security**', draw: list([['在旧系统上面加  on top of existing systems', 'b'], ['三个团队，各做一层  several teams', 'b'], ['要几道安全  multi-level security', 'b']], 52, 44, 74) },
    { say: '坏处：一个请求，[bad:每层]都要处理，会慢。', en: 'con: [bad:performance]', draw: { ...each('k', seq(4), i => tile(90, 34 + i * 58, 180, 44, ['画面', '登录', '规则', '数据库'][i], '', BIG)), ...each('g', seq(3), i => arrow(150, 80 + i * 58, 150, 90 + i * 58, 'bad')), ...each('t', seq(4), i => text(286, 62 + i * 58, '1 秒', 'bad', BIG)), t9: label(180, 278, '一共 4 秒', 'bad', BIG) } },
    { say: '还有：层和层，很难[bad:分得干净]。', en: 'con: a **clean separation** is difficult', draw: { ...each('k', seq(3), i => tile(70, 50 + i * 74, 200, 46, L3[i], '', BIG)), l0: line(272, 73, 316, 73, 'bad'), l1: line(316, 73, 316, 221, 'bad'), l2: arrow(316, 221, 274, 221, 'bad'), t: label(180, 272, '画面跳过中间，直接找数据库', 'bad', BIG) } },
    { say: '看词认。', en: 'match the **words**', draw: vote([['给上面那层服务', true], ['给下面那层服务', false], ['换一层，接口不变', true]]) },
  ],
  after: 0, at: { 'q04.0': 0, 'q04.1': 1, 'q04.2': 3 },
};

// ---- 仓库 ----
const IDE = [['Design\ntranslator', 2, 122, 86], ['UML\neditors', 96, 32, 80], ['Code\ngenerators', 186, 32, 80], ['Java\neditor', 280, 62, 76], ['Python\neditor', 280, 178, 76], ['Report\ngenerator', 186, 212, 80], ['Design\nanalyzer', 96, 212, 80]];
const ide = (on, center) => ({ m: tile(112, 122, 140, 48, 'Project repository', center, W), ...each('k', seq(7), i => tile(IDE[i][1], IDE[i][2], IDE[i][3], 46, IDE[i][0], on, W)), ...both('a', 90, 146, 110, 146), ...both('b', 136, 80, 136, 120), ...both('c', 226, 80, 226, 120), ...both('d', 254, 134, 278, 104), ...both('e', 254, 158, 278, 186), ...both('f', 226, 172, 226, 210), ...both('g', 136, 172, 136, 210) });
export const n06 = {
  cover: [2, '0 24 360 240'],
  frames: [
    { say: '数据全放[l:中间]。部件[bad:不直接]来往。', en: '[l:central repository]; not directly', draw: { m: tile(120, 110, 120, 70, '仓库', 'l', BIG), a: tile(14, 40, 100, 50, '点餐', '', BIG), b: tile(246, 40, 100, 50, '报表', '', BIG), l: line(114, 65, 246, 65, 'bad', { cls: 'dash' }), x: label(180, 58, '✕', 'bad', BIG), g: arrow(90, 92, 130, 114, 'l'), ga: arrow(230, 114, 270, 92, 'l'), t: label(180, 222, '点餐放进去，报表再去拿', 'l', BIG) } },
    { say: '例子：写程序的 IDE，工具围着[l:项目仓库]。', en: 'an IDE: tools around a [l:project repository]', draw: ide('dim', 'l') },
    { say: '7 种工具，全部[a:双向]连着中间。图齐了。', en: 'UML editors, code generators, analyzers…', draw: ide('a', 'l') },
    { say: '好处：部件[ok:互相独立]，备份一次就好。', en: 'pro: [ok:independent], managed **consistently**', draw: vote([['换掉报表，点餐不用动', true], ['只备份中间，就全备份了', true], ['点餐要知道报表在哪', false]]) },
    { say: '坏处：仓库一坏，[bad:全部都停]。', en: 'con: [bad:single point of failure]', draw: { m: tile(120, 116, 120, 64, '仓库 ✕', 'bad', BIG), ...each('k', seq(4), i => tile([10, 250, 10, 250][i], [40, 40, 210, 210][i], 100, 48, ['点餐 停', '报表 停', '付款 停', '厨房 停'][i], 'bad', { ...W, wait: 200 + i * 150 })), ...each('g', seq(4), i => line([110, 250, 110, 250][i], [84, 84, 212, 212][i], [136, 224, 136, 224][i], [114, 114, 182, 182][i], 'dim')) } },
    { say: '什么时候用：数据[b:很多]，存[b:很久]。', en: 'when: [b:large volumes], a [b:long time]', draw: cue([['large volumes,\nlong time', '适合仓库', 'repository', 'b'], ['only through\nthe centre', '仓库', 'repository', 'l'], ['fails → all stop', '单点故障', 'single point of failure', 'bad']], { w: 120 }) },
  ],
  after: 2, at: { 'q07.0': 0, 'q07.1': 4, 'q07.2': 5 },
};

// ---- 客户端–服务器 ----
const SV = ['Catalog\nserver', 'Video\nserver', 'Picture\nserver', 'Web\nserver'];
const film = (c, n, s) => ({ ...each('c', seq(4), i => act(8 + i * 88, 34, 80, 36, `Client ${i + 1}`, c)), n: tile(8, 112, 344, 34, 'Internet', n, W), ...each('s', seq(4), i => act(8 + i * 88, 188, 80, 62, SV[i], s)), ...Object.assign({}, ...seq(4).map(i => ({ ...both(`u${i}`, 48 + i * 88, 72, 48 + i * 88, 110), ...both(`d${i}`, 48 + i * 88, 148, 48 + i * 88, 186) }))) });
export const n07 = {
  cover: [2, '2 24 356 234'],
  frames: round([
    { say: '[ok:服务器]：一台台独立的，[ok:各给一种服务]。', en: '[ok:stand-alone servers]: **specific services**', draw: film('dim', 'dim', 'ok') },
    { say: '[a:客户端]：来用服务的。', en: '[a:clients] call on these services', draw: film('a', 'dim', 'dim') },
    { say: '中间是[l:网络]。3 样齐了：影片图书馆的例子。', en: 'a [l:network] connects them', draw: film('a', 'l', 'ok') },
    { say: '好处：中午忙，[ok:多加几台]；闲了再收。', en: 'pro: servers can be **replicated** (variable load)', draw: { t0: text(14, 82, '早上', '', BIG), a: tile(70, 58, 60, 44, '点餐 1', 'ok', W), t1: text(14, 182, '中午', 'bad', BIG), ...each('k', seq(4), i => tile(70 + i * 70, 158, 62, 44, `点餐 ${i + 1}`, 'ok', { ...W, wait: i * 200 })), t2: label(180, 242, 'load is variable', 'ok') } },
    { say: '坏处：看[bad:网络]，也会被[bad:攻击]。', en: 'con: **unpredictable**; denial of service [bad:attacks]', draw: { c: tile(14, 112, 90, 66, '手机', '', BIG), n: tile(134, 112, 92, 66, '网络塞了', 'bad', W), s: tile(256, 112, 90, 66, '服务器', 'ok', BIG), g: arrow(106, 145, 132, 145, 'dim'), ga: arrow(228, 145, 254, 145, 'dim'), ...each('x', seq(3), i => arrow(270 + i * 32, 60, 278 + i * 22, 108, 'bad', { wait: i * 150 })), t: label(300, 46, '一直来骚扰', 'bad', BIG), t1: label(180, 222, '服务器没坏，也用不到', 'bad', BIG) } },
    { say: '在[l:一台]电脑上，也做得到。', en: 'can run on a [l:single computer]', draw: { p: box(40, 40, 280, 200, '一台电脑', 'l'), a: act(60, 80, 100, 50, 'Client', 'a'), b: act(200, 80, 100, 50, 'Server', 'ok'), ...both('g', 162, 105, 198, 105), t: label(180, 180, '重点：服务和用服务的，分开', 'l', BIG) } },
  ]),
  after: 2, at: { 'q08.0': 2, 'q08.1': 3, 'q08.2': 5, q09: 0 },
};

// ---- 管道和过滤器 ----
export const n08 = {
  cover: [2, '0 60 360 170'],
  frames: round([
    { say: '[a:过滤器]：只做[a:一种转换]。', en: '[a:filter]: **one type of transformation**', draw: { i: tile(20, 116, 80, 60, 'abc', '', W), g: arrow(104, 146, 126, 146, 'dim'), f: act(130, 106, 100, 80, '变大写', 'a'), ga: arrow(234, 146, 256, 146, 'dim'), o: tile(260, 116, 80, 60, 'ABC', 'a', W) } },
    { say: '[b:管道]：把数据送到[b:下一个]。', en: '[b:pipe]: carries data **to the next**', draw: { ...each('k', seq(3), i => act(14 + i * 118, 110, 96, 72, ['去掉重复', '排好次序', '印出来'][i], 'a')), ...each('g', seq(2), i => arrow(112 + i * 118, 146, 130 + i * 118, 146, 'b')), d: disc(121, 122, 8, '', 'b', { from: { x: 20, y: 122 } }) } },
    { say: '例子：处理[ok:发票]。没付的，寄提醒。', en: 'processing [ok:invoices] and payments', draw: { a: act(0, 118, 84, 44, 'Read issued\ninvoices', 'a'), b: act(98, 118, 70, 44, 'Identify\npayments', 'a'), c: act(186, 70, 74, 44, 'Issue\nreceipts', 'ok'), d: act(182, 166, 94, 44, 'Find\npayments due', 'bad'), e: act(290, 158, 70, 60, 'Issue\npayment\nreminder', 'bad'), f: tile(284, 70, 70, 44, 'Receipts', '', W), g0: arrow(86, 140, 96, 140, 'b'), g1: arrow(170, 130, 184, 104, 'b'), g2: arrow(170, 150, 184, 176, 'b'), g3: arrow(262, 92, 282, 92, 'b'), g4: arrow(278, 188, 288, 188, 'b') } },
    { say: '好处：[ok:好懂]、能复用、[ok:加一步很容易]。', en: 'pro: easy to understand, **reuse**, extend', draw: { ...each('k', [0, 1, 3], i => act(10 + i * 88, 110, 76, 66, ['收', '算', '', '印'][i], '')), n: act(186, 110, 76, 66, '打折', 'ok', { wait: 300 }), ...each('g', seq(3), i => arrow(87 + i * 88, 143, 97 + i * 88, 143, 'dim')), t: label(224, 208, '插进来就好', 'ok', BIG) } },
    { say: '坏处：[bad:格式]要先说好，不然接不上。', en: 'con: the [bad:data format] must be agreed', draw: { a: act(20, 104, 120, 76, '过滤器甲', ''), t: label(180, 120, '24/12', 'bad', BIG), g: arrow(144, 142, 216, 142, 'bad'), b: act(220, 104, 120, 76, '过滤器乙', ''), t1: label(280, 212, '“我只认 12-24”', 'bad', W) } },
    { say: '要[bad:来回互动]的，不适合。', en: 'not for [bad:interactive systems]', draw: vote([['月底算电费', true], ['转换照片格式', true], ['边打字边改的画面', false]]) },
  ]),
  after: 2, at: { 'q10.0': 5, 'q10.1': 0, 'q10.2': 4, q11: 1 },
};

// ---- 4 类应用 ----
export const n12 = {
  cover: [4, '6 30 348 236'],
  frames: [
    { say: '[a:数据处理]：[a:成批]算完，中间不用人管。', en: '[a:data processing]: **batches**', draw: { ...each('k', seq(12), i => tile(12 + (i % 4) * 34, 74 + Math.floor(i / 4) * 48, 28, 40, '', 'a', { wait: i * 30 })), g: arrow(154, 142, 184, 142, 'dim'), m: tile(190, 108, 70, 68, '半夜\n自己跑', '', W), ga: arrow(264, 142, 280, 142, 'dim'), o: tile(284, 108, 70, 68, '全部\n算好', 'a', W) } },
    { say: '[b:事务处理]：一个个[b:请求]，查、改数据库。', en: '[b:transaction processing]: requests, **database**', draw: { ...each('u', seq(3), i => disc(40, 74 + i * 72, 28, ['甲', '乙', '丙'][i], '')), ...each('g', seq(3), i => arrow(72, 74 + i * 72, 150, 110 + i * 36, 'b')), m: tile(156, 100, 80, 92, '订位\n系统', 'b', BIG), ...both('h', 238, 146, 268, 146, 'b'), d: tile(272, 110, 80, 72, '数据库', '', BIG) } },
    { say: '[l:事件处理]：看[l:外面发生什么]，再决定。', en: '[l:event processing]: the **environment**', draw: { ...each('q', seq(3), i => tile(14, 52 + i * 68, 120, 50, ['鼠标动了', '温度高了', '有人按门铃'][i], 'l', W)), ...each('g', seq(3), i => arrow(138, 77 + i * 68, 176, 77 + i * 68, 'dim')), ...each('v', seq(3), i => tile(182, 52 + i * 68, 164, 50, ['移动箭头', '开风扇', '亮灯'][i], '', { ...W, wait: i * 200 })) } },
    { say: '[ok:语言处理]：读进一种[ok:语言]，解释它。', en: '[ok:language processing]: a **formal language**', draw: { a: tile(14, 100, 130, 90, 'total = 3 + 4', 'ok', W), g: arrow(148, 145, 178, 145, 'dim'), m: tile(182, 108, 80, 74, '编译器', 'ok', BIG), ga: arrow(264, 145, 280, 145, 'dim'), b: tile(284, 108, 70, 74, '机器\n看得懂的', '', W) } },
    { say: '4 类放一起。', en: 'four **application types**', draw: { ...each('k', seq(4), i => tile(14 + (i % 2) * 172, 40 + Math.floor(i / 2) * 112, 160, 96, ['数据处理\ndata processing\n\n成批', '事务处理\ntransaction processing\n\n请求 + 数据库', '事件处理\nevent processing\n\n外面的事', '语言处理\nlanguage processing\n\n编译器'][i], ['a', 'b', 'l', 'ok'][i], { ...W, wait: i * 200 })) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['batches', '数据处理', 'data processing', 'a'], ['reservation,\nweb shop', '事务处理', 'transaction processing', 'b'], ['environment', '事件处理', 'event processing', 'l'], ['compiler', '语言处理', 'language processing', 'ok']], { w: 112 }) },
  ],
  after: 4, at: { 'q15.0': 0, 'q15.1': 1, 'q15.2': 3 },
};

// ===== 下面是应会的图 =====

const mvc = on => ({ c: tile(10, 40, 122, 74, 'Controller\nmaps user actions\nselects view', on.includes('c') ? 'ok' : '', W), v: tile(228, 40, 122, 74, 'View\nrenders model\nsends user events', on.includes('v') ? 'b' : '', W), m: tile(116, 206, 128, 64, 'Model\napplication state', on.includes('m') ? 'a' : '', W), g1: arrow(134, 60, 226, 60, on.includes(1) ? 'ok' : 'dim'), t1: label(180, 48, 'View selection', on.includes(1) ? 'ok' : 'dim'), g2: arrow(226, 96, 134, 96, on.includes(2) ? 'b' : 'dim'), t2: label(180, 112, 'User events', on.includes(2) ? 'b' : 'dim'), l3: line(56, 116, 56, 238, on.includes(3) ? 'ok' : 'dim'), g3: arrow(56, 238, 113, 238, on.includes(3) ? 'ok' : 'dim'), t3: label(52, 254, 'State change', on.includes(3) ? 'ok' : 'dim'), g4: arrow(236, 204, 250, 117, on.includes(4) ? 'a' : 'dim'), t4: label(168, 166, 'Change notification', on.includes(4) ? 'a' : 'dim'), l5: line(312, 116, 312, 238, on.includes(5) ? 'b' : 'dim'), g5: arrow(312, 238, 247, 238, on.includes(5) ? 'b' : 'dim'), t5: label(312, 254, 'State query', on.includes(5) ? 'b' : 'dim') });
export const n02 = {
  cover: [4, '4 30 352 246'],
  frames: [
    { say: '用户点了一下：View 把[b:操作]交给 Controller。', en: '[b:User events]', draw: mvc(['v', 'c', 2]) },
    { say: 'Controller 去[ok:改] Model，也可以[ok:换画面]。', en: '[ok:State change], [ok:View selection]', draw: mvc(['c', 'm', 1, 3]) },
    { say: 'Model 变了，[a:通知] View。', en: '[a:Change notification]', draw: mvc(['m', 'v', 4]) },
    { say: 'View 自己去[b:问]新的数据，再重画。', en: '[b:State query]', draw: mvc(['v', 'm', 5]) },
    { say: '5 条箭头，图齐了。', en: 'the **organization of MVC**', draw: mvc(['c', 'v', 'm', 1, 2, 3, 4, 5]) },
    { say: '网页程序也一样：[a:数据库]在 Model 里。', en: 'web application: browser on top, **database** in the Model', draw: { b: tile(120, 30, 120, 44, '浏览器 Browser', 'l', W), c: tile(20, 116, 130, 64, 'Controller\n处理请求', 'ok', W), v: tile(210, 116, 130, 64, 'View\n生成网页', 'b', W), m: tile(110, 216, 140, 60, 'Model\n业务规则、数据库', 'a', W), g: arrow(140, 76, 96, 113, 'dim'), ga: arrow(264, 113, 220, 76, 'dim'), gb: arrow(90, 182, 130, 213, 'dim'), gc: arrow(230, 213, 270, 182, 'dim') } },
  ],
  after: 4, at: { q03: 2 },
};

const LY = ['User interface', 'User interface management\nAuthentication and authorization', 'Core business logic / application functionality\nSystem utilities', 'System support (OS, database etc.)'];
const ly = on => ({ ...each('k', seq(4), i => tile(20, 24 + i * 66, 320, 52, LY[i], on.includes(i) ? ['a', 'b', 'l', 'ok'][i] : 'dim', W)) });
export const n04 = {
  cover: [3, '10 14 340 272'],
  frames: [
    { say: '最上面：[a:用户界面]。', en: '[a:User interface]', draw: ly([0]) },
    { say: '第 2 层：[b:管界面、登录、权限]。', en: '[b:Authentication and authorization]', draw: ly([1]) },
    { say: '第 3 层：[l:业务规则]。最下面：[ok:操作系统、数据库]。', en: '[l:Core business logic], [ok:System support]', draw: ly([2, 3]) },
    { say: '4 层齐了。', en: 'a **generic layered architecture**', draw: ly([0, 1, 2, 3]) },
    { say: 'iLearn 也一样，名字换一换。', en: 'the **iLearn** system', draw: { ...each('k', seq(4), i => tile(20, 24 + i * 66, 320, 52, ['Browser-based user interface, app', 'Configuration services\n管群组、身份', 'Application services\n邮件、视频会议、表格', 'Utility services\n登录、存储、搜索'][i], ['a', 'b', 'l', 'ok'][i], W)) } },
  ],
  after: 3, at: { q05: 2 },
};

export const n05 = {
  cover: [2, '6 30 348 236'],
  frames: [
    { say: '办法一：放[l:中间]，大家来拿。', en: '[l:shared data] in a central database', draw: { m: tile(120, 116, 120, 64, '一份名单', 'l', BIG), ...each('k', seq(4), i => tile([10, 250, 10, 250][i], [40, 40, 210, 210][i], 100, 48, ['点餐', '付款', '门禁', '报表'][i], '', BIG)), ...each('g', seq(4), i => line([110, 250, 110, 250][i], [84, 84, 212, 212][i], [140, 220, 140, 220][i], [114, 114, 182, 182][i], 'l')) } },
    { say: '办法二：[b:各存各的]，要用再传过去。', en: '[b:own database], passes data **explicitly**', draw: { ...each('p', seq(3), i => box(14 + i * 116, 70, 100, 130, ['点餐', '付款', '门禁'][i], 'b')), ...each('k', seq(3), i => tile(24 + i * 116, 120, 80, 50, '自己的\n名单', 'b', W)), ...each('g', seq(2), i => arrow(106 + i * 116, 186, 138 + i * 116, 186, 'dim')), t: label(180, 232, '“给你一份”', 'b', BIG) } },
    { say: '两种办法，对着看。', en: '[l:repository] vs [b:own databases]', draw: { ...pair('放中间', '各存各的', 'l', 'b', { y: 40, h: 212 }), a: tile(24, 80, 134, 60, '改一次，大家都看到', 'l', W), a1: tile(24, 160, 134, 60, '很多数据时，有效率', 'l', W), b: tile(202, 80, 134, 60, '不用靠别人', 'b', W), b1: tile(202, 160, 134, 60, '要自己记得传', 'b', W) } },
    { say: '数据[l:很多]要共用，多半选仓库。', en: '[l:large amounts] → repository, **efficient**', draw: vote([['共用很多数据：仓库', true], ['各存各的，也叫仓库', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { q06: 1 },
};

export const n09 = {
  cover: [0, '6 18 348 262'],
  frames: [
    { say: '5 种模式，各有[bad:一个坏处]。', en: 'five **disadvantages**', draw: { ...each('q', seq(5), i => tile(8, 24 + i * 52, 124, 42, ['MVC', 'Layered', 'Repository', 'Client-server', 'Pipe and filter'][i], ['a', 'b', 'l', 'ok', 'a'][i], W)), ...each('g', seq(5), i => arrow(136, 45 + i * 52, 152, 45 + i * 52, 'dim')), ...each('v', seq(5), i => tile(158, 24 + i * 52, 194, 42, ['简单的东西，多写代码', '一层层处理，慢', '一坏全停', '看网络，会被攻击', '格式要先说好'][i], 'bad', { ...W, wait: i * 200 })) } },
    { say: '“一坏就停”出现[bad:两次]，停的范围不同。', en: '[bad:single point of failure] twice', draw: { ...pair('仓库坏了', '一台服务器坏了', 'l', 'ok', { y: 40, h: 212 }), ...each('a', seq(3), i => tile(24, 72 + i * 52, 134, 42, ['点餐 停', '付款 停', '报表 停'][i], 'bad', W)), ...each('b', seq(3), i => tile(202, 72 + i * 52, 134, 42, ['印东西 停', '邮件 ✓', '照片 ✓'][i], i ? 'ok' : 'bad', W)) } },
    { say: '看词认模式。', en: 'match the **words**', draw: cue([['network, attacks', '客户端–服务器', 'client-server', 'ok'], ['format agreed', '管道和过滤器', 'pipe and filter', 'a'], ['additional code', 'MVC', 'simple data', 'b'], ['levels of\nprocessing', '分层', 'layered', 'l']], { w: 124 }) },
    { say: '别对调。', en: 'do not **swap** them', draw: vote([['客户端–服务器：看网络', true], ['管道：一坏全停', false], ['仓库：一坏全停', true]]) },
  ],
  after: 0, at: { q12: 2 },
};

export const n10 = {
  cover: [1, '6 30 348 236'],
  frames: [
    { say: '不同的公司，做的事[a:很像]。', en: 'businesses have [a:much in common]', draw: { ...each('p', seq(3), i => box(14 + i * 114, 40, 104, 212, ['食堂', '书店', '医院'][i], 'a')), ...each('k', seq(9), i => tile(24 + Math.floor(i / 3) * 114, 74 + (i % 3) * 56, 84, 44, ['收钱', '发工资', '订货'][i % 3], '', { ...BIG, wait: i * 50 })) } },
    { say: '所以有[b:通用]的架构，拿来[b:配置、修改]。', en: '[b:generic]: **configured and adapted**', draw: { m: tile(110, 40, 140, 64, '通用的样子', 'b', BIG), ...each('g', seq(3), i => arrow(180, 108, 66 + i * 114, 148, 'dim')), ...each('k', seq(3), i => tile(14 + i * 114, 154, 104, 76, ['食堂版\n+ 过敏', '书店版\n+ 退书', '医院版\n+ 病历'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '它是[b:样子]，不是做好的软件。', en: 'an architecture for a **type of system**', draw: vote([['可以套用的样子', true], ['买来就能用的软件', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '看词认。', en: 'match the **words**', draw: cue([['generic', '通用的', 'for a type of system', 'b'], ['configured,\nadapted', '配置、修改', 'specific requirements', 'ok']], { w: 112 }) },
  ],
  after: 1, at: { q13: 0 },
};

export const n11 = {
  cover: [4, '6 18 348 262'],
  frames: [
    { say: '一，[a:起点]：不用从白纸开始。', en: 'a [a:starting point]', draw: { a: tile(14, 90, 130, 110, '', 'dim', DASH), t: label(79, 150, '白纸', 'dim', BIG), x: label(79, 226, '✕', 'bad', BIG), b: box(210, 90, 136, 110, '现成的 4 层', 'a'), ...each('k', seq(3), i => tile(220, 114 + i * 28, 116, 24, '', 'a')), y: label(278, 226, '✓', 'ok', BIG) } },
    { say: '二，[b:检查清单]：看有没有漏。', en: 'a design [b:checklist]', draw: { ...each('k', seq(4), i => tile(60, 44 + i * 54, 200, 44, ['界面', '登录', '业务规则', '备份'][i], i < 3 ? 'b' : 'bad', BIG)), ...each('m', seq(4), i => label(290, 71 + i * 54, i < 3 ? '✓' : '漏了', i < 3 ? 'ok' : 'bad', BIG)) } },
    { say: '三，[l:分工]：一层给一个人。', en: '[l:organizing the work] of the team', draw: { ...each('k', seq(3), i => tile(20, 56 + i * 68, 200, 50, ['界面', '业务规则', '数据库'][i], 'l', BIG)), ...each('u', seq(3), i => disc(290, 81 + i * 68, 28, ['Aina', 'Raj', 'Wei'][i], '')), ...each('g', seq(3), i => line(222, 81 + i * 68, 260, 81 + i * 68, 'dim')) } },
    { say: '四，[ok:评估]哪些部件能复用。五，[a:共同词汇]。', en: '[ok:assessing components]; a common [a:vocabulary]', draw: { ...pair('评估', '词汇', 'ok', 'a', { y: 40, h: 212 }), a: tile(24, 80, 134, 56, '买来的登录\n配得上吗？', 'ok', W), at: label(91, 190, '看它该在哪一层', 'ok', W), b: tile(202, 80, 134, 56, '“第 3 层要改”', 'a', W), bt: label(269, 190, '大家都听得懂', 'a', BIG) } },
    { say: '5 个用途放一起。', en: 'five **uses**', draw: list([['起点  starting point', 'a'], ['检查清单  checklist', 'b'], ['分工  organizing the work', 'l'], ['评估复用  assessing components', 'ok'], ['共同词汇  vocabulary', 'a']]) },
  ],
  after: 4, at: { 'q14.0': 1, 'q14.1': 3 },
};

const TP = ['I/O\nprocessing', 'Application\nlogic', 'Transaction\nmanager', 'Database'];
const tp = on => ({ ...each('k', seq(4), i => tile(4 + i * 90, 110, 78, 64, TP[i], on.includes(i) ? ['a', 'b', 'l', 'ok'][i] : 'dim', W)), ...Object.assign({}, ...seq(3).map(i => both(`g${i}`, 83 + i * 90, 142, 93 + i * 90, 142))) });
export const n13 = {
  cover: [2, '0 96 360 92'],
  frames: [
    { say: '[a:一个事务]：为了一个目的，做的几步。', en: 'a [a:transaction]: operations with one **goal**', draw: { p: box(14, 60, 332, 130, '目的：换一个取餐时间', 'a'), ...each('k', seq(3), i => tile(28 + i * 106, 96, 94, 70, ['看有哪些\n空的时间', '选一个', '写进\n数据库'][i], 'a', { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(123 + i * 106, 131, 133 + i * 106, 131, 'dim')), t: label(180, 224, '几步合起来，才算一个', 'a', BIG) } },
    { say: '请求从[a:左边]进去，一格格走到[ok:数据库]。', en: '[a:I/O processing] → … → [ok:Database]', draw: tp([0, 3]) },
    { say: '中间是[b:业务规则]和[l:事务管理器]。箭头双向。', en: '[b:Application logic], [l:Transaction manager]', draw: tp([0, 1, 2, 3]) },
    { say: '用户随时发请求，不用排队等：[l:异步]。', en: '[l:asynchronous] requests', draw: { ...each('u', seq(4), i => disc(40 + i * 92, 60, 26, ['甲', '乙', '丙', '丁'][i], '')), ...each('g', seq(4), i => arrow(40 + i * 92, 90, 130 + i * 34, 146, 'l', { wait: [300, 0, 500, 150][i] })), m: tile(100, 152, 160, 60, '事务管理器', 'l', BIG), t: label(180, 246, '收下，再一个个处理', 'l', BIG) } },
  ],
  after: 2, at: { q16: 0 },
};

const AT = [['Input', 'ATM', ['Get customer\naccount id', 'Validate\ncard', 'Select\nservice']], ['Process', 'Database', ['Query\naccount', 'Update\naccount']], ['Output', 'ATM', ['Print\ndetails', 'Return\ncard', 'Dispense\ncash']]];
const atm = on => ({ ...Object.assign({}, ...AT.map(([n, w, ks], i) => { const t = on.includes(i) ? ['a', 'b', 'ok'][i] : 'dim'; return { [`p${i}`]: box(6 + i * 122, 26, 104, 222, n, t), [`w${i}`]: label(58 + i * 122, 268, w, t), ...Object.fromEntries(ks.map((k, j) => [`c${i}${j}`, act(12 + i * 122, 54 + (ks.length === 2 ? 34 : 0) + j * 64, 92, 48, k, t)])) }; })), g0: arrow(112, 137, 126, 137, 'dim'), g1: arrow(234, 137, 248, 137, 'dim') });
export const n14 = {
  cover: [3, '0 18 360 262'],
  frames: round([
    { say: '[a:输入]：读卡号、验卡、选服务。', en: '[a:Input] at the ATM', draw: atm([0]) },
    { say: '[b:处理]：查账户、改账户，在银行那边。', en: '[b:Process] in the bank’s **database**', draw: atm([1]) },
    { say: '[ok:输出]：印明细、退卡、出钞。', en: '[ok:Output] at the ATM', draw: atm([2]) },
    { say: '3 段齐了：左右在取款机，中间在银行。', en: 'input → process → output', draw: atm([0, 1, 2]) },
    { say: '余额放在哪？', en: 'where is the **balance**?', draw: vote([['银行的数据库', true], ['取款机里', false], ['卡里', false]]) },
  ]),
  after: 3, at: { q17: 4 },
};

const IS = ['User interface', 'User communications\nAuthentication and authorization', 'Information retrieval and modification', 'Transaction management\nDatabase'];
const is = on => ({ ...each('k', seq(4), i => tile(20, 24 + i * 66, 320, 52, IS[i], on.includes(i) ? ['a', 'b', 'l', 'ok'][i] : 'dim', W)) });
export const n15 = {
  cover: [2, '10 14 340 272'],
  frames: [
    { say: '第 1 层[a:界面]。第 2 层[b:沟通]：登录、查权限。', en: '[a:User interface], [b:User communications]', draw: is([0, 1]) },
    { say: '第 3 层：[l:取资料、改资料]。第 4 层：[ok:数据库]。', en: '[l:Information retrieval], [ok:Database]', draw: is([2, 3]) },
    { say: '4 层齐了。', en: 'layered **information system**', draw: is([0, 1, 2, 3]) },
    { say: 'Mentcare 也照这 4 层。', en: 'the architecture of **Mentcare**', draw: { ...each('k', seq(4), i => tile(20, 24 + i * 66, 320, 52, ['Web browser', 'Login, Role checking\nForm and menu manager, Data validation', 'Security, Patient info. manager\nData import, Report generation', 'Transaction management\nPatient database'][i], ['a', 'b', 'l', 'ok'][i], W)) } },
    { say: '登录在[b:第 2 层]，不在界面层。', en: 'login = [b:layer 2]', draw: vote([['登录、角色：第 2 层', true], ['登录、角色：第 1 层', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 2, at: { q18: 4 },
};

export const n16 = {
  cover: [3, '0 34 360 228'],
  frames: [
    { say: '[a:Web 服务器]：和[a:用户]沟通，画面在浏览器。', en: '[a:web server]: **user communications**', draw: { u: disc(48, 146, 34, 'Aina', ''), ...both('g', 86, 146, 120, 146, 'a'), b: tile(124, 112, 90, 68, '浏览器', '', BIG), ...both('h', 218, 146, 248, 146, 'a'), s: tile(252, 104, 100, 84, 'Web server', 'a', W) } },
    { say: '[b:应用服务器]：管[b:业务规则]，比如打几折。', en: '[b:application server]: **application-specific logic**', draw: { s: tile(110, 40, 140, 60, 'Application server', 'b', W), ...each('k', seq(3), i => tile(60, 120 + i * 48, 240, 40, ['买 5 份送 1 份', '10 点后不能取消', '会员打九折'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '[ok:数据库服务器]：把资料[ok:搬进搬出]。', en: '[ok:database server]: to and from the **database**', draw: { s: tile(40, 104, 130, 84, 'Database server', 'ok', W), ...both('g', 174, 146, 232, 146, 'ok'), d: tile(236, 104, 100, 84, '数据库', '', BIG) } },
    { say: '3 台连起来：[l:多层]的客户端–服务器。', en: '[l:multi-tier] client-server', draw: { ...each('k', seq(4), i => tile(4 + i * 90, 108, 78, 76, ['Browser', 'Web\nserver', 'Application\nserver', 'Database\nserver'][i], ['', 'a', 'b', 'ok'][i], W)), ...Object.assign({}, ...seq(3).map(i => both(`g${i}`, 83 + i * 90, 146, 93 + i * 90, 146))), ...each('t', seq(3), i => label(133 + i * 90, 212, ['用户', '规则', '资料'][i], ['a', 'b', 'ok'][i], BIG)) } },
    { say: '[a:购物车]：分几次放，最后[ok:一次付清]。', en: '[a:shopping cart]: one **transaction** to pay', draw: { p: box(20, 60, 150, 170, '购物车', 'a'), ...each('k', seq(3), i => tile(34, 88 + i * 46, 122, 38, ['书包', '水壶', '雨伞'][i], 'a', { ...BIG, wait: i * 250 })), g: arrow(176, 146, 226, 146, 'ok'), b: tile(232, 106, 114, 80, '付一次\nRM 87', 'ok', { ...W, wait: 800 }) } },
  ],
  after: 3, at: { 'q19.0': 1, 'q19.1': 4 },
};

const lp = on => { const t = (k, c) => (on.includes(k) ? c : 'dim'); return { s: tile(6, 34, 106, 52, 'Source language\ninstructions', t('s', 'a'), W), t: tile(150, 20, 116, 82, 'Translator\n\nCheck syntax\nCheck semantics\nGenerate', t('t', 'b'), W), a: tile(150, 128, 116, 44, 'Abstract m/c\ninstructions', t('a', ''), W), i: tile(150, 200, 116, 66, 'Interpreter\n\nFetch, Execute', t('i', 'ok'), W), d: tile(20, 214, 80, 38, 'Data', t('d', 'a'), W), r: tile(288, 214, 68, 38, 'Results', t('r', 'ok'), W), g0: arrow(114, 60, 147, 60, 'dim'), g1: arrow(208, 104, 208, 125, 'dim'), g2: arrow(208, 174, 208, 197, 'dim'), g3: arrow(102, 233, 147, 233, 'dim'), g4: arrow(268, 233, 285, 233, 'dim') }; };
export const n17 = {
  cover: [3, '0 12 360 262'],
  frames: [
    { say: '进来的，是一种[a:语言]。', en: '[a:Source language instructions]', draw: lp(['s']) },
    { say: '[b:翻译器]：查语法、查意思、生成。', en: '[b:Translator]: **syntax, semantics, generate**', draw: lp(['t']) },
    { say: '[ok:解释器]：取出指令，配上数据，执行。', en: '[ok:Interpreter]: **fetch, execute**', draw: lp(['a', 'i', 'd', 'r']) },
    { say: '图齐了。', en: 'a **language processing system**', draw: lp(['s', 't', 'a', 'i', 'd', 'r']) },
    { say: '输入：[a:自然]语言，[a:或]人造语言。', en: 'a [a:natural **or** artificial] language', draw: vote([['人造语言：Python', true], ['自然语言：英文', true], ['“只能是人造语言”', false]]) },
  ],
  after: 3, at: { 'q20.0': 2, 'q20.1': 4 },
};

export const n18 = {
  cover: [4, '6 14 348 270'],
  frames: [
    { say: '[a:词法]：把一串字，切成一个个[a:词]。', en: '[a:lexical analyzer]: language **tokens**', draw: { s: tile(80, 50, 200, 50, 'price = 5 + 2', '', W), g: arrow(180, 104, 180, 134, 'a'), ...each('k', seq(5), i => tile(14 + i * 68, 142, 60, 48, ['price', '=', '5', '+', '2'][i], 'a', { ...W, wait: i * 150 })), g1: arrow(44, 194, 44, 222, 'dim'), t: tile(8, 226, 190, 40, 'symbol table：price', 'l', W) } },
    { say: '[b:语法]：[b:写法]对不对？排成一棵树。', en: '[b:syntax analyzer] → [b:syntax tree]', draw: { a: disc(180, 60, 22, '=', 'b'), b: disc(110, 130, 24, 'price', 'b'), c: disc(250, 130, 22, '+', 'b'), d: disc(210, 206, 22, '5', 'b'), e: disc(290, 206, 22, '2', 'b'), g0: line(164, 76, 126, 110, 'dim'), g1: line(196, 76, 236, 112, 'dim'), g2: line(242, 151, 218, 185, 'dim'), g3: line(260, 151, 282, 185, 'dim'), t: label(90, 226, '“5 + = 2” 就不行', 'bad', BIG) } },
    { say: '[ok:语义]：[ok:意思]合不合理？', en: '[ok:semantic analyzer]: the **meaning**', draw: vote([['price = 5 + 2', true], ["price = 5 + 'hello'", false]], { y: 84, gap: 80, h: 56 }) },
    { say: '最后，[l:代码生成器]走遍这棵树，写出代码。', en: '[l:code generator] **walks** the syntax tree', draw: { p: tile(30, 104, 110, 84, '语法树', 'b', BIG), g: arrow(146, 146, 206, 146, 'l'), c: tile(212, 90, 134, 112, 'LOAD 5\nADD 2\nSTORE price', 'l', { ...W, wait: 400 }) } },
    { say: '6 个部件：3 个分析器、表、树、生成器。', en: 'six **compiler components**', draw: { ...each('q', seq(6), i => tile(8, 18 + i * 45, 140, 38, ['Lexical analyzer', 'Symbol table', 'Syntax analyzer', 'Syntax tree', 'Semantic analyzer', 'Code generator'][i], ['a', 'l', 'b', 'b', 'ok', 'l'][i], W)), ...each('v', seq(6), i => tile(156, 18 + i * 45, 196, 38, ['切成一个个词', '记着名字', '写法对不对', '程序的结构', '意思合不合理', '生成代码'][i], '', { ...W, wait: i * 120 })) } },
  ],
  after: 4, at: { 'q21.0': 2, 'q21.1': 0 },
};

const PF = ['Lexical\nanalysis', 'Syntactic\nanalysis', 'Semantic\nanalysis', 'Code\ngeneration'];
export const n19 = {
  cover: [1, '0 30 360 220'],
  frames: round([
    { say: '管道：[a:词法 → 语法 → 语义 → 代码]。', en: '[a:lexical → syntactic → semantic → code]', draw: { ...each('k', seq(4), i => act(4 + i * 90, 120, 78, 56, PF[i], 'a', { wait: i * 200 })), ...each('g', seq(3), i => arrow(83 + i * 90, 148, 93 + i * 90, 148, 'dim')) } },
    { say: '上面放着大家要用的：[l:符号表、语法树]。图齐了。', en: '[l:Symbol table, Syntax tree]', draw: { m: tile(124, 40, 112, 50, 'Symbol table\nSyntax tree', 'l', W), ...each('k', seq(4), i => act(4 + i * 90, 184, 78, 56, PF[i], 'a')), ...each('g', seq(3), i => arrow(83 + i * 90, 212, 93 + i * 90, 212, 'dim')), h0: line(43, 182, 43, 65, 'dim'), h1: arrow(43, 65, 121, 65, 'dim'), ...both('b', 140, 182, 164, 92), ...both('c', 222, 182, 198, 92), h2: arrow(313, 65, 239, 65, 'dim'), h3: arrow(313, 65, 313, 181, 'dim') } },
    { say: '仓库：工具[b:围着]中间的树和表。', en: 'tools around a [l:repository]', draw: { p: box(108, 104, 144, 130, 'Repository', 'l'), ...each('m', seq(4), i => tile(114 + (i % 2) * 68, 126 + Math.floor(i / 2) * 50, 64, 44, ['Syntax\ntree', 'Grammar', 'Symbol\ntable', 'Output'][i], 'l', W)), ...each('a', seq(3), i => act(60 + i * 84, 30, 72, 44, ['Lexical', 'Syntax', 'Semantic'][i], 'b')), ...each('l', seq(2), i => act(4, 122 + i * 58, 76, 40, ['Pretty-\nprinter', 'Editor'][i], 'b')), ...each('r', seq(2), i => act(280, 122 + i * 58, 76, 40, ['Optimizer', 'Code gen.'][i], 'b')), ...Object.assign({}, ...seq(3).map(i => both(`u${i}`, 96 + i * 84, 76, 140 + i * 40, 102))), ...Object.assign({}, ...seq(2).map(i => ({ ...both(`v${i}`, 82, 142 + i * 58, 106, 142 + i * 58), ...both(`w${i}`, 254, 142 + i * 58, 278, 142 + i * 58) }))) } },
    { say: '[a:一次翻译完]用管道；[b:配合编辑器]用仓库。', en: '[a:in one go] vs [b:with other tools]', draw: cue([['steps in a row', '管道和过滤器', 'pipe and filter', 'a'], ['around a\ncentral tree', '仓库', 'repository', 'b']], { w: 114 }) },
  ]),
  after: 1, at: { 'q22.0': 0, 'q22.1': 2 },
};
