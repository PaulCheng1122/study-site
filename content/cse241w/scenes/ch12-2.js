// 第 12 章 ②：软件质量模型和度量。例子：Raj 和 Wei 给食堂做点餐系统，Aina 是学生，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, pair, versus, item, vote } from './parts.js';

// ---- 三种质量：看代码、看运行、看用户 ----
const LOOK = [['代码', '内部质量', 'a'], ['跑起来', '外部质量', 'l'], ['用户在用', '使用质量', 'b']];
export const n01 = {
  cover: [0, '4 84 352 128'],
  frames: [
    { say: '同一个点餐系统，质量可以从[l:三个地方]看。', en: '**internal**, **external**, **quality in use**', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 96, 100, 60, LOOK[i][0], LOOK[i][2], { ...BIG, wait: i * 200 })), ...each('n', seq(3), i => label(64 + i * 116, 190, LOOK[i][1], LOOK[i][2], BIG)) } },
    { say: '[a:内部质量]：看[a:代码]本身。软件还没运行，就看得到。', en: '[a:internal]: **static properties** of the **code**', draw: { b: box(24, 52, 200, 166, '一段代码', 'a'), ...each('c', seq(3), i => tile(38, 86 + i * 42, 172, 34, ['total = price × n', 'if paid:', '    print(order)'][i], '', D)), g: arrow(286, 134, 230, 134, 'a'), w: disc(316, 134, 28, 'Wei', 'a'), t: label(300, 190, '用眼看', 'a', BIG), t1: label(180, 244, '没有运行', 'dim', BIG) } },
    { say: '[l:外部质量]：让它[l:跑起来]，看表现怎么样。', en: '[l:external]: the **behaviour** when it is **executed**', draw: { b: box(20, 56, 140, 160, '正在运行', 'l'), s: tile(34, 92, 112, 44, '点一份鸡饭', '', W), s1: tile(34, 154, 112, 44, '下单', 'l', BIG), g: arrow(168, 134, 206, 134, 'l'), ...each('r', seq(2), i => tile(214, 84 + i * 62, 130, 46, ['1 秒就有反应 ✓', '总价没算错 ✓'][i], 'l', { ...W, wait: 300 + i * 250 })), t: label(279, 226, '表现', 'l', BIG) } },
    { say: '[b:使用质量]：Aina 真的拿去用，[b:满足她的需要]吗？', en: '[b:quality in use]: **meets the needs** of its **users**', draw: { a: disc(46, 134, 32, 'Aina', 'b'), q: tile(100, 62, 240, 44, '她要的：1 点上课以前吃完饭', 'b', W), ...each('k', seq(3), i => tile(100 + i * 84, 144, 72, 50, ['12:20\n下单', '12:30\n拿到饭', '12:50\n吃完'][i], '', { ...W, wait: i * 250 })), ...each('g', seq(2), i => arrow(174 + i * 84, 169, 182 + i * 84, 169, 'dim')), t: label(220, 226, '满足了 ✓', 'ok', BIG) } },
    { say: '特征也分两份：[l:内部和外部]共用 6 个，[b:使用质量]另有 4 个。', en: '[l:six] characteristics | [b:four] characteristics', draw: { ...pair('内部 + 外部', '使用质量', 'l', 'b', { y: 48, h: 180 }), ...each('m', seq(6), i => tile(26 + (i % 2) * 70, 84 + Math.floor(i / 2) * 44, 60, 34, `${i + 1}`, 'l', { ...BIG, wait: i * 80 })), ...each('u', seq(4), i => tile(204 + (i % 2) * 70, 84 + Math.floor(i / 2) * 44, 60, 34, `${i + 1}`, 'b', { ...BIG, wait: i * 80 })) } },
    { say: '问自己：[l:运行了吗]？是不是[b:用户拿去做事]？', en: 'match the **words** to the quality', draw: cue([['source code,\nstatic', '内部质量', 'internal quality', 'a'], ['executed,\nbehaviour', '外部质量', 'external quality', 'l'], ['users,\nneeds', '使用质量', 'quality in use', 'b']], { w: 128 }) },
  ],
  after: 5, at: { 'q01.0': 1, 'q01.1': 2, 'q01.2': 3 },
};

