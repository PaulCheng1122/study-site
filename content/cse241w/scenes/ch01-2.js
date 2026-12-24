// 第 1 章 ②：道德、几个案例
import { box, tile, text, label, arrow, line, disc, each } from '../../../assets/draw.js';
import { W, BIG, seq, cue, pair, versus, item, vote } from './parts.js';
const DASH = { cls: 'word dash' };

// ---- 道德不只是守法 ----
export const n01 = {
  cover: [2, '6 30 348 236'],
  frames: [
    { say: 'Raj 技术很好。可是[bad:光有技术]，不够。', en: 'not only [bad:technical skills]', draw: { u: disc(54, 148, 40, 'Raj', ''), g: arrow(100, 148, 140, 148, 'dim'), a: tile(148, 60, 190, 52, '会写代码 ✓', 'ok', BIG), b: tile(148, 124, 190, 52, '会设计 ✓', 'ok', BIG), c: tile(148, 188, 190, 52, '还要有？', 'dim', { ...DASH, wait: 400 }) } },
    { say: '责任比技术[a:更宽]：还要对别人负责。', en: '[a:wider responsibilities]', draw: { p: box(14, 34, 332, 222, '责任', 'a'), a: tile(100, 104, 160, 80, '把技术用好', '', BIG), ...each('k', seq(4), i => tile([28, 212, 28, 212][i], [66, 66, 200, 200][i], 120, 32, ['说真话', '保护用户', '不害人', '对同事公平'][i], 'a', { ...W, wait: i * 200 })) } },
    { say: '[ok:道德]比[b:守法]更多：守法只是里面的一块。', en: 'ethics is [ok:more than] upholding the law', draw: { p: box(30, 36, 300, 220, '道德', 'ok'), a: tile(50, 76, 260, 54, '守法', 'b', BIG), b: tile(50, 146, 260, 46, '没有法律管，也做对的事', 'ok', { ...W, wait: 200 }), c: tile(50, 200, 260, 46, '错了，自己先说出来', 'ok', { ...W, wait: 400 }) } },
    { say: '例子：法律没说要提醒。Raj 发现会多扣钱，还是[ok:马上告诉 Siti]。', en: 'do what is [ok:morally correct]', draw: { a: disc(56, 110, 38, 'Raj', 'ok'), b: disc(304, 110, 38, 'Siti', ''), g: arrow(100, 110, 260, 110, 'ok'), t: label(180, 92, '有时会多扣钱', 'ok', BIG), n: tile(70, 190, 220, 50, '法律没有规定要说', 'dim', W) } },
    { say: '[l:诚实、负责任]，才会被当成专业人员[l:尊重]。', en: '[l:honest] → [l:respected as professionals]', draw: { a: tile(14, 60, 140, 60, '诚实\nhonest', 'l', W), b: tile(14, 176, 140, 60, '负责任\nresponsible', 'l', W), ga: arrow(160, 90, 216, 132, 'l'), gb: arrow(160, 206, 216, 164, 'l'), c: tile(224, 108, 122, 80, '被尊重\nrespected', 'l', { ...W, wait: 400 }) } },
    { say: '别选成“升职”，也别选成“守法就够了”。', en: '[ok:respected], not promoted', draw: vote([['被当成专业人员尊重\nrespected', true], ['早点升经理\npromoted', false], ['守法就够了\nobeying the law is enough', false]]) },
  ],
  after: 2, at: { 'q01.0': 2, 'q01.1': 5, q02: 4 },
};

