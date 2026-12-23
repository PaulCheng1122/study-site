// 第 11 周 ①：阻抗失配
import { box, tile, text, label, code, arrow, line, poly, each, paint } from '../../../assets/draw.js';
import { W, BIG, seq, cue } from './parts.js';

// 两块拼图：左边凸出来是方的，右边凹进去是三角的，合不上
const left = (dx, tone = 'a') => ({ a: poly(dx + 24, 86, [[0, 0], [116, 0], [116, 38], [138, 38], [138, 74], [116, 74], [116, 112], [0, 112]], tone), at: label(dx + 80, 134, '编程语言', tone, { cls: 'big' }), ae: label(dx + 80, 154, 'C、Pascal …', tone) });
const right = (dx, tone = 'b') => ({ b: poly(dx + 212, 86, [[0, 0], [124, 0], [124, 112], [0, 112], [0, 78], [26, 56], [0, 34]], tone), bt: label(dx + 286, 134, '查询语言', tone, { cls: 'big' }), be: label(dx + 286, 154, 'SQL', tone) });

export const n14 = {
  cover: [1, '16 70 328 144'],
  frames: [
    { say: '写一个程序要用两种语言：[a:编程语言]写步骤，[b:SQL] 查数据库。', en: 'SQL is **embedded** in the [a:programming language]', draw: { p: box(40, 60, 280, 180, '一个程序'), c1: code(58, 106, 'while (more) {', 'a'), s: tile(76, 122, 226, 32, 'SELECT name FROM Customer', 'b'), c2: code(76, 178, 'print(name);', 'a'), c3: code(58, 204, '}', 'a') } },
    { say: '可它们是**两种不同的范式**，硬凑在一起，[bad:配不上]。', en: '**two different language paradigms**', draw: { ...left(0), ...right(0), x: label(187, 226, '接口对不上', 'bad') } },
    { say: '一起用会出的这些麻烦，合起来就叫[bad:阻抗失配]。', en: '[bad:impedance mismatch]', draw: { ...left(-8), ...right(8), x: label(180, 48, '阻抗失配', 'bad', { cls: 'big' }) } },
    { say: '比如数据要来回**转格式**。有人说，[bad:30%] 的工作量花在这上面。', en: 'up to [bad:30%] of effort goes into **converting data**',
      draw: { m: tile(24, 60, 118, 44, '程序里的格式', 'a', { cls: 'word' }), d: tile(218, 60, 118, 44, '数据库的格式', 'b', { cls: 'word' }), g1: arrow(148, 72, 212, 72, 'bad'), g2: arrow(212, 92, 148, 92, 'bad', { wait: 300 }), t: text(30, 158, '写程序的全部工作量'), w1: tile(30, 172, 90, 34, '30% 转格式', 'bad', { cls: 'word' }), w2: tile(120, 172, 210, 34, '', 'dim') } },
    { say: '持久化语言的办法：给[a:编程语言]直接[ok:加上数据库能力]。', en: '[ok:add database capabilities] to the **programming language**', draw: { p: box(60, 66, 240, 166, '持久化编程语言', 'ok'), a: tile(80, 96, 200, 50, '编程语言', 'a', { cls: 'word' }), pl: label(180, 162, '+', 'ok', { cls: 'big' }), k: tile(80, 176, 200, 40, '数据库能力', 'ok', { cls: 'word', from: { x: 80, y: 250 } }) } },
    { say: '数据在内存里、在外存里，用**同一种表示**。不用来回转了。', en: 'the **same representation** in memory and on **secondary storage**', draw: { m: box(24, 84, 130, 110, '内存', 'a'), d: box(206, 84, 130, 110, '外存', 'a'), o1: tile(40, 124, 98, 40, '客户 Aina', 'ok', { cls: 'word' }), o2: tile(222, 124, 98, 40, '客户 Aina', 'ok', { cls: 'word' }), eq: label(180, 145, '=', 'ok', { cls: 'big' }) } },
    { say: '方向别反：扩展的是[ok:编程语言]，不是查询语言。', en: 'extend the [ok:programming language], not the query language', draw: { a: tile(20, 76, 118, 48, '编程语言', 'a', { cls: 'word' }), g1: arrow(144, 100, 194, 100, 'ok'), k: tile(200, 76, 140, 48, '+ 数据库能力 ✓', 'ok', { cls: 'word' }), b: tile(20, 172, 118, 48, '查询语言', 'dim', { cls: 'word' }), g2: arrow(144, 196, 194, 196, 'dim'), k2: tile(200, 172, 140, 48, '+ 编程能力 ✕', 'bad', { cls: 'word' }) } },
  ],
  after: 2, at: { q19: 4 },
};

