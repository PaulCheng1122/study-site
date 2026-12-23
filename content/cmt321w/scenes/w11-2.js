// 第 11 周 ②：OODBMS 的难题、版本、架构
import { box, tile, text, label, code, arrow, line, disc, poly, each, paint } from '../../../assets/draw.js';
import { W, BIG, seq, cue } from './parts.js';

// ---- 3 件事 ----
const issue = (i, zh, en, more, tone = 'l') => ({ [`n${i}`]: text(24, 68 + i * 78, '①②③'[i], tone, { cls: 'big' }), [`e${i}`]: text(52, 60 + i * 78, en, tone, { cls: 'big' }), [`z${i}`]: text(52, 82 + i * 78, `${zh}：${more}`) });
const DAY = i => 90 + i * 84;

export const n01 = {
  cover: [2, '14 96 332 146'],
  frames: [
    { say: '有 3 件事，关系 DBMS 应付不好。OODBMS 要管起来。', en: '**issues** in OODBMSs', draw: each('q', [0, 1, 2], i => tile(28 + i * 106, 118, 92, 60, '①②③'[i], 'dim', { cls: 'word' })) },
    { say: '① [l:长事务]：平常的事务很快做完，有的要做几小时、几天。', en: '**long-duration transactions**: **hours or even days**',
      draw: { ...each('d', [0, 1, 2], i => label(DAY(i) + 42, 58, `第 ${i + 1} 天`, 'dim')), ...each('v', [0, 1, 2, 3], i => line(DAY(i), 72, DAY(i), 226, 'dim')), t1: text(12, 114, '转一笔账'), b1: tile(DAY(0), 100, 8, 28, '', 'a'), t2: text(12, 184, '画设计图', 'l'), b2: tile(DAY(0), 170, 236, 28, '一个事务，还没做完', 'l', { cls: 'word' }) } },
    { say: '② [l:版本]：都改到第 3 版了，还想看第 1 版的样子。', en: '**versions**: see **earlier states** of an object',
      draw: { ...each('v', [0, 1, 2], i => tile(24 + i * 116, 118, 80, 60, `第 ${i + 1} 版`, i === 0 ? 'l' : i === 2 ? '' : 'dim', { cls: 'word', wait: i * 160 })), g1: arrow(108, 148, 136, 148, 'dim', { wait: 200 }), g2: arrow(224, 148, 252, 148, 'dim', { wait: 360 }), b1: line(296, 184, 296, 222, 'l'), b2: line(296, 222, 64, 222, 'l'), b3: arrow(64, 222, 64, 184, 'l', { wait: 500 }), t: label(180, 240, '回头看', 'l') } },
    { say: '③ [l:模式演化]：类的定义要改，比如多一个属性。系统照样跑，[ok:不停]。', en: '**schema evolution**: class definitions **change over time**',
      draw: { c1: box(40, 72, 116, 128, 'class Customer'), a1: code(54, 118, 'id'), a2: code(54, 142, 'name'), g: arrow(162, 136, 198, 136, 'l'), c2: box(204, 72, 116, 128, 'class Customer', 'l'), b1: code(218, 118, 'id'), b2: code(218, 142, 'name'), b3: code(218, 166, '+ email', 'l', { wait: 300 }), run: label(180, 232, '系统一直在运行', 'ok') } },
    { say: '3 件事一起记：做得久、有旧版、定义会变。', en: 'the three areas that relational DBMSs find hard', draw: { ...issue(0, '长事务', 'Long-duration transactions', '几小时到几天'), ...issue(1, '版本', 'Versions', '看得到以前的样子'), ...issue(2, '模式演化', 'Schema evolution', '改定义，不停机') } },
  ],
  after: 4, at: { 'q01.1': 2 },
};

// ---- 三种版本 ----
const VX = [20, 126, 250], VN = ['瞬态版本\ntransient', '工作版本\nworking', '发布版本\nreleased'], VT = ['a', 'b', 'l'];
const zones = (a = '', b = '') => ({ pri: box(8, 40, 218, 206, '创建者的私有工作区', a), pub: box(238, 40, 114, 206, '公共数据库', b) });
const ver = (i, tone = VT[i], more) => ({ [`v${i}`]: tile(VX[i], 78, 90, 50, VN[i], tone, { cls: 'word', ...more }) });
const can = (i, up, del) => ({ [`c${i}a`]: label(VX[i] + 45, 164, up ? '能改 ✓' : '不能改 ✕', up ? 'ok' : 'bad'), [`c${i}b`]: label(VX[i] + 45, 194, del ? '能删 ✓' : '不能删 ✕', del ? 'ok' : 'bad') });

export const n05 = {
  cover: [5, '0 30 360 226'],
  frames: [
    { say: '刚开始做，东西放在自己的**私有工作区**。这叫[a:瞬态版本]。', en: '[a:transient]: **unstable**, in the **private workspace**', draw: { ...zones(), ...ver(0) } },
    { say: '[a:瞬态版本]随便动：能改，也能删。', en: 'a [a:transient] version can be **updated** and **deleted**', draw: { ...zones(), ...ver(0), ...can(0, true, true) } },
    { say: '定下来以后，叫[b:工作版本]。**不能改**，创建者还能删。', en: '[b:working]: **stable**; its **creator** may delete it', draw: { ...zones(), ...ver(0, 'dim'), ...ver(1, 'b', { from: { x: VX[0], y: 78 } }), ...can(1, false, true) } },
    { say: '发布出去，放进**公共数据库**。这叫[l:发布版本]。', en: '[l:released]: in the **public database**', draw: { ...zones('', 'l'), ...ver(0, 'dim'), ...ver(1, 'dim'), ...ver(2, 'l', { from: { x: VX[1], y: 78 } }) } },
    { say: '[l:发布版本]两样都不行：不能改，也不能删。', en: 'a [l:released] version can **not** be updated or deleted', draw: { ...zones('', 'l'), ...ver(0, 'dim'), ...ver(1, 'dim'), ...ver(2), ...can(2, false, false) } },
    { say: '三种并排看。能改的**只有**[a:瞬态版本]。', en: 'only [a:transient] can be **updated**', draw: { ...zones(), ...ver(0), ...ver(1), ...ver(2), ...can(0, true, true), ...can(1, false, true), ...can(2, false, false) } },
    { say: '小心 [b:working]：听着像“还在做”，其实已经不能改了。', en: '[b:working] is **stable**: no updates', draw: { ...zones(), ...ver(0, 'dim'), ...ver(1), ...ver(2, 'dim'), ...can(1, false, true), w: label(171, 226, '最容易选错', 'bad') } },
  ],
  after: 5, at: { 'q06.0': 1, 'q06.1': 2, 'q07.0': 3, 'q07.1': 6 },
};

