// 第 10 周 ①：并发控制。写法见 CLAUDE.md 的“图”一节
import { box, tile, text, label, code, arrow, line, disc, each, paint } from '../../../assets/draw.js';
import { SX, sites, manager, up, down, W, BIG, seq, cue } from './parts.js';

// ---- 并发问题：3 个老的，加 1 个新的 ----
const OLD = [['Lost update', '丢失更新'], ['Uncommitted dependency', '未提交依赖'], ['Inconsistent analysis', '不一致分析']];
const problems = (y, tone) => ({
  ...each('p', [0, 1, 2], i => text(40, y + i * 26, OLD[i][0], tone, { cls: 'big' })),
  ...each('q', [0, 1, 2], i => text(238, y + i * 26, OLD[i][1], tone)),
});
const T1 = (t = 'T1: x ← 80') => ({ t1: label(180, 30, t, 'a', { cls: 'mono' }) });
const send = (list, tone = 'a', p = 'w') => each(p, list, i => arrow([150, 180, 210][i], 44, SX[i] + 52, 116, tone, { wait: i * 140 }));

export const n05 = {
  cover: [4, '0 14 360 190'],
  frames: [
    { say: '数据只在一台电脑上时，就有 3 个并发问题。', en: 'problems of a **centralized** DBMS',
      draw: { one: box(22, 70, 316, 160, '一台电脑，一个数据库'), ...problems(126) } },
    { say: '数据分布以后，这 3 个照样有，一个没少。', en: 'the same three problems in a **DDBMS**',
      draw: { ...sites([], { y: 14, h: 62 }), ...problems(126, 'dim') } },
    { say: '而且同一个 x，现在三个站点各存一份。', en: 'x is **replicated in different locations**', draw: sites([100, 100, 100], { y: 122, h: 66 }) },
    { say: '[a:T1] 把 x 改成 80，三份都该跟着改。', en: 'an update must reach **every copy**', draw: { ...sites([100, 100, 100], { y: 122, h: 66 }), ...T1(), ...send([0, 1, 2]) } },
    { say: '前两份改了，[bad:第三份没改到]。', en: 'one copy [bad:misses the update]',
      draw: { ...sites([80, 80, 100], { y: 122, h: 66, lock: ['a', 'a', 'bad'] }), ...T1(), ...send([0, 1]), miss: line(210, 44, 262, 82, 'bad', { cls: 'dash' }), no: label(272, 92, '✕', 'bad', { cls: 'big' }) } },
    { say: '去 S1 查是 80，去 S3 查是 [bad:100]。同一个数据，两个答案。', en: 'the database is left [bad:inconsistent]',
      draw: { ...sites([80, 80, 100], { y: 122, h: 66, lock: ['a', 'a', 'bad'] }), a1: label(60, 216, 'x = 80', 'a', { cls: 'mono' }), a3: label(300, 216, 'x = 100', 'bad', { cls: 'mono' }), ne: label(180, 216, '≠', 'bad', { cls: 'big' }) } },
    { say: '这个新问题叫**多副本一致性问题**。数据分布、有了副本，才会有它。', en: '**multiple-copy consistency problem**',
      draw: { ...problems(70, 'dim'), old: text(40, 36, '本来就有'), neu: text(40, 178, '分布以后多出来的', 'bad'),
        p3: text(40, 210, 'Multiple-copy consistency', 'bad', { cls: 'big' }), q3: text(238, 210, '多副本一致性', 'bad') } },
  ],
  after: 6, at: { 'q06.0': 5 },
};

// ---- 集中式加锁：上面一个锁管理器，下面三个站点 ----
const all = v => [v, v, v];
const wants = (t1, t2) => ({ ...(t1 ? { t1: label(SX[0] + 52, 268, t1, 'a', { cls: 'mono' }) } : {}), ...(t2 ? { t2: label(SX[2] + 52, 268, t2, 'b', { cls: 'mono' }) } : {}) });
const note = (t, tone) => ({ note: text(350, 148, t, tone, { end: true }) });

export const n08 = {
  cover: [3, '0 4 360 292'],
  frames: [
    { say: '数据 x 存了 3 份，三个站点各有一份。', en: '3 **copies** of x at 3 sites', draw: sites(all(100)) },
    { say: '整个系统只有[l:一个锁管理器]。谁要锁，都得问它。', en: 'only **one lock manager**, at a **single site**', draw: { ...sites(all(100)), ...manager() } },
    { say: '[a:T1] 要把 x 改成 80。改之前，三份都要先申请**排他锁**。', en: '**exclusive locks** on **all copies**', draw: { ...sites(all(100)), ...wants('T1: x ← 80'), ...manager(), ...up('a'), ...note('申请锁', 'a') } },
    { say: '[l:锁管理器]一看，没人占着，就把锁发下去。', en: 'the lock is **granted**', draw: { ...sites(all(100), { lock: all('a') }), ...wants('T1: x ← 80'), ...manager('T1'), ...down('a'), ...note('发锁', 'a') } },
    { say: '锁拿到了，三份一起改成 80。', en: 'all copies are updated', draw: { ...sites(all(80), { lock: all('a') }), ...wants('T1: x ← 80'), ...manager('T1') } },
    { say: '这时 [b:T2] 也想改 x。锁还在 [a:T1] 手上，两个锁**不相容**，它只能排队等。', en: 'not **compatible**, so the request waits in a **queue**', draw: { ...sites(all(80), { lock: all('a') }), ...wants('T1: x ← 80', 'T2: x ← 50'), ...manager('T1', 'T2'), ...up('b', [2]) } },
    { say: '[a:T1] 放锁，才轮到 [b:T2]。', en: 'T1 **releases** the lock, then T2 gets it', draw: { ...sites(all(80), { lock: all('b') }), ...wants('', 'T2: x ← 50'), ...manager('T2'), ...down('b') } },
    { say: '坏处也在这里：所有申请都挤到它一个，成了[bad:瓶颈]。它一坏，谁都拿不到锁。', en: 'a [bad:bottleneck], and **lower reliability**', draw: { ...sites(all(80)), ...manager('', '', 'bad'), ...up('bad') } },
  ],
  after: 5, at: { q09: 1 },
};

