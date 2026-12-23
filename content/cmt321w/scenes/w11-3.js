// 第 11 周 ③：面向对象数据库怎么设计；ORDBMS 和 OODBMS 比一比
import { box, tile, text, label, code, arrow, line, disc, each } from '../../../assets/draw.js';
import { W as WD, BIG, seq, cue, pair, meter, versus } from './parts.js';

const D = { cls: 'data' };

// ---- Stonebraker 的四象限 ----

const QX = [84, 220], QY = [14, 122], W = 132, H = 104;
const SYS = [['RDBMS', '传统商业应用'], ['ORDBMS', '高级数据库应用'], ['文件系统', 'Word 文件'], ['OODBMS', 'CAD 软件']]; // 左上、右上、左下、右下
const axisX = { xl: label(150, 244, '数据简单', 'a'), xr: label(286, 244, '数据复杂', 'a'), xe: label(218, 284, 'simple data → complex data', 'a'), xg: arrow(90, 264, 346, 264, 'a') };
const axisY = { yt: label(38, 60, '要复杂查询', 'b'), yte: label(38, 78, 'complex\nquerying', 'b'), yb: label(38, 164, '不怎么查', 'b'), ybe: label(38, 182, 'no\nquerying', 'b'), yg: arrow(78, 226, 78, 14, 'b') };
// show：画出哪几格；on：现在讲的那几格
const quad = (show, on = show) => ({
  ...each('q', [0, 1, 2, 3], i => box(QX[i % 2], QY[i >> 1], W, H, '', on.includes(i) && on.length < 4 ? 'l' : 'dim')),
  ...each('n', show, i => tile(QX[i % 2] + 12, QY[i >> 1] + 20, W - 24, 34, SYS[i][0], on.includes(i) ? 'l' : 'dim', { cls: 'word' })),
  ...each('e', show, i => label(QX[i % 2] + W / 2, QY[i >> 1] + 76, SYS[i][1], on.includes(i) ? '' : 'dim')),
});

export const n11 = {
  cover: [5, '78 8 280 224'],
  frames: [
    { say: '先看[a:横轴]：数据简单，还是复杂。', en: '[a:data complexity]', draw: { ...quad([]), ...axisX } },
    { say: '再看[b:纵轴]：要不要做复杂的查询。', en: '[b:search capabilities]', draw: { ...quad([]), ...axisX, ...axisY } },
    { say: '数据简单、要复杂查询：传统商业应用，用 [l:RDBMS]。', en: 'simple data, complex querying → [l:RDBMS]', draw: { ...quad([0]), ...axisX, ...axisY } },
    { say: '数据简单、不怎么查：Word 文件，[l:文件系统]就够了。', en: 'simple data, no querying → [l:file system]', draw: { ...quad([0, 2], [2]), ...axisX, ...axisY } },
    { say: '数据很复杂、不怎么查：CAD 软件，用 [l:OODBMS]。', en: 'complex data, no querying → [l:OODBMS]', draw: { ...quad([0, 2, 3], [3]), ...axisX, ...axisY } },
    { say: '数据复杂，**又要**复杂查询：用 [l:ORDBMS]。', en: 'complex data, complex querying → [l:ORDBMS]', draw: { ...quad([0, 1, 2, 3], [1]), ...axisX, ...axisY } },
    { say: '看到“数据复杂”先别选。再问一句：**要不要复杂查询**？', en: 'complex data: check the **querying** first', draw: { ...quad([0, 1, 2, 3], [1, 3]), ...axisX, ...axisY } },
  ],
  after: 6, at: { 'q12.0': 4, 'q12.1': 5, 'q12.2': 2 },
};

// ---- OODM 和 CDM ----
const st = (x, tone, more) => tile(x, 76, 138, 44, '状态：槟城，900', tone, { ...WD, ...more }), act = (x, tone, more) => tile(x, 136, 138, 44, '行为：存钱、改地址', tone, { ...WD, ...more });
const SAME = [['object 对象', 'entity 实体'], ['attribute 属性', 'attribute 属性'], ['association 关联', 'relationship 关系'], ['class 类', 'entity type, supertype'], ['instance 实例', 'entity 实体']], NONE = [['message 消息', '没有'], ['encapsulation 封装', '没有']];
const match = (rows, from, tone, tr) => Object.assign({}, ...rows.map(([a, b], k) => { const i = from + k, y = 34 + i * 36; return { [`ma${i}`]: tile(8, y, 138, 28, a, tone, WD), [`mb${i}`]: tile(194, y, 158, 28, b, tr, WD), [`ml${i}`]: line(150, y + 14, 190, y + 14, tr === 'bad' ? 'bad' : 'dim', tr === 'bad' ? { cls: 'dash' } : {}) }; }));
const names = { h1: label(77, 20, 'OODM', 'a', BIG), h2: label(273, 20, 'CDM', 'b', BIG) };
const kin = (x, p, both, tone) => ({ [`${p}p`]: box(x, 40, 150, 84, 'Staff', tone), [`${p}s`]: tile(x + 12, 72, both ? 60 : 126, 36, '状态', tone, WD), ...(both ? { [`${p}h`]: tile(x + 78, 72, 60, 36, '行为', tone, WD) } : {}), [`${p}g`]: arrow(x + 75, 128, x + 75, 158, tone),
  [`${p}c`]: box(x, 162, 150, 84, 'Manager', tone), [`${p}t`]: tile(x + 12, 194, both ? 60 : 126, 36, '状态', tone, { ...WD, from: { x: x + 12, y: 72 } }), ...(both ? { [`${p}i`]: tile(x + 78, 194, 60, 36, '行为', tone, { ...WD, from: { x: x + 78, y: 72 } }) } : {}) });

