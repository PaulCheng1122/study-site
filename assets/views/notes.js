// 讲解页：一次只看一张卡。
//
// 旧版是三栏小字、英文句子当主角、十几张卡连成一长页，读起来挤，看了记不住。现在的规矩（别改回去）：
// - 一屏只讲一件事：开头一句话说清这张卡讲什么，下面最多三四块。
// - 中文是主角，英文跟在下面；考试要认的关键词加粗。
// - 术语一行一个：英文术语、中文名、一句中文、英文关键词。完整的英文说明点开才看。
// - 页面上少画框、少划线：同一个词一张卡只标一次虚线。
// - 画了图的卡：图在最上面，一步一句；文字收在下面，点开才看。上一步 / 下一步走完图，接着就是上一张 / 下一张。

import { h, crumbs, empty, put, icon } from '../dom.js';
import { course as loadCourse, chapterLabel, scenesOf } from '../content.js';
import * as store from '../store.js';
import { rich, sayButton, closePop } from '../gloss.js';
import { LEVEL } from '../plan.js';
import { player } from '../player.js';

export default async function notes(root, [cid, chid], query) {
  const c = await loadCourse(cid);
  const ch = c.chapters.find(x => x.id === chid);
  if (!ch) throw new Error(`没有这一章：${chid}`);
  crumbs([[c.zh, `#/c/${cid}`], [chapterLabel(ch)]]);
  if (!ch.notes.length) { root.append(empty('这一章还没有讲解', '')); return; }

  const place = `${cid}/${chid}`;
  const want = query.get('n') || store.place(place); // 没指定就回到上次看到的那张
  let i = Math.max(0, ch.notes.findIndex(n => n.id === want));
  let hideZh = false;
  let openText = false; // 有图的卡，文字版开着还是收着：换一张也保持
  let off = null;
  const pics = await scenesOf(c, ch.notes.map(n => n.key));

  const go = j => {
    if (j < 0 || j >= ch.notes.length || j === i) return;
    i = j;
    show();
    scrollTo(0, 0);
  };
  const onKey = e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  };
  show();
  return () => { if (off) off(); };

  function show() {
    if (off) { off(); off = null; }
    closePop();
    const n = ch.notes[i];
    const last = i === ch.notes.length - 1;
    store.setPlace(place, n.id);
    history.replaceState(null, '', `#/c/${cid}/notes/${chid}?n=${n.id}`); // 刷新、收藏都回到这一张；不触发重新渲染
    const opt = { gloss: c.gloss };

    const sheet = sheetOf(n, opt, chapterLabel(ch));
    sheet.classList.toggle('hide-zh', hideZh);
    sheet.addEventListener('click', e => {
      const zh = e.target.closest('.zh');
      if (zh && hideZh && !e.target.closest('.g')) zh.classList.add('shown');
    });

    const hide = h('button', { type: 'button', class: 'link', 'aria-pressed': String(hideZh), onclick: () => {
      hideZh = !hideZh;
      hide.textContent = hideZh ? '显示中文' : '遮住中文，考自己';
      sheet.classList.toggle('hide-zh', hideZh);
      hide.setAttribute('aria-pressed', String(hideZh));
      if (!hideZh) sheet.querySelectorAll('.zh.shown').forEach(el => el.classList.remove('shown'));
    } }, hideZh ? '显示中文' : '遮住中文，考自己');

    const goOn = !last
      ? { label: '下一张', go: () => go(i + 1) }
      : ch.questions.length
        ? { label: '看完了，去做题', go: () => { location.hash = `#/c/${cid}/quiz?ch=${ch.id}`; } }
        : { label: '看完了，回课程页', go: () => { location.hash = `#/c/${cid}`; } };
    const top = right => h('div', { class: 'lesson-top' }, h('span', null, `${chapterLabel(ch)}　第 ${i + 1}/${ch.notes.length} 张`), right);
    const list = h('details', { class: 'toc' },
      h('summary', null, `这一章的 ${ch.notes.length} 张卡`),
      h('ol', null, ch.notes.map((x, j) => h('li', null,
        h('button', { type: 'button', class: `link${j === i ? ' here' : ''}`, onclick: () => go(j) }, x.title)))));

    const sc = pics.get(n.key);
    if (sc) {
      const p = player(sc, {
        title: n.title, en: n.en, gloss: c.gloss, done: goOn, first: i ? () => go(i - 1) : null,
        side: end => (end || last ? null : h('button', { type: 'button', class: 'btn ghost', onclick: () => go(i + 1) }, '跳过这张')),
      });
      const words = h('details', { class: 'toc', open: openText }, h('summary', null, '看文字版'), h('div', { class: 'peek' }, h('p', { class: 'peek-top' }, hide), sheet));
      words.addEventListener('toggle', () => { openText = words.open; });
      put(root, top(), p.top, p.ctl, words, list);
      off = p.listen();
      return;
    }

    put(root,
      top(hide),
      sheet,
      h('div', { class: 'qfoot' },
        h('button', { type: 'button', class: 'btn primary', onclick: goOn.go }, goOn.label),
        i ? h('button', { type: 'button', class: 'btn', onclick: () => go(i - 1) }, '上一张') : null),
      list);
    document.addEventListener('keydown', onKey);
    off = () => document.removeEventListener('keydown', onKey);
  }
}