// ---- 两个等式 ----
const plus = (id, list, r, tones = []) => { const n = list.length, h = 46, g = n === 3 ? 72 : 90, y = i => 150 + (i - (n - 1) / 2) * g; return {
  ...each(id, seq(n), i => tile(10, y(i) - h / 2, 150, h, list[i], tones[i] ?? 'l', W)), ...each(`${id}p`, seq(n - 1), i => label(85, (y(i) + y(i + 1)) / 2, '+', '', BIG)), [`${id}g`]: arrow(168, 150, 204, 150), [`${id}r`]: tile(212, 122, 138, 56, r, 'ok', W) }; };

export const n02 = {
  cover: [3, '4 50 352 200'],
  frames: [
    { say: '面向对象要三样。第一样：数据和能对它做的操作，包成**一个类型**。', en: '**abstract data types**', draw: { b: box(70, 50, 220, 190, 'Customer', 'l'), d: tile(88, 84, 184, 34, 'name，balance', 'a', { cls: 'data' }), o1: tile(88, 146, 184, 32, '存钱 deposit()', 'b', W), o2: tile(88, 186, 184, 32, '改地址 move()', 'b', W), t1: text(300, 102, '数据', 'a'), t2: text(300, 182, '操作', 'b') } },
    { say: '第二样：**继承**。子类型自动得到上面那个有的东西。', en: '**inheritance**', draw: { p: box(100, 24, 160, 90, 'Customer'), pa: tile(116, 54, 128, 24, 'name', 'a', { cls: 'data' }), pb: tile(116, 82, 128, 24, 'balance', 'a', { cls: 'data' }), g: arrow(180, 118, 180, 150, 'l'), c: box(100, 156, 160, 118, 'VipCustomer', 'l'), ca: tile(116, 186, 128, 24, 'name', 'a', { cls: 'data', from: { x: 116, y: 54 } }), cb: tile(116, 214, 128, 24, 'balance', 'a', { cls: 'data', from: { x: 116, y: 82 } }), cd: tile(116, 242, 128, 24, 'discount', 'l', { cls: 'data' }) } },
    { say: '第三样：**对象标识**。内容一模一样，也还是两个对象。', en: '**object identity**', draw: { a: box(24, 90, 140, 116, '#101', 'l'), b: box(196, 90, 140, 116, '#205', 'l'), a1: tile(40, 122, 108, 28, 'Aina', '', { cls: 'data' }), a2: tile(40, 160, 108, 28, 'Penang', '', { cls: 'data' }), b1: tile(212, 122, 108, 28, 'Aina', '', { cls: 'data' }), b2: tile(212, 160, 108, 28, 'Penang', '', { cls: 'data' }), n: label(180, 148, '≠', 'l', BIG) } },
    { say: '第一个等式：这三样加起来，就是**面向对象**。', en: '**object-orientation** = ADT + inheritance + object identity', draw: plus('q', ['抽象数据类型\nabstract data types', '继承\ninheritance', '对象标识\nobject identity'], '面向对象\nobject-orientation') },
    { say: '第二个等式：再加上**数据库能力**，就是 OODBMS。', en: '**OODBMS** = object-orientation + **database capabilities**', draw: plus('r', ['面向对象\nobject-orientation', '数据库能力\ndatabase capabilities'], 'OODBMS', ['ok', 'l']) },
    { say: '小心：这三样里**没有封装**，也没有多态。', en: 'not **encapsulation**, not **polymorphism**', draw: { ...each('y', seq(3), i => tile(20, 70 + i * 60, 140, 44, ['抽象数据类型 ✓', '继承 ✓', '对象标识 ✓'][i], 'ok', W)), ...each('n', seq(2), i => tile(200, 70 + i * 60, 140, 44, ['封装 ✕\nencapsulation', '多态 ✕\npolymorphism'][i], 'bad', W)) } },
  ],
  after: 5, at: { q02: 3 },
};