export const n01 = {
  cover: [2, '4 12 352 200'],
  frames: [
    { say: '同一位客户 Aina，[a:OODM] 和 [b:CDM] 各建一个模型。', en: '[a:object-oriented data modelling] and [b:conceptual data modelling]', draw: { c: tile(126, 14, 108, 38, '客户 Aina', '', WD), g1: arrow(150, 58, 100, 104, 'a'), g2: arrow(210, 58, 260, 104, 'b'), pl: box(8, 110, 166, 96, 'OODM 的对象', 'a'), pr: box(186, 110, 166, 96, 'CDM 的实体', 'b'), q1: label(91, 164, 'object', 'a', BIG), q2: label(269, 164, 'entity', 'b', BIG) } },
    { say: '[b:CDM] 只管**状态**：她在哪、有多少钱。', en: '[b:CDM] models **state** only', draw: { ...pair('OODM 的对象', 'CDM 的实体', 'dim', 'b', { y: 40, h: 160 }), s2: st(200, 'b') } },
    { say: '[a:OODM] 把**行为**也包进来：她能存钱、改地址。', en: '[a:OODM] models **state and behaviour**', draw: { ...pair('OODM 的对象', 'CDM 的实体', 'a', 'b', { y: 40, h: 160 }), s1: st(22, 'a'), h1: act(22, 'a'), s2: st(200, 'b'), n2: label(269, 162, '不知道行为', 'dim') } },
    { say: '很多概念两边都有，只是名字不一样。', en: 'most concepts have a match', draw: { ...names, ...match(SAME, 0, 'a', 'b') } },
    { say: '关联两边一样。但 [a:OODM] 的**继承**，连行为一起传下去。', en: '**inheritance** covers both **state and behaviour**', draw: { h1: label(91, 26, 'OODM', 'a', BIG), h2: label(269, 26, 'CDM', 'b', BIG), ...kin(16, 'a', true, 'a'), ...kin(194, 'b', false, 'b') } },
    { say: '只有两样，[b:CDM] 里[bad:找不到]对应的：消息、封装。', en: 'no match in CDM: [bad:message] and [bad:encapsulation]', draw: { ...names, ...match(SAME, 0, '', ''), ...match(NONE, 5, 'a', 'bad') } },
  ],
  after: 5, at: { 'q01.0': 2, 'q01.1': 5 },
};

// ---- 关系用引用属性存 ----
const obj = (id, x, y, h, t, tone) => ({ [id]: box(x, y, 146, h, t, tone) });
const ref = (id, x, y, t, tone, w = 122) => ({ [id]: tile(x, y, w, 28, t, tone, D) });

export const n02 = {
  cover: [2, '4 24 352 230'],
  frames: [
    { say: '对象之间的关系，用**引用属性**表示：里面放对方的 OID。', en: '**reference attribute**: holds an **OID**', draw: { ...obj('a', 8, 90, 100, 'Branch　OID1'), ...ref('ra', 20, 132, 'mgr: OID6', 'l'), ...obj('b', 206, 90, 100, 'Manager　OID6'), t: text(222, 150, 'Aina'), g: arrow(146, 146, 202, 146, 'l') } },
    { say: '1:1，一家分店一个经理：两边**各放一个**。这样参照才完整。', en: '1:1 → **one reference** on each side', draw: { ...obj('a', 8, 90, 100, 'Branch　OID1'), ...ref('ra', 20, 118, 'mgr: OID6', 'l'), ...obj('b', 206, 90, 100, 'Manager　OID6'), ...ref('rb', 218, 150, 'branch: OID1', 'l'), g: arrow(146, 132, 202, 132, 'l'), g2: arrow(214, 164, 158, 164, 'l'), t: label(180, 222, '保持参照完整性', 'ok', BIG) } },
    { say: '1:*，一家分店有很多销售：分店放[l:一组]，销售只放[a:一个]。', en: 'Branch: [l:a set of references]; SalesStaff: [a:one]', draw: { ...obj('a', 8, 60, 160, 'Branch　OID1'), sl: text(20, 98, '一组引用', 'l'), ...each('k', seq(3), i => tile(20, 108 + i * 34, 122, 28, `OID${i + 2}`, 'l', D)), ...each('s', seq(3), i => box(206, 30 + i * 76, 146, 66, `SalesStaff　OID${i + 2}`)), ...each('m', seq(3), i => tile(218, 58 + i * 76, 122, 28, 'branch: OID1', 'a', D)), ...each('g', seq(3), i => arrow(146, 122 + i * 34, 202, 63 + i * 76, 'l')) } },
    { say: '*:*，客户看很多房，一套房很多人看：两边都放[l:一组]。', en: 'both sides: [l:a set of references]', draw: { ...each('c', seq(2), i => box(8, 40 + i * 110, 146, 86, `Client　OID${i + 1}`)), ...each('p', seq(2), i => box(206, 40 + i * 110, 146, 86, `Property　OID${i + 7}`)), ...each('x', seq(4), i => tile(20 + (i % 2) * 64, 76 + (i >> 1) * 110, 56, 30, `OID${i % 2 + 7}`, 'l', D)), ...each('y', seq(4), i => tile(218 + (i % 2) * 64, 76 + (i >> 1) * 110, 56, 30, `OID${i % 2 + 1}`, 'l', D)), ...each('g', seq(4), i => line(156, 83 + (i >> 1) * 110, 204, 83 + (i % 2) * 110, 'l')) } },
    { say: '看自己对着几个：对着**很多个**放一组，对着**一个**放一个。', en: 'the “one” side of 1:* holds the **set**', draw: { ...each('k', seq(3), i => label(34, 74 + i * 78, ['1:1', '1:*', '*:*'][i], '', BIG)), ...each('a', seq(3), i => tile(72, 44 + i * 78, 128, 52, ['Manager\n一个引用', 'Branch\n一组引用', 'Client\n一组引用'][i], i ? 'l' : 'a', WD)), ...each('b', seq(3), i => tile(220, 44 + i * 78, 128, 52, ['Branch\n一个引用', 'SalesStaff\n一个引用', 'PropertyForRent\n一组引用'][i], i === 2 ? 'l' : 'a', WD)), ...each('g', seq(3), i => line(202, 70 + i * 78, 218, 70 + i * 78, 'dim')) } },
  ],
  after: 4, at: { 'q02.0': 2, 'q02.1': 3 },
};

