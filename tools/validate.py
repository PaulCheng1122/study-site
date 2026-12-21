#!/usr/bin/env python3
"""检查 content/ 里的内容有没有写错。加完、改完内容都要跑一遍：

    python3 tools/validate.py

有"错误"就不能提交。"提醒"是出题习惯上的问题（比如正确答案老是最长的那个），看一眼再决定改不改。
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content"
BLOCKS = {"p", "def", "list", "terms", "groups", "flow", "table", "trap", "eg", "note"}
# 一张讲解卡最多放多少东西。超了就提醒拆卡：卡一挤，人就读不进去。
MAX_BLOCKS, MAX_ROWS, MAX_NAME_ROWS, MAX_LIST, MAX_GIST = 4, 6, 10, 5, 60
errors, warns = [], []


def err(where, msg):
    errors.append(f"{where}: {msg}")


def warn(where, msg):
    warns.append(f"{where}: {msg}")


def load(path):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        err(path.relative_to(ROOT), "文件不存在")
    except json.JSONDecodeError as e:
        err(path.relative_to(ROOT), f"JSON 写错了：{e}")
    return None


def need_text(where, obj, *keys):
    for k in keys:
        if not isinstance(obj.get(k), str) or not obj[k].strip():
            err(where, f"缺 {k}")


def unique_ids(where, items):
    seen = set()
    for it in items:
        i = it.get("id")
        if not isinstance(i, str) or not re.fullmatch(r"[a-z0-9-]+", i):
            err(where, f"id 要用小写字母、数字、短横线：{i!r}")
        elif i in seen:
            err(where, f"id 重复：{i}")
        seen.add(i)


def check_form(where, f, base=None):
    """一道题（或它的一种问法）。问法里没写的字段沿用原题的。"""
    get = lambda k: f.get(k, (base or {}).get(k))
    stem = get("stem") or {}
    need_text(where, stem, "en", "zh")
    opts = get("options") or []
    if not 3 <= len(opts) <= 6:
        err(where, f"选项要 3–6 个，现在 {len(opts)} 个")
    for j, o in enumerate(opts):
        need_text(f"{where} 选项{j + 1}", o, "en", "zh", "why")
    ans = get("answer")
    if not isinstance(ans, int) or not 0 <= ans < len(opts):
        err(where, f"answer 要是选项的序号（从 0 开始），现在是 {ans!r}")
        return None
    if not isinstance(get("explain"), str) or not get("explain").strip():
        err(where, "缺 explain")
    ens = [o.get("en", "") for o in opts]
    if len(set(e.strip().lower() for e in ens)) < len(ens):
        err(where, "有两个选项的英文一样")
    if re.search(r"\b(all|none) of the above\b|\bboth [a-d] and [a-d]\b", " ".join(ens), re.I) and get("shuffle") is not False:
        err(where, "选项会被打乱，不能写 all of the above / both A and B；一定要这样写就加 \"shuffle\": false")
    if re.search(r"第\s*\d+\s*章|chapter\s*\d+", stem.get("en", "") + stem.get("zh", ""), re.I):
        warn(where, "题干里写了章节号，等于提示答案在哪一章")
    lens = [len(e) for e in ens]
    return lens[ans] == max(lens) and lens.count(max(lens)) == 1


def check_chapter(cid, ch):
    where = f"{cid}/{ch['id']}"
    data = load(ROOT / cid / f"{ch['id']}.json")
    if data is None:
        return 0, 0, 0, []
    notes, vocab, questions = data.get("notes", []), data.get("vocab", []), data.get("questions", [])
    for name, items in (("notes", notes), ("vocab", vocab), ("questions", questions)):
        unique_ids(f"{where} {name}", items)

    for n in notes:
        w = f"{where} 讲解 {n.get('id')}"
        need_text(w, n, "title")
        gist = n.get("gist", "")
        if not gist.strip():
            warn(w, "缺 gist：每张卡开头要有一句话，说清这张卡讲什么")
        elif len(gist.replace("*", "")) > MAX_GIST:
            warn(w, f"gist 有 {len(gist.replace('*', ''))} 个字，超过 {MAX_GIST}。它应该是一句话")
        blocks = n.get("blocks", [])
        if len(blocks) > MAX_BLOCKS:
            warn(w, f"这张卡有 {len(blocks)} 块，超过 {MAX_BLOCKS}。拆成两张")
        rows_total = 0
        for b in blocks:
            t = b.get("type")
            if t not in BLOCKS:
                err(w, f"不认识的块类型：{t!r}")
            elif t in ("p", "trap", "eg", "note"):
                need_text(w, b, "text")
            elif t == "def":
                need_text(w, b, "term", "en", "zh")
            elif t == "list":
                items = b.get("items", [])
                if not items:
                    err(w, "list 没有 items")
                if len(items) > MAX_LIST:
                    warn(w, f"list 有 {len(items)} 条，超过 {MAX_LIST}。拆开，或者只留要考的")
                for it in items:
                    need_text(w, it, "zh")
            elif t in ("terms", "groups"):
                groups = b.get("groups", []) if t == "groups" else [b]
                if not groups or any(not g.get("items") for g in groups):
                    err(w, f"{t} 里没有 items")
                for g in groups:
                    if t == "groups" and not (g.get("en") or g.get("zh")):
                        err(w, "groups 的每一组要有 en 或 zh 当组名")
                    for it in g.get("items", []):
                        need_text(f"{w} {it.get('term')}", it, "term", "name")
                        if it.get("en") and not it.get("zh"):
                            err(f"{w} {it.get('term')}", "有英文说明就要有一句中文 zh")
                    full = [it for it in g.get("items", []) if it.get("zh") or it.get("en")]
                    rows_total += len(full)
                    if len(g.get("items", [])) > MAX_NAME_ROWS:
                        warn(w, f"一组有 {len(g.get('items', []))} 行，超过 {MAX_NAME_ROWS}。拆卡")
                if rows_total > MAX_ROWS and t == "terms":
                    warn(w, f"带说明的术语有 {rows_total} 行，超过 {MAX_ROWS}。分组（groups）或者拆成两张卡")
            elif t == "flow" and len(b.get("steps", [])) < 2:
                err(w, "flow 至少要两步")
            elif t == "table":
                cols = len(b.get("head", []))
                if not cols or any(len(r) != cols for r in b.get("rows", [])):
                    err(w, "table 每一行的格数要和表头一样")

    seen_en = {}
    for v in vocab:
        w = f"{where} 词 {v.get('id')}"
        need_text(w, v, "en", "zh")
        if v.get("kind", "term") not in ("term", "word"):
            err(w, f"kind 只能是 term 或 word：{v.get('kind')!r}")
        en = v.get("en", "")
        if "/" in en or "(" in en or "（" in en:
            err(w, f"en 一条只写一个词，不带斜杠和括号（缩写放 abbr）：{en!r}")
        key = en.strip().lower()
        if key in seen_en:
            err(w, f"和 {seen_en[key]} 的英文重复")
        seen_en[key] = v.get("id")

    longest = []
    for q in questions:
        w = f"{where} 题 {q.get('id')}"
        r = check_form(w, q)
        if r is not None:
            longest.append(r)
        for k, var in enumerate(q.get("variants", []), 1):
            r = check_form(f"{w} 问法{k}", var, q)
            if r is not None:
                longest.append(r)
    return len(notes), len(vocab), len(questions), longest


def main():
    index = load(ROOT / "courses.json")
    if index is None:
        return report()
    courses = index.get("courses", [])
    unique_ids("courses.json", courses)
    print(f"{'课程':<10}{'章':<8}{'讲解':>6}{'词':>6}{'题':>6}")
    for c in courses:
        need_text(f"courses.json {c.get('id')}", c, "code", "zh")
        chapters = c.get("chapters", [])
        unique_ids(f"courses.json {c.get('id')} chapters", chapters)
        longest, zh_seen = [], {}
        for ch in chapters:
            need_text(f"courses.json {c['id']}/{ch.get('id')}", ch, "en", "zh")
            n, v, q, lg = check_chapter(c["id"], ch)
            longest += lg
            print(f"{c['code']:<12}{ch['id']:<9}{n:>6}{v:>7}{q:>7}")
            data = load(ROOT / c["id"] / f"{ch['id']}.json") or {}
            for item in data.get("vocab", []):
                zh = item.get("zh", "").strip()
                if zh in zh_seen:
                    warn(f"{c['id']}/{ch['id']} 词 {item.get('id')}", f"中文和 {zh_seen[zh]} 完全一样，认词时两个选项会分不出来")
                zh_seen[zh] = f"{ch['id']}/{item.get('id')}"
        if not chapters:
            print(f"{c['code']:<12}（还没有内容）")
        if len(longest) >= 8 and sum(longest) / len(longest) > 0.4:
            warn(c["id"], f"{len(longest)} 道题里有 {sum(longest)} 道的正确答案是最长的选项（超过四成）。没把握的人会挑最长的，别让这招管用")
    report()


def report():
    for w in warns:
        print(f"提醒  {w}")
    for e in errors:
        print(f"错误  {e}")
    print(f"\n{len(errors)} 个错误，{len(warns)} 个提醒")
    sys.exit(1 if errors else 0)


if __name__ == "__main__":
    main()
