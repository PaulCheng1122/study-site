// 第 10 章 ②：管人和团队。例子：Raj 和 Wei 一组，给食堂做点餐系统，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, vote } from './parts.js';

// ---- 管人要做到的 4 点 ----
export const n02 = {
  cover: [2, '4 40 352 210'],
  frames: [
    { say: '[a:一致]：做得一样好，待遇也差不多。[bad:不偏心]。', en: '[a:Consistency]: no **favourites**, no **discrimination**', draw: { a: disc(80, 80, 30, 'Raj', 'a'), b: disc(80, 190, 30, 'Wei', 'a'), g0: arrow(116, 80, 156, 80, 'dim'), g1: arrow(116, 190, 156, 190, 'dim'), a1: tile(164, 58, 130, 44, '按时交 → 有奖金', 'a', W), b1: tile(164, 168, 130, 44, '按时交 → 有奖金', 'a', W), e: label(229, 140, '一样 ✓', 'ok', BIG) } },
    { say: '[b:尊重]：每个人会的[b:不一样]，都有机会出力。', en: '[b:Respect]: **different skills**, a chance to contribute', draw: { a: disc(50, 70, 28, 'Raj', 'b'), b: disc(50, 144, 28, 'Wei', 'b'), c: disc(50, 218, 28, '新人', 'b'), ...each('g', seq(3), i => arrow(84, 70 + i * 74, 116, 70 + i * 74, 'dim')), ...each('s', seq(3), i => tile(122, 50 + i * 74, 90, 40, ['会写代码', '会画界面', '会问客户'][i], 'b', W)), ...each('h', seq(3), i => arrow(218, 70 + i * 74, 250, 122 + i * 22, 'dim')), p: tile(256, 98, 94, 92, '点餐系统\n都有份', 'ok', W) } },
    { say: '[l:包容]：让[l:所有人]参与，他们的意见都考虑到。', en: '[l:Inclusion]: **involve** everyone, consider their **views**', draw: { t: tile(120, 124, 120, 44, '开会：先做哪个？', 'l', W), a: disc(60, 84, 28, 'Raj', 'l'), b: disc(300, 84, 28, 'Wei', 'l'), c: disc(60, 208, 28, '新人', 'l'), d: disc(300, 208, 28, '测试', 'l'), g0: arrow(86, 98, 118, 122, 'l'), g1: arrow(274, 98, 242, 122, 'l'), g2: arrow(86, 194, 118, 170, 'l'), g3: arrow(274, 194, 242, 170, 'l') } },
    { say: '[ok:诚实]：顺的说，[bad:不顺]的也照实说。', en: '[ok:Honesty]: also share what is **going badly**', draw: { b: box(60, 50, 240, 180, '今天的情况', ''), r0: tile(76, 82, 208, 38, '✓ 点餐做好了', 'ok', W), r1: tile(76, 130, 208, 38, '✓ 菜单做好了', 'ok', W), r2: tile(76, 178, 208, 38, '✕ 付款卡住了，要多一周', 'bad', W) } },
    { say: '最容易混：说[b:会的不一样]，还是说[l:听意见]？', en: '[b:different skills] or [l:views]?', draw: { a: tile(14, 74, 152, 56, '“每个人的本事不同，\n都用得上”', 'b', W), at: label(90, 164, '尊重', 'b', BIG), ae: label(90, 184, 'respect', 'b'), l: line(180, 56, 180, 200, 'dim'), b: tile(194, 74, 152, 56, '“你怎么看？\n大家都说说”', 'l', W), bt: label(270, 164, '包容', 'l', BIG), be: label(270, 184, 'inclusion', 'l') } },
    { say: '四点，看词认。', en: 'match the **words** to the factor', draw: cue([['no favourites', '一致', 'consistency', 'a'], ['different skills', '尊重', 'respect', 'b'], ['consider\ntheir views', '包容', 'inclusion', 'l'], ['also what is\ngoing badly', '诚实', 'honesty', 'ok']], { w: 124 }) },
  ],
  after: 5, at: { 'q02.0': 0, 'q02.1': 3, 'q02.2': 2, q03: 1 },
};

// ---- 需求 5 层 ----
const NEED = [['生理', 'physiological', 'a', '工位舒服、休息够'], ['安全', 'safety', 'b', '工作稳定、领导稳定'], ['社交', 'social', 'l', '团队友好、有沟通'], ['尊重', 'esteem', 'a', '做得好，有人夸'], ['自我实现', 'self-realization', 'ok', '培训、有挑战的活']];
const half = i => 100 - i * 14; // 第 i 层下边的一半宽
const layer = (i, tone) => ({ [`y${i}`]: poly(110, 226 - i * 48, [[-half(i) + 14, 0], [half(i) - 14, 0], [half(i), 44], [-half(i), 44]], tone), [`z${i}`]: label(110, 253 - i * 48, NEED[i][0], tone, BIG) });
const pyramid = (n, on) => Object.assign({}, ...seq(n).map(i => layer(i, on === null || on === i ? NEED[i][2] : 'dim')));
const level = i => ({ ...each('y', seq(5), k => layer(k, 'dim')[`y${k}`]), ...pyramid(i + 1, i), e: text(222, 246 - i * 48, NEED[i][1], NEED[i][2]), d: text(222, 264 - i * 48, NEED[i][3], '') });
export const n05 = {
  cover: [5, '6 24 212 256'],
  frames: [
    { say: '最下面是[a:生理]：工位舒服，休息够，设备合适。', en: '[a:physiological]: comfortable **workspace**, enough rest', draw: level(0) },
    { say: '往上是[b:安全]：工作稳定，不怕突然没工作。', en: '[b:safety]: **job security**, stable leadership', draw: level(1) },
    { say: '安全的上面一层，是[l:社交]：团队友好，有话能说。', en: '[l:social]: a friendly **team culture**', draw: level(2) },
    { say: '再往上是[a:尊重]：做得好，有人夸。', en: '[a:esteem]: **praise** for achievements', draw: level(3) },
    { say: '最上面是[ok:自我实现]：培训，有挑战的活，职业发展。', en: '[ok:self-realization]: **training**, **career development**', draw: level(4) },
    { say: '从下往上：生理、安全、社交、尊重、自我实现。', en: 'the **human needs hierarchy**', draw: { ...pyramid(5, null), ...each('e', seq(5), i => text(222, 253 - i * 48, NEED[i][1], NEED[i][2])) } },
    { say: '这里的[b:安全]，问的是工作稳不稳，[bad:不是]会不会受伤。', en: '[b:safety] = **job security**', draw: { ...pyramid(5, 1), a: text(222, 196, '✓ 工作稳不稳', 'ok', BIG), b: text(222, 226, '✕ 会不会受伤', 'bad', BIG) } },
  ],
  after: 5, at: { 'q06.0': 4, 'q06.1': 2, q07: 1 },
};