// ---- 职业责任的 4 个问题 ----
export const n02 = {
  cover: [4, '6 26 348 246'],
  frames: [
    { say: '[a:保密]：客户的事不说出去。[a:没签协议]，也一样。', en: '[a:confidentiality]: **even without** a formal agreement', draw: { a: disc(50, 100, 36, 'Siti', ''), g: arrow(92, 100, 146, 100, 'dim'), t: label(118, 82, '秘密', 'a'), b: disc(188, 100, 36, 'Wei', 'a'), ga: arrow(230, 100, 268, 100, 'bad'), x: label(248, 82, '✕', 'bad', BIG), c: disc(310, 100, 34, '朋友', 'dim'), n: tile(70, 190, 220, 50, '没签协议，也不能说', 'a', BIG) } },
    { say: '[b:能力]：不[bad:夸大]自己会什么。做不来的，不要明知还接。', en: '[b:competence]: do not [bad:misrepresent] your level', draw: { t0: text(14, 72, 'Raj 真的会', '', BIG), a: tile(14, 88, 120, 44, '做菜单', '', BIG), t1: text(14, 172, 'Raj 说自己会', 'bad', BIG), b: tile(14, 188, 120, 44, '做菜单', '', BIG), c: tile(140, 188, 200, 44, '付款安全，很熟', 'bad', { ...W, wait: 400 }), x: label(318, 172, '✕', 'bad', BIG) } },
    { say: '[l:知识产权]：别人的图、代码，[bad:不能直接拿来用]。', en: '[l:intellectual property]: **patents, copyright**', draw: { a: box(14, 56, 130, 180, '别家公司', 'l'), a0: tile(28, 92, 102, 56, '图标', 'l', BIG), a1: tile(28, 160, 102, 56, '代码', 'l', BIG), g: arrow(150, 148, 206, 148, 'bad'), x: label(178, 128, '✕', 'bad', BIG), b: box(214, 56, 132, 180, '点餐系统', ''), b0: tile(228, 112, 104, 68, '要先得到\n同意', 'ok', { ...W, wait: 400 }) } },
    { say: '[bad:滥用电脑]：小到上班玩游戏，大到[bad:传病毒]。', en: '[bad:computer misuse]: from games to **viruses**', draw: { l: arrow(20, 200, 340, 200, 'bad'), ...each('k', seq(3), i => tile(14 + i * 114, 120, 104, 60, ['上班玩\n游戏', '偷看别人\n的文件', '传病毒'][i], ['dim', 'b', 'bad'][i], { ...W, wait: i * 250 })), t0: label(66, 228, '比较小', 'dim', BIG), t1: label(294, 228, '非常严重', 'bad', BIG) } },
    { say: '合起来 4 个问题。', en: 'four **issues of professional responsibility**', draw: { ...item(0, '不说出去', 'confidentiality', 'a'), ...item(1, '有没有本事', 'competence', 'b'), ...item(2, '别人的专利、版权', 'intellectual property rights', 'l'), ...item(3, '不乱动别人的电脑', 'computer misuse', 'bad') } },
    { say: '两个 c 开头的，别看混。', en: '[a:confidentiality] vs [b:competence]', draw: { ...pair('confidentiality', 'competence', 'a', 'b', { y: 50, h: 190 }), a: tile(24, 96, 134, 56, '嘴巴紧不紧', 'a', BIG), at: label(91, 192, '不说出去', '', BIG), b: tile(202, 96, 134, 56, '有没有本事', 'b', BIG), bt: label(269, 192, '不夸大', '', BIG) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['secret,\nno agreement', '保密', 'confidentiality', 'a'], ['skill level', '能力', 'competence', 'b'], ['copyright,\npatents', '知识产权', 'intellectual property', 'l'], ["other people's\ncomputers", '滥用电脑', 'computer misuse', 'bad']]) },
  ],
  after: 4, at: { 'q03.0': 1, 'q03.1': 0, 'q03.2': 2, 'q03.3': 3, q04: 0, q16: 1 },
};

// ===== 下面是应会的图 =====