// ---- 三种 client–server 架构：4 份活，看它们堆在哪边 ----
const sides = { c: box(8, 62, 112, 170, '客户端 client'), s: box(240, 62, 112, 170, '服务器 server') };
const work = n => each('w', [0, 1, 2, 3], i => { const cl = i < n, row = cl ? i : i - n; return tile(cl ? 22 : 254, 90 + row * 34, 84, 28, '活', cl ? 'a' : 'b', { cls: 'word' }); });
const talk = (go, goZ, back, backZ) => ({ g1: arrow(126, 122, 234, 122, 'a'), t1: label(180, 108, `${goZ} ${go}`, 'a'), g2: arrow(234, 186, 126, 186, 'b', { wait: 420 }), t2: label(180, 172, `${backZ} ${back}`, 'b', { wait: 420 }) });
const arch = (i, name, n, go, back) => ({
  [`a${i}`]: text(12, 60 + i * 76, name, '', { cls: 'big' }), [`g${i}`]: text(12, 80 + i * 76, `去 ${go}，回 ${back}`),
  [`c${i}`]: text(176, 60 + i * 76, '客户端', 'a'), [`s${i}`]: text(176, 82 + i * 76, '服务器', 'b'),
  ...each(`x${i}`, Array.from({ length: n }, (_, k) => k), k => tile(222 + k * 30, 52 + i * 76, 24, 15, '', 'a')), ...each(`y${i}`, Array.from({ length: 4 - n }, (_, k) => k), k => tile(222 + k * 30, 74 + i * 76, 24, 15, '', 'b')),
});

export const n12 = {
  cover: [2, '0 54 360 186'],
  frames: [
    { say: '数据库在服务器那边。要查数据，有几份活，谁来干？', en: '**client–server** architectures', draw: { ...sides, ...each('w', [0, 1, 2, 3], i => tile(76 + i * 54, 18, 46, 28, '活', 'dim', { cls: 'word' })) } },
    { say: '**object server**：[a:两边]分[b:着干]。请求过去，对象回来。', en: '**object server**: processing is **shared**', draw: { ...sides, ...work(2), ...talk('requests', '请求', 'objects', '对象') } },
    { say: '**page server**：活大多在[a:客户端]。报个地址，服务器就给那一页。', en: '**page server**: mostly the [a:client]', draw: { ...sides, ...work(3), ...talk('addresses', '地址', 'pages', '页') } },
    { say: '**database server**：活大多在[b:服务器]。SQL 过去，表回来。', en: '**database server**: mostly the [b:server]', draw: { ...sides, ...work(1), ...talk('SQL', '', 'tables', '表') } },
    { say: '三种并排看：活堆在哪边，来回传什么。', en: 'object: shared; page: [a:client]; database: [b:server]', draw: { ...arch(0, 'object server', 2, '请求', '对象'), ...arch(1, 'page server', 3, '地址', '页'), ...arch(2, 'database server', 1, 'SQL', '表') } },
  ],
  after: 4, at: { 'q18.0': 2, 'q18.1': 1, 'q18.2': 3, 'q19.0': 2, 'q19.1': 3 },
};

const D = { cls: 'data' };

// ---- 长事务 ----
const days = { ...each('d', seq(3), i => label(DAY(i) + 42, 58, `第 ${i + 1} 天`, 'dim')), ...each('v', seq(4), i => line(DAY(i), 72, DAY(i), 226, 'dim')) };
const shortT = (tone = 'a') => ({ t1: text(12, 114, '转一笔账', tone), b1: tile(DAY(0), 100, 8, 28, '', tone) });
const longT = (t = '一个事务，还没做完', tone = 'l', w = 236) => ({ t2: text(12, 184, '设计一座桥', tone), b2: tile(DAY(0), 170, w, 28, t, tone, W) });

export const n02 = {
  cover: [2, '4 90 350 120'],
  frames: [
    { say: '事务是一个**逻辑工作单位**：从一个一致状态，到下一个。', en: 'a **logical unit of work**', draw: { a: tile(14, 116, 92, 54, '一致状态 1', 'ok', W), g1: arrow(112, 143, 136, 143), t: tile(142, 116, 76, 54, '事务', 'l', W), g2: arrow(224, 143, 248, 143), b: tile(254, 116, 92, 54, '一致状态 2', 'ok', W) } },
    { say: '**商业**里的事务通常很短：转一笔账，一下就完。', en: '**business** applications: **short**', draw: { ...days, ...shortT() } },
    { say: '**工程、设计**里的，可能做几小时，甚至[l:几天]。', en: '**engineering or design**: **several hours, or even several days**', draw: { ...days, ...shortT('dim'), ...longT() } },
    { say: '它处理的是**复杂对象**：一座桥，下面一大堆零件。', en: '**complex objects**', draw: { b: tile(130, 40, 100, 40, '桥', 'l', W), ...each('g', seq(3), i => line(180, 82, 62 + i * 118, 116, 'dim')), ...each('p', seq(3), i => tile(18 + i * 118, 118, 88, 36, ['桥面', '桥墩', '缆索'][i], '', W)), ...each('h', seq(6), i => line(62 + (i >> 1) * 118, 156, 40 + (i >> 1) * 118 + (i % 2) * 44, 188, 'dim')), ...each('q', seq(6), i => tile(22 + (i >> 1) * 118 + (i % 2) * 44, 190, 36, 30, '…', 'dim', W)) } },
    { say: '做这么久，传统数据库那套协议不合用，要**另一套**。', en: 'it needs **different protocols**', draw: { a: tile(20, 80, 140, 44, '短事务', 'a', W), g1: arrow(168, 102, 204, 102, 'a'), a2: tile(212, 80, 130, 44, '传统的协议', 'a', W), b: tile(20, 170, 140, 44, '长事务', 'l', W), g2: arrow(168, 192, 204, 192, 'l'), b2: tile(212, 170, 130, 44, '不同的协议', 'l', W) } },
    { say: 'OODBMS 里管并发，**最常见**的办法是加锁。', en: 'the most common: **locking-based protocols**', draw: { o: box(110, 60, 140, 90, '一个对象', 'l'), k: tile(134, 94, 92, 36, '锁给 T1', 'a', W), t1: tile(20, 200, 100, 38, 'T1：在改', 'a', W), t2: tile(240, 200, 100, 38, 'T2：等着', 'b', W), g1: arrow(80, 196, 130, 156, 'a'), g2: arrow(280, 196, 230, 156, 'b', { cls: 'dash' }) } },
  ],
  after: 2, at: { q02: 2, q03: 5 },
};