// ---- 分布式加锁：每个站点自己的锁管理器；读一个，写全部 ----
const own = (vals, { lock = [], wait } = {}) => ({
  ...sites(vals, { y: 142, h: 134, at: 76, lock }),
  ...each('m', [0, 1, 2], i => tile(SX[i] + 9, 170, 86, 32, '锁管理器', 'l', { cls: 'word', from: wait ? { x: 137, y: 40 } : null })),
});
const who = (t, tone) => ({ who: label(180, 34, t, tone, { cls: 'mono' }) });
const ask = (list, tone) => each(`r${tone}`, list, i => arrow([150, 180, 210][i], 50, SX[i] + 52, 136, tone, { wait: i * 140 }));

export const n10 = {
  cover: [3, '0 14 360 268'],
  frames: [
    { say: '上一种办法只有[l:一个锁管理器]，全挤在它那里。', en: 'the drawbacks of **centralized control**', draw: { ...sites(all(100), { y: 142, h: 134, at: 76 }), m1: tile(137, 40, 86, 32, '锁管理器', 'l', { cls: 'word' }), ...each('c', [0, 1, 2], i => arrow(SX[i] + 52, 136, 150 + i * 30, 78, 'l')) } },
    { say: '那就把[l:锁管理器]分到每个站点，各管自己站点的数据。', en: 'a lock manager **at every site**', draw: own(all(100), { wait: true }) },
    { say: '[a:T1] 只是想**读** x。问随便哪一个副本就行。', en: '**read one**: **any copy** will do', draw: { ...own(all(100), { lock: ['a'] }), ...who('T1: read x', 'a'), ...ask([0], 'a') } },
    { say: '[b:T2] 要**改** x。每一份都得先加上排他锁，一份都不能少。', en: '**write all**: **every copy** is **exclusively locked**', draw: { ...own(all(100), { lock: all('b') }), ...who('T2: x ← 50', 'b'), ...ask([0, 1, 2], 'b') } },
    { say: '三把锁都到手，三份才一起改。', en: 'only then is the item **updated**', draw: { ...own(all(50), { lock: all('b') }), ...who('T2: x ← 50', 'b') } },
    { say: '合起来四个字母，**ROWA**：[a:读一个]，[b:写全部]。', en: '**read-one-write-all** (ROWA)',
      draw: { r: text(22, 82, '读 read', 'a', { cls: 'big' }), w: text(22, 192, '写 write', 'b', { cls: 'big' }),
        ...each('ra', [0, 1, 2], i => tile(118 + i * 78, 66, 66, 32, i ? 'x' : 'x ✓', i ? 'dim' : 'a', { cls: 'data' })), ...each('wa', [0, 1, 2], i => tile(118 + i * 78, 176, 66, 32, 'x ✓', 'b', { cls: 'data' })),
        rt: text(118, 116, '锁一份就能读', 'a'), wt: text(118, 226, '全部锁上才能改', 'b') } },
    { say: '要是 x 本来就只有一份，它就和 **primary copy 2PL** 一样。', en: '**not replicated** → equivalent to **primary copy 2PL**', draw: own([50]) },
    { say: '代价：[bad:死锁更难处理]，通信成本也比 primary copy 2PL 高。', en: '**deadlock handling** is [bad:more complex]',
      draw: { ...own(all(50)), ...paint({ g1: arrow(106, 186, 134, 186), g2: arrow(226, 186, 254, 186) }, 'bad'), dq: label(180, 60, '谁在等谁？要问三个锁管理器', 'bad') } },
  ],
  after: 5, at: { q09: 1, q14: 3, 'q14.2': 2, q15: 6 },
};

// ---- 多数锁：5 份副本，过半就行 ----
const V = n => (n === 6 ? 57 : 69), wd = n => (n === 6 ? 51 : 61);
const five = (lock = [], { n = 5, y = 128 } = {}) => ({
  ...each('s', [...Array(n).keys()], i => box(9 + i * V(n), y, wd(n), 84, `S${i + 1}`)),
  ...each('x', [...Array(n).keys()], i => tile(9 + i * V(n) + (wd(n) - 40) / 2, y + 34, 40, 30, 'x', lock[i], { cls: 'data' })),
});
const mid = i => 9 + i * V(5) + wd(5) / 2;
const req = (from, list, tone) => each(`q${tone}`, list, (i, j) => arrow(from + (i - 2) * 9, 52, mid(i), 122, tone, { wait: j * 120 }));
const cnt = (t, tone, id = 'cnt', x = 180, y = 240) => ({ [id]: label(x, y, t, tone, { cls: 'big' }) });
const tx = (x, t, tone) => ({ [t.slice(0, 2)]: label(x, 38, t, tone, { cls: 'mono' }) });