// 一张卡的正文（“今天这一轮”也用）。fallback：没写页码时左上角显示什么
export function sheetOf(n, opt, fallback = '') {
  return h('article', { class: 'sheet' },
    h('div', { class: 'sheet-meta' }, [n.pages ? `课件第 ${n.pages} 页` : fallback, LEVEL[n.level]].filter(Boolean).join(' · ')),
    h('h1', null, n.title),
    n.en ? h('div', { class: 'sheet-en en' }, rich(n.en, opt)) : null,
    n.gist ? h('p', { class: 'gist rich' }, rich(n.gist, opt)) : null,
    h('div', { class: 'blocks' }, (n.blocks || []).map(b => block(b, opt))));
}

// ---------- 一张卡里的各种块，写法见 CLAUDE.md 的"讲解"一节 ----------

function block(b, opt) {
  switch (b.type) {
    case 'p': return h('p', { class: 'rich' }, rich(b.text, opt));
    case 'def': return h('div', { class: 'defx' },
      h('div', { class: 'defx-term' }, h('span', { class: 'en' }, b.term), sayButton(b.term)),
      b.zh ? h('div', { class: 'defx-zh zh rich' }, rich(b.zh, opt)) : null,
      b.en ? h('div', { class: 'line-en en rich' }, rich(b.en, opt)) : null);
    case 'list': return h('ul', { class: 'says' }, b.items.map(it => h('li', null,
      it.zh ? h('div', { class: 'zh rich' }, rich(it.zh, opt)) : null,
      it.en ? h('div', { class: 'line-en en rich' }, rich(it.en, opt)) : null)));
    case 'terms': return terms([{ items: b.items }], opt);
    case 'groups': return terms(b.groups, opt);
    case 'flow': return h('div', { class: 'flow' }, b.steps.flatMap((s, j) => [
      j ? h('span', { class: 'arrow', 'aria-hidden': 'true' }, '→') : null,
      h('div', { class: 'step' }, h('span', { class: 'en' }, rich(s.en, opt)), s.zh ? h('span', { class: 'zh' }, s.zh) : null)]));
    case 'table': return h('div', { class: 'tbl-wrap' }, h('table', { class: b.head.length > 3 ? 'wide' : null },
      h('thead', null, h('tr', null, b.head.map(x => h('th', null, rich(x, opt))))),
      h('tbody', null, b.rows.map(r => h('tr', null, r.map(x => h('td', null, cell(x, opt))))))));
    case 'trap': return callout('is-trap', '陷阱', b.text, opt);
    case 'eg': return callout('is-eg', '例子', b.text, opt);
    case 'note': return callout('is-note', '说明', b.text, opt);
    default: return h('p', { class: 'muted small' }, `（不认识的块：${b.type}）`);
  }
}

