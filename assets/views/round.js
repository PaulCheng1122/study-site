// 今天这一轮：旧的点先考 → 2–3 个新的点（先猜、看一张卡、收起来自己打、再考）→ 混着考 → 刚才错的再来一次。
// 考什么、什么顺序在 plan.js；一道题的样子在 question.js；哪天再考在 store.js。
// 每走一步就存一次，关掉网页也能接着做。规矩（改之前先看 CLAUDE.md）：
// - 一屏只做一件事。作答前不显示章节和考点。
// - 猜的那一题是热身：不进错题本，不算做过。
// - 不带文章、录音（现在用这一套的课没有这种题）。

import { h, crumbs, empty, put, mark, progressHead, fullScreen } from '../dom.js';
import { course as loadCourse, scenesOf } from '../content.js';
import * as store from '../store.js';
import * as plan from '../plan.js';
import { rich, closePop } from '../gloss.js';
import { rightText, checkGap, near } from '../qtypes.js';
import { prepare, askCard, toldCard, record, spelling } from '../question.js';
import { player, answerPic } from '../player.js';
import { oneByOne } from '../oneby.js';
import { sheetOf } from './notes.js';

export default async function round(root, [cid], query) {
  const c = await loadCourse(cid);
  const only = query.get('only') === 'old' ? 'old' : null;
  crumbs([['今天', '#/'], ['这一轮']]);
  const home = h('a', { class: 'btn', href: '#/' }, '回到今天');

  const point = key => c.points.find(p => p.key === key);
  const question = key => c.questions.find(q => q.key === key);
  const learn = store.settings().mode === 'learn';
  let st = plan.current(c);
  if (!st || (only && st.only !== only)) st = plan.build(c, only);
  if (!st.steps.length) {
    root.append(only
      ? empty('今天没有到期的旧题', '学过的点都还没到再考的日子。', h('a', { class: 'btn primary', href: `#/c/${cid}/round` }, '学几个新的点'), home)
      : empty('今天没有要做的了', '所有的点都学过，也都还没到再考的日子。', home));
    return;
  }
  store.setRound(st);
  fullScreen(true);

  let pics = await scenesOf(c, st.steps.map(s => s.p)); // 有图的点放图，没有图的点照旧看文字卡
  let off = null;

  function screen(nodes, listen) {
    if (off) { off(); off = null; }
    closePop();
    put(root, nodes);
    scrollTo(0, 0);
    if (listen) off = listen();
  }

  // 走到第 i 步。答题的那几步，一提交就算走完（out 里记下结果），停在讲解页关掉也不会重答
  function go() {
    const s = st.steps[st.i];
    if (!s) return done();
    if (s.k === 'card') return card(s);
    if (s.k === 'recall') return recall(s);
    const it = prepare(c, question(s.q), s.fi);
    const warm = s.k === 'guess';
    const top = head(s);
    const q = askCard(it, { gloss: c.gloss, learn, warm, onsubmit: r => {
      const res = r.ok ? (r.guess && !warm ? 'guess' : 'ok') : r.pick == null ? 'none' : 'wrong';
      st.out.push({ ...s, r: res });
      if (!warm) store.answer(it.q.key, record(r));
      if (!r.ok && !warm && s.k !== 'again') st.steps.push(plan.again(c, s));
      forward();
      if (warm) go(); else told(s, r, top);
    } });
    screen([top, q.side.slice(0, -1), warm ? h('p', { class: 'small muted warm' }, '还没学，猜错很正常，不算错题。') : null, q.side.at(-1)], q.listen);
  }
  function forward() { st.i++; store.setRound(st); }

  // 最上面一行：现在在哪一步。新的点有四小步，走到哪一步哪一步变粗
  const FOUR = [['guess', '先猜'], ['card', '看懂'], ['recall', '合上想'], ['test', '再考']];
  function head(s) {
    const pos = (list, x) => `${list.indexOf(x) + 1}/${list.length}`;
    const at = FOUR.findIndex(([k]) => k === s.k);
    const firsts = st.steps.filter(x => x.k === 'guess');
    return progressHead({
      quit: h('a', { class: 'quit', href: '#/', title: '今天随时能接着做' }, '先停在这里'),
      pct: st.i / st.steps.length * 100,
      where: at >= 0
        ? [h('span', null, `新的点 ${pos(firsts, firsts.find(x => x.p === s.p))}`),
          h('ol', { class: 'four' }, FOUR.map(([, label], j) => h('li', { class: j === at ? 'on' : null, 'aria-current': j === at ? 'step' : null }, label)))]
        : `${{ old: '先考旧的', mix: '混着考', again: '刚才错的，再来一次' }[s.k]}　第 ${pos(st.steps.filter(x => x.k === s.k), s)} 题`,
    });
  }

  const inDays = key => { const n = store.point(key).due - store.today(); return n <= 1 ? '明天' : ` ${n} 天后`; };
  const whole = (p, name = '打开这张卡') => h('details', { class: 'toc' }, h('summary', null, name), h('div', { class: 'peek' }, sheetOf(p.note, { gloss: c.gloss, once: new Set() })));
  const onEnter = fn => () => {
    const f = e => { if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && !e.isComposing && !e.target.closest('button, a, summary, .g, .trow, textarea, input')) { e.preventDefault(); fn(); } };
    document.addEventListener('keydown', f);
    return () => document.removeEventListener('keydown', f);
  };
  const button = (text, fn, cls = 'primary') => h('button', { type: 'button', class: `btn ${cls}`, onclick: fn }, text);

  // 答完的讲解。这时候 st.i 已经指到下一步了
  function told(s, r, top) {
    const day = inDays(s.p);
    const last = st.i >= st.steps.length;
    const t = toldCard(r, {
      gloss: c.gloss,
      exam: !learn,
      pic: answerPic(pics.get(s.p), r.it.form, c.gloss),
      say: {
        ok: `这个点${day}再考你。`,
        guess: '明天再问你一次，看看是不是真的会了。',
        bad: s.k === 'again' ? '明天还会再考。' : '这一轮最后再出一次，明天也会再考。',
      },
      more: whole(point(s.p)),
      next: go,
      nextLabel: last ? '看这一轮的结果' : st.steps[st.i].k === 'guess' ? '下一个新的点' : '下一题',
    });
    screen([top, t.side], t.listen);
  }

  // 刚才猜得怎么样，一行小字
  const said = (g, f) => {
    if (!g) return null;
    const [tone, text] = { ok: ['warn', '猜对了'], none: ['muted', '没关系，看完就有头绪了'] }[g.r] || ['warn', '没猜中，很正常'];
    return h('p', { class: 'guessed' }, h('span', { class: tone }, text), `　答案是：${rightText(f).en.replace(/[.。]$/, '')}`);
  };

  // ---------- 新的点：看懂它。有图就一步一句放图，文字版收在下面；没有图就把那张卡一条一条出 ----------
  function card(s) {
    const p = point(s.p);
    const g = st.out.findLast(x => x.k === 'guess' && x.p === s.p);
    const f = g && prepare(c, question(g.q), g.fi).f;
    const next = () => { forward(); go(); };
    const sc = pics.get(s.p);
    if (sc) {
      const show = player(sc, { title: p.note.title, en: p.note.en, gloss: c.gloss, done: { label: '看懂了，收起来', go: next } });
      screen([
        head(s),
        said(g, f),
        show.top, show.ctl, whole(p, '看文字版'),
      ], show.listen);
      return;
    }
    const list = oneByOne(sheetOf(p.note, { gloss: c.gloss, once: new Set() }), { label: '看懂了，收起来', go: next });
    screen([head(s), said(g, f), list.top, list.ctl], list.listen);
  }

  // ---------- 新的点：收起来，自己打 ----------
  function recall(s) {
    const p = point(s.p);
    const ask = plan.recallOf(p.note);
    const say = h('textarea', { class: 'why-in', rows: '3', placeholder: '用自己的话打一句中文，不用写全', 'aria-label': '用自己的话' });
    const ins = ask.keys.map(k => h('input', { class: 'gap-in en', type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', placeholder: 'English', 'aria-label': `${k.zh}，英文` }));
    const open = () => compare(s, p, ask, say.value.trim(), ins.map(x => x.value.trim().replace(/\s+/g, ' ')));
    const fields = [say, ...ins];
    fields.forEach((el, i) => el.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.shiftKey || e.isComposing) return; // 拼音还没选完字的回车不算
      e.preventDefault();
      if (fields[i + 1]) fields[i + 1].focus(); else open();
    }));
    screen([
      head(s),
      h('div', { class: 'stack' },
        h('h1', { class: 'ask' }, ask.ask),
        h('p', { class: 'muted' }, '卡收起来了。不看，自己想。'),
        say,
        ins.length ? h('div', { class: 'keys' }, ask.keys.map((k, i) => h('label', null, h('span', null, `“${k.zh}”用英文怎么说`), ins[i]))) : null),
      h('div', { class: 'qfoot plain' }, button('打开对照', open), button('想不起来', open, 'ghost')),
    ]);
    if (matchMedia('(hover: hover)').matches) say.focus(); // 手机上不自动弹键盘，免得一上来就挡住问题
  }

  function compare(s, p, ask, said, typed) {
    const guess = st.steps.find(x => x.k === 'guess' && x.p === s.p);
    const q = guess && question(guess.q);
    store.learned(s.p, guess ? p.forms.filter(f => f.q === q.key && f.fi === guess.fi).map(f => f.id) : []);
    const top = head(s);
    forward();
    const then = st.steps[st.i]?.k;
    const opt = { gloss: c.gloss, once: new Set() };
    screen([
      top,
      h('div', { class: 'stack-l' },
        h('h1', { class: 'ask' }, ask.ask),
        h('div', { class: 'two' },
          said ? h('div', { class: 'said' }, h('div', { class: 'said-h' }, '你说的'), h('div', null, said)) : null,
          h('div', { class: 'said' }, h('div', { class: 'said-h' }, '卡上说的'), h('div', { class: 'rich' }, rich(ask.zh, opt)))),
        ask.keys.length ? h('div', { class: 'keys' }, ask.keys.map((k, i) => key(k, typed[i]))) : null,
        whole(p)),
      then === 'test' ? null : h('p', { class: 'muted small' }, '这个点只有一道题，刚才猜过了，明天再考你。'),
      h('div', { class: 'qfoot' }, button(then === 'test' ? '换一题考考看' : then === 'guess' ? '下一个新的点' : '接着做', go)),
    ], onEnter(go));
  }

  // 一个关键词的对照：写对 / 拼写差一点 / 没写出来
  function key(k, typed) {
    const all = [k.en, ...(k.alt || [])];
    const best = all.find(en => typed && near(typed, en));
    const state = typed && checkGap({ answers: all }, typed).ok ? 'ok' : best ? 'near' : 'miss';
    return h('div', { class: `key ${state}` },
      h('div', { class: 'zh' }, k.zh),
      state === 'near' ? spelling(typed, best).right : h('div', { class: 'diff' }, k.en),
      h('div', { class: 'small' }, { ok: '写对了', near: `差一点，你写的是 ${typed}`, miss: typed ? `你写的是 ${typed}` : '没写出来' }[state]));
  }

  // ---------- 做完了 ----------
  function done() {
    store.endRound();
    const tomorrow = plan.dueTomorrow(c).length;
    const left = plan.due(c).length;
    const more = async () => {
      st = plan.build(c, st.only && left ? 'old' : null);
      if (!st.steps.length) { location.hash = '#/'; return; }
      store.setRound(st);
      pics = await scenesOf(c, st.steps.map(s => s.p));
      if (root.isConnected) go();
    };
    // 这一轮做过的点，一行一个，都打勾（打勾 = 今天做过了，和首页一样）。没答好的在右边写明
    const seen = [...new Set(st.out.map(x => x.p))].map(key => {
      const all = st.out.filter(x => x.p === key);
      const tested = all.filter(x => x.k !== 'guess');
      const good = all.filter(x => x.k !== 'again').every(x => x.k === 'guess' || x.r === 'ok');
      const wrong = tested.some(x => x.r === 'wrong' || x.r === 'none');
      return { p: point(key), isNew: all[0].k === 'guess', tone: good ? '' : wrong ? 'bad' : 'warn', note: good ? (tested.length ? '' : '学过了') : wrong ? '错过，明天再考' : '猜的，明天再考' };
    });
    const part = (title, rows) => (rows.length ? h('section', { class: 'group' }, h('h2', null, title),
      h('ul', { class: 'todo' }, rows.map(x => h('li', { class: 'did' }, mark(true), h('span', { class: 't' }, x.p.note.title), x.note ? h('span', { class: `r ${x.tone}` }, x.note) : null)))) : null);
    screen([
      h('div', { class: 'stack-l', style: 'padding-top:2.75rem' },
        h('div', null, h('h1', null, '这一轮做完了'),
          h('p', { class: 'lead' }, tomorrow ? `明天来考你 ${tomorrow} 个点。隔一天还想得起来，才算记住。` : '隔几天再来考你。')),
        part('新学的', seen.filter(x => x.isNew)),
        part('考过的', seen.filter(x => !x.isNew)),
        h('div', { class: 'qfoot' },
          h('a', { class: 'btn primary', href: '#/' }, '今天到这里'),
          button(st.only && left ? `再考一组，还有 ${left} 个` : '再来一轮', more, ''))),
    ]);
  }

  go(); // 放在最后：上面那些 const 都定义好了才能开始
  return () => { if (off) off(); };
}
