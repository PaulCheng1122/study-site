// 第 11 周 ①：阻抗失配
import { box, tile, text, label, code, arrow, poly } from '../../../assets/draw.js';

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