const callout = (kind, label, text, opt) => h('div', { class: `callout ${kind}` },
  h('div', { class: 'callout-h' }, label),
  h('div', { class: 'rich' }, rich(text, opt)));

// 表格的格子：字符串；{en, zh}（一个术语）；或者数组（一格里竖着排几项）
function cell(x, opt) {
  if (Array.isArray(x)) return h('div', { class: 'cell-lines' }, x.map(y => h('div', null, cell(y, opt))));
  if (x && typeof x === 'object') return [h('span', { class: 'en cell-term' }, rich(x.en, opt)), x.zh ? h('span', { class: 'zh cell-zh' }, x.zh) : null];
  return h('span', { class: 'rich' }, rich(x, opt));
}

// 术语行。groups: [{ en?, zh?, items: [{ term, abbr?, name, tag?, zh?, en? }] }]
// 收起时只显示：英文术语、中文名、一句中文、英文关键词（en 里加粗的词）。点一行才展开完整的英文说明。
function terms(groups, opt) {
  const toggles = [];
  const body = groups.map(g => {
    const rows = h('div', { class: 'trows' }, g.items.map(it => row(it, opt, toggles)));
    if (!g.en && !g.zh) return rows;
    return h('section', { class: 'tgroup' },
      h('h3', { class: 'tgroup-h' }, g.en ? h('span', { class: 'en' }, rich(g.en, opt)) : null, g.zh ? h('span', { class: 'tgroup-zh' }, g.zh) : null),
      rows);
  });
  let open = false;
  const all = h('button', { type: 'button', class: 'link', onclick: () => {
    open = !open;
    toggles.forEach(t => t(open));
    all.textContent = open ? '全部收起' : '全部展开';
  } }, '全部展开');
  return h('div', { class: 'terms' },
    toggles.length ? h('div', { class: 'terms-bar' }, h('span', null, '点一行，看英文怎么说'), toggles.length > 1 ? all : null) : null,
    body);
}

function row(it, opt, toggles) {
  const keys = [...String(it.en || '').matchAll(/\*\*([^*]+)\*\*/g)].map(m => m[1]).slice(0, 3);
  const more = it.en
    ? h('div', { class: 'trow-more', hidden: true }, h('div', { class: 'line-en en rich' }, rich(it.en, opt)), sayButton(it.term))
    : null;
  const simple = !it.zh && !it.en; // 只有名字的行（比如一串标题），排得更紧一点
  const el = h('div', { class: `trow${more ? ' can' : ''}${simple ? ' simple' : ''}` },
    h('div', { class: 'trow-term en' }, it.term, it.abbr ? h('span', { class: 'abbr' }, it.abbr) : null),
    h('div', { class: 'trow-body' },
      it.name || it.tag ? h('div', { class: 'trow-name' }, it.name ? h('span', { class: 'zh' }, it.name) : null, it.tag ? h('span', { class: 'tag' }, it.tag) : null) : null,
      it.zh ? h('div', { class: 'trow-zh zh rich' }, rich(it.zh, opt)) : null,
      keys.length ? h('div', { class: 'trow-keys en' }, keys.map(k => h('span', null, h('span', { class: 'kw' }, k)))) : null,
      more),
    more ? h('span', { class: 'chev', 'aria-hidden': 'true' }, icon('next', 18)) : null);
  if (!more) return el;

  const toggle = to => {
    const on = typeof to === 'boolean' ? to : more.hidden;
    more.hidden = !on;
    el.classList.toggle('open', on);
    el.setAttribute('aria-expanded', String(on));
  };
  toggles.push(toggle);
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.setAttribute('aria-expanded', 'false');
  el.addEventListener('click', e => {
    if (e.target.closest('.g, .say')) return;
    el.querySelectorAll('.zh').forEach(z => z.classList.add('shown')); // 遮住中文时，点这一行就揭开这一行
    toggle();
  });
  el.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target === el) { e.preventDefault(); toggle(); }
  });
  return el;
}