export const n03 = {
  cover: [3, '10 50 340 196'],
  frames: [
    { say: '一个设计事务做了好几个小时，和别人**抢锁**，冲突了。', en: 'a **lock conflict**', draw: { t: text(12, 114, 'T1 画设计图', 'l'), b: tile(12, 126, 260, 34, '做了 9 小时', 'l', W), x: label(296, 143, '✕', 'bad', BIG), xl: label(296, 172, '抢锁', 'bad'), t2: tile(270, 190, 76, 30, 'T2', 'b', D) } },
    { say: '短事务碰到这种事，取消、重来就好，只亏几秒。', en: 'a short transaction: **abort** and restart', draw: { b: tile(60, 126, 30, 34, '', 'a'), t: text(60, 112, '几秒', 'a'), g: arrow(98, 143, 150, 143, 'dim'), n: tile(158, 126, 30, 34, '', 'a', { from: { x: 60, y: 126 } }), l: text(204, 143, '重来一次，没关系', 'ok') } },
    { say: '长事务一取消，[bad:几小时的工作全没了]。不能接受。', en: '[bad:many hours of work lost]: **unacceptable**', draw: { b: tile(12, 126, 260, 34, '9 小时的工作', 'bad', W), x: label(296, 143, '✕', 'bad', BIG), l: text(12, 190, '取消，全没了', 'bad', BIG) } },
    { say: '第 1 类办法：**多版本**。同一个对象留几个版本，不用抢。', en: '**multiversion concurrency control protocols**', draw: { v1: tile(40, 70, 110, 50, '对象，第 1 版', 'b', W), v2: tile(210, 70, 110, 50, '对象，第 2 版', 'l', W), t2: tile(55, 190, 80, 36, 'T2 看', 'b', W), t1: tile(225, 190, 80, 36, 'T1 改', 'l', W), g1: arrow(95, 186, 95, 126, 'b'), g2: arrow(265, 186, 265, 126, 'l') } },
    { say: '第 2 类办法：换一种**高级的事务模型**。有 3 个例子。', en: '**advanced transaction models**', draw: { b: box(14, 40, 332, 210, '高级事务模型 advanced transaction models', 'l'), ...each('k', seq(3), i => tile(50, 78 + i * 54, 260, 42, ['nested transactions　嵌套事务', 'sagas', 'multilevel transactions　多层事务'][i], 'l', W)) } },
    { say: '别看错：multi**version** 自己一类，multi**level** 在另一类。', en: 'multi**version** ≠ multi**level**', draw: cue([['multiversion', '第 1 类：多版本', 'multiversion protocols', 'b'], ['nested', '第 2 类：高级事务模型', 'advanced models'], ['sagas', '第 2 类：高级事务模型', 'advanced models'], ['multilevel', '第 2 类：高级事务模型', 'advanced models']], { w: 100 }) },
  ],
  after: 5, at: { 'q04.0': 2, 'q04.1': 4 },
};

// ---- 版本：一间房子，一步步画出来 ----
const house = (p, x, y, n, tone) => ({ ...(n > 1 ? { [`${p}r`]: poly(x, y, [[-6, 34], [35, 0], [76, 34]], tone) } : {}), [`${p}b`]: tile(x, y + 36, 70, 52, '', tone), ...(n > 2 ? { [`${p}d`]: tile(x + 26, y + 56, 18, 32, '', tone) } : {}) });
const houses = (t = ['l', 'l', 'l'], y = 84) => ({ ...house('a', 28, y, 1, t[0]), ...house('b', 145, y, 2, t[1]), ...house('c', 262, y, 3, t[2]), ...each('n', seq(3), i => label(63 + i * 117, y + 110, `版本 ${i + 1}`, t[i])) });
const hop = (t = 'dim', y = 148) => each('g', seq(2), i => arrow(106 + i * 117, y, 134 + i * 117, y, t));

export const n04 = {
  cover: [2, '10 60 340 160'],
  frames: [
    { say: '设计都是**边试边改**的，一步一步加上去。', en: '**experimental and incremental**', draw: { ...houses(['', '', '']), ...hop() } },
    { say: '每一个认得出来的状态，叫一个[l:对象版本]。', en: '**object version** = one **identifiable state**', draw: { ...houses(['dim', 'l', 'dim']), ...hop() } },
    { say: '从头到尾这一整条，叫[l:版本历史]。', en: '**version history** = the **evolution** of the object', draw: { ...houses(), ...hop('l'), h: line(20, 222, 340, 222, 'l'), ht: label(180, 240, '版本历史', 'l', BIG) } },
    { say: '留着它，就能翻回去看**以前的状态**。', en: 'look back at a **previous state**', draw: { ...houses(['l', 'dim', '']), b1: line(297, 210, 297, 236, 'l'), b2: line(297, 236, 63, 236, 'l'), b3: arrow(63, 236, 63, 210, 'l') } },
    { say: '数据库记两样：对象**怎么变**的，**哪个事务**改了什么。', en: 'how the objects **evolve**, and what each transaction **changed**', draw: { ...houses(['', '', '']), ...hop('a'), t1: label(120, 62, 'T1：加屋顶', 'a'), t2: label(237, 62, 'T2：加门', 'b'), g1: arrow(223, 148, 251, 148, 'b') } },
    { say: '别混：**version** 是一个点，**version history** 是一条线。', en: '**version** (a state) ≠ **version history** (the evolution)', draw: { l1: text(20, 84, 'version', '', BIG), ...each('p', seq(3), i => disc(180 + i * 70, 84, 13, '', i === 1 ? 'l' : 'dim')), l2: text(20, 188, 'version history', '', BIG), ...each('q', seq(3), i => disc(180 + i * 70, 188, 13, '', 'l')), ...each('r', seq(2), i => line(196 + i * 70, 188, 234 + i * 70, 188, 'l')) } },
  ],
  after: 5, at: { 'q05.0': 1, 'q05.1': 2 },
};

