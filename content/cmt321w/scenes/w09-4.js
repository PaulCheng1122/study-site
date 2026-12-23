// 第 9 周 ④：透明性
import { box, tile, text, label, code, line, arrow, each } from '../../../assets/draw.js';
import { SX, W, BIG, seq, cue, sites } from './parts.js';

// 右边三行：整张表、片段、站点。see：用户要自己写到哪几行，其余的藏起来
const Y = [30, 118, 206], XR = 208;
const world = (see, all) => {
  const t = i => (all ? '' : see.includes(i) ? 'l' : 'dim');
  return {
    n0: text(XR, Y[0] - 10, '原来的表', t(0)), n1: text(XR, Y[1] - 10, '片段', t(1)), n2: text(XR, Y[2] - 10, '站点', t(2)),
    c: tile(XR, Y[0] + 4, 144, 34, 'Customer', t(0), { cls: 'data' }),
    ...each('f', [0, 1], i => tile(XR + i * 78, Y[1] + 4, 66, 34, `C${i + 1}`, t(1), { cls: 'data' })),
    ...each('s', [0, 1], i => tile(XR + i * 78, Y[2] + 4, 66, 34, `SITE ${i + 3}`, t(2), { cls: 'data' })),
    ...each('u', [0, 1], i => line(XR + 33 + i * 78, Y[0] + 38, XR + 33 + i * 78, Y[1] - 20, 'dim')),
    ...each('v', [0, 1], i => line(XR + 33 + i * 78, Y[1] + 38, XR + 33 + i * 78, Y[2] - 20, 'dim')),
  };
};
// 左边是用户写的 SQL；[l] 那几行是他必须知道的
const sql = (rows, y = 52) => ({ q: box(4, y - 26, 188, rows.length * 24 + 34, '用户写的 SQL'), ...Object.assign({}, ...rows.map(([t, tone], i) => ({ [`l${i}`]: code(14, y + 14 + i * 24, t.replace(/^ +/, m => '\u00a0'.repeat(m.length)), tone) }))) });
const lev = (i, name, zh, write, tone) => ({ [`b${i}`]: tile(8, 26 + i * 86, 46, 60, ['最高', '中间', '最低'][i], tone, { cls: 'word' }), [`e${i}`]: text(68, 38 + i * 86, name, tone, { cls: 'big' }), [`z${i}`]: text(68, 58 + i * 86, zh), [`w${i}`]: text(68, 78 + i * 86, write, tone) });

export const n07 = {
  cover: [4, '0 10 360 244'],
  frames: [
    { say: '客户表切成 C1、C2，放在两个站点。用户来查，要写多细？', en: 'three **levels** of distribution transparency', draw: { ...world([], true), a: tile(40, 104, 110, 40, '用户', '', { cls: 'word' }), g: arrow(154, 124, 200, 124, '') } },
    { say: '最省事的：只写[l:原来的表名]。切没切、放在哪，都不用管。', en: 'only the original **relation name**', draw: { ...world([0]), ...sql([['SELECT name'], ['FROM Customer', 'l'], ["WHERE city = 'KL'"]]) } },
    { say: '**分片**被藏起来了，所以叫**分片透明性**。它[ok:最高]。', en: '**fragmentation transparency**: the [ok:highest] level', draw: { ...world([0]), ...sql([['SELECT name'], ['FROM Customer', 'l'], ["WHERE city = 'KL'"]]), h: text(14, 176, '藏起来：分片、位置', 'ok') } },
    { say: '中间一层：要写[l:片段名]，不用写在哪。藏起来的是**位置**。', en: '**location transparency**: the **middle** level', draw: { ...world([1]), ...sql([['SELECT name'], ['FROM C1', 'l'], ['UNION'], ['SELECT name'], ['FROM C2', 'l']]), h: text(14, 226, '藏起来：位置', 'ok') } },
    { say: '最低一层：[l:片段名和站点]都得自己写。', en: '**local mapping transparency**: the [bad:lowest] level', draw: { ...world([1, 2]), ...sql([['SELECT name'], ['FROM C1 AT SITE 3', 'l'], ['UNION'], ['SELECT name'], ['FROM C2 AT SITE 4', 'l']]), h: text(14, 226, '分片、位置都没藏', 'bad') } },
    { say: '记法：名字里说的那样东西，是**被藏起来的**，不是你要知道的。', en: 'X **transparency** = X is **hidden** from the user',
      draw: { ...lev(0, 'Fragmentation transparency', '分片透明性', '写：Customer', 'ok'), ...lev(1, 'Location transparency', '位置透明性', '写：C1、C2', 'l'), ...lev(2, 'Local mapping transparency', '本地映射透明性', '写：C1 AT SITE 3 …', 'b') } },
  ],
  after: 5, at: { 'q03.0': 2, 'q03.1': 3, 'q03.2': 4 },
};

// ---- 三个站点，常用的几样 ----
const I3 = [0, 1, 2], CN = ['槟城', '吉隆坡', '怡保'], CT = ['a', 'b', 'l'], DATA = { cls: 'data' };
const st = (tone = [], { y = 150, h = 92, name = CN } = {}) => each('s', I3, i => box(SX[i], y, 104, h, name[i], tone[i]));
const it = (list, tone = [], { y = 188, h = 34, p = 'd' } = {}) => each(p, I3, i => list[i] && tile(SX[i] + 10, y, 84, h, list[i], tone[i], W));
const net = (y = 266, tone = 'dim', top = 242) => ({ net: line(60, y, 300, y, tone), ...each('w', I3, i => line(SX[i] + 52, top, SX[i] + 52, y, tone)) });
const fan = (tone, { y = 74, y2 = 144, p = 'g', back = false, wait = 120 } = {}) => each(p, I3, i => (back ? arrow(SX[i] + 52, y2, 140 + i * 40, y, tone, { wait: i * wait }) : arrow(140 + i * 40, y, SX[i] + 52, y2, tone, { wait: i * wait })));