export const n11 = {
  cover: [1, '0 20 360 236'],
  frames: [
    { say: 'x 有 5 份副本。照“写全部”的办法，改一次要锁住 5 份。', en: 'distributed 2PL: lock **every copy**', draw: { ...five(Array(5).fill('a')), ...tx(180, 'T1: write x', 'a'), ...req(180, [0, 1, 2, 3, 4], 'a'), ...cnt('5 / 5', 'a') } },
    { say: '多数锁不用全锁：拿到**超过一半**就行。5 份里要 3 份。', en: '**majority** = **more than half**', draw: { ...five(['a', 'a', 'a']), ...tx(180, 'T1: write x', 'a'), ...req(180, [0, 1, 2], 'a'), ...cnt('3 / 5', 'a') } },
    { say: '过半了，[a:T1] 就告诉所有站点：这把锁归我。', en: '**all sites are told** that T1 holds the lock', draw: { ...five(['a', 'a', 'a']), ...tx(180, 'T1: write x', 'a'), ...each('tell', [0, 1, 2, 3, 4], i => arrow(180 + (i - 2) * 9, 52, mid(i), 122, 'a')), ...cnt('锁归 T1', 'a') } },
    { say: '[b:T2] 也想改 x，可是只剩 2 份，[bad:凑不够一半]。', en: 'an **exclusive lock**: only **one** transaction at a time', draw: { ...five(['a', 'a', 'a', 'b', 'b']), ...tx(90, 'T1: write x', 'a'), ...tx(276, 'T2: write x', 'b'), ...req(276, [3, 4], 'b'), ...cnt('3 / 5', 'a', 'cnt', mid(1)), ...cnt('2 / 5', 'bad', 'cn2', (mid(3) + mid(4)) / 2) } },
    { say: '等到**超时**还不过半，[b:T2] 就取消申请，也告诉所有站点。', en: 'no majority before the **timeout** → **cancel**, tell all sites', draw: { ...five(['a', 'a', 'a']), ...tx(90, 'T1: write x', 'a'), ...tx(276, 'T2: 取消申请', 'bad'), ...each('off', [0, 1, 2, 3, 4], i => arrow(276 + (i - 2) * 9, 52, mid(i), 122, 'bad')) } },
    { say: '**共享锁**不一样：[a:T1] 和 [b:T2] 都只是读，可以同时过半。', en: 'a **shared lock** can be held by **any number** of transactions',
      draw: { ...five([]), ...tx(90, 'T1: read x', 'a'), ...tx(276, 'T2: read x', 'b'), ...each('ya', [0, 1, 2], i => tile(mid(i) - 24, 226, 22, 22, '✓', 'a')), ...each('yb', [2, 3, 4], i => tile(mid(i) + 2, 226, 22, 22, '✓', 'b')), l3a: label(mid(0) + 10, 266, '3 / 5', 'a'), l3b: label(mid(4) - 10, 266, '3 / 5', 'b') } },
    { say: '注意：**读也要过半**。只读一份就行的，是上一种 ROWA。', en: 'to **read or write**: more than half',
      draw: { h1: text(22, 62, '多数锁', 'a', { cls: 'big' }), h2: text(22, 192, 'ROWA', 'b', { cls: 'big' }),
        a1: text(120, 48, '读', 'a'), ...each('u', [0, 1, 2, 3, 4], i => tile(150 + i * 38, 34, 32, 26, i < 3 ? '✓' : '', i < 3 ? 'a' : 'dim')), a2: text(120, 84, '写', 'a'), ...each('v', [0, 1, 2, 3, 4], i => tile(150 + i * 38, 70, 32, 26, i < 3 ? '✓' : '', i < 3 ? 'a' : 'dim')),
        b1: text(120, 178, '读', 'b'), ...each('y', [0, 1, 2, 3, 4], i => tile(150 + i * 38, 164, 32, 26, i < 1 ? '✓' : '', i < 1 ? 'b' : 'dim')), b2: text(120, 214, '写', 'b'), ...each('z', [0, 1, 2, 3, 4], i => tile(150 + i * 38, 200, 32, 26, '✓', 'b')) } },
    { say: '数的时候小心：6 份的一半是 3，要**超过**一半，所以是 4。', en: '6 copies → **4**, not 3', draw: { ...five(['a', 'a', 'a', 'a'], { n: 6 }), ...cnt('4 / 6', 'a'), half: line(180, 104, 180, 222, '', { cls: 'dash' }), ht: label(180, 90, '一半') } },
  ],
  after: 1, at: { 'q14.1': 1, q16: 4, q17: 5, q18: 1 },
};

// ---- 本地 DBMS 的 4 个模块 ----
const M4 = ['事务管理器\nTransaction manager', '调度器\nScheduler', '恢复管理器\nRecovery manager', '缓冲区管理器\nBuffer manager'];
const mods = on => ({ db: box(4, 66, 352, 218, '本地 DBMS'), ...each('m', seq(4), i => tile(i % 2 ? 204 : 16, i < 2 ? 100 : 194, 140, 60, M4[i], on == null || on.includes(i) ? 'l' : 'dim', W)) });
const apps = { app: tile(16, 10, 140, 32, '应用程序', '', W), ag: arrow(86, 46, 86, 96, 'l') };