// ---- 使用质量的 4 个特征 ----
// 一条横条和一条限度线。v：用了多少，m：限度在哪（都是像素）
const cap = (k, y, name, v, m, t, tone) => ({ [`cn${k}`]: text(14, y + 25, name, '', BIG), [`cb${k}`]: tile(72, y, v, 40, t, tone, W), [`cl${k}`]: line(72 + m, y - 12, 72 + m, y + 52, 'dim') });
export const n02 = {
  cover: [1, '8 60 330 170'],
  frames: [
    { say: '[a:有效]：任务做得[a:准确]、[a:完整]。', en: '[a:effectiveness]: **accuracy** and **completeness**', draw: { t0: label(90, 58, 'Aina 想点的', 'dim', BIG), t1: label(270, 58, '真的点到的', 'a', BIG), ...each('q', seq(3), i => tile(20, 76 + i * 52, 140, 40, ['鸡饭 1 份', '豆浆 2 杯', '不要辣'][i], '', W)), ...each('g', seq(3), i => arrow(166, 96 + i * 52, 194, 96 + i * 52, 'dim')), ...each('k', seq(3), i => tile(200, 76 + i * 52, 140, 40, ['鸡饭 1 份 ✓', '豆浆 2 杯 ✓', '不要辣 ✓'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '[b:生产率]：时间、花费都在[b:限度以内]。', en: '[b:productivity]: within the limits of **time** and **cost**', draw: { ...cap('t', 88, '时间', 130, 220, '2 分钟', 'b'), ...cap('c', 172, '花费', 96, 180, '1 块钱', 'b'), l0: label(292, 66, '最多 4 分钟', 'dim'), l1: label(252, 244, '最多 2 块钱', 'dim') } },
    { say: '[ok:安全]：对生命、健康、生意的[bad:风险]，在限度以内。', en: '[ok:safety]: **risk** to **life**, **health** or **business**', draw: { r: disc(48, 134, 32, 'Aina', 'b'), rt: label(52, 192, '花生过敏', 'bad', BIG), g: arrow(86, 134, 112, 134, 'dim'), s: box(120, 60, 224, 158, '点餐系统', 'ok'), s1: tile(136, 96, 192, 42, '沙爹鸡肉', '', W), s2: tile(136, 156, 192, 42, '小心：里面有花生！', 'ok', { ...W, wait: 400 }) } },
    { say: '[l:满意]：用户[l:自己觉得]好不好，是主观的。', en: '[l:satisfaction]: **subjective**, in the **context of use**', draw: { t: tile(110, 44, 140, 44, '同一个点餐系统', '', W), ...each('g', seq(3), i => arrow([140, 180, 220][i], 94, 60 + i * 120, 124, 'dim')), ...each('p', seq(3), i => disc(60 + i * 120, 158, 30, ['Aina', 'Raj', 'Siti'][i], 'l')), ...each('k', seq(3), i => label(60 + i * 120, 218, ['很喜欢', '还可以', '有点烦'][i], 'l', { ...BIG, wait: i * 250 })) } },
    { say: '最容易混：[a:有效]看对不对，[b:生产率]看花得多不多。', en: '[a:effectiveness] or [b:productivity]?', draw: { q: tile(60, 40, 240, 46, '点对了，可是点了 20 分钟', '', W), g0: arrow(136, 92, 100, 126, 'dim'), g1: arrow(224, 92, 260, 126, 'dim'), a: tile(20, 132, 150, 60, '对不对？\n对 ✓', 'a', W), b: tile(190, 132, 150, 60, '花得多不多？\n太多 ✕', 'bad', W), at: label(95, 216, '有效：好', 'a', BIG), bt: label(265, 216, '生产率：不好', 'bad', BIG) } },
    { say: '“安全”，课件两页写的词[bad:不一样]。两个都要认得。', en: '**Safety** (p30) | **Security** (p31)', draw: { a: box(24, 62, 144, 110, '第 30 页', 'dim'), a1: tile(38, 100, 116, 48, 'Safety', 'ok', BIG), b: box(192, 62, 144, 110, '第 31 页', 'dim'), b1: tile(206, 100, 116, 48, 'Security', 'ok', BIG), t: label(180, 208, '解释说的是：生命、健康的风险', '', BIG), t1: label(180, 236, '意思比较像 safety', 'ok', BIG) } },
    { say: '看词认是哪一个特征。', en: '**quality in use**: 4 characteristics', draw: cue([['accuracy,\ncompleteness', '有效：做得对', 'effectiveness', 'a'], ['time, cost', '生产率：不浪费', 'productivity', 'b'], ['risk, health', '安全：不出事', 'safety', 'ok'], ['subjective', '满意：自己觉得', 'satisfaction', 'l']], { w: 128 }) },
  ],
  after: 6, at: { 'q02.0': 6, 'q02.1': 0, 'q02.2': 4 },
};

// ---- 外部和内部质量的 6 个特征 ----
export const n03 = {
  cover: [1, '14 74 332 150'],
  frames: [
    { say: '[a:功能性]：该有的功能[a:有没有]，合不合要求。', en: '[a:functionality]: the needed **functions exist**', draw: { t0: label(92, 58, '要求', 'dim', BIG), t1: label(268, 58, '点餐系统里', 'a', BIG), ...each('q', seq(3), i => tile(22, 76 + i * 52, 140, 40, ['看菜单', '下单', '取消订单'][i], '', W)), ...each('g', seq(3), i => line(166, 96 + i * 52, 194, 96 + i * 52, 'dim')), ...each('k', seq(3), i => tile(198, 76 + i * 52, 140, 40, '有 ✓', 'a', { ...BIG, wait: i * 200 })) } },
    { say: '[ok:可靠性]：过了[ok:一段时间]，还是一样稳。', en: '[ok:reliability]: **maintain** its **level of performance**', draw: { ax: line(24, 200, 340, 200, 'dim'), ...each('b', seq(5), i => tile(34 + i * 62, 100, 46, 100, '✓', 'ok', { ...BIG, wait: i * 200 })), ...each('d', seq(5), i => label(57 + i * 62, 222, ['周一', '周二', '周三', '周四', '周五'][i], 'dim')), t: label(180, 82, '五天，天天一样稳', 'ok', BIG) } },
    { say: '[b:可用性]：[b:用]起来，要花多少力气。', en: '[b:usability]: the **effort required to use** it', draw: { a: disc(46, 134, 32, 'Aina', 'b'), t0: text(98, 84, '第一次用，一看就会', 'ok', BIG), ...each('k', seq(3), i => tile(98 + i * 84, 104, 72, 52, ['选菜', '确认', '付钱'][i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(2), i => arrow(172 + i * 84, 130, 180 + i * 84, 130, 'dim')), t1: label(218, 192, '按 3 下就点好了：不费力', 'b', BIG) } },
    { say: '[l:效率]：表现好不好，还要看[l:用掉多少设备]。', en: '[l:efficiency]: **performance** and **amount of equipment**', draw: { t0: label(92, 66, '1 秒打开', '', BIG), t1: label(268, 66, '1 秒打开', '', BIG), a: tile(62, 104, 60, 60, '电脑', 'l', W), ...each('c', seq(4), i => tile(212 + (i % 2) * 60, 84 + Math.floor(i / 2) * 54, 52, 46, '电脑', 'bad', { ...W, wait: i * 150 })), l: line(180, 50, 180, 230, 'dim'), t2: label(92, 220, '用 1 台：效率高', 'l', BIG), t3: label(268, 220, '用 4 台：效率低', 'bad', BIG) } },
    { say: '[b:可维护性]：[b:改]起来，要花多少力气。', en: '[b:maintainability]: the **effort** needed for **changes**', draw: { s: disc(48, 134, 32, 'Siti', ''), st: label(56, 194, '加一个“素食”', '', BIG), g: arrow(86, 134, 112, 134, 'dim'), ...each('f', seq(6), i => tile(122 + (i % 3) * 72, 78 + Math.floor(i / 2 / 1.5) * 58, 62, 46, `文件 ${i + 1}`, i === 1 ? 'b' : 'dim', W)), t: label(228, 218, '只改 1 个文件：不费力', 'b', BIG) } },
    { say: '[a:可移植性]：能不能[a:搬到别的环境]。', en: '[a:portability]: **transferred** to another **environment**', draw: { a: box(14, 66, 146, 130, '学校的电脑', 'dim'), a1: tile(30, 104, 114, 54, '点餐系统', 'dim', W), b: box(200, 66, 146, 130, '网上的服务器', 'a'), b1: tile(216, 104, 114, 54, '点餐系统', 'a', { ...W, from: [30, 104], wait: 300 }), g: arrow(164, 131, 196, 131, 'a'), t: label(180, 230, '搬过去，照样能用 ✓', 'a', BIG) } },
    { say: '两个都说“花力气”：[ok:用]的力气，还是[b:改]的力气？', en: 'effort to [ok:use] | effort for [b:changes]', draw: { a: disc(60, 96, 34, 'Aina', 'ok'), g0: arrow(100, 96, 150, 96, 'ok'), at: text(160, 90, '用：可用性', 'ok', BIG), ae: text(160, 112, 'usability', 'ok'), l: line(20, 146, 340, 146, 'dim'), b: disc(60, 198, 34, 'Wei', 'b'), g1: arrow(100, 198, 150, 198, 'b'), bt: text(160, 192, '改：可维护性', 'b', BIG), be: text(160, 214, 'maintainability', 'b') } },
    { say: '6 个：功能、可靠、好用、省、好改、好搬。', en: '**six** characteristics', draw: cue([['functions exist', '功能性', 'functionality', 'a'], ['time period', '可靠性', 'reliability', 'ok'], ['effort to use', '可用性', 'usability', 'b'], ['equipment', '效率', 'efficiency', 'l'], ['effort, changes', '可维护性', 'maintainability', 'b'], ['environment', '可移植性', 'portability', 'a']], { w: 134 }) },
  ],
  after: 7, at: { 'q03.0': 5, 'q03.1': 2, 'q03.2': 3, 'q03.3': 1, 'q27.0': 5 },
};

// ---- 细分 ②：可用性、效率 ----
const USE = [['看得懂', 'understandability'], ['好学', 'learnability'], ['好操作', 'operability'], ['好看', 'attractiveness']];
export const n05 = {
  cover: [3, '8 74 344 126'],
  frames: [
    { say: '[b:可用性]看人，[l:效率]看时间和资源。', en: '[b:usability] | [l:efficiency]', draw: { ...pair('可用性：看人', '效率：看时间、资源', 'b', 'l', { y: 28, h: 226 }), ...each('m', seq(5), i => tile(24, 58 + i * 38, 134, 31, [...USE.map(u => u[0]), '守规定'][i], i === 4 ? 'dim' : 'b', W)), ...each('k', seq(3), i => tile(202, 58 + i * 38, 134, 31, ['反应快不快', '用掉多少资源', '守规定'][i], i === 2 ? 'dim' : 'l', W)) } },
    { say: '[b:可用性]先看：看不看得[b:懂]，好不好[b:学]。', en: '[b:understandability] | [b:learnability]', draw: { a: tile(20, 74, 140, 60, '去结账', 'b', BIG), at: label(90, 162, '一看就懂', 'b', BIG), ae: label(90, 184, 'understandability', 'b'), l: line(180, 60, 180, 214, 'dim'), ...each('k', seq(3), i => tile(194 + i * 53, [74, 94, 110][i], 48, [74, 54, 38][i], ['30 秒', '10 秒', '5 秒'][i], 'b', { ...W, wait: i * 200 })), bt: label(271, 172, '一次比一次快', 'b', BIG), be: label(271, 194, 'learnability', 'b') } },
    { say: '再看：好不好[b:操作]，好不好[b:看]。', en: '[b:operability] | [b:attractiveness]', draw: { a: box(26, 48, 128, 128, '点餐', 'b'), a1: tile(40, 78, 100, 36, '再来一份', 'b', W), a2: tile(40, 126, 100, 36, '不要了', 'b', W), at: label(90, 204, '一按就行', 'b', BIG), ae: label(90, 226, 'operability', 'b'), l: line(180, 44, 180, 240, 'dim'), b: box(206, 48, 128, 128, '今日菜单', 'b'), ...each('p', seq(4), i => tile(218 + (i % 2) * 54, 76 + Math.floor(i / 2) * 48, 48, 40, ['饭', '面', '汤', '茶'][i], ['a', 'ok', 'b', 'l'][i], BIG)), bt: label(270, 204, '看着舒服', 'b', BIG), be: label(270, 226, 'attractiveness', 'b') } },
    { say: '[l:效率]第一样，看[l:时间]：反应快不快。', en: '[l:time behavior], also called **performance**', draw: { a: tile(14, 102, 104, 60, '按“菜单”', '', W), g: arrow(124, 132, 226, 132, 'l'), t: label(175, 118, '1.2 秒', 'l', BIG), b: tile(234, 102, 112, 60, '菜单出来了', 'l', { ...W, wait: 500 }), t1: label(180, 196, '这段时间短不短？', 'l', BIG) } },
    { say: '[l:效率]第二样，看[l:资源]：用掉多少。', en: '[l:resource utilization]', draw: { ...each('n', seq(3), i => text(16, 91 + i * 56, ['内存', '网络', '电'][i], '', BIG)), ...each('f', seq(3), i => box(72, 68 + i * 56, 270, 36, '', 'dim')), ...each('u', seq(3), i => tile(72, 68 + i * 56, [180, 90, 60][i], 36, ['用掉多', '用掉少', '很少'][i], 'l', { ...W, wait: i * 200 })) } },
    { say: '“守不守规定”，两边[ok:都有]。它分不出是哪一边。', en: '[ok:compliance] is in **both** groups', draw: { c: tile(110, 52, 140, 52, '守规定\ncompliance', 'ok', W), g0: arrow(146, 110, 100, 154, 'ok'), g1: arrow(214, 110, 260, 154, 'ok'), a: tile(24, 160, 142, 54, '可用性', 'b', BIG), b: tile(194, 160, 142, 54, '效率', 'l', BIG) } },
    { say: '第 35 页的图把 Efficiency [bad:拼错]了，少一个 i。', en: 'write **Efficiency**', draw: { a: tile(60, 66, 240, 54, 'Efficency ✕', 'bad', BIG), at: label(180, 144, '课件图上', 'dim'), g: arrow(180, 156, 180, 174, 'dim'), b: tile(60, 180, 240, 54, 'Efficiency ✓', 'ok', BIG), bt: label(180, 256, '考试这样写', 'ok') } },
    { say: '懂、学、操作、好看是[b:可用性]；时间、资源是[l:效率]。', en: 'match the **words** to the group', draw: cue([['understand, learn,\noperate, attractive', '可用性', 'usability', 'b'], ['time,\nresource', '效率', 'efficiency', 'l']], { w: 146 }) },
  ],
  after: 7, at: { 'q05.0': 1, 'q05.1': 3, 'q05.2': 7 },
};

// ---- 三种质量，谁影响谁 ----
// 三个格子排一排；right、left：上面往右、下面往左的箭头亮哪几条
const chain = (on, right = [], left = [], t = true) => ({
  ...each('q', seq(3), i => tile(10 + i * 122, 116, 96, 58, `${LOOK[i][1]}\n${['代码', '跑起来', '用户用'][i]}`, on.includes(i) ? LOOK[i][2] : 'dim', W)),
  ...each('r', right, i => arrow(62 + i * 122, 104, 176 + i * 122, 104, 'ok')), ...each('s', left, i => arrow(176 + i * 122, 186, 62 + i * 122, 186, '')),
  ...(t && right.length ? { rt: label(right.length > 1 ? 180 : 119 + right[0] * 122, 84, '影响 influences', 'ok', BIG) } : {}), ...(t && left.length ? { st: label(left.length > 1 ? 180 : 119 + left[0] * 122, 216, '取决于 depends on', '', BIG) } : {}),
});
export const n07 = {
  cover: [5, '4 92 352 106'],
  frames: [
    { say: '三种质量排一排：[a:代码]、[l:跑起来]、[b:用户用]。', en: '[a:internal] → [l:external] → [b:quality in use]', draw: chain([0, 1, 2]) },
    { say: '[a:内部]影响[l:外部]：代码写错一行，跑起来就算错钱。', en: 'internal quality [ok:influences] external quality', draw: { ...chain([0, 1], [0]), a: tile(10, 200, 96, 48, '一行写错', 'a', W), g: arrow(110, 224, 128, 224, 'dim'), b: tile(132, 200, 96, 48, '总价算错', 'l', { ...W, wait: 400 }) } },
    { say: '[l:外部]再影响[b:使用质量]：总价算错，Aina 就付不对钱。', en: 'external quality [ok:influences] quality in use', draw: { ...chain([1, 2], [1]), a: tile(132, 200, 96, 48, '总价算错', 'l', W), g: arrow(232, 224, 250, 224, 'dim'), b: tile(254, 200, 96, 48, '付错钱', 'b', { ...W, wait: 400 }) } },
    { say: '倒过来说，就是**取决于**：用得好不好，看跑得好不好。', en: 'quality in use **depends on** external quality', draw: chain([0, 1, 2], [], [0, 1]) },
    { say: '使用质量还看[b:在什么情况下用]。', en: 'quality in use changes with the **contexts of use**', draw: { t: tile(110, 34, 140, 40, '同一个点餐系统', '', W), g0: arrow(144, 80, 100, 104, 'dim'), g1: arrow(216, 80, 260, 104, 'dim'), a: tile(20, 110, 150, 66, '在宿舍\n坐着慢慢点', 'ok', W), b: tile(190, 110, 150, 66, '在门口\n一手拿着书包', 'bad', W), at: label(95, 206, '好用', 'ok', BIG), bt: label(265, 206, '不好用', 'bad', BIG) } },
    { say: '[ok:influences 顺着走]，**depends on 倒着走**。', en: '[ok:influences →] | **← depends on**', draw: chain([0, 1, 2], [0, 1], [0, 1]) },
  ],
  after: 5, at: { 'q07.0': 1, 'q07.1': 3 },
};

// ---- 公司里做度量，有什么问题 ----
export const n14 = {
  cover: [2, '8 58 344 176'],
  frames: [
    { say: '问题 1：做度量能[bad:赚回多少]，算不出来。', en: '**return on investment**: [bad:impossible to quantify]', draw: { a: tile(20, 90, 130, 70, '花掉\n每月 40 小时', 'b', W), g: arrow(158, 125, 202, 125, 'dim'), b: tile(210, 90, 130, 70, '赚回\n？', 'bad', W), t: label(180, 206, '说不出一个数', 'bad', BIG) } },
    { say: '问题 2：[bad:没有标准]。用什么指标、怎么量，各做各的。', en: '**no standards** for metrics or analysis', draw: { p: tile(110, 38, 140, 44, '同一个程序', '', W), g0: arrow(146, 88, 100, 112, 'dim'), g1: arrow(214, 88, 260, 112, 'dim'), r: disc(84, 144, 28, 'Raj', 'a'), w: disc(276, 144, 28, 'Wei', 'b'), a: tile(20, 184, 140, 54, '空行也算\n200 行', 'a', { ...W, wait: 200 }), b: tile(200, 184, 140, 54, '空行不算\n150 行', 'b', { ...W, wait: 400 }) } },
    { say: '问题 3：很多公司的[bad:过程]没定好，也管不好。', en: 'processes: **poorly defined** and **controlled**', draw: { ...each('n', seq(3), i => text(14, 93 + i * 56, ['这次', '上次', '再上次'][i], 'dim', BIG)), ...each('u', seq(3), i => tile(76, 70 + i * 56, 80, 38, ['写', '想一想', '写'][i], '', W)), ...each('v', seq(3), i => tile(172, 70 + i * 56, 80, 38, ['交', '写', '改'][i], '', W)), ...each('x', seq(3), i => tile(268, 70 + i * 56, 80, 38, ['再测', '交', '不知道'][i], i === 2 ? 'bad' : '', W)), t: label(180, 254, '每次都不一样', 'bad', BIG) } },
    { say: '问题 4：度量多半[a:数代码]。现在很多软件却是[b:配置]出来的。', en: '[a:code-based metrics] | [b:configured] from **ERP** or **COTS**', draw: { a: box(14, 50, 156, 152, '自己写的', 'a'), ...each('c', seq(4), i => line(30, 88 + i * 26, [140, 110, 150, 96][i], 88 + i * 26, 'a')), at: label(92, 228, '有代码，数得了', 'a', BIG), b: box(190, 50, 156, 152, '买来的，勾一勾', 'b'), ...each('o', seq(3), i => tile(204, 80 + i * 40, 128, 32, ['✓ 能刷卡', '✓ 打小票', '☐ 送外卖'][i], 'b', W)), bt: label(268, 228, '没什么代码可数', 'b', BIG) } },
    { say: '问题 5：量，本身[bad:又多一份工作]。', en: 'it **adds overhead**', draw: { t0: text(14, 82, '不量', 'dim', BIG), ...each('a', seq(3), i => tile(14 + i * 84, 94, 78, 42, ['设计', '写', '测'][i], '', W)), t1: text(14, 172, '要量', 'bad', BIG), ...each('b', seq(3), i => tile(14 + i * 84, 184, 78, 42, ['设计', '写', '测'][i], '', W)), m: tile(266, 184, 82, 42, '量、记', 'bad', { ...W, wait: 400 }) } },
    { say: '别看错：是回报[l:算不出来]，不是[bad:一定没有]回报。', en: 'cannot be **quantified** is not the same as **no** return', draw: { a: tile(20, 88, 150, 66, '有没有？有多少？\n算不出来', 'l', W), b: tile(190, 88, 150, 66, '一定没有回报', 'bad', W), at: label(95, 188, '对 ✓', 'ok', BIG), bt: label(265, 188, '错 ✕', 'bad', BIG) } },
    { say: '一共 5 个问题。', en: '**problems** with measurement in industry', draw: Object.assign({}, ...[['算不出回报', 'impossible to quantify'], ['没有标准', 'no standards'], ['过程没定好', 'poorly defined processes'], ['多半只看代码', 'code-based metrics'], ['多一份工作', 'adds overhead']].map(([z, e], i) => item(i, z, e, 'bad', { y: 36 + i * 56 }))) },
  ],
  after: 6, at: { 'q14.0': 4, 'q14.1': 0, 'q14.2': 3 },
};

// ---- 动态指标，静态指标 ----
export const n15 = {
  cover: [0, '4 44 352 190'],
  frames: [
    { say: '[b:跑起来]量，是动态。[a:不跑]就量，是静态。', en: '[b:dynamic] | [a:static]', draw: { ...pair('动态', '静态', 'b', 'a', { y: 48, h: 182 }), l0: tile(26, 88, 130, 60, '点餐系统\n正在跑', 'b', W), l1: tile(26, 168, 130, 40, '等了 1.2 秒', 'b', { ...W, wait: 400 }), r0: tile(204, 88, 130, 60, '点餐系统\n的代码', 'a', W), r1: tile(204, 168, 130, 40, '一共 5000 行', 'a', { ...W, wait: 400 }) } },
    { say: '[b:动态指标]：反应时间、失败几次。一定要跑起来才有。', en: '[b:dynamic]: a program **in execution**', draw: { p: box(14, 70, 132, 132, '正在跑', 'b'), p1: tile(28, 110, 104, 60, '点餐系统', 'b', W), g0: arrow(152, 112, 190, 104, 'b'), g1: arrow(152, 160, 190, 172, 'b'), a: tile(196, 78, 150, 52, '反应时间：1.2 秒\nresponse time', 'b', { ...W, wait: 200 }), b: tile(196, 146, 150, 52, '今天失败 2 次\nfailures', 'b', { ...W, wait: 400 }) } },
    { say: '[a:静态指标]：拿[a:代码、文档]来量，不用跑。', en: '[a:static]: **system representations**', draw: { ...each('k', seq(3), i => box(14 + i * 116, 60, 100, 90, ['代码', '设计图', '文档'][i], 'a')), ...each('n', seq(3), i => label(64 + i * 116, 114, ['5000 行', '12 个类', '30 页'][i], 'a', { ...BIG, wait: i * 200 })), t: label(180, 194, '不运行，也数得出来', 'a', BIG) } },
    { say: '[b:动态]看快不快、稳不稳。[a:静态]看复不复杂、好不好懂、好不好改。', en: 'which **quality** does each one help you see?', draw: { a: tile(20, 40, 146, 40, '动态', 'b', BIG), b: tile(194, 40, 146, 40, '静态', 'a', BIG), ...each('k', seq(2), i => tile(20, 100 + i * 52, 146, 44, ['快不快\nefficiency', '稳不稳\nreliability'][i], 'b', { ...W, wait: i * 200 })), ...each('s', seq(3), i => tile(194, 100 + i * 52, 146, 44, ['复不复杂\ncomplexity', '看不看得懂\nunderstandability', '好不好改\nmaintainability'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '和质量的关系：[b:动态]是直接的，[a:静态]只是间接的。', en: '[b:closely related] | [a:indirect]', draw: { a: tile(14, 62, 122, 48, '等了 1.2 秒', 'b', W), g0: arrow(142, 86, 218, 86, 'b'), a1: tile(224, 62, 122, 48, '快不快', 'b', BIG), t0: label(180, 72, '直接', 'b'), l: line(14, 140, 346, 140, 'dim'), b: tile(14, 172, 122, 48, '代码 5000 行', 'a', W), g1: arrow(142, 196, 160, 196, 'dim'), q: disc(180, 196, 16, '？', 'dim'), g2: arrow(200, 196, 218, 196, 'dim'), b1: tile(224, 172, 122, 48, '好不好改', 'a', BIG), t1: label(180, 240, '间接：要自己想办法找出关系', 'a') } },
    { say: '一行一行对着看。', en: '[b:dynamic] or [a:static]?', draw: versus('静态', '动态', [['量什么', '代码、文档', '在跑的程序'], ['看什么', '复杂、好懂、好改', '快、稳'], ['和质量', '间接', '直接'], ['例子', '代码多长', '反应时间']].map(r => [...r, 'a', 'b']), { w: 66, top: 54, h: 44, gap: 6 }) },
    { say: '先问：它[b:跑起来了]没有？', en: 'match the **words** to the metric', draw: cue([['response time,\nfailures', '动态指标', 'dynamic metrics', 'b'], ['length of code,\ncomplexity', '静态指标', 'static metrics', 'a']], { w: 134 }) },
  ],
  after: 6, at: { 'q15.0': 1, 'q15.1': 2, 'q15.2': 4, 'q28.0': 0 },
};

// ---- 测试指标：3 类 ----
// 一段程序，12 小段；on：哪几段被测到了
const code12 = (on, tone, x = 0) => each('z', seq(12), i => tile(x + (i % 4) * 34, 96 + Math.floor(i / 4) * 34, 30, 30, on.includes(i) ? '✓' : '', on.includes(i) ? tone : 'dim', W));
export const n16 = {
  cover: [2, '10 60 340 150'],
  frames: [
    { say: '测试的时候，可以数三样：[bad:错]、[a:用例]、[ok:测到多少]。', en: '[bad:defects] | [a:test cases] | [ok:test object]', draw: { ...each('k', seq(3), i => tile(14 + i * 116, 90, 100, 72, ['错', '用例', '被测的软件'][i], ['bad', 'a', 'ok'][i], { ...W, wait: i * 200 })), ...each('n', seq(3), i => label(64 + i * 116, 194, ['几个？', '几个？', '测到多少？'][i], ['bad', 'a', 'ok'][i], BIG)) } },
    { say: '[bad:基于缺陷]：找到了几个错。', en: '[bad:defect-based]: number of **detected defects**', draw: { ...each('k', seq(3), i => tile(20, 66 + i * 52, 190, 42, ['总价少算一块钱', '小票打不出来', '按了没反应'][i], 'bad', { ...W, wait: i * 250 })), g: arrow(218, 139, 250, 139, 'dim'), n: disc(296, 139, 36, '3 个', 'bad', { wait: 800 }) } },
    { say: '[a:基于测试用例]：计划了几个，做了几个。', en: '[a:test case-based]: number of **planned test cases**', draw: { ...each('k', seq(10), i => tile(20 + (i % 5) * 66, 72 + Math.floor(i / 5) * 62, 56, 50, i < 6 ? `${i + 1} ✓` : `${i + 1}`, i < 6 ? 'a' : 'dim', { ...W, wait: i < 6 ? i * 120 : 0 })), t: label(180, 222, '计划 10 个，做了 6 个', 'a', BIG) } },
    { say: '[ok:基于测试对象]：被测的软件，[ok:覆盖]到多少。', en: '[ok:test object-based]: **code coverage**', draw: { b: box(26, 62, 160, 152, '点餐系统的代码', 'ok'), ...code12([0, 1, 2, 4, 5, 6, 8, 9, 10], 'ok', 40), t0: text(206, 112, '✓ 测到了', 'ok', BIG), t1: text(206, 144, '空的：没测到', 'dim', BIG), n: text(206, 188, '12 段测到 9 段', 'ok', BIG) } },
    { say: '[bad:别站错边]：code coverage 看的是[ok:软件]，不是[a:用例]有几个。', en: '**code coverage** → [ok:test object]-based', draw: { a: tile(20, 78, 130, 50, '用例：2 个', 'a', W), at: label(85, 154, '数这个：', 'dim'), at1: label(85, 178, 'test case-based', 'a'), g: arrow(156, 103, 190, 103, 'dim'), ...code12([0, 1, 4, 5], 'ok', 204), bx: box(196, 62, 148, 142, '软件', 'ok'), bt: label(270, 226, '看这个：覆盖多少', 'ok', BIG), be: label(270, 248, 'test object-based', 'ok') } },
    { say: '用来做什么？盯[l:进度]，也看测试[ok:可不可以结束]。', en: 'test **progress**, and when to [ok:stop]', draw: { ...each('b', seq(5), i => tile(30 + i * 62, 190 - [30, 55, 80, 100, 114][i], 46, [30, 55, 80, 100, 114][i], ['2', '4', '6', '8', '10'][i], i === 4 ? 'ok' : 'l', { ...BIG, wait: i * 200 })), ax: line(20, 190, 340, 190, 'dim'), ...each('d', seq(5), i => label(53 + i * 62, 212, `第 ${i + 1} 天`, 'dim')), t: text(30, 62, '做完几个用例', 'l', BIG), e: label(301, 62, '能停了吗？', 'ok', BIG) } },
    { say: '看词认是哪一类。', en: 'match the **words** to the metric', draw: cue([['detected\ndefects', '基于缺陷', 'defect-based', 'bad'], ['planned\ntest cases', '基于测试用例', 'test case-based', 'a'], ['code\ncoverage', '基于测试对象', 'test object-based', 'ok']], { w: 120 }) },
  ],
  after: 6, at: { 'q16.0': 4, 'q16.1': 2, 'q16.2': 1 },
};

// ===== 下面是应会的图 =====
const DASH = { cls: 'word dash' };
// 左边一个特征，右边它下面的子特征。kids：[[中文, 英文], …]
const under = (name, en, tone, kids) => { const y = i => 146 + (i - (kids.length - 1) / 2) * 48; return { p: tile(8, 114, 116, 64, `${name}\n${en}`, tone, W), ...each('l', seq(kids.length), i => line(124, 146, 146, y(i), 'dim')), ...each('k', seq(kids.length), i => tile(146, y(i) - 21, 204, 42, `${kids[i][0]}\n${kids[i][1]}`, tone, { ...W, wait: i * 150 })) }; };

// ---- 细分 ①：功能性、可靠性 ----
export const n04 = {
  cover: [1, '2 22 354 248'],
  frames: [
    { say: '[a:功能性]看[a:对不对]，[ok:可靠性]看[ok:倒不倒]。', en: '[a:functionality] | [ok:reliability]', draw: { ...pair('功能性', '可靠性', 'a', 'ok'), ...each('a', seq(2), i => tile(22, 60 + i * 88, 138, 70, ['总价算对了', '饭卡扣对了'][i], 'a', W)), ...each('b', seq(2), i => tile(200, 60 + i * 88, 138, 70, ['中午人多，没停', '停电以后，又好了'][i], 'ok', { ...W, wait: i * 200 })) } },
    { say: '[a:功能性]下面有 5 样。', en: '[a:functionality]: 5 sub-characteristics', draw: under('功能性', 'functionality', 'a', [['功能合不合用', 'suitability'], ['结果准不准', 'accuracy'], ['能不能和别的系统一起用', 'interoperability'], ['数据安不安全', 'security'], ['守不守规定', 'compliance']]) },
    { say: '[ok:可靠性]下面有 4 样。', en: '[ok:reliability]: 4 sub-characteristics', draw: under('可靠性', 'reliability', 'ok', [['够不够成熟', 'maturity'], ['出了错，还能不能撑住', 'fault tolerance'], ['坏了，能不能恢复', 'recoverability'], ['守不守规定', 'compliance']]) },
    { say: '这两个最像：[ok:撑住了]没停，还是停了再[l:恢复]？', en: '[ok:fault tolerance] or [l:recoverability]?', draw: { h0: text(14, 58, '撑住 fault tolerance', 'ok', BIG), a0: tile(14, 70, 100, 48, '在点餐', '', W), a1: tile(118, 70, 110, 48, '一台机器坏了\n还在点餐', 'ok', { ...W, wait: 200 }), a2: tile(232, 70, 114, 48, '在点餐', '', W), h1: text(14, 168, '恢复 recoverability', 'l', BIG), b0: tile(14, 180, 100, 48, '在点餐', '', W), b1: tile(118, 180, 110, 48, '停了 10 分钟', 'bad', { ...W, wait: 400 }), b2: tile(232, 180, 114, 48, '又好了', 'l', { ...W, wait: 600 }) } },
    { say: '[a:安全]、[a:能连别的系统]，都归功能性。', en: '[a:security], [a:interoperability] → **functionality**', draw: { ...each('q', seq(2), i => tile(14, 74 + i * 84, 140, 60, ['数据安不安全\nsecurity', '能连别的系统\ninteroperability'][i], 'a', W)), ...each('g', seq(2), i => arrow(160, 104 + i * 84, 196, 104 + i * 84, 'a')), a: tile(204, 74, 142, 144, '功能性\nfunctionality', 'a', { ...W, wait: 200 }) } },
    { say: '看词认是哪一个特征。', en: 'match the **words** to the characteristic', draw: cue([['suitability,\naccuracy', '功能性', '', 'a'], ['interoperability', '功能性', '', 'a'], ['security', '功能性', '', 'a'], ['fault tolerance', '可靠性', '', 'ok'], ['maturity,\nrecoverability', '可靠性', '', 'ok']]) },
  ],
  after: 5, at: { 'q04.0': 4, 'q04.1': 2 },
};

// ---- 细分 ③：可维护性、可移植性 ----
export const n06 = {
  cover: [1, '2 22 354 248'],
  frames: [
    { say: '[b:可维护性]看[b:改]，[a:可移植性]看[a:搬]。', en: '[b:maintainability] | [a:portability]', draw: { ...pair('可维护性', '可移植性', 'b', 'a'), a: tile(22, 90, 138, 100, '加一个“退款”\n好不好改？', 'b', W), b: tile(200, 90, 138, 100, '搬到另一种平板\n还能不能用？', 'a', { ...W, wait: 250 }) } },
    { say: '[b:可维护性]下面有 5 样。', en: '[b:maintainability]: 5 sub-characteristics', draw: under('可维护性', 'maintainability', 'b', [['好不好查出问题', 'analyzability'], ['好不好改', 'changeability'], ['改了以后稳不稳', 'stability'], ['好不好测', 'testability'], ['守不守规定', 'compliance']]) },
    { say: '改一次程序，前 4 样正好[b:走一遍]。', en: '[b:analyze] → [b:change] → [b:stable] → [b:test]', draw: { ...each('s', seq(4), i => tile(14, 34 + i * 60, 178, 46, ['先查：毛病在哪一行', '再改：换掉这一行', '看一看：别处稳不稳', '最后：再测一遍'][i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(3), i => arrow(103, 82 + i * 60, 103, 92 + i * 60, 'dim')), ...each('e', seq(4), i => text(210, 62 + i * 60, ['analyzability', 'changeability', 'stability', 'testability'][i], 'b')) } },
    { say: '[a:可移植性]下面也有 5 样。', en: '[a:portability]: 5 sub-characteristics', draw: under('可移植性', 'portability', 'a', [['能不能适应新环境', 'adaptivity'], ['好不好装', 'installability'], ['能不能和别的软件一起待着', 'co-existence'], ['能不能换掉别的软件', 'replaceability'], ['守不守规定', 'compliance']]) },
    { say: '[b:stability] 听着像可靠性，其实归[b:可维护性]。', en: '[b:stability]: stable **after a change**', draw: { t: label(142, 62, 'stability 归哪一个？', 'b', BIG), ...vote([['可维护性：改了以后稳不稳\nmaintainability', true], ['可靠性\nreliability', false]], { y: 84, gap: 80, h: 56 }) } },
    { say: '[l:compliance] 6 个特征下面[l:都有]，不能靠它来认。', en: '[l:compliance] appears under **all six**', draw: each('k', seq(6), i => tile(14 + (i % 3) * 114, 66 + Math.floor(i / 3) * 90, 104, 72, `${['功能性', '可靠性', '可用性', '效率', '可维护性', '可移植性'][i]}\ncompliance`, 'l', { ...W, wait: i * 120 })) },
    { say: '看词认是哪一个特征。', en: 'match the **words** to the characteristic', draw: cue([['analyzability', '可维护性', '', 'b'], ['stability,\ntestability', '可维护性', '', 'b'], ['installability', '可移植性', '', 'a'], ['co-existence', '可移植性', '', 'a'], ['compliance', '6 个都有', '', 'l']]) },
  ],
  after: 6, at: { 'q06.0': 1, 'q06.1': 5 },
};

// ---- 软件度量是什么 ----
export const n09 = {
  cover: [0, '6 60 348 178'],
  frames: [
    { say: '[l:软件度量]：给一个属性，[l:量出一个数]。', en: 'a [l:numeric value] for an [l:attribute]', draw: { ...each('a', seq(3), i => tile(14, 66 + i * 60, 170, 46, ['付款的程序有多长', '点一次要等多久', '写付款花了多久'][i], '', W)), ...each('g', seq(3), i => arrow(190, 89 + i * 60, 222, 89 + i * 60, 'l')), ...each('v', seq(3), i => tile(230, 66 + i * 60, 116, 46, ['800 行', '2 秒', '6 天'][i], 'l', { ...W, wait: i * 200 })) } },
    { say: '[a:产品]可以量，[b:过程]也可以量。', en: 'an attribute of a [a:product] or a [b:process]', draw: { ...pair('产品', '过程', 'a', 'b'), ...each('a', seq(2), i => tile(22, 60 + i * 88, 138, 70, ['程序：800 行', '反应：2 秒'][i], 'a', W)), ...each('b', seq(2), i => tile(200, 60 + i * 88, 138, 70, ['写付款：6 天', '测付款：2 天'][i], 'b', { ...W, wait: i * 200 })) } },
    { say: '有了数，才能[ok:客观地比]。', en: '[ok:objective comparisons]', draw: { t: label(180, 56, '两种测试办法，一周找到几个错', '', BIG), ...each('n', seq(2), i => text(14, 111 + i * 66, `办法 ${'AB'[i]}`, '', BIG)), ...each('b', seq(2), i => tile(84, 82 + i * 66, [240, 100][i], 48, ['12 个', '5 个'][i], i ? 'dim' : 'ok', { ...W, wait: i * 200 })), r: label(180, 236, '不用猜，看数就知道', 'ok', BIG) } },
    { say: '可是大多数公司，[bad:还没有系统地用]。', en: 'most organizations: not used [bad:systematically]', draw: { ...each('c', seq(10), i => tile(14 + (i % 5) * 67, 78 + Math.floor(i / 5) * 72, 62, 58, i < 2 ? '在用 ✓' : '还没', i < 2 ? 'ok' : 'dim', W)), t: label(180, 250, '一家公司一格', 'dim') } },
    { say: '公认的标准，也[bad:没有几个]。', en: '[bad:few established standards]', draw: { t: label(180, 52, '都想量“程序有多大”', '', BIG), ...each('c', seq(3), i => tile(14, 70 + i * 62, 120, 48, `公司 ${'ABC'[i]}`, '', W)), ...each('g', seq(3), i => arrow(140, 94 + i * 62, 170, 94 + i * 62, 'dim')), ...each('v', seq(3), i => tile(178, 70 + i * 62, 168, 48, ['数有几行', '数有几个功能', '数有几个页面'][i], ['a', 'b', 'l'][i], { ...W, wait: i * 200 })) } },
    { say: '别以为度量[bad:很普遍]。', en: 'most organizations do **not** use it systematically', draw: vote([['大多数还没有系统地用\nnot used systematically', true], ['大多数公司都在用\nused everywhere', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { 'q09.0': 0, 'q09.1': 5 },
};

// ---- 度量指标：能客观量的特征 ----
const say2 = (l, r, tone, res) => ({ ...each('u', seq(2), i => disc(46, 90 + i * 88, 32, ['Raj', 'Wei'][i], '')), ...each('t', seq(2), i => tile(94, 62 + i * 88, 130, 56, [l, r][i], tone, { ...W, wait: i * 200 })), ...each('g', seq(2), i => arrow(230, [98, 170][i], 252, [122, 146][i], 'dim')), r: tile(260, 100, 88, 68, res, tone, { ...W, wait: 500 }) });
export const n10 = {
  cover: [0, '8 52 346 160'],
  frames: [
    { say: '[l:度量指标]：能[l:客观地量出来]的特征。', en: 'can be [l:objectively measured]', draw: say2('数了数：800 行', '数了数：800 行', 'l', '一样 ✓') },
    { say: '“代码写得漂亮”[bad:不是]指标，量不出来。', en: 'not [bad:objective], so **not** a metric', draw: say2('“很漂亮。”', '“一般般。”', 'bad', '说不准 ✕') },
    { say: '例子：几行代码、几个[a:人天]、花了多少时间。', en: '**lines of code**, [a:person-days], time spent', draw: { ...each('k', seq(3), i => tile(14, 52 + i * 52, 332, 42, ['代码有几行：800 行', '做付款：6 个人天', 'Wei 写测试用的时间：9 小时'][i], i === 1 ? 'a' : '', { ...W, wait: i * 200 })), t: label(180, 238, '2 个人 × 3 天 = 6 个人天', 'a', BIG) } },
    { say: '[a:软件]能变成数，[b:过程]也能。', en: '**quantify** the [a:software] and the [b:software process]', draw: { h0: text(14, 97, '软件', 'a', BIG), g0: arrow(62, 92, 86, 92, 'a'), a: tile(94, 64, 252, 56, '代码 800 行，说明书 30 页', 'a', W), h1: text(14, 189, '过程', 'b', BIG), g1: arrow(62, 184, 86, 184, 'b'), b: tile(94, 156, 252, 56, '花了 6 个人天，开会 9 小时', 'b', { ...W, wait: 250 }) } },
    { say: '产品的指标能[a:预测]，也能找出[bad:不正常的部件]。', en: '[a:predictions] and [bad:anomalous] components', draw: { ...pair('预测', '找不正常的', 'a', 'bad'), a0: tile(22, 56, 138, 58, '现在：800 行', '', W), ga: arrow(91, 120, 91, 152, 'a'), a1: tile(22, 160, 138, 62, '明年：\n大概 1200 行', 'a', { ...DASH, wait: 300 }), ...each('b', seq(4), i => tile(200 + i * 36, 222 - [40, 46, 150, 42][i], 30, [40, 46, 150, 42][i], '', i === 2 ? 'bad' : 'dim', { wait: i * 120 })), bt: label(269, 246, '第 3 个不正常', 'bad') } },
    { say: '是不是指标？先问：[l:客观地量得出来]吗？', en: 'is it [l:objectively] measured?', draw: vote([['程序有几行\nlines in a program', true], ['花了几个人天\nperson-days', true], ['代码写得漂不漂亮\nnice code', false]]) },
  ],
  after: 5, at: { 'q10.0': 5, 'q10.1': 3 },
};

// ---- 指标的两种用法：控制、预测 ----
export const n11 = {
  cover: [2, '4 18 352 222'],
  frames: [
    { say: '[a:控制指标]：拿来[a:管过程]。', en: '[a:control metrics]: control the **process**', draw: { ...each('s', seq(3), i => tile(28 + i * 112, 56, 80, 46, ['写', '请人看', '测'][i], i === 1 ? 'a' : 'dim', W)), ...each('g', seq(2), i => arrow(112 + i * 112, 79, 136 + i * 112, 79, 'dim')), gd: arrow(180, 106, 180, 134, 'a'), a: tile(80, 142, 200, 42, '量出来：要等 3 天才有人看', 'a', W), ge: arrow(180, 188, 180, 210, 'a'), b: tile(80, 218, 200, 42, '经理：多加一个人来看', '', { ...W, wait: 400 }) } },
    { say: '[b:预测指标]：拿来[b:猜产品]会怎样。', en: '[b:predictor metrics]: predict **product** attributes', draw: { a: tile(14, 104, 140, 84, '付款的程序\n一层套一层\n套了 6 层', 'b', W), g: arrow(160, 146, 198, 146, 'b'), t: label(179, 132, '猜', 'b', BIG), b: tile(206, 104, 140, 84, '这个部件\n大概很难懂', 'b', { ...DASH, wait: 400 }) } },
    { say: '左边是[a:控制]，右边是[b:预测]，对着看。', en: '[a:control] | [b:predictor]', draw: versus('控制指标', '预测指标', [['用来做什么', '管过程', '猜产品', 'a', 'b'], ['跟什么有关', '过程\nprocess', '产品\nproduct', 'a', 'b'], ['例子', '修一个错\n要几天', '一个部件\n有几行', 'a', 'b']], { w: 100, top: 44, h: 58, gap: 8 }) },
    { say: '名字别反：[a:过程]是 control，[b:产品]是 predictor。', en: '[a:process → control], [b:product → predictor]', draw: { ...each('a', seq(2), i => tile(14, 74 + i * 86, 130, 62, ['过程\nprocess', '产品\nproduct'][i], ['a', 'b'][i], W)), ...each('g', seq(2), i => arrow(150, 105 + i * 86, 196, 105 + i * 86, ['a', 'b'][i])), ...each('v', seq(2), i => tile(204, 74 + i * 86, 142, 62, ['控制\ncontrol', '预测\npredictor'][i], ['a', 'b'][i], { ...W, wait: i * 250 })) } },
    { say: '看词认是哪一种指标。', en: 'match the **words** to the metric', draw: cue([['control the\nprocess', '控制指标', 'control metric', 'a'], ['days to fix\na defect', '控制指标', 'control metric', 'a'], ['predict product\nattributes', '预测指标', 'predictor metric', 'b'], ['lines of code in\na component', '预测指标', 'predictor metric', 'b']], { w: 132 }) },
  ],
  after: 4, at: { 'q11.0': 0, 'q11.1': 1 },
};

// ---- 量了以后，拿来做什么 ----
const HARD = [30, 26, 34, 28, 150, 32, 27, 31];
const bars8 = tone => each('b', seq(8), i => tile(20 + i * 41, 232 - HARD[i], 34, HARD[i], '', i === 4 ? tone : 'dim', { wait: i * 80 }));
export const n12 = {
  cover: [3, '14 60 336 200'],
  frames: [
    { say: '用处一：给[a:整个系统]打分。先量每个部件。', en: '[a:measure] the components', draw: { t: label(180, 74, '每个部件，好改几分？', '', BIG), ...each('k', seq(4), i => tile(14 + i * 85, 96, 77, 84, `${['菜单', '订单', '付款', '小票'][i]}\n${[8, 7, 6, 7][i]} 分`, 'a', { ...W, wait: i * 150 })) } },
    { say: '再[a:合起来]，看整个系统好不好改。', en: '[a:aggregate] the numbers → **maintainability**', draw: { ...each('k', seq(4), i => tile(14 + i * 85, 50, 77, 70, `${['菜单', '订单', '付款', '小票'][i]}\n${[8, 7, 6, 7][i]} 分`, '', W)), ...each('g', seq(4), i => arrow(52 + i * 85, 124, 132 + i * 32, 172, 'a')), s: tile(90, 180, 180, 62, '整个系统：7 分\nmaintainability', 'a', { ...W, wait: 300 }) } },
    { say: '用处二：找出[bad:不合格的部件]。先量每个有多复杂。', en: 'find [bad:sub-standard components]', draw: { t: label(180, 60, '8 个部件，各有多复杂', '', BIG), l: line(14, 232, 346, 232, 'dim'), ...bars8('dim') } },
    { say: '有一个和别的[bad:差太多]。要小心，它最可能藏着 bug。', en: '[bad:deviates from the norm]', draw: { l: line(14, 232, 346, 232, 'dim'), ...bars8('bad'), n: line(14, 196, 180, 196, 'ok'), n1: line(224, 196, 346, 196, 'ok'), nt: text(14, 184, '一般都在这里', 'ok', BIG), t: text(226, 100, '就是这一个', 'bad', BIG) } },
    { say: '最容易混：[a:合起来]看整体，还是[bad:挑出一个]？', en: '[a:whole system] or [bad:one component]?', draw: { ...pair('合起来', '挑出一个', 'a', 'bad'), ...each('a', seq(4), i => tile(26 + (i % 2) * 68, 52 + Math.floor(i / 2) * 46, 62, 38, '', 'a')), ga: arrow(91, 146, 91, 172, 'a'), a: tile(26, 180, 130, 54, '整个系统 7 分', 'a', W), ...each('b', seq(4), i => tile(204 + (i % 2) * 68, 52 + Math.floor(i / 2) * 46, 62, 38, '', i === 3 ? 'bad' : 'dim')), gb: arrow(303, 146, 303, 172, 'bad'), b: tile(204, 180, 130, 54, '付款要小心', 'bad', W) } },
    { say: '看词认是哪一种用处。', en: 'match the **words** to the use', draw: cue([['aggregate', '给整个系统打分', 'assign a value', 'a'], ['deviate from\nthe norm', '找不合格的部件', 'identify sub-standard', 'bad'], ['individual\ncomponents', '找不合格的部件', 'identify sub-standard', 'bad']], { w: 126 }) },
  ],
  after: 5, at: { 'q12.0': 3, 'q12.1': 1 },
};

// ---- 用指标，先要相信 3 件事 ----
export const n13 = {
  cover: [2, '10 44 340 214'],
  frames: [
    { say: '[a:量得到的]，常常不是[b:想知道的]。', en: 'what we [a:can measure] | what we [b:want to know]', draw: { ...pair('量得到：内部的', '想知道：外部的', 'a', 'b'), ...each('a', seq(2), i => tile(22, 60 + i * 88, 138, 70, ['代码有几行', '一层套几层'][i], 'a', W)), ...each('b', seq(2), i => tile(200, 60 + i * 88, 138, 70, ['好不好改？', '可不可靠？'][i], 'b', { ...DASH, wait: i * 200 })) } },
    { say: '第 1 件：[a:量得准]。', en: '[a:measured accurately]', draw: { t: label(180, 62, '付款的程序，量 3 次', '', BIG), ...each('k', seq(3), i => tile(14 + i * 116, 84, 100, 70, `第 ${i + 1} 次\n812 行`, 'a', { ...W, wait: i * 200 })), r: label(180, 200, '每次都一样，量得准 ✓', 'a', BIG) } },
    { say: '第 2 件：两样[l:真的有关系]。', en: 'a [l:relationship] exists', draw: { x: arrow(50, 226, 340, 226, 'dim'), y: arrow(50, 226, 50, 62, 'dim'), xt: label(230, 250, '代码越长', '', BIG), yt: text(60, 70, '改一次，要越久', '', BIG), ...each('d', seq(7), i => disc(82 + i * 36, 208 - [2, 14, 36, 44, 72, 88, 104][i], 7, '', 'l', { wait: i * 120 })) } },
    { say: '第 3 件：关系[ok:写成公式]，还[ok:验证过]。', en: '[ok:formalised] and [ok:validated]', draw: { f: tile(40, 36, 280, 46, '要改几天 = 行数 ÷ 200', 'ok', W), ...each('h', seq(3), i => label([74, 184, 294][i], 112, ['代码', '算出来', '真的花了'][i], 'dim', BIG)), ...each('a', seq(2), i => tile(24, 124 + i * 62, 100, 48, ['400 行', '800 行'][i], '', W)), ...each('b', seq(2), i => tile(134, 124 + i * 62, 100, 48, ['2 天', '4 天'][i], 'ok', { ...W, wait: 200 })), ...each('c', seq(2), i => tile(244, 124 + i * 62, 100, 48, ['2 天 ✓', '4 天 ✓'][i], 'ok', { ...W, wait: 500 })) } },
    { say: '3 件里[bad:缺一件]，数字就没用。', en: '**not validated**: the number means [bad:nothing]', draw: { a: tile(10, 60, 92, 62, '代码 800 行', 'a', W), l: arrow(108, 91, 250, 91, 'bad'), x: disc(179, 91, 15, '✕', 'bad'), b: tile(258, 60, 92, 62, '好不好改？', 'b', DASH), ...each('k', seq(3), i => tile(14 + i * 116, 170, 100, 56, ['量得准 ✓', '有关系 ✓', '没验证 ✕'][i], i === 2 ? 'bad' : 'ok', { ...W, wait: i * 200 })) } },
    { say: '看词认。就是这 3 件事。', en: 'match the **words** to the assumption', draw: cue([['accurately', '量得准', '', 'a'], ['relationship\nexists', '两样真的有关系', '', 'l'], ['formalised,\nvalidated', '写成公式，验证过', '', 'ok']]) },
  ],
  after: 5, at: { 'q13.0': 2, 'q13.1': 3 },
};

// ---- 基于缺陷：看 3 张图 ----
const WEEK = [[8, 3, 5], [6, 7, 4], [3, 5, 2]], KIND = [['新找到', 'a'], ['修好', 'ok'], ['还开着', 'bad']];
export const n17 = {
  cover: [0, '14 60 336 196'],
  frames: [
    { say: '第 1 张图：每周[a:新找到]几个、[ok:修好]几个、[bad:还开着]几个。', en: '[a:new], [ok:resolved], [bad:open] defects', draw: { ...each('k', seq(3), i => label(68 + i * 112, 50, KIND[i][0], KIND[i][1], BIG)), l: line(14, 224, 346, 224, 'dim'), ...each('b', seq(9), n => { const w = Math.floor(n / 3), j = n % 3, h = WEEK[w][j] * 16; return tile(26 + w * 112 + j * 29, 224 - h, 26, h, `${WEEK[w][j]}`, KIND[j][1], { ...W, wait: w * 200 }); }), ...each('w', seq(3), i => label(68 + i * 112, 246, `第 ${i + 1} 周`, 'dim')) } },
    { say: '第 2 张图：错分[b:轻重]，从 low 到 critical。', en: 'grouped by [b:severity]: **low** to **critical**', draw: { h0: label(68, 50, '轻重', '', BIG), h1: label(200, 50, '有几个', '', BIG), ...each('n', seq(3), i => tile(14, 66 + i * 62, 108, 48, ['最轻\nlow', '中间几级', '最重\ncritical'][i], ['dim', '', 'bad'][i], W)), ...each('b', seq(3), i => tile(132, 66 + i * 62, [208, 130, 40][i], 48, ['9 个', '6 个', '1 个'][i], ['dim', 'b', 'bad'][i], { ...W, wait: i * 200 })) } },
    { say: '第 3 张图：[l:走势]。每一天，失败几次？', en: '[l:failure rate]: failures **per unit of time**', draw: { x: arrow(40, 224, 344, 224, 'dim'), y: arrow(40, 224, 40, 58, 'dim'), yt: text(50, 68, '每天失败几次', '', BIG), xt: label(300, 248, '一周一周过去', 'dim'), ...each('l', seq(4), i => line(72 + i * 62, [96, 120, 158, 180, 204][i], 134 + i * 62, [96, 120, 158, 180, 204][i + 1], 'l', { wait: i * 150 })), ...each('d', seq(5), i => disc(72 + i * 62, [96, 120, 158, 180, 204][i], 12, `${[9, 7, 5, 3, 1][i]}`, 'l', { wait: i * 150 })) } },
    { say: '别看错：测得越久，找到的错[bad:总数]当然越多。', en: 'the [bad:total] always grows', draw: { l: line(14, 224, 346, 224, 'dim'), t: text(20, 62, '一共找到几个', 'bad', BIG), ...each('b', seq(4), i => tile(26 + i * 80, 224 - [60, 104, 136, 154][i], 66, [60, 104, 136, 154][i], ['6 个', '10 个', '13 个', '15 个'][i], 'bad', { ...W, wait: i * 150 })), ...each('w', seq(4), i => label(59 + i * 80, 246, `第 ${i + 1} 小时`, 'dim')) } },
    { say: '要看[ok:每小时]找到几个：有没有变少？', en: 'fewer new defects [ok:per hour]?', draw: { l: line(14, 224, 346, 224, 'dim'), t: text(150, 92, '这一小时找到几个', 'ok', BIG), ...each('b', seq(4), i => tile(26 + i * 80, 224 - [138, 100, 80, 50][i], 66, [138, 100, 80, 50][i], ['6 个', '4 个', '3 个', '2 个'][i], 'ok', { ...W, wait: i * 150 })), ...each('w', seq(4), i => label(59 + i * 80, 246, `第 ${i + 1} 小时`, 'dim')) } },
    { say: '看词认是哪一张图。', en: 'match the **words** to the chart', draw: cue([['new, resolved,\nopen', '找到的和修好的', 'found and fixed defects', 'a'], ['severity', '错的种类', 'defect types', 'b'], ['per unit of time', '错的走势', 'defect trends', 'l']]) },
  ],
  after: 5, at: { 'q17.0': 2 },
};

// ---- 基于测试用例：做了多少 ----
const cases = mark => each('c', seq(15), i => tile(14 + (i % 5) * 67, 76 + Math.floor(i / 5) * 52, 62, 44, ...mark(i)));
export const n18 = {
  cover: [1, '8 70 344 162'],
  frames: [
    { say: '15 个用例：[a:跑了]几个，还有几个没跑。', en: '[a:executed] or **not executed**', draw: { t0: text(14, 56, '跑了 11 个', 'a', BIG), t1: text(150, 56, '没跑 4 个', 'dim', BIG), ...cases(i => [i < 11 ? '跑了' : '没跑', i < 11 ? 'a' : 'dim', i < 11 ? { ...W, wait: i * 60 } : DASH]) } },
    { say: '跑了的里面：[ok:过了]几个，[bad:没过]几个。', en: '[ok:passed] or [bad:failed]', draw: { t0: text(14, 56, '过了 9 个', 'ok', BIG), t1: text(150, 56, '没过 2 个', 'bad', BIG), ...cases(i => i > 10 ? ['没跑', 'dim', DASH] : i === 3 || i === 7 ? ['没过 ✕', 'bad', W] : ['过了 ✓', 'ok', W]) } },
    { say: '用例[l:写好]百分之几了？', en: '[l:test case preparation], in **percent**', draw: { t: label(180, 78, '要写 20 个，写好 14 个', '', BIG), b0: box(14, 104, 332, 60, '', 'dim'), b1: tile(14, 104, 232, 60, '写好 70%', 'l', { ...W, wait: 200 }) } },
    { say: '[b:测试环境]准备好百分之几了？', en: 'preparation of the [b:test environment], in **percent**', draw: { ...each('k', seq(4), i => tile(14 + (i % 2) * 170, 42 + Math.floor(i / 2) * 60, 162, 48, ['测试用的平板 ✓', '测试用的饭卡 ✓', '打印机：还没到', '服务器：还没装'][i], i < 2 ? 'b' : 'dim', i < 2 ? W : DASH)), b0: box(14, 184, 332, 52, '', 'dim'), b1: tile(14, 184, 166, 52, '准备好 50%', 'b', { ...W, wait: 300 }) } },
    { say: '这 4 样都算。[b:环境]那一样，最容易漏。', en: '**test case-based** metrics', draw: cue([['executed or not', '跑了几个', '', 'a'], ['passed or failed', '过了几个', '', 'ok'], ['test case\npreparation', '用例写好百分之几', '', 'l'], ['test environment', '环境准备好百分之几', '', 'b']]) },
  ],
  after: 4, at: { 'q18.0': 2 },
};

// ---- 基于测试对象，还有别的 ----
export const n19 = {
  cover: [0, '6 44 348 212'],
  frames: [
    { say: '看[a:覆盖]到多少：需求、代码、风险。', en: '[a:extent of coverage]: requirements, code, risks', draw: { ...each('n', seq(3), i => text(14, 91 + i * 66, ['需求', '代码', '风险'][i], '', BIG)), ...each('f', seq(3), i => box(62, 62 + i * 66, 284, 48, '', 'dim')), ...each('b', seq(3), i => tile(62, 62 + i * 66, [228, 198, 170][i], 48, ['10 条，测到 8 条', '测到 70%', '5 个，测到 3 个'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '测到了，还要看[ok:过]没过。', en: 'with [ok:pass] / [bad:fail] results', draw: { t: label(180, 48, '4 条需求', '', BIG), ...each('k', seq(4), i => tile(14, 62 + i * 50, 170, 40, ['能点餐', '能付款', '能退款', '能预约'][i], i === 3 ? 'dim' : '', i === 3 ? DASH : W)), ...each('r', seq(4), i => text(204, 87 + i * 50, ['✓ 过了', '✓ 过了', '✕ 没过', '还没测到'][i], ['ok', 'ok', 'bad', 'dim'][i], { ...BIG, wait: i * 150 })) } },
    { say: '别的指标：[l:测试员有多少信心]。各人说的不一样。', en: '[l:level of confidence]: [l:subjective]', draw: { ...each('u', seq(2), i => disc(48, 90 + i * 92, 34, ['Raj', 'Wei'][i], 'l')), ...each('t', seq(2), i => tile(98, 60 + i * 92, 246, 60, ['“我觉得，没什么大问题了。”', '“我觉得，还不太放心。”'][i], 'l', { ...W, wait: i * 300 })) } },
    { say: '[b:里程碑的日期]：到哪一天，该做完什么。', en: 'the [b:dates] of the [b:milestones]', draw: { l: arrow(14, 160, 350, 160, 'dim'), ...each('d', seq(3), i => disc(66 + i * 112, 160, 9, '', 'b')), ...each('t', seq(3), i => label(66 + i * 112, 192, ['3 月 1 日', '3 月 15 日', '4 月 1 日'][i], 'b', BIG)), ...each('k', seq(3), i => tile(16 + i * 112, 88, 100, 50, ['用例写完', '跑完一遍', '测试结束'][i], '', { ...W, wait: i * 200 })) } },
    { say: '[bad:花费]：再找一个错，值不值得？', en: 'the [bad:cost] of the **next defect** and the [ok:benefit]', draw: { a: tile(14, 74, 156, 92, '再找一个错\n要花 RM 600', 'bad', W), v: label(180, 126, '＞', '', BIG), b: tile(190, 74, 156, 92, '找到它\n能省 RM 50', 'ok', { ...W, wait: 200 }), r: label(180, 212, '不太值得再测了', 'bad', { ...BIG, wait: 500 }) } },
    { say: '只有测试员的[l:信心]是主观的。', en: '[l:subjective] or [a:objective]?', draw: cue([['confidence', '主观', 'subjective', 'l'], ['number of defects', '客观', 'objective', 'a'], ['number of\ntest cases', '客观', 'objective', 'a']]) },
  ],
  after: 5, at: { 'q19.0': 5, 'q19.1': 4 },
};

// ---- 数字会骗人 ----
const ask = (users, tone, more) => ({ h0: label(94, 46, '上个月', 'dim', BIG), h1: label(266, 46, '这个月', '', BIG), a0: tile(24, 60, 140, 46, '要求改的：10 条', 'dim', W), a1: tile(196, 60, 140, 46, '要求改的：30 条', '', W), ...(users ? { b0: tile(24, 118, 140, 46, users[0], 'dim', W), b1: tile(196, 118, 140, 46, users[1], tone, { ...W, wait: 200 }) } : {}), ...more });
export const n21 = {
  cover: [2, '16 28 328 220'],
  frames: [
    { say: '用户要求改的变多了。是好事，还是坏事？', en: 'one number, **two meanings**?', draw: ask(null, '', { q: label(180, 172, '只看这个数，不知道', 'l', BIG) }) },
    { say: '可能是[bad:坏事]：软件不好用，大家都在抱怨。', en: 'maybe the software is [bad:poor]', draw: ask(['100 个人在用', '100 个人在用'], '', { r: tile(24, 190, 312, 52, '人没变多，抱怨变多了', 'bad', { ...W, wait: 400 }) }) },
    { say: '也可能是[ok:好事]：软件很好，用的人多了。', en: 'maybe **more people** use it', draw: ask(['100 个人在用', '600 个人在用'], 'ok', { r: tile(24, 190, 312, 52, '人多了，想要的也多了', 'ok', { ...W, wait: 400 }) }) },
    { say: '所以要[a:分析]，还要看数是在[b:什么情况]下来的。', en: '[a:analyze] the data and its [b:context]', draw: { a: tile(14, 74, 128, 56, '数：30 条', 'a', W), b: tile(14, 164, 128, 56, '情况：\n多开了 3 个食堂', 'b', W), ga: arrow(148, 102, 196, 134, 'a'), gb: arrow(148, 192, 196, 160, 'b'), r: tile(204, 112, 142, 70, '意思：\n用的人多了', 'ok', { ...W, wait: 400 }) } },
    { say: '数字高，[bad:不一定]就是不好。', en: 'easy to [bad:misinterpret]', draw: vote([['先看是什么情况\nlook at the context', true], ['数字高，一定不好\nhigh is always bad', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4, at: { 'q21.0': 3 },
};

// ---- 软件分析学 ----
export const n22 = {
  cover: [0, '8 60 344 172'],
  frames: [
    { say: '[l:软件分析学]：[l:自动]分析[l:大量]软件数据。', en: '[l:automated analysis] of a [l:large volume] of data', draw: { ...each('d', seq(30), i => tile(14 + (i % 5) * 25, 68 + Math.floor(i / 5) * 27, 21, 22, '', 'a', { wait: i * 20 })), ga: arrow(146, 146, 170, 146, 'l'), m: tile(176, 112, 74, 68, '自动\n分析', 'l', W), gb: arrow(254, 146, 274, 146, 'l'), r: tile(280, 112, 70, 68, '看出\n关系', 'ok', { ...W, wait: 600 }) } },
    { say: '给两种人用：[a:经理]和[b:软件工程师]。', en: 'for [a:managers] and [b:software engineers]', draw: { m: tile(124, 114, 112, 68, '分析的结果', 'l', W), ga: arrow(120, 148, 90, 148, 'a'), gb: arrow(240, 148, 270, 148, 'b'), a: disc(50, 148, 34, '经理', 'a'), b: disc(310, 148, 34, 'Raj', 'b'), at: label(50, 206, 'manager', 'a'), bt: label(306, 206, 'engineer', 'b') } },
    { say: '从数据里[ok:看出门道]，再[ok:分享]给大家。', en: '[ok:gain and share insight]', draw: { a: disc(48, 146, 34, 'Raj', 'ok'), t: tile(94, 108, 150, 76, '“出错最多的，\n是付款这一块。”', 'ok', W), ...each('g', seq(2), i => arrow(250, 146, 280, [98, 194][i], 'ok', { wait: 300 })), ...each('u', seq(2), i => disc(316, 90 + i * 112, 32, ['Wei', '经理'][i], '')) } },
    { say: '最后，是为了[ok:做更好的决定]。', en: 'make [ok:better decisions]', draw: { a: tile(14, 112, 140, 72, '看出来：\n付款最常出错', '', W), g: arrow(160, 148, 198, 148, 'ok'), b: tile(206, 112, 140, 72, '决定：\n下周先改付款', 'ok', { ...W, wait: 300 }) } },
    { say: '分析的是[a:软件的数据]，[bad:不是]别的生意数据。', en: 'data about [a:software]', draw: vote([['点餐系统出了几次错\ndata about software', true], ['食堂今天卖了几份饭\nother business data', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4, at: { 'q22.0': 3, 'q22.1': 1 },
};

// ---- 为什么现在做得到 ----
export const n23 = {
  cover: [0, '8 82 344 132'],
  frames: [
    { say: '原因一：软件一边被用，一边[a:自动传回数据]。', en: '[a:automated data collection]', draw: { u: disc(46, 148, 32, 'Aina', ''), ga: line(80, 148, 92, 148, 'dim'), s: tile(94, 116, 84, 64, '点餐系统', 'a', W), gb: arrow(182, 148, 244, 148, 'a'), t: label(213, 134, '网络', 'a', BIG), r: tile(250, 104, 98, 88, '写程序的人\n的服务器', 'a', { ...W, wait: 300 }) } },
    { say: '[bad:出了错]，也自动报告。', en: 'when software [bad:fails], it reports over the **Internet**', draw: { s: tile(14, 112, 116, 72, '付款失败 ✕', 'bad', W), gb: arrow(136, 148, 196, 148, 'bad'), t: label(166, 134, '网络', 'bad', BIG), r: box(204, 72, 144, 152, '服务器收到', 'a'), ...each('k', seq(2), i => tile(216, 106 + i * 54, 120, 44, ['12 点 05 分', '付款失败'][i], 'a', { ...W, wait: 300 + i * 200 })) } },
    { say: '是软件自己传，[bad:不是]请用户填问卷。', en: 'sent [ok:automatically]', draw: vote([['软件自己传回来\nsent automatically', true], ['请用户填问卷\nask the users', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '原因二：[ok:开源软件]的代码，谁都能看。', en: '[ok:open source software]: open **source code**', draw: { b: box(120, 44, 226, 208, 'GitHub 这类平台', 'ok'), ...each('k', seq(3), i => tile(136, 78 + i * 56, 194, 46, `开源软件 ${'ABC'[i]} 的代码`, 'ok', { ...W, wait: i * 150 })), u: disc(44, 148, 32, 'Wei', ''), g: arrow(82, 148, 112, 148, 'dim'), t: label(46, 206, '谁都能看', '', BIG) } },
    { say: '所以工具能[ok:自动分析]这些代码。', en: '[ok:repositories] are open to [ok:automated analysis]', draw: { ...each('k', seq(3), i => tile(14, 62 + i * 60, 124, 46, `代码 ${'ABC'[i]}`, 'ok', W)), ...each('g', seq(3), i => arrow(144, 85 + i * 60, 186, 125 + i * 20, 'ok')), m: tile(192, 112, 74, 66, '分析\n工具', 'l', W), ga: arrow(270, 145, 286, 145, 'l'), r: tile(292, 112, 58, 66, '结果', 'l', { ...W, wait: 400 }) } },
    { say: '看词认是哪个原因。', en: 'match the **words** to the reason', draw: cue([['Internet,\nservers', '自动收集数据', 'automated data collection', 'a'], ['GitHub,\nrepositories', '开源软件', 'open source software', 'ok']], { w: 126 }) },
  ],
  after: 5, at: { 'q23.0': 0, 'q23.1': 4 },
};

// ---- 分析工具要怎么样 ----
export const n24 = {
  cover: [2, '8 64 344 170'],
  frames: [
    { say: '第 1 样：[a:好用]。经理多半没做过数据分析。', en: '[a:easy to use]', draw: { u: disc(50, 146, 36, '经理', ''), t: tile(12, 200, 112, 44, '没做过数据分析', 'dim', W), g: arrow(92, 146, 140, 146, 'a'), b: box(148, 56, 198, 180, '分析工具', 'a'), k: tile(170, 116, 154, 64, '点这里，看结果', 'a', W) } },
    { say: '第 2 样：[b:快]，给人看的结果要[b:短]。', en: '[b:quick], with [b:concise outputs]', draw: { a: tile(14, 108, 150, 76, '一句话：\n付款最常出错', 'b', W), at: label(89, 214, '✓', 'ok', BIG), ...each('s', seq(4), i => tile(220 - i * 8, 58 + i * 8, 126, 118, i === 3 ? '300 页资料' : '', 'dim', W)), bt: label(268, 226, '✕', 'bad', BIG) } },
    { say: '第 3 样：[l:量得多]。事先不知道会看出什么。', en: 'nobody can [l:predict] which **insights** will **emerge**', draw: { ...each('k', seq(12), i => tile(14 + (i % 4) * 85, 70 + Math.floor(i / 3.999) * 54, 77, 46, ['几行代码', '几个错', '改了几次', '谁改的', '几点出错', '哪一页慢', '几个人用', '用哪一页', '等了多久', '测了几次', '几天修好', '几条要求'][i], i === 4 ? 'l' : 'dim', W)), t: label(180, 258, '原来，看出门道的是这一个', 'l', { ...BIG, wait: 400 }) } },
    { say: '第 4 样：[ok:能互动]，让人自己翻、自己找。', en: '[ok:interactive]: users can [ok:explore]', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 104, 96, 72, ['点“出错”', '点“付款”', '12 点\n最多'][i], i === 2 ? 'ok' : '', { ...W, wait: i * 300 })), ...each('g', seq(2), i => arrow(113 + i * 118, 140, 129 + i * 118, 140, 'ok', { wait: i * 300 })), t: label(180, 214, '一层一层，自己往下找', 'ok', BIG) } },
    { say: '别混：[l:量]的要多，[b:给人看的结果]要短。', en: '[l:many measurements], [b:concise outputs]', draw: { ...pair('量：要多', '给人看：要短', 'l', 'b'), ...each('a', seq(12), i => tile(20 + (i % 3) * 49, 50 + Math.floor(i / 3) * 49, 44, 42, '', 'l', { wait: i * 40 })), b: tile(200, 112, 138, 68, '付款最常出错', 'b', { ...W, wait: 500 }) } },
    { say: '看词认。分析工具要有这 4 样。', en: 'match the **words**', draw: cue([['managers', '好用', 'easy to use', 'a'], ['concise', '快，结果短', 'quick and concise', 'b'], ['predict insights', '量得多', 'many measurements', 'l'], ['explore', '能互动', 'interactive', 'ok']]) },
  ],
  after: 5, at: { 'q24.0': 0, 'q24.1': 2 },
};

// ---- 软件分析学，现在到哪了 ----
export const n25 = {
  cover: [1, '6 40 346 218'],
  frames: [
    { say: '软件分析学[bad:还不成熟]。效果怎样，现在说[bad:太早]。', en: 'still [bad:immature], [bad:too early] to judge', draw: { l: arrow(14, 160, 350, 160, 'dim'), d: disc(80, 160, 10, '', 'bad'), dt: label(80, 196, '现在在这里', 'bad', BIG), a: tile(20, 92, 120, 46, '还不成熟', 'bad', W), e: disc(284, 160, 10, '', 'dim'), et: label(284, 196, '以后', 'dim', BIG), b: tile(224, 92, 120, 46, '效果好不好？', 'dim', { ...DASH, wait: 300 }) } },
    { say: '现在知道的，多半来自[a:大公司]的数据。', en: 'data from [a:large companies]', draw: { ...each('a', seq(3), i => tile(14, 48 + i * 56, 130, 46, `大公司 ${'ABC'[i]}`, 'a', W)), ...each('g', seq(3), i => arrow(150, 71 + i * 56, 204, [118, 133, 148][i], 'a')), s: tile(14, 216, 130, 36, '小公司', 'dim', DASH), b: tile(212, 98, 134, 70, '现在知道的东西', 'a', { ...W, wait: 300 }) } },
    { say: '那是[a:软件产品]的数据。[b:定制软件]行不行，不清楚。', en: '[b:custom software]: still [b:unclear]', draw: { ...pair('软件产品', '定制软件', 'a', 'b'), a0: tile(22, 58, 138, 70, '做好一个\n卖给很多人', '', W), a1: tile(22, 150, 138, 70, '有数据 ✓', 'a', W), b0: tile(200, 58, 138, 70, '专门给 Siti\n的食堂做', '', W), b1: tile(200, 150, 138, 70, '行不行？\n不清楚', 'b', { ...DASH, wait: 300 }) } },
    { say: '[l:小公司]多半不会[l:花钱]去收数据。', en: '[l:small companies] are unlikely to [l:invest]', draw: { b: box(60, 40, 240, 210, '小公司的钱，花在哪', 'l'), ...each('k', seq(3), i => tile(78, 74 + i * 56, 204, 46, ['写程序 ✓', '测试 ✓', '收数据：先不花'][i], i === 2 ? 'l' : '', i === 2 ? { ...DASH, wait: 300 } : W)) } },
    { say: '看到“已经证明很有效”，[bad:不要选]。', en: '**immature**, **too early**', draw: vote([['还不成熟，说不准\nstill immature', true], ['已经证明很有效\nproved to work well', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 4, at: { 'q25.0': 4, 'q25.1': 3 },
};
