// 写大题：先自己用英文写 → 一条一条对照得分点 → 漏的收起来再补一次。#/c/课/write
// 规矩（改之前先看 CLAUDE.md）：
// - 一屏只做一件事。写之前不显示章节、考点、有哪几点。没头绪才点提示，提示一次给一层。
// - 不打分、不改语法：只找关键的说法写到没有（essay.js），认错了可以自己改。
// - 漏了、看了英文词、看完再补的，都不算会，明天再写。规则在 store.js 的 essayDone。

import { h, crumbs, empty, put, mark, verdict, progressHead, fullScreen } from '../dom.js';
import { course as loadCourse, essaysOf, groupsOf, scene } from '../content.js';
import * as store from '../store.js';
import { rich, closePop } from '../gloss.js';
import { check, marked } from '../essay.js';
import { answerPic } from '../player.js';

export default async function essays(root, [cid]) {
  const c = await loadCourse(cid);
  const all = await essaysOf(c);
  crumbs([[c.zh, `#/c/${cid}`], ['写大题']]);
  if (!all.length) {
    root.append(empty('这门课还没有大题', '内容加进来以后这里就能写。', h('a', { class: 'btn', href: `#/c/${cid}` }, '回课程页')));
    return;
  }

  const learn = () => store.settings().mode === 'learn';
  const opt = { gloss: c.gloss };
  const chapterOf = e => e.ch.split('-')[0];
  const nth = e => all.filter(x => chapterOf(x) === chapterOf(e)).indexOf(e);
  const worth = e => e.marks / e.points.length;
  const button = (text, fn, cls = 'primary') => h('button', { type: 'button', class: `btn ${cls}`, onclick: fn }, text);
  let off = null, saveLater = 0, flush = () => {}; // flush：把正在写的马上存好
  const screen = (nodes, listen) => {
    if (off) { off(); off = null; }
    closePop();
    put(root, nodes);
    scrollTo(0, 0);
    if (listen) off = listen();
  };
  let last = null; // 刚写过的那一道：回到清单时，它那一章是打开的
  list();
  return () => { flush(); if (off) off(); };

  // ---------- 有哪些题 ----------
  // 先写哪一道：写到一半的 → 到日子的 → 没写过的（每一章轮着来，一章里按文件里的先后）。都写过、都没到日子，就从最早到日子的开始。
  // 目录里写了 only 的课，“开始”只从那几章里出，和“今天这一轮”一样；想写别的章，在下面点
  function order() {
    const rank = e => { const r = store.essay(e.key); return r?.draft ? 0 : r?.n ? (r.due <= store.today() ? 1 : 3) : 2; };
    return all.filter(e => !c.only || c.only.includes(chapterOf(e)) || rank(e) < 2)
      .sort((a, b) => rank(a) - rank(b) || (rank(a) === 2 ? nth(a) - nth(b) : rank(a) ? store.essay(a.key).due - store.essay(b.key).due : 0));
  }
  function when(e) {
    const r = store.essay(e.key);
    if (r?.draft) return '写到一半';
    if (!r?.n) return '';
    const n = r.due - store.today();
    return n <= 0 ? '今天再写' : n === 1 ? '明天再写' : `${n} 天后再写`;
  }
  function list() {
    flush();
    fullScreen(false);
    screen([
      h('div', null, h('h1', null, '写大题'), h('p', { class: 'lead' }, '先自己用英文写，写完一条一条对照。')),
      h('div', { class: 'go' }, button(order().some(e => store.essay(e.key)?.draft) ? '接着写' : '开始', () => run(order())), h('span', { class: 'small muted' }, '一次一题，随时能停')),
      h('ul', { class: 'lines' }, groupsOf(c).map(g => [g, all.filter(e => g.chs.some(x => x.id === e.ch))]).filter(([, es]) => es.length).map(([g, es]) => {
        const did = es.filter(e => store.essay(e.key)?.n).length;
        return h('li', null, h('details', { class: 'fold essays', open: es.some(e => e === last || store.essay(e.key)?.draft) },
          h('summary', null, h('span', { class: 'no' }, g.name), h('b', null, g.zh || g.chs[0].zh), did ? h('span', { class: 'r' }, `写过 ${did} 道`) : null),
          h('ul', { class: 'todo' }, es.map(line))));
      })),
      h('p', { class: 'small muted' }, '分数按每一点一样多来算，只是练习用的，考试给几分看题目。'),
    ]);
    dispatchEvent(new Event('progress'));
  }

  function line(e, i) {
    const good = !!store.essay(e.key)?.last?.ok;
    return h('li', { class: good ? 'did' : null }, h('a', { href: `#/c/${cid}/write`, role: 'button', onclick: x => { x.preventDefault(); run([e, ...order().filter(y => y !== e)]); } },
      mark(good, i + 1), h('span', { class: 't' }, e.title), h('span', { class: 'r' }, when(e) || (e.kind === 'steps' ? '写过程' : ''))));
  }

  // ---------- 一道一道写 ----------
  function run(queue) {
    let i = 0;
    const next = () => { if (++i < queue.length) one(queue[i]); else list(); };
    one(queue[0]);

    function one(e) {
      last = e;
      const at = Date.now();
      let helped = 0;     // 0 没看提示；1 看了怎么答；2 看了英文词
      let first = null;   // 第一次对照时漏了哪几点。补写的时候用
      const saved = store.essay(e.key)?.draft || '';
      const pic = scene(c, `${cid}/${e.ch}/${e.note}`);
      const head = pct => progressHead({ quit: h('button', { type: 'button', class: 'quit', onclick: list }, '先停在这里'), pct, where: `${e.marks} 分，写 ${e.points.length} 点` });
      const stem = () => h('article', { class: 'q' },
        h('p', { class: 'stem en' }, rich(e.stem.en, learn() ? opt : { ...opt, kinds: ['word'] })),
        learn() ? h('p', { class: 'stem-zh zh' }, e.stem.zh) : null);
      fullScreen(true);
      write(saved);

      // 写。back：看过对照、收起来再补的那一次
      function write(text, back = false) {
        const box = h('textarea', { class: 'why-in essay-in en', rows: '9', spellcheck: 'false', autocapitalize: 'sentences', 'aria-label': '你的答案',
          placeholder: e.kind === 'steps' ? 'One step per line' : 'Write in English' });
        box.value = text;
        const go = button('写完了，对照', () => done());
        const ready = () => { go.disabled = !box.value.trim(); };
        let sent = false; // 交了以后输入框被拿掉，也会触发一次 blur，别又存成“写到一半”
        let kept = text;
        const keep = () => { clearTimeout(saveLater); if (sent || box.value === kept) return; kept = box.value; store.essayDraft(e.key, box.value.trim() ? box.value : ''); };
        flush = keep;
        const done = () => { if (sent) return; clearTimeout(saveLater); sent = true; told(box.value.trim(), back); };
        box.addEventListener('input', () => { ready(); clearTimeout(saveLater); saveLater = setTimeout(keep, 600); });
        box.addEventListener('blur', keep);
        box.addEventListener('keydown', x => { if (x.key === 'Enter' && (x.metaKey || x.ctrlKey) && box.value.trim()) { x.preventDefault(); done(); } });
        ready();

        const tips = h('div', { class: 'tips' });
        const drawTips = () => put(tips,
          helped >= 1 ? h('p', { class: 'zh' }, rich(e.how)) : null,
          helped >= 2 ? h('ul', { class: 'lines' }, e.points.map(p => h('li', { class: 'line' }, h('span', null, p.name), h('span', { class: 'r en' }, p.term)))) : null,
          helped < 2 && !back ? h('button', { type: 'button', class: 'link small', onclick: () => { helped++; drawTips(); } }, helped ? '还是写不出，看英文词' : '没头绪，提示一下') : null);
        drawTips();

        screen([
          head(back ? 75 : 25),
          stem(),
          back ? h('p', { class: 'small muted' }, `${first.length ? `还差 ${first.length} 点。对照收起来了，自己补上。` : '顺序写反了。对照收起来了，自己改过来。'}`) : null,
          h('div', { class: 'essay-w' }, box, tips),
          h('div', { class: 'qfoot plain' }, go, back ? null : button('不会，直接看', () => done(), 'ghost')),
          h('p', { class: 'kbd' }, e.kind === 'steps' ? '一步写一行，从第一步写到最后一步。⌘ 或 Ctrl + 回车＝对照' : '一点写一两句就够。⌘ 或 Ctrl + 回车＝对照'),
        ]);
        if (matchMedia('(hover: hover)').matches) { box.focus({ preventScroll: true }); box.setSelectionRange(box.value.length, box.value.length); }
      }

      // 对照
      async function told(text, back) {
        const res = check(e, text);
        const mine = res.map(r => r.hit); // 可以自己改
        const save = () => {
          const ok = !back && helped < 2 && mine.every(Boolean) && !res.some(r => r.late);
          return store.essayDone(e.key, { at, text, hit: mine.flatMap((x, j) => (x ? [j] : [])), ok });
        };
        save();
        const sc = await pic;
        if (!root.isConnected) return;

        const face = h('div'), foot = h('div', { class: 'qfoot' }), rows = h('ul', { class: 'points' });
        const draw = () => {
          const r = save(), n = mine.filter(Boolean).length, all = mine.length, late = res.some((x, j) => x.late && mine[j]);
          const days = r.due - store.today(), again = days <= 1 ? '明天再写一次。' : `${days} 天后再写一次。`;
          put(face, n === all && !late
            ? verdict(r.last.ok ? 'ok' : 'guess', back ? '都写到了' : `${all} 点都写到了`, helped >= 2 ? `这次看了英文词，${again}` : again)
            : n === all ? verdict('guess', '每一步都有，顺序写反了', again)
              : verdict(n ? 'guess' : 'bad', text ? `写到 ${n} 点，漏了 ${all - n} 点` : '先看一遍答案', text ? (late ? `顺序也有写反的。${again}` : again) : '看完收起来，自己写一次。'));
          put(rows, e.points.map((p, j) => row(p, j)));
          const more = i + 1 < queue.length ? '下一题' : '写完了';
          put(foot, n < all || late
            ? [button(!text ? '收起来，自己写' : n < all ? '收起来，补上漏的' : '收起来，改顺序', () => { first = mine.flatMap((x, j) => (x ? [] : [j])); write(text, true); }), button(more, next, '')]
            : button(more, next));
        };
        // 一个得分点。写到了的收成一行，点开看标准的说法；漏了的直接摊开
        function row(p, j) {
          const r = res[j], hit = mine[j];
          const flip = h('button', { type: 'button', class: 'link small', onclick: () => { mine[j] = !hit; draw(); } }, hit ? '其实没写到' : '其实写到了');
          const say = [h('p', { class: 'en' }, rich(p.en, opt)), h('p', { class: 'zh' }, p.zh)];
          const name = [h('b', { class: 'en' }, p.term), h('span', { class: 'zh' }, p.name)];
          const wrong = !hit ? null : r.near ? h('p', { class: 'warn small' }, `拼写差一点：你写的是 ${r.near.typed}，应该是 ${r.near.right}`)
            : r.late ? h('p', { class: 'warn small' }, '这一步写得太早了，前面还有别的步骤') : null;
          return h('li', { class: hit ? 'hit' : 'miss' }, mark(hit, j + 1),
            hit ? h('div', null, h('details', { class: 'fold' }, h('summary', null, name, h('span', { class: 'r' }, '标准写法')), h('div', { class: 'std' }, say, flip)), wrong)
              : h('div', null, h('div', { class: 'name' }, name), h('div', { class: 'std' }, say, text ? flip : null)));
        }
        draw();

        const copy = h('button', { type: 'button', class: 'link small', onclick: async () => {
          const note = `【复习站大题】${c.code} · ${e.id}\n题目：${e.stem.en}\n\n我写的：\n${text}\n\n得分点：\n${e.points.map((p, j) => `${j + 1}. ${p.term}（${p.name}）${mine[j] ? '' : '，我漏了'}`).join('\n')}\n\n请帮我改英文，说明哪里会丢分。`;
          try { await navigator.clipboard.writeText(note); copy.textContent = '已复制，贴给 Claude 就行'; } catch { copy.textContent = '这个浏览器不让复制'; }
        } }, '复制，让 Claude 改英文');

        screen([
          head(back ? 100 : 50),
          face,
          h('details', { class: 'toc' }, h('summary', null, '再看一眼题目'), h('div', { class: 'peek' }, h('p', { class: 'en' }, rich(e.stem.en, opt)), h('p', { class: 'zh small' }, e.stem.zh))),
          text ? h('section', { class: 'group' }, h('h2', null, '你写的', h('span', null, '标出来的是写到的关键说法')),
            h('p', { class: 'essay-mine en' }, marked(text, res).map(([t, on]) => (on ? h('mark', null, t) : t))), copy) : null,
          h('section', { class: 'group' }, h('h2', null, e.kind === 'steps' ? '按顺序' : '要写到的', h('span', null, `一点 ${worth(e)} 分`)), rows),
          answerPic(sc, 'essay', c.gloss, e.step),
          e.trap ? h('div', { class: 'trap rich' }, rich(e.trap, opt)) : null,
          h('details', { class: 'toc' }, h('summary', null, '连起来，一份完整的答案'),
            h('div', { class: 'peek essay-full en' }, e.kind === 'steps' ? h('ol', null, e.points.map(p => h('li', null, rich(p.en, opt)))) : h('p', null, rich(e.points.map(p => p.en).join(' '), opt)))),
          h('p', { class: 'small muted' }, `课件第 ${e.pages} 页 · 考点：${e.topic}`),
          foot,
        ]);
      }
    }
  }
}