// ---- 4 大类 ----
const FOUR = ['分布 distribution', '事务 transaction', '性能 performance', 'DBMS'];
export const n01 = {
  cover: [1, '0 40 360 206'],
  frames: [
    { say: '分布式的麻烦事，系统替用户[ok:挡住]。这就叫**透明性**。', en: 'transparency **hides implementation details**', draw: { u: tile(120, 16, 120, 36, '用户', '', W), k: tile(20, 78, 320, 36, 'DDBMS 挡在中间', 'ok', W), ...st(['dim', 'dim', 'dim']), ...it(['片段 1', '片段 2', '片段 3'], ['dim', 'dim', 'dim']), ...net() } },
    { say: '① **分布**：分成好几块的数据，看起来是[l:一整个]。', en: '[l:distribution] transparency', draw: { w: tile(60, 50, 240, 44, '一个数据库', 'l', W), ...st(['dim', 'dim', 'dim']), ...it(['片段 1', '片段 2', '片段 3'], CT), ...each('g', I3, i => line(SX[i] + 52, 150, 110 + i * 70, 94, 'dim')) } },
    { say: '② **事务**：跨几个站点做事，数据库还是[ok:完整、一致]的。', en: '[l:transaction] transparency', draw: { w: tile(110, 34, 140, 38, '一个事务', 'l', W), ...fan('l'), ...st(['ok', 'ok', 'ok']), ...it(['改好了', '改好了', '改好了'], ['ok', 'ok', 'ok']) } },
    { say: '③ **性能**：和集中式的[ok:一样快]，不因为分布变慢。', en: '[l:performance] transparency', draw: { a: text(14, 110, '集中式'), ab: tile(84, 90, 200, 38, '', 'dim'), b: text(14, 180, 'DDBMS'), bb: tile(84, 160, 200, 38, '', 'ok'), e: line(284, 78, 284, 212, 'ok'), t: label(284, 232, '一样快', 'ok', BIG) } },
    { say: '④ **DBMS**：各站点装的产品不一样，用户[ok:看不出来]。', en: '[l:DBMS] transparency', draw: { u: tile(80, 40, 200, 38, '看起来都一样', 'l', W), ...st(['dim', 'dim', 'dim']), ...it(['产品 A', '产品 B', '产品 C'], CT) } },
    { say: '藏多少，各系统**不一样**。也不是人人都赞成**全藏**。', en: '**various levels**; full transparency is **not universally accepted**', draw: { ...each('b', I3, i => tile(20, 70 + i * 62, [90, 190, 300][i], 40, ['藏一点', '藏一半', '全藏 full'][i], ['dim', '', 'l'][i], W)), t: label(180, 266, '都叫透明性，只是程度不同', 'ok') } },
    { say: '就这 4 类。[bad:Security]、[bad:Storage] 是选项里编出来的。', en: 'distribution, transaction, performance, DBMS', draw: { ...each('f', [0, 1, 2, 3], i => tile(12, 48 + i * 54, 160, 40, FOUR[i], 'ok', W)), mid: line(186, 40, 186, 256, 'dim'), x0: tile(200, 48, 150, 40, 'Security ✕', 'bad', W), x1: tile(200, 102, 150, 40, 'Storage ✕', 'bad', W), t: label(275, 172, '没有这两类', 'bad') } },
    { say: '分片、位置、复制这几个，都在[l:分布]**下面**，不是大类。', en: 'they are levels of [l:distribution] transparency', draw: { ...each('f', [0, 1, 2, 3], i => tile(6 + i * 89, 26, 81, 40, ['分布', '事务', '性能', 'DBMS'][i], i ? 'dim' : 'l', W)), v: line(46, 66, 46, 262, 'l'), ...each('k', [0, 1, 2, 3, 4], i => line(46, 98 + i * 41, 70, 98 + i * 41, 'l')), ...each('d', [0, 1, 2, 3, 4], i => tile(70, 82 + i * 41, 220, 32, ['分片 fragmentation', '位置 location', '复制 replication', '本地映射 local mapping', '命名 naming'][i], '', W)) } },
  ],
  after: 6, at: { q01: 6, q02: 5 },
};