// ---- ACM/IEEE 道德守则 ----
export const n03 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '两个[a:专业学会]，一起写了一份道德守则。', en: '[a:professional societies]: ACM and IEEE', draw: { a: tile(14, 60, 110, 60, 'ACM', 'a', W), b: tile(14, 176, 110, 60, 'IEEE', 'a', W), ga: arrow(130, 90, 176, 128, 'a'), gb: arrow(130, 206, 176, 168, 'a'), c: box(184, 60, 162, 176, '道德守则', 'l'), ...each('k', seq(4), i => tile(196 + (i % 2) * 72, 94 + Math.floor(i / 2) * 64, 66, 54, `原则\n${i * 2 + 1}、${i * 2 + 2}`, 'l', { ...W, wait: 300 + i * 150 })) } },
    { say: '会员[a:加入的时候]，就要签。', en: 'members [a:sign up] when they join', draw: { u: disc(56, 148, 40, 'Raj', ''), g: arrow(102, 148, 150, 148, 'dim'), p: box(158, 70, 100, 156, '守则', 'l'), s: tile(168, 170, 80, 40, 'Raj ✓', 'a', { ...W, wait: 400 }), ga: arrow(264, 148, 288, 148, 'ok'), v: label(322, 154, '会员', 'ok', { ...BIG, wait: 600 }) } },
    { say: '管的不只是写代码的人，[b:学生也算]。', en: 'practitioners, managers, educators, [b:students]', draw: { p: tile(130, 116, 100, 64, '守则', 'l', BIG), ...each('k', seq(4), i => tile([14, 236, 14, 236][i], [44, 44, 206, 206][i], 110, 48, ['工程师', '经理', '老师', '学生'][i], i === 3 ? 'b' : '', { ...BIG, wait: i * 150 })), ...each('g', seq(4), i => line([110, 250, 110, 250][i], [94, 94, 204, 204][i], [146, 214, 146, 214][i], [114, 114, 182, 182][i], 'dim')) } },
    { say: '为什么要有？工程师能[ok:做好事]，也能[bad:害人]。', en: '[ok:do good] or [bad:cause harm]', draw: { u: disc(60, 148, 42, 'Raj', ''), ga: arrow(106, 130, 168, 92, 'ok'), gb: arrow(106, 166, 168, 204, 'bad'), a: tile(176, 62, 170, 56, '看病更快', 'ok', BIG), b: tile(176, 178, 170, 56, '偷走大家的资料', 'bad', W) } },
    { say: '[l:短版]讲大目标，[a:完整版]有例子和细节。两样都要。', en: '[l:short version]: aspirations; [a:full version]: details', draw: { ...pair('短版', '完整版', 'l', 'a', { y: 40, h: 212 }), a: tile(24, 84, 134, 60, '为大家好', 'l', BIG), at: label(91, 196, '只有它：空话', 'dim', BIG), ...each('k', seq(3), i => tile(202, 76 + i * 36, 134, 30, ['例子一', '例子二', '细节'][i], 'a', W)), bt: label(269, 220, '只有它：太死板', 'dim', BIG) } },
    { say: '谁要遵守？别选带 [bad:only] 的。', en: 'the **whole profession**', draw: vote([['工程师、经理、老师、学生\nand also students', true], ['只有写代码的人\nonly programmers', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 5, at: { 'q05.0': 5, 'q05.1': 3 },
};

// ---- 8 条原则：前 4 条 ----
export const n04 = {
  cover: [1, '6 28 348 234'],
  frames: [
    { say: '第 1 条，[ok:公众]：做的事，要对大家好。', en: '[ok:public]: the **public interest**', draw: { s: tile(120, 40, 120, 56, '点餐系统', '', BIG), ...each('g', seq(5), i => line(180, 98, 44 + i * 68, 168, 'ok')), ...each('u', seq(5), i => disc(44 + i * 68, 192, 24, '', 'ok', { wait: i * 100 })), t: label(180, 248, '所有会用到它的人', 'ok', BIG) } },
    { say: '第 2 条，[a:客户和雇主]：为他们好，但[bad:不能害公众]。', en: '[a:client and employer], **consistent with** the public interest', draw: { p: box(14, 34, 332, 222, '公众利益', 'ok'), a: tile(40, 84, 130, 56, 'Siti：客户', 'a', W), b: tile(190, 84, 130, 56, '公司：雇主', 'a', W), t: label(180, 190, '在这个框里面，为他们好', '', BIG) } },
    { say: '第 3 条，[l:产品]：达到尽量[l:高的专业标准]。', en: '[l:product]: the **highest professional standards**', draw: { l: line(20, 96, 340, 96, 'l'), t: text(24, 80, '专业标准', 'l', BIG), a: tile(50, 170, 110, 70, '能用就行', 'bad', BIG), b: tile(200, 96, 110, 144, '测过、\n写清楚', 'l', { ...W, from: { y: 170, h: 70 } }), x: label(105, 156, '✕', 'bad', BIG) } },
    { say: '第 4 条，[b:判断]：正直、独立，[b:不被人左右]。', en: '[b:judgment]: **integrity and independence**', draw: { a: disc(54, 120, 38, '经理', ''), g: arrow(98, 120, 218, 120, 'bad'), t: label(158, 102, '说它没问题', 'bad', BIG), b: disc(264, 120, 38, 'Wei', 'b'), c: tile(158, 190, 188, 50, '我测过，会算错钱', 'b', { ...W, wait: 400 }) } },
    { say: '老板的要求会伤到大家时，[ok:公众在前]。', en: 'the [ok:public interest] comes first', draw: { ...each('k', seq(2), i => tile(60, 70 + i * 84, 240, 62, ['1  公众利益\npublic interest', '2  客户和雇主\nclient and employer'][i], ['ok', 'a'][i], W)), g: arrow(320, 214, 320, 76, 'ok'), t: label(180, 252, '两个冲突，听上面的', 'ok', BIG) } },
    { say: '前 4 条放一起。', en: 'principles **1–4**', draw: { ...item(0, '公众', 'public', 'ok'), ...item(1, '客户和雇主', 'client and employer', 'a'), ...item(2, '产品', 'product', 'l'), ...item(3, '判断', 'judgment', 'b') } },
  ],
  after: 5, at: { 'q06.0': 4, 'q06.1': 3 },
};

// ---- 8 条原则：后 4 条 ----
export const n05 = {
  cover: [2, '6 40 348 214'],
  frames: [
    { say: '第 5 条，[a:管理]：当经理的，用[a:有道德的办法]管。', en: '[a:management]: an **ethical approach**', draw: { u: disc(56, 148, 40, '经理', 'a'), ...each('g', seq(2), i => arrow(102, 148, 150, 104 + i * 88, 'dim')), a: tile(158, 76, 150, 56, '说真的进度', 'ok', BIG), b: tile(158, 164, 150, 56, '逼人藏起错误', 'dim', BIG), m: label(330, 109, '✓', 'ok', BIG), x: label(330, 197, '✕', 'bad', BIG) } },
    { say: '第 6 条，[b:专业]：维护[b:这一行的名声]。', en: '[b:profession]: **integrity and reputation**', draw: { a: disc(54, 148, 38, 'Raj', ''), g: arrow(98, 148, 146, 148, 'b'), p: box(154, 56, 192, 184, '所有软件工程师', 'b'), ...each('u', seq(8), i => disc(184 + (i % 4) * 44, 118 + Math.floor(i / 4) * 52, 17, '', 'b', { wait: i * 60 })), t: label(250, 222, '一个人做坏，大家丢脸', 'b') } },
    { say: '第 7 条，[ok:同事]：[ok:公平]，还要[ok:支持]他们。', en: '[ok:colleagues]: be **fair** and **support** them', draw: { a: disc(70, 148, 42, 'Raj', ''), b: disc(290, 148, 42, 'Wei', 'ok'), g: arrow(118, 130, 242, 130, 'ok'), t: label(180, 112, '这块是你做的', 'ok', BIG), ga: arrow(118, 170, 242, 170, 'ok'), t2: label(180, 200, '不会的，我教你', 'ok', BIG) } },
    { say: '第 8 条，[l:自己]：[l:一辈子学习]。', en: '[l:self]: **lifelong learning**', draw: { l: arrow(20, 220, 344, 220, 'l'), ...each('k', seq(4), i => tile(20 + i * 80, 168 - i * 34, 72, 44, ['二十岁', '三十岁', '四十岁', '五十岁'][i], 'l', { ...W, wait: i * 200 })), ...each('v', seq(4), i => line(56 + i * 80, 214 - i * 34, 56 + i * 80, 218, 'dim')), t: label(180, 250, '每年都学新的', 'l', BIG) } },
    { say: '[b:profession] 是这一行，[a:product] 是做出来的东西。', en: '[b:profession] vs [a:product]', draw: { ...pair('profession', 'product', 'b', 'a', { y: 50, h: 190 }), a: tile(24, 96, 134, 56, '这一行', 'b', BIG), at: label(91, 192, '讲名声', '', BIG), b: tile(202, 96, 134, 56, '点餐系统', 'a', BIG), bt: label(269, 192, '讲标准', '', BIG) } },
    { say: '看词认是哪一条。', en: 'match the **words**', draw: cue([['ethical approach', '管理', 'management', 'a'], ['reputation', '专业', 'profession', 'b'], ['fair, support', '同事', 'colleagues', 'ok'], ['lifelong learning', '自己', 'self', 'l']]) },
  ],
  after: 5, at: { 'q07.0': 3, 'q07.1': 5, q08: 3 },
};

// ---- 道德上的两难 ----
export const n06 = {
  cover: [1, '6 40 348 214'],
  frames: [
    { say: '两难：两边都有理由，[l:没有简单的答案]。', en: 'an ethical [l:dilemma]', draw: { u: disc(180, 80, 38, 'Raj', 'l'), ga: arrow(152, 110, 104, 164, 'dim'), gb: arrow(208, 110, 256, 164, 'dim'), a: tile(14, 172, 150, 56, '说出来，会丢工作', 'a', W), b: tile(196, 172, 150, 56, '不说，会有人受伤', 'b', W) } },
    { say: '例子一：你在原则上，[a:不同意高层的政策]。', en: 'you **disagree** with [a:senior management]', draw: { a: tile(100, 40, 160, 56, '高层的政策', 'a', BIG), u: disc(180, 200, 42, 'Raj', ''), g: arrow(180, 154, 180, 104, 'bad'), x: label(214, 136, '不同意', 'bad', BIG) } },
    { say: '例子二：会伤人的系统，[bad:没测完就发布]。', en: 'released [bad:before testing is finished]', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 100, 96, 60, ['写代码', '测试', '发布'][i], ['', 'dim', 'bad'][i], { cls: i === 1 ? 'word dash' : 'big' })), g: arrow(113, 130, 129, 130, 'dim'), gb: arrow(231, 130, 247, 130, 'bad'), t: label(180, 206, '才测了一半', 'bad', BIG) } },
    { say: '例子三：要不要去做[b:武器]，或者[b:核]系统？', en: '[b:weapons] or [b:nuclear] systems', draw: { u: disc(60, 148, 42, 'Raj', ''), ...each('g', seq(2), i => arrow(108, 148, 168, 100 + i * 96, 'dim')), ...each('k', seq(2), i => tile(176, 68 + i * 96, 160, 60, ['做武器的系统', '做核系统'][i], 'b', { ...BIG, wait: i * 200 })) } },
    { say: '选技术、改进度，都[bad:不是]道德两难。', en: 'ethics, not a **technical** choice', draw: vote([['没测完就发布会伤人的系统\nsafety-critical', true], ['选哪种编程语言\nprogramming language', false], ['客户要改进度\nschedule', false]]) },
  ],
  after: 4, at: { 'q09.0': 2 },
};

