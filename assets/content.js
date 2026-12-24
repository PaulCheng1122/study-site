// 读 content/ 里的课程内容。内容格式见仓库根目录的 CLAUDE.md。

import { buildGloss } from './gloss.js';
import * as store from './store.js';

const files = new Map();
const built = new Map();

// 一次要读十几份，网络不稳时偶尔有一份读不到：隔一会儿再试两次。
// 还是不行就报错，但不记住这次失败，换一页或再点一下会重新读
async function load(path) {
  for (let n = 0; ; n++) {
    try {
      const r = await fetch(path);
      if (!r.ok) throw new Error(`${path} 读不出来（${r.status}）`);
      return await r.json();
    } catch (e) {
      if (n === 2) throw e;
      await new Promise(ok => setTimeout(ok, 400 * (n + 1)));
    }
  }
}

// 同一样东西只读一次；读失败的不留着
function once(map, key, make) {
  if (!map.has(key)) {
    const p = make();
    map.set(key, p);
    p.catch(() => map.delete(key));
  }
  return map.get(key);
}

const getJSON = path => once(files, path, () => load(path));

export async function courses() {
  return (await getJSON('content/courses.json')).courses;
}
// 首页“今天”放哪门课，由目录开头的 today 决定
export const todayCourse = async () => (await getJSON('content/courses.json')).today;

export function course(id) {
  return once(built, id, () => make(id)).then(c => {
    if (c.points.length) store.adopt(id, c.points); // 每次都问一下：在设置里导入了老存档以后也要换算
    return c;
  });
}

async function make(id) {
  const meta = (await courses()).find(c => c.id === id);
  if (!meta) throw new Error(`没有这门课：${id}`);
  const chapters = await Promise.all((meta.chapters || []).map(async ch => {
    const data = await getJSON(`content/${id}/${ch.id}.json`);
    const base = `${id}/${ch.id}`;
    return {
      ...ch,
      notes: (data.notes || []).map(n => ({ ...n, key: `${base}/${n.id}`, ch: ch.id })),
      passages: data.passages || [],
      audios: (data.audios || []).map(a => ({ ...a, key: `${base}/${a.id}` })),
      questions: (data.questions || []).map(q => ({ ...q, key: `${base}/${q.id}`, ch: ch.id })),
      vocab: (data.vocab || []).map(v => ({ kind: 'term', ...v, key: `${base}/${v.id}`, ch: ch.id })),
    };
  }));
  const vocab = chapters.flatMap(c => c.vocab);
  // 一道题带的材料：文章或录音。f 是这道题当前的问法
  const stimulus = (chId, f) => {
    const ch = chapters.find(x => x.id === chId);
    const passage = ch && f.passage ? ch.passages.find(p => p.id === f.passage) : null;
    const audio = ch && f.audio ? ch.audios.find(a => a.id === f.audio) : null;
    return passage ? { kind: 'passage', item: passage } : audio ? { kind: 'audio', item: audio } : null;
  };
  const questions = chapters.flatMap(c => c.questions);
  return { ...meta, chapters, questions, vocab, gloss: buildGloss(vocab), stimulus, points: makePoints(id, chapters, questions) };
}

// 一张标了 level 的讲解卡 = 一个“点”，下面挂着考它的所有问法。没有题的卡不算（没法考）。
// 题用 note 说自己属于哪张卡；某一种问法考的是别的卡，就在那种问法里另写 note。
// group：同一个 group 的内容相近（w09-1、w09-2 都是 w09）
function makePoints(id, chapters, questions) {
  const points = chapters.flatMap(ch => ch.notes).filter(n => n.level)
    .map(n => ({ key: n.key, note: n, level: n.level, ch: n.ch, group: n.ch.split('-')[0], forms: [] }));
  const byKey = new Map(points.map(p => [p.key, p]));
  for (const q of questions) {
    const all = [q, ...(q.variants || [])];
    all.forEach((f, fi) => byKey.get(pointKey(id, q, f))?.forms.push({ id: formId(q, fi), q: q.key, fi, of: all.length }));
  }
  return points.filter(p => p.forms.length);
}
// 会动的图：content/<课>/scenes/<章>.js，按卡的 id 导出，用到哪一章才读哪一章。
// 目录里写了 "scenes": true 的章才有。读不出来就当没有，页面照旧显示文字卡
const drawn = new Map();
export async function scene(c, key) {
  const [, ch, id] = key.split('/');
  if (!c.chapters.find(x => x.id === ch)?.scenes) return null;
  const at = `${c.id}/${ch}`, file = `../content/${c.id}/scenes/${ch}.js`;
  try { return (await once(drawn, at, () => import(file).catch(() => import(`${file}?2`))))[id] || null; }   // 漏了就再读一次
  // 新旧文件混着也会读不出来：把这两个文件重新下载好，下次打开就有图
  catch (e) {
    console.warn(`图没读出来：${at}`, e);
    for (const f of [`${ch}.js`, 'parts.js']) fetch(`content/${c.id}/scenes/${f}`, { cache: 'reload' }).catch(() => {});
    return null;
  }
}
// 一次要好几张：[key, …] → Map(key → 图)，没有图的不在里面
export async function scenesOf(c, keys) {
  const all = await Promise.all([...new Set(keys)].map(async k => [k, await scene(c, k)]));
  return new Map(all.filter(([, s]) => s));
}

// 大题：content/<课>/essays.json，目录里写了 "essays": true 的课才有。打开大题那一页才读
export async function essaysOf(c) {
  if (!c.essays) return [];
  return (await getJSON(`content/${c.id}/essays.json`)).essays.map(e => ({ ...e, key: `${c.id}/essays/${e.id}` }));
}

export const formId = (q, fi) => `${q.id}.${fi}`;
export const pointKey = (cid, q, f) => (f.note || q.note ? `${cid}/${q.ch}/${f.note || q.note}` : null);

// 同一周（同一章）的几份放在一起：[{ name, zh, en, pic, chs }]。zh、en、pic 写在目录的 groups 里，没写就没有
export function groupsOf(c) {
  const out = new Map();
  for (const ch of c.chapters) {
    const name = chapterLabel(ch).replace(/\s*[①-⑳]$/, '');
    if (!out.has(name)) out.set(name, { ...(c.groups || []).find(g => g.name === name), name, chs: [] });
    out.get(name).chs.push(ch);
  }
  return [...out.values()];
}
export const chapterLabel = ch => (ch.no != null ? `第 ${ch.no} 章` : ch.label || ch.id);
