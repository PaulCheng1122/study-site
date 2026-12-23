// 第 10 周 ①：并发控制。写法见 CLAUDE.md 的“图”一节
import { box, tile, text, label, code, arrow, line, disc, each, paint } from '../../../assets/draw.js';
import { SX, sites, manager, up, down } from './parts.js';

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
const V = n => (n === 6 ? 57 : 69), W = n => (n === 6 ? 51 : 61);
const five = (lock = [], { n = 5, y = 128 } = {}) => ({
  ...each('s', [...Array(n).keys()], i => box(9 + i * V(n), y, W(n), 84, `S${i + 1}`)),
  ...each('x', [...Array(n).keys()], i => tile(9 + i * V(n) + (W(n) - 40) / 2, y + 34, 40, 30, 'x', lock[i], { cls: 'data' })),
});
const mid = i => 9 + i * V(5) + W(5) / 2;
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