export const n01 = {
  cover: [0, '0 60 360 230'],
  frames: [
    { say: '每个站点的本地 DBMS，里面有 4 个模块。', en: '4 modules in a **local DBMS**', draw: mods() },
    { say: '[l:事务管理器]：替应用程序**协调事务**。', en: '**Transaction manager**: **coordinates transactions**', draw: { ...mods([0]), ...apps } },
    { say: '并发控制不归它管，它把活交给[l:调度器]。', en: 'it talks to the **scheduler**', draw: { ...mods([0, 1]), ...apps, sg: arrow(160, 130, 200, 130, 'l') } },
    { say: '[l:调度器]：让事务尽量一起跑，又不让它们互相干扰。', en: '**Scheduler**: **concurrency control**',
      draw: { m1: tile(110, 20, 140, 46, M4[1], 'l', W), ta: text(16, 116, 'T1', 'a', BIG), tb: text(16, 172, 'T2', 'b', BIG),
        ...each('a', [0, 1], i => tile(50 + i * 150, 100, 70, 32, ['read x', 'write x'][i], 'a', { cls: 'data' })), ...each('b', [0, 1], i => tile(125 + i * 150, 156, 70, 32, ['read y', 'write y'][i], 'b', { cls: 'data' })), tl: arrow(50, 216, 345, 216, 'dim'), tt: text(50, 236, '时间', 'dim') } },
    { say: '[l:恢复管理器]：做到一半坏了，退回事务**开始之前**的样子。', en: '**Recovery manager**: back to the state **before the transaction started**',
      draw: { m2: tile(110, 20, 140, 46, M4[2], 'l', W), v0: tile(12, 130, 88, 40, 'x = 100', 'ok', { cls: 'data' }), v1: tile(136, 130, 88, 40, 'x = 80', 'bad', { cls: 'data' }), v2: tile(260, 130, 88, 40, 'x = 100', 'ok', { cls: 'data' }), g1: arrow(104, 150, 132, 150, 'a'), g2: arrow(228, 150, 256, 150, 'l'),
        l0: label(56, 112, '开始之前'), l1: label(180, 112, '做到一半，坏了', 'bad'), l2: label(304, 112, '恢复', 'l') } },
    { say: '[l:缓冲区管理器]：在**磁盘**和**主存**之间搬数据。', en: '**Buffer manager**: **disk storage** ↔ **main memory**',
      draw: { m3: tile(110, 20, 140, 46, M4[3], 'l', W), dk: box(12, 96, 120, 156, '磁盘 disk'), mm: box(228, 96, 120, 156, '主存 memory'), ...each('k', [0, 1, 2], i => tile(30, 128 + i * 38, 84, 30, '数据', i === 1 ? 'a' : '', W)), cp: tile(246, 166, 84, 30, '数据', 'a', { cls: 'word', from: { x: 30, y: 166 } }), g1: arrow(140, 170, 220, 170, 'l'), g2: arrow(220, 194, 140, 194, 'l') } },
    { say: '四个对着认：题里出现哪个词，就选哪个模块。', en: 'match the **keyword** to the module',
      draw: cue([['协调事务\ncoordinates', '事务管理器', 'Transaction manager'], ['并发控制\nconcurrency control', '调度器', 'Scheduler'], ['回到开始之前\nrestored', '恢复管理器', 'Recovery manager'], ['磁盘 ↔ 主存\ndisk, main memory', '缓冲区管理器', 'Buffer manager']]) },
  ],
  after: 6, at: { 'q01.0': 3, 'q01.1': 5, 'q01.2': 4 },
};

// ---- 一个全局事务怎么执行：每个站点从上到下三层，只有最上面一层互相连着 ----
const TRI = ['S2', 'S1', 'S3'];
const tri = (dc = [], tc = [], tm = '') => ({
  ...each('s', [0, 1, 2], i => box(SX[i], 24, 104, 268, TRI[i])),
  ...each('n', [0, 1], i => line(SX[i] + 96, 70, SX[i + 1] + 8, 70, dc.length ? 'l' : 'dim')),
  ...each('dc', [0, 1, 2], i => tile(SX[i] + 8, 54, 88, 32, '数据通信', dc.includes(i) ? 'l' : '', W)),
  ...each('tc', [0, 1, 2], i => tile(SX[i] + 8, 142, 88, 32, `TC${TRI[i][1]} 协调器`, tc.includes(i) ? 'l' : '', W)),
  ...each('tm', [0, 1, 2], i => tile(SX[i] + 8, 244, 88, 32, '本地 TM', tm, W)),
});
const sub = (ax, ay, bx, by, t = '子事务') => ({ pa: tile(ax, ay, 44, 28, t, 'a', W), pb: tile(bx, by, 44, 28, t, 'b', W) });

