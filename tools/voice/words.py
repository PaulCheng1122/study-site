#!/usr/bin/env python3
"""列出网站上会出声的英文：每个小喇叭读的词，加上雅思听力的每一句。
   python3 tools/voice/words.py         还缺多少录音
   python3 tools/voice/words.py --json  缺的写成录音任务（record.sh 用）
   python3 tools/voice/words.py --done  记下每段录的是什么话（record.sh 用）；以后听力改了字，就知道要重录
"""
import glob, json, os, re, sys, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
VOICE = {'us': 'af_heart', 'uk': 'bf_emma'}          # 单词：美音、英音
PEOPLE = ['bf_emma', 'bm_george', 'bf_isabella', 'bm_fable']  # 雅思听力：按出场顺序
SPEED = {'word': 0.95, 'line': 0.95}


def norm(s):
    return re.sub(r'\s+', ' ', s).strip().lower()


def slug(s):
    """文件名。assets/voice.js 里有一份一样的，改了要一起改"""
    s = unicodedata.normalize('NFD', norm(s))
    return re.sub(r'[^a-z0-9]+', '-', ''.join(c for c in s if not unicodedata.combining(c))).strip('-')


# 缩写怎么念。没写的全大写词，一个字母一个字母念
AS_WORD = {'OLAP': 'oh-lap', 'ROLAP': 'roh-lap', 'MOLAP': 'moh-lap', 'WOLAP': 'woh-lap', 'HOLAP': 'hoh-lap', 'ROWA': 'roh-wah', 'COCOMO': 'koh-koh-moh', 'IEEE': 'I triple E', 'AJAX': 'ay-jacks',
           'ACID': 'acid', 'COTS': 'cots', 'ANSI': 'ann-see', 'SPARC': 'spark', 'ROLLUP': 'roll up', 'CUBE': 'cube', 'REF': 'reff',
           'GROUP': 'group', 'BY': 'by', 'TRUE': 'true', 'FALSE': 'false', 'NOT': 'not', 'GIVEN': 'given', 'I/O': 'I O', 'IO': 'I O'}


# 这几个照原样写就能念对，拆开反而不对（API 拆开以后 A 会念成“呃”）
AS_IS = {'API', 'SQL', 'DBMS', 'CPU', 'WFG', 'BSD', 'GNU', 'EC'}
# 词表里是动词：结尾要念 -ate，不念 -it；重音在后面，不在前面
WHOLE = {'coordinate': 'coordinayt', 'moderate': 'moderayt', 'increase': 'inkrease', 'insert': 'insurt'}


# 美音把 data 的 t 念得太轻，distributed database 听着像 dear base。这些要把 t 念清楚（rec.mjs 里换音标）
CLEAR_T = re.compile(r'data', re.I)


def spoken(t):
    if norm(t) in WHOLE:
        return WHOLE[norm(t)]
    t = re.sub(r'^\d+(\.\d+)*\.?\s+(?=[A-Z])', '', t)          # “3.1 Inserting a class”不念编号
    t = re.sub(r'\bT_ext\b', 'T external', t)
    t = re.sub(r'\b(read|write)_lock\((\w)(\w), ?(\w)(\w)\)', lambda m: f'{m[1]} lock, {m[2]} {m[3]}, {m[4]} {m[5]}'.replace(' i', ' I').replace(' j', ' J'), t)
    t = re.sub(r'\bDDij\b', 'D D I J', t)
    t = re.sub(r'\bnon-1NF\b', 'non first normal form', t)
    t = re.sub(r'\b2PL\b', 'two P L', t)
    t = re.sub(r'\b80-20\b', 'eighty twenty', t)
    t = t.replace('I/O', 'I O').replace(' & ', ' and ').replace(' / ', ', ').replace('–', '-')
    t = re.sub(r'\s*\(([^)]*)\)', r', \1', t)
    t = re.sub(r'(?<=[a-z])(?=[A-Z])', ' ', t)                   # ConcreteObserver → Concrete Observer
    def caps(m):
        w, s = m[1], m[2] or ''
        if w in AS_IS and not s:
            return w
        return AS_WORD[w] + s if w in AS_WORD else ' '.join(w) + ("'s" if s else '')
    return re.sub(r'\b([A-Z]{2,})(s)?\b', caps, t)


def shown(x, words):
    """讲解卡里带小喇叭的：def 块，和每一行有英文说明的术语（terms、groups 里的都算）"""
    if isinstance(x, list):
        for y in x:
            shown(y, words)
    elif isinstance(x, dict):
        if x.get('term') and (x.get('en') or x.get('type') == 'def'):
            words.setdefault(norm(x['term']), x['term'])
        shown([y for y in x.values() if isinstance(y, (list, dict))], words)


def collect():
    words, lines = {}, []
    for f in sorted(glob.glob(f'{ROOT}/content/*/*.json')):
        with open(f, encoding='utf-8') as fp:
            d = json.load(fp)
        for v in d.get('vocab', []):
            words.setdefault(norm(v['en']), v['en'])
        for n in d.get('notes', []):
            shown(n.get('blocks', []), words)
        course, ch = f.split(os.sep)[-2], os.path.basename(f)[:-5]
        for a in d.get('audios', []):
            who = []
            for i, l in enumerate(a['lines']):
                w = l.get('who') or ''
                if w not in who:
                    who.append(w)
                lines.append((f"{course}/{ch}/{a['id']}-{i + 1}", l['text'], PEOPLE[who.index(w) % len(PEOPLE)]))
    return words, lines


def jobs():
    words, lines = collect()
    out = []
    for t in sorted(words.values(), key=norm):
        for k, v in VOICE.items():
            j = {'id': f'{k}/{slug(t)}', 'voice': v, 'text': spoken(t), 'speed': SPEED['word']}
            if k == 'us' and CLEAR_T.search(j['text']):
                j['clearT'] = True
            out.append(j)
    out += [{'id': i, 'voice': v, 'text': t, 'speed': SPEED['line']} for i, t, v in lines]
    return out


MADE = f'{ROOT}/audio/made.json'                    # 录好的每一段是照什么念的


def how(j):
    """这一段是照什么念的。念法变了，就知道要重录"""
    return f"{j['voice']}: {j['text']}" + ('（data 的 t 送气）' if j.get('clearT') else '')


def missing():
    """没录过的，和录过以后又改了字、换了声音的"""
    made = {}
    if os.path.exists(MADE):
        with open(MADE, encoding='utf-8') as fp:
            made = json.load(fp)
    return [j for j in jobs() if made.get(j['id']) != how(j) or not os.path.exists(f"{ROOT}/audio/{j['id']}.mp3")]


def done():
    made = {j['id']: how(j) for j in jobs() if os.path.exists(f"{ROOT}/audio/{j['id']}.mp3")}
    with open(MADE, 'w', encoding='utf-8') as fp:
        json.dump(made, fp, ensure_ascii=False, indent=0, sort_keys=True)


if __name__ == '__main__':
    if '--json' in sys.argv:
        print(json.dumps(missing(), ensure_ascii=False))
    elif '--done' in sys.argv:
        done()
    else:
        a, m = jobs(), missing()
        print(f'一共 {len(a)} 段，还缺 {len(m)} 段')
