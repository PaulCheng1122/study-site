#!/usr/bin/env python3
"""只检查一章（不用先登记到 courses.json）。用法：tools/check_chapter.py 课程id 章id [起始页 结束页]
在 validate.py 的检查之外再查：页码有没有漏、每张卡有没有题考到、正确答案是不是老是最长、选项长短差得多不多。"""
import importlib.util, json, re, sys
from pathlib import Path
SITE = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("validate", SITE / "tools/validate.py")
V = importlib.util.module_from_spec(spec); spec.loader.exec_module(V)
cid, chid = sys.argv[1], sys.argv[2]
first, last = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (1, int(sys.argv[3])) if len(sys.argv) > 3 else (None, None)
n, v, q, longest, _ = V.check_chapter(cid, {"id": chid})
data = json.load(open(SITE / "content" / cid / f"{chid}.json", encoding="utf-8"))
def span(s):
    out = set()
    for part in re.split(r"[,，、]", str(s or "")):
        m = re.findall(r"\d+", part)
        if len(m) == 1: out.add(int(m[0]))
        elif len(m) >= 2: out |= set(range(int(m[0]), int(m[1]) + 1))
    return out
extra = []
covered = set()
for note in data["notes"]:
    covered |= span(note.get("pages"))
if last:
    miss = sorted(set(range(first, last + 1)) - covered)
    if miss: extra.append(f"这些页没有归到任何讲解卡：{miss}")
    over = sorted(covered - set(range(first, last + 1)))
    if over: extra.append(f"讲解卡写了范围以外的页码：{over}")
qpages = [(qq["id"], span(qq.get("pages"))) for qq in data["questions"]]
for note in data["notes"]:
    ps = span(note.get("pages"))
    if not any(ps & qp for _, qp in qpages):
        extra.append(f"讲解 {note['id']}（第 {note.get('pages')} 页）没有题考到")
for qq in data["questions"]:
    for k, f in enumerate([qq] + qq.get("variants", [])):
        opts = f.get("options") or qq.get("options") or []
        if not opts: continue
        ens = [len(o["en"]) for o in opts]
        ans = f.get("answer", qq.get("answer"))
        if isinstance(ans, int) and max(ens) > 2.2 * max(1, min(ens)) and max(ens) > 40:
            extra.append(f"题 {qq['id']}{' 问法' + str(k) if k else ''}：选项长短差太多（{ens}），正确的是第 {ans + 1} 个")
        if not f.get("explain") and not qq.get("explain"): extra.append(f"题 {qq['id']} 缺 explain")
    for key in ("pages", "topic"):
        if not qq.get(key): extra.append(f"题 {qq['id']} 缺 {key}")
ids = [x["en"].lower() for x in data["vocab"]]
print(f"{cid}/{chid}: 讲解 {n} 张，词 {v} 个，题 {q} 道（加上换问法共 {len(longest)} 种）")
if longest:
    print(f"正确答案是唯一最长选项的：{sum(longest)}/{len(longest)}（超过四成要改）")
for w in V.warns: print("提醒 ", w)
for e in extra: print("提醒+", e)
for e in V.errors: print("错误 ", e)
print(f"\n{len(V.errors)} 个错误，{len(V.warns) + len(extra)} 个提醒")
sys.exit(1 if V.errors else 0)