export const n03 = {
  cover: [3, '0 18 360 280'],
  frames: [
    { say: '三个站点，每个里面三层。站点之间，只有最上面一层连着。', en: 'only the **data communications** layer is connected', draw: tri([0, 1, 2]) },
    { say: '一个全局事务从 S1 发起，由 S1 的协调器 [l:TC1] 接手。', en: 'a **global transaction** starts at S1 → **TC1**', draw: { ...tri([], [1], 'dim'), g: tile(132, 98, 96, 30, '全局事务', 'ok', W) } },
    { say: '[l:TC1] 查**全局系统目录**，把它**拆**成几个子事务。', en: 'TC1 **divides** it, using the **global system catalog**', draw: { ...tri([], [1], 'dim'), ...sub(134, 100, 182, 100), cat: tile(132, 200, 96, 28, '全局系统目录', 'l', W), cg: arrow(180, 197, 180, 178, 'l') } },
    { say: '[l:数据通信部件]把子事务**送**到 S2 和 S3。', en: 'the **data communications component** **sends** them', draw: { ...tri([0, 1, 2], [], 'dim'), ...sub(38, 100, 278, 100), g1: arrow(136, 70, 104, 70, 'a'), g2: arrow(224, 70, 256, 70, 'b') } },
    { say: '到了那边，[l:TC2]、[l:TC3] 各管自己那一份。', en: '**TC2** and **TC3** manage the **sub-transactions**', draw: { ...tri([], [0, 2]), ...sub(38, 196, 278, 196) } },
    { say: '做完以后，结果还是走数据通信部件，送回 [l:TC1]。', en: 'the results go **back to TC1**', draw: { ...tri([0, 1, 2], [1], 'dim'), ...sub(134, 100, 182, 100, '结果'), g1: arrow(104, 70, 136, 70, 'a'), g2: arrow(256, 70, 224, 70, 'b') } },
    { say: '别安错：**拆**的是协调器，**送**的是数据通信部件。', en: '**divides** → coordinator; **sends** → data communications', draw: cue([['拆 divides', '协调器 TC1', 'transaction coordinator'], ['靠什么拆？', '全局系统目录', 'global system catalog'], ['送 sends', '数据通信部件', 'data communications']], { w: 110 }) },
  ],
  after: 6, at: { 'q03.0': 2, 'q03.1': 3, q04: 2 },
};

// ---- 分布式可串行化：每个站点一个先后顺序 ----
const ord = (p, x, w, list, { y = 60, h = 156, name, tone, t = '' } = {}) => ({
  [`${p}s`]: box(x, y, w, h, name, tone),
  ...each(p, list, (k, i) => tile(x + (w - 84) / 2, y + 34 + i * 62, 84, 36, k === 'a' ? 'T1' : 'T2', t || k, { cls: 'data' })), [`${p}g`]: arrow(x + w / 2, y + 74, x + w / 2, y + 93, t),
});
const AB = ['a', 'b'], BA = ['b', 'a'];

export const n06 = {
  cover: [3, '0 54 360 200'],
  frames: [
    { say: '两个站点，各有各的**本地调度**，各排各的先后。', en: '**local schedules**', draw: { ...ord('p', 14, 150, AB, { name: 'S1' }), ...ord('q', 196, 150, AB, { name: 'S2' }) } },
    { say: '把它们合在一起，就是[l:全局调度]。', en: '**global schedule** = the **union of all the local schedules**', draw: { gb: box(2, 20, 356, 212, '全局调度 global schedule', 'l'), ...ord('p', 14, 150, AB, { name: 'S1' }), ...ord('q', 196, 150, AB, { name: 'S2' }) } },
    { say: 'S1 可串行化，顺序是 [a:T1] 在前。', en: 'S1: serializable, **T1 before T2**', draw: { ...ord('p', 14, 150, AB, { name: 'S1', tone: 'ok' }), ...ord('q', 196, 150, BA, { name: 'S2', t: 'dim', tone: 'dim' }), ok1: label(89, 238, '可串行化 ✓', 'ok') } },
    { say: 'S2 也可串行化，可是它是 [b:T2] 在前。', en: 'S2: serializable, but **T2 before T1**', draw: { ...ord('p', 14, 150, AB, { name: 'S1', tone: 'ok' }), ...ord('q', 196, 150, BA, { name: 'S2', tone: 'ok' }), ok1: label(89, 238, '可串行化 ✓', 'ok'), ok2: label(271, 238, '可串行化 ✓', 'ok') } },
    { say: '两边的顺序相反，排不成一队：全局[bad:不可串行化]。', en: 'the orders **differ** → [bad:not serializable]',
      draw: { t1: tile(30, 120, 84, 40, 'T1', 'a', { cls: 'data' }), t2: tile(246, 120, 84, 40, 'T2', 'b', { cls: 'data' }), g1: arrow(122, 128, 238, 128, 'bad'), g2: arrow(238, 152, 122, 152, 'bad'), l1: label(180, 108, 'S1 说：T1 先'), l2: label(180, 176, 'S2 说：T2 先') } },
    { say: '把 S2 也换成 [a:T1] 在前。两边一样了，才行。', en: 'the **local serialization orders are identical**', draw: { ...ord('p', 14, 150, AB, { name: 'S1', tone: 'ok' }), ...ord('q', 196, 150, AB, { name: 'S2', tone: 'ok' }), eq: label(180, 143, '=', 'ok', BIG), al: label(180, 244, '全局可串行化 ✓', 'ok', BIG) } },
    { say: '站点再多也一样：两个事务都在的站点，个个都得这个顺序。', en: '**in the same order** at **every site**', draw: Object.assign({}, ...[0, 1, 2].map(i => ord('pqr'[i], SX[i], 104, AB, { name: `S${i + 1}`, tone: 'ok' }))) },
    { say: '所以是**两个条件**，少一个都不行。', en: 'every site is serializable **and** the orders are **identical**',
      draw: { c1: tile(14, 66, 150, 54, '每个站点\n都可串行化', 'l', W), and: label(180, 94, '且', '', BIG), c2: tile(196, 66, 150, 54, '各站点\n顺序一样', 'l', W), g1: arrow(89, 126, 140, 172, 'ok'), g2: arrow(271, 126, 220, 172, 'ok'), r: tile(90, 178, 180, 44, '全局可串行化', 'ok', W) } },
  ],
  after: 4, at: { q07: 4 },
};