// ---- 4 个案例，4 种系统 ----
export const n07 = {
  cover: [4, '4 22 352 256'],
  frames: [
    { say: '[a:胰岛素泵]：软件装在设备里，是[a:嵌入式系统]。', en: '[a:insulin pump] → **embedded system**', draw: { p: box(70, 50, 220, 190, '戴在身上的泵', ''), s: tile(100, 100, 160, 64, '软件', 'a', BIG), t: label(180, 208, '控制小泵打胰岛素', 'a', BIG) } },
    { say: '[b:Mentcare]：存心理病人的资料，是[b:病人信息系统]。', en: '[b:Mentcare] → **patient information system**', draw: { p: box(70, 50, 220, 190, 'Mentcare', 'b'), ...each('k', seq(3), i => tile(88, 86 + i * 48, 184, 40, ['病人甲：看过 3 次', '病人乙：换了药', '病人丙：下周再来'][i], '', { ...W, wait: i * 200 })) } },
    { say: '[ok:荒野气象站]：收集天气数据，是[ok:数据采集系统]。', en: '[ok:weather station] → **data collection system**', draw: { ...each('k', seq(4), i => disc(46 + i * 88, 80, 30, ['温度', '雨', '风', '阳光'][i], 'ok', { wait: i * 120 })), ...each('g', seq(4), i => arrow(46 + i * 88, 114, 120 + i * 40, 164, 'dim')), s: tile(100, 172, 160, 60, '荒野气象站', 'ok', BIG) } },
    { say: '[l:iLearn]：学校用的[l:数字学习环境]。', en: '[l:iLearn] → a **digital learning environment**', draw: { p: box(50, 44, 260, 206, 'iLearn', 'l'), ...each('k', seq(4), i => tile(68 + (i % 2) * 116, 82 + Math.floor(i / 2) * 80, 108, 66, ['交作业', '电邮', '看视频', '小游戏'][i], '', { ...BIG, wait: i * 150 })) } },
    { say: '看名字，想它是[l:哪一种]系统。', en: 'four **case studies**', draw: cue([['insulin pump', '嵌入式系统', 'embedded system', 'a'], ['Mentcare', '病人信息系统', 'patient information', 'b'], ['weather station', '数据采集系统', 'data collection', 'ok'], ['iLearn', '帮助学习的系统', 'supports learning', 'l']]) },
    { say: '胰岛素泵也有传感器。可是它还会[a:控制]，所以是嵌入式。', en: 'it [a:controls] the pump', draw: { ...pair('气象站', '胰岛素泵', 'ok', 'a', { y: 40, h: 212 }), a: tile(24, 78, 134, 44, '量风速', '', BIG), ga: arrow(91, 126, 91, 146, 'dim'), a1: tile(24, 152, 134, 44, '送出去', 'ok', BIG), at: label(91, 228, '只收集', 'ok', BIG), b: tile(202, 78, 134, 44, '量血糖', '', BIG), gb: arrow(269, 126, 269, 146, 'dim'), b1: tile(202, 152, 134, 44, '打胰岛素', 'a', BIG), bt: label(269, 228, '还会控制', 'a', BIG) } },
  ],
  after: 4, at: { 'q10.0': 2, 'q10.1': 5 },
};

