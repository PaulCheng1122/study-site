// 会动的示意图。每一步写清楚“画面上有什么、在哪里”，从一步到下一步由这里自动移动、淡入、淡出。
// 画布 360 × 300，坐标按手机宽度定，电脑上整张图放大，所以两边都看得清。
// 一样东西（用 draw.js 里的小函数写）：{ k, x, y, …, tone, cls }。同一个 id 在前后两步里是同一样东西。
//   cell 有底色的格子　box 只有边框、名字写在左上角　text 字　arrow 箭头　line 线　disc 圆　poly 多边形
// tone：a、b 两拨人 / 两个事务，l 锁管理器或主键，bad 出问题，ok 成了，dim 先不看。说明文字里用 [a:字] 上同样的颜色。
// wait：晚几毫秒出现；from：{ x, y } 从哪里飞过来。字里可以用 \n 换行。

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
  e.append(...kids);
  return e;
};
const LINE = 15; // 多行字的行距

const MAKE = {
  cell: n => [el('rect'), el('text', { x: n.mid ? n.w / 2 : 7, 'text-anchor': n.mid ? 'middle' : null })],
  box: () => [el('rect', { rx: 6 }), el('text', { x: 9, y: 14 })],
  text: n => [el('text', { 'text-anchor': n.mid ? 'middle' : n.end ? 'end' : null })],
  disc: n => [el('circle', { r: n.r }), el('text', { 'text-anchor': 'middle' })],
  poly: n => [el('path', { d: `M${n.pts.map(p => p.join(' ')).join('L')}${n.open ? '' : 'Z'}` })],
  line: n => [el('line', { x2: n.x2 - n.x, y2: n.y2 - n.y })],
  arrow: n => {
    const dx = n.x2 - n.x, dy = n.y2 - n.y;
    return [el('line', { x2: dx, y2: dy, pathLength: 1 }), el('path', { d: 'M-7-4 0 0-7 4', transform: `translate(${dx} ${dy}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI})` })];
  },
};
// 形状变了就当成新的东西重画，不然箭头会指错方向
const shape = n => [n.k, n.x2 - n.x, n.y2 - n.y, n.r, n.pts, n.mid, n.end].join();

// 一张图从头到尾用到画布的哪一段（上下）。只裁上下的空白，左右不动，字的大小就不变
export function view(frames) {
  let top = 300, end = 0;
  for (const f of frames) for (const n of Object.values(f.draw)) {
    const rows = n.t ? n.t.split('\n').length : 1;
    const ys = n.pts ? n.pts.map(p => n.y + p[1]) : n.h ? [n.y, n.y + n.h] : n.r ? [n.y - n.r, n.y + n.r] : n.y2 != null ? [n.y - 4, n.y2 - 4, n.y + 4, n.y2 + 4] : [n.y - 12, n.y + 5 + (rows - 1) * LINE];
    top = Math.min(top, ...ys); end = Math.max(end, ...ys);
  }
  top = Math.max(-8, top - 16); end = Math.min(308, end + 16);
  const more = Math.max(0, 170 - (end - top)) / 2; // 太扁也不好看
  return `-8 ${Math.round(top - more)} 376 ${Math.round(end - top + more * 2)}`;
}

export function stage(label, { still = false, view } = {}) {
  const svg = el('svg', { viewBox: view || '-8 -8 376 316', class: `stage${still ? ' still' : ''}`, role: 'img', 'aria-label': label });
  const live = new Map();

  function write(it, n) {
    const t = it.g.querySelector('text');
    if (!t || it.t === (n.t || '')) return;
    it.t = n.t || '';
    const rows = it.t.split('\n');
    const up = n.k === 'cell' || n.k === 'disc' ? -(rows.length - 1) * LINE / 2 : 0; // 格子里的字上下居中
    t.replaceChildren(...rows.map((r, i) => el('tspan', { x: t.getAttribute('x') || 0, dy: i ? LINE : up }, r)));
  }
  function dress(it, n) {
    it.g.setAttribute('class', `it k-${n.k}${n.tone ? ` t-${n.tone}` : ''}${n.cls ? ` ${n.cls}` : ''}${it.on ? ' in' : ''}`);
    write(it, n);
    if (n.w) {
      const r = it.g.firstChild;
      r.style.width = `${n.w}px`; r.style.height = `${n.h}px`;
      if (n.k === 'cell') { // 同一个格子变宽变窄了，字要跟着回到正中，不然会留在外面
        const t = it.g.querySelector('text');
        t.setAttribute('y', n.h / 2);
        if (n.mid) for (const e of [t, ...t.children]) e.setAttribute('x', n.w / 2);
      }
    }
    it.g.style.transform = `translate(${n.x}px, ${n.y}px)`;
  }
  function drop(it, now) {
    it.g.style.opacity = 0;
    setTimeout(() => it.g.remove(), now ? 0 : 450);
  }

  function show(frame, jump) {
    const now = jump || still;
    svg.classList.toggle('jump', !!jump);
    for (const [id, it] of live) if (!frame[id] || it.shape !== shape(frame[id])) { drop(it, now); live.delete(id); }
    let before = null; // 后写的盖在先写的上面。顺序对的就不动它：挪一次节点，正在走的动画会断
    for (const [id, n] of Object.entries(frame)) {
      let it = live.get(id);
      const old = !!it;
      if (!old) {
        it = { g: el('g', {}, ...MAKE[n.k](n)), shape: shape(n), on: false, t: null };
        live.set(id, it);
      }
      const spot = before ? before.nextSibling : svg.firstChild;
      if (it.g !== spot) { svg.insertBefore(it.g, spot); if (old) void it.g.getBoundingClientRect(); }
      before = it.g;
      if (old) { dress(it, n); it.g.style.opacity = 1; continue; }
      dress(it, n.from && !now ? { ...n, ...n.from } : n);
      it.g.style.opacity = now || n.from ? 1 : 0;
      it.g.style.transitionDelay = now ? '' : `${n.wait || 0}ms`;
      void it.g.getBoundingClientRect(); // 先按起点画一次，再移到终点，才有动画
      it.on = true;
      dress(it, n);
      it.g.style.opacity = 1;
      setTimeout(() => { it.g.style.transitionDelay = ''; }, (n.wait || 0) + 50);
    }
  }
  return { svg, show };
}