// ---- 分布透明性：用户要知道多少 ----
const know = (list, tone = 'l') => ({ kb: box(4, 60, 170, 160, '用户要知道'), ...Object.fromEntries(list.map((t, i) => [`k${i}`, tile(18, 92 + i * 56, 142, 40, t, tone, W)])) });
const step3 = (i, zh, en, n) => ({ [`p${i}`]: tile(10 + i * 116, 56 + i * 56, 108, 212 - i * 56, '', ['ok', 'l', 'b'][i]), [`z${i}`]: label(64 + i * 116, 80 + i * 56, zh, ['ok', 'l', 'b'][i], BIG), [`e${i}`]: label(64 + i * 116, 100 + i * 56, en, ['ok', 'l', 'b'][i]), [`n${i}`]: label(64 + i * 116, 236, n) });
export const n02 = {
  cover: [6, '0 46 360 232'],
  frames: [
    { say: '数据分在各处，可用户看到的是[l:一个整体]。', en: 'a **single, logical entity**', draw: { u: tile(130, 8, 100, 30, '用户', '', W), g: arrow(180, 42, 180, 62, 'l'), w: tile(60, 66, 240, 44, '一个数据库', 'l', W), ...st(['dim', 'dim', 'dim']), ...it(['片段 1', '片段 2', '片段 3'], ['dim', 'dim', 'dim']) } },
    { say: '**分片透明性**，最高：[ok:切没切都不用知道]。', en: '**fragmentation** transparency: the [ok:highest]', draw: { ...world([0]), ...know(['只要表名'], 'ok') } },
    { say: '**位置透明性**，中间：要知道[l:怎么切]，不用知道放哪。', en: '**location** transparency: the middle', draw: { ...world([1]), ...know(['怎么切的']) } },
    { say: '**复制透明性**：有几份副本不用管。有了位置透明，它就有了。', en: '**replication** transparency: implied by location', draw: { u: tile(20, 100, 110, 40, '用户只管用 C1', '', W), g: arrow(134, 120, 172, 120, 'ok'), k: tile(176, 80, 24, 80, '', 'ok'), ...each('c', I3, i => tile(226, 66 + i * 42, 110, 32, `C1 副本 ${i + 1}`, 'dim', W)), t: label(188, 186, '挡住', 'ok') } },
    { say: '**本地映射透明性**，最低：怎么切、放哪，[bad:都得知道]。', en: '**local mapping** transparency: the [bad:lowest]', draw: { ...world([1, 2]), ...know(['怎么切的', '放在哪里']) } },
    { say: '**命名透明性**：每样东西的名字，全系统里不能[bad:重名]。', en: '**naming** transparency: **unique** names', draw: { ...st(['', '', ''], { y: 90 }), ...it(['Branch', '', 'Branch'], ['bad', '', 'bad'], { y: 128 }), h: line(60, 206, 300, 206, 'bad'), h0: line(60, 182, 60, 206, 'bad'), h1: line(300, 182, 300, 206, 'bad'), t: label(180, 228, '两个站点起了一样的名字 ✕', 'bad') } },
    { say: '台阶越[ok:高]，用户要知道的越[ok:少]。', en: '[ok:higher] level = the user knows [ok:less]', draw: { ...step3(0, '分片透明', 'fragmentation', '不用知道'), ...step3(1, '位置透明', 'location', '知道怎么切'), ...step3(2, '本地映射', 'local mapping', '切和放都知道') } },
  ],
  after: 6, at: { q23: 0 },
};

// ---- 员工表的例子：S1 放工资用的几列，S21、S22、S23 按分行切 ----
const FS = ['S1', 'S21', 'S22', 'S23'], AT = [5, 3, 5, 7];
const staffW = see => { const t = i => (see.includes(i) ? 'l' : 'dim'); return {
  n0: text(XR, Y[0] - 10, '原来的表', t(0)), n1: text(XR, Y[1] - 10, '片段', t(1)), n2: text(XR, Y[2] - 10, '放在哪个站点', t(2)),
  c: tile(XR, Y[0] + 4, 144, 34, 'Staff', t(0), DATA),
  ...each('f', [0, 1, 2, 3], i => tile(XR + i * 37, Y[1] + 4, 33, 34, FS[i], t(1), DATA)), ...each('s', [0, 1, 2, 3], i => tile(XR + i * 37, Y[2] + 4, 33, 34, `${AT[i]}`, t(2), DATA)),
  ...each('u', [0, 1, 2, 3], i => line(XR + 16 + i * 37, Y[0] + 38, XR + 16 + i * 37, Y[1] - 18, 'dim')), ...each('v', [0, 1, 2, 3], i => line(XR + 16 + i * 37, Y[1] + 38, XR + 16 + i * 37, Y[2] - 18, 'dim')),
}; };
const MGR = [['SELECT fName, lName'], ['FROM Staff', 'l'], ["WHERE position ="], ["      'Manager'"]];
export const n03 = {
  cover: [2, '0 10 360 244'],
  frames: [
    { say: '集中式系统里，查所有经理的名字，这样写。', en: 'SQL in a **centralized** system', draw: { ...sql(MGR), db: box(XR, 40, 144, 130, '一台电脑'), c: tile(XR + 14, 84, 116, 40, 'Staff', 'l', DATA) } },
    { say: '现在 Staff 切成 4 块，放在 3 个站点。SQL [ok:一个字都不用改]。', en: 'the **same SQL**', draw: { ...sql(MGR), ...staffW([0, 1, 2]), t: text(14, 200, '还是这一句', 'ok', BIG) } },
    { say: '用户写的是[l:原来的表名]。片段名、站点，都不用写。', en: 'neither **fragment names** nor **data locations**', draw: { ...sql(MGR), ...staffW([0]) } },
    { say: '用户根本[ok:不知道]数据被切过。所以它是**最高**的一层。', en: 'users are **not aware**: the [ok:highest level]', draw: { u: tile(20, 100, 120, 44, '用户：就一张表', 'ok', W), g: arrow(144, 122, 200, 122, 'ok'), ...staffW([0]) } },
    { say: '认法：FROM 后面是[l:整张表的名字]，就是**分片透明性**。', en: 'FROM [l:Staff] → **fragmentation transparency**', draw: { a: tile(16, 118, 130, 48, 'FROM Staff', 'l', DATA), g: arrow(152, 142, 184, 142, 'dim'), z: text(196, 132, '分片透明性', 'l', BIG), e: text(196, 154, 'fragmentation', 'l') } },
  ],
  after: 4, at: {},
};