// ---- check-out、promote、check-in ----
const act = (id, x, y, x2, t, at) => ({ [`${id}g`]: arrow(x, y, x2, y, 'ok'), [`${id}t`]: label(at, y + 20, t, 'ok', BIG) });

export const n06 = {
  cover: [4, '0 34 360 218'],
  frames: [
    { say: '公共数据库里，有一个[l:发布版本]。', en: 'a [l:released] version', draw: { ...zones('dim', 'l'), ...ver(2) } },
    { say: '**check-out**：取到自己的工作区来改。成了[a:瞬态版本]。', en: '**check-out** → [a:transient]', draw: { ...zones(), ...ver(2, 'dim'), ...ver(0, 'a', { from: { x: VX[2], y: 78 } }), ...act('o', 295, 156, 65, 'check-out　取出', 117) } },
    { say: '改好了，**promote** 升一级。成了[b:工作版本]。', en: '**promote** → [b:working]', draw: { ...zones(), ...ver(0, 'dim'), ...ver(1, 'b', { from: { x: VX[0], y: 78 } }), ...ver(2, 'dim'), ...act('p', 65, 156, 171, 'promote　升级', 118) } },
    { say: '**check-in**：放回公共数据库。成了新的[l:发布版本]。', en: '**check-in** → [l:released]', draw: { ...zones(), ...ver(0, 'dim'), ...ver(1, 'dim'), ...ver(2, 'l', { from: { x: VX[1], y: 78 } }), ...act('i', 171, 156, 295, 'check-in　放回', 165) } },
    { say: '三个动作连起来：**out** 是取出，**in** 是放回。', en: '**check-out → promote → check-in**', draw: { ...zones(), ...ver(0), ...ver(1), ...ver(2), p: arrow(65, 148, 165, 148, 'ok'), pt: label(108, 166, 'promote', 'ok'), i: arrow(177, 148, 295, 148, 'ok'), it: label(196, 166, 'check-in', 'ok'), o: arrow(295, 202, 65, 202, 'ok'), ot: label(117, 218, 'check-out', 'ok') } },
    { say: '[a:瞬态版本]有 3 个来源：从零做、取出来、从别的版本**派生**。', en: '**from scratch**, by **check-out**, or **derived**', draw: { ...each('k', seq(3), i => tile(14, 56 + i * 66, 176, 46, ['从零创建\nfrom scratch', '从公共数据库取出\ncheck-out', '从私有的版本派生\nderived'][i], '', W)), ...each('g', seq(3), i => arrow(196, 79 + i * 66, 238, 125 + i * 20, 'a')), t: tile(246, 118, 104, 54, VN[0], 'a', W) } },
    { say: '从[a:瞬态版本]再派生一个，原来那个就自动升成[b:工作版本]。', en: 'the base version is **promoted** to [b:working]', draw: { h1: label(90, 60, '派生之前', 'dim'), h2: label(270, 60, '派生之后', 'dim'), a: tile(36, 90, 108, 50, VN[0], 'a', W), g: arrow(152, 115, 206, 115), b: tile(216, 90, 108, 50, VN[1], 'b', W), d: arrow(270, 146, 270, 176, 'a'), c: tile(216, 182, 108, 50, VN[0], 'a', { cls: 'word', from: { x: 216, y: 90 } }) } },
    { say: '每个对象另外有一个 **generic object**，记版本管理的信息。', en: '**generic object** holds **version management information**', draw: { g: box(20, 50, 320, 76, 'generic object', 'l'), gt: text(38, 100, '一共 3 个版本，现在用第 3 个', 'l'), ...each('l', seq(3), i => line(180, 130, 66 + i * 114, 176, 'dim')), ...each('v', seq(3), i => tile(24 + i * 114, 178, 84, 40, `版本 ${i + 1}`, '', W)) } },
  ],
  after: 4, at: { 'q08.0': 3, 'q08.1': 1, q09: 7 },
};

// ---- 模式演化 ----
const cls = (id, x, y, t, tone, more) => ({ [id]: tile(x, y, 84, 34, t, tone, { cls: 'word', ...more }) });
const runs = { run: label(180, 274, '系统一直在运行', 'ok') };

export const n07 = {
  cover: [2, '10 30 340 200'],
  frames: [
    { say: '用户正在用，类的定义要改。[ok:系统不用关]。', en: '**schema evolution**: no need to shut the system down', draw: { ...each('u', seq(3), i => tile(30 + i * 108, 40, 84, 32, '用户在用', 'ok', W)), ...each('g', seq(3), i => line(72 + i * 108, 76, 72 + i * 108, 116, 'ok')), b: box(24, 120, 312, 120, 'class Staff', 'l'), a1: tile(44, 160, 80, 40, 'name', '', D), a2: tile(136, 160, 80, 40, 'salary', '', D), a3: tile(228, 160, 88, 40, '+ email', 'l', { cls: 'data', from: { x: 360, y: 160 } }), ...runs } },
    { say: '第 1 类：改**类的定义**。改属性，改方法。', en: '**class definition**: modify attributes, modify methods', draw: { b: box(90, 40, 180, 200, 'class Staff', 'l'), a1: tile(108, 76, 144, 32, 'name', '', D), a2: tile(108, 114, 144, 32, 'salary → 加一位小数', 'l', W), a3: tile(108, 176, 144, 40, '算工资的方法：改', 'l', W), t1: text(282, 130, '属性', 'l'), t2: text(282, 196, '方法', 'l') } },
    { say: '第 2 类：改**继承层次**。加一个父类，去掉一个父类。', en: '**inheritance hierarchy**: add or remove a **superclass**', draw: { ...cls('p', 40, 50, 'Staff', ''), ...cls('q', 236, 50, 'Client', 'l', { from: { x: 236, y: -20 } }), ...cls('c', 138, 190, 'SalesStaff', ''), g1: arrow(164, 186, 96, 90), g2: arrow(196, 186, 264, 90, 'l'), l: text(254, 142, '+ 新的父类', 'l') } },
    { say: '改父类的**顺序**，也算第 2 类。同名的东西听第一个的。', en: 'change the **order of superclasses**', draw: { h1: label(90, 44, '原来', 'dim'), h2: label(270, 44, '换过顺序', 'l'), a1: tile(20, 66, 140, 38, '① SalesStaff', 'a', W), a2: tile(20, 112, 140, 38, '② Client', 'b', W), g: arrow(166, 108, 196, 108, 'l'), b1: tile(204, 66, 140, 38, '① Client', 'b', { cls: 'word', from: { x: 204, y: 112 } }), b2: tile(204, 112, 140, 38, '② SalesStaff', 'a', { cls: 'word', from: { x: 204, y: 66 } }), r1: label(90, 196, '电话听 SalesStaff 的', 'a'), r2: label(270, 196, '电话听 Client 的', 'b') } },
    { say: '第 3 类：改**有哪些类**。建一个、删一个、改个名。', en: 'the **set of classes**: create, delete, rename', draw: { ...each('t', seq(3), i => text(20, 80 + i * 66, ['建类 create', '删类 delete', '改名 rename'][i], '', BIG)), a: tile(160, 62, 90, 36, '+ Driver', 'ok', D), b: tile(160, 128, 90, 36, 'Driver', 'bad', D), bx: line(160, 146, 250, 146, 'bad'), c1: tile(160, 194, 80, 36, 'Driver', '', D), cg: arrow(244, 212, 264, 212, 'l'), c2: tile(270, 194, 80, 36, 'Rider', 'l', D) } },
    { say: '看题里改的是什么，对着选哪一类。', en: 'match the **change** to its group', draw: cue([['modify methods', '① 类的定义', 'class definition'], ['order of\nsuperclasses', '② 继承层次', 'inheritance hierarchy'], ['rename a class', '③ 有哪些类', 'set of classes']], { w: 122 }) },
  ],
  after: 5, at: { q10: 3, q11: 0 },
};

