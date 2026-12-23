// 第 13 周 ②：4 种 OLAP。前三种用同一套框：左边关系数据库，中间服务器，右边用户
import { box, tile, text, label, arrow, line, each } from '../../../assets/draw.js';
import { cube, SX } from './parts.js';

const BX = [2, 130, 258], BY = 84, BH = 132;
const place = (i, zh, en, tone) => ({ [`p${i}`]: box(BX[i], BY, 100, BH, zh, tone), [`pe${i}`]: text(BX[i] + 9, BY + 31, en, tone || 'dim') });
const db = tone => place(0, '关系数据库', 'RDBMS', tone), user = tone => place(2, '用户的电脑', 'client', tone);
const table = (tone = 'a', x = 20, y = 140) => Object.assign({}, ...[0, 1, 2, 3].map(r => each(`z${r}`, [0, 1, 2], c => tile(x + c * 21, y + r * 13, 21, 13, '', r ? tone : ''))));
const block = (x = 152, y = 152, tone = 'l', more) => cube('k', x, y, [2, 2, 2], tone, { u: 19, e: 8, ...more });
const go = (id, a, y, tone, back) => ({ [id]: back ? arrow(BX[a + 1] - 3, y, BX[a] + 103, y, tone) : arrow(BX[a] + 103, y, BX[a + 1] - 3, y, tone) });
const over = (t, tone, i = 0) => ({ o: label([116, 244][i], BY - 14, t, tone) });
const item = (i, good, zh, en) => ({ [`i${i}`]: text(28, 66 + i * 72, good ? '✓' : '✕', good ? 'ok' : 'bad', { cls: 'big' }), [`iz${i}`]: text(54, 58 + i * 72, zh, '', { cls: 'big' }), [`ie${i}`]: text(54, 80 + i * 72, en) });

export const n09 = {
  cover: [2, '0 76 360 148'],
  frames: [
    { say: '数据本来在[a:关系数据库]里，是一张张表。', en: 'data in an **RDBMS**', draw: { ...db(), ...table(), ...user() } },
    { say: '**MOLAP** 先把数据[l:装进]多维数据库，用**专门的数据结构**放。', en: '**MOLAP**: **specialised data structures**, an **MDDBMS**', draw: { ...db(), ...table(), ...place(1, 'MOLAP 服务器', '多维数据库', 'l'), ...block(), ...go('g', 0, 160, 'l'), ...over('装入 load', 'l'), ...user() } },
    { say: '还没人问，就按**预计的用法**先加总好。', en: '**aggregated** in advance for the **predicted usage**', draw: { ...db('dim'), ...table('dim'), ...place(1, 'MOLAP 服务器', '多维数据库', 'l'), ...block(), s: label(180, 236, '合计都算好了', 'l'), ...user() } },
    { say: '所以预料到的查询，[ok:马上有答案]。', en: 'fast for **predicted** queries', draw: { ...db('dim'), ...table('dim'), ...place(1, 'MOLAP 服务器', '多维数据库', 'l'), ...block(), ...user(), ...go('a', 1, 146, '', true), ...go('b', 1, 178, 'ok'), u: label(308, 162, '每月卖多少？', ''), v: label(308, 186, '马上有 ✓', 'ok') } },
    { say: '没预料到的就[bad:难]了：当初没按它来准备。', en: 'analysis is **limited** by **earlier** requirements', draw: { ...db('dim'), ...table('dim'), ...place(1, 'MOLAP 服务器', '多维数据库', 'l'), ...block(), ...user(), ...go('a', 1, 146, 'bad', true), u: label(308, 162, '换个问法？', 'bad'), v: label(308, 186, '没准备 ✕', 'bad') } },
    { say: '三个短处一起记。', en: 'three problems with MOLAP', draw: { ...item(0, false, '难同时支持多个主题，难看详细数据', 'several subject areas, detailed data'), ...item(1, false, '分析受限：按早先的需求设计', 'limited by earlier requirements'), ...item(2, false, '要另一套技能和工具', 'different skills and tools') } },
  ],
  after: 2, at: { q10: 1, q11: 4 },
};