// ---- 参照完整性 ----
const br = tone => ({ ...obj('a', 8, 80, 100, 'Branch　OID1', tone), ...ref('ra', 20, 122, 'mgr: OID6', tone) });
export const n03 = {
  cover: [0, '2 70 356 120'],
  frames: [
    { say: '分店 OID1 里放着 OID6。顺着找过去，经理就在那里。', en: 'OID1 **references** OID6', draw: { ...br('l'), ...obj('b', 206, 80, 100, 'Manager　OID6', 'ok'), t: text(222, 142, 'Aina', 'ok', BIG), g: arrow(146, 136, 202, 136, 'l') } },
    { say: '参照完整性：任何**被引用**的对象，都**必须存在**。', en: 'a referenced object **must exist**', draw: { ...br('l'), ...obj('b', 206, 80, 100, 'Manager　OID6', 'ok'), t: text(222, 142, 'Aina', 'ok', BIG), g: arrow(146, 136, 202, 136, 'l'), ok: label(279, 212, '在 ✓', 'ok', BIG) } },
    { say: '有人把 OID6 [bad:删了]，却没有改 OID1。', en: 'OID6 is deleted, but OID1 is **not updated**', draw: { ...br(''), ...obj('b', 206, 80, 100, 'Manager　OID6', 'bad'), t: text(222, 142, 'Aina', 'bad', BIG), x1: line(206, 80, 352, 180, 'bad'), x2: line(352, 80, 206, 180, 'bad'), g: arrow(146, 136, 202, 136, 'dim') } },
    { say: 'OID1 还指着它，可它[bad:不存在]了。参照完整性就丢了。', en: 'referential integrity is **lost**', draw: { ...br('bad'), ...obj('b', 206, 80, 100, '', 'dim'), t: label(279, 134, '什么都没有', 'dim'), g: arrow(146, 136, 202, 136, 'bad', { cls: 'dash' }), no: label(180, 218, '指着一个不存在的对象', 'bad', BIG) } },
    { say: '两边说法不同：关系数据库讲**键**，OODB 讲**在不在**。', en: 'relational: **keys**; OODB: the object **must exist**', draw: { a: tile(8, 60, 130, 56, '关系数据库', '', WD), g1: arrow(144, 88, 178, 88), a2: tile(184, 60, 168, 56, '主键、外键\nprimary / foreign key', '', WD), b: tile(8, 160, 130, 56, 'OODB', 'l', WD), g2: arrow(144, 188, 178, 188, 'l'), b2: tile(184, 160, 168, 56, '被引用的对象存在\nmust exist', 'l', WD) } },
  ],
  after: 4, at: { q03: 4 },
};

// ---- 三类方法 ----
const emp = ({ sal = 3000, tone = '', on = '', x = 136 } = {}) => ({ o: box(x, 80, 132, 124, '员工　OID8', tone), f0: code(x + 14, 120, 'name: Wei', on === 'n' ? 'a' : ''), f1: code(x + 14, 148, `salary: ${sal}`, on === 's' ? 'a' : on === 'S' ? 'l' : ''), f2: code(x + 14, 176, 'birth: 1996', on === 'b' ? 'a' : '') });
const call = (t, tone) => ({ m: tile(4, 122, 96, 40, t, tone, WD), g: arrow(104, 142, 132, 142, tone) });
const back = (t, tone = 'a') => ({ r: arrow(272, 142, 300, 142, tone), rt: text(306, 142, t, tone, BIG) });

export const n06 = {
  cover: [2, '0 70 356 144'],
  frames: [
    { say: '[ok:构造方法]：建一个新实例。每个都有**唯一的 OID**。', en: '[ok:constructor]: new instance, **unique OID**', draw: { ...call('构造\nconstructor', 'ok'), ...emp({ tone: 'ok' }), n: label(202, 230, '新的，编号是 OID8', 'ok') } },
    { say: '[bad:析构方法]：这个实例没人要了，把它**删掉**。', en: '[bad:destructor]: removes an instance', draw: { ...call('析构\ndestructor', 'bad'), ...emp({ tone: 'dim' }), x1: line(136, 80, 268, 204, 'bad'), x2: line(268, 80, 136, 204, 'bad') } },
    { say: '[a:访问方法]：只**读**，把值交回来。对象没有变。', en: '[a:access method]: **returns a value**', draw: { ...call('getSalary', 'a'), ...emp({ on: 's' }), ...back('3000') } },
    { say: 'getAge 要算一下年龄，可对象还是没变。也是[a:访问方法]。', en: 'getAge works out a value, but **changes nothing**', draw: { ...call('getAge', 'a'), ...emp({ on: 'b' }), ...back('30'), n: label(202, 230, '算了，但没改', 'a') } },
    { say: '[l:转换方法]：工资从 3000 变成 3200。对象的**状态变了**。', en: '[l:transform method]: **changes the state**', draw: { ...call('increment\nSalary', 'l'), ...emp({ sal: 3200, tone: 'l', on: 'S' }), n: label(202, 230, '3000 → 3200', 'l', BIG) } },
    { say: '分不清时只问一句：对象的**状态有没有变**？', en: 'does it **change the state**?', draw: cue([['new, unique OID', '构造方法', 'constructor', 'ok'], ['no longer needed', '析构方法', 'destructor', 'bad'], ['return a value', '访问方法', 'access method', 'a'], ['change the state', '转换方法', 'transform method', 'l']], { w: 124 }) },
  ],
  after: 5, at: { 'q07.0': 3, 'q07.1': 4, 'q07.2': 0 },
};

