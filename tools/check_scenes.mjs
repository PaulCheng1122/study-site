// 检查会动的图：content/<课>/scenes/<章>.js。平时不用单独跑，validate.py 会叫它（要装了 node）。
//   node tools/check_scenes.mjs            全部
//   node tools/check_scenes.mjs w10-1      只看一章，并列出每张图几步
// 查：id 对得上卡、步数、一句话多长、at / after 指的步在不在、有没有画出画布、字有没有超出格子。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'content');
const only = process.argv[2];
const errs = [], warns = [];
const TONES = ['', 'a', 'b', 'l', 'bad', 'ok', 'dim'];
const plain = s => s.replace(/\*\*/g, '').replace(/\[\w+:(.+?)\]/g, '$1');
// 大概多宽：中文算一个字宽，英文算六成
const width = (n, t) => { const size = /big/.test(n.cls || '') ? 14 : /data/.test(n.cls || '') ? 13.5 : 12; const mono = n.k === 'cell' ? !/word/.test(n.cls || '') : /mono/.test(n.cls || ''); return Math.max(...String(t).split('\n').map(r => [...r].reduce((w, c) => w + (c.charCodeAt(0) > 0x2e80 ? size : size * (mono ? 0.6 : 0.56)), 0))); };

let total = 0;
for (const c of JSON.parse(fs.readFileSync(path.join(root, 'courses.json'), 'utf8')).courses) for (const ch of c.chapters || []) {
  const file = path.join(root, c.id, 'scenes', `${ch.id}.js`), has = fs.existsSync(file);
  if (has !== !!ch.scenes) errs.push(`${c.id}/${ch.id}: ${has ? '画了图，但 courses.json 里没写 "scenes": true' : 'courses.json 写了 "scenes": true，但没有图的文件'}`);
  if (!has || (only && only !== ch.id)) continue;
  const data = JSON.parse(fs.readFileSync(path.join(root, c.id, `${ch.id}.json`), 'utf8'));
  const forms = new Map(); // 问法 → 属于哪张卡
  for (const q of data.questions) [q, ...(q.variants || [])].forEach((f, i) => forms.set(`${q.id}.${i}`, f.note || q.note));
  const mod = await import(pathToFileURL(file));
  for (const [id, sc] of Object.entries(mod)) {
    const w = `${c.id}/${ch.id} 图 ${id}`; total++;
    if (!data.notes.some(n => n.id === id)) { errs.push(`${w}: 没有这张卡`); continue; }
    const n = sc.frames.length;
    if (only) console.log(`${id}: ${n} 步`);
    if (n < 4 || n > 8) warns.push(`${w}: ${n} 步，最好 5–8 步`);
    const ok = i => Number.isInteger(i) && i >= 0 && i < n;
    if (!ok(sc.after)) errs.push(`${w}: after 要指一步，现在是 ${sc.after}`);
    if (!Array.isArray(sc.cover) || !ok(sc.cover[0])) errs.push(`${w}: cover 要写 [第几步, 画布的哪一块]`);
    else { // 首页小图里字是藏起来的：挑的那一步要有东西可看，也别切掉半边
      const [vx, vy, vw, vh] = sc.cover[1].split(' ').map(Number), shapes = Object.values(sc.frames[sc.cover[0]].draw).filter(o => o.k !== 'text');
      if (shapes.length < 2) warns.push(`${w}: cover 那一步几乎只有字，小图会是空的`);
      if (shapes.some(o => o.w && (o.x < vx || o.y < vy || o.x + o.w > vx + vw || o.y + o.h > vy + vh))) warns.push(`${w}: cover 把格子切掉了一块`);
    }
    for (const [k, i] of Object.entries(sc.at || {})) {
      if (!ok(i)) errs.push(`${w}: at.${k} 指的第 ${i} 步不存在`);
      const mine = k.includes('.') ? forms.get(k) === id : [...forms].some(([f, note]) => f.startsWith(`${k}.`) && note === id);
      if (!mine) errs.push(`${w}: at 里的 ${k} 不是考这张卡的题`);
    }
    sc.frames.forEach((f, i) => {
      const x = `${w} 第 ${i + 1} 步`, len = [...plain(f.say)].length;
      if (len > 42) warns.push(`${x}: 一句话 ${len} 个字，太长`);
      for (const m of `${f.say}${f.en || ''}`.matchAll(/\[(\w+):/g)) if (!TONES.includes(m[1])) errs.push(`${x}: 不认识的颜色 ${m[1]}`);
      for (const [key, o] of Object.entries(f.draw)) {
        const y = `${x} ${key}`;
        if (!TONES.includes(o.tone || '')) errs.push(`${y}: 不认识的颜色 ${o.tone}`);
        const tw = o.t ? width(o, o.t) : 0;
        let [l, r, t, b] = [o.x, o.x, o.y, o.y];
        if (o.w) { r += o.w; b += o.h; if (tw > o.w - (o.k === 'box' ? 12 : o.mid ? 4 : 9)) warns.push(`${y}: “${o.t}” 可能比格子宽`); }
        else if (o.k === 'text') { if (o.mid) { l -= tw / 2; r += tw / 2; } else if (o.end) l -= tw; else r += tw; }
        else if (o.r) { l -= o.r; r += o.r; t -= o.r; b += o.r; }
        else if (o.x2 != null) { r = Math.max(o.x, o.x2); l = Math.min(o.x, o.x2); t = Math.min(o.y, o.y2); b = Math.max(o.y, o.y2); }
        else if (o.pts) { const xs = o.pts.map(p => o.x + p[0]), ys = o.pts.map(p => o.y + p[1]); [l, r, t, b] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]; }
        if ([l, r, t, b].some(Number.isNaN)) errs.push(`${y}: 坐标算出来不是数`);
        else if (l < 0 || r > 360 || t < 0 || b > 300) warns.push(`${y}: 画到画布外面了（${[l, r, t, b].map(Math.round)}）`);
      }
    });
  }
}
if (!only) console.log(`${total} 张会动的图`);
warns.forEach(x => console.log(`提醒  ${x}`));
errs.forEach(x => console.log(`错误  ${x}`));
