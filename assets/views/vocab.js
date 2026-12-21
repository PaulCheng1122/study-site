// 背词：认词（看英文选中文）、默写（看中文打英文）、词表。
// 认词对应用户复习方法里的"认词快测"。默写是因为抄写没用、要自己写出来；写错时标出漏掉的字母。

import { h, shuffle, crumbs, empty, seg, put } from '../dom.js';
import { course as loadCourse, chapterLabel } from '../content.js';
import * as store from '../store.js';
import { sayButton } from '../gloss.js';

const BATCH = 20;
const KIND = { term: '课程术语', word: '英语词' };

export default async function vocab(root, [cid], query) {
  const c = await loadCourse(cid);
  crumbs([[c.code, `#/c/${cid}`], ['背词']]);
  if (!c.vocab.length) { root.append(empty('这门课还没有词', '内容加进来以后这里就能背。')); return; }

  const chid = c.chapters.some(ch => ch.id === query.get('ch')) ? query.get('ch') : '';
  const tab = ['know', 'spell', 'list'].includes(query.get('tab')) ? query.get('tab') : 'know';
  const words = c.vocab.filter(v => !chid || v.ch === chid);
  const link = t => `#/c/${cid}/vocab?tab=${t}${chid ? `&ch=${chid}` : ''}`;
  const body = h('div', { class: 'stack' });
  let off = null;
  const keys = fn => { if (off) off(); document.addEventListener('keydown', fn); off = () => document.removeEventListener('keydown', fn); };

  root.append(
    h('div', null, h('h1', null, '背词'),
      h('p', { class: 'lead' }, chid ? `${chapterLabel(c.chapters.find(ch => ch.id === chid))}，${words.length} 个词。` : `整门课 ${words.length} 个词。`,
        chid ? h('a', { href: `#/c/${cid}/vocab?tab=${tab}`, style: 'margin-left:.5rem' }, '看整门课的') : null)),
    h('nav', { class: 'tabs' },
      [['know', '认词'], ['spell', '默写'], ['list', '词表']].map(([t, label]) => h('a', { href: link(t), 'aria-current': t === tab ? 'page' : null }, label))),
    body);

  ({ know, spell, list })[tab]();
  return () => { if (off) off(); };

  // 先出到期的，再出没背过的，一次最多 BATCH 个
  function batch(pool, keyOf) {
    const due = pool.filter(v => store.wordDue(keyOf(v)));
    const fresh = pool.filter(v => store.wordNew(keyOf(v)));
    return { due, fresh, take: [...shuffle(due), ...fresh].slice(0, BATCH) };
  }

  function intro(pool, keyOf, text, run) {
    const b = batch(pool, keyOf);
    put(body, 
      h('p', { class: 'zh' }, text),
      h('div', { class: 'today' },
        h('div', { class: `stat${b.due.length ? ' hot' : ''}` }, h('b', null, String(b.due.length)), h('span', null, '到期该复习')),
        h('div', { class: 'stat' }, h('b', null, String(b.fresh.length)), h('span', null, '还没背过')),
        h('div', { class: 'stat' }, h('b', null, String(pool.length - b.due.length - b.fresh.length)), h('span', null, '背过、还没到期'))),
      h('div', { class: 'row' },
        b.take.length ? h('button', { type: 'button', class: 'btn primary big', onclick: () => run(b.take) }, `开始（${b.take.length} 个）`) : null,
        h('button', { type: 'button', class: b.take.length ? 'btn' : 'btn primary', onclick: () => run(shuffle(pool).slice(0, BATCH)) }, b.take.length ? '不管到没到期，随机来一组' : `今天没有到期的，随机来一组（${Math.min(BATCH, pool.length)} 个）`)));
  }

  function finished(n, missed, again) {
    if (off) { off(); off = null; }
    put(body, h('div', { class: 'card empty' },
      h('b', null, `这一组 ${n} 个练完了`),
      missed.size ? `其中 ${missed.size} 个第一次没答对：${[...missed].map(v => v.en).join('、')}。它们明天还会再出现。` : '全部一次答对。',
      h('div', { class: 'row', style: 'justify-content:center;margin-top:1rem' },
        h('button', { type: 'button', class: 'btn primary', onclick: again }, '再来一组'),
        h('a', { class: 'btn', href: `#/c/${cid}` }, '回课程页'))));
  }

  // ---------- 认词：看英文，四个中文里选一个 ----------
  function know() {
    intro(words, v => v.key, '看英文，选中文意思。答错的词这一组里会再出现一次。', run);

    function run(take) {
      const queue = [...take];
      const missed = new Set();
      let seen = 0;
      const step = () => {
        const v = queue.shift();
        if (!v) return finished(take.length, missed, know);
        seen++;
        const others = shuffle(c.vocab.filter(x => x.zh !== v.zh));
        const wrong = [...others.filter(x => x.kind === v.kind), ...others.filter(x => x.kind !== v.kind)].slice(0, 3);
        const opts = shuffle([v, ...wrong]);
        const more = h('div', { class: 'more', hidden: true });
        const nextBtn = h('button', { type: 'button', class: 'btn primary', hidden: true, onclick: step }, queue.length ? '下一个' : '看结果');
        let done = false;
        const btns = opts.map((x, j) => h('button', { type: 'button', class: 'wopt', onclick: () => choose(j) }, x.zh));
        function choose(j) {
          if (done) return;
          done = true;
          const ok = opts[j] === v;
          store.word(v.key, ok);
          if (!ok) { missed.add(v); queue.push(v); nextBtn.textContent = '下一个'; }
          btns.forEach((b, k) => { b.disabled = true; if (opts[k] === v) b.classList.add('right'); else if (k === j) b.classList.add('wrong'); });
          put(more, detail(v));
          more.hidden = false;
          nextBtn.hidden = false;
          nextBtn.focus();
        }
        put(body, 
          h('div', { class: 'qhead' }, h('span', { class: 'qno' }, `还剩 ${queue.length + 1} 个`), h('div', { class: 'bar' }, h('i', { style: `width:${Math.min(100, (seen - 1) / (seen + queue.length) * 100)}%` })), h('span', { class: 'tag' }, KIND[v.kind])),
          h('div', { class: 'card wcard' },
            h('div', { class: 'row', style: 'justify-content:center' }, h('span', { class: 'word' }, v.en), sayButton(v.en)),
            v.abbr ? h('div', { class: 'muted' }, `缩写 ${v.abbr}`) : null,
            h('div', { class: 'wopts' }, btns),
            more),
          h('div', { class: 'row' }, nextBtn, h('span', { class: 'kbd' }, '键盘：1–4 选，回车下一个')));
        keys(e => {
          if (e.metaKey || e.ctrlKey || e.altKey) return;
          const j = '1234'.indexOf(e.key);
          if (j >= 0 && j < opts.length && !done) { e.preventDefault(); choose(j); }
        });
      };
      step();
    }
  }

  // ---------- 默写：看中文，打英文 ----------
  function spell() {
    const marked = words.filter(v => v.spell);
    const useAll = query.get('all') === '1';
    const pool = marked.length && !useAll ? marked : words.filter(v => v.kind === 'term');
    if (!marked.length && !useAll) {
      put(body, empty('这里还没有标出"考试要写"的词',
        '只有考试里要自己写出来的词才值得默写。全选择题的课认得出来就够了，用"认词"。',
        h('a', { class: 'btn', href: `${link('spell')}&all=1` }, `还是想练：用全部 ${pool.length} 个术语默写`)));
      return;
    }
    const keyOf = v => `${v.key}#s`;
    intro(pool, keyOf, '看中文，把英文打出来。写错会标出漏掉、写多的字母，这一组里会再考一次。', run);

    function run(take) {
      const queue = [...take];
      const missed = new Set();
      const step = () => {
        if (off) { off(); off = null; }
        const v = queue.shift();
        if (!v) return finished(take.length, missed, spell);
        const input = h('input', { class: 'spell-in', type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': '英文', placeholder: '打英文，回车检查' });
        const out = h('div', { class: 'more', style: 'text-align:center' });
        const check = h('button', { type: 'button', class: 'btn primary', onclick: () => mark(false) }, '检查');
        const giveUp = h('button', { type: 'button', class: 'btn ghost', onclick: () => mark(true) }, '写不出来');
        const nextBtn = h('button', { type: 'button', class: 'btn primary', hidden: true, onclick: step }, '下一个');
        let done = false;
        function mark(blank) {
          if (done) return step();
          const typed = blank ? '' : input.value.trim().replace(/\s+/g, ' ');
          if (!typed && !blank) return;
          done = true;
          const ok = typed.toLowerCase() === v.en.toLowerCase();
          store.word(keyOf(v), ok);
          input.disabled = true;
          check.hidden = giveUp.hidden = true;
          nextBtn.hidden = false;
          if (ok) put(out, h('div', { class: 'verdict ok' }, '写对了'), detail(v));
          else {
            missed.add(v);
            queue.push(v);
            const d = diff(typed, v.en);
            put(out, 
              h('div', { class: 'small muted' }, '正确写法（红色是你漏掉或写错位置的字母）'),
              h('div', { class: 'diff' }, d.filter(([k]) => k !== 'extra').map(([k, ch]) => (k === 'miss' ? h('span', { class: 'miss' }, ch) : ch))),
              typed ? h('div', { class: 'small muted', style: 'margin-top:.6rem' }, '你写的') : null,
              typed ? h('div', { class: 'diff', style: 'font-size:1.2rem' }, d.filter(([k]) => k !== 'miss').map(([k, ch]) => (k === 'extra' ? h('span', { class: 'extra' }, ch) : ch))) : null,
              h('div', { class: 'row', style: 'justify-content:center;margin-top:.6rem' }, sayButton(v.en), h('span', { class: 'small muted' }, '这一组后面会再考它一次')));
          }
          nextBtn.focus();
        }
        put(body, 
          h('div', { class: 'qhead' }, h('span', { class: 'qno' }, `还剩 ${queue.length + 1} 个`), h('span', { class: 'tag' }, KIND[v.kind])),
          h('div', { class: 'card wcard' },
            h('div', { class: 'ask' }, v.zh),
            v.en.includes(' ') ? h('div', { class: 'small muted' }, `${v.en.split(' ').length} 个单词`) : null,
            input, out),
          h('div', { class: 'row' }, check, giveUp, nextBtn));
        input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); mark(false); } });
        input.focus();
      };
      step();
    }
  }

  // ---------- 词表 ----------
  function list() {
    let kind = 'all';
    const table = h('div');
    const hide = h('button', { type: 'button', class: 'chip', 'aria-pressed': 'false', onclick: () => {
      const on = !table.classList.contains('hide-zh');
      table.classList.toggle('hide-zh', on);
      hide.setAttribute('aria-pressed', String(on));
      if (!on) table.querySelectorAll('.zh.shown').forEach(el => el.classList.remove('shown'));
    } }, '先遮住中文');
    table.addEventListener('click', e => { const zh = e.target.closest('.zh'); if (zh) zh.classList.add('shown'); });
    const draw = () => {
      const rows = words.filter(v => kind === 'all' || v.kind === kind);
      put(table, h('div', { class: 'tbl-wrap' }, h('table', null,
        h('thead', null, h('tr', null, h('th', null, '英文'), h('th', null, '中文'), h('th', null, '熟练度'))),
        h('tbody', null, rows.map(v => {
          const r = store.wrec(v.key);
          return h('tr', null,
            h('td', null, h('div', { class: 'row', style: 'gap:.5rem;flex-wrap:nowrap' }, sayButton(v.en), h('span', { class: 'en' }, v.en, v.abbr ? h('span', { class: 'muted' }, ` (${v.abbr})`) : null))),
            h('td', null, h('div', { class: 'zh', style: 'color:var(--ink)' }, v.zh, v.note ? h('div', { class: 'small muted' }, v.note) : null)),
            h('td', null, h('span', { class: 'dots', title: r ? `第 ${r.box} 级` : '没背过' }, Array.from({ length: store.BOXES }, (_, i) => h('i', { class: r && i < r.box ? 'on' : null })))));
        })))));
    };
    draw();
    put(body, 
      h('div', { class: 'row' },
        seg([['all', `全部（${words.length}）`], ['term', `课程术语（${words.filter(v => v.kind === 'term').length}）`], ['word', `英语词（${words.filter(v => v.kind === 'word').length}）`]], kind, v => { kind = v; draw(); }),
        hide),
      table);
  }
}

// 答完后显示的词条详情
function detail(v) {
  return h('div', null,
    h('div', null, h('strong', { class: 'en' }, v.en), '　', v.zh),
    v.note ? h('div', { class: 'small zh' }, v.note) : null,
    v.eg ? h('div', { class: 'small', style: 'margin-top:.4rem' }, h('span', { class: 'en' }, v.eg.en), v.eg.zh ? h('div', { class: 'zh' }, v.eg.zh) : null) : null);
}

// 逐字母比对（最长公共子序列）：same 两边都有；miss 正确写法里有、你没写；extra 你多写的
function diff(typed, target) {
  const a = typed.toLowerCase(), b = target.toLowerCase();
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out = [];
  let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) { out.push(['same', target[j]]); i++; j++; }
    else if (j < b.length && (i >= a.length || dp[i][j + 1] >= dp[i + 1][j])) { out.push(['miss', target[j]]); j++; }
    else { out.push(['extra', typed[i]]); i++; }
  }
  return out;
}