// ---- 胰岛素泵做什么 ----
const PUMP = [['量血糖', 'sensor'], ['算要多少', 'calculate'], ['给小泵发信号', 'signals'], ['打进去', 'deliver the dose']];
export const n08 = {
  cover: [0, '6 26 348 246'],
  frames: [
    { say: '胰岛素泵 4 步：[a:量]、[a:算]、[a:发信号]、[a:打进去]。', en: '**sensor** → **calculate** → **signals** → **dose**', draw: { ...each('k', seq(4), i => tile(40, 32 + i * 62, 150, 48, PUMP[i][0], 'a', { ...BIG, wait: i * 200 })), ...each('g', seq(3), i => arrow(115, 81 + i * 62, 115, 92 + i * 62, 'dim')), ...each('t', seq(4), i => text(208, 56 + i * 62, PUMP[i][1], 'a')) } },
    { say: '算的时候，看血糖[b:变得多快]。', en: 'the [b:rate of change] of blood sugar', draw: { x: line(40, 240, 340, 240, 'dim'), y: line(40, 240, 40, 40, 'dim'), yt: text(48, 52, '血糖', 'dim'), l: line(44, 180, 330, 160, ''), lt: label(290, 184, '变得慢，少打', '', BIG), m: line(44, 180, 220, 60, 'b'), mt: label(262, 70, '变得快，多打', 'b', BIG) } },
    { say: '血糖太[bad:低]，马上有危险；太[b:高]，伤的是长期。', en: '[bad:low]: coma, death; [b:high]: long-term damage', draw: { ...pair('太低', '太高', 'bad', 'b', { y: 40, h: 210 }), ...each('a', seq(2), i => tile(24, 82 + i * 66, 134, 54, ['昏迷', '死亡'][i], 'bad', BIG)), ...each('b', seq(2), i => tile(202, 82 + i * 66, 134, 54, ['伤眼睛', '伤肾'][i], 'b', BIG)), at: label(91, 230, '马上', 'bad', BIG), bt: label(269, 230, '过很久', 'b', BIG) } },
    { say: '出错会伤人，所以它是[bad:安全攸关]的系统。', en: '[bad:safety-critical system]', draw: { a: tile(100, 40, 160, 54, '剂量算错', 'bad', BIG), g: arrow(180, 98, 180, 128, 'bad'), b: tile(100, 136, 160, 54, '人会受伤', 'bad', { ...BIG, wait: 300 }), t: label(180, 236, 'safety-critical', 'bad') } },
    { say: '最要紧的两条：要用时[ok:能用]，量[ok:要对]。', en: '[ok:available] when needed, the [ok:correct amount]', draw: { a: tile(30, 70, 300, 64, '要用的时候，一定能用\navailable', 'ok', W), b: tile(30, 164, 300, 64, '打进去的量，一定要对\ncorrect amount', 'ok', { ...W, wait: 300 }) } },
  ],
  after: 0, at: { 'q11.0': 1, 'q11.1': 3 },
};

