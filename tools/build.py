#!/usr/bin/env python3
"""把几份零件（JSON，每份是 {"notes":[..]} / {"vocab":[..]} / {"questions":[..]} 的任意组合）合成一章。
用法：build.py 输出.json 零件1.json 零件2.json ...   同名的数组按顺序接起来。"""
import json, sys
out, parts = sys.argv[1], sys.argv[2:]
data = {"notes": [], "vocab": [], "questions": []}
for p in parts:
    d = json.load(open(p, encoding="utf-8"))
    for k, v in d.items():
        data.setdefault(k, [])
        data[k] += v
data = {k: v for k, v in data.items() if v or k in ("notes", "vocab", "questions")}
json.dump(data, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
open(out, "a", encoding="utf-8").write("\n")
print(out, {k: len(v) for k, v in data.items()})
