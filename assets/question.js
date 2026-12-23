// 一道题在屏幕上的两面：作答前 askCard，答完以后 toldCard。做题页（quiz.js）和“今天这一轮”（round.js）共用。
// 这里只管一道题长什么样、怎么判；一轮有几题、记到哪、下一步去哪，由调用的页面决定。
// 两个函数都返回 { stim 材料, side 要显示的节点, listen() 挂键盘，返回撤掉的函数 }。

import { h, shuffle, verdict as face } from './dom.js';
import { rich } from './gloss.js';
import { typeOf, optionsOf, rightIndex, rightText, badgeOf, checkGap, limitText, limitZh, diff, near } from './qtypes.js';
import { passagePane, audioPane } from './stimulus.js';
import { formId, pointKey } from './content.js';

// 准备一道题：fi 是第几种问法（0 是原题）。选择题的选项每次打乱。
export function prepare(c, q, fi) {
  const f = { ...q, ...[q, ...(q.variants || [])][fi] };
  const opts = optionsOf(f);
  return { q, f, fi, form: formId(q, fi), point: pointKey(c.id, q, f), stim: c.stimulus(q.ch, f), opts: typeOf(f) === 'mcq' && f.shuffle !== false ? shuffle(opts) : opts };
}

// 存进度时要的几样东西
export const record = r => ({ ok: r.ok, guess: r.guess, pick: r.pick, why: r.why, point: r.it.point, form: r.it.form });