// ---- ORDBMS 加的 7 个特性 ----
const F7 = [['可扩展的类型', 'user-extensible types'], ['封装', 'encapsulation'], ['继承', 'inheritance'], ['多态', 'polymorphism'], ['方法的动态绑定', 'dynamic binding'], ['复杂对象', 'complex objects'], ['对象标识', 'object identity']];
const num = (i, x, y) => text(x, y, `${'①②③④⑤⑥⑦'[i]} ${F7[i][0]}`, 'l', BIG);

export const n09 = {
  cover: [4, '4 40 352 200'],
  frames: [
    { say: 'ORDBMS：在关系 DBMS 上，加了 [l:7 个面向对象特性]。', en: 'RDBMS + [l:object-oriented features]', draw: { r: tile(10, 110, 120, 60, '关系 DBMS\nRDBMS', '', WD), p: label(152, 144, '+', 'l', BIG), ...each('f', seq(7), i => tile(174 + (i % 4) * 46, 100 + (i >> 2) * 46, 38, 38, '①②③④⑤⑥⑦'[i], 'l', WD)) } },
    { say: '① 自己造**新类型**。② **封装**：里面怎么做，藏起来。', en: '**user-extensible types**; **encapsulation**', draw: { n0: num(0, 12, 40), a: box(12, 60, 156, 160, '新类型：地址', 'l'), ...each('t', seq(3), i => tile(28, 92 + i * 40, 124, 30, ['街道', '城市', '邮编'][i], '', WD)), n1: num(1, 200, 40), b: box(196, 60, 152, 160, '一个对象', 'l'), b1: tile(210, 92, 124, 42, '外面只看接口', 'ok', WD), b2: tile(210, 150, 124, 52, '里面怎么做', 'dim', WD) } },
    { say: '③ **继承**：子类自动有父类的东西。', en: '**inheritance**', draw: { n: num(2, 12, 40), p: box(110, 56, 140, 74, 'Staff', 'l'), p1: tile(126, 86, 108, 30, 'salary', 'l', D), g: arrow(180, 134, 180, 164, 'l'), c: box(110, 168, 140, 106, 'Manager'), c1: tile(126, 196, 108, 30, 'salary', 'l', { ...D, from: { x: 126, y: 86 } }), c2: tile(126, 234, 108, 30, 'bonus', '', D) } },
    { say: '④ **多态**：同一个名字，各做各的。⑤ 运行时才定用哪个。', en: '**polymorphism**; **dynamic binding of methods**', draw: { n: num(3, 12, 36), n5: num(4, 190, 36), m: tile(126, 64, 108, 40, 'pay( )', 'l', D), g1: arrow(152, 110, 92, 156, 'a'), g2: arrow(208, 110, 268, 156, 'b'), a: tile(14, 162, 150, 54, 'Staff\n按月薪算', 'a', WD), b: tile(196, 162, 150, 54, 'SalesStaff\n月薪 + 提成', 'b', WD), t: label(180, 246, '跑起来，才知道走哪边') } },
    { say: '⑥ **复杂对象**：一格能放[l:一组值]。普通关系表不行。', en: '**complex objects**, including **non-1NF**', draw: { n: num(5, 12, 36), h1: tile(30, 70, 100, 30, 'name', '', D), h2: tile(130, 70, 200, 30, 'phone', '', D), a1: tile(30, 100, 100, 44, 'Aina', '', D), a2: tile(130, 100, 200, 44, '', 'l'), ...each('x', seq(2), i => tile(140 + i * 94, 108, 86, 28, ['555-01', '555-02'][i], 'l', D)), b1: tile(30, 144, 100, 44, 'Raj', '', D), b2: tile(130, 144, 200, 44, '555-07', '', D), t: label(230, 218, '一格两个值，不满足 1NF', 'l') } },
    { say: '⑦ **对象标识**：每个对象有自己的 OID。', en: '**object identity**', draw: { n: num(6, 12, 40), ...each('b', seq(2), i => box(20 + i * 170, 70, 150, 110, `OID${i + 1}`, i ? 'b' : 'a')), ...each('t', seq(2), i => tile(36 + i * 170, 106, 118, 50, '客户 Aina', i ? 'b' : 'a', WD)), t: label(180, 216, '值一样，也是两个对象') } },
    { say: '7 个收齐。**主键、外键**不算：关系模型本来就有。', en: 'not in the list: primary and foreign keys', draw: { ...each('k', seq(7), i => tile(14, 16 + i * 34, 144, 28, `${'①②③④⑤⑥⑦'[i]} ${F7[i][0]}`, 'l', WD)), ...each('e', seq(7), i => text(170, 30 + i * 34, F7[i][1], 'l')), x: tile(14, 262, 144, 28, '主键、外键', 'dim', WD), xe: text(170, 276, '不在里面 ✕', 'bad') } },
  ],
  after: 6, at: { q10: 6 },
};

