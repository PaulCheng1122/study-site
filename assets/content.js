// 读 content/ 里的课程内容。内容格式见仓库根目录的 CLAUDE.md。

import { buildGloss } from './gloss.js';

const files = new Map();
const built = new Map();

function getJSON(path) {
  if (!files.has(path)) {
    files.set(path, fetch(path).then(r => {
      if (!r.ok) throw new Error(`${path} 读不出来（${r.status}）`);
      return r.json();
    }));
  }
  return files.get(path);
}

export async function courses() {
  return (await getJSON('content/courses.json')).courses;
}

export function course(id) {
  if (!built.has(id)) built.set(id, make(id));
  return built.get(id);
}

async function make(id) {
  const meta = (await courses()).find(c => c.id === id);
  if (!meta) throw new Error(`没有这门课：${id}`);
  const chapters = await Promise.all((meta.chapters || []).map(async ch => {
    const data = await getJSON(`content/${id}/${ch.id}.json`);
    const base = `${id}/${ch.id}`;
    return {
      ...ch,
      notes: data.notes || [],
      passages: data.passages || [],
      audios: data.audios || [],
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
  return { ...meta, chapters, questions: chapters.flatMap(c => c.questions), vocab, gloss: buildGloss(vocab), stimulus };
}

export const chapterLabel = ch => (ch.no != null ? `第 ${ch.no} 章` : ch.label || ch.id);
