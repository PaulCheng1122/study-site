// 讲解页：一章的知识点卡片。英文原话在上、中文在下；可以先遮住中文自己读。

import { h, crumbs, empty } from '../dom.js';
import { course as loadCourse, chapterLabel } from '../content.js';
import { rich, sayButton } from '../gloss.js';

export default async function notes(root, [cid, chid]) {
  const c = await loadCourse(cid);
  const ch = c.chapters.find(x => x.id === chid);
  if (!ch) throw new Error(`没有这一章：${chid}`);
  crumbs([[c.code, `#/c/${cid}`], [chapterLabel(ch)]]);
  const opt = { gloss: c.gloss };

  const hide = h('button', { type: 'button', class: 'chip', 'aria-pressed': 'false', onclick: () => {
    const on = !root.classList.contains('hide-zh');
    root.classList.toggle('hide-zh', on);
    hide.setAttribute('aria-pressed', String(on));
    if (!on) root.querySelectorAll('.zh.shown').forEach(el => el.classList.remove('shown'));
  } }, '先遮住中文');
  root.addEventListener('click', e => {
    const zh = e.target.closest('.zh');
    if (zh && root.classList.contains('hide-zh') && !e.target.closest('.g')) zh.classList.add('shown');
  });

  root.append(h('div', null,
    h('div', { class: 'small muted' }, chapterLabel(ch), ch.source ? ` · ${ch.source}` : ''),
    h('h1', { class: 'en' }, ch.en),
    h('p', { class: 'lead' }, ch.zh),
    h('div', { class: 'row', style: 'margin-top:.8rem' }, hide, h('span', { class: 'small muted' }, '遮住以后，点哪句显示哪句的中文'))));

  if (!ch.notes.length) { root.append(empty('这一章还没有讲解', '')); return; }

  root.append(h('div', { class: 'stack' }, ch.notes.map(n => h('article', { class: 'card note' },
    h('div', { class: 'spread' },
      h('h2', null, n.title, n.en ? h('span', { class: 'sub' }, `  ${n.en}`) : null),
      n.pages ? h('span', { class: 'pages' }, `课件第 ${n.pages} 页`) : null),
    h('div', { class: 'blocks', style: 'margin-top:.8rem' }, (n.blocks || []).map(b => block(b, opt)))))));

  root.append(h('div', { class: 'row' },
    ch.questions.length ? h('a', { class: 'btn primary', href: `#/c/${cid}/quiz?ch=${ch.id}` }, `做这一章的题（${ch.questions.length}）`) : null,
    ch.vocab.length ? h('a', { class: 'btn', href: `#/c/${cid}/vocab?ch=${ch.id}` }, `背这一章的词（${ch.vocab.length}）`) : null));
}

const pair = (it, opt) => h('div', { class: 'pair' },
  it.en ? h('span', { class: 'en' }, rich(it.en, opt)) : null,
  it.zh ? h('span', { class: 'zh rich' }, rich(it.zh, opt)) : null);

function cell(x, opt) {
  if (x && typeof x === 'object') return pair(x, opt);
  return h('span', { class: 'rich' }, rich(x, opt));
}

// 讲解卡里能用的几种块，见 CLAUDE.md 的"讲解"一节
function block(b, opt) {
  switch (b.type) {
    case 'p': return h('p', { class: 'rich' }, rich(b.text, opt));
    case 'def': return h('div', { class: 'def' }, h('div', { class: 'row', style: 'gap:.5rem' }, h('span', { class: 'term' }, b.term), sayButton(b.term)), pair(b, opt));
    case 'list': return h('div', null, b.items.map(it => pair(it, opt)));
    case 'flow': return h('div', { class: 'flow' }, b.steps.flatMap((s, i) => [
      i ? h('span', { class: 'arrow', 'aria-hidden': 'true' }, '→') : null,
      h('div', { class: 'step' }, h('span', { class: 'en' }, rich(s.en, opt)), s.zh ? h('span', { class: 'zh' }, s.zh) : null)]));
    case 'groups': return h('div', { class: 'groups' }, b.groups.map(g => h('div', { class: 'group' },
      h('h3', null, g.en, g.zh ? h('small', null, g.zh) : null),
      h('ul', null, g.items.map(it => h('li', null, h('span', { class: 'en' }, rich(it.en, opt)), it.zh ? h('span', { class: 'zh rich' }, rich(it.zh, opt)) : null))))));
    case 'table': return h('div', { class: 'tbl-wrap' }, h('table', null,
      h('thead', null, h('tr', null, b.head.map(x => h('th', null, x)))),
      h('tbody', null, b.rows.map(r => h('tr', null, r.map(x => h('td', null, cell(x, opt))))))));
    case 'trap': return h('div', { class: 'trap rich' }, rich(b.text, opt));
    case 'eg': return h('div', { class: 'eg rich' }, rich(b.text, opt));
    default: return h('p', { class: 'muted small' }, `（不认识的块：${b.type}）`);
  }
}