export const n10 = {
  cover: [2, '0 76 360 148'],
  frames: [
    { say: '数据越来越多，[bad:MOLAP 放不下]全部。', en: '**MOLAP cannot store it all**', draw: { ...db(), ...table(), ...each('y', [0, 1], r => tile(20, 192 + r * 9, 63, 9, '', 'a')), ...place(1, 'MOLAP 服务器', '多维数据库', 'bad'), ...block(152, 152, 'bad'), ...go('g', 0, 160, 'bad'), ...over('装不下', 'bad'), ...user() } },
    { say: '**ROLAP** 不搬：数据就留在[a:关系数据库]里。它[ok:长得最快]。', en: '**ROLAP**: data stays in the [a:RDBMS]; [ok:fastest-growing]', draw: { ...db('a'), ...table(), ...place(1, 'ROLAP 服务器', '', ''), ...user() } },
    { say: '中间加一层[l:元数据]，把表**当成**立方体来看。', en: 'a [l:metadata layer] gives the multidimensional view', draw: { ...db('a'), ...table(), ...place(1, 'ROLAP 服务器', '', ''), m: tile(138, 122, 84, 62, '元数据层\nmetadata\nlayer', 'l', { cls: 'word' }), ...user(), ...cube('v', 284, 152, [2, 2, 2], 'dim', { u: 19, e: 8 }), vt: label(308, 234, '看起来是立方体', 'dim') } },
    { say: '用户一查，它就用 [l:SQL] 去数据库里取。', en: 'the ROLAP server sends [l:SQL] to the RDBMS', draw: { ...db('a'), ...table(), ...place(1, 'ROLAP 服务器', '', ''), m: tile(138, 122, 84, 62, '元数据层\nmetadata\nlayer', 'l', { cls: 'word' }), ...user(), u: label(308, 154, '查一下'), ...go('a', 1, 154, '', true), ...go('b', 0, 146, 'l', true), ...go('c', 0, 178, 'a'), ...over('SQL', 'l') } },
    { say: '同一张表，能看出**好几种**立方体。', en: 'one relation, **many multidimensional views**', draw: { ...table('a', 30, 128), t: label(62, 200, '一张表', 'a'), ...each('g', [0, 1, 2], i => arrow(104, 154, 214, [66, 154, 242][i], 'dim', { wait: i * 160 })), ...cube('u', 234, 52, [2, 2, 2], 'l', { u: 17, e: 7 }), ...cube('v', 234, 138, [3, 2, 2], 'b', { u: 17, e: 7 }), ...cube('w', 234, 224, [2, 3, 1], 'ok', { u: 17, e: 7 }) } },
    { say: '想查得快：有的靠 SQL 引擎，有的要**反规范化**，比如星型模式。', en: 'a **denormalized** design such as the **star schema**', draw: { a: tile(24, 128, 130, 40, 'SQL 引擎\nSQL engine', 'l', { cls: 'word' }), b: label(262, 52, '星型模式 star schema', 'b'), f: tile(228, 128, 68, 40, '事实表', 'a', { cls: 'word' }), d1: tile(198, 74, 56, 28, '维度', 'b', { cls: 'word' }), d2: tile(272, 74, 56, 28, '维度', 'b', { cls: 'word' }), d3: tile(234, 200, 56, 28, '维度', 'b', { cls: 'word' }), l1: line(230, 102, 248, 128, 'dim'), l2: line(296, 102, 278, 128, 'dim'), l3: line(262, 168, 262, 200, 'dim') } },
  ],
  after: 3, at: { q12: 1, 'q13.0': 2, 'q13.1': 5 },
};