// ---- ORDBMS 的优点 ----
const apps = (y, tone = '', t = i => `应用 ${i + 1}`) => each('p', seq(3), i => tile(14 + i * 118, y, 96, 40, t(i), tone, WD));
export const n12 = {
  cover: [2, '10 26 340 216'],
  frames: [
    { say: '优点 1：RDBMS 有不少[bad:已知的弱点]，ORDBMS 补上了很多。', en: 'fixes many **known weaknesses**', draw: { h1: label(82, 56, 'RDBMS', '', BIG), h2: label(278, 56, 'ORDBMS', 'ok', BIG), ...each('a', seq(9), i => tile(24 + (i % 3) * 40, 74 + (i / 3 | 0) * 40, 36, 36, '', [2, 3, 7].includes(i) ? 'bad' : '')), g: arrow(152, 132, 206, 132, 'ok'), ...each('b', seq(9), i => tile(220 + (i % 3) * 40, 74 + (i / 3 | 0) * 40, 36, 36, '', [2, 3, 7].includes(i) ? 'ok' : '')), t: label(82, 224, '红的是弱点', 'bad'), t2: label(278, 224, '补上了', 'ok') } },
    { say: '本来：大家都要用的功能，每个应用[bad:各写一遍]。', en: 'without it, each application **writes it again**', draw: { s: box(100, 36, 160, 70, '服务器'), ...each('b', seq(3), i => box(8 + i * 118, 140, 108, 96, `应用 ${i + 1}`)), ...each('c', seq(3), i => tile(18 + i * 118, 172, 88, 44, '算税', 'bad', WD)), ...each('g', seq(3), i => line(140 + i * 40, 108, 62 + i * 118, 138, 'dim')) } },
    { say: '优点 2：放进服务器[ok:集中执行]，大家**重用、共享**。', en: '**reuse and sharing**: **standard functions** run centrally', draw: { s: box(100, 36, 160, 88, '服务器', 'ok'), f: tile(124, 68, 112, 40, '算税', 'ok', { ...WD, from: { x: 136, y: 172 } }), ...apps(190), ...each('g', seq(3), i => arrow(140 + i * 40, 128, 62 + i * 118, 186, 'ok')) } },
    { say: '优点 3：**开发人员**和**终端用户**，生产力都提高。', en: '**developers** and **end-users**: more **productive**', draw: { ...each('n', seq(2), i => label(100 + i * 160, 240, ['开发人员', '终端用户'][i], '', BIG)), ...each('a', seq(2), i => tile(56 + i * 160, 176, 34, 46, '', 'dim')), ...each('b', seq(2), i => tile(106 + i * 160, 96, 34, 126, '', 'ok')), ...each('g', seq(2), i => arrow(73 + i * 160, 168, 104 + i * 160, 104, 'ok')), t1: label(100, 74, '做得更多更快', 'ok'), t2: label(260, 74, '做得更多更快', 'ok') } },
    { say: '优点 4：做关系型应用攒下的**知识和经验**，[ok:都保住了]。', en: 'relational **knowledge and experience** is **kept**', draw: { a: box(8, 60, 140, 150, 'RDBMS'), ...each('k', seq(3), i => tile(22, 92 + i * 38, 112, 30, ['表', 'SQL', '多年的经验'][i], 'dim', WD)), g: arrow(154, 136, 204, 136, 'ok'), b: box(212, 60, 140, 150, 'ORDBMS', 'ok'), ...each('m', seq(3), i => tile(226, 92 + i * 38, 112, 30, ['表', 'SQL', '多年的经验'][i], 'ok', { ...WD, from: { x: 22, y: 92 + i * 38 } })) } },
    { say: '说到“经验”别混：[ok:保住经验]是 ORDBMS，[bad:缺经验]是 OODBMS。', en: 'ORDBMS keeps it; OODBMS: **lack of experience**', draw: { a: tile(14, 70, 120, 50, 'ORDBMS', 'ok', WD), g1: arrow(140, 95, 176, 95, 'ok'), a2: tile(184, 70, 160, 50, '保住已有的经验\n优点', 'ok', WD), b: tile(14, 160, 120, 50, 'OODBMS', 'bad', WD), g2: arrow(140, 185, 176, 185, 'bad'), b2: tile(184, 160, 160, 50, '缺少经验\n缺点', 'bad', WD) } },
    { say: '4 个优点，看词认。', en: 'match the **keyword** to the advantage', draw: cue([['weaknesses', '补上弱点', 'known weaknesses'], ['server, standard\nfunctions', '重用和共享', 'reuse and sharing'], ['productivity', '生产力提高', 'more productive'], ['experience', '保住知识和经验', 'knowledge is kept']], { w: 124 }) },
  ],
  after: 6, at: { 'q13.0': 2, 'q13.1': 4 },
};