// ---- 门槛模型：4 块垫起来，够到门槛 ----
const REQ = ['① 数据库的功能', '② 对象标识', '③ 封装', '④ 状态复杂的对象'], REN = ['database functionality', 'object identity', 'encapsulation', 'complex state'];
const step4 = (n, tone = i => (i >= n - 2 ? 'l' : '')) => ({ th: line(14, 98, 346, 98, 'bad', { cls: 'dash' }), tt: text(14, 80, '门槛 threshold', 'bad', BIG), ...each('k', seq(n), i => tile(14, 230 - i * 42, 160, 40, REQ[i], tone(i), W)), ...each('e', seq(n), i => text(186, 250 - i * 42, REN[i], tone(i))) });

export const n03 = {
  cover: [4, '4 60 350 220'],
  frames: [
    { say: '前面的定义都很笼统：没有一个**大家公认**的面向对象数据模型。', en: '**no single object-oriented data model**', draw: { a: tile(20, 80, 130, 44, '关系数据库', 'a', W), g1: arrow(158, 102, 200, 102, 'a'), a2: tile(208, 80, 132, 44, '关系模型 ✓', 'ok', W), b: tile(20, 170, 130, 44, '面向对象数据库', 'b', W), g2: arrow(158, 192, 200, 192, 'b'), b2: tile(208, 170, 132, 44, '哪一个？', 'bad', W) } },
    { say: '那就先定一个[bad:门槛]：**最少**要满足 4 条。', en: '**threshold model**: at a **minimum**', draw: { ...step4(0), ...each('k', seq(4), i => tile(14, 230 - i * 42, 160, 40, `第 ${i + 1} 条`, 'dim', W)) } },
    { say: '① 有**数据库的功能**。② 支持**对象标识**。', en: '**database functionality** · **object identity**', draw: step4(2) },
    { say: '③ 有**封装**。④ 能放**状态复杂**的对象。', en: '**encapsulation** · **objects with complex state**', draw: step4(4) },
    { say: '四条齐了，刚好够到门槛。这是**最低**要求，不是全部。', en: 'the **minimum** requirements', draw: { ...step4(4, () => 'ok'), up: label(262, 62, '还可以有更多', 'dim') } },
    { say: '小心：4 条里**没有继承**。继承是 Khoshafian 那家的。', en: '**inheritance** is not one of the four', draw: { ...step4(4, () => ''), x: tile(206, 28, 140, 44, '继承 ✕\ninheritance', 'bad', W) } },
  ],
  after: 4, at: { q03: 5 },
};

// ---- Kim 的三个缩写 ----
const objs = (x, y, tone = 'a') => each('o', seq(3), i => tile(x + i * 76, y, 68, 34, ['Aina', 'Wei', 'Raj'][i], tone, { cls: 'data' }));

export const n04 = {
  cover: [4, '4 20 352 250'],
  frames: [
    { say: '三个缩写，一个接一个：**模型**，**对象**，**管理的系统**。', en: '**OODM → OODB → OODBMS**', draw: { ...each('k', seq(3), i => tile(8 + i * 122, 116, 100, 56, ['OODM\n模型', 'OODB\n一堆对象', 'OODBMS\n管理系统'][i], 'l', W)), g0: arrow(110, 144, 128, 144), g1: arrow(250, 144, 232, 144), l0: label(120, 100, '定义'), l1: label(241, 100, '管') } },
    { say: '**OODM** 是模型：像一张图纸，写清楚对象长什么样。', en: '**OODM**: a (logical) **data model**, the semantics of the objects', draw: { m: box(80, 60, 200, 170, 'OODM 模型', 'l'), t: text(98, 106, 'Customer', 'a', BIG), ...each('f', seq(3), i => tile(98, 124 + i * 30, 164, 26, ['id', 'name', 'city'][i], '', { cls: 'data' })) } },
    { say: '**OODB** 是按图纸建出来的**一堆对象**，也就是数据。', en: '**OODB**: a **collection of objects** defined by an OODM', draw: { m: tile(130, 20, 100, 40, 'OODM', 'l', { cls: 'data' }), g: arrow(180, 66, 180, 100, 'l'), d: box(50, 108, 260, 96, 'OODB', 'a'), ...objs(70, 146) } },
    { say: '这些对象**持久**，程序关了还在；也**可共享**，大家都能用。', en: '**persistent and sharable**', draw: { p1: tile(40, 24, 120, 40, '程序 1', '', W), p2: tile(200, 24, 120, 40, '程序 2', '', W), g1: arrow(100, 68, 130, 102), g2: arrow(260, 68, 230, 102), d: box(50, 108, 260, 96, 'OODB', 'a'), ...objs(70, 146) } },
    { say: '**OODBMS** 是管这堆对象的**系统**。', en: '**OODBMS**: the **manager of an OODB**', draw: { s: box(14, 30, 332, 230, 'OODBMS 管理系统', 'l'), d: box(50, 108, 260, 96, 'OODB', 'a'), ...objs(70, 146) } },
    { say: '看结尾：**M** 是模型，**B** 是数据，**BMS** 是系统。', en: 'look at the last letters', draw: cue([['OODM', '模型', 'data model'], ['OODB', '一堆对象', 'persistent, sharable objects', 'a'], ['OODBMS', '管理系统', 'the manager', 'ok']], { w: 90 }) },
  ],
  after: 5, at: { 'q05.0': 3, 'q05.1': 1, 'q05.2': 4 },
};

