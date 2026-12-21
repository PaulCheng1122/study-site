#!/usr/bin/env python3
"""跨章去重：同一个词（en 或 forms）在前面的章定义过，后面的章就不再定义。
用法：tools/dedupe.py 课程id 章id 章id ...（按课程里的先后顺序）[--apply]
注意：排在前面的章会被保留。新写的一章和已上线的章重复时，把新章排在最后，只删新章里的。
不加 --apply 只列出来。前面是普通词、后面是课程术语的，不自动删，列出来人工决定。"""
import json, sys, re
from pathlib import Path
apply = "--apply" in sys.argv
chs = [a for a in sys.argv[1:] if not a.startswith("--")]
SITE = str(Path(__file__).resolve().parent.parent / "content" / chs.pop(0))
norm = lambda s: re.sub(r"\s+", " ", s.lower().replace("’", "'")).strip()
def base(s):
    s = norm(s)
    return {s, re.sub(r"s$", "", s), re.sub(r"es$", "", s)}
seen = {}      # 词 → (章, id, kind, zh, 是不是 en)
zhs = {}
manual, dropped = [], 0
for ch in chs:
    path = f"{SITE}/{ch}.json"
    try: d = json.load(open(path, encoding="utf-8"))
    except FileNotFoundError: print(f"（{ch} 还没有文件）"); continue
    keep = []
    for v in d["vocab"]:
        kind = v.get("kind", "term")
        hit = next((seen[k] for k in base(v["en"]) if k in seen), None)
        if hit:
            if hit[2] == "word" and kind == "term":
                manual.append(f"{ch}/{v['id']} {v['en']}（术语：{v['zh']}） ← 前面 {hit[0]}/{hit[1]} 是普通词：{hit[3]}")
                keep.append(v)
            else:
                dropped += 1
                print(f"重复  {ch}/{v['id']} {kind[0].upper()} {v['en']} = {v['zh']}   ← {hit[0]}/{hit[1]} {hit[2][0].upper()} = {hit[3]}")
                if not apply: keep.append(v)
            continue
        if v.get("forms"):
            fs = [f for f in v["forms"] if not any(k in seen for k in base(f))]
            if len(fs) != len(v["forms"]) and apply:
                if fs: v["forms"] = fs
                else: v.pop("forms")
        keep.append(v)
        for f in [v["en"]] + v.get("forms", []):
            seen.setdefault(norm(f), (ch, v["id"], kind, v["zh"]))
    for v in keep:
        z = v["zh"].strip()
        if z in zhs and zhs[z] != (ch, v["id"]) and zhs[z][2] != norm(v["en"]):
            print(f"中文一样  {ch}/{v['id']} {v['en']} 和 {zhs[z][0]}/{zhs[z][1]} {zhs[z][2]} 都是“{z}”")
        zhs.setdefault(z, (ch, v["id"], norm(v["en"])))
    if apply and len(keep) != len(d["vocab"]):
        d["vocab"] = keep
        json.dump(d, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
        open(path, "a", encoding="utf-8").write("\n")
for m in manual: print("人工  " + m)
print(f"\n重复 {dropped} 个{'，已删' if apply else '（没动，加 --apply 才删）'}；要人工看的 {len(manual)} 个")