// ---- 3 种人，3 种动力 ----
const three = on => each('u', seq(3), i => disc(64 + i * 116, 96, 34, ['Raj', 'Wei', 'Siti'][i], on === null || on === i ? ['a', 'b', 'l'][i] : 'dim'));
export const n07 = {
  cover: [2, '0 50 360 180'],
  frames: [
    { say: '三个人都很努力。问一句：[l:为了什么]？', en: 'what **motivates** them?', draw: { ...three(null), ...each('q', seq(3), i => tile(18 + i * 116, 156, 92, 52, ['？', '？', '？'][i], 'dim', BIG)), ...each('g', seq(3), i => arrow(64 + i * 116, 152, 64 + i * 116, 134, 'dim')) } },
    { say: 'Raj 喜欢[a:这个活]本身。解开一道难题就高兴。', en: '[a:Task-oriented]: **motivated by the work**', draw: { u: disc(66, 140, 38, 'Raj', 'a'), g: arrow(168, 140, 110, 140, 'a'), w: tile(174, 104, 160, 72, '难题解开了！', 'a', BIG), t: label(254, 202, '工作本身', 'a') } },
    { say: 'Wei 喜欢[b:和同事一起]。大家都在，就有劲。', en: '[b:Interaction-oriented]: the **co-workers**', draw: { u: disc(66, 140, 38, 'Wei', 'b'), g: arrow(168, 140, 110, 140, 'b'), r: box(174, 78, 172, 124, '同事', 'b'), ...each('c', seq(3), i => disc(208 + i * 52, 146, 22, '', 'b')) } },
    { say: 'Siti 想要[l:个人成功]。工作只是一架梯子。', en: '[l:Self-oriented]: work is a **means to an end**', draw: { u: disc(66, 184, 38, 'Siti', 'l'), ...each('s', seq(4), i => tile(124 + i * 46, 190 - i * 34, 46, 34 + i * 34, '', 'dim')), st: label(216, 246, '工作', 'dim', BIG), e: tile(250, 34, 96, 44, '升职、出名', 'l', W), g: arrow(120, 160, 244, 66, 'l') } },
    { say: '只看 5 层需求，说得[bad:太简单]。所以还要看是哪种人。', en: 'the hierarchy is an **over-simplification**', draw: { ...each('y', seq(5), i => tile(20 + i * 12, 206 - i * 34, 140 - i * 24, 30, '', 'dim')), t0: label(90, 258, '5 层需求', 'dim', BIG), p: label(188, 146, '+', '', BIG), a: disc(242, 90, 26, '活', 'a'), b: disc(310, 90, 26, '人', 'b'), c: disc(276, 156, 26, '自己', 'l'), t1: label(276, 218, '为了哪一样？', 'l', BIG) } },
    { say: '都很努力，看[l:为了什么]。', en: 'match the **words** to the type', draw: cue([['the work itself', '看重任务', 'task-oriented', 'a'], ['co-workers', '看重来往', 'interaction-oriented', 'b'], ['success and\nrecognition', '看重自己', 'self-oriented', 'l']], { w: 124 }) },
  ],
  after: 5, at: { 'q10.0': 3, 'q10.1': 2, 'q10.2': 1 },
};