const cols = (p, x, y, head, name, tone, rows) => ({ [`${p}n`]: text(x, y - 14, name, tone, BIG), ...each(`${p}h`, [0, 1], c => ({ ...tile(x + c * 74, y, 74, 26, head[c], tone), cls: 'head' })), ...Object.assign({}, ...rows.map((r, i) => each(`${p}${i}`, [0, 1], c => tile(x + c * 74, y + 26 + i * 26, 74, 26, r[c], c ? tone : 'l')))) });
const SUB = [['SELECT fName, lName'], ['FROM S21', 'l'], ['WHERE staffNo IN ('], ['  SELECT staffNo'], ['  FROM S1', 'l'], ["  WHERE position ="], ["        'Manager')"]];
export const n04 = {
  cover: [1, '4 80 352 110'],
  frames: [
    { say: '中间一层：要知道[l:怎么切的]，**不用知道**放在哪。', en: '**middle level**: how it is fragmented, not **where**', draw: { ...staffW([1]), kb: box(4, 60, 180, 160, '用户'), k0: tile(18, 92, 152, 40, '怎么切：要知道', 'l', W), k1: tile(18, 148, 152, 40, '放在哪：不用', 'ok', W) } },
    { say: '查经理的名字：[a:职位]在 S1，[b:名字]在 S21。**切开了**。', en: '**different vertical fragments**', draw: { ...cols('p', 10, 100, ['staffNo', 'position'], 'S1', 'a', [['E07', 'Manager'], ['E12', 'Assistant']]), ...cols('q', 202, 100, ['staffNo', 'fName'], 'S21', 'b', [['E07', 'Mei'], ['E12', 'Arun']]), g: arrow(162, 139, 198, 139, 'l'), t: label(180, 210, '靠 staffNo 对上', 'l') } },
    { say: '所以要写**子查询**：先去 S1 找经理，再到 S21 拿名字。', en: 'a **join or subquery** is needed', draw: { ...sql(SUB), ...staffW([1]) } },
    { say: 'S21、S22、S23 **各写一遍**，再用 UNION 连起来。', en: '**UNION** of three queries', draw: { ...each('b', I3, i => tile(40, 40 + i * 82, 280, 46, `从 ${FS[i + 1]} 拿名字，条件去 S1 里找`, 'l', W)), ...each('u', [0, 1], i => label(180, 104 + i * 82, 'UNION', '', BIG)) } },
    { say: '认法：FROM 后面是[l:片段名]，又**没有** AT SITE。', en: 'FROM [l:S21] → **location transparency**', draw: { a: tile(16, 118, 130, 48, 'FROM S21', 'l', DATA), g: arrow(152, 142, 184, 142, 'dim'), z: text(196, 132, '位置透明性', 'l', BIG), e: text(196, 154, 'location', 'l') } },
    { say: '名字说的是被藏起来的那样：[ok:位置]藏了，**分片**没藏。', en: '[ok:location] is hidden, fragmentation is not', draw: { a: tile(30, 80, 140, 50, '位置 location', 'ok', W), at: label(100, 154, '藏起来了', 'ok', BIG), b: tile(190, 80, 140, 50, '分片 fragments', 'l', W), bt: label(260, 154, '用户知道', 'l', BIG) } },
  ],
  after: 4, at: { q05: 0 },
};

const SITE = [['SELECT fName, lName'], ['FROM S21 AT SITE 3', 'l'], ['WHERE staffNo IN ('], ['  SELECT staffNo'], ['  FROM S1 AT SITE 5', 'l'], ["  WHERE position ="], ["        'Manager')"]];
export const n06 = {
  cover: [3, '0 40 360 200'],
  frames: [
    { say: '最低一层：[l:怎么切]、[l:放在哪]，用户**都得知道**。', en: 'the [bad:lowest level]: **both** names and locations', draw: { ...staffW([1, 2]), kb: box(4, 60, 180, 160, '用户'), k0: tile(18, 92, 152, 40, '怎么切：要知道', 'l', W), k1: tile(18, 148, 152, 40, '放在哪：要知道', 'l', W) } },
    { say: '每个片段后面，都要写上[l:在哪个站点]。', en: 'FROM S21 [l:AT SITE 3]', draw: { ...sql(SITE), ...staffW([1, 2]) } },
    { say: '有**副本**的话，用哪一份、在哪，也得[bad:自己想]。', en: 'the user must also consider **replication**', draw: { u: tile(16, 110, 110, 44, '用户：用哪份？', 'bad', W), ...each('c', [0, 1], i => box(210, 60 + i * 90, 140, 70, `站点 ${[3, 7][i]}`)), ...each('d', [0, 1], i => tile(224, 86 + i * 90, 112, 32, 'S21', 'l', DATA)), g0: arrow(130, 122, 204, 98, 'bad'), g1: arrow(130, 142, 204, 184, 'bad', { wait: 200 }) } },
    { say: '三层比一比：这一层写得[bad:最长、最费时间]，用户多半不接受。', en: '[bad:complex and time-consuming]', draw: { ...each('n', I3, i => text(10, 72 + i * 70, ['分片透明', '位置透明', '本地映射'][i], ['ok', 'l', 'bad'][i], BIG)), ...each('b', I3, i => tile(84, 54 + i * 70, [54, 190, 268][i], 36, ['1 句', '3 句 UNION', '3 句 UNION，每个都写站点'][i], ['ok', 'l', 'bad'][i], W)) } },
    { say: '看 FROM 后面写了什么，就知道是哪一层。', en: 'look at what follows **FROM**', draw: cue([['FROM Staff', '分片透明性', 'fragmentation: highest', 'ok'], ['FROM S21', '位置透明性', 'location: middle', 'l'], ['FROM S21 AT SITE 3', '本地映射透明性', 'local mapping: lowest', 'b']], { w: 146 }) },
  ],
  after: 4, at: { q06: 3 },
};

