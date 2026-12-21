// 错题本：答错的、猜对的题。要有把握地连续答对 2 次才移出。

import { h, crumbs, empty } from '../dom.js';
import { course as loadCourse } from '../content.js';
import * as store from '../store.js';
import { rich } from '../gloss.js';
import { rightText, pickText } from '../qtypes.js';

const LAST = { wrong: ['上次答错', 'bad'], guess: ['上次猜对', 'gold'], ok: ['上次答对', 'ok'] };

export default async function review(root, [cid]) {
  const c = await loadCourse(cid);
  crumbs([[c.code, `#/c/${cid}`], ['错题本']]);
  const list = c.questions.filter(q => store.need(q.key) > 0).sort((a, b) => store.qrec(b.key).t - store.qrec(a.key).t);

  if (!list.length) {
    root.append(h('h1', null, '错题本'), empty('现在是空的', '答错的题、答对但说是猜的题，会自动进这里。', h('a', { class: 'btn primary', href: `#/c/${cid}/quiz` }, '去做题')));
    return;
  }

  const opt = { gloss: c.gloss };
  root.append(
    h('div', null, h('h1', null, '错题本'),
      h('p', { class: 'lead' }, `${list.length} 题。每题要有把握地连续答对 2 次才移出；重测时选项会打乱，有别的问法的题会换一种问法。`)),
    h('div', { class: 'row' }, h('a', { class: 'btn primary big', href: `#/c/${cid}/quiz?src=book&go=1` }, `重测全部（${list.length} 题）`)),
    h('p', { class: 'small muted' }, '想先自己再做一遍就直接点重测。下面每题点开能看答案和讲解。'),
    h('div', { class: 'stack' }, list.map(q => {
      const r = store.qrec(q.key);
      const right = rightText(q);
      const lastPick = [...r.hist].reverse().find(x => x.r === 'wrong' && x.pick != null);
      return h('details', { class: 'card' },
        h('summary', { style: 'cursor:pointer' },
          h('span', { class: `tag ${LAST[r.last][1]}` }, LAST[r.last][0]), ' ',
          h('span', { class: 'tag' }, `还要对 ${r.need} 次`), ' ',
          h('span', { class: 'en' }, q.stem.en)),
        h('div', { class: 'stack', style: 'margin-top:.8rem' },
          q.stem.zh ? h('p', { class: 'zh' }, q.stem.zh) : null,
          h('p', null, h('strong', null, '正确答案：'), h('span', { class: 'en' }, rich(right.en, opt)), right.zh ? `（${right.zh}）` : ''),
          lastPick && !q.variants && pickText(q, lastPick.pick) ? h('p', { class: 'zh' }, `我上次答的：${pickText(q, lastPick.pick)}`) : null,
          h('div', { class: 'rich' }, rich(q.explain, opt)),
          q.trap ? h('div', { class: 'trap rich' }, rich(q.trap, opt)) : null,
          q.pages ? h('p', { class: 'small muted' }, `课件第 ${q.pages} 页`) : null));
    })),
  );
}