// ---- 团结的团队 4 个好处 ----
const crew = (x, y, tone) => ({ c0: disc(x, y - 34, 24, 'Raj', tone), c1: disc(x - 40, y + 32, 24, 'Wei', tone), c2: disc(x + 40, y + 32, 24, '新人', tone) });
export const n11 = {
  cover: [0, '20 40 320 200'],
  frames: [
    { say: '团结的团队里，大家觉得[ok:团队]比个人重要。', en: 'the [ok:group] is more important', draw: { r: disc(110, 140, 86, '', 'ok'), ...crew(110, 140, 'ok'), t: label(110, 248, '团队', 'ok', BIG), g: text(212, 148, '>', '', { cls: 'big' }), o: disc(290, 140, 26, 'Raj', 'dim'), ot: label(290, 248, '个人', 'dim', BIG) } },
    { say: '好处 1：[a:质量标准]是组员自己定的。', en: 'the group **develops** its own [a:quality standards]', draw: { ...crew(74, 140, 'a'), g: arrow(146, 140, 180, 140, 'a'), b: box(188, 66, 158, 148, '我们的标准', 'a'), ...each('s', seq(3), i => tile(200, 94 + i * 38, 134, 30, ['代码要有人看过', '名字要看得懂', '改完一定要测'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '好处 2：[b:互相学]。懂彼此的活，就不会不敢碰。', en: 'they [b:learn] each other\'s work', draw: { a: disc(80, 100, 34, 'Raj', 'b'), b: disc(280, 100, 34, 'Wei', 'b'), g0: arrow(120, 88, 238, 88, 'b'), g1: arrow(240, 114, 122, 114, 'b'), t0: label(180, 76, '付款怎么写', 'b'), t1: label(180, 136, '菜单怎么写', 'b'), u: tile(26, 180, 108, 44, '菜单也敢改了', 'ok', W), v: tile(226, 180, 108, 44, '付款也敢改了', 'ok', W) } },
    { say: '好处 3：[l:知识共享]。Wei 走了，活还[l:接得上]。', en: '[l:knowledge is shared]: **continuity**', draw: { b: box(16, 50, 220, 176, '组里', 'l'), a: disc(74, 118, 30, 'Raj', 'l'), c: disc(176, 118, 30, '新人', 'l'), k0: tile(34, 168, 80, 40, '懂付款 ✓', 'l', W), k1: tile(136, 168, 80, 40, '懂付款 ✓', 'l', W), w: disc(310, 118, 30, 'Wei', 'dim'), g: arrow(240, 118, 274, 118, 'dim'), wt: label(310, 172, '走了', 'dim', BIG) } },
    { say: '好处 4：[ok:不断改进]。不管谁写的，看到问题就一起改。', en: '[ok:continual improvement]: fix problems **collectively**', draw: { c: tile(116, 40, 128, 62, 'Wei 写的代码\n有个 bug', 'bad', W), a: disc(80, 180, 30, 'Raj', 'ok'), b: disc(180, 200, 30, 'Wei', 'ok'), d: disc(280, 180, 30, '新人', 'ok'), g0: arrow(98, 154, 138, 108, 'ok'), g1: arrow(180, 166, 180, 108, 'ok'), g2: arrow(262, 154, 222, 108, 'ok') } },
    { say: '有人走了也接得上，靠的是[l:知识共享]，[bad:不是]文档多。', en: 'because [l:knowledge is shared]', draw: { a: tile(110, 40, 140, 46, '有人走了，也接得上', '', W), g0: arrow(150, 90, 98, 140, 'l'), g1: arrow(210, 90, 262, 140, 'dim'), b: tile(24, 146, 136, 52, '大家都懂 ✓', 'l', BIG), c: tile(200, 146, 136, 52, '文档写得多 ✕', 'dim', W) } },
    { say: '四个好处，看词认。', en: 'match the **words** to the benefit', draw: cue([['set by the\nmembers', '自己定标准', 'quality standards', 'a'], ["each other's\nwork", '互相学', 'learn from each other', 'b'], ['a member leaves', '知识共享', 'knowledge is shared', 'l'], ['whoever wrote\nthe code', '不断改进', 'continual improvement', 'ok']], { w: 128 }) },
  ],
  after: 6, at: { 'q14.0': 3, 'q14.1': 4, 'q14.2': 0 },
};

// ---- 团队好不好，看 3 样 ----
const JOB = ['谈客户', '写代码', '测试', '写文档'];
const ties = tone => ({ l0: line(76, 104, 154, 104, tone), l1: line(64, 122, 102, 176, tone), l2: line(166, 122, 128, 176, tone), a: disc(56, 104, 26, 'Raj', tone), b: disc(174, 104, 26, 'Wei', tone), c: disc(115, 196, 26, '测试', tone) });
export const n12 = {
  cover: [0, '4 34 352 200'],
  frames: [
    { say: '团队好不好，看 3 样：[a:人]、[b:组织]、[l:沟通]。', en: '[a:people], [b:organization], [l:communications]', draw: { ...each('t', seq(3), i => tile(8 + i * 118, 42, 108, 62, ['人\npeople', '组织\norganization', '沟通\ncommunications'][i], ['a', 'b', 'l'][i], W)), ...each('g', seq(3), i => arrow(62 + i * 118, 108, 146 + i * 34, 168, 'dim')), r: tile(100, 174, 160, 50, '团队好不好', 'ok', BIG) } },
    { say: '第 1 样，[a:人]：什么活都有人会，不能只有写代码的。', en: '[a:people]: a **mix**, because the work is **diverse**', draw: { t0: text(20, 60, '齐了 ✓', 'ok', BIG), ...each('a', seq(4), i => tile(16 + i * 84, 74, 76, 46, JOB[i], 'a', W)), t1: text(20, 164, '缺人 ✕', 'bad', BIG), ...each('b', seq(4), i => tile(16 + i * 84, 178, 76, 46, i === 1 ? '4 个人\n写代码' : `${JOB[i]}\n没人会`, i === 1 ? 'dim' : 'bad', W)) } },
    { say: '第 2 样，[b:组织]：让每个人做自己[b:最拿手]的。', en: '[b:organization]: use the **best of their abilities**', draw: { a: disc(56, 90, 30, 'Raj', 'b'), b: disc(56, 190, 30, 'Wei', 'b'), g0: arrow(92, 90, 124, 90, 'b'), g1: arrow(92, 190, 124, 190, 'b'), s0: tile(130, 68, 90, 44, '写代码最快', 'b', W), s1: tile(130, 168, 90, 44, '界面画得好', 'b', W), h0: arrow(226, 90, 256, 126, 'dim'), h1: arrow(226, 190, 256, 154, 'dim'), d: tile(262, 112, 88, 56, '按时做完 ✓', 'ok', W) } },
    { say: '第 3 样，[l:沟通]：组里要说得通，技术和管理的都要。', en: '[l:communications]: **technical and managerial**', draw: { ...ties('l'), t0: tile(226, 84, 120, 42, '技术：接口怎么写', 'l', W), t1: tile(226, 154, 120, 42, '管理：哪天交', 'l', W) } },
    { say: '别漏了[b:外面的人]：客户、老板，也要说得通。', en: 'also with other [b:stakeholders]', draw: { r: box(16, 44, 198, 192, '组里', 'l'), ...ties('l'), s: disc(306, 104, 32, 'Siti', 'b'), m: disc(306, 196, 32, '老板', 'b'), g0: arrow(218, 120, 268, 108, 'b'), g1: arrow(218, 176, 268, 190, 'b'), t: label(306, 60, '外面', 'b', BIG) } },
    { say: '三样，看词认。', en: 'match the **words** to the factor', draw: cue([['a mix of\nskills', '组里的人', 'people in the group', 'a'], ['best of their\nabilities', '怎么组织', 'group organization', 'b'], ['with other\nstakeholders', '沟通', 'communications', 'l']], { w: 124 }) },
  ],
  after: 5, at: { 'q15.0': 0, 'q15.1': 1 },
};

// ---- 影响沟通的 5 样 ----
const web = (p, cx, cy, r, n, tone, dot = 11) => { const P = seq(n).map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))]; }), L = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) L.push([i, j]); return { ...each(`${p}w`, seq(L.length), k => line(...P[L[k][0]], ...P[L[k][1]], tone)), ...each(`${p}d`, seq(n), i => disc(...P[i], dot, '', tone)) }; };
export const n19 = {
  cover: [0, '10 40 340 180'],
  frames: [
    { say: '第 1 样，[a:人数]。人越多，要说的线越多，越[bad:难]沟通。', en: '[a:Group size]: a larger group, **harder**', draw: { ...web('s', 90, 130, 56, 3, 'ok'), ...web('b', 262, 130, 76, 7, 'bad'), t0: label(90, 238, '3 个人：3 条线', 'ok'), t1: label(262, 238, '7 个人：21 条线', 'bad') } },
    { say: '第 2 样，[b:结构]。[ok:不拘形式]的，比一层层往上报的好。', en: '[b:Group structure]: **informal** > **hierarchical**', draw: { ...web('s', 86, 130, 54, 4, 'ok'), t0: label(86, 234, '不拘形式 ✓', 'ok', BIG), h: line(180, 50, 180, 240, 'dim'), k0: line(270, 76, 230, 130, 'dim'), k1: line(270, 76, 310, 130, 'dim'), k2: line(230, 130, 210, 184, 'dim'), k3: line(230, 130, 250, 184, 'dim'), k4: line(310, 130, 330, 184, 'dim'), k5: line(310, 130, 290, 184, 'dim'), ...each('n', seq(7), i => disc([270, 230, 310, 210, 250, 290, 330][i], [76, 130, 130, 184, 184, 184, 184][i], 11, '', 'bad')), t1: label(270, 234, '一层一层 ✕', 'bad', BIG) } },
    { say: '第 3 样，[l:成员]。[ok:性格不同]、有男有女的，沟通更好。', en: '[l:Group composition]: a **mixed** group', draw: { a: box(16, 66, 152, 120, '混合', 'ok'), ...each('a', seq(4), i => disc(54 + (i % 2) * 76, 112 + (i >> 1) * 46, 19, ['男', '女', '女', '男'][i], ['a', 'b', 'l', 'ok'][i])), at: label(92, 214, '更好 ✓', 'ok', BIG), b: box(192, 66, 152, 120, '都一样', 'dim'), ...each('b', seq(4), i => disc(230 + (i % 2) * 76, 112 + (i >> 1) * 46, 19, '男', 'dim')), bt: label(268, 214, '差一些', 'dim', BIG) } },
    { say: '第 4 样，[a:工作的地方]。地方安排得好，大家更愿意聊。', en: '[a:Physical work environment]', draw: { a: box(16, 66, 152, 120, '一人一间', 'dim'), l0: line(92, 90, 92, 186, 'dim'), l1: line(16, 138, 168, 138, 'dim'), ...each('a', seq(4), i => disc(54 + (i % 2) * 76, 114 + (i >> 1) * 48, 14, '', 'dim')), b: box(192, 66, 152, 120, '有张大桌子', 'a'), k: tile(238, 114, 60, 34, '桌子', '', W), ...each('b', seq(4), i => disc([224, 312, 250, 286][i], [131, 131, 166, 166][i], 13, '', 'a')), bt: label(268, 214, '更愿意聊 ✓', 'a', BIG) } },
    { say: '第 5 样，[b:沟通渠道]。用会议系统，不在一起也能谈。', en: '[b:Communication channels]: **conferencing systems**', draw: { a: disc(52, 130, 32, 'Raj', 'b'), g0: arrow(90, 130, 122, 130, 'b'), m: tile(128, 96, 104, 68, '会议系统', 'b', BIG), g1: arrow(270, 130, 238, 130, 'b'), b: disc(308, 130, 32, 'Wei', 'b'), t0: label(52, 186, '在家', 'dim'), t1: label(308, 186, '在学校', 'dim') } },
    { say: '方向别看反：[bad:人多]更难，[bad:分层]更差。', en: 'small, informal, mixed → **best**', draw: { b: box(14, 50, 158, 190, '沟通好', 'ok'), ...each('g', seq(3), i => tile(28, 82 + i * 50, 130, 40, ['人少', '不拘形式', '有男有女、性格不同'][i], 'ok', W)), c: box(188, 50, 158, 190, '沟通差', 'bad'), ...each('h', seq(3), i => tile(202, 82 + i * 50, 130, 40, ['人多', '一层一层', '都是同一种人'][i], 'bad', W)) } },
    { say: '五样，看词认。', en: 'five **factors**', draw: cue([['larger, harder', '人数', 'group size', 'a'], ['informal', '结构', 'group structure', 'b'], ['personality types,\nmixed', '成员', 'group composition', 'l'], ['workplace\norganisation', '工作的地方', 'work environment', 'a'], ['conferencing\nsystems', '沟通渠道', 'communication channels', 'b']], { w: 132 }) },
  ],
  after: 6, at: { 'q22.0': 0, 'q22.1': 5, 'q22.2': 4 },
};