// ---- ORDBMS 的缺点 ----
export const n13 = {
  cover: [2, '4 40 352 190'],
  frames: [
    { say: '缺点 1：**更复杂**。关系的一套，再加面向对象的一套。', en: '**complexity**', draw: { a: box(14, 130, 140, 100, 'RDBMS'), a1: tile(28, 162, 112, 50, '关系的功能', '', WD), b: box(206, 50, 140, 180, 'ORDBMS', 'bad'), b1: tile(220, 162, 112, 50, '关系的功能', '', WD), b2: tile(220, 86, 112, 66, '面向对象的功能', 'bad', { ...WD, from: { x: 220, y: 0 } }), g: arrow(160, 180, 200, 180, 'dim') } },
    { say: '缺点 2：成本增加，**更贵**。', en: '**increased costs**', draw: { a: tile(80, 160, 70, 60, '', ''), b: tile(210, 80, 70, 140, '', 'bad'), l: line(50, 222, 310, 222, 'dim'), t1: label(115, 244, 'RDBMS'), t2: label(245, 244, 'ORDBMS', 'bad'), c1: label(115, 148, '成本'), c2: label(245, 68, '成本', 'bad'), g: arrow(156, 152, 204, 96, 'bad') } },
    { say: '缺点 3：有人说，关系模型的[ok:简单和纯粹]，[bad:没有了]。', en: '**loss of simplicity and purity**', draw: { h1: label(82, 58, '本来：只有表', 'ok'), ...each('a', seq(12), i => tile(22 + (i % 3) * 40, 74 + (i / 3 | 0) * 30, 40, 30, '', i < 3 ? 'ok' : '')), g: arrow(152, 134, 200, 134, 'bad'), h2: label(280, 58, '现在：掺进别的', 'bad'), ...each('b', seq(12), i => tile(220 + (i % 3) * 40, 74 + (i / 3 | 0) * 30, 40, 30, ['', '', '', '', 'REF', '', '类型', '', '方法', '', '', '对象'][i], [4, 6, 8, 11].includes(i) ? 'bad' : '', WD)) } },
    { say: '说“简单没有了”的，是[a:支持关系方法]的人。', en: 'supporters of the [a:relational approach]', draw: { a: tile(20, 70, 140, 56, '支持关系方法的人', 'a', WD), g: arrow(90, 130, 90, 160, 'a'), t: tile(20, 166, 140, 56, '“简单和纯粹\n没有了！”', 'a', WD), b: tile(200, 70, 140, 56, '支持面向对象的人', 'dim', WD), x: label(270, 176, '不是他们说的', 'bad', BIG) } },
    { say: '缺点 4：有人觉得，扩展它只是为了[l:一小部分]应用。', en: 'only for a **minority of applications**', draw: { t: text(24, 52, '全部应用'), ...each('a', seq(24), i => tile(24 + (i % 8) * 40, 66 + (i >> 3) * 44, 34, 36, '', i < 3 ? 'l' : 'dim')), l: text(24, 222, '只有这几个，用得上新特性', 'l') } },
    { say: '缺点 5：为了支持新特性，**SQL 也变得很复杂**。', en: '**SQL is now very complex**', draw: { h1: label(82, 48, '以前的 SQL'), h2: label(270, 48, '现在的 SQL', 'bad'), ...each('a', seq(2), i => tile(24, 66 + i * 32, 116, 26, ['查询', '建表'][i], '', WD)), ...each('b', seq(6), i => tile(212, 66 + i * 32, 116, 26, ['查询', '建表', '自定义类型', '自定义函数', 'REF', '…'][i], i < 2 ? '' : 'bad', WD)) } },
    { say: '5 个缺点，看词认。', en: 'match the **keyword** to the weakness', draw: cue([['complexity', '更复杂', 'more complex'], ['costs', '更贵', 'increased costs'], ['simplicity,\npurity', '不简单、不纯粹', 'relational supporters'], ['minority', '只为少数应用', 'few applications'], ['SQL', 'SQL 很复杂', 'very complex']], { w: 124 }) },
  ],
  after: 6, at: { q14: 3 },
};

// ---- ORDBMS 和 OODBMS 比三轮：左 a，右 b ----
const duel = (draw, l, r, tl = 'a', tr = 'b') => ({ ...pair('ORDBMS', 'OODBMS', tl, tr), ...draw, vl: label(91, 216, l[0], l[1], BIG), vr: label(269, 216, r[0], r[1], BIG), ...(l[2] == null ? {} : meter('ml', 57, 230, l[2], l[1])), ...(r[2] == null ? {} : meter('mr', 235, 230, r[2], r[1])) });
const MODEL = [['对象标识\nobject identity', '靠 REF 类型', '支持', 'l'], ['封装\nencapsulation', '靠 UDT', '支持，但\n查询时被打破', 'l', 'bad'], ['继承\ninheritance', '支持，两套\n各自的层次', '支持'], ['多态\npolymorphism', '支持，\n调用 UDF', '支持', 'ok'], ['复杂对象\ncomplex objects', '靠 UDT', '支持', 'l'], ['关系\nrelationships', '强', '支持', 'ok']];