// ---- 加锁和时间戳 ----
const queue = (p, y, list, t = '', tag = ['T1', 'T2']) => ({ ...each(p, list, (k, i) => tile(i ? 212 : 64, y, 84, 38, k === 'a' ? tag[0] : tag[1], t || k, { cls: 'data' })), [`${p}g`]: arrow(154, y + 19, 206, y + 19, t) });
const race = first => ({ lk: tile(150, 40, 60, 34, '锁 x', 'l', W), t1: tile(24, 136, 110, 38, 'T1', 'a', { cls: 'data' }), t2: tile(226, 136, 110, 38, 'T2', 'b', { cls: 'data' }),
  g1: arrow(100, 130, 150, 80, first ? 'dim' : 'a'), g2: arrow(260, 130, 210, 80, first ? 'b' : 'dim'), l1: label(79, 196, first ? '等着' : '先拿到', first ? '' : 'a'), l2: label(281, 196, first ? '先拿到' : '等着', first ? 'b' : '') });

export const n07 = {
  cover: [1, '0 30 360 180'],
  frames: [
    { say: '事务一起跑，结果要和**一个一个跑**一样。办法有两类。', en: '**locking** and **timestamping**',
      draw: { h1: text(24, 34, '一起跑'), t1: tile(24, 50, 190, 34, 'T1', 'a', { cls: 'data' }), t2: tile(110, 92, 226, 34, 'T2', 'b', { cls: 'data' }), h2: text(24, 178, '结果要像一个一个跑'), ...queue('q', 196, AB) } },
    { say: '加锁：谁先拿到锁，谁在前。这次是 [a:T1] 先拿到。', en: '**locking**: T1 gets the lock first', draw: race(0) },
    { say: '再跑一次，也可能是 [b:T2] 先拿到。', en: 'another run: T2 may get it first', draw: race(1) },
    { say: '所以加锁只保证像**某一个**顺序，是哪个，事先说不准。', en: 'equivalent to **some** serial execution, **unpredictable**', draw: { ...queue('q', 70, AB), or: label(180, 134, '或者'), ...queue('r', 160, BA), qm: label(180, 236, '是哪一个？', 'l', BIG) } },
    { say: '时间戳：每个事务带着一个号，先后就写在号上。', en: '**timestamping**: each transaction has a **timestamp**', draw: { t1: tile(40, 110, 120, 44, 'T1  ·  1', 'a', { cls: 'data' }), t2: tile(200, 110, 120, 44, 'T2  ·  2', 'b', { cls: 'data' }), l1: label(100, 176, '号小，在前', 'a'), l2: label(260, 176, '号大，在后', 'b') } },
    { say: '它等价于一个**特定的**顺序：就按时间戳的先后。', en: 'one **specific** serial execution, in **timestamp order**', draw: { ...queue('q', 70, AB, '', ['T1 · 1', 'T2 · 2']), or: label(180, 134, '不会是'), ...queue('r', 160, BA, 'dim', ['T1 · 1', 'T2 · 2']), qm: label(180, 236, '只有上面那一个', 'ok', BIG) } },
    { say: '两个形容词认准了，别对调。', en: '**unpredictable** → locking; **specific** → timestamping', draw: cue([['some\nunpredictable', '加锁', 'locking'], ['specific', '时间戳', 'timestamping']]) },
  ],
  after: 6, at: { 'q08.0': 5, 'q08.1': 3 },
};

// ---- 集中式加锁的好处和坏处 ----
const tms = tone => each('tm', [0, 1, 2], i => tile(SX[i] + 9, 222, 86, 32, '事务管理器', tone, W));
const book = (t1, t2, tone) => ({ lm: box(88, 10, 184, 84, '锁管理器 lock manager', 'l'), who: text(97, 50, t1, tone), wait: text(97, 74, t2, tone) });