// ---- 事务透明性 ----
const GT = (t = '一个全局事务', tone = 'l') => ({ G: tile(100, 28, 160, 40, t, tone, W) });
export const n10 = {
  cover: [1, '0 20 360 226'],
  frames: [
    { say: '一个事务要用的数据，存在**不止一个地方**。这叫分布式事务。', en: '**distributed transaction**: more than one location', draw: { ...GT(), ...fan('l'), ...st(), ...it(['客户', '订单', '库存'], CT) } },
    { say: '它被拆成几个[l:子事务]，**每个站点一个**。', en: '**sub-transactions**, one for each site; an **agent** for each', draw: { ...GT('全局事务', 'dim'), ...st(), ...it(['子事务 1', '子事务 2', '子事务 3'], ['l', 'l', 'l']), ...fan('l') } },
    { say: '数**站点**，别数表。这里有 4 张表、3 个站点，就是 [l:3 个]。', en: 'count the **sites**', draw: { ...st(['l', 'l', 'l'], { h: 116 }), ...it(['表 1', '表 3', '表 4'], ['dim', 'dim', 'dim'], { y: 178, h: 28 }), d9: tile(SX[0] + 10, 212, 84, 28, '表 2', 'dim', W), ...each('n', I3, i => label(SX[i] + 52, 128, `第 ${i + 1} 个`, 'l', BIG)) } },
    { say: '每个子事务、整个全局事务，都要有**原子性**：不能只做一半。', en: '**atomicity** of each sub-transaction and of the whole', draw: { ...GT('全局事务：全成，或全不成', 'ok'), ...st(['ok', 'ok', 'ok']), ...it(['全成\n或全不成', '全成\n或全不成', '全成\n或全不成'], ['ok', 'ok', 'ok'], { h: 42 }) } },
    { say: '同一站点上还有[b:本地事务]在跑，子事务要和它**协调好**。', en: '**synchronise** with [b:local transactions]', draw: { s: box(60, 60, 240, 170, '槟城'), a: tile(76, 100, 96, 44, '子事务', 'l', W), b: tile(188, 100, 96, 44, '本地事务', 'b', W), d: tile(110, 184, 140, 32, '同一份数据', '', W), g: arrow(124, 146, 156, 180, 'l'), h: arrow(236, 146, 204, 180, 'b', { wait: 300 }) } },
    { say: '也要和同时在跑的[b:别的全局事务]协调好。', en: 'synchronise with other [b:global transactions]', draw: { a: tile(30, 28, 130, 38, '全局事务 T1', 'a', W), b: tile(200, 28, 130, 38, '全局事务 T2', 'b', W), ...st(), d0: tile(18, 190, 84, 30, 'T1', 'a', W), d1: tile(138, 174, 84, 28, 'T1', 'a', W), e1: tile(138, 208, 84, 28, 'T2', 'b', W), e2: tile(258, 190, 84, 30, 'T2', 'b', W), g0: arrow(70, 70, 60, 144, 'a'), g1: arrow(110, 70, 164, 144, 'a'), g2: arrow(250, 70, 196, 144, 'b'), g3: arrow(290, 70, 300, 144, 'b') } },
    { say: '都做到了，数据库就一直**完整、一致**。这叫**事务透明性**。', en: '**integrity and consistency**', draw: { ...st(['ok', 'ok', 'ok'], { y: 110 }), ...it(['对得上', '对得上', '对得上'], ['ok', 'ok', 'ok'], { y: 148 }), ...net(226, 'ok', 202), t: label(180, 84, '完整、一致', 'ok', BIG) } },
  ],
  after: 2, at: { q11: 2 },
};