// ---- object server：谁管什么 ----
const JOB = ['存储', '锁', '提交到外存', '日志和恢复', '安全和完整性', '查询优化', '执行存储过程'], CJ = ['事务管理', '编程语言接口'];
const os = (sOn, cOn, tone = 'b') => ({ c: box(8, 20, 144, 266, '客户端 client', cOn.length ? 'a' : 'dim'), s: box(208, 20, 144, 266, '服务器 server', sOn.length ? 'b' : 'dim'), ...each('j', seq(7), i => tile(222, 50 + i * 33, 116, 28, JOB[i], sOn.includes(i) ? tone : 'dim', W)), ...each('k', seq(2), i => tile(22, 104 + i * 62, 116, 44, CJ[i], cOn.includes(i) ? 'a' : 'dim', W)) });

export const n13 = {
  cover: [0, '4 14 352 276'],
  frames: [
    { say: 'object server：两边分着干。先记住，[b:服务器]管得多。', en: '**server**: 7 tasks; **client**: 2 tasks', draw: os(seq(7), [0, 1]) },
    { say: '[b:服务器]管和**数据**有关的：存储、锁、提交到外存、恢复。', en: '**storage, locks, commits, logging and recovery**', draw: os([0, 1, 2, 3], []) },
    { say: '[b:服务器]还管：安全和完整性、查询优化、**执行存储过程**。', en: '**security, query optimization, stored procedures**', draw: os([4, 5, 6], []) },
    { say: '[a:客户端]只有两样：**事务管理**，编程语言接口。', en: '**transaction management**, **interface to the programming language**', draw: os([], [0, 1]) },
    { say: '最容易放错：**锁**在[b:服务器]，**事务管理**在[a:客户端]。', en: '**locks** → server; **transaction management** → client', draw: os([1], [0]) },
    { say: '开放的分布式环境，对象和对象协作，用它**最合适**。', en: '**best architecture** for **cooperative, object-to-object** processing', draw: { ...each('n', seq(3), i => box([20, 210, 115][i], [40, 40, 180][i], 130, 84, `站点 ${i + 1}`)), ...each('o', seq(3), i => tile([42, 232, 137][i], [74, 74, 214][i], 86, 34, '对象', 'l', W)), g1: line(152, 90, 208, 90, 'l'), g2: line(100, 128, 150, 176, 'l'), g3: line(260, 128, 212, 176, 'l') } },
  ],
  after: 4, at: { 'q20.0': 3, 'q20.1': 2 },
};

// ---- 方法存在哪 ----
const phase = on => ({ ...each('f', seq(3), i => tile(14 + i * 118, 212, 96, 38, ['编译', '链接', '运行'][i], on.includes(i) ? 'ok' : 'dim', W)), ...each('fg', seq(2), i => arrow(112 + i * 118, 231, 130 + i * 118, 231, 'dim')) });

export const n14 = {
  cover: [1, '10 24 340 140'],
  frames: [
    { say: '对象有方法，也就是一段代码。这段代码放在哪？', en: 'where are **methods** stored?', draw: { m: tile(130, 40, 100, 44, '方法（代码）', 'l', W), g1: arrow(150, 90, 96, 140, 'a'), g2: arrow(210, 90, 264, 140, 'b'), a: tile(20, 146, 140, 56, '外部文件\nexternal files', 'a', W), b: tile(200, 146, 140, 56, '数据库\nthe database', 'b', W) } },
    { say: '放在[a:外部文件]：像传统 DBMS 的**函数库**，程序把它链接进来。', en: 'like **function libraries** or **APIs**', draw: { f: box(14, 30, 140, 120, '外部文件', 'a'), m: tile(34, 72, 100, 44, '方法', 'l', W), g: arrow(160, 94, 204, 94, 'a'), p: box(210, 30, 136, 120, '程序'), m2: tile(228, 72, 100, 44, '方法', 'l', { cls: 'word', from: { x: 34, y: 72 } }) } },
    { say: '什么时候绑上？**编译和链接**的时候，运行之前就定了。', en: 'bound at **compile and link time**', draw: { f: box(14, 30, 140, 120, '外部文件', 'a'), m: tile(34, 72, 100, 44, '方法', 'l', W), p: box(210, 30, 136, 120, '程序'), m2: tile(228, 72, 100, 44, '方法', 'l', W), ...phase([0, 1]) } },
    { say: '放在[b:数据库]里：方法和数据住在一起。', en: 'stored **in the database**', draw: { d: box(14, 30, 160, 140, '数据库', 'b'), m: tile(30, 64, 128, 40, '方法', 'l', W), o: tile(30, 114, 128, 40, '数据', '', W), p: box(224, 50, 124, 100, '程序') } },
    { say: '这时要等到**运行**了，才把方法动态绑上。', en: '**dynamically bound** at **run time**', draw: { d: box(14, 30, 160, 140, '数据库', 'b'), m: tile(30, 64, 128, 40, '方法', 'l', W), o: tile(30, 114, 128, 40, '数据', '', W), p: box(224, 50, 124, 100, '程序'), g: arrow(162, 84, 236, 98, 'ok'), m2: tile(240, 84, 92, 40, '方法', 'l', { cls: 'word', from: { x: 30, y: 64 } }), ...phase([2]) } },
    { say: '看时间认：编译、链接是外部文件，运行时是数据库里。', en: '**compile / link** → files; **run time** → database', draw: cue([['compile, link', '外部文件', 'external files', 'a'], ['function library', '外部文件', 'external files', 'a'], ['run time,\ndynamic', '数据库里', 'in the database', 'b']], { w: 116 }) },
  ],
  after: 5, at: { 'q21.0': 4, 'q21.1': 1 },
};