export const n14 = {
  cover: [2, '4 12 352 248'],
  frames: [
    { say: '**对象标识**：OODBMS 直接支持。ORDBMS 靠 [l:REF 类型]。', en: '**object identity**: [l:REF type]', draw: duel({ a1: tile(24, 60, 130, 36, 'REF', 'l', D), a2: arrow(89, 100, 89, 132, 'l'), a3: tile(24, 138, 130, 40, '另一张表的一行', '', WD), b1: box(208, 60, 122, 118, '对象　OID1', 'ok'), b2: tile(222, 98, 94, 50, '自带编号', 'ok', WD) }, ['靠 REF 类型', 'l'], ['支持', 'ok']) },
    { say: '**封装、复杂对象**：ORDBMS 都靠 [l:UDT]，自己定义的类型。', en: '**encapsulation**, **complex objects**: [l:UDT] = user-defined **type**', draw: duel({ a0: box(22, 46, 138, 142, 'UDT：地址', 'l'), ...each('t', seq(3), i => tile(36, 74 + i * 36, 110, 28, ['街道', '城市', '邮编'][i], '', WD)), b1: box(200, 46, 138, 142, '对象', 'ok'), ...each('u', seq(3), i => tile(214, 74 + i * 36, 110, 28, ['街道', '城市', '邮编'][i], '', WD)) }, ['靠 UDT', 'l'], ['支持', 'ok']) },
    { say: '**多态**两边都有。ORDBMS 调的是 [ok:UDF]，自己定义的函数。', en: '**polymorphism**: [ok:UDF] = user-defined **function**', draw: duel({ a1: tile(38, 48, 106, 34, '通用函数', '', WD), a2: arrow(72, 86, 54, 118), a3: arrow(110, 86, 128, 118), a4: tile(18, 124, 70, 40, 'UDF 1', 'ok', D), a5: tile(94, 124, 70, 40, 'UDF 2', 'ok', D), b1: tile(206, 48, 126, 34, '调用方法', '', WD), b2: arrow(269, 86, 269, 118), b3: tile(200, 124, 138, 44, '和面向对象\n编程语言一样', '', WD) }, ['支持，调用 UDF', 'ok'], ['支持', 'ok']) },
    { say: '**继承**都支持。ORDBMS 分两套：类型一套，表一套。', en: '**inheritance**: separate **hierarchies** for UDTs and tables', draw: duel({ ...each('p', seq(2), i => tile(18 + i * 76, 62, 68, 36, ['类型', '表'][i], i ? '' : 'l', WD)), ...each('g', seq(2), i => arrow(52 + i * 76, 102, 52 + i * 76, 134, i ? '' : 'l')), ...each('c', seq(2), i => tile(18 + i * 76, 140, 68, 36, ['子类型', '子表'][i], i ? '' : 'l', WD)), b1: tile(218, 62, 102, 36, '类', 'ok', WD), b2: arrow(269, 102, 269, 134, 'ok'), b3: tile(218, 140, 102, 36, '子类', 'ok', WD) }, ['支持，两套层次', 'ok'], ['支持', 'ok']) },
    { say: '**关系**：ORDBMS [ok:强]，约束能自己定。OODBMS 比如用类库。', en: '**relationships**: **strong**, with user-defined constraints', draw: duel({ a1: tile(24, 54, 134, 34, '订单 → 客户', '', WD), a2: tile(24, 104, 134, 60, '自己定的约束：\n客户必须存在', 'ok', WD), b1: tile(202, 54, 134, 34, '订单 → 客户', '', WD), b2: tile(202, 104, 134, 60, '比如用类库\nclass library', '', WD) }, ['强', 'ok', 3], ['支持', '', 2]) },
    { say: 'OODBMS 的**封装**有个毛病：[bad:一查询就被打破]。', en: '**encapsulation**: supported, but **broken for queries**', draw: duel({ a0: tile(36, 90, 110, 50, '靠 UDT', 'dim', WD), b0: box(200, 62, 138, 126, '对象', 'bad'), b1: tile(210, 90, 84, 34, '外面的接口', '', WD), b2: tile(210, 146, 118, 34, '里面的数据', 'bad', WD), q: tile(282, 24, 60, 28, '查询', 'bad', WD), g: arrow(312, 56, 312, 142, 'bad') }, ['靠 UDT', 'dim'], ['查询时被打破', 'bad'], 'dim', 'b') },
    { say: '6 个合起来。REF 管标识，UDT 是**类型**，UDF 是**函数**。', en: '**REF** → object identity; UD**T** → type; UD**F** → function', draw: versus('ORDBMS', 'OODBMS', MODEL, { w: 128, h: 38 }) },
  ],
  after: 6, at: { 'q15.0': 0, 'q15.1': 1, 'q16.0': 5 },
};

const ACCESS = [['存取持久数据\npersistent data', '支持，不透明', '支持，看产品'], ['临时查询\nad hoc query', '强', '靠 ODMG 3.0', 'ok'], ['导航\nnavigation', '靠 REF 类型', '强', 'l', 'ok'], ['完整性约束\nintegrity constraints', '强', '不支持', 'ok', 'bad'], ['用哪种服务器\nserver', 'object server', '两种都行'], ['模式演化\nschema evolution', '有限', '支持，看产品', 'bad']];
export const n15 = {
  cover: [1, '4 12 352 248'],
  frames: [
    { say: '**临时查询**：临时想到就问一句。ORDBMS [ok:强]。', en: '**ad hoc query**: ORDBMS **strong**; OODBMS: **ODMG 3.0**', draw: duel({ a1: tile(24, 50, 134, 44, '“槟城有几位客户？”', 'ok', WD), a2: arrow(91, 98, 91, 126, 'ok'), a3: tile(24, 132, 134, 40, '马上有答案：2', 'ok', WD), b1: tile(202, 50, 134, 44, '“槟城有几位客户？”', '', WD), b2: arrow(269, 98, 269, 126), b3: tile(202, 132, 134, 40, '通过 ODMG 3.0', '', WD) }, ['强', 'ok', 3], ['支持', '', 2]) },
    { say: '**导航**：从一个对象走到下一个。这回 OODBMS [ok:强]。', en: '**navigation**: OODBMS **strong**; ORDBMS: **REF type**', draw: duel({ a1: tile(20, 54, 142, 36, '客户 → REF', '', WD), a2: arrow(91, 94, 91, 126, 'l'), a3: tile(20, 132, 142, 36, '订单', '', WD), ...each('o', seq(3), i => tile(214, 44 + i * 50, 110, 32, ['客户 Aina', '订单 7', '商品 茶杯'][i], 'ok', WD)), ...each('h', seq(2), i => arrow(269, 78 + i * 50, 269, 92 + i * 50, 'ok')) }, ['靠 REF 类型', 'l'], ['强', 'ok', 3]) },
    { say: '**完整性约束**：ORDBMS [ok:强]。OODBMS [bad:不支持]。', en: '**integrity constraints**: OODBMS has **no support**', draw: duel({ a1: tile(24, 50, 134, 34, '余额 = -5', 'bad', WD), a2: arrow(91, 88, 91, 112, 'ok'), a3: tile(24, 118, 134, 54, '约束：余额 ≥ 0\n挡住了 ✓', 'ok', WD), b1: tile(202, 50, 134, 34, '余额 = -5', 'bad', WD), b2: arrow(269, 88, 269, 112, 'bad'), b3: tile(202, 118, 134, 54, '没有约束来挡', 'bad', WD) }, ['强', 'ok', 3], ['不支持 ✕', 'bad', 0]) },
    { say: '**存取数据**两边都行。ORDBMS **不透明**，OODBMS 看产品。', en: '**persistent data**: ORDBMS **not transparent**', draw: duel({ a1: tile(24, 50, 134, 34, '程序里的客户', '', WD), a2: arrow(91, 88, 91, 134, 'bad'), a4: tile(104, 96, 56, 28, '不透明', 'bad', WD), a3: tile(24, 140, 134, 34, '数据库里的客户', '', WD), b1: tile(202, 50, 134, 34, '程序里的客户', '', WD), b2: arrow(269, 88, 269, 134, 'ok'), b3: tile(202, 140, 134, 34, '数据库里的客户', '', WD) }, ['支持，不透明', ''], ['透明程度看产品', '']) },
    { say: '剩两样：ORDBMS 用 object server，**模式演化有限**。', en: '**schema evolution**: ORDBMS **limited**', draw: duel({ t1: text(20, 56, '服务器'), a1: tile(20, 66, 142, 34, 'object server', '', WD), t2: text(20, 132, '模式演化'), a2: tile(20, 142, 142, 34, '有限', 'bad', WD), t3: text(198, 56, '服务器'), b1: tile(198, 66, 142, 34, 'object / page server', '', WD), t4: text(198, 132, '模式演化'), b2: tile(198, 142, 142, 34, '支持，程度看产品', '', WD) }, ['', ''], ['', '']) },
    { say: '6 个合起来。OODBMS 只有**完整性约束**写着[bad:不支持]。', en: '[bad:not supported] by OODBMSs: **integrity constraints**', draw: versus('ORDBMS', 'OODBMS', ACCESS, { h: 38 }) },
  ],
  after: 5, at: { 'q17.0': 2, 'q17.1': 1 },
};

