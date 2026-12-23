// 第 11 周 ③：Stonebraker 的四象限
import { box, tile, label, arrow, each } from '../../../assets/draw.js';

const QX = [84, 220], QY = [14, 122], W = 132, H = 104;
const SYS = [['RDBMS', '传统商业应用'], ['ORDBMS', '高级数据库应用'], ['文件系统', 'Word 文件'], ['OODBMS', 'CAD 软件']]; // 左上、右上、左下、右下
const axisX = { xl: label(150, 244, '数据简单', 'a'), xr: label(286, 244, '数据复杂', 'a'), xe: label(218, 284, 'simple data → complex data', 'a'), xg: arrow(90, 264, 346, 264, 'a') };
const axisY = { yt: label(38, 60, '要复杂查询', 'b'), yte: label(38, 78, 'complex\nquerying', 'b'), yb: label(38, 164, '不怎么查', 'b'), ybe: label(38, 182, 'no\nquerying', 'b'), yg: arrow(78, 226, 78, 14, 'b') };
// show：画出哪几格；on：现在讲的那几格
const quad = (show, on = show) => ({
  ...each('q', [0, 1, 2, 3], i => box(QX[i % 2], QY[i >> 1], W, H, '', on.includes(i) && on.length < 4 ? 'l' : 'dim')),
  ...each('n', show, i => tile(QX[i % 2] + 12, QY[i >> 1] + 20, W - 24, 34, SYS[i][0], on.includes(i) ? 'l' : 'dim', { cls: 'word' })),
  ...each('e', show, i => label(QX[i % 2] + W / 2, QY[i >> 1] + 76, SYS[i][1], on.includes(i) ? '' : 'dim')),
});

export const n11 = {
  cover: [5, '78 8 280 224'],
  frames: [
    { say: '先看[a:横轴]：数据简单，还是复杂。', en: '[a:data complexity]', draw: { ...quad([]), ...axisX } },
    { say: '再看[b:纵轴]：要不要做复杂的查询。', en: '[b:search capabilities]', draw: { ...quad([]), ...axisX, ...axisY } },
    { say: '数据简单、要复杂查询：传统商业应用，用 [l:RDBMS]。', en: 'simple data, complex querying → [l:RDBMS]', draw: { ...quad([0]), ...axisX, ...axisY } },
    { say: '数据简单、不怎么查：Word 文件，[l:文件系统]就够了。', en: 'simple data, no querying → [l:file system]', draw: { ...quad([0, 2], [2]), ...axisX, ...axisY } },
    { say: '数据很复杂、不怎么查：CAD 软件，用 [l:OODBMS]。', en: 'complex data, no querying → [l:OODBMS]', draw: { ...quad([0, 2, 3], [3]), ...axisX, ...axisY } },
    { say: '数据复杂，**又要**复杂查询：用 [l:ORDBMS]。', en: 'complex data, complex querying → [l:ORDBMS]', draw: { ...quad([0, 1, 2, 3], [1]), ...axisX, ...axisY } },
    { say: '看到“数据复杂”先别选。再问一句：**要不要复杂查询**？', en: 'complex data: check the **querying** first', draw: { ...quad([0, 1, 2, 3], [1, 3]), ...axisX, ...axisY } },
  ],
  after: 6, at: { 'q12.0': 4, 'q12.1': 5, 'q12.2': 2 },
};