// ---- 方法存进数据库的 5 个好处 ----
const apps3 = (tone = '') => each('p', seq(3), i => tile(16 + i * 116, 200, 96, 40, `程序 ${i + 1}`, tone, W));
const one = (t = '方法', tone = 'l', name = '数据库') => ({ d: box(100, 36, 160, 92, name, 'b'), m: tile(124, 70, 112, 40, t, tone, W) });
const fan = tone => each('g', seq(3), i => arrow(140 + i * 40, 134, 64 + i * 116, 194, tone));

export const n15 = {
  cover: [1, '10 30 340 216'],
  frames: [
    { say: '方法不放数据库里，每个程序就得[bad:各放一份]。', en: 'every program has its own copy', draw: { ...each('b', seq(3), i => box(12 + i * 116, 70, 104, 140, `程序 ${i + 1}`)), ...each('c', seq(3), i => tile(22 + i * 116, 120, 84, 44, '同一段代码', 'bad', W)) } },
    { say: '好处 1：放进数据库，只存**一份**。没有重复代码。', en: '**eliminates redundant code**', draw: { ...one(), ...apps3(), ...fan('l') } },
    { say: '好处 2：只改**一个地方**，所有程序自动用上新的。', en: '**simplifies modifications**', draw: { ...one('方法（新）', 'ok'), ...apps3('ok'), ...fan('ok') } },
    { say: '好处 3：**更安全**。数据库的安全机制，连方法一起保护。', en: '**more secure**', draw: { ...one('方法', 'l', '数据库，有安全机制'), ok: tile(16, 200, 96, 40, '有权限 ✓', 'ok', W), no: tile(248, 200, 96, 40, '没权限', 'bad', W), g0: arrow(64, 194, 140, 134, 'ok'), g2: line(296, 194, 240, 150, 'bad', { cls: 'dash' }), x: label(234, 144, '✕', 'bad', BIG) } },
    { say: '好处 4：几个用户**同时**用，数据库自己会管。', en: '**shared concurrently**', draw: { ...one(), ...each('p', seq(3), i => tile(16 + i * 116, 200, 96, 40, `用户 ${i + 1}`, ['a', 'b', ''][i], W)), ...each('g', seq(3), i => arrow(64 + i * 116, 194, 140 + i * 40, 134, ['a', 'b', ''][i])) } },
    { say: '好处 5：**完整性更好**。同一条约束，对哪个程序都一样。', en: '**improved integrity**: the same constraints for every application', draw: { ...one('余额不能小于 0', 'ok'), ...apps3(), ...fan('ok') } },
    { say: '5 个好处，看题里的词来认。', en: 'match the **keyword** to the benefit', draw: cue([['only once', '没有重复代码', 'no redundant code'], ['one place', '修改更简单', 'simpler modification'], ['security', '更安全', 'more secure'], ['at the same time', '并发共享', 'shared concurrently'], ['constraints', '完整性更好', 'improved integrity']], { w: 118 }) },
  ],
  after: 6, at: { 'q22.0': 2, 'q22.1': 1 },
};

// ---- 优点 ----
export const n16 = {
  cover: [2, '10 60 340 180'],
  frames: [
    { say: '优点 1：**建模更丰富**。状态、行为、关系，都放在对象上。', en: '**state and behaviour** together with **relationships**', draw: { b: box(20, 50, 180, 190, '客户 Aina', 'l'), s: tile(38, 84, 144, 40, '状态：槟城，900', 'a', W), h: tile(38, 134, 144, 40, '行为：存钱、改地址', 'b', W), r: tile(38, 184, 144, 40, '关系：她的订单', 'ok', W), g: arrow(206, 204, 250, 204, 'ok'), o: tile(258, 184, 84, 40, '订单 7', '', W) } },
    { say: '真实世界里一个东西，库里也是一个。更**贴近真实世界**。', en: 'closer to the **real world**', draw: { h1: label(90, 60, '真实世界', '', BIG), h2: label(270, 60, 'OODBMS', 'l', BIG), a: tile(34, 86, 112, 44, '一位客户', '', W), b: tile(34, 160, 112, 44, '一张订单', '', W), g1: arrow(154, 108, 206, 108, 'l'), g2: arrow(154, 182, 206, 182, 'l'), a2: tile(214, 86, 112, 44, '一个客户对象', 'l', W), b2: tile(214, 160, 112, 44, '一个订单对象', 'l', W) } },
    { say: '优点 2：**可扩展**。拿已有的类型，造出新类型。', en: '**extensibility**: **new data types** from existing ones', draw: { a: tile(20, 80, 100, 44, 'x: 小数', 'a', W), b: tile(20, 160, 100, 44, 'y: 小数', 'a', W), g1: arrow(126, 102, 180, 132, 'l'), g2: arrow(126, 182, 180, 152, 'l'), n: box(188, 90, 152, 110, 'Coordinate（新）', 'l'), n1: tile(204, 122, 120, 28, 'x', 'a', D), n2: tile(204, 156, 120, 28, 'y', 'a', D) } },
    { say: '① 共有的属性提到**父类**，只写一次，冗余少了。', en: 'factoring out into a **superclass** reduces **redundancy**', draw: { p: box(100, 20, 160, 76, 'Person', 'l'), pn: tile(116, 50, 128, 32, 'name，telNo', 'l', { cls: 'data', from: { x: 116, y: 210 } }), g1: arrow(100, 166, 150, 102), g2: arrow(260, 166, 210, 102), a: box(24, 172, 140, 84, 'Staff'), a1: tile(40, 206, 108, 32, 'salary', '', D), b: box(196, 172, 140, 84, 'Client'), b1: tile(212, 206, 108, 32, 'maxRent', '', D) } },
    { say: '② **重写**：特殊情况自己改一下，别人不受影响。', en: '**overriding** handles **special cases**', draw: { p: tile(110, 40, 140, 44, 'Staff：按月薪算', '', W), g1: arrow(96, 156, 150, 90), g2: arrow(264, 156, 210, 90), a: tile(24, 162, 140, 50, 'Manager\n照样按月薪算', '', W), b: tile(196, 162, 140, 50, 'SalesStaff\n月薪 + 提成', 'l', W), l: label(266, 236, '只有它不一样', 'l') } },
    { say: '③ 类可以**重用**：开发更快，也更好维护。', en: '**reusability**: faster development', draw: { c: tile(130, 50, 100, 44, 'Person', 'l', D), ...each('g', seq(3), i => arrow(150 + i * 30, 100, 64 + i * 116, 164, 'l')), ...each('p', seq(3), i => tile(16 + i * 116, 170, 96, 44, ['银行系统', '学校系统', '医院系统'][i], '', W)) } },
    { say: '两个优点，看词认。', en: 'match the **keyword** to the advantage', draw: cue([['real world', '建模更丰富', 'enriched modelling'], ['state, behaviour', '建模更丰富', 'enriched modelling'], ['new types from\nexisting ones', '可扩展', 'extensibility', 'ok'], ['overriding', '可扩展', 'extensibility', 'ok']], { w: 122 }) },
  ],
  after: 6, at: { 'q23.0': 2, 'q23.1': 0 },
};

