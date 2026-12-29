# ストア用の画像を作る：各言語の見出し付きスクリーンショット（1080×1920）とフィーチャーグラフィック（1024×500）
#   python3 scripts/store-compose.py <撮った画面のフォルダ> <仏像の画像のフォルダ> <フォントのフォルダ>
# 出力：docs/store/play/<言語>/screenshots/N-*.jpg, docs/store/play/<言語>/feature-graphic.png
# 文言：docs/store/play/store-text.json（Google Play に登録済みのアプリ名と見出し）
import json, math, os, re, sys, ast
from PIL import Image, ImageDraw, ImageFont, ImageFilter

RAW, ART, FONTS = sys.argv[1:4]
ROOT = os.path.join(os.path.dirname(__file__), '..')
OUT = os.path.join(ROOT, 'docs/store/play')
TEXT = json.load(open(os.path.join(OUT, 'store-text.json'), encoding='utf-8'))
GAME = {'ja-JP': 'ja', 'en-US': 'en', 'es-419': 'es', 'pt-BR': 'pt', 'de-DE': 'de', 'fr-FR': 'fr', 'it-IT': 'it', 'ko-KR': 'ko', 'zh-TW': 'zh', 'id': 'id', 'ru-RU': 'ru', 'vi': 'vi', 'tr-TR': 'tr', 'th': 'th', 'ar': 'ar', 'my-MM': 'my'}
DISPLAY = {'ko': 'NotoSansKR.ttf', 'zh': 'NotoSansTC.ttf', 'th': 'NotoSansThai.ttf', 'ar': 'NotoSansArabic.ttf', 'my': 'NotoSansMyanmar.ttf'}  # それ以外は Dela Gothic One
BODY = {'ja': 'Zen700.ttf', 'ko': 'NotoSansKR700.ttf', 'zh': 'NotoSansTC700.ttf', 'th': 'NotoSansThai700.ttf', 'ar': 'NotoSansArabic700.ttf', 'my': 'NotoSansMyanmar700.ttf'}  # それ以外は Noto Sans
NOSPACE = {'ja', 'zh', 'th'}
SHOTS = ['1-title', '2-temple', '3-clouds', '4-giant', '5-pureland', '6-forms', '7-templeScr', '8-result']

def font(path, size): return ImageFont.truetype(os.path.join(FONTS, path), size, layout_engine=ImageFont.Layout.RAQM)
def disp(g): return DISPLAY.get(g, 'Dela.ttf')
def tw(f, s, g): return f.getlength(s, direction='rtl' if g == 'ar' else None, language=g)

def forms_of(g):
    if g in ('ja', 'en'):
        src = open(os.path.join(ROOT, 'js/i18n.js'), encoding='utf-8').read()
        part = src[src.index(f'  {g}: {{'):]
    else:
        part = open(os.path.join(ROOT, f'js/lang/{g}.js'), encoding='utf-8').read()
    return ast.literal_eval(re.search(r'forms: (\[[^\]]*\])', part).group(1))

def bg(W, H, cy=0.55):
    small = Image.new('RGB', (128, int(128 * H / W))); p = small.load(); sw, sh = small.size
    for y in range(sh):
        for x in range(sw):
            dx = (x - sw / 2) / (sw / 2); dy = (y - sh * cy) / (sw / 2) * 0.8
            k = (1 - min(1, math.hypot(dx, dy))) ** 1.5
            p[x, y] = tuple(int(a + (b - a) * k) for a, b in zip((58, 14, 6), (238, 168, 70)))
    im = small.resize((W, H), Image.BICUBIC)
    rays = Image.new('L', (W, H), 0); d = ImageDraw.Draw(rays); cx, cyy = W / 2, H * cy; L = max(W, H) * 1.5
    for i in range(20):
        a = i * math.pi * 2 / 20; w = 0.07
        d.polygon([(cx, cyy), (cx + math.cos(a - w) * L, cyy + math.sin(a - w) * L), (cx + math.cos(a + w) * L, cyy + math.sin(a + w) * L)], fill=34)
    rays = rays.filter(ImageFilter.GaussianBlur(W / 90))
    return Image.composite(Image.new('RGB', (W, H), (255, 232, 160)), im, rays).convert('RGBA')