const SHARE = [['ACID 事务\nACID transactions', '强', '支持', 'ok'], ['恢复\nrecovery', '强', '支持，\n程度看产品', 'ok'], ['高级事务模型\nadvanced transaction\nmodels', '不支持', '支持，\n程度看产品', 'bad'], ['安全、完整性、视图\nsecurity, integrity,\nviews', '强', '有限', 'ok', 'bad']];
export const n16 = {
  cover: [2, '4 12 352 248'],
  frames: [
    { say: '**ACID 事务**：两边都支持，ORDBMS [ok:强]。', en: '**ACID transactions**: ORDBMS **strong**', draw: duel({ a1: tile(24, 54, 134, 34, 'Aina 扣 100', 'ok', WD), a2: tile(24, 96, 134, 34, 'Wei 加 100', 'ok', WD), a3: label(91, 160, '两步算一件事', 'ok'), b1: tile(202, 54, 134, 34, 'Aina 扣 100', '', WD), b2: tile(202, 96, 134, 34, 'Wei 加 100', '', WD), b3: label(269, 160, '也支持') }, ['强', 'ok', 3], ['支持', '', 2]) },
    { say: '**恢复**：也是 ORDBMS [ok:强]，OODBMS 看产品。', en: '**recovery**: ORDBMS **strong**', draw: duel({ a1: tile(24, 54, 134, 34, '停电了', 'bad', WD), a2: arrow(91, 92, 91, 120, 'ok'), a3: tile(24, 126, 134, 40, '数据找回来', 'ok', WD), b1: tile(202, 54, 134, 34, '停电了', 'bad', WD), b2: arrow(269, 92, 269, 120), b3: tile(202, 126, 134, 40, '支持，程度看产品', '', WD) }, ['强', 'ok', 3], ['支持', '', 2]) },
    { say: '**安全、完整性、视图**：ORDBMS [ok:强]，OODBMS [bad:有限]。', en: '**security, integrity, views**: OODBMS **limited**', draw: duel({ ...each('k', seq(3), i => tile(36, 50 + i * 46, 110, 36, ['安全', '完整性', '视图'][i], 'ok', WD)), ...each('m', seq(3), i => tile(214, 50 + i * 46, 110, 36, ['安全', '完整性', '视图'][i], 'dim', WD)) }, ['强', 'ok', 3], ['有限', 'bad', 1]) },
    { say: '**高级事务模型**反过来：ORDBMS [bad:不支持]，OODBMS 支持。', en: '**advanced transaction models**: ORDBMS has **no support**', draw: duel({ a1: tile(24, 80, 134, 60, '长事务、\n嵌套事务', 'bad', WD), a2: line(24, 80, 158, 140, 'bad'), a3: line(158, 80, 24, 140, 'bad'), b1: tile(202, 80, 134, 60, '长事务、\n嵌套事务', 'ok', WD) }, ['不支持 ✕', 'bad', 0], ['支持，看产品', 'ok', 2]) },
    { say: '4 个合起来：三个 ORDBMS 强，**只有**高级事务模型反过来。', en: 'ORDBMS is strong in **3 of 4**', draw: versus('ORDBMS', 'OODBMS', SHARE, { h: 54, gap: 6 }) },
    { say: '两张表各有一个[bad:不支持]。这两个最容易考，别记反。', en: 'ORDBMS: no **advanced transactions**; OODBMS: no **constraints**', draw: { a: tile(10, 60, 100, 54, 'ORDBMS', 'a', WD), g1: arrow(116, 87, 146, 87, 'bad'), a2: tile(152, 60, 200, 54, '✕ 高级事务模型\nadvanced transaction models', 'bad', WD), b: tile(10, 160, 100, 54, 'OODBMS', 'b', WD), g2: arrow(116, 187, 146, 187, 'bad'), b2: tile(152, 160, 200, 54, '✕ 完整性约束\nintegrity constraints', 'bad', WD) } },
  ],
  after: 5, at: { 'q18.0': 3, 'q18.1': 2 },
};