// ---- 并发透明性 ----
const lane = (y, list, end) => ({ ...Object.assign({}, ...list.map(([t, tone], i) => ({ [`o${y}${i}`]: tile(72 + i * 92, y, 72, 34, t, tone, W), [`q${y}${i}`]: arrow(48 + i * 92 + (i ? 4 : 0), y + 17, 68 + i * 92, y + 17, 'dim') }))), [`x${y}`]: tile(6, y, 40, 34, '100', '', DATA), [`g${y}`]: arrow(240, y + 17, 264, y + 17, 'dim'), [`r${y}`]: tile(270, y, 56, 34, end, 'ok', DATA) });
export const n11 = {
  cover: [4, '0 60 360 190'],
  frames: [
    { say: '事务透明性有两面：[a:并发]和[b:故障]。这张讲并发。', en: '[a:concurrency] and [b:failure] transparency', draw: { t: tile(90, 50, 180, 42, '事务透明性', 'l', W), v0: line(150, 92, 100, 156, 'dim'), v1: line(210, 92, 260, 156, 'dim'), a: tile(20, 156, 150, 50, '并发透明性\nconcurrency', 'a', W), b: tile(190, 156, 150, 50, '故障透明性\nfailure', 'b', W) } },
    { say: '[a:T1] 加 10，[b:T2] 乘 2。一个一个做，有两种顺序。', en: 'one after another, in any **serial order**', draw: { ...lane(84, [['T1 +10', 'a'], ['T2 ×2', 'b']], '220'), ...lane(164, [['T2 ×2', 'b'], ['T1 +10', 'a']], '210') } },
    { say: '**同时**做也行，但结果必须和其中[ok:一种顺序]一样。', en: 'execute **independently**; results as if **serial**', draw: { x: tile(16, 122, 56, 40, '100', '', DATA), a: tile(110, 84, 90, 36, 'T1 +10', 'a', W), b: tile(110, 164, 90, 36, 'T2 ×2', 'b', W), g0: arrow(76, 136, 106, 104, 'a'), g1: arrow(76, 148, 106, 180, 'b'), h0: arrow(204, 104, 238, 134, 'a'), h1: arrow(204, 180, 238, 150, 'b'), r: tile(242, 122, 104, 40, '220 或 210', 'ok', W), t: label(294, 184, '别的都不行', 'bad') } },
    { say: '[l:全局事务]和[b:本地事务]不能**互相干扰**。集中式也讲这个。', en: 'the same principles as for a **centralized DBMS**', draw: { s: box(60, 70, 240, 150, '槟城'), a: tile(76, 112, 96, 60, '全局事务\n的子事务', 'l', W), b: tile(188, 112, 96, 60, '本地事务', 'b', W), m: line(180, 100, 180, 196, 'ok'), t: label(180, 246, '各做各的', 'ok', BIG) } },
    { say: '有**副本**就更麻烦：改了一份，要[bad:传到所有副本]。', en: '[bad:propagated to all copies]', draw: { ...st(), ...each('d', I3, i => tile(SX[i] + 14, 188, 76, 34, i ? 'x = 100' : 'x = 80', i ? 'bad' : 'ok', DATA)), t: label(60, 118, '改了这份', 'ok', BIG), n0: line(60, 262, 300, 262, 'bad'), n1: line(60, 242, 60, 262, 'bad'), n2: arrow(180, 262, 180, 246, 'bad'), n3: arrow(300, 262, 300, 246, 'bad', { wait: 200 }), t2: label(240, 118, '这两份也要改', 'bad', BIG) } },
    { say: '两套名字别混：左边是事务的[l:两面]，右边是分布的几层。', en: '**two aspects** of transaction transparency', draw: { h0: label(88, 48, '事务透明性', 'l', BIG), h1: label(272, 48, '分布透明性', 'dim', BIG), mid: line(180, 36, 180, 230, 'dim'), a: tile(14, 70, 148, 40, '并发 concurrency', 'l', W), b: tile(14, 120, 148, 40, '故障 failure', 'l', W), ...each('k', I3, i => tile(198, 70 + i * 50, 148, 40, ['分片 fragmentation', '位置 location', '本地映射 mapping'][i], 'dim', W)) } },
  ],
  after: 5, at: { q12: 5, q13: 4 },
};

// ---- 更新传到副本：3 种做法 ----
const rep = (vals, tone, o) => sites(vals, { y: 130, tone, lock: vals.map(v => (v === 80 ? 'ok' : 'bad')), ...o });
const clock = (t, tone) => ({ ck: label(180, 258, t, tone, BIG) });
export const n12 = {
  cover: [1, '0 50 360 196'],
  frames: [
    { say: 'x 有三份副本。S1 那份改成了 80，另外两份怎么办？', en: 'three ways to **propagate updates**', draw: { ...rep([80, 100, 100]), t: label(60, 108, '改了', 'ok', BIG), u: label(240, 108, '？', 'bad', BIG) } },
    { say: '做法 1：三份在**同一个事务**里一起改完，才算完成。', en: 'part of the **original transaction**: **atomic**', draw: { G: box(2, 60, 356, 176, '一个事务', 'l'), ...rep([80, 80, 80], ['ok', 'ok', 'ok'], { y: 110 }), t: label(180, 82, '一起改完', 'ok', BIG) } },
    { say: '麻烦：[bad:S3 连不上]，整个事务就得**等**。', en: 'the transaction is [bad:delayed]', draw: { G: box(2, 60, 356, 176, '一个事务：还没完', 'bad'), ...rep([80, 80, 100], ['ok', 'ok', 'bad'], { y: 110 }), t: label(300, 82, '连不上 ✕', 'bad', BIG), ...clock('全都在等 S3', 'bad') } },
    { say: '做法 2：先改**连得上**的。S3 等它[ok:回来了]再改。', en: 'only sites **currently available**', draw: { G: box(2, 60, 236, 176, '事务：完成了', 'ok'), ...rep([80, 80, 100], ['ok', 'ok', 'dim'], { y: 110 }), t: label(300, 82, '回来了再改', 'b', BIG) } },
    { say: '做法 3：先改一份就完事，别的**过一阵**再改。这叫**异步**。', en: '**asynchronously**: a few seconds to several hours', draw: { G: box(2, 60, 116, 176, '事务：完成', 'ok'), ...rep([80, 100, 100], ['ok', '', ''], { y: 110 }), a1: arrow(122, 214, 176, 214, 'b'), a2: arrow(186, 214, 296, 214, 'b', { wait: 400 }), t: label(240, 82, '几秒，到几小时以后', 'b', BIG) } },
    { say: '只有做法 1 会**耽误事务**。2 和 3 会有一阵子[bad:不一致]。', en: 'only the first can be [bad:delayed]', draw: cue([['并进原事务', '等连不上的站点', 'atomic, but delayed', 'bad'], ['先改连得上的', '剩下的回来再改', 'when available again', 'l'], ['过一阵再改', '几秒到几小时', 'asynchronously', 'b']], { w: 116 }) },
  ],
  after: 5, at: { 'q14.0': 2, 'q14.1': 4 },
};

