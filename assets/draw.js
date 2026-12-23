// 写图用的小函数：一样东西一个函数，外加几样常用的零件（小表格、站点）。只算坐标，不碰网页，所以检查脚本也能跑。
// 怎么摆、颜色什么意思，见 stage.js 开头。

export const cell = (x, y, w, h, t, tone, more) => ({ k: 'cell', x, y, w, h, t, tone, ...more });
export const tile = (x, y, w, h, t, tone, more) => ({ k: 'cell', x, y, w, h, t, tone, mid: true, ...more }); // 字在正中间的格子
export const box = (x, y, w, h, t, tone, more) => ({ k: 'box', x, y, w, h, t, tone, ...more });
export const text = (x, y, t, tone, more) => ({ k: 'text', x, y, t, tone, ...more });
export const label = (x, y, t, tone, more) => ({ k: 'text', x, y, t, tone, mid: true, ...more }); // 以 x 为中心
export const code = (x, y, t, tone, more) => ({ k: 'text', x, y, t, tone, cls: 'mono', ...more });
export const arrow = (x, y, x2, y2, tone, more) => ({ k: 'arrow', x, y, x2, y2, tone, ...more });
export const line = (x, y, x2, y2, tone, more) => ({ k: 'line', x, y, x2, y2, tone, ...more });
export const disc = (x, y, r, t, tone, more) => ({ k: 'disc', x, y, r, t, tone, ...more });
export const poly = (x, y, pts, tone, more) => ({ k: 'poly', x, y, pts, tone, ...more });

// 一串东西，每个给一个 id：each('s', [0, 1, 2], i => box(…)) → { s0, s1, s2 }
export const each = (p, list, make) => Object.fromEntries(list.map((v, i) => [`${p}${v}`, make(v, i)]).filter(([, n]) => n));
// 整组改一下：paint(东西, 'dim')；挑着改：paint(东西, 'bad', id => id === 'x0')
export const paint = (o, tone, pick = () => true) => Object.fromEntries(Object.entries(o).map(([k, n]) => [k, pick(k) ? { ...n, tone } : n]));
export const shift = (o, dx, dy) => Object.fromEntries(Object.entries(o).map(([k, n]) => [k, { ...n, x: n.x + dx, y: n.y + dy, ...(n.x2 != null ? { x2: n.x2 + dx, y2: n.y2 + dy } : {}) }]));
export const pick = (o, test) => Object.fromEntries(Object.entries(o).filter(([k]) => test(k)));

// 小表格。cols：[[列名, 宽], …]，data：[[…], …]。返回一个函数，把挑出来的几行几列画在 (x, y)。
// tone(r, c)：这一格的颜色，表头的 r 是 -1。p：id 的前缀，headP：表头另用一个前缀（一张表切成两块时，第二块要自己的表头）
export function tableOf(cols, data, H = 25) {
  const left = (use, c) => use.slice(0, use.indexOf(c)).reduce((n, x) => n + cols[x][1], 0);
  const table = (x, y, { rows = data.map((_, i) => i), use = cols.map((_, i) => i), tone = () => '', p = '', headP = p, from, wait } = {}) => {
    const out = {};
    for (const c of use) out[`${headP}h${c}`] = { k: 'cell', cls: 'head', x: x + left(use, c), y, w: cols[c][1], h: H, t: cols[c][0], tone: tone(-1, c), from: from && from(-1, c), wait: wait && wait(-1, c) };
    rows.forEach((r, j) => use.forEach(c => {
      out[`${p}r${r}c${c}`] = { k: 'cell', x: x + left(use, c), y: y + H * (j + 1), w: cols[c][1], h: H, t: data[r][c], tone: tone(r, c), from: from && from(r, c), wait: wait && wait(r, c) };
    }));
    return out;
  };
  table.w = (use = cols.map((_, i) => i)) => use.reduce((n, c) => n + cols[c][1], 0);
  table.h = n => H * (n + 1);
  return table;
}