def wrap(text, g, f, maxw):
    if tw(f, text, g) <= maxw: return [text]
    if ' ' in text and g not in ('ja', 'zh'):
        w = text.split(' '); best = None
        for i in range(1, len(w)):
            a, b = ' '.join(w[:i]), ' '.join(w[i:]); m = max(tw(f, a, g), tw(f, b, g))
            if best is None or m < best[0]: best = (m, [a, b])
        return best[1]
    if g == 'th': return [text]  # タイ語は単語の途中で切らない（空白がなければ 1 行のまま縮める）
    cut = [m.end() for m in re.finditer(r'[、，。！？,]', text) if 0 < m.end() < len(text)]
    cut += [i for i in range(1, len(text)) if text[i].isascii() and not text[i - 1].isascii()]  # 「3D」などの英数字の前で切る
    i = min(cut, key=lambda c: abs(c - len(text) / 2)) if cut else len(text) // 2
    return [text[:i], text[i:]]

def gold_text(img, text, center, size, g, maxw, maxlines=2, fontpath=None, gold=True):
    fp = fontpath or disp(g)
    while True:
        f = font(fp, size); lines = wrap(text, g, f, maxw)
        if (len(lines) <= maxlines and max(tw(f, l, g) for l in lines) <= maxw) or size < 24: break
        size -= 2
    st = max(3, size // 9); lh = int(size * (1.5 if g == 'my' else 1.32 if g in ('th', 'ar', 'vi') else 1.18))
    W = int(max(tw(f, l, g) for l in lines)) + st * 6; H = lh * len(lines) + st * 6 + int(size * 0.3)
    mask = Image.new('L', (W, H), 0); sm = Image.new('L', (W, H), 0); dm, ds = ImageDraw.Draw(mask), ImageDraw.Draw(sm)
    kw = dict(font=f, direction='rtl' if g == 'ar' else None, language=g)
    for i, l in enumerate(lines):
        x = (W - tw(f, l, g)) / 2; y = st * 3 + i * lh
        dm.text((x, y), l, fill=255, **kw); ds.text((x, y), l, fill=255, stroke_width=st, stroke_fill=255, **kw)
    out = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sh = Image.new('RGBA', (W, H), (40, 10, 0, 0)); sh.putalpha(sm.filter(ImageFilter.GaussianBlur(st * 0.6))); out.alpha_composite(sh, (0, int(st * 0.5)))
    dark = Image.new('RGBA', (W, H), (58, 18, 0, 255)); dark.putalpha(sm); out.alpha_composite(dark)
    if gold:
        fill = Image.new('RGBA', (W, H)); gd = ImageDraw.Draw(fill)
        stops = [(0, (255, 251, 224)), (0.45, (255, 211, 74)), (0.62, (224, 122, 16)), (1, (255, 233, 160))]
        for y in range(H):
            t = ((y - st * 3) % lh) / lh
            for j in range(3):
                if stops[j][0] <= t <= stops[j + 1][0]:
                    u = (t - stops[j][0]) / (stops[j + 1][0] - stops[j][0]); c = tuple(int(stops[j][1][k] + (stops[j + 1][1][k] - stops[j][1][k]) * u) for k in range(3)); break
            gd.line([(0, y), (W, y)], fill=c + (255,))
    else:
        fill = Image.new('RGBA', (W, H), (255, 246, 225, 255))
    fill.putalpha(mask); out.alpha_composite(fill)
    img.alpha_composite(out, (int(center[0] - W / 2), int(center[1] - H / 2)))

def frame(shot, w):
    h = int(shot.height * w / shot.width); s = shot.resize((w, h), Image.LANCZOS).convert('RGBA')
    r = 42; m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=255)
    b = 10; f = Image.new('RGBA', (w + b * 2, h + b * 2), (0, 0, 0, 0)); d = ImageDraw.Draw(f)
    d.rounded_rectangle((0, 0, w + b * 2 - 1, h + b * 2 - 1), r + b, fill=(255, 214, 110, 255))
    d.rounded_rectangle((3, 3, w + b * 2 - 4, h + b * 2 - 4), r + b - 3, fill=(120, 60, 10, 255))
    f.paste(s, (b, b), m)
    sh = Image.new('RGBA', (f.width + 80, f.height + 80), (0, 0, 0, 0)); a = Image.new('L', sh.size, 0)
    ImageDraw.Draw(a).rounded_rectangle((40, 50, f.width + 40, f.height + 50), r + b, fill=150); sh.putalpha(a.filter(ImageFilter.GaussianBlur(22)))
    sh.alpha_composite(f, (40, 40)); return sh

