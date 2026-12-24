#!/usr/bin/env python3
"""检查 content/ 里的内容有没有写错。加完、改完内容都要跑一遍：

    python3 tools/validate.py

有"错误"就不能提交。"提醒"是出题习惯上的问题（比如正确答案老是最长的那个），看一眼再决定改不改。
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

sys.dont_write_bytecode = True
from voice.words import missing as missing_audio  # tools/voice/words.py

ROOT = Path(__file__).resolve().parent.parent / "content"
BLOCKS = {"p", "def", "list", "terms", "groups", "flow", "table", "trap", "eg", "note"}
# 一张讲解卡最多放多少东西。超了就提醒拆卡：卡一挤，人就读不进去。
MAX_BLOCKS, MAX_ROWS, MAX_NAME_ROWS, MAX_LIST, MAX_GIST = 4, 6, 10, 5, 60
# 讲解卡分三级：必会 / 应会 / 有空再看。标了级的课才有“今天这一轮”
LEVELS = {"must": "必会", "should": "应会", "extra": "有空再看"}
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


def check_stimulus(where, get, data):
    """题目带的文章或录音：指向的材料要存在，at 要真能在那一段（句）里找到。"""
    for key, pool, unit, idx in (("passage", "passages", "paras", "para"), ("audio", "audios", "lines", "line")):
        ref = get(key)
        if ref is None:
            continue
        item = next((x for x in data.get(pool, []) if x.get("id") == ref), None)
        if item is None:
            err(where, f"{key} 写的是 {ref!r}，但这一章的 {pool} 里没有它")
            return
        at = get("at")
        if not at:
            warn(where, "没写 at：答完以后没法标出答案在材料的哪一句")
            return
        seq = item.get(unit, [])
        i = at.get(idx)
        if not isinstance(i, int) or not 0 <= i < len(seq):
            err(where, f"at.{idx} 要是 0 到 {len(seq) - 1} 的整数，现在是 {i!r}")
            return
        text = seq[i] if key == "passage" else seq[i].get("text", "")
        if at.get("text") and at["text"] not in text:
            err(where, f"at.text 在第 {i} 段（句）里找不到，要和原文一字不差：{at['text'][:40]!r}")


def check_form(where, f, base=None, data=None):
    """一道题（或它的一种问法）。问法里没写的字段沿用原题的。
    返回：选择题的正确答案是不是唯一最长的选项；别的题型返回 None。"""
    get = lambda k: f.get(k, (base or {}).get(k))
    kind = get("type") or "mcq"
    stem = get("stem") or {}
    need_text(where, stem, "en", "zh")
    if not isinstance(get("explain"), str) or not get("explain").strip():
        err(where, "缺 explain")
    if re.search(r"第\s*\d+\s*章|chapter\s*\d+", stem.get("en", "") + stem.get("zh", ""), re.I):
        warn(where, "题干里写了章节号，等于提示答案在哪一章")
    if any("**" in str(s.get("zh", "")) for s in [stem, *(get("options") or [])]):
        err(where, "题干和选项的中文不支持 **粗体**，页面会把星号原样显示；要强调就用“”")
    check_stimulus(where, get, data or {})

    if kind == "tfng":
        if get("answer") not in ("T", "F", "NG"):
            err(where, f"判断题的 answer 只能是 \"T\"、\"F\"、\"NG\"，现在是 {get('answer')!r}")
        return None
    if kind == "gap":
        answers = get("answers")
        good = isinstance(answers, list) and answers and all(isinstance(a, str) and a.strip() for a in answers)
        if not good:
            err(where, "填空题要有 answers：所有算对的写法")
        if "____" not in stem.get("en", ""):
            err(where, "填空题的英文题干里要用 ______ 表示空")
        mx = get("max")
        if mx is not None and (not isinstance(mx, int) or not 1 <= mx <= 5):
            err(where, f"max 是最多几个词，写 1–5 的整数，现在是 {mx!r}")
        elif good and isinstance(mx, int) and not get("num"):
            for a in answers:
                if len(a.split()) > mx:
                    err(where, f"答案 {a!r} 自己就超过了 max={mx}")
        return None
    if kind != "mcq":
        err(where, f"不认识的题型：{kind!r}")
        return None

    opts = get("options") or []
    if not 3 <= len(opts) <= 6:
        err(where, f"选项要 3–6 个，现在 {len(opts)} 个")
    for j, o in enumerate(opts):
        need_text(f"{where} 选项{j + 1}", o, "en", "zh", "why")
    ans = get("answer")
    if not isinstance(ans, int) or not 0 <= ans < len(opts):
        err(where, f"answer 要是选项的序号（从 0 开始），现在是 {ans!r}")
        return None
    ens = [o.get("en", "") for o in opts]
    if len(set(e.strip().lower() for e in ens)) < len(ens):
        err(where, "有两个选项的英文一样")
    if re.search(r"\b(all|none) of the above\b|\bboth [a-d] and [a-d]\b", " ".join(ens), re.I) and get("shuffle") is not False:
        err(where, "选项会被打乱，不能写 all of the above / both A and B；一定要这样写就加 \"shuffle\": false")
    lens = [len(e) for e in ens]
    return lens[ans] == max(lens) and lens.count(max(lens)) == 1


def check_points(where, notes, questions):
    """“今天这一轮”要用的字段：卡的 level / basis / recall，题的 note（属于哪张卡）。
    一章里要么都标，要么都不标。返回 {级别: 张数, "none": 没有题的卡数}，没标的章返回 {}。"""
    if not any("level" in n for n in notes) and not any("note" in q for q in questions):
        return {}
    ids = {n.get("id") for n in notes}
    forms = dict.fromkeys(ids, 0)
    for q in questions:
        w = f"{where} 题 {q.get('id')}"
        if "note" not in q:
            err(w, "缺 note：这道题考的是哪张讲解卡（写卡的 id）")
        for k, f in enumerate([q, *q.get("variants", [])]):
            ref = f.get("note", q.get("note"))
            if ref in ids:
                forms[ref] += 1
            elif ref is not None:
                err(w + (f" 问法{k}" if k else ""), f"note 写的是 {ref!r}，这一章没有这张卡")

    count = dict.fromkeys([*LEVELS, "none"], 0)
    for n in notes:
        w = f"{where} 讲解 {n.get('id')}"
        level = n.get("level")
        if level not in LEVELS:
            err(w, f"level 只能是 {'、'.join(LEVELS)}，现在是 {level!r}（一章里要标就全标）")
            continue
        count[level] += 1
        if not forms[n["id"]]:
            count["none"] += 1
            if level == "must":
                err(w, "必会的卡一道题都没有，没法考")
        if level == "must":
            need_text(w, n, "basis")
            if "recall" not in n:
                err(w, "必会的卡要有 recall：合上以后问什么、参考说法、要打出来的英文关键词")
        if "recall" in n:
            check_recall(w, n)
    return count


def check_recall(where, note):
    r = note["recall"]
    need_text(f"{where} recall", r, "ask", "zh")
    keys = r.get("keys")
    if not isinstance(keys, list) or not 1 <= len(keys) <= 2:
        err(where, "recall.keys 要有 1–2 个英文关键词")
        return
    if "**" in r.get("ask", "") + "".join(str(k.get("zh", "")) for k in keys):
        err(where, "recall 的 ask 和关键词的中文不支持 **粗体**")
    flat = lambda s: re.sub(r"[\s*-]+", " ", str(s)).lower()
    card = flat(json.dumps([note.get(k) for k in ("title", "en", "gist", "blocks")], ensure_ascii=False))
    for k in keys:
        need_text(f"{where} recall 关键词", k, "zh", "en")
        if flat(k.get("en", "")) not in card:
            err(where, f"recall 要打的 {k.get('en')!r} 在卡上找不到，用户没地方学")
        if flat(k.get("en", "")) in flat(r.get("ask", "")):
            warn(where, f"问题里已经写着 {k.get('en')!r}，等于把答案给出来了")


def check_chapter(cid, ch):
    where = f"{cid}/{ch['id']}"
    data = load(ROOT / cid / f"{ch['id']}.json")
    if data is None:
        return 0, 0, 0, [], {}
    notes, vocab, questions = data.get("notes", []), data.get("vocab", []), data.get("questions", [])
    passages, audios = data.get("passages", []), data.get("audios", [])
    for name, items in (("notes", notes), ("vocab", vocab), ("questions", questions), ("passages", passages), ("audios", audios)):
        unique_ids(f"{where} {name}", items)
    for x in passages:
        need_text(f"{where} 文章 {x.get('id')}", x, "title")
        if not x.get("paras") or any(not isinstance(t, str) or not t.strip() for t in x["paras"]):
            err(f"{where} 文章 {x.get('id')}", "paras 要是一段一段的文字")
    for x in audios:
        need_text(f"{where} 录音 {x.get('id')}", x, "title")
        if not x.get("lines") or any(not isinstance(l.get("text"), str) or not l["text"].strip() for l in x["lines"]):
            err(f"{where} 录音 {x.get('id')}", "lines 的每一句都要有 text")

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
        r = check_form(w, q, None, data)
        if r is not None:
            longest.append(r)
        for k, var in enumerate(q.get("variants", []), 1):
            r = check_form(f"{w} 问法{k}", var, q, data)
            if r is not None:
                longest.append(r)
    return len(notes), len(vocab), len(questions), longest, check_points(where, notes, questions)


def check_js(name, script):
    """会动的图是 js 写的，大题的对照要用网页上同一段程序，都交给 node 查。没装 node 就跳过。"""
    if not shutil.which("node"):
        print(f"没装 node，{name}没查")
        return
    run = subprocess.run(["node", str(ROOT.parent / "tools" / script)], capture_output=True, text=True)
    if run.returncode:
        err(name, "检查脚本自己出错了：" + run.stderr.strip()[-600:])
    for line in run.stdout.splitlines():
        kind, _, msg = line.partition("  ")
        if kind == "错误":
            errors.append(msg)
        elif kind == "提醒":
            warns.append(msg)
        else:
            print(line)


def main():
    index = load(ROOT / "courses.json")
    if index is None:
        return report()
    courses = index.get("courses", [])
    unique_ids("courses.json", courses)
    if index.get("today") not in [c.get("id") for c in courses if c.get("chapters")]:
        err("courses.json", f"today（首页放哪门课）写的是 {index.get('today')}，没有这门课，或者它还没有内容")
    print(f"{'课程':<10}{'章':<8}{'讲解':>6}{'词':>6}{'题':>6}")
    for c in courses:
        need_text(f"courses.json {c.get('id')}", c, "code", "zh")
        have = {str(ch.get("id", "")).split("-")[0] for ch in c.get("chapters", [])}
        for x in c.get("only", []):
            if x not in have:
                err(f"courses.json {c.get('id')}", f"only 里的 {x} 没有这一章")
        chapters = c.get("chapters", [])
        unique_ids(f"courses.json {c.get('id')} chapters", chapters)
        longest, zh_seen, points = [], {}, {}
        for ch in chapters:
            need_text(f"courses.json {c['id']}/{ch.get('id')}", ch, "en", "zh")
            n, v, q, lg, pts = check_chapter(c["id"], ch)
            longest += lg
            for k, x in pts.items():
                points[k] = points.get(k, 0) + x
            print(f"{c['code']:<12}{ch['id']:<9}{n:>6}{v:>7}{q:>7}")
            data = load(ROOT / c["id"] / f"{ch['id']}.json") or {}
            for item in data.get("vocab", []):
                zh = item.get("zh", "").strip()
                if zh in zh_seen:
                    warn(f"{c['id']}/{ch['id']} 词 {item.get('id')}", f"中文和 {zh_seen[zh]} 完全一样，认词时两个选项会分不出来")
                zh_seen[zh] = f"{ch['id']}/{item.get('id')}"
        if not chapters:
            print(f"{c['code']:<12}（还没有内容）")
        if points:
            print("            " + "，".join(f"{zh} {points[k]}" for k, zh in LEVELS.items()) + f"；{points['none']} 张卡没有题，不进“今天这一轮”")
            total = sum(points[k] for k in LEVELS)
            if points["must"] > total / 3:
                warn(c["id"], f"{total} 张卡里有 {points['must']} 张必会，超过三分之一。必会太多等于没挑")
        if len(longest) >= 8 and sum(longest) / len(longest) > 0.4:
            warn(c["id"], f"{len(longest)} 道题里有 {sum(longest)} 道的正确答案是最长的选项（超过四成）。没把握的人会挑最长的，别让这招管用")
    check_js("会动的图", "check_scenes.mjs")
    check_js("大题", "check_essays.mjs")
    lack = missing_audio()
    if lack:
        warn("录音", f"还有 {len(lack)} 段英文没录音，会用机器声顶上（比如 {lack[0]['id']}）。怎么录见 CLAUDE.md 的“录音”一节")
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