// ---- 故障透明性 ----
const quad = (i, t) => box([6, 186][i % 2], [10, 152][i >> 1], 168, 132, t);
const outcome = (list, tone, top, tt) => ({ G: tile(90, 34, 180, 40, top, tt, W), ...st(tone), ...it(list, tone), ...each('g', I3, i => line(140 + i * 40, 74, SX[i] + 52, 150, 'dim')) });
export const n13 = {
  cover: [0, '0 4 360 286'],
  frames: [
    { say: '分布式会出 4 种故障，DDBMS 都得应付。', en: '**message** lost, **link** down, **site** down, **network partitioning**', draw: { ...each('q', [0, 1, 2, 3], i => quad(i, ['① 丢消息', '② 线路断了', '③ 站点坏了', '④ 网络分割'][i])),
      a0: tile(18, 62, 34, 34, 'S1', '', W), a1: tile(128, 62, 34, 34, 'S2', '', W), a2: arrow(56, 79, 88, 79, 'bad'), a3: label(102, 80, '✕', 'bad', BIG), b0: tile(198, 62, 34, 34, 'S1', '', W), b1: tile(308, 62, 34, 34, 'S2', '', W), b2: line(232, 79, 260, 79, 'bad'), b3: line(280, 79, 308, 79, 'bad'), b4: label(270, 80, '✕', 'bad', BIG),
      c0: tile(18, 204, 34, 34, 'S1', '', W), c1: tile(128, 204, 34, 34, 'S2', 'bad', W), c2: line(52, 221, 128, 221, 'dim'), c3: label(145, 256, '坏了', 'bad'), d0: tile(194, 192, 34, 26, 'S1', 'a', W), d1: tile(194, 232, 34, 26, 'S2', 'a', W), d2: line(211, 218, 211, 232, 'a'), d3: tile(312, 192, 34, 26, 'S3', 'b', W), d4: tile(312, 232, 34, 26, 'S4', 'b', W), d5: line(329, 218, 329, 232, 'b'), d6: line(270, 184, 270, 264, 'bad') } },
    { say: '出了故障要能**恢复**，还要保住全局事务的两样性质。', en: '**recovery mechanism**: **atomicity and durability**', draw: { x: tile(16, 110, 90, 44, '出故障', 'bad', W), g: arrow(110, 132, 138, 132, ''), r: tile(142, 110, 90, 44, '恢复机制', 'l', W), h: arrow(236, 132, 258, 112, 'ok'), k: arrow(236, 132, 258, 156, 'ok'), a: tile(262, 84, 92, 40, '原子性\natomicity', 'ok', W), d: tile(262, 144, 92, 40, '持久性\ndurability', 'ok', W) } },
    { say: '**原子性**：子事务要么[ok:全部提交]……', en: '**all** sub-transactions [ok:commit]', draw: outcome(['提交', '提交', '提交'], ['ok', 'ok', 'ok'], '全局事务：提交', 'ok') },
    { say: '……要么[bad:全部中止]。一个不成，大家都退回去。', en: '… or **all** of them [bad:abort]', draw: outcome(['中止', '中止', '中止'], ['bad', 'bad', 'bad'], '全局事务：中止', 'bad') },
    { say: '**全部**成功了，才记最后的 COMMIT。两个成了、一个没成，不行。', en: 'record the final **COMMIT** only when all succeed', draw: outcome(['成功', '成功', '还没好'], ['ok', 'ok', 'bad'], '先不能 COMMIT', 'bad') },
    { say: '保的是[ok:原子性]和[ok:持久性]。换成另外两个就是[bad:干扰项]。', en: '[ok:atomicity + durability], not isolation', draw: { a: tile(20, 80, 150, 46, 'Atomicity ✓', 'ok', W), d: tile(190, 80, 150, 46, 'Durability ✓', 'ok', W), c: tile(20, 160, 150, 46, 'Consistency ✕', 'bad', W), i: tile(190, 160, 150, 46, 'Isolation ✕', 'bad', W) } },
  ],
  after: 5, at: { q15: 5, q16: 3 },
};

