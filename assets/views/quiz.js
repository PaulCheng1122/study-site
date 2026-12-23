// 做题：一次一题，答完马上讲。
// 规矩（来自用户的复习方法，改之前先看 CLAUDE.md）：
// - 题号只写"第 N/总数 题"，作答前不显示章节和考点，不给任何提示。
// - 提交时要说是"有把握"还是"猜的"。答错、猜对都进错题本。
// - 学习模式带中文翻译；考试模式作答前只有英文，只有普通英语难词能点开看中文。
// 一道题作答前、答完后的样子在 question.js（“今天这一轮”也用）；题型在 qtypes.js：选择、判断（TRUE / FALSE / NOT GIVEN）、打字填空。
// 题目可以带材料（stimulus.js）：一篇文章，或者一段让浏览器读出来的录音。

import { h, shuffle, crumbs, empty, seg, put, pickWord, lines, progressHead, fullScreen } from '../dom.js';
import { course as loadCourse, chapterLabel, groupsOf, scene, scenesOf } from '../content.js';
import * as store from '../store.js';
import { closePop } from '../gloss.js';
import { typeOf, rightText } from '../qtypes.js';
import { hush } from '../voice.js';
import { prepare, askCard, toldCard, record } from '../question.js';
import { answerPic, thumb } from '../player.js';

const MODE = { learn: '学习', exam: '考试' };