export const n17 = {
  cover: [5, '0 50 360 190'],
  frames: [
    { say: '优点 3：**没有阻抗失配**。写程序、查数据，用同一种语言。', en: '**removal of impedance mismatch**', draw: { a: box(14, 50, 150, 180, '以前：两种语言', 'dim'), a1: tile(30, 86, 118, 48, '编程语言', 'a', W), a2: tile(30, 164, 118, 48, 'SQL', 'b', W), ax: label(89, 149, '✕', 'bad', BIG), b: box(196, 50, 150, 180, 'OODBMS', 'ok'), b1: tile(212, 86, 118, 126, '同一种语言', 'ok', W) } },
    { say: '优点 4：**查询表达力更强**。从一个对象走到下一个。', en: '**navigational** access', draw: { ...each('o', seq(3), i => tile(14 + i * 122, 120, 88, 46, ['客户 Aina', '订单 7', '商品 茶杯'][i], 'l', W)), ...each('g', seq(2), i => arrow(108 + i * 122, 143, 130 + i * 122, 143, 'l')) } },
    { say: '优点 5：**支持模式演化**。有继承，结构清楚又直观。', en: '**schema evolution**: **generalization and inheritance**', draw: { ...cls('p', 138, 50, 'Person', 'l'), ...cls('a', 60, 150, 'Staff', ''), ...cls('b', 216, 150, 'Client', ''), ...cls('c', 60, 236, 'Manager', 'ok', { from: { x: -90, y: 236 } }), g1: arrow(102, 146, 160, 90), g2: arrow(258, 146, 200, 90), g3: arrow(102, 232, 102, 190, 'ok'), t: text(156, 253, '要加一个，就接在这里', 'ok') } },
    { say: '优点 6：**支持长事务**。不一定要死守可串行化。', en: '**long-duration transactions**: a **different protocol**', draw: { a: tile(14, 80, 120, 46, '关系 DBMS', 'dim', W), g1: arrow(140, 103, 176, 103, 'dim'), a2: tile(184, 80, 162, 46, '一定要可串行化', 'dim', W), b: tile(14, 170, 120, 46, '有些 OODBMS', 'l', W), g2: arrow(140, 193, 176, 193, 'l'), b2: tile(184, 170, 162, 46, '用别的协议', 'ok', W) } },
    { say: '优点 7：适合**高级应用**。这四样，传统 DBMS 不太成功。', en: '**CAD, CASE, OIS, multimedia**', draw: each('k', seq(4), i => tile(i % 2 ? 188 : 14, 62 + (i >> 1) * 92, 158, 72, ['CAD\n电脑辅助设计', 'CASE\n电脑辅助软件工程', 'OIS\n办公信息系统', 'multimedia\n多媒体'][i], 'l', W)) },
    { say: '优点 8：**性能更好**。OO1 测试里，平均快 [ok:30 倍]。', en: '**OO1 benchmark**: on average **30-fold**', draw: { h: text(14, 66, '快多少'), a: text(14, 118, 'RDBMS'), a1: tile(90, 104, 9, 30, '', 'dim'), a2: text(108, 119, '1 倍', 'dim'), b: text(14, 188, 'OODBMS', 'ok'), b1: tile(90, 174, 256, 30, '30 倍', 'ok', W) } },
    { say: '别混：**30 倍**是性能；**30%** 是转格式花掉的工作量。', en: '**30-fold** (performance) ≠ **30%** (effort)', draw: cue([['30 times,\n30-fold', '性能更好', 'OO1 benchmark', 'ok'], ['30%', '转换数据格式的工作量', 'impedance mismatch', 'bad']], { w: 110 }) },
    { say: '几个最常考的，看词认。', en: 'match the **keyword** to the advantage', draw: cue([['one language', '没有阻抗失配', 'no impedance mismatch'], ['navigational', '查询表达力更强', 'more expressive queries'], ['serializability', '支持长事务', 'long transactions'], ['CAD, CASE', '适合高级应用', 'advanced applications']], { w: 112 }) },
  ],
  after: 7, at: { q24: 5, q25: 0 },
};