// ---- 四家放一起 ----
const WHO = [['Parsaye 等人\n1989', '3 样数据库功能', 'query language, transactions'], ['Khoshafian, Abnous\n1990', '两个等式', 'ADT + inheritance + identity'], ['Zdonik, Maier\n1990', '门槛：最少 4 条', 'threshold model'], ['Kim\n1991', '三个缩写', 'OODM, OODB, OODBMS']];
const fourOf = (on, more) => Object.assign({}, ...WHO.map(([n, z, e], i) => { const y = 42 + i * 70, t = !on || on.includes(i) ? 'l' : 'dim', [zh, en] = more?.[i] ?? [z, e]; return { [`n${i}`]: tile(8, y - 24, 138, 48, n, t, W), [`z${i}`]: text(160, y - 9, zh, t, BIG), [`e${i}`]: text(160, y + 11, en, t) }; }));

export const n05 = {
  cover: [0, '0 10 360 268'],
  frames: [
    { say: '四家的说法放一起。每家只记一个**招牌词**。', en: 'who said what?', draw: fourOf() },
    { say: '**Parsaye 等人**：面向对象的系统，加 3 样数据库功能。', en: 'object-oriented system + **query language**, **transactions**, **complex objects**', draw: fourOf([0]) },
    { say: '**Khoshafian 和 Abnous**：两个等式，里面有**继承**。', en: '**abstract data types** + **inheritance** + **object identity**', draw: fourOf([1]) },
    { say: '**Zdonik 和 Maier**：门槛模型，最少 4 条，里面有**封装**。', en: '**threshold model**', draw: fourOf([2]) },
    { say: '**Kim**：给三个缩写各下了一个定义。', en: '**OODM**, **OODB**, **OODBMS**', draw: fourOf([3]) },
    { say: '**对象标识**有两家都提了，光看它分不出来，要看旁边的词。', en: '**object identity** appears twice', draw: fourOf([1, 2], { 1: ['对象标识 + 继承', 'identity + inheritance'], 2: ['对象标识 + 封装', 'identity + encapsulation'] }) },
    { say: '看到这个词，就选这一家。', en: 'match the **keyword** to the author', draw: cue([['query language', 'Parsaye 等人', '1989'], ['inheritance', 'Khoshafian, Abnous', '1990'], ['threshold', 'Zdonik, Maier', '1990'], ['OODM', 'Kim', '1991']], { w: 120 }) },
  ],
  after: 6, at: { 'q04.0': 3, 'q04.1': 2, 'q04.2': 4 },
};

// ---- 函数数据模型：取数据 = 求一个函数的值 ----
const fn = (args, f, out) => ({ ...each('i', seq(args.length), i => tile(8, 130 + (i - (args.length - 1) / 2) * 56, 100, 40, args[i], 'a', { cls: 'data' })), ...each('ig', seq(args.length), i => arrow(114, 150 + (i - (args.length - 1) / 2) * 56, 134, 150 + (i - (args.length - 1) / 2) * 14)), f: tile(140, 118, 100, 64, f, 'l', { cls: 'data' }), og: arrow(246, 150, 264, 150), o: tile(270, 124, 84, 52, out, 'ok', { cls: 'data' }) });

