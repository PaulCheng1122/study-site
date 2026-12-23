// 第 9 周 ④：透明性
import { box, tile, text, code, line, arrow, each } from '../../../assets/draw.js';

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
const sql = (rows, y = 52) => ({ q: box(4, y - 26, 188, rows.length * 24 + 34, '用户写的 SQL'), ...Object.assign({}, ...rows.map(([t, tone], i) => ({ [`l${i}`]: code(14, y + 14 + i * 24, t, tone) }))) });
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