export const n08b = {
  cover: [2, '0 4 360 292'],
  frames: [
    { say: '好处一：只有一个地方发锁，实现起来比较**直接**。', en: 'relatively **straightforward** to implement', draw: { ...sites(all(100)), ...manager(), ...up('l') } },
    { say: '好处二：谁在等谁，全记在一处，**死锁**一眼就看出来。', en: '**deadlock detection** is easy: **only one lock manager**', draw: { ...sites(all(100)), ...book('T1 等 T2', 'T2 等 T1', 'bad'), no: text(180, 62, '死锁！', 'bad', BIG), ...paint(up('l'), 'dim') } },
    { say: '坏处一：所有申请都往一处挤，它成了[bad:瓶颈]。', en: 'the central site is a [bad:bottleneck]', draw: { ...sites(all(100)), ...manager('T1', 'T2，T3，T4……', 'bad'), ...up('bad'), ...each('v', [0, 1, 2], i => arrow(SX[i] + 34, 190, 116 + i * 46, 100, 'bad')) } },
    { say: '坏处二：它一坏，三个站点都拿不到锁。[bad:可靠性更低]。', en: '[bad:lower reliability]', draw: { ...paint(sites(all(100)), 'dim'), lm: box(88, 10, 184, 84, '锁管理器 lock manager', 'bad'), no: label(180, 62, '✕', 'bad', BIG), ...each('z', [0, 1, 2], i => line(SX[i] + 52, 190, 134 + i * 46, 100, 'bad', { cls: 'dash' })) } },
    { say: '它还有一种变体。原来：各站点的事务管理器，自己去申请锁。', en: 'normally each **local transaction manager** asks for its locks', draw: { ...sites([]), ...tms('a'), ...manager(), ...up('a') } },
    { say: '变体：[l:协调器]**代替**它们，把所有的锁一起申请。', en: 'the coordinator asks **on behalf of** the local managers', draw: { ...sites([]), ...tms('dim'), ...manager(), co: tile(126, 134, 108, 32, '事务协调器', 'l', W), g1: arrow(180, 130, 180, 98, 'l'), ...each('j', [0, 1, 2], i => line(SX[i] + 52, 192, 140 + i * 40, 168, 'dim')) } },
    { say: '收起来：两个好处、两个坏处，再加通信成本相对低。', en: 'communication cost: **relatively low**',
      draw: { h1: text(14, 40, '好', 'ok', BIG), a1: tile(14, 58, 160, 48, '实现直接\nstraightforward', 'ok', W), a2: tile(14, 116, 160, 48, '死锁好查\none lock manager', 'ok', W), h2: text(186, 40, '坏', 'bad', BIG), b1: tile(186, 58, 160, 48, '瓶颈\nbottleneck', 'bad', W), b2: tile(186, 116, 160, 48, '可靠性更低\nlower reliability', 'bad', W), c: tile(14, 200, 332, 48, '通信成本：相对低\nrelatively low', 'l', W) } },
  ],
  after: 6, at: { q10: 1, q11: 2 },
};

// ---- 主副本加锁：几个锁管理器，每个管一组数据；x 的三份里挑一份当主副本 ----
const pcs = ({ main = 0, mg = 'l', x = true, on = '' } = {}) => ({
  ...each('s', [0, 1, 2], i => box(SX[i], 122, 104, 158, `S${i + 1}`)),
  ...each('m', [0, 2], i => tile(SX[i] + 9, 152, 86, 32, i ? '管 y 的锁' : '管 x 的锁', i && on === 'x' ? 'dim' : mg, W)),
  ...(x ? { ...each('c', [0, 1, 2], i => tile(SX[i] + 9, 206, 86, 30, 'x', i === main ? 'ok' : '', { cls: 'data' })), ...each('k', [0, 1, 2], i => label(SX[i] + 52, 256, main < 0 ? '副本' : i === main ? '主副本' : '从副本', i === main ? 'ok' : 'dim')) } : {}),
});
const co = { t: label(180, 22, 'T1: x ← 80', 'a', { cls: 'mono' }), co: tile(136, 40, 88, 32, '协调器', 'a', W) };
const bars = (p, y, name, v, tones) => ({ [`${p}n`]: text(14, y, name, '', BIG), ...each(p, [0, 1], i => tile(116, y + 16 + i * 34, v[i], 26, '', tones[i])), ...each(`${p}l`, [0, 1], i => text(14, y + 29 + i * 34, ['集中式', '主副本'][i], tones[i])) });

export const n09 = {
  cover: [2, '0 34 360 252'],
  frames: [
    { say: '一个锁管理器太挤。那就放**几个**，每个管**一组数据项**的锁。', en: '**several lock managers**, each for **a set of data items**', draw: pcs({ x: false }) },
    { say: 'x 有三份。挑一份当[ok:主副本]，其余的叫从副本。', en: 'one **primary copy**, the rest are **slave copies**', draw: pcs({ mg: 'dim' }) },
    { say: '[a:T1] 要改 x。协调器得先弄清：x 的主副本[l:在哪]？', en: 'first **find out where the primary copy is**', draw: { ...pcs({ main: -1, mg: 'dim' }), ...co, ...each('g', [0, 1, 2], i => line(150 + i * 30, 76, SX[i] + 52, 116, 'l', { cls: 'dash' })), q: text(236, 57, '在哪？', 'l', BIG) } },
    { say: '弄清了，加锁申请才能送给**对的**那个锁管理器。', en: 'the lock request goes to the **right lock manager**', draw: { ...pcs({ on: 'x' }), ...co, g0: arrow(146, 76, 64, 147, 'a') } },
    { say: '这就是和集中式的**主要区别**：那边只有一个，不用找。', en: 'the **main difference** from centralized 2PL',
      draw: { b1: box(8, 50, 164, 180, '集中式 centralized'), b2: box(188, 50, 164, 180, '主副本 primary copy'), c1: tile(46, 86, 88, 30, '协调器', 'a', W), c2: tile(226, 86, 88, 30, '协调器', 'a', W), m1: tile(46, 166, 88, 32, '锁管理器', 'l', W), m2: tile(196, 166, 70, 32, '锁管理器', 'l', W), m3: tile(274, 166, 70, 32, '锁管理器', 'l', W), g1: arrow(90, 120, 90, 162, 'a'), g2: line(256, 120, 232, 162, 'l', { cls: 'dash' }), g3: line(284, 120, 308, 162, 'l', { cls: 'dash' }), l1: label(90, 254, '直接去'), l2: label(270, 254, '先找主副本在哪', 'l') } },
    { say: '小心：管锁的站点，自己**不一定**存着主副本。', en: 'the managing site **need not hold** the primary copy', draw: { ...pcs({ main: 1, on: 'x' }), l1: label(60, 96, 'S1 管 x 的锁', 'l'), l2: label(200, 96, '主副本在 S2', 'ok') } },
    { say: '好处：性能比集中式[ok:好]，通信成本也比它[ok:低]。', en: '**better performance**, **lower** communication cost', draw: { ...bars('p', 50, '性能', [110, 200], ['dim', 'ok']), ...bars('q', 180, '通信成本', [200, 110], ['dim', 'ok']) } },
    { say: '坏处：锁管理器多了，死锁更难处理；而且还有点集中。', en: '**deadlock handling is more complex**; some **centralization** remains', draw: { ...pcs({ x: false }), g: arrow(112, 162, 252, 162, 'bad'), g2: arrow(252, 176, 112, 176, 'bad'), l1: label(180, 60, '谁在等谁？要问好几个锁管理器', 'bad'), l2: label(180, 90, '还有点集中：一组数据只归一个管', 'bad') } },
  ],
  after: 1, at: { q12: 4, q13: 1 },
};