// ---- 性能透明性和 DQP ----
const dq = (tone = 'l') => ({ Q: tile(6, 116, 84, 52, '一个\n数据请求', '', W), g: arrow(94, 142, 116, 142, ''), D: tile(120, 116, 74, 52, 'DQP', tone, DATA) });
export const n15 = {
  cover: [1, '0 40 360 210'],
  frames: [
    { say: '数据虽然分开了，也要和集中式[ok:一样快]。这是**性能透明性**。', en: 'perform **like a centralized DBMS**', draw: { a: text(14, 110, '集中式'), ab: tile(84, 90, 200, 38, '', 'dim'), b: text(14, 180, 'DDBMS'), bb: tile(84, 160, 200, 38, '', 'ok'), e: line(284, 78, 284, 212, 'ok'), t: label(284, 232, '不能更慢', 'ok', BIG) } },
    { say: '靠的是 [l:DQP]。它把一个请求，变成**有顺序的一串操作**。', en: '[l:DQP]: an **ordered sequence of operations**', draw: { ...dq(), ...each('o', I3, i => tile(232, 66 + i * 60, 120, 40, ['① 在槟城查', '② 在吉隆坡查', '③ 结果合起来'][i], CT[i], W)), ...each('h', I3, i => arrow(198, [130, 142, 154][i], 228, 86 + i * 60, 'l', { wait: i * 200 })) } },
    { say: '它动手前要看三份模式：[a:怎么切]、[b:几份]、[l:放哪]。', en: '**fragmentation, replication and allocation schemas**', draw: { D: tile(130, 34, 100, 46, 'DQP', 'l', DATA), ...each('m', I3, i => tile(SX[i], 176, 104, 50, ['分片模式\n怎么切', '复制模式\n几份', '分配模式\n放哪'][i], ['a', 'b', 'l'][i], W)), ...each('g', I3, i => arrow(SX[i] + 52, 172, 150 + i * 30, 84, 'dim', { wait: i * 120 })) } },
    { say: '再定三件事：用哪个[a:片段]、哪份[b:副本]、哪个[l:位置]。', en: 'which **fragment**, which **copy**, which **location**', draw: { ...each('q', I3, i => tile(20, 60 + i * 64, 130, 44, ['哪个片段？', '哪份副本？', '哪个位置？'][i], CT[i], W)), ...each('h', I3, i => arrow(156, 82 + i * 64, 190, 82 + i * 64, 'dim')), ...each('r', I3, i => tile(196, 60 + i * 64, 140, 44, ['C2', '第 1 份', '站点 3'][i], CT[i], W)) } },
    { say: '走法有好几种，挑[ok:最划算]的那种。', en: 'the [ok:most cost-effective strategy]', draw: { ...each('n', I3, i => text(14, 92 + i * 60, `走法 ${i + 1}`, i === 1 ? 'ok' : '')), ...each('b', I3, i => tile(76, 74 + i * 60, [220, 90, 160][i], 36, '', i === 1 ? 'ok' : 'dim')), t: text(178, 152, '← 选这个', 'ok', BIG), h: text(76, 52, '成本 cost', 'dim') } },
    { say: '成本算三样。比集中式[l:多出来]的，是**通信**。没有存储。', en: '**I/O**, **CPU**, [l:communication] cost', draw: { ...each('c', I3, i => tile(20, 52 + i * 58, 200, 42, ['I/O 成本', 'CPU 成本', '通信成本 communication'][i], i === 2 ? 'l' : '', W)), m: text(232, 190, '多出来的', 'l', BIG), x: tile(20, 232, 200, 42, 'storage、licence ✕', 'bad', W), y: text(232, 254, '不算在内', 'bad') } },
  ],
  after: 5, at: { q18: 1, q19: 3, q20: 5, q22: 0 },
};

// ---- DBMS 透明性 ----
const pro = (list, tone, o) => ({ ...st([], o), ...it(list, tone, { y: (o?.y ?? 150) + 38 }) });
export const n16 = {
  cover: [1, '0 0 360 248'],
  frames: [
    { say: '三个站点，装的 DBMS 可能**各不相同**。', en: 'the **local DBMSs may be different**', draw: pro(['产品 A', '产品 B', '产品 C'], CT) },
    { say: '系统把这件事[ok:藏起来]。用户觉得都是同一种。', en: '**DBMS transparency** [ok:hides] the difference', draw: { u: tile(120, 4, 120, 32, '用户', '', W), g: arrow(180, 40, 180, 66, 'ok'), k: tile(20, 70, 320, 40, '看起来：同一种 DBMS', 'ok', W), ...pro(['产品 A', '产品 B', '产品 C'], ['dim', 'dim', 'dim']) } },
    { say: '**同构**系统本来就是同一种，[bad:没什么可藏]。', en: '**homogeneous**: nothing to hide', draw: { ...pro(['产品 A', '产品 A', '产品 A'], ['a', 'a', 'a']), t: label(180, 118, '本来就一样', 'a', BIG) } },
    { say: '所以它**只**用在[b:异构]系统上，不是所有 DDBMS。', en: 'only [b:heterogeneous] DDBMSs', draw: { h0: label(90, 44, '同构 homogeneous', 'dim', BIG), h1: label(270, 44, '异构 heterogeneous', 'b', BIG), ...each('a', I3, i => tile(24 + i * 46, 76, 40, 40, 'A', 'dim', W)), ...each('b', I3, i => tile(204 + i * 46, 76, 40, 40, 'ABC'[i], CT[i], W)), x: label(90, 158, '用不上 ✕', 'bad', BIG), y: label(270, 158, '才用得上 ✓', 'ok', BIG), mid: line(180, 32, 180, 180, 'dim') } },
    { say: '要对付各种各样的产品，所以它是[bad:最难做到]的之一。', en: '[bad:among the most difficult] to provide', draw: { m: tile(110, 126, 140, 46, 'DBMS 透明性', 'l', W), ...each('p', seq(6), i => tile([6, 130, 254][i % 3], i < 3 ? 40 : 220, 100, 36, `产品 ${'ABCDEF'[i]}`, ['a', 'b', '', '', 'b', 'a'][i], W)), ...each('v', seq(6), i => line([56, 180, 304][i % 3], i < 3 ? 76 : 220, [130, 180, 230][i % 3], i < 3 ? 126 : 172, 'dim')) } },
  ],
  after: 3, at: { 'q21.0': 3, 'q21.1': 1 },
};
