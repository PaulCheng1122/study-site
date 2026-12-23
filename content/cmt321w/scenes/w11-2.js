// 第 11 周 ②：OODBMS 的难题、版本、架构
import { box, tile, text, label, code, arrow, line, each } from '../../../assets/draw.js';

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
