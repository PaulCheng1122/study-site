// 做题：一次一题，答完马上讲。
// 规矩（来自用户的复习方法，改之前先看 CLAUDE.md）：
// - 题号只写"第 N/总数 题"，作答前不显示章节和考点，不给任何提示。
// - 提交时要说是"有把握"还是"猜的"。答错、猜对都进错题本。
// - 学习模式带中文翻译；考试模式作答前只有英文，只有普通英语难词能点开看中文。

import { h, shuffle, crumbs, empty, seg, put } from '../dom.js';
import { course as loadCourse, chapterLabel } from '../content.js';
import * as store from '../store.js';
import { rich, closePop } from '../gloss.js';

const LETTER = 'ABCDEFGH';
const MODE = { learn: '学习', exam: '考试' };

export default async function quiz(root, [cid], query) {
  const c = await loadCourse(cid);
  crumbs([[c.code, `#/c/${cid}`], ['做题']]);
  if (!c.questions.length) {
    root.append(empty('这门课还没有题', '内容加进来以后这里就能做。', h('a', { class: 'btn', href: `#/c/${cid}` }, '回课程页')));
    return;
  }

  const withQ = c.chapters.filter(ch => ch.questions.length);
  const pick = {
    chs: new Set((query.get('ch') || '').split(',').filter(id => withQ.some(ch => ch.id === id))),
    src: ['all', 'new', 'book'].includes(query.get('src')) ? query.get('src') : 'all',
    mode: store.settings().mode,
    count: 0,
  };
  if (!pick.chs.size) withQ.forEach(ch => pick.chs.add(ch.id));

  let off = null; // 当前这一屏挂的键盘监听，换屏时撤掉
  const screen = (...kids) => {
    if (off) { off(); off = null; }
    closePop();
    put(root, ...kids);
  };
  const inSrc = (q, src) => src === 'all' || (src === 'new' ? !store.qrec(q.key) : store.need(q.key) > 0);
  const pool = () => c.questions.filter(q => pick.chs.has(q.ch) && inSrc(q, pick.src));

  if (query.get('go') && pool().length) start(pool()); else setup();
  return () => { if (off) off(); };

  // ---------- 选范围 ----------
  function setup() {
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
      h('div', null, h('h1', null, '做题'), h('p', { class: 'lead' }, '一次一题。选完说一声是有把握还是猜的，答完马上讲。')),
      h('div', { class: 'card stack' },
        h('div', { class: 'field' }, h('h2', null, '哪几章'), h('div', { class: 'chips' }, chips)),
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
  // 一道题可以有几种问法（variants）。每次出不同的那一种，选项顺序每次打乱。
  function prep(q) {
    const forms = [q, ...(q.variants || [])];
    const fi = (store.qrec(q.key)?.n || 0) % forms.length;
    const f = { ...q, ...forms[fi] };
    const opts = f.options.map((o, i) => ({ ...o, i }));
    return { q, f, fi, opts: f.shuffle === false ? opts : shuffle(opts) };
  }

  function start(questions) {
    const list = shuffle(questions).slice(0, pick.count || questions.length).map(prep);
    const st = { list, i: 0, mode: pick.mode, out: [] };
    const head = () => h('div', { class: 'qhead' },
      h('span', { class: 'qno' }, `第 ${st.i + 1}/${st.list.length} 题`),
      h('div', { class: 'bar' }, h('i', { style: `width:${(st.i + (st.out.length > st.i ? 1 : 0)) / st.list.length * 100}%` })),
      h('span', { class: 'tag' }, `${MODE[st.mode]}模式`),
      h('button', { type: 'button', class: 'link small', onclick: () => (st.out.length ? summary(st) : setup()) }, '结束'));

    ask();

    function ask() {
      const it = st.list[st.i];
      const f = it.f;
      const learn = st.mode === 'learn';
      const opt = { gloss: c.gloss, kinds: learn ? null : ['word'] };
      let picked = null, lookups = 0;

      const sure = h('button', { type: 'button', class: 'btn primary', disabled: true, onclick: () => submit(false) }, '有把握，提交');
      const unsure = h('button', { type: 'button', class: 'btn', disabled: true, onclick: () => submit(true) }, '猜的，提交');
      const noIdea = h('button', { type: 'button', class: 'btn ghost', onclick: () => submit(true, true) }, '不会，看讲解');
      const whyIn = h('textarea', { class: 'why-in', rows: '1', placeholder: '一句话说说为什么选它（可以不写）', 'aria-label': '为什么选它' });

      const els = it.opts.map((o, j) => h('div', {
        class: 'opt', role: 'radio', 'aria-checked': 'false', tabindex: '0',
        onclick: e => { if (!e.target.closest('.g')) choose(j); },
        onkeydown: e => { if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); e.stopPropagation(); choose(j); } },
      }, h('span', { class: 'letter' }, LETTER[j]), h('span', { class: 'en' }, rich(o.en, opt)), learn && o.zh ? h('span', { class: 'zh' }, o.zh) : null));

      function choose(j) {
        picked = j;
        els.forEach((el, k) => el.setAttribute('aria-checked', String(k === j)));
        sure.disabled = unsure.disabled = false;
      }
      function submit(guess, gaveUp) {
        const o = gaveUp ? null : it.opts[picked];
        const ok = !!o && o.i === f.answer;
        const why = whyIn.value.trim();
        const rec = store.answer(it.q.key, { ok, guess, pick: o ? o.i : null, why });
        const r = { it, o, ok, guess: ok && guess, why, lookups };
        st.out.push(r);
        told(r, rec);
      }

      const onKey = e => {
        if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('textarea, input')) return;
        const k = e.key.toLowerCase();
        const j = 'abcdefgh'.indexOf(k) >= 0 && k.length === 1 ? 'abcdefgh'.indexOf(k) : '12345678'.indexOf(k);
        if (j >= 0 && j < it.opts.length && k !== 'g') { e.preventDefault(); choose(j); }
        else if (k === 'enter' && picked != null && !e.target.closest('button, a, .g')) { e.preventDefault(); submit(false); }
      };
      const onGloss = () => { lookups++; };

      screen(head(),
        h('article', { class: 'q' },
          h('p', { class: 'stem en' }, rich(f.stem.en, opt)),
          learn && f.stem.zh ? h('p', { class: 'stem-zh zh' }, f.stem.zh) : null,
          h('div', { class: 'opts', role: 'radiogroup', 'aria-label': '选项' }, els)),
        h('div', { class: 'qfoot plain' }, whyIn, sure, unsure, noIdea),
        h('p', { class: 'kbd' }, '键盘：A–D 选，回车＝有把握提交'));
      scrollTo(0, 0);
      document.addEventListener('keydown', onKey);
      document.addEventListener('gloss', onGloss);
      off = () => { document.removeEventListener('keydown', onKey); document.removeEventListener('gloss', onGloss); };
    }

    // 答完以后：对错、每个选项为什么对 / 为什么错、讲解、出处
    function told(r, rec) {
      const { it, o, ok } = r;
      const f = it.f;
      const opt = { gloss: c.gloss };
      const rightAt = it.opts.findIndex(x => x.i === f.answer);
      const last = st.i === st.list.length - 1;
      const next = () => { if (last) summary(st); else { st.i++; ask(); } };

      const verdict = ok && !r.guess
        ? h('div', { class: 'verdict ok' }, '答对了', rec.need ? h('small', null, `这题还在错题本里，再有把握地答对 ${rec.need} 次就移出。`) : null)
        : ok
          ? h('div', { class: 'verdict guess' }, '答对了，不过是猜的', h('small', null, '放进错题本，之后再考一次。'))
          : h('div', { class: 'verdict bad' }, o ? '答错了' : '这题不会',
            h('small', null, o ? `你选了 ${LETTER[it.opts.indexOf(o)]}，正确答案是 ${LETTER[rightAt]}。已经放进错题本。` : `正确答案是 ${LETTER[rightAt]}。已经放进错题本。`));

      const src = [f.pages ? `课件第 ${f.pages} 页` : null, f.topic ? `考点：${f.topic}` : null].filter(Boolean).join(' · ');
      const btn = h('button', { type: 'button', class: 'btn primary', onclick: next }, last ? '看这一轮的结果' : '下一题');
      const onKey = e => {
        if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && !e.target.closest('button, a, .g, textarea, input')) { e.preventDefault(); next(); }
      };

      screen(head(),
        verdict,
        h('article', { class: 'q' },
          h('p', { class: 'stem en' }, rich(f.stem.en, opt)),
          f.stem.zh ? h('p', { class: 'stem-zh zh' }, f.stem.zh) : null,
          h('div', { class: 'opts' }, it.opts.map((x, j) => h('div', { class: `opt done${j === rightAt ? ' right' : x === o ? ' wrong' : ''}` },
            h('span', { class: 'letter' }, LETTER[j]),
            h('span', { class: 'en' }, rich(x.en, opt)),
            x.zh ? h('span', { class: 'zh' }, x.zh) : null,
            x.why ? h('span', { class: 'why rich' }, rich(x.why, opt)) : null))),
          h('div', { class: 'card explain' },
            h('div', { class: 'rich' }, rich(f.explain, opt)),
            f.trap ? h('div', { class: 'trap rich', style: 'margin-top:.8rem' }, rich(f.trap, opt)) : null,
            r.why ? h('div', { class: 'mine' }, `你写的理由：${r.why}`) : null,
            r.lookups && st.mode === 'exam' ? h('div', { class: 'src' }, `这题作答前查了 ${r.lookups} 次词。`) : null,
            src ? h('div', { class: 'src' }, src) : null)),
        h('div', { class: 'qfoot' }, btn));
      scrollTo(0, 0);
      document.addEventListener('keydown', onKey);
      off = () => document.removeEventListener('keydown', onKey);
    }
  }

  // ---------- 一轮做完 ----------
  function summary(st) {
    const kind = r => (r.ok ? (r.guess ? 'guess' : 'ok') : 'wrong');
    const n = { ok: 0, guess: 0, wrong: 0 };
    st.out.forEach(r => n[kind(r)]++);
    const again = st.out.filter(r => kind(r) !== 'ok').map(r => r.it.q);
    const lookups = st.out.reduce((s, r) => s + r.lookups, 0);
    const label = { ok: ['对', 'ok'], guess: ['猜对', 'gold'], wrong: ['错', 'bad'] };

    const text = () => [
      `【复习站做题记录】${c.code} · ${new Date().toLocaleString('zh-CN', { hour12: false })} · ${MODE[st.mode]}模式 · ${st.out.length} 题：对 ${n.ok}，猜对 ${n.guess}，错 ${n.wrong}`,
      ...st.out.map((r, i) => {
        const f = r.it.f;
        return `${i + 1}. [${r.it.q.ch}/${r.it.q.id}${r.it.fi ? ` 变式${r.it.fi}` : ''}] ${r.ok ? (r.guess ? '猜对' : '对') : r.o ? '错' : '不会'}`
          + (r.ok ? '' : `｜选了：${r.o ? r.o.en : '（没选）'}｜正确：${f.options[f.answer].en}`)
          + (r.why ? `｜我的理由：${r.why}` : '')
          + (r.lookups ? `｜查词 ${r.lookups} 次` : '');
      }),
    ].join('\n');

    const copy = h('button', { type: 'button', class: 'btn', onclick: async () => {
      try { await navigator.clipboard.writeText(text()); copy.textContent = '已复制，贴给 Claude 就行'; }
      catch { box.hidden = false; box.value = text(); box.select(); }
    } }, '复制这一轮的记录');
    const box = h('textarea', { class: 'why-in', rows: '6', hidden: true, readonly: true });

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
        const f = r.it.f;
        const right = f.options[f.answer];
        return h('li', null,
          h('span', { class: `tag ${label[kind(r)][1]}` }, `${i + 1} · ${label[kind(r)][0]}`),
          h('span', { class: 'en' }, f.stem.en),
          h('span', { class: 'zh small' }, `正确答案：${right.en}${right.zh ? `（${right.zh}）` : ''}`));
      })),
    );
    scrollTo(0, 0);
  }
}