// 作答前。learn：带不带中文；warm：新知识点前面的热身题，只有“就选这个”，不问有没有把握
export function askCard(it, { gloss, learn, warm = false, onsubmit }) {
  const f = it.f;
  const type = typeOf(f);
  const opt = { gloss, kinds: learn ? null : ['word'] };
  let picked = null, lookups = 0, plays = 0;

  const btn = (cls, text, guess, gaveUp) => h('button', { type: 'button', class: `btn ${cls}`, disabled: !gaveUp, onclick: () => submit(guess, gaveUp) }, text);
  const answers = warm ? [btn('primary', '就选这个', true)] : [btn('', '猜的', true), btn('primary', '有把握', false)];
  const hint = h('span', { class: 'hint' }, it.opts.length && type !== 'gap' ? '先选一个' : '先写答案');
  const noIdea = btn('ghost', warm ? '没头绪' : '不会', true, true);
  const whyIn = warm ? null : h('textarea', { class: 'why-in', rows: '1', placeholder: '一句话说说为什么（可以不写）', 'aria-label': '为什么' }); // 选了才看得见，但位置一直留着：下面的按钮不会往下跳
  if (whyIn) whyIn.style.visibility = 'hidden';
  const ready = on => { answers.forEach(b => { b.disabled = !on; }); if (whyIn && on) whyIn.style.visibility = ''; hint.textContent = on ? (picked == null ? '交答案' : `交答案 ${badgeOf(f, picked)}`) : type === 'gap' ? '先写答案' : '先选一个'; };

  // 选择、判断：点选项
  const els = it.opts.map((o, j) => h('div', {
    class: 'opt', role: 'radio', 'aria-checked': 'false', tabindex: '0',
    onclick: () => choose(j), // 点到词上也算选了这一项，同时弹出词义。以前只弹词义，看着像选了，其实没有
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
    const r = { it, why: whyIn ? whyIn.value.trim() : '', lookups, plays, typed: '', o: null, over: false, hit: false };
    if (type === 'gap') {
      r.typed = gaveUp ? '' : gapIn.value.trim().replace(/\s+/g, ' ');
      const res = r.typed ? checkGap(f, r.typed) : { ok: false, hit: false, over: false };
      Object.assign(r, { ok: res.ok, hit: res.hit, over: res.over, pick: r.typed || null });
    } else {
      r.o = gaveUp ? null : it.opts[picked];
      r.ok = !!r.o && r.o.i === rightIndex(f);
      r.pick = r.o ? r.o.i : null;
    }
    r.guess = r.ok && !!guess;
    onsubmit(r);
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
  const enter = warm ? '回车＝就选这个' : '回车＝有把握提交';

  return {
    stim,
    side: [
      h('article', { class: 'q' },
        h('p', { class: 'stem en' }, rich(f.stem.en, opt)),
        learn && f.stem.zh ? h('p', { class: 'stem-zh zh' }, f.stem.zh) : null,
        type === 'gap' ? [limit, gapIn] : h('div', { class: 'opts', role: 'radiogroup', 'aria-label': '选项' }, els)),
      whyIn,
      h('div', { class: `qfoot${type === 'gap' ? ' plain' : ''}` }, hint, answers, noIdea),
      h('p', { class: 'kbd' }, type === 'gap' ? `${enter}。拼写要对，大小写不计较。` : `键盘：字母或数字选，${enter}`)],
    listen() {
      document.addEventListener('keydown', onKey);
      document.addEventListener('gloss', onGloss);
      return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('gloss', onGloss); };
    },
  };
}

// 答完以后：对错、每个选项为什么对 / 为什么错、讲解、答案在材料的哪一句
// say：{ ok, guess, bad } 三种结果下面那行小字；pic：这个点的图里对应的那一步（没有就 null）；more：讲解后面再加的东西
export function toldCard(r, { gloss, exam, say, pic = null, more = null, next, nextLabel }) {
  const { it, o, ok } = r;
  const f = it.f;
  const type = typeOf(f);
  const opt = { gloss };
  const right = rightText(f);
  const rightAt = it.opts.findIndex(x => x.i === rightIndex(f));

  const wrongLine = type === 'gap'
    ? (r.typed ? (r.hit && r.over ? `词是对的，但超过了字数限制（${limitZh(f)}），雅思里这样算错。` : `你写的是“${r.typed}”，正确答案是 ${right.en}。`) : `正确答案是 ${right.en}。`)
    : (o ? `你选了 ${badgeOf(f, it.opts.indexOf(o))}，正确答案是 ${badgeOf(f, rightAt)}。` : `正确答案是 ${badgeOf(f, rightAt)}。`);
  const verdict = ok && !r.guess ? face('ok', '答对了', say.ok)
    : ok ? face('guess', '答对了，不过是猜的', say.guess)
      : face('bad', (type === 'gap' ? r.typed : o) ? '答错了' : '这题不会', `${wrongLine}${say.bad}`);

  // 填空题：正确写法；写得差不多时逐字母标出差在哪
  const close = type === 'gap' && !ok && r.typed && !r.hit && near(r.typed, f.answers[0]);
  const gapBox = type !== 'gap' ? null : h('div', { class: 'gap-result' },
    h('div', { class: 'muted small' }, '正确答案'),
    close ? spelling(r.typed, f.answers[0]).right : h('div', { class: 'diff' }, f.answers[0]),
    f.answers.length > 1 ? h('div', { class: 'zh small' }, `也算对：${f.answers.slice(1).join('、')}`) : null,
    close ? [h('div', { class: 'muted small', style: 'margin-top:.6rem' }, '你写的（红色是漏掉的字母，划掉的是多写的）'), spelling(r.typed, f.answers[0]).mine] : null);

  const src = [f.pages ? `课件第 ${f.pages} 页` : null, f.topic ? `考点：${f.topic}` : null].filter(Boolean).join(' · ');
  const onKey = e => {
    if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && !e.target.closest('button, a, .g, textarea, input, summary')) { e.preventDefault(); next(); }
  };
  const stim = !it.stim ? null
    : it.stim.kind === 'passage' ? passagePane(it.stim.item, { opt, at: f.at })
      : audioPane(it.stim.item, { opt, at: f.at, revealed: true });

  return {
    stim,
    side: [
      verdict,
      pic,
      h('article', { class: 'q' },
        h('p', { class: 'stem en' }, rich(f.stem.en, opt)),
        f.stem.zh ? h('p', { class: 'stem-zh zh' }, f.stem.zh) : null,
        gapBox,
        type === 'gap' ? null : h('div', { class: 'opts' }, it.opts.map((x, j) => h('div', { class: `opt done${j === rightAt ? ' right' : x === o ? ' wrong' : ''}` },
          h('span', { class: 'letter' }, badgeOf(f, j)),
          h('span', { class: 'en' }, rich(x.en, opt)),
          x.zh ? h('span', { class: 'zh' }, x.zh) : null,
          x.why ? h('span', { class: 'why rich' }, rich(x.why, opt)) : null))),
        h('div', { class: 'explain' },
          h('div', { class: 'rich' }, rich(f.explain, opt)),
          f.trap ? h('div', { class: 'trap rich' }, rich(f.trap, opt)) : null,
          r.why ? h('div', { class: 'mine' }, `你写的理由：${r.why}`) : null,
          f.at && it.stim ? h('div', { class: 'src' }, it.stim.kind === 'passage' ? '答案所在的那一句已经在文章里标出来了。' : '答案所在的那一句已经在录音原文里标出来了。') : null,
          r.lookups && exam ? h('div', { class: 'src' }, `这题作答前查了 ${r.lookups} 次词。`) : null,
          r.plays > 1 ? h('div', { class: 'src' }, `这题录音听了 ${r.plays} 遍。考试只放一遍。`) : null,
          src ? h('div', { class: 'src' }, src) : null)),
      more,
      h('div', { class: 'qfoot' }, h('button', { type: 'button', class: 'btn primary', onclick: next }, nextLabel))],
    listen() {
      document.addEventListener('keydown', onKey);
      return () => document.removeEventListener('keydown', onKey);
    },
  };
}

// 逐字母比对的两行：right 正确写法（红色是漏掉的），mine 你写的（划掉的是多写的）
export function spelling(typed, target) {
  const d = diff(typed, target);
  return {
    right: h('div', { class: 'diff' }, d.filter(([k]) => k !== 'extra').map(([k, ch]) => (k === 'miss' ? h('span', { class: 'miss' }, ch) : ch))),
    mine: h('div', { class: 'diff', style: 'font-size:1.15rem' }, d.filter(([k]) => k !== 'miss').map(([k, ch]) => (k === 'extra' ? h('span', { class: 'extra' }, ch) : ch))),
  };
}
