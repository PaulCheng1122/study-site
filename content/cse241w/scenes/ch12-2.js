// 第 12 章 ②：软件质量模型和度量。例子：Raj 和 Wei 给食堂做点餐系统，Aina 是学生，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, D, seq, cue, pair, versus, item } from './parts.js';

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