// ---- Mentcare 怎么搭起来 ----
export const n11 = {
  cover: [1, '6 26 348 246'],
  frames: [
    { say: 'Mentcare 给[a:诊所]用，存心理病人的资料。', en: 'for use in [a:clinics]', draw: { ...each('c', seq(3), i => box(14 + i * 114, 70, 104, 140, ['诊所一', '诊所二', '诊所三'][i], 'a')), ...each('k', seq(3), i => tile(26 + i * 114, 116, 80, 60, 'Mentcare', '', W)) } },
    { say: '一层一层连过去：电脑、[b:网络]、服务器、[l:数据库]。', en: 'client → [b:network] → server → [l:patient database]', draw: { ...each('c', seq(3), i => tile(30 + i * 104, 26, 92, 40, '诊所电脑', 'a', W)), ...each('g', seq(3), i => arrow(76 + i * 104, 68, 76 + i * 104, 84, 'dim')), n: tile(30, 90, 300, 36, '网络  network', 'b', W), ga: arrow(180, 128, 180, 144, 'dim'), s: tile(90, 150, 180, 40, '服务器  server', '', W), gb: arrow(180, 192, 180, 208, 'dim'), d: tile(60, 214, 240, 46, '病人数据库\npatient database', 'l', W) } },
    { say: '资料都在[l:一个集中的数据库]。', en: 'a [l:centralized database]', draw: { d: tile(110, 104, 140, 84, '一个数据库', 'l', BIG), ...each('c', seq(4), i => tile([14, 250, 14, 250][i], [40, 40, 206, 206][i], 96, 46, ['诊所一', '诊所二', '诊所三', '社区中心'][i], 'a', W)), ...each('g', seq(4), i => arrow([100, 260, 100, 260][i], [88, 88, 204, 204][i], [130, 230, 130, 230][i], [102, 102, 190, 190][i], 'dim')) } },
    { say: '[bad:没有安全网络]的地方，先用下载好的[ok:本地副本]。', en: 'no secure network → [ok:local copies]', draw: { d: tile(14, 104, 110, 84, '数据库', 'l', BIG), g: line(130, 146, 214, 146, 'dim'), x: label(172, 134, '✕ 断网', 'bad', BIG), p: box(222, 56, 124, 184, '村里的电脑', ''), k: tile(234, 104, 100, 84, '病人资料\n（副本）', 'ok', W), t: label(284, 222, '照样能用', 'ok', BIG) } },
    { say: '记两种情况。', en: '**connected** or **disconnected**', draw: cue([['有安全网络', '用集中的数据库', 'centralized database', 'l'], ['断网的时候', '用本地的副本', 'local copies', 'ok']]) },
  ],
  after: 4, at: { 'q12.0': 3, 'q12.1': 2 },
};

