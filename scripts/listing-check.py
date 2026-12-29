# ストアの掲載文（docs/store/listings/<言語>.txt）の文字数を確かめ、listings.json を作る
#   python3 scripts/listing-check.py
# 決まり：アプリ名 30 字以内、簡単な説明 80 字以内、詳しい説明 3000〜4000 字。順位・価格の言葉や絵文字は入れない
import json, os, re, sys, glob
D = os.path.join(os.path.dirname(__file__), '..', 'docs/store/listings')
BANNED = re.compile(r'無料|No\.?\s?1|#1|\bfree\b|\bbest\b|gratis|kostenlos|gratuit|gratuito|무료|免費|miễn phí|ücretsiz|ฟรี|مجان|бесплатн|download now', re.I)
EMOJI = re.compile('[\U0001F300-\U0001FAFF\u2600-\u27BF]')
out, ok = {}, True
for f in sorted(glob.glob(os.path.join(D, '*.txt'))):
    loc = os.path.basename(f)[:-4]
    head, full = open(f, encoding='utf-8').read().split('---\n', 1)
    meta = dict(l.split(': ', 1) for l in head.strip().split('\n'))
    full = full.strip()
    t, s = meta['title'], meta['short']
    errs = []
    if len(t) > 30: errs.append(f'title {len(t)}')
    if len(s) > 80: errs.append(f'short {len(s)}')
    if not 3000 <= len(full) <= 4000: errs.append(f'full {len(full)}')
    for name, txt in (('title', t), ('short', s), ('full', full)):
        if BANNED.search(txt): errs.append(f'{name} banned word: {BANNED.search(txt).group(0)}')
        if EMOJI.search(txt): errs.append(f'{name} emoji')
    print(f'{loc:7} title {len(t):2} short {len(s):2} full {len(full):4}', 'OK' if not errs else 'NG ' + ', '.join(errs))
    ok &= not errs
    out[loc] = {'title': t, 'short': s, 'full': full}
json.dump(out, open(os.path.join(D, 'listings.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
sys.exit(0 if ok else 1)