export const n07 = {
  cover: [2, '0 80 360 130'],
  frames: [
    { say: '**语义数据模型**是一族。FDM 是里面最简单的之一。', en: 'one of the **simplest semantic data models**', draw: { b: box(40, 60, 280, 170, '语义数据模型 semantic data models', 'l'), f: tile(66, 116, 100, 60, 'FDM', 'l', { cls: 'data' }), x: tile(196, 100, 100, 40, '别的模型', 'dim', W), y: tile(196, 156, 100, 40, '别的模型', 'dim', W) } },
    { say: '在它眼里，取数据就是**求一个函数的值**。', en: '**evaluating a function** and **returning its result**', draw: fn(['？'], 'f', '结果') },
    { say: '想知道 [a:Aina] 住哪，就把她放进 [l:city]，出来 [ok:Penang]。', en: '**one** argument', draw: fn(['Aina'], 'city', 'Penang') },
    { say: '也可以**什么都不放**：[l:Customer()] 出来的是所有客户。', en: '**zero** arguments', draw: { ...fn([], 'Customer', 'Aina\nWei …'), no: label(66, 150, '什么都不放', 'dim') } },
    { say: '也可以放**好几个**：哪位客户、哪间房，出来看房的日期。', en: '**more** arguments', draw: fn(['Aina', '3 号房'], 'viewDate', '12 May') },
    { say: '它和面向对象有 4 样是一样的。**没有封装**。', en: '**object identity, inheritance, overloading, navigational access**', draw: { ...each('k', seq(4), i => tile(i % 2 ? 188 : 12, 56 + (i >> 1) * 66, 160, 50, ['对象标识\nobject identity', '继承\ninheritance', '重载\noverloading', '导航式访问\nnavigational access'][i], 'ok', W)), x: tile(100, 202, 160, 50, '封装 ✕\nencapsulation', 'bad', W) } },
  ],
  after: 2, at: { q07: 2, q08: 5 },
};

// ---- FDM 的 6 个优点 ----

