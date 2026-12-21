// 做题：一次一题，答完马上讲。
// 规矩（来自用户的复习方法，改之前先看 CLAUDE.md）：
// - 题号只写"第 N/总数 题"，作答前不显示章节和考点，不给任何提示。
// - 提交时要说是"有把握"还是"猜的"。答错、猜对都进错题本。
// - 学习模式带中文翻译；考试模式作答前只有英文，只有普通英语难词能点开看中文。
// 题型在 qtypes.js：选择、判断（TRUE / FALSE / NOT GIVEN）、打字填空。
// 题目可以带材料（stimulus.js）：一篇文章，或者一段让浏览器读出来的录音。

import { h, shuffle, crumbs, empty, seg, put } from '../dom.js';
import { course as loadCourse, chapterLabel } from '../content.js';
import * as store from '../store.js';
import { rich, closePop } from '../gloss.js';
import { typeOf, optionsOf, rightIndex, rightText, badgeOf, checkGap, limitText, limitZh, diff, near } from '../qtypes.js';
import { passagePane, audioPane, stopSpeaking } from '../stimulus.js';

const MODE = { learn: '学习', exam: '考试' };

export default async function quiz(root, [cid], query) {
  const c = await loadCourse(cid);
  crumbs([[c.code, `#/c/${cid}`], ['做题']]);
  if (!c.questions.length) {
    root.append(empty('这门课还没有题', '内容加进来以后这里就能做。', h('a', { class: 'btn', href: `#/c/${cid}` }, '回课程页')));
    return;
  }

  const app = document.getElementById('app');
  const withQ = c.chapters.filter(ch => ch.questions.length);
  const pick = {
    chs: new Set((query.get('ch') || '').split(',').filter(id => withQ.some(ch => ch.id === id))),
    src: ['all', 'new', 'book'].includes(query.get('src')) ? query.get('src') : 'all',
    mode: store.settings().mode,
    count: 0,
  };
  if (!pick.chs.size) withQ.forEach(ch => pick.chs.add(ch.id));

  let off = null; // 当前这一屏挂的监听，换屏时撤掉
  const screen = (...kids) => {
    if (off) { off(); off = null; }
    closePop();
    stopSpeaking();
    put(root, ...kids);
  };
  const inSrc = (q, src) => src === 'all' || (src === 'new' ? !store.qrec(q.key) : store.need(q.key) > 0);
  const pool = () => c.questions.filter(q => pick.chs.has(q.ch) && inSrc(q, pick.src));

  if (query.get('go') && pool().length) start(pool()); else setup();
  return () => { if (off) off(); stopSpeaking(); app.classList.remove('wide'); };

  // ---------- 选范围 ----------
  function setup() {
    app.classList.remove('wide');
    const go = h('button', { type: 'button', class: 'btn primary big', onclick: () => start(pool()) });
    const srcBox = h('div');
    const refresh = () => {
      const inCh = c.questions.filter(q => pick.chs.has(q.ch));
      const n = { all: inCh.length, new: inCh.filter(q => inSrc(q, 'new')).length, book: inCh.filter(q => inSrc(q, 'book')).length };
      if (!n[pick.src]) pick.src = 'all';
      put(srcBox, seg([['all', `全部（${n.all}）`], ['new', `没做过的（${n.new}）`, !n.new], ['book', `错题本（${n.book}）`, !n.book]], pick.src, v => { pick.src = v; refresh(); }));
      const total = n[pick.src];
      go.textContent = total ? `开始（${pick.count ? Math.min(pick.count, total) : total} 题）` : '这个范围里没有题';
      go.disabled = !total;
    };
    const chips = withQ.map(ch => {
      const b = h('button', { type: 'button', class: 'chip', 'aria-pressed': String(pick.chs.has(ch.id)), onclick: () => {
        if (pick.chs.has(ch.id) && pick.chs.size > 1) pick.chs.delete(ch.id); else pick.chs.add(ch.id);
        b.setAttribute('aria-pressed', String(pick.chs.has(ch.id)));
        refresh();
      } }, `${chapterLabel(ch)}（${ch.questions.length}）`);
      return b;
    });
    refresh();
    screen(
      h('div', null, h('h1', null, '做题'), h('p', { class: 'lead' }, '一次一题。答完说一声是有把握还是猜的，马上看讲解。')),
      h('div', { class: 'card stack' },
        h('div', { class: 'field' }, h('h2', null, '做哪几部分'), h('div', { class: 'chips' }, chips)),
        h('div', { class: 'field' }, h('h2', null, '做哪些题'), srcBox),
        h('div', { class: 'field' }, h('h2', null, '模式'),
          seg([['learn', '学习：带中文翻译'], ['exam', '考试：只有英文']], pick.mode, v => { pick.mode = v; store.setSetting('mode', v); })),
        h('div', { class: 'field' }, h('h2', null, '做几题'),
          seg([[0, '全部'], [10, '10 题'], [20, '20 题']], pick.count, v => { pick.count = v; refresh(); }))),
      h('div', { class: 'row' }, go),
    );
    scrollTo(0, 0);
  }

  // ---------- 一轮题 ----------
  // 一道题可以有几种问法（variants），每次出不同的那一种。选择题的选项每次打乱。
  function prep(q) {
    const forms = [q, ...(q.variants || [])];
    const fi = (store.qrec(q.key)?.n || 0) % forms.length;
    const f = { ...q, ...forms[fi] };
    const opts = optionsOf(f);
    return { q, f, fi, stim: c.stimulus(q.ch, f), opts: typeOf(f) === 'mcq' && f.shuffle !== false ? shuffle(opts) : opts };
  }

  function start(questions) {
    // 带文章、录音的题要跟着材料的顺序走，不打乱
    const keep = questions.some(q => q.passage || q.audio);
    const list = (keep ? questions : shuffle(questions)).slice(0, pick.count || questions.length).map(prep);
    const st = { list, i: 0, mode: pick.mode, out: [] };
    let tab = 'q';      // 窄屏上现在看的是文章（stim）还是题目（q）
    let paneTop = 0;    // 文章滚到哪了，换题时保持
    let paneEl = null;

    const head = () => h('div', { class: 'qhead' },
      h('span', { class: 'qno' }, `第 ${st.i + 1}/${st.list.length} 题`),
      h('div', { class: 'bar' }, h('i', { style: `width:${(st.i + (st.out.length > st.i ? 1 : 0)) / st.list.length * 100}%` })),
      h('span', { class: 'tag' }, `${MODE[st.mode]}模式`),
      h('button', { type: 'button', class: 'link small', onclick: () => (st.out.length ? summary(st) : setup()) }, '结束'));

    // 有材料：宽屏左边材料、右边题目；窄屏用按钮在"文章 / 题目"之间切换（录音一直显示）
    function page(it, stim, ...side) {
      if (paneEl && paneEl.isConnected) paneTop = paneEl.scrollTop;
      app.classList.toggle('wide', !!stim);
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
      const f = it.f;
      const type = typeOf(f);
      const learn = st.mode === 'learn';
      const opt = { gloss: c.gloss, kinds: learn ? null : ['word'] };
      let picked = null, lookups = 0, plays = 0;

      const sure = h('button', { type: 'button', class: 'btn primary', disabled: true, onclick: () => submit(false) }, '有把握，提交');
      const unsure = h('button', { type: 'button', class: 'btn', disabled: true, onclick: () => submit(true) }, '猜的，提交');
      const noIdea = h('button', { type: 'button', class: 'btn ghost', onclick: () => submit(true, true) }, '不会，看讲解');
      const whyIn = h('textarea', { class: 'why-in', rows: '1', placeholder: '一句话说说为什么（可以不写）', 'aria-label': '为什么' });
      const ready = on => { sure.disabled = unsure.disabled = !on; };

      // 选择、判断：点选项
      const els = it.opts.map((o, j) => h('div', {
        class: 'opt', role: 'radio', 'aria-checked': 'false', tabindex: '0',
        onclick: e => { if (!e.target.closest('.g')) choose(j); },
        onkeydown: e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); e.stopPropagation(); choose(j); } },
      }, h('span', { class: 'letter' }, badgeOf(f, j)), h('span', { class: 'en' }, rich(o.en, opt)), learn && o.zh ? h('span', { class: 'zh' }, o.zh) : null));
      function choose(j) {
        picked = j;
        els.forEach((el, k) => el.setAttribute('aria-checked', String(k === j)));
        ready(true);
      }

      // 填空：自己打字
      const gapIn = type === 'gap'
        ? h('input', { class: 'gap-in en', type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', placeholder: '把答案打在这里', 'aria-label': '答案' })
        : null;
      if (gapIn) {
        gapIn.addEventListener('input', () => ready(!!gapIn.value.trim()));
        gapIn.addEventListener('keydown', e => { if (e.key === 'Enter' && gapIn.value.trim()) { e.preventDefault(); submit(false); } });
      }

      function submit(guess, gaveUp) {
        const why = whyIn.value.trim();
        const r = { it, why, lookups, plays, typed: '', o: null, over: false, hit: false };
        if (type === 'gap') {
          r.typed = gaveUp ? '' : gapIn.value.trim().replace(/\s+/g, ' ');
          const res = r.typed ? checkGap(f, r.typed) : { ok: false, hit: false, over: false };
          Object.assign(r, { ok: res.ok, hit: res.hit, over: res.over });
        } else {
          r.o = gaveUp ? null : it.opts[picked];
          r.ok = !!r.o && r.o.i === rightIndex(f);
        }
        r.guess = r.ok && guess;
        const rec = store.answer(it.q.key, { ok: r.ok, guess, pick: type === 'gap' ? (r.typed || null) : (r.o ? r.o.i : null), why });
        st.out.push(r);
        told(r, rec);
      }

      const onKey = e => {
        if (type === 'gap' || e.metaKey || e.ctrlKey || e.altKey || e.target.closest('textarea, input')) return;
        const k = e.key.toLowerCase();
        const j = k.length === 1 && 'abcdefgh'.includes(k) ? 'abcdefgh'.indexOf(k) : '12345678'.indexOf(k);
        if (j >= 0 && j < it.opts.length) { e.preventDefault(); choose(j); }
        else if (k === 'enter' && picked != null && !e.target.closest('button, a, .g')) { e.preventDefault(); submit(false); }
      };
      const onGloss = () => { lookups++; };

      const limit = type === 'gap' && limitText(f)
        ? h('p', { class: 'limit' }, limitText(f), learn ? h('span', { class: 'zh' }, `　${limitZh(f)}`) : null)
        : null;
      const stim = !it.stim ? null
        : it.stim.kind === 'passage' ? passagePane(it.stim.item, { opt })
          : audioPane(it.stim.item, { opt, onplay: n => { plays = n; } });

      page(it, stim,
        h('article', { class: 'q' },
          h('p', { class: 'stem en' }, rich(f.stem.en, opt)),
          learn && f.stem.zh ? h('p', { class: 'stem-zh zh' }, f.stem.zh) : null,
          type === 'gap' ? [limit, gapIn] : h('div', { class: 'opts', role: 'radiogroup', 'aria-label': '选项' }, els)),
        h('div', { class: 'qfoot plain' }, whyIn, sure, unsure, noIdea),
        type === 'gap' ? h('p', { class: 'kbd' }, '回车＝有把握提交。拼写要对，大小写不计较。') : h('p', { class: 'kbd' }, '键盘：字母或数字选，回车＝有把握提交'));
      if (!it.stim) scrollTo(0, 0);
      document.addEventListener('keydown', onKey);
      document.addEventListener('gloss', onGloss);
      off = () => { document.removeEventListener('keydown', onKey); document.removeEventListener('gloss', onGloss); };
    }

    // 答完以后：对错、每个选项为什么对 / 为什么错、讲解、答案在材料的哪一句
    function told(r, rec) {
      const { it, o, ok } = r;
      const f = it.f;
      const type = typeOf(f);
      const opt = { gloss: c.gloss };
      const right = rightText(f);
      const rightAt = it.opts.findIndex(x => x.i === rightIndex(f));
      const last = st.i === st.list.length - 1;
      const next = () => { if (last) summary(st); else { st.i++; ask(); } };

      const wrongLine = type === 'gap'
        ? (r.typed ? (r.hit && r.over ? `词是对的，但超过了字数限制（${limitZh(f)}），雅思里这样算错。` : `你写的是“${r.typed}”，正确答案是 ${right.en}。`) : `正确答案是 ${right.en}。`)
        : (o ? `你选了 ${badgeOf(f, it.opts.indexOf(o))}，正确答案是 ${badgeOf(f, rightAt)}。` : `正确答案是 ${badgeOf(f, rightAt)}。`);
      const verdict = ok && !r.guess
        ? h('div', { class: 'verdict ok' }, '答对了', rec.need ? h('small', null, `这题还在错题本里，再有把握地答对 ${rec.need} 次就移出。`) : null)
        : ok
          ? h('div', { class: 'verdict guess' }, '答对了，不过是猜的', h('small', null, '放进错题本，之后再考一次。'))
          : h('div', { class: 'verdict bad' }, type === 'gap' ? (r.typed ? '答错了' : '这题不会') : (o ? '答错了' : '这题不会'), h('small', null, `${wrongLine}已经放进错题本。`));

      // 填空题：正确写法；写得差不多时逐字母标出差在哪
      const close = type === 'gap' && !ok && r.typed && !r.hit && near(r.typed, f.answers[0]);
      const d = close ? diff(r.typed, f.answers[0]) : null;
      const gapBox = type !== 'gap' ? null : h('div', { class: 'gap-result' },
        h('div', { class: 'muted small' }, '正确答案'),
        h('div', { class: 'diff' }, d ? d.filter(([k]) => k !== 'extra').map(([k, ch]) => (k === 'miss' ? h('span', { class: 'miss' }, ch) : ch)) : f.answers[0]),
        f.answers.length > 1 ? h('div', { class: 'zh small' }, `也算对：${f.answers.slice(1).join('、')}`) : null,
        d ? [h('div', { class: 'muted small', style: 'margin-top:.6rem' }, '你写的（红色是漏掉的字母，划掉的是多写的）'),
          h('div', { class: 'diff', style: 'font-size:1.2rem' }, d.filter(([k]) => k !== 'miss').map(([k, ch]) => (k === 'extra' ? h('span', { class: 'extra' }, ch) : ch)))] : null);

      const src = [f.pages ? `课件第 ${f.pages} 页` : null, f.topic ? `考点：${f.topic}` : null].filter(Boolean).join(' · ');
      const btn = h('button', { type: 'button', class: 'btn primary', onclick: next }, last ? '看这一轮的结果' : '下一题');
      const onKey = e => {
        if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && !e.target.closest('button, a, .g, textarea, input')) { e.preventDefault(); next(); }
      };
      const stim = !it.stim ? null
        : it.stim.kind === 'passage' ? passagePane(it.stim.item, { opt, at: f.at })
          : audioPane(it.stim.item, { opt, at: f.at, revealed: true });

      page(it, stim,
        verdict,
        h('article', { class: 'q' },
          h('p', { class: 'stem en' }, rich(f.stem.en, opt)),
          f.stem.zh ? h('p', { class: 'stem-zh zh' }, f.stem.zh) : null,
          gapBox,
          type === 'gap' ? null : h('div', { class: 'opts' }, it.opts.map((x, j) => h('div', { class: `opt done${j === rightAt ? ' right' : x === o ? ' wrong' : ''}` },
            h('span', { class: 'letter' }, badgeOf(f, j)),
            h('span', { class: 'en' }, rich(x.en, opt)),
            x.zh ? h('span', { class: 'zh' }, x.zh) : null,
            x.why ? h('span', { class: 'why rich' }, rich(x.why, opt)) : null))),
          h('div', { class: 'card explain' },
            h('div', { class: 'rich' }, rich(f.explain, opt)),
            f.trap ? h('div', { class: 'trap rich', style: 'margin-top:.8rem' }, rich(f.trap, opt)) : null,
            r.why ? h('div', { class: 'mine' }, `你写的理由：${r.why}`) : null,
            f.at && it.stim ? h('div', { class: 'src' }, it.stim.kind === 'passage' ? '答案所在的那一句已经在文章里标出来了。' : '答案所在的那一句已经在录音原文里标出来了。') : null,
            r.lookups && st.mode === 'exam' ? h('div', { class: 'src' }, `这题作答前查了 ${r.lookups} 次词。`) : null,
            r.plays > 1 ? h('div', { class: 'src' }, `这题录音听了 ${r.plays} 遍。考试只放一遍。`) : null,
            src ? h('div', { class: 'src' }, src) : null)),
        h('div', { class: 'qfoot' }, btn));
      if (!it.stim) scrollTo(0, 0);
      document.addEventListener('keydown', onKey);
      off = () => document.removeEventListener('keydown', onKey);
    }
  }

  // ---------- 一轮做完 ----------
  function summary(st) {
    app.classList.remove('wide');
    const kind = r => (r.ok ? (r.guess ? 'guess' : 'ok') : 'wrong');
    const mine = r => (typeOf(r.it.f) === 'gap' ? r.typed : r.o ? r.o.en : '');
    const n = { ok: 0, guess: 0, wrong: 0 };
    st.out.forEach(r => n[kind(r)]++);
    const again = st.out.filter(r => kind(r) !== 'ok').map(r => r.it.q);
    const lookups = st.out.reduce((s, r) => s + r.lookups, 0);
    const label = { ok: ['对', 'ok'], guess: ['猜对', 'gold'], wrong: ['错', 'bad'] };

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
      h('div', { class: 'today' },
        h('div', { class: 'stat' }, h('b', { style: 'color:var(--ok)' }, String(n.ok)), h('span', null, '有把握答对')),
        h('div', { class: 'stat' }, h('b', { style: 'color:var(--gold)' }, String(n.guess)), h('span', null, '猜对')),
        h('div', { class: 'stat' }, h('b', { style: 'color:var(--bad)' }, String(n.wrong)), h('span', null, '错或不会'))),
      lookups && st.mode === 'exam' ? h('p', { class: 'small muted' }, `考试模式下，作答前一共查了 ${lookups} 次词。`) : null,
      h('div', { class: 'row' },
        again.length ? h('button', { type: 'button', class: 'btn primary', onclick: () => { pick.count = 0; start(again); } }, `把错的和猜的再做一遍（${again.length}）`) : null,
        h('button', { type: 'button', class: again.length ? 'btn' : 'btn primary', onclick: setup }, '再来一轮'),
        copy,
        h('a', { class: 'btn ghost', href: `#/c/${cid}` }, '回课程页')),
      box,
      h('ul', { class: 'result-list' }, st.out.map((r, i) => {
        const right = rightText(r.it.f);
        return h('li', null,
          h('span', { class: `tag ${label[kind(r)][1]}` }, `${i + 1} · ${label[kind(r)][0]}`),
          h('span', { class: 'en' }, r.it.f.stem.en),
          h('span', { class: 'zh small' }, `正确答案：${right.en}${right.zh ? `（${right.zh}）` : ''}`));
      })),
    );
    scrollTo(0, 0);
  }
}