// ---- 4 种加锁协议放在一起 ----
const PR = [['集中式', 'Centralized 2PL'], ['主副本', 'Primary copy 2PL'], ['分布式', 'Distributed 2PL'], ['多数锁', 'Majority locking']], PM = [[1], [0, 2], [0, 1, 2], [0, 1, 2]];
const four = on => Object.assign({}, ...PR.map(([zh, en], i) => { const y = 42 + i * 70, d = !on.includes(i); return { [`z${i}`]: text(12, y - 8, zh, d ? 'dim' : '', BIG), [`e${i}`]: text(12, y + 12, en, 'dim'),
  ...each(`b${i}`, [0, 1, 2], j => box(166 + j * 62, y - 24, 52, 48, '', d ? 'dim' : '')), ...each(`d${i}`, PM[i], j => disc(192 + j * 62, y, 11, '', d ? 'dim' : 'l')) }; }));
const RW = [[1, 3], [1, 3], [2, 2]], RN = [PR[0], ['分布式', 'ROWA'], PR[3]];
const rwt = on => ({ hr: text(150, 34, '读，要锁几份', on ? 'dim' : 'a'), hw: text(262, 34, '改，要锁几份', on ? 'b' : 'dim'), ...Object.assign({}, ...RN.map(([zh, en], i) => { const y = 84 + i * 72; return { [`z${i}`]: text(12, y - 8, zh, '', BIG), [`e${i}`]: text(12, y + 12, en, 'dim'),
  ...each(`r${i}`, [0, 1, 2], j => tile(150 + j * 28, y - 13, 24, 26, j < RW[i][0] ? '✓' : '', j < RW[i][0] && !on ? 'a' : 'dim')), ...each(`w${i}`, [0, 1, 2], j => tile(262 + j * 28, y - 13, 24, 26, j < RW[i][1] ? '✓' : '', j < RW[i][1] && on ? 'b' : 'dim')) }; })) });

export const n12 = {
  cover: [2, '150 10 210 270'],
  frames: [
    { say: '4 种协议，先只看一件事：[l:锁管理器]在哪。', en: 'first: **where is the lock manager?**', draw: { ...four([0, 1, 2, 3]) } },
    { say: '**集中式**：全系统只有一个。四个里只有它这样。', en: 'centralized: **only one** lock manager', draw: four([0]) },
    { say: '**主副本**：有几个，各管一组数据项。', en: 'primary copy: **several**, each for a set of items', draw: four([1]) },
    { say: '**分布式**和**多数锁**：每个站点一个，锁是[l:分散管]的。', en: 'locks are handled in a **decentralized** manner', draw: four([2, 3]) },
    { say: '再看**读**：前两种锁一份就行，多数锁要[a:过半]。', en: 'read: **any copy**; majority: **more than half**', draw: rwt(0) },
    { say: '**改**：前两种要锁[b:全部]，多数锁还是过半。', en: 'update: **all copies**; majority: **more than half**', draw: rwt(1) },
    { say: '通信成本只记这三句，看清题目拿哪两个在比。', en: 'communication cost: only three comparisons',
      draw: Object.assign({}, ...[['主副本', '低于', '集中式'], ['分布式', '高于', '主副本'], ['多数锁', '低于', '分布式']].map(([a, m, b], i) => { const y = 70 + i * 78, t = m === '高于' ? 'bad' : 'ok'; return { [`a${i}`]: tile(20, y - 20, 116, 40, a, t, W), [`m${i}`]: label(180, y, m, t, BIG), [`b${i}`]: tile(224, y - 20, 116, 40, b, '', W) }; })) },
    { say: '看到这些词，就知道在说哪一个。', en: 'match the **keyword** to the protocol',
      draw: cue([['bottleneck', '集中式', 'Centralized 2PL'], ['some centralization', '主副本', 'Primary copy 2PL'], ['decentralized', '分布式、多数锁', 'Distributed 2PL, Majority'], ['more than half', '多数锁', 'Majority locking']], { w: 136 }) },
  ],
  after: 7, at: { q19: 6, q20: 1, q21: 3 },
};
