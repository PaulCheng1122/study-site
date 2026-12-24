// 检查大题：content/<课>/essays.json。平时不用单独跑，validate.py 会叫它（要装了 node）。
// 查：字段齐不齐、指的卡和图在不在、分数能不能平分、keys 认不认得出自己那句标准写法、会不会认到别的点上、题干有没有漏答案。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { check } from '../assets/essay.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'content');
const read = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const errs = [], warns = [], plain = s => String(s).replace(/\*\*/g, '');
let total = 0;

for (const c of read(path.join(root, 'courses.json')).courses) {
  const file = path.join(root, c.id, 'essays.json'), has = fs.existsSync(file);
  if (has !== !!c.essays) errs.push(`${c.id}: ${has ? '有 essays.json，但 courses.json 里没写 "essays": true' : 'courses.json 写了 "essays": true，但没有 essays.json'}`);
  if (!has) continue;
  const seen = new Set();
  for (const e of read(file).essays) {
    const w = `${c.id} 大题 ${e.id}`; total++;
    if (!/^[a-z0-9-]+$/.test(e.id || '') || seen.has(e.id)) errs.push(`${w}: id 重复，或者不是小写字母、数字、短横线`);
    seen.add(e.id);
    for (const k of ['title', 'ch', 'note', 'how', 'pages', 'topic']) if (!e[k]) errs.push(`${w}: 缺 ${k}`);
    if (!e.stem?.en || !e.stem?.zh) errs.push(`${w}: 题干要有 en 和 zh`);
    if (/\*\*/.test(JSON.stringify(e.stem || ''))) errs.push(`${w}: 题干不支持 **粗体**`);
    if (!['explain', 'steps'].includes(e.kind)) errs.push(`${w}: kind 只能是 explain（解释几样）或 steps（按顺序写过程），现在是 ${e.kind}`);
    const ch = (c.chapters || []).find(x => x.id === e.ch), note = ch && read(path.join(root, c.id, `${e.ch}.json`)).notes.find(n => n.id === e.note);
    if (!note) errs.push(`${w}: 没有 ${e.ch}/${e.note} 这张卡`);
    else if (ch.scenes && e.step != null) {
      const sc = (await import(pathToFileURL(path.join(root, c.id, 'scenes', `${e.ch}.js`))))[e.note];
      if (!sc?.frames[e.step]) errs.push(`${w}: step 指的第 ${e.step} 步没有图`);
    }
    const pts = e.points || [];
    if (pts.length < 2 || pts.length > 8) errs.push(`${w}: 得分点要 2–8 个，现在 ${pts.length} 个`);
    if (!(e.marks > 0) || (e.marks / pts.length * 2) % 1) errs.push(`${w}: ${e.marks} 分平分给 ${pts.length} 点，除不尽`);
    if (!String(e.stem?.en).includes(`(${e.marks} marks)`)) warns.push(`${w}: 英文题干最后没写 (${e.marks} marks)，或者和 marks 对不上`);
    if (pts.some(p => ['term', 'name', 'en', 'zh'].some(k => !p[k]) || !p.keys?.length)) { errs.push(`${w}: 每个得分点都要有 term、name、en、zh、keys`); continue; }
    const inStem = check({ ...e, kind: 'explain' }, e.stem.en);
    pts.forEach((p, j) => {
      const said = plain(p.en), n = said.split(/\s+/).length, on = check({ ...e, kind: 'explain' }, said);
      if (!on[j].hit || on[j].near) errs.push(`${w} 第 ${j + 1} 点: 照标准写法写，自己的 keys 也认不出来`);
      if (n > 28) warns.push(`${w} 第 ${j + 1} 点: 标准写法有 ${n} 个词，超过 28，太长记不住`);
      if (inStem[j].hit) errs.push(`${w} 第 ${j + 1} 点: keys 里有题干上就写着的词，抄题目也会算写到`);
    });
    const full = check(e, pts.map(p => plain(p.en)).join('\n'));
    if (full.some(r => !r.hit || r.late)) errs.push(`${w}: 把标准写法从头连起来，也不能全部认对（第 ${full.flatMap((r, j) => (!r.hit || r.late ? [j + 1] : [])).join('、')} 点）`);
    // 漏写一点，要看得出来：把其他点连起来，这一点不该被认成写到了
    pts.forEach((p, j) => { const rest = check({ ...e, kind: 'explain' }, pts.filter(x => x !== p).map(x => plain(x.en)).join('\n')); if (rest[j].hit) warns.push(`${w} 第 ${j + 1} 点: 没写这一点，也会被认成写到了（别的点里有它的 keys）`); });
  }
}
for (const m of errs) console.log(`错误  ${m}`);
for (const m of warns) console.log(`提醒  ${m}`);
if (total) console.log(`大题 ${total} 道`);