// ===== 下面是应会的图 =====
// ---- 管人，为什么要紧 ----
export const n01 = {
  cover: [0, '6 40 348 200'],
  frames: [
    { say: '公司有很多东西，最重要的资产是[a:人]。', en: 'people: the most important [a:assets]', draw: { ...each('k', seq(3), i => tile(12, 62 + i * 58, 92, 44, ['电脑', '办公室', '钱'][i], 'dim', W)), b: box(124, 46, 224, 188, '人', 'a'), ...each('u', seq(3), i => disc([180, 292, 236][i], [116, 116, 190][i], 32, ['Raj', 'Wei', 'Aina'][i], 'a', { wait: i * 200 })) } },
    { say: '经理一天的活，说到底都是[b:和人打交道]。', en: '[b:people-oriented] tasks', draw: { m: disc(180, 146, 36, '经理', 'b'), ...each('k', seq(4), i => tile([10, 240, 10, 240][i], [60, 60, 188, 188][i], 110, 46, ['分活给 Raj', '听 Wei 的想法', '夸一夸 Aina', '和 Siti 谈'][i], 'b', { ...W, wait: i * 200 })), ...each('g', seq(4), i => arrow([150, 210, 150, 210][i], [124, 124, 168, 168][i], [124, 236, 124, 236][i], [104, 104, 190, 190][i], 'dim')) } },
    { say: '不懂人，就[bad:管不成]。', en: 'without **some understanding of people** → [bad:fail]', draw: { m: disc(52, 146, 34, '经理', ''), k0: tile(104, 74, 150, 46, '“Wei 怎么不说话？”', '', W), k1: tile(104, 172, 150, 46, '“不知道，不管了”', 'bad', { ...W, wait: 250 }), g: arrow(180, 124, 180, 166, 'dim'), g1: arrow(260, 194, 282, 170, 'bad'), x: disc(314, 146, 32, '管不成', 'bad', { wait: 450 }) } },
    { say: '人管得差，项目就容易[bad:失败]。', en: '[bad:poor people management] → **project failure**', draw: { ...each('k', seq(3), i => tile(10 + i * 120, 116, 100, 62, ['人管得差', '大家没劲', '项目失败'][i], i === 1 ? '' : 'bad', { ...W, wait: i * 300 })), ...each('g', seq(2), i => arrow(114 + i * 120, 147, 126 + i * 120, 147, 'bad', { wait: 150 + i * 300 })) } },
    { say: '它是[l:一个]重要的原因，别的原因也有。', en: 'an important [l:contributor]', draw: { ...each('k', seq(3), i => tile(14, 58 + i * 64, 136, 48, ['人管得差', '钱不够', '时间估少了'][i], i ? 'dim' : 'l', W)), ...each('g', seq(3), i => arrow(156, 82 + i * 64, 218, [126, 146, 166][i], i ? 'dim' : 'l')), f: tile(226, 108, 120, 76, '项目失败', 'bad', BIG) } },
    { say: '看到“[bad:唯一]的原因”，就要怀疑。', en: 'a [ok:contributor], not **the only cause**', draw: vote([['一个重要的原因\nan important contributor', true], ['唯一的原因\nthe only cause', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5,
};

// ---- 激励是什么 ----
const setup = (t, more) => ({ m: disc(38, 146, 28, '经理', ''), g0: arrow(68, 132, 96, 108, t), g1: arrow(68, 160, 96, 184, t), k0: tile(104, 74, 112, 60, '工作\n活分得清楚', t, W), k1: tile(104, 160, 112, 60, '工作环境\n座位安静', t, W), ...more });
export const n03 = {
  cover: [1, '6 60 348 176'],
  frames: [
    { say: '[a:激励]：把[a:工作]和[a:工作环境]安排好。', en: 'organize the [a:work] and the **working environment**', draw: setup('a') },
    { say: '这样，人就[ok:愿意好好干]。', en: '[ok:encouraged] to work **effectively**', draw: setup('dim', { g2: arrow(222, 104, 262, 128, 'ok'), g3: arrow(222, 190, 262, 164, 'ok'), u: disc(302, 146, 36, 'Wei', 'ok', { wait: 250 }), t: label(302, 210, '“我来做！”', 'ok', { ...BIG, wait: 350 }) }) },
    { say: '没有动力，对手上的活就[bad:没兴趣]。', en: '[bad:not interested] in their work', draw: { u: disc(60, 146, 38, 'Wei', 'dim'), g: arrow(104, 146, 136, 146, 'dim'), k: tile(144, 116, 100, 60, '付款那块', '', W), t: label(300, 151, '“随便吧”', 'bad', { ...BIG, wait: 250 }) } },
    { say: '干得[bad:慢]，也更容易[bad:出错]。', en: '[bad:work slowly], [bad:make mistakes]', draw: { h0: label(170, 56, '几天做完', '', BIG), h1: label(310, 56, '几个错', '', BIG), t0: text(8, 109, '有动力', 'ok', BIG), t1: text(8, 187, '没动力', 'bad', BIG), a0: tile(78, 82, 70, 44, '3 天', 'ok', W), b0: tile(78, 160, 180, 44, '8 天', 'bad', { ...W, from: { x: 78, y: 160 }, wait: 200 }), a1: disc(310, 104, 18, '1', 'ok'), b1: disc(310, 182, 26, '6', 'bad', { wait: 400 }) } },
    { say: '团队的[l:大目标]，也不会去出力。', en: 'little contribution to the [l:broader goals]', draw: { g: tile(50, 48, 260, 52, '大目标：食堂按时用上系统', 'l', W), ...each('u', seq(3), i => disc(74 + i * 106, 196, 32, ['Raj', 'Aina', 'Wei'][i], i < 2 ? 'ok' : 'dim')), ...each('a', seq(2), i => arrow(74 + i * 106, 158, [130, 180][i], 108, 'ok')), t: label(286, 142, '不出力', 'bad', BIG) } },
    { say: '激励[bad:不等于]发钱。看的是工作和工作环境。', en: 'the [ok:work] and its [ok:environment]', draw: vote([['安排好工作和工作环境', true], ['只管发钱', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { 'q04.1': 3 },
};

// ---- 动力从 3 种需要来 ----
const WANT = [['基本需要', 'basic needs', 'a'], ['个人需要', 'personal needs', 'b'], ['社交需要', 'social needs', 'l']];
export const n04 = {
  cover: [0, '6 40 348 200'],
  frames: [
    { say: '动力从哪来？从 3 种[l:需要]来。', en: '**3** types of needs', draw: { ...each('k', seq(3), i => tile(14, 54 + i * 64, 156, 50, `${WANT[i][0]}\n${WANT[i][1]}`, WANT[i][2], W)), ...each('g', seq(3), i => arrow(176, 79 + i * 64, 240, [124, 143, 162][i], WANT[i][2])), u: disc(286, 143, 38, 'Wei', 'ok'), t: label(286, 210, '有动力', 'ok', BIG) } },
    { say: '第 1 种，[a:基本需要]：[a:吃的]、[a:睡觉]。', en: '[a:basic needs]: **food**, **sleep**', draw: { ...each('k', seq(2), i => tile(14, 74 + i * 78, 124, 52, ['吃饱了', '睡够了'][i], 'a', W)), ...each('g', seq(2), i => arrow(144, 100 + i * 78, 214, [130, 154][i], 'a')), u: disc(258, 142, 38, 'Raj', 'ok'), t: label(258, 210, '“有力气干活”', 'ok', BIG) } },
    { say: '第 2 种，[b:个人需要]：[b:被尊重]，有[b:自尊]。', en: '[b:personal needs]: **respect**, **self-esteem**', draw: { a: disc(44, 104, 30, 'Raj', ''), k0: tile(88, 80, 170, 48, '“这段写得真好”', 'b', W), g: arrow(262, 104, 284, 120, 'b'), u: disc(316, 142, 32, 'Wei', 'b'), k1: tile(88, 164, 170, 48, '“我也挺行的”', 'b', { ...W, wait: 300 }) } },
    { say: '第 3 种，[l:社交需要]：[l:被大家接受]，是组里的一员。', en: '[l:social needs]: to be **accepted**', draw: { b: box(118, 50, 230, 186, 'Raj 的小组', 'l'), a: disc(176, 122, 30, 'Raj', ''), c: disc(290, 122, 30, 'Aina', ''), u: disc(233, 184, 30, '新人', 'l', { from: { x: 52, y: 184 } }), g: arrow(30, 184, 110, 184, 'l'), t: label(62, 162, '“一起吃饭”', 'l') } },
    { say: '两个都和别人有关：[b:被尊重]，还是[l:被接受]？', en: '[b:respect] or [l:accepted]?', draw: { a: tile(14, 74, 154, 56, '“大家觉得我行”', 'b', W), g0: arrow(91, 136, 91, 160, 'b'), at: label(91, 186, '个人需要', 'b', BIG), ae: label(91, 206, 'personal', 'b'), l: line(180, 60, 180, 220, 'dim'), b: tile(192, 74, 154, 56, '“大家肯带上我”', 'l', W), g1: arrow(269, 136, 269, 160, 'l'), bt: label(269, 186, '社交需要', 'l', BIG), be: label(269, 206, 'social', 'l') } },
    { say: '三种，看词认。', en: 'match the **words** to the need', draw: cue([['food, sleep', '基本需要', 'basic needs', 'a'], ['respect,\nself-esteem', '个人需要', 'personal needs', 'b'], ['accepted', '社交需要', 'social needs', 'l']], { w: 120 }) },
  ],
  after: 5, at: { q05: 4 },
};

// ---- 软件团队里，要管上面 3 层 ----
const tower = tone => Object.assign({}, ...seq(5).map(i => layer(i, tone(i))));
export const n06 = {
  cover: [1, '6 28 210 246'],
  frames: [
    { say: '下面两层，在软件团队里[ok:一般不成问题]。', en: '**physiological**, **safety**: usually [ok:not an issue]', draw: { ...tower(i => (i < 2 ? 'ok' : 'dim')), ...each('t', seq(2), i => text(222, 253 - i * 48, ['有工位，能休息 ✓', '工作稳定 ✓'][i], 'ok', { ...BIG, wait: i * 250 })) } },
    { say: '要花心思的，是[l:上面 3 层]。', en: '**social**, **esteem**, **self-realization**', draw: { ...tower(i => (i < 2 ? 'dim' : NEED[i][2])), ...each('e', seq(3), i => text(222, 157 - i * 48, NEED[i + 2][1], NEED[i + 2][2])) } },
    { say: '[l:社交]：给[l:一起用的地方]，让大家能随便聊。', en: '[l:communal facilities], **informal communications**', draw: { t: tile(110, 118, 140, 56, '一张大桌子', 'l', BIG), ...each('u', seq(4), i => disc([58, 302, 128, 232][i], [146, 146, 78, 78][i], 28, ['Raj', 'Wei', 'Aina', '新人'][i], '')), k: tile(90, 196, 180, 40, '慢慢就信得过了', 'l', { ...W, wait: 300 }) } },
    { say: '[a:尊重]：[a:认可]成绩，给合适的[a:奖励]。', en: '[a:recognition], **appropriate rewards**', draw: { m: disc(42, 142, 30, '经理', ''), k0: tile(84, 82, 160, 46, '“付款做得漂亮”', 'a', W), k1: tile(84, 156, 160, 46, '一份小奖品', 'a', { ...W, wait: 250 }), g0: arrow(248, 105, 274, 126, 'a'), g1: arrow(248, 179, 274, 158, 'a'), u: disc(312, 142, 34, 'Raj', 'a'), t: label(300, 206, '为工作骄傲', 'ok', BIG) } },
    { say: '[ok:自我实现]：给[ok:培训]，给[ok:责任]。', en: '[ok:training], [ok:responsibility]', draw: { u: disc(44, 142, 34, 'Wei', 'ok'), g0: arrow(82, 128, 112, 108, 'ok'), g1: arrow(82, 156, 112, 178, 'ok'), k0: tile(120, 82, 104, 46, '去学测试', 'ok', W), k1: tile(120, 158, 104, 46, '带一个小组', 'ok', W), g2: arrow(228, 105, 246, 126, 'dim'), g3: arrow(228, 181, 246, 160, 'dim'), r: tile(250, 108, 102, 70, '有意义\n动力长久', 'ok', { ...W, wait: 300 }) } },
    { say: '让人当负责人，给的是[ok:责任]，算[ok:自我实现]。', en: 'more **responsibility** → [ok:self-realization]', draw: { q: tile(60, 44, 240, 44, '让 Wei 当负责人', '', W), ...vote([['自我实现\nself-realization', true], ['尊重\nesteem', false]], { y: 112, gap: 70, h: 54 }) } },
    { say: '给了什么，满足哪一层。', en: 'match the **words** to the need', draw: cue([['communal\nfacilities', '社交', 'social', 'l'], ['recognition,\nrewards', '尊重', 'esteem', 'a'], ['training,\nresponsibility', '自我实现', 'self-realization', 'ok']], { w: 126 }) },
  ],
  after: 6, at: { 'q08.0': 4, 'q08.1': 2, 'q08.2': 3, q09: 0 },
};

// ---- 这 3 种人怎么带 ----
export const n08 = {
  cover: [2, '6 40 348 200'],
  frames: [
    { say: 'Raj [a:看重任务]：任务说清楚，怎么做由 Raj 定。', en: '[a:clear tasks] and **autonomy**', draw: { m: disc(42, 146, 30, '经理', ''), k0: tile(86, 82, 172, 48, '任务：周五前做好付款', 'a', W), k1: tile(86, 160, 172, 48, '怎么做：你自己定', 'a', { ...W, wait: 250 }), g0: arrow(262, 106, 282, 126, 'a'), g1: arrow(262, 184, 282, 164, 'a'), u: disc(314, 146, 32, 'Raj', 'a') } },
    { say: '给 Raj [a:安静的时间]。做得好，[a:私下]夸一句。', en: '[a:quiet time], **private recognition**', draw: { b: box(12, 56, 170, 170, '上午：不打扰', 'a'), u: disc(97, 146, 34, 'Raj', 'a'), m: disc(314, 100, 28, '经理', ''), k: tile(204, 158, 144, 46, '“这段写得好”', 'a', { ...W, wait: 250 }), g: arrow(198, 180, 142, 162, 'a', { wait: 250 }), t: label(276, 224, '只有 Raj 听到', 'dim') } },
    { say: 'Wei [b:看重来往]：让 Wei [b:主持]，讲给大家听。', en: '[b:Scrum Master], **presenter**', draw: { u: disc(180, 88, 34, 'Wei', 'b'), k: label(180, 40, '“我来讲讲进度”', 'b', BIG), ...each('p', seq(4), i => disc(60 + i * 80, 206, 28, ['Raj', 'Aina', '新人', 'Siti'][i], '')), ...each('g', seq(4), i => arrow([152, 170, 190, 208][i], [112, 126, 126, 112][i], [76, 144, 216, 284][i], 172, 'b')) } },
    { say: '开[b:计划会]叫上 Wei，再安排[b:结对编程]。', en: '**planning meetings**, [b:pair programming]', draw: { a: box(10, 56, 164, 176, '计划会', 'b'), ...each('u', seq(3), i => disc([54, 130, 92][i], [118, 118, 186][i], 26, ['Raj', 'Aina', 'Wei'][i], i === 2 ? 'b' : '')), b: box(186, 56, 164, 176, '结对编程', 'b'), s: tile(222, 88, 92, 46, '同一台电脑', '', W), v0: disc(230, 182, 28, 'Raj', ''), v1: disc(306, 182, 28, 'Wei', 'b') } },
    { say: 'Siti [l:看重自己]：给[l:看得见的责任]，和奖励连起来。', en: '[l:visible responsibilities], linked to **rewards**', draw: { u: disc(44, 146, 34, 'Siti', 'l'), g0: arrow(82, 146, 104, 146, 'l'), k0: tile(110, 104, 120, 84, '墙上写着：\n负责人 Siti', 'l', W), g1: arrow(234, 146, 256, 146, 'l'), k1: tile(262, 104, 88, 84, '做好了\n有奖金', 'ok', { ...W, wait: 300 }) } },
    { say: '还要[ok:公平]，别让一个人压过别人。', en: '[ok:fairness]', draw: { t: label(180, 48, '开会，每个人说多久？', '', BIG), ...each('n', seq(3), i => text(20, 95 + i * 56, ['Raj', 'Wei', 'Siti'][i], ['a', 'b', 'l'][i], BIG)), ...each('k', seq(3), i => tile(76, 70 + i * 56, 200, 40, '5 分钟', ['a', 'b', 'l'][i], W)), ...each('v', seq(3), i => label(314, 95 + i * 56, '✓', 'ok', BIG)) } },
    { say: '都要夸。Raj [a:私下]夸就好，Siti 要[l:大家看得见]。', en: '[a:private] or [l:visible]?', draw: { a: box(10, 50, 164, 184, '私下夸', 'a'), a0: disc(56, 142, 28, '经理', ''), a1: disc(128, 142, 28, 'Raj', 'a'), b: box(186, 50, 164, 184, '当着大家夸', 'l'), b0: disc(268, 112, 30, 'Siti', 'l'), ...each('p', seq(3), i => disc(218 + i * 50, 194, 20, '', '')) } },
    { say: '看到什么做法，配哪种人。', en: 'match the **words** to the type', draw: cue([['quiet time', '看重任务', 'task-oriented', 'a'], ['Scrum Master', '看重来往', 'interaction-oriented', 'b'], ['visible\nresponsibilities', '看重自己', 'self-oriented', 'l']], { w: 126 }) },
  ],
  after: 7, at: { 'q11.0': 1, 'q11.1': 2 },
};

// ---- 软件是一群人做的 ----
export const n10 = {
  cover: [3, '6 48 348 190'],
  frames: [
    { say: '一个人[bad:做不完]，所以多半是[a:一群人]的活。', en: 'a [a:group activity]', draw: { l: line(190, 50, 190, 216, 'dim'), lt: label(190, 238, '4 个月后要交', '', BIG), t0: text(10, 101, '1 个人', 'bad', BIG), t1: text(10, 175, '3 个人', 'a', BIG), a: tile(70, 74, 240, 44, '8 个月', 'bad', W), b: tile(70, 148, 114, 44, '4 个月', 'a', { ...W, wait: 300 }) } },
    { say: '好的团队[ok:团结]，有[ok:团队精神]。', en: '[ok:cohesive], with **team spirit**', draw: { r: disc(110, 146, 88, '', 'dim'), ...crew(110, 146, 'ok'), k: tile(222, 116, 126, 60, '“我们一起\n把它做好”', 'ok', { ...W, wait: 250 }) } },
    { say: '想[ok:团队]成功，也想[a:自己]成功。两样都是动力。', en: "the group's success and [a:personal goals]", draw: { u: disc(56, 146, 38, 'Wei', ''), g0: arrow(98, 130, 136, 106, 'ok'), g1: arrow(98, 162, 136, 188, 'a'), k0: tile(144, 80, 166, 50, '食堂按时用上系统', 'ok', W), k1: tile(144, 164, 166, 50, '我学会做测试', 'a', W), v0: label(334, 111, '✓', 'ok', BIG), v1: label(334, 195, '✓', 'ok', BIG) } },
    { say: '大家[b:怎么互动]，很大程度决定做得好不好。', en: '[b:group interaction]: the **key determinant**', draw: { ...web('a', 90, 128, 58, 4, 'ok', 15), at: label(90, 230, '常商量：做得好', 'ok', BIG), l: line(180, 54, 180, 236, 'dim'), ...each('q', seq(4), i => disc([270, 328, 270, 212][i], [70, 128, 186, 128][i], 15, '', 'bad')), bt: label(270, 230, '不说话：做不好', 'bad', BIG) } },
    { say: '[l:选谁进组]，能选的不多。有什么人，就尽量用好。', en: '[l:limited flexibility] in **group composition**', draw: { t0: text(12, 60, '想要的', 'dim', BIG), ...each('p', seq(3), i => tile(12 + i * 114, 74, 104, 44, ['数据库高手', '测试高手', '画图高手'][i], 'dim', { cls: 'word dash' })), g: arrow(180, 126, 180, 150, 'dim'), t1: text(12, 172, '现在有的', 'l', BIG), ...each('u', seq(3), i => disc(64 + i * 114, 214, 30, ['Raj', 'Wei', '新人'][i], 'l', { wait: i * 200 })) } },
    { say: '几个说法，对应几件事。', en: 'match the **words** to the idea', draw: cue([['too big for\none person', '一群人的活', 'group activity', 'a'], ['team spirit', '团结', 'cohesive', 'ok'], ['interaction', '决定做得好不好', 'key determinant', 'b'], ['limited\nflexibility', '用好现有的人', 'group composition', 'l']], { w: 118 }) },
  ],
  after: 5, at: { 'q13.0': 0, 'q13.1': 4 },
};

// ---- 选人：理想和现实 ----
const WHY = [['预算不够', 'budget', 'a'], ['有经验的人没空', 'experience', 'b'], ['想培养员工', 'employee skills', 'ok']];
export const n13 = {
  cover: [0, '6 44 348 190'],
  frames: [
    { say: '理想的一组：[a:技术]和[b:性格]，都搭配好。', en: 'a **balance** of [a:technical skills] and [b:personalities]', draw: { a: box(10, 50, 164, 180, '技术', 'a'), ...each('k', seq(3), i => tile(26, 82 + i * 48, 132, 38, ['会写代码', '会测试', '会数据库'][i], 'a', W)), b: box(186, 50, 164, 180, '性格', 'b'), ...each('p', seq(3), i => tile(202, 82 + i * 48, 132, 38, ['看重任务', '看重来往', '看重自己'][i], 'b', W)) } },
    { say: '现实里常常[bad:没得选]。原因有 3 个。', en: 'why you often **cannot** choose', draw: { u: tile(120, 44, 120, 46, '理想的人', 'dim', { cls: 'word dash' }), ...each('g', seq(3), i => arrow([140, 180, 220][i], 95, [66, 180, 294][i], 128, 'dim')), ...each('n', seq(3), i => disc(66 + i * 114, 152, 18, `${i + 1}`, WHY[i][2])), ...each('k', seq(3), i => tile(13 + i * 114, 182, 106, 46, WHY[i][0], WHY[i][2], W)) } },
    { say: '第 1，[a:预算]不够，请不起工资高的人。', en: '[a:budget]: no **highly-paid staff**', draw: { l: line(24, 221, 336, 221, 'dim'), a: tile(60, 160, 90, 60, 'RM 3000', 'a', W), b: tile(210, 70, 90, 150, 'RM 9000', 'bad', { ...W, wait: 250 }), at: label(105, 246, '我们的预算', 'a', BIG), bt: label(255, 246, '高手的工资', 'bad', BIG) } },
    { say: '第 2，有[b:经验]的人没空，或者找不到。', en: '[b:experience]: not **available**', draw: { ...each('u', seq(3), i => disc(62 + i * 118, 116, 36, ['老张', '老李', '？'][i], i === 2 ? 'dim' : 'b')), ...each('k', seq(3), i => tile(12 + i * 118, 176, 100, 44, ['在忙别的项目', '下个月才有空', '找不到人'][i], 'bad', { ...W, wait: i * 250 })) } },
    { say: '第 3，公司想[ok:借这个项目练新人]。', en: '[ok:develop employee skills]', draw: { a: disc(50, 110, 30, 'Raj', ''), g0: arrow(84, 110, 110, 110, 'dim'), b: disc(144, 110, 30, '新人', 'ok'), t0: label(98, 178, '现在：跟着学', '', BIG), g1: arrow(186, 110, 246, 110, 'ok'), t1: label(216, 92, '3 个月', 'ok'), c: disc(292, 110, 36, '新人', 'ok', { wait: 350 }), t2: label(288, 178, '自己会做了', 'ok', { ...BIG, wait: 350 }) } },
    { say: '前两个是没办法。第 3 个，是公司[ok:自己愿意]的。', en: 'the third one is the **company’s own choice**', draw: { ...each('k', seq(3), i => tile(16, 54 + i * 66, 176, 50, `${WHY[i][0]}\n${WHY[i][1]}`, WHY[i][2], W)), ...each('g', seq(3), i => arrow(198, 79 + i * 66, 224, 79 + i * 66, 'dim')), ...each('t', seq(3), i => text(234, 84 + i * 66, ['没办法', '没办法', '自己愿意'][i], ['dim', 'dim', 'ok'][i], BIG)) } },
  ],
  after: 5, at: { q16: 4 },
};

// ---- 全是同一种人，会怎样 ----
const TRI = [[180, 92], [104, 196], [256, 196]], NM = ['Raj', 'Wei', 'Aina'];
const trio = t => each('u', seq(3), i => disc(...TRI[i], 30, NM[i], t));
export const n14 = {
  cover: [3, '40 40 280 210'],
  frames: [
    { say: '全是[a:看重任务]的人：[bad:各做各的]。', en: 'everyone [bad:does their own thing]', draw: { ...trio('a'), g0: arrow(214, 84, 262, 72, 'bad'), g1: arrow(72, 204, 34, 222, 'bad'), g2: arrow(288, 204, 326, 222, 'bad'), ...each('t', seq(3), i => label([300, 40, 320][i], [68, 246, 246][i], ['做付款', '做菜单', '做小票'][i], 'bad')) } },
    { say: '全是[l:看重自己]的人：[bad:人人想当老大]。', en: 'everyone wants to [bad:be the boss]', draw: { ...trio('l'), ...each('k', seq(3), i => tile([216, 8, 262][i], [54, 124, 124][i], [90, 90, 90][i], 34, '“听我的！”', 'bad', { ...W, wait: i * 250 })) } },
    { say: '全是[b:看重来往]的人：聊得多，[bad:做得少]。', en: '[bad:too much chatting]', draw: { ...each('u', seq(3), i => disc(60 + i * 120, 90, 30, NM[i], 'b')), ...each('k', seq(3), i => tile(14 + i * 120, 136, 92, 34, ['“昨天那部”', '“我也看了”', '“真好看”'][i], 'b', { ...W, wait: i * 200 })), t: text(14, 216, '做了多少', '', BIG), b: tile(90, 196, 240, 32, '', 'dim', W), p: tile(90, 196, 24, 32, '', 'bad', W) } },
    { say: '所以 3 种人[ok:都要有]。', en: 'a good [ok:balance]', draw: { ...each('l', seq(3), i => line(...[[162, 118, 122, 170], [198, 118, 238, 170], [136, 196, 224, 196]][i], 'ok')), ...each('u', seq(3), i => disc(...TRI[i], 32, ['任务', '来往', '自己'][i], ['a', 'b', 'l'][i])) } },
    { say: '不容易：软件工程师，[a:多半是看重任务]的。', en: 'software engineers are often [a:task-oriented]', draw: { ...each('u', seq(10), i => disc(52 + (i % 5) * 64, 92 + Math.floor(i / 5) * 70, 24, i < 7 ? '任务' : i < 9 ? '来往' : '自己', i < 7 ? 'a' : i < 9 ? 'b' : 'l')), t: label(180, 228, '比如 10 个人里，有 7 个', 'a', BIG) } },
    { say: '[b:看重来往]的人很宝贵：看得出矛盾，也能[ok:化解]。', en: '[b:detect and defuse tensions]', draw: { a: disc(56, 164, 34, 'Raj', 'bad'), b: disc(304, 164, 34, 'Aina', 'bad'), l0: line(94, 164, 140, 164, 'dim'), l1: line(220, 164, 266, 164, 'dim'), w: disc(180, 164, 36, 'Wei', 'b', { from: { x: 180, y: 60 } }), t0: label(56, 112, '“你改坏了”', 'bad'), t1: label(304, 112, '“是你写错”', 'bad'), k: tile(86, 220, 188, 38, '“我们一起看看吧”', 'ok', { ...W, wait: 400 }) } },
    { say: '最后两行是同一种人：一个说缺点，一个说优点。', en: 'the **problem**, or the **strength**?', draw: cue([['their own thing', '全是看重任务', 'task-oriented', 'a'], ['be the boss', '全是看重自己', 'self-oriented', 'l'], ['too much\nchatting', '全是看重来往', 'interaction-oriented', 'b'], ['defuse tensions', '看重来往的优点', 'interaction-oriented', 'ok']], { w: 124 }) },
  ],
  after: 6, at: { 'q17.0': 1, 'q17.1': 5, 'q17.2': 4 },
};

// ---- 小组、大项目、敏捷 ----
const TREE = [[180, 74, '经理'], [66, 146, '订单组'], [180, 146, '付款组'], [294, 146, '厨房组']];
export const n16 = {
  cover: [1, '6 38 348 206'],
  frames: [
    { say: '[a:小组]：[a:不拘形式]，没有死板的结构。', en: 'small groups: [a:informal], no **rigid** structure', draw: { ...web('s', 180, 136, 76, 4, 'a', 26), ...each('t', seq(4), i => label([180, 256, 180, 104][i], [65, 141, 217, 141][i], ['Raj', 'Wei', 'Aina', '新人'][i], 'a')) } },
    { say: '[l:大项目]：可以[l:分层]，不同的组管不同的子项目。', en: 'large projects: [l:hierarchical] structure', draw: { ...each('l', seq(3), i => line(180, 98, TREE[i + 1][0], 124, 'l')), m: tile(130, 52, 100, 46, '经理', 'l', BIG), ...each('k', seq(3), i => tile(TREE[i + 1][0] - 50, 124, 100, 44, TREE[i + 1][2], 'l', W)), ...each('v', seq(9), i => line(TREE[Math.floor(i / 3) + 1][0], 168, TREE[Math.floor(i / 3) + 1][0] - 32 + (i % 3) * 32, 200, 'dim')), ...each('d', seq(9), i => disc(TREE[Math.floor(i / 3) + 1][0] - 32 + (i % 3) * 32, 212, 12, '', '')) } },
    { say: '[ok:敏捷]：[ok:总是]不拘形式的小组。', en: 'agile: [ok:always] an informal group', draw: { ...web('s', 110, 140, 70, 5, 'ok', 18), t: label(110, 244, '敏捷小组', 'ok', BIG), k0: tile(220, 82, 126, 48, '不拘形式 ✓', 'ok', W), k1: tile(220, 156, 126, 48, '正式的分层 ✕', 'dim', W) } },
    { say: '为什么？正式的结构，会[bad:妨碍]交换信息。', en: 'formal structure [bad:inhibits] **information exchange**', draw: { t0: text(10, 52, '正式：一层一层传', 'bad', BIG), ...each('p', seq(4), i => disc(40 + i * 92, 98, 24, ['Raj', '组长', '经理', 'Wei'][i], 'bad')), ...each('g', seq(3), i => arrow(68 + i * 92, 98, 104 + i * 92, 98, 'bad', { wait: i * 400 })), t1: text(10, 170, '不拘形式：直接说', 'ok', BIG), a: disc(40, 216, 24, 'Raj', 'ok'), h: arrow(68, 216, 286, 216, 'ok'), b: disc(316, 216, 24, 'Wei', 'ok') } },
    { say: '[bad:inhibit] 是“妨碍”，不是“带来”。', en: 'to [bad:inhibit] = to make it harder', draw: vote([['妨碍交换信息', true], ['带来更多信息', false]], { y: 84, gap: 80, h: 56 }) },
    { say: '三种情况，各配什么。', en: 'match the **project** to the structure', draw: cue([['small groups', '不拘形式', 'informal', 'a'], ['large projects', '可以分层', 'hierarchical', 'l'], ['agile', '总是不拘形式', 'always informal', 'ok']], { w: 120 }) },
  ],
  after: 5, at: { 'q19.0': 3, 'q19.1': 1 },
};

// ---- 不拘形式的团队怎么运作 ----
export const n17 = {
  cover: [1, '6 40 348 200'],
  frames: [
    { say: '影响系统的决定，要[a:大家都同意]。', en: 'the group comes to a [a:consensus]', draw: { q: tile(100, 116, 160, 56, '用哪个数据库？', 'a', BIG), ...each('u', seq(4), i => disc([46, 314, 46, 314][i], [76, 76, 206, 206][i], 30, ['Raj', 'Wei', 'Aina', '小林'][i], '')), ...each('v', seq(4), i => label([92, 268, 92, 268][i], [82, 82, 212, 212][i], '✓', 'ok', { ...BIG, wait: i * 250 })) } },
    { say: '[l:组长]，是团队[l:对外的窗口]。', en: 'the leader: the [l:external interface]', draw: { b: box(12, 50, 200, 186, '团队', ''), ...each('u', seq(3), i => disc([58, 58, 122][i], [106, 184, 146][i], 26, ['Raj', 'Wei', 'Aina'][i], 'dim')), h: disc(212, 146, 32, '组长', 'l'), g: arrow(248, 138, 278, 138, 'l'), g1: arrow(278, 156, 248, 156, 'b'), s: disc(314, 146, 32, 'Siti', 'b'), t: label(314, 206, '外面的人', 'b', BIG) } },
    { say: '组长[bad:不派活]。', en: 'the leader does [bad:not allocate] work', draw: { h: disc(180, 78, 34, '组长', 'l'), ...each('u', seq(3), i => disc(64 + i * 116, 210, 30, ['Raj', 'Wei', 'Aina'][i], '')), ...each('g', seq(3), i => arrow([154, 180, 206][i], [108, 118, 108][i], [84, 180, 276][i], 174, 'dim')), ...each('x', seq(3), i => label([104, 196, 256][i], 146, '✕', 'bad', BIG)), t: text(228, 74, '“你做这个”', 'dim', BIG) } },
    { say: '活[b:一起商量]，按[b:能力和经验]来分。', en: 'according to [b:ability and experience]', draw: { ...each('u', seq(3), i => disc(44, 76 + i * 68, 28, ['Raj', 'Wei', 'Aina'][i], '')), ...each('e', seq(3), i => tile(86, 54 + i * 68, 122, 44, ['做过付款', '画过很多界面', '最会找错'][i], 'b', W)), ...each('g', seq(3), i => arrow(213, 76 + i * 68, 237, 76 + i * 68, 'b')), ...each('k', seq(3), i => tile(244, 54 + i * 68, 104, 44, ['付款', '点餐界面', '测试'][i], 'ok', { ...W, wait: i * 250 })) } },
    { say: '有个条件：组员都[ok:有经验]，都[ok:能干]。', en: 'if all are [ok:experienced and competent]', draw: { a: box(10, 56, 164, 150, '都有经验', 'ok'), ...each('u', seq(3), i => disc([54, 130, 92][i], [110, 110, 170][i], 25, ['Raj', 'Wei', 'Aina'][i], 'ok')), at: label(92, 234, '行得通 ✓', 'ok', BIG), b: box(186, 56, 164, 150, '全是新人', 'dim'), ...each('v', seq(3), i => disc([230, 306, 268][i], [110, 110, 170][i], 25, '新人', 'dim')), bt: label(268, 234, '行不通 ✕', 'bad', BIG) } },
    { say: '四件事，看词认。', en: 'match the **words** to the idea', draw: cue([['decisions', '大家都同意', 'consensus', 'a'], ['group leader', '对外的窗口', 'external interface', 'l'], ['tasks', '按能力和经验分', 'ability and experience', 'b'], ['the members', '有经验、能干', 'experienced, competent', 'ok']], { w: 118 }) },
  ],
  after: 5, at: { 'q20.0': 1, 'q20.1': 4, 'q20.2': 3 },
};