// ---- 隐私和安全 ----
export const n13 = {
  cover: [4, '6 40 348 214'],
  frames: [
    { say: '[a:隐私]：资料只有两种人能看。', en: '[a:privacy]: **authorised staff** and the **patient**', draw: { p: tile(130, 40, 100, 56, '病历', 'a', BIG), ...each('g', seq(3), i => arrow([140, 180, 220][i], 100, [70, 180, 290][i], 146, ['ok', 'ok', 'bad'][i])), ...each('u', seq(3), i => tile([14, 128, 242][i], 154, 104, 56, ['有权限的\n医护', '病人自己', '别的人'][i], ['ok', 'ok', 'bad'][i], W)), ...each('m', seq(3), i => label([66, 180, 294][i], 240, ['✓', '✓', '✕'][i], ['ok', 'ok', 'bad'][i], BIG)) } },
    { say: '[b:安全]：病人可能伤到自己或别人，系统要[b:提醒医护]。', en: '[b:safety]: the system should **warn** staff', draw: { a: tile(14, 112, 100, 72, 'Mentcare', '', W), g: arrow(120, 148, 220, 148, 'b'), t: label(170, 130, '请注意', 'b', BIG), u: disc(270, 148, 44, '医生', 'b') } },
    { say: '系统开不了，药可能开错。这也是[b:安全]问题。', en: 'it must be [b:available] when needed', draw: { ...each('k', seq(3), i => tile(14 + i * 118, 112, 96, 72, ['系统\n开不了', '查不到\n用什么药', '开错药'][i], ['', '', 'bad'][i], { ...W, wait: i * 300 })), ...each('g', seq(2), i => arrow(113 + i * 118, 148, 129 + i * 118, 148, 'bad')), t: label(294, 220, '人受伤', 'bad', BIG) } },
    { say: '怎么分：[a:谁能看]，还是[b:会不会伤人]。', en: '[a:privacy] vs [b:safety]', draw: { ...pair('privacy', 'safety', 'a', 'b', { y: 50, h: 190 }), a: tile(24, 96, 134, 60, '资料给谁看', 'a', BIG), at: label(91, 196, '怕泄露', '', BIG), b: tile(202, 96, 134, 60, '人会不会受伤', 'b', W), bt: label(269, 196, '怕出事', '', BIG) } },
    { say: '看词认。', en: 'match the **words**', draw: cue([['who can see', '隐私', 'privacy', 'a'], ['warn, harm', '安全', 'safety', 'b'], ['not available', '还是安全', 'safety', 'b']]) },
  ],
  after: 3, at: { 'q13.0': 0, 'q13.1': 2, q17: 0 },
};