export const n12 = {
  cover: [4, '0 30 360 240'],
  frames: [
    { say: '优点 1：支持**一些**面向对象的概念，就是共有的那 4 样。', en: 'support for **some object-oriented concepts**', draw: { f: tile(8, 118, 96, 60, 'FDM', 'l', { cls: 'data' }), ...each('g', seq(4), i => line(108, 148, 178, 58 + i * 60, 'dim')), ...each('k', seq(4), i => tile(184, 38 + i * 60, 164, 40, ['对象标识', '继承', '函数名重载', '导航式访问'][i], 'ok', W)) } },
    { say: '优点 2：天然支持**参照完整性**。指过去，对面一定有。', en: 'support for **referential integrity**', draw: { a: tile(14, 70, 130, 44, '订单 → 客户 3', 'a', W), g1: arrow(150, 92, 210, 92, 'ok'), b: tile(218, 70, 128, 44, '客户 3 ✓', 'ok', W), c: tile(14, 170, 130, 44, '订单 → 客户 9', 'dim', W), g2: line(150, 192, 210, 192, 'bad', { cls: 'dash' }), d: tile(218, 170, 128, 44, '没有这个客户 ✕', 'bad', W) } },
    { say: '优点 3：**不可约**。冗余和依赖降到最低，一件事只写一次。', en: '**irreducibility**: minimal **redundancies** and dependencies', draw: { h1: text(14, 58, '重复写', 'bad'), ...each('a', seq(3), i => tile(14, 74 + i * 42, 130, 34, ['Aina，Penang', 'Raj，Penang', 'Siti，Penang'][i], 'bad', { cls: 'data' })), g: arrow(152, 133, 194, 133), h2: text(204, 58, '只写一次', 'ok'), ...each('b', seq(3), i => tile(204, 74 + i * 42, 56, 34, ['Aina', 'Raj', 'Siti'][i], '', { cls: 'data' })), ...each('w', seq(3), i => line(262, 91 + i * 42, 284, 133, 'dim')), p: tile(286, 114, 68, 38, 'Penang', 'ok', { cls: 'data' }) } },
    { say: '优点 4：**容易扩展**。加减函数，已有的都不用改。', en: '**easy extensibility**: no change to existing objects', draw: { b: box(14, 60, 332, 170, '模式 schema'), ...each('k', seq(4), i => tile(32 + (i % 2) * 100, 96 + (i >> 1) * 62, 88, 44, ['Customer', 'name', 'city', 'balance'][i], '', { cls: 'data' })), n: tile(246, 127, 84, 44, '+ phone', 'ok', { cls: 'data', from: { x: 360, y: 127 } }), t: text(32, 250, '这 4 个都没动') } },
    { say: '优点 5：适合**整合模式**。好几种模型，它都能表示。', en: 'suitable for **schema integration**', draw: { ...each('k', seq(4), i => tile(8, 38 + i * 60, 140, 44, ['关系 relational', '网状 network', '层次 hierarchical', '面向对象'][i], 'a', W)), ...each('g', seq(4), i => arrow(154, 60 + i * 60, 220, 126 + i * 16, 'a')), f: tile(228, 112, 120, 76, '一个 FDM 模式', 'ok', W) } },
    { say: '优点 6：查询语言是**声明式**的，只说要什么。靠 lambda 演算。', en: '**declarative query language**, based on **lambda calculus**', draw: { a: tile(14, 76, 154, 56, '要住在槟城的客户', 'ok', W), l1: text(180, 104, '说要什么 ✓', 'ok', BIG), b: tile(14, 172, 154, 56, '先打开表，再一行行找…', 'dim', W), l2: text(180, 200, '不用说怎么做', 'dim', BIG) } },
    { say: '最容易混的几个，看词认。', en: 'match the **keyword** to the advantage', draw: cue([['redundancies', '不可约', 'irreducibility'], ['add or delete', '容易扩展', 'easy extensibility'], ['several models', '适合整合模式', 'schema integration'], ['lambda calculus', '声明式查询语言', 'declarative language']], { w: 116 }) },
  ],
  after: 6, at: { 'q15.0': 3, 'q15.1': 4 },
};

// ---- 持久化编程语言、数据库编程语言 ----
const prog = (x, t, tone) => ({ [`p${x}`]: box(x, 30, 140, 96, t, tone) }), store = { st: box(60, 184, 240, 84, '外存', 'l') };

export const n13 = {
  cover: [3, '10 20 340 256'],
  frames: [
    { say: '普通程序：一关，内存里的数据就[bad:没了]。', en: 'data is lost when the program ends', draw: { ...prog(110, '程序 1：关了', 'dim'), d: tile(132, 66, 96, 38, '总数 = 42', 'bad', W), x: label(180, 160, '✕ 没了', 'bad', BIG) } },
    { say: '**持久化编程语言**：程序关了，数据还[ok:留着]。', en: '**persistent**: data can **outlive** the program', draw: { ...prog(110, '程序 1：关了', 'dim'), ...store, d: tile(132, 214, 96, 38, '总数 = 42', 'ok', { cls: 'word', from: { x: 132, y: 66 } }), g: arrow(180, 132, 180, 178, 'ok') } },
    { say: '**下一次执行**，拿来接着用。', en: 'preserved **from one execution to the next**', draw: { ...prog(110, '程序 1：再打开', 'a'), ...store, d: tile(132, 214, 96, 38, '总数 = 42', 'ok', W), g: arrow(180, 178, 180, 132, 'ok'), d2: tile(132, 66, 96, 38, '总数 = 42', 'ok', { cls: 'word', from: { x: 132, y: 214 } }) } },
    { say: '**别的程序**也能用。数据不依赖哪一个程序。', en: 'used by **many different programs**', draw: { ...prog(20, '程序 1', 'a'), ...prog(200, '程序 2', 'b'), ...store, d: tile(132, 214, 96, 38, '总数 = 42', 'ok', W), g: arrow(146, 178, 100, 132, 'ok'), g2: arrow(214, 178, 260, 132, 'ok') } },
    { say: '**数据库编程语言**是另一个词：把两边的特性结合起来。', en: '**database programming language**', draw: { a: tile(10, 60, 160, 52, '传统的编程语言', 'a', W), b: tile(190, 60, 160, 52, '数据库编程模型', 'b', W), g1: arrow(90, 118, 146, 170, 'a'), g2: arrow(270, 118, 214, 170, 'b'), r: tile(80, 176, 200, 52, '数据库编程语言', 'l', W) } },
    { say: '持久两个都有。**事务、并发、恢复**，只有后一个有。', en: 'beyond persistence: **transactions, concurrency control, recovery**',
      draw: { h1b: label(172, 40, 'persistent', 'a'), h2b: label(290, 40, 'database', 'l'), ...each('r', seq(4), i => text(12, 88 + i * 50, ['持久性', '事务管理', '并发控制', '恢复'][i], '', BIG)), ...each('a', seq(4), i => tile(122, 70 + i * 50, 100, 36, i ? '✕' : '✓', i ? 'dim' : 'ok', W)), ...each('b', seq(4), i => tile(240, 70 + i * 50, 100, 36, '✓', 'ok', W)) } },
  ],
  after: 5, at: { q16: 5, q17: 3 },
};