// ---- 缺点 ----
export const n18 = {
  cover: [4, '10 50 340 200'],
  frames: [
    { say: '缺点 1：没有**通用的数据模型**。各家做各家的。', en: '**lack of universal data model**', draw: { h1: label(90, 48, '关系型', '', BIG), h2: label(270, 48, '面向对象', 'l', BIG), a: tile(30, 70, 120, 44, '一个关系模型', 'ok', W), ...each('g', seq(3), i => line(90, 118, 40 + i * 50, 156, 'ok')), ...each('p', seq(3), i => tile(18 + i * 50, 158, 44, 36, `产品${i + 1}`, '', W)), ...each('m', seq(3), i => tile(200 + i * 50, 70, 44, 44, `模型${i + 1}`, 'bad', W)), ...each('h', seq(3), i => line(222 + i * 50, 118, 222 + i * 50, 156, 'bad')), ...each('q', seq(3), i => tile(200 + i * 50, 158, 44, 36, `产品${i + 1}`, '', W)) } },
    { say: '不过 **ODMG** 的对象模型，已经成了[l:事实上的]标准。', en: 'ODMG: the [l:de facto] **standard**', draw: { o: tile(90, 56, 180, 48, 'ODMG 对象模型', 'l', W), ...each('g', seq(3), i => arrow(76 + i * 104, 176, 130 + i * 50, 110, 'l')), ...each('p', seq(3), i => tile(34 + i * 104, 180, 84, 40, `产品${i + 1}`, '', W)), t: label(180, 250, '没人规定，但大家都照着做', 'dim') } },
    { say: '缺点 2：**缺经验**。它给程序员用，不是给普通用户用。', en: 'for **programmers**, not for **naive end-users**', draw: { a: tile(20, 90, 140, 54, '程序员\nprogrammers', 'ok', W), b: tile(200, 90, 140, 54, '普通用户\nend-users', 'bad', W), l1: label(90, 172, '给他们用 ✓', 'ok', BIG), l2: label(270, 172, '不是给他们 ✕', 'bad', BIG) } },
    { say: '缺点 3：**缺标准**。没有标准的面向对象查询语言。', en: 'no **standard query language** for objects', draw: { a: tile(20, 80, 140, 44, '关系型', '', W), g1: arrow(168, 102, 204, 102), a2: tile(212, 80, 130, 44, 'SQL ✓', 'ok', W), b: tile(20, 170, 140, 44, '面向对象', 'l', W), g2: arrow(168, 192, 204, 192, 'l'), b2: tile(212, 170, 130, 44, '没有 ✕', 'bad', W) } },
    { say: '缺点 4：**竞争**。对手用户多、经验多，还有 SQL。', en: '**competition**: RDBMS and **ORDBMS**', draw: { h: text(14, 66, '用户数', 'dim'), ...each('n', seq(3), i => text(14, 104 + i * 56, ['RDBMS', 'ORDBMS', 'OODBMS'][i], i === 2 ? 'l' : '')), a: tile(90, 90, 250, 28, '', ''), b: tile(90, 146, 160, 28, '', ''), c: tile(90, 202, 34, 28, '', 'l') } },
    { say: '三个“标准”别混：事实上的、正式批准的、没有的。', en: '**de facto** ≠ **approved** ≠ none', draw: cue([['ODMG object model', '事实上的标准', 'de facto standard'], ['SQL', '正式批准的标准', 'approved standard', 'ok'], ['object query\nlanguage', '没有标准', 'no standard', 'bad']], { w: 134 }) },
  ],
  after: 5, at: { q26: 5, q29: 4 },
};

export const n19 = {
  cover: [1, '2 20 356 230'],
  frames: [
    { say: '缺点 5：想查得快，就得看**里面怎么做的**。[bad:封装被破坏]。', en: '**query optimization** compromises **encapsulation**', draw: { b: box(150, 50, 190, 190, '一个对象', 'l'), i: tile(168, 86, 154, 40, '外面只看接口', 'ok', W), h: tile(168, 160, 154, 56, '里面怎么实现\n（本来要藏起来）', 'bad', W), q: tile(10, 166, 86, 44, '查询优化', 'bad', W), g: arrow(102, 188, 160, 188, 'bad') } },
    { say: '缺点 6：**对象级加锁**。锁一个类，下面一整串都要锁。', en: '**locking at object level**: a whole **inheritance hierarchy**', draw: { ...cls('p', 138, 30, 'Person 锁', 'bad'), ...cls('a', 50, 120, 'Staff 锁', 'bad'), ...cls('b', 226, 120, 'Client 锁', 'bad'), ...cls('c', 8, 206, 'Manager 锁', 'bad'), ...cls('d', 104, 206, 'Sales 锁', 'bad'), g1: arrow(92, 116, 162, 70), g2: arrow(268, 116, 198, 70), g3: arrow(50, 202, 80, 160), g4: arrow(146, 202, 104, 160), t: label(268, 224, '会拖慢性能', 'bad', BIG) } },
    { say: '缺点 7：**复杂**。功能多了，系统就更复杂。', en: 'more **functionality** → more **complexity**', draw: { a: box(20, 90, 130, 120, '关系 DBMS'), ...each('x', seq(2), i => tile(34, 124 + i * 40, 102, 30, '功能', '', W)), b: box(190, 40, 156, 220, 'OODBMS', 'l'), ...each('y', seq(5), i => tile(206, 72 + i * 36, 124, 28, '功能', 'l', W)) } },
    { say: '缺点 8：多数**没有视图**，也就没有视图的好处。', en: '**lack of support for views**', draw: { v: tile(20, 56, 130, 46, '视图 view ✕', 'bad', W), ...each('g', seq(4), i => line(156, 80, 196, 60 + i * 56, 'dim')), ...each('k', seq(4), i => tile(202, 40 + i * 56, 146, 42, ['数据独立性\ndata independence', '安全性\nsecurity', '降低复杂度\nless complexity', '按需定制\ncustomization'][i], 'dim', W)) } },
    { say: '缺点 9：**安全太粗**。有，但不能只给一个对象的权限。', en: '**coarse-grained** security', draw: { h1: label(90, 48, '想要的'), h2: label(270, 48, '只能这样', 'bad'), a: box(30, 66, 120, 150, '数据库'), ...each('x', seq(3), i => tile(46, 98 + i * 38, 88, 30, `对象 ${i + 1}`, i === 1 ? 'ok' : 'dim', W)), b: box(210, 66, 120, 150, '数据库', 'bad'), ...each('y', seq(3), i => tile(226, 98 + i * 38, 88, 30, `对象 ${i + 1}`, 'bad', W)), l1: label(90, 242, '只看这一个', 'ok'), l2: label(270, 242, '要给就全给', 'bad') } },
    { say: '5 个缺点，看词认。', en: 'match the **keyword** to the weakness', draw: cue([['how implemented', '破坏封装', 'encapsulation'], ['hierarchy locked', '对象级加锁', 'object-level locking'], ['functionality', '复杂', 'complexity'], ['independence', '没有视图', 'no views'], ['coarse', '安全太粗', 'security']], { w: 122 }) },
  ],
  after: 5, at: { q27: 0, q28: 4 },
};