def forms_art(im, g):
    W = im.width; names = forms_of(g)
    pos = [(W * 0.28, 640, 380), (W * 0.72, 640, 380), (W * 0.28, 1130, 380), (W * 0.72, 1130, 380), (W * 0.5, 1590, 420)]
    if g == 'ar': pos = [(W - x, y, h) for x, y, h in pos]  # 右から左へ読む順に並べる
    fb = font(BODY.get(g, 'NotoSans700.ttf'), 40); d = ImageDraw.Draw(im)
    for lv in range(5):
        a = Image.open(os.path.join(ART, f'form{lv + 1}.png')).convert('RGBA'); a = a.crop(a.getbbox())
        cx, cy, h = pos[lv]; w = int(a.width * h / a.height)
        if w > 420: h = int(h * 420 / w); w = 420
        im.alpha_composite(a.resize((w, h), Image.LANCZOS), (int(cx - w / 2), int(cy - h / 2)))
        label = f'Lv.{lv + 1} {names[lv]}' if g != 'ar' else f'{names[lv]} Lv.{lv + 1}'
        f = fb
        while tw(f, label, g) > 400 and f.size > 22: f = font(BODY.get(g, 'NotoSans700.ttf'), f.size - 2)  # 隣の名前と重ならない幅
        t = tw(f, label, g); y = cy + h / 2 + 10
        d.rounded_rectangle((cx - t / 2 - 18, y - 6, cx + t / 2 + 18, y + f.size * 1.45), 30, fill=(40, 14, 4, 215), outline=(255, 210, 110, 255), width=3)
        d.text((cx - t / 2, y), label, font=f, fill=(255, 236, 190), direction='rtl' if g == 'ar' else None, language=g)

def screenshots(loc):
    g = GAME[loc]; caps = TEXT['captions'][loc]; od = os.path.join(OUT, loc, 'screenshots'); os.makedirs(od, exist_ok=True)
    for fn in os.listdir(od): os.remove(os.path.join(od, fn))
    for i, n in enumerate(SHOTS):
        im = bg(1080, 1920)
        gold_text(im, caps[i], (540, 175), 84 if g in ('ja', 'zh', 'ko') else 80, g, 990)
        if n == '6-forms': forms_art(im, g)
        else:
            fr = frame(Image.open(os.path.join(RAW, f'{g}-{n}.png')), 860); im.alpha_composite(fr, (540 - fr.width // 2, 330))
        im.convert('RGB').save(os.path.join(od, f'{n}.jpg'), quality=90)

def feature(loc):
    g = GAME[loc]; title = TEXT['titles'][loc]; im = bg(1024, 500, 0.5)
    parts = re.split(r'\s*[:：]\s*', title, maxsplit=1); main, sub = parts[0], (parts[1] if len(parts) > 1 else '')
    b = Image.open(os.path.join(ART, 'form5.png')).convert('RGBA'); b = b.crop(b.getbbox()); h = 470; b = b.resize((int(b.width * h / b.height), h), Image.LANCZOS)
    rtl = g == 'ar'; bx = 70 if rtl else 1024 - b.width - 70; im.alpha_composite(b, (bx, 15))
    cx = 1024 - 340 if rtl else 340
    gold_text(im, main, (cx, 205 if sub else 250), 112, g, 590, maxlines=2)
    if sub: gold_text(im, sub, (cx, 372 if g == 'ja' else 365), 52 if g != 'ja' else 46, g, 600, maxlines=2 if g == 'ja' else 1, fontpath=BODY.get(g, 'NotoSans700.ttf') if g != 'ja' else 'Zen900.ttf', gold=False)
    im.convert('RGB').save(os.path.join(OUT, loc, 'feature-graphic.png'))

ONLY = sys.argv[4].split(',') if len(sys.argv) > 4 and sys.argv[4] != 'all' else list(GAME)
if len(sys.argv) > 5 and sys.argv[5] == 'feature':  # フィーチャーグラフィックだけ作る
    for loc in ONLY: os.makedirs(os.path.join(OUT, loc), exist_ok=True); feature(loc); print(loc, 'feature ok')
    sys.exit()
for loc in ONLY:
    if not all(os.path.exists(os.path.join(RAW, f'{GAME[loc]}-{n}.png')) for n in SHOTS if n != '6-forms'): print(loc, 'no shots yet'); continue
    screenshots(loc); feature(loc); print(loc, 'ok')