export default async function quiz(root, [cid], query) {
  const c = await loadCourse(cid);
  crumbs([[c.zh, `#/c/${cid}`], ['做题']]);
  if (!c.questions.length) {
    root.append(empty('这门课还没有题', '内容加进来以后这里就能做。', h('a', { class: 'btn', href: `#/c/${cid}` }, '回课程页')));
    return;
  }

  const app = document.getElementById('app');
  const withQ = c.chapters.filter(ch => ch.questions.length);
  const asked = (query.get('ch') || '').split(',').filter(id => withQ.some(ch => ch.id === id)); // 从某一份点进来的
  const pick = {
    chs: new Set(asked.length ? asked : withQ.map(ch => ch.id)),
    src: ['all', 'new', 'book'].includes(query.get('src')) ? query.get('src') : 'new',
    mode: store.settings().mode,
    // 先来 10 题：一上来就是几百题，谁都不想开始。跟着文章、录音走的题不能只出一半，就全出
    count: query.get('go') || c.questions.some(q => q.passage || q.audio) ? 0 : 10,
  };
  const groups = asked.length ? [] : groupsOf(c).map(g => ({ ...g, chs: g.chs.filter(ch => ch.questions.length) })).filter(g => g.chs.length);
  const pics = await scenesOf(c, groups.filter(g => g.pic).map(g => `${cid}/${g.pic}`));

  let off = null; // 当前这一屏挂的监听，换屏时撤掉
  const screen = (...kids) => {
    if (off) { off(); off = null; }
    closePop();
    hush();
    put(root, ...kids);
  };
  const inSrc = (q, src) => src === 'all' || (src === 'new' ? !store.qrec(q.key) : store.need(q.key) > 0);
  const pool = () => c.questions.filter(q => pick.chs.has(q.ch) && inSrc(q, pick.src));

  if (query.get('go') && pool().length) start(pool()); else setup();
  return () => { if (off) off(); hush(); app.classList.remove('wide'); };

  // ---------- 开始之前 ----------
  // 不是一张设置表：一句话说清楚等一下做什么，默认就能开始，想改哪个词点哪个词
  function setup() {
    app.classList.remove('wide');
    fullScreen(false);
    const say = h('h1', { class: 'sentence' });
    const draw = () => {
      const n = Object.fromEntries(['new', 'book', 'all'].map(src => [src, c.questions.filter(q => pick.chs.has(q.ch) && inSrc(q, src)).length]));
      if (!n[pick.src]) pick.src = 'all';
      const total = n[pick.src], few = [10, 20].filter(x => x < total);
      if (!few.includes(pick.count)) pick.count = 0;
      const set = k => v => { pick[k] = v; draw(); };
      const part = (...kids) => h('span', { class: 'part' }, kids); // 一小段不拆开，手机上换行时逗号不会跑到行首
      put(say,
        part(pickWord([['new', '没做过的', null, !n.new], ['book', '错题本里的', null, !n.book], ['all', '不管做没做过']], pick.src, set('src')), '，'),
        part('来 ', few.length ? pickWord([...few.map(x => [x, `${x} 题`]), [0, '全部']], pick.count, set('count')) : h('b', null, `${total} 题`), '，'),
        part(pickWord([['learn', '带中文'], ['exam', '只有英文']], pick.mode, v => { store.setSetting('mode', v); set('mode')(v); }), '。'));
    };
    draw();
    const one = asked.length ? withQ.filter(ch => asked.includes(ch.id)) : [];
    screen(
      h('div', null,
        one.length ? h('p', { class: 'lead', style: 'margin:0 0 .4rem' }, one.map(ch => `${chapterLabel(ch)}　${ch.zh}`).join('；')) : null,
        say),
      h('div', { class: 'go' },
        h('button', { type: 'button', class: 'btn primary', onclick: () => start(pool()) }, '开始'),
        h('span', { class: 'small muted' }, '做一题讲一题，随时能停'),
        one.length && withQ.length > one.length ? h('a', { class: 'link small', href: `#/c/${cid}/quiz` }, '不只这一份，整门课都练') : null),
      groups.length > 1 ? h('section', { class: 'group' }, h('h2', null, `只练${groups.every(g => /周$/.test(g.name)) ? '一周' : groups.every(g => /章$/.test(g.name)) ? '一章' : '一份'}`), weeks()) : null,
    );
    dispatchEvent(new Event('progress'));
    scrollTo(0, 0);
  }
  // 点一周就直接开始，题数和中文照上面那句话
  function weeks() {
    const go = g => {
      const qs = src => c.questions.filter(q => g.chs.some(ch => ch.id === q.ch) && inSrc(q, src));
      start(qs(pick.src).length ? qs(pick.src) : qs('all'));
    };
    const link = (g, cls, ...kids) => h('li', null, h('a', { class: cls, href: `#/c/${cid}/quiz`, role: 'button', onclick: e => { e.preventDefault(); go(g); } }, kids));
    const name = g => g.zh || g.chs.map(ch => ch.zh).join('；');
    if (!pics.size) return h('ul', { class: 'lines' }, groups.map(g => link(g, 'line', h('span', { class: 't' }, name(g)), h('span', { class: 'r' }, g.name))));
    return h('ul', { class: 'weeks' }, groups.map(g => link(g, null, pics.has(`${cid}/${g.pic}`) ? thumb(pics.get(`${cid}/${g.pic}`)) : null, h('span', { class: 'no' }, g.name), h('b', null, name(g)))));
  }

  // ---------- 一轮题 ----------
  // 一道题可以有几种问法（variants），每次出不同的那一种
  function prep(q) { return prepare(c, q, (store.qrec(q.key)?.n || 0) % (1 + (q.variants || []).length)); }

  function start(questions) {
    // 带文章、录音的题要跟着材料的顺序走，不打乱
    const keep = questions.some(q => q.passage || q.audio);
    const list = (keep ? questions : shuffle(questions)).slice(0, pick.count || questions.length).map(prep);
    const st = { list, i: 0, mode: pick.mode, out: [] };
    let tab = 'q';      // 窄屏上现在看的是文章（stim）还是题目（q）
    let paneTop = 0;    // 文章滚到哪了，换题时保持
    let paneEl = null;

    const head = () => progressHead({
      quit: h('button', { type: 'button', class: 'quit', onclick: () => (st.out.length ? summary(st) : setup()) }, '结束'),
      pct: (st.i + (st.out.length > st.i ? 1 : 0)) / st.list.length * 100,
      where: `第 ${st.i + 1}/${st.list.length} 题`,
    });

    // 有材料：宽屏左边材料、右边题目；窄屏用按钮在"文章 / 题目"之间切换（录音一直显示）
    function page(it, stim, ...side) {
      if (paneEl && paneEl.isConnected) paneTop = paneEl.scrollTop;
      app.classList.toggle('wide', !!stim);
      fullScreen(true);
      if (!stim) { paneEl = null; return screen(head(), ...side); }
      const isPassage = it.stim.kind === 'passage';
      const box = h('div', { class: `qsplit ${isPassage ? `show-${tab}` : 'has-audio'}` }, stim.pane, h('div', { class: 'qside stack-l' }, side));
      const tabs = isPassage
        ? h('div', { class: 'split-tabs' }, seg([['stim', '看文章'], ['q', '看题目']], tab, v => { tab = v; box.className = `qsplit show-${tab}`; }))
        : null;
      screen(head(), tabs, box);
      paneEl = isPassage ? stim.pane : null;
      if (paneEl) paneEl.scrollTop = stim.target ? Math.max(0, stim.target.offsetTop - 90) : paneTop;
    }

    ask();

    function ask() {
      const it = st.list[st.i];
      const pic = it.point ? scene(c, it.point) : null; // 作答前就开始读，答完才放出来
      let sent = false;
      show(it, askCard(it, { gloss: c.gloss, learn: st.mode === 'learn', onsubmit: async r => {
        if (sent) return;
        sent = true;
        const rec = store.answer(it.q.key, record(r));
        st.out.push(r);
        const sc = await pic;
        if (root.isConnected && st.list[st.i] === it) told(r, rec, answerPic(sc, it.form, c.gloss));
      } }));
    }

    function told(r, rec, pic) {
      const last = st.i === st.list.length - 1;
      show(r.it, toldCard(r, {
        gloss: c.gloss,
        pic,
        exam: st.mode === 'exam',
        say: { ok: rec.need ? `这题还在错题本里，再有把握地答对 ${rec.need} 次就移出。` : null, guess: '放进错题本，之后再考一次。', bad: '已经放进错题本。' },
        next: () => { if (last) summary(st); else { st.i++; ask(); } },
        nextLabel: last ? '看这一轮的结果' : '下一题',
      }));
    }

    function show(it, card) {
      page(it, card.stim, ...card.side);
      if (!it.stim) scrollTo(0, 0);
      off = card.listen();
    }
  }

  // ---------- 一轮做完 ----------
  function summary(st) {
    app.classList.remove('wide');
    fullScreen(false);
    const kind = r => (r.ok ? (r.guess ? 'guess' : 'ok') : 'wrong');
    const mine = r => (typeOf(r.it.f) === 'gap' ? r.typed : r.o ? r.o.en : '');
    const n = { ok: 0, guess: 0, wrong: 0 };
    st.out.forEach(r => n[kind(r)]++);
    const again = st.out.filter(r => kind(r) !== 'ok').map(r => r.it.q);
    const lookups = st.out.reduce((s, r) => s + r.lookups, 0);
    const label = { ok: ['对', 'ok'], guess: ['猜对', 'warn'], wrong: ['错', 'bad'] };

    const text = () => [
      `【复习站做题记录】${c.code} · ${new Date().toLocaleString('zh-CN', { hour12: false })} · ${MODE[st.mode]}模式 · ${st.out.length} 题：对 ${n.ok}，猜对 ${n.guess}，错 ${n.wrong}`,
      ...st.out.map((r, i) => `${i + 1}. [${r.it.q.ch}/${r.it.q.id}${r.it.fi ? ` 变式${r.it.fi}` : ''}] ${r.ok ? (r.guess ? '猜对' : '对') : mine(r) ? '错' : '不会'}`
        + (r.ok ? '' : `｜我答的：${mine(r) || '（没答）'}｜正确：${rightText(r.it.f).en}`)
        + (r.why ? `｜我的理由：${r.why}` : '')
        + (r.lookups ? `｜查词 ${r.lookups} 次` : '')
        + (r.plays > 1 ? `｜录音听了 ${r.plays} 遍` : '')),
    ].join('\n');

    const box = h('textarea', { class: 'why-in', rows: '6', hidden: true, readonly: true });
    const copy = h('button', { type: 'button', class: 'btn', onclick: async () => {
      try { await navigator.clipboard.writeText(text()); copy.textContent = '已复制，贴给 Claude 就行'; }
      catch { box.hidden = false; box.value = text(); box.select(); }
    } }, '复制这一轮的记录');

    screen(
      h('div', null, h('h1', null, '这一轮做完了'),
        h('p', { class: 'lead' }, again.length ? '错的和猜对的都进了错题本。趁还记得，可以马上再做一遍。' : '全部有把握地答对。')),
      lines([['有把握答对', `${n.ok} 题`, 'ok'], ['猜对', `${n.guess} 题`, n.guess ? 'warn' : ''], ['答错或不会', `${n.wrong} 题`, n.wrong ? 'bad' : '']]),
      lookups && st.mode === 'exam' ? h('p', { class: 'small muted' }, `考试模式下，作答前一共查了 ${lookups} 次词。`) : null,
      h('div', { class: 'row' },
        again.length ? h('button', { type: 'button', class: 'btn primary', onclick: () => { pick.count = 0; start(again); } }, `把错的和猜的再做一遍，${again.length} 题`) : null,
        h('button', { type: 'button', class: again.length ? 'btn' : 'btn primary', onclick: setup }, '再来一轮'),
        copy),
      box,
      h('ul', { class: 'lines results' }, st.out.map((r, i) => {
        const right = rightText(r.it.f);
        return h('li', null,
          h('span', { class: `tag ${label[kind(r)][1]}` }, `${i + 1}　${label[kind(r)][0]}`),
          h('span', { class: 'en' }, r.it.f.stem.en),
          h('span', { class: 'zh small' }, `正确答案：${right.en}${right.zh ? `（${right.zh}）` : ''}`));
      })),
    );
    scrollTo(0, 0);
    dispatchEvent(new Event('progress'));
  }
}