// ---- 荒野气象站：3 个系统 ----
export const n14 = {
  cover: [3, '6 40 348 220'],
  frames: [
    { say: '第一个，[ok:气象站系统]：在野外[ok:收集]数据，再送出去。', en: '[ok:weather station]: collects and **transmits**', draw: { ...each('k', seq(3), i => disc(44, 74 + i * 74, 28, ['温度', '雨', '风'][i], 'ok', { wait: i * 150 })), ...each('g', seq(3), i => arrow(78, 74 + i * 74, 122, 128 + i * 20, 'dim')), s: tile(130, 108, 110, 80, '气象站', 'ok', BIG), ga: arrow(246, 148, 300, 148, 'ok'), t: label(320, 154, '送走', 'ok', BIG) } },
    { say: '第二个，[a:数据管理和存档]：收[a:所有站]的数据，分析、保存。', en: '[a:data management and archiving]', draw: { ...each('k', seq(4), i => tile(14, 44 + i * 54, 90, 42, `气象站 ${i + 1}`, 'ok', { ...W, wait: i * 100 })), ...each('g', seq(4), i => arrow(110, 65 + i * 54, 180, 112 + i * 24, 'dim')), p: box(188, 64, 158, 168, '数据管理', 'a'), ...each('v', seq(3), i => tile(202, 98 + i * 42, 130, 34, ['处理', '分析', '存档'][i], 'a', { ...W, wait: 400 + i * 150 })) } },
    { say: '第三个，[b:维护系统]：用卫星联系，看机器[b:好不好]。', en: '[b:station maintenance]: by **satellite**, monitors the **health**', draw: { a: tile(14, 178, 120, 60, '维护系统', 'b', BIG), s: disc(180, 66, 34, '卫星', ''), ga: arrow(86, 172, 146, 92, 'b'), gb: arrow(214, 92, 274, 172, 'b'), c: tile(226, 178, 120, 60, '气象站', 'ok', BIG), t: label(180, 262, '电池没电了，要去修', 'b', BIG) } },
    { say: '三个系统连在一起。', en: 'three **systems**', draw: { a: tile(14, 60, 140, 64, '气象站\nweather station', 'ok', W), l1: line(154, 92, 206, 92, ''), b: tile(206, 60, 140, 64, '数据管理和存档\ndata management', 'a', W), l2: line(84, 124, 84, 184, ''), c: tile(14, 184, 140, 64, '维护\nmaintenance', 'b', W) } },
    { say: '这里的 [b:health] 说的是[b:机器]，不是人。', en: 'the [b:health] of the **stations**', draw: vote([['机器的状况好不好\nhealth of the stations', true], ['病人的健康\nhealth of a patient', false]], { y: 84, gap: 80, h: 56 }) },
  ],
  after: 3, at: { 'q14.0': 2, 'q14.1': 1 },
};

// ---- 集成的服务，独立的服务 ----
export const n18 = {
  cover: [0, '6 40 348 214'],
  frames: [
    { say: '[a:集成的服务]有 [a:API]，两个服务[a:直接说话]。', en: '[a:integrated]: they talk through an **API**', draw: { a: tile(14, 108, 110, 80, '交作业', '', BIG), b: tile(236, 108, 110, 80, '日历', '', BIG), g: arrow(130, 136, 230, 136, 'a'), ga: arrow(230, 164, 130, 164, 'a'), t: label(180, 118, 'API', 'a', W), t2: label(180, 220, '交作业的日子，自动写进日历', 'a', BIG) } },
    { say: '[b:独立的服务]只有浏览器界面，要自己[b:复制粘贴]。', en: '[b:independent]: **copy and paste**', draw: { a: tile(14, 108, 100, 80, '交作业', '', BIG), u: disc(180, 148, 38, 'Aina', 'b'), b: tile(246, 108, 100, 80, '日历', '', BIG), g: arrow(118, 148, 138, 148, 'b'), ga: arrow(222, 148, 242, 148, 'b'), t: label(180, 222, '自己抄过去', 'b', BIG) } },
    { say: '独立的，还可能要[b:再登录一次]。', en: 'may need to [b:log in again]', draw: { ...each('k', seq(2), i => box(14 + i * 176, 60, 156, 170, ['交作业', '日历'][i], '')), ...each('v', seq(2), i => tile(28 + i * 176, 100, 128, 44, '用户名', 'dim', BIG)), ...each('w', seq(2), i => tile(28 + i * 176, 156, 128, 44, ['登录', '又要登录'][i], 'b', { ...BIG, wait: i * 400 })) } },
    { say: '两种放在一起看。', en: '[a:integrated] vs [b:independent]', draw: versus('集成', '独立', [['有没有 API', '有', '没有', 'a', 'b'], ['怎么交换', '直接', '复制粘贴', 'a', 'b'], ['再登录吗', '不用', '可能要', 'a', 'b']], { w: 100, top: 74, h: 52 }) },
    { say: '看词认。', en: 'match the **words**', draw: cue([['API, directly', '集成的服务', 'integrated', 'a'], ['copy and paste', '独立的服务', 'independent', 'b']]) },
  ],
  after: 3, at: { 'q15.0': 0, 'q15.1': 1 },
};