const path1 = (tone, on) => ({ h1: line(308, 84, 308, 40, tone), h2: line(308, 40, 52, 40, tone), h3: arrow(52, 40, 52, 81, tone), ht: label(180, 28, '① 直接查', on || tone) });
export const n12 = {
  cover: [2, '0 16 360 230'],
  frames: [
    { say: '**HOLAP** 的 H 是 **hybrid**，混合：有两条路能走。', en: '**hybrid** OLAP', draw: { ...db(), ...table(), ...place(1, 'MOLAP 服务器', '在中间', ''), ...block(152, 152, 'dim'), ...user() } },
    { say: '第一条：[a:直接]去关系数据库查。', en: 'directly on the [a:RDBMS]', draw: { ...db('a'), ...table(), ...place(1, 'MOLAP 服务器', '在中间', 'dim'), ...block(152, 152, 'dim'), ...user(), ...path1('a') } },
    { say: '第二条：经过[l:中间的 MOLAP 服务器]。', en: 'through an [l:intermediate MOLAP server]', draw: { ...db(), ...table(), ...place(1, 'MOLAP 服务器', '在中间', 'l'), ...block(), ...user(), ...path1('dim'), ...go('a', 1, 146, 'l', true), ...go('b', 0, 146, 'l', true), h4: label(180, 236, '② 经过中间', 'l') } },
    { say: '选好的数据做成立方体，送到用户的[ok:桌面]，就在那里分析。', en: 'a **data cube** on the [ok:desktop], analysed **locally**', draw: { ...db('dim'), ...table('dim'), ...place(1, 'MOLAP 服务器', '在中间', 'dim'), ...user('ok'), ...block(282, 152, 'ok'), ...go('b', 1, 160, 'ok') } },
    { say: '好处是好装、好管、成本低。代价是分析能力**有限**。', en: '**simple to install and administer**; **limited analysis**', draw: { ...item(0, true, '好装、好管', 'simple to install and administer'), ...item(1, true, '成本低，维护少', 'lower cost and maintenance'), ...item(2, false, '分析能力有限', 'limited analysis') } },
  ],
  after: 2,
};

const PC = (tone, on = tone) => Object.assign({}, ...SX.map((x, i) => ({ [`c${i}`]: box(x, 164, 104, 104, `电脑 ${i + 1}`, tone), ...cube(`q${i}`, x + 34, 208, [2, 2, 1], on || 'l', { u: 18, e: 8 }) })));
const centre = tone => ({ sv: box(110, 18, 140, 66, '中央服务器', tone) });
const where = (i, name, zh, en, tone) => ({ [`w${i}`]: text(18, 52 + i * 64, name, tone, { cls: 'big' }), [`g${i}`]: arrow(84, 52 + i * 64, 112, 52 + i * 64, 'dim'), [`wz${i}`]: text(126, 43 + i * 64, zh, '', { cls: 'big' }), [`we${i}`]: text(126, 64 + i * 64, en) });
export const n14 = {
  cover: [4, '0 10 360 266'],
  frames: [
    { say: '**DOLAP** 的 D 是 desktop：数据放在[l:用户自己的电脑]上。', en: '**DOLAP**: data in files on the [l:client]', draw: PC('', 'l') },
    { say: '每台只放**较小的一份**，存在磁盘或内存里。', en: '**small extracts** on **disk or in RAM**', draw: { ...PC('l', 'l'), t: label(180, 136, '磁盘 disk 或 内存 RAM', 'l') } },
    { say: '要算的时候，也是[ok:自己的电脑]来算。', en: 'the [ok:PC] does the **calculations**', draw: { ...PC('ok', 'l'), ...each('r', [0, 1, 2], i => label(SX[i] + 52, 144, '自己算', 'ok')) } },
    { say: '这一份怎么来？**提前**发下去，或者要用时再做。', en: '**in advance** or **on demand**, perhaps through the **Web**', draw: { ...PC('', 'l'), ...centre(''), sd: label(180, 58, '每人一份'), ...each('d', [0, 1, 2], i => arrow(150 + i * 30, 88, SX[i] + 52, 158, 'l', { wait: i * 140 })) } },
    { say: '数据在客户端，**管理**却在[b:中央服务器]。两样别混。', en: 'administered by a [b:central server]', draw: { ...PC('', 'l'), ...centre('b'), sd: label(180, 58, '管理、准备数据', 'b'), ...each('d', [0, 1, 2], i => arrow(150 + i * 30, 88, SX[i] + 52, 158, 'b', { wait: i * 140 })) } },
    { say: '4 种 OLAP，就看**数据放在哪**。', en: 'where is the data kept?', draw: { ...where(0, 'MOLAP', '多维数据库', 'multidimensional DBMS', 'l'), ...where(1, 'ROLAP', '关系数据库', 'RDBMS + metadata layer', 'a'), ...where(2, 'HOLAP', '两条路都行', 'RDBMS or intermediate MOLAP server', 'ok'), ...where(3, 'DOLAP', '用户的电脑', 'files on the client', 'b') } },
  ],
  after: 5, at: { 'q18.0': 0, 'q18.1': 4 },
};
