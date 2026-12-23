// 第 10 章 ②：管人和团队。例子：Raj 和 Wei 一组，给食堂做点餐系统，Siti 是食堂经理
import { box, tile, text, label, arrow, line, disc, poly, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue } from './parts.js';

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