// ---- 开发 OODBMS 的 5 条路 ----
const add = (y, a, ta, b, tb, p = '') => ({ [`${p}a`]: tile(10, y, 150, 56, a, ta, W), [`${p}p`]: label(180, y + 28, '+', '', BIG), [`${p}b`]: tile(200, y, 150, 56, b, tb, W) });

export const n15 = {
  cover: [2, '10 40 340 210'],
  frames: [
    { say: '第 1 条路：拿已有的**面向对象编程语言**，加上数据库能力。', en: '**extend an existing OO programming language**', draw: add(120, '面向对象编程语言\nC++, Java, Smalltalk', 'a', '数据库能力', 'ok') },
    { say: '第 2 条路：做成**库**，要什么功能就来拿。', en: '**extensible OODBMS libraries**', draw: { b: box(130, 44, 220, 212, '库 libraries', 'l'), ...each('k', seq(6), i => tile(146 + (i % 2) * 98, 78 + (i >> 1) * 56, 90, 42, ['持久性', '聚合', '数据类型', '事务', '并发', '安全'][i], 'ok', W)), p: tile(8, 126, 86, 48, '你的程序', 'a', W), g: arrow(126, 150, 100, 150, 'l') } },
    { say: '第 3 条路：把构件**嵌进**传统的宿主语言，比如 C。', en: '**embed** constructs in a conventional **host language**', draw: { h: box(50, 50, 260, 196, '宿主语言：C', 'a'), c1: code(72, 100, 'int main() {', 'a'), e: tile(90, 122, 200, 50, '面向对象数据库语言的构件', 'l', { cls: 'word', from: { x: 90, y: 270 } }), c2: code(72, 204, '}', 'a') } },
    { say: '第 4 条路：拿已有的**数据库语言**，加上面向对象能力。', en: '**extend an existing database language**', draw: add(120, '数据库语言\ndatabase language', 'b', '面向对象能力', 'ok') },
    { say: '第 5 条路：什么都不扩展，做一个**全新的**。', en: 'a **novel** data model or data language', draw: { a: tile(20, 60, 140, 44, '编程语言', 'dim', W), b: tile(200, 60, 140, 44, '数据库语言', 'dim', W), n: tile(80, 160, 200, 60, '全新的模型 / 语言\nnovel', 'ok', W) } },
    { say: '第 1 条和第 4 条**方向相反**：看清被扩展的是谁。', en: '**which language is extended?**', draw: { ...add(70, '① 编程语言', 'a', '数据库能力', 'ok', 'x'), ...add(170, '④ 数据库语言', 'b', '面向对象能力', 'ok', 'y') } },
    { say: '5 条路，看题里的词来认。', en: 'match the **keyword** to the strategy', draw: cue([['C++ + database', '① 扩展编程语言', 'extend an OO language'], ['libraries', '② 提供库', 'extensible libraries'], ['host language', '③ 嵌进宿主语言', 'embed the constructs'], ['+ OO capabilities', '④ 扩展数据库语言', 'extend a database language'], ['novel', '⑤ 全新设计', 'a novel model']], { w: 122 }) },
  ],
  after: 6, at: { q20: 0 },
};
