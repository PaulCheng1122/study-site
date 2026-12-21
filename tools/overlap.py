#!/usr/bin/env python3
"""查有没有照搬课件：内容文件里的英文，和课件文字连续重合 N 个词以上的地方都列出来。
用法：tools/overlap.py content/课程/章.json 课件1.txt [课件2.txt ...] [--n 8]
课件的文字先用 pdftotext -layout 抽出来（放在仓库外面，不要提交）。"""
import json, re, sys
args = sys.argv[1:]
n = 8
if "--n" in args:
    i = args.index("--n"); n = int(args[i + 1]); del args[i:i + 2]
chap, decks = args[0], args[1:]
tok = lambda s: re.findall(r"[a-z0-9]+", s.lower().replace("’", "'").replace("‐", "-"))
slide = []
for d in decks:
    t = open(d, encoding="utf-8").read()
    t = re.sub(r"\d+/\d+/\d{4}\s+\S+@\S+[^\n]*?\s+\d+\s*$", " ", t, flags=re.M)  # 课件每页的页脚（日期、邮箱、页码）
    slide += tok(t) + ["|"] * n
grams = {tuple(slide[i:i + n]) for i in range(len(slide) - n + 1)}
hits = []
def walk(x, where):
    if isinstance(x, dict):
        for k, v in x.items():
            walk(v, f"{where}.{k}" if where else k)
    elif isinstance(x, list):
        for i, v in enumerate(x):
            lab = v.get("id", i) if isinstance(v, dict) else i
            walk(v, f"{where}[{lab}]")
    elif isinstance(x, str):
        w = tok(x.replace("**", ""))
        i = 0
        while i <= len(w) - n:
            if tuple(w[i:i + n]) in grams:
                j = i + n
                while j < len(w) and tuple(w[j - n + 1:j + 1]) in grams:
                    j += 1
                hits.append((where, j - i, " ".join(w[i:j])))
                i = j
            else:
                i += 1
walk(json.load(open(chap, encoding="utf-8")), "")
for where, k, text in hits:
    print(f"{k:>3} 个词  {where}\n      {text}")
print(f"\n和课件连续重合 {n} 个词以上的地方：{len(hits)} 处")
sys.exit(1 if hits else 0)
