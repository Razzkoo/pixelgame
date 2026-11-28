import sys, os, json, shutil, random, math
sys.path.insert(0, '/home/claude')
import gen
from gen import (C, new, outline, ell, rect, px, write_pxo, composite, up, panel, button, icon, INK, PINK, WHITE,
                 CHARS, ANIMS, kai, oyen, fico, oyen_front, fico_front)
from PIL import Image, ImageDraw

P = '/mnt/user-data/outputs/memori_pack_v2'
if os.path.exists(P):
    shutil.rmtree(P)
for s in ('characters', 'monsters', 'obstacles', 'items', 'ui/elements', 'ui/popups', 'backgrounds', 'docs', 'src',
          'code', 'svg'):
    os.makedirs(f'{P}/{s}', exist_ok=True)

REG = []      # animated sheets
STATIC = []   # single images


# ------------------------------------------------------------------ pixel font 5x7
F = {}
for line in """
A .###.|#...#|#...#|#####|#...#|#...#|#...#
B ####.|#...#|#...#|####.|#...#|#...#|####.
C .###.|#...#|#....|#....|#....|#...#|.###.
D ####.|#...#|#...#|#...#|#...#|#...#|####.
E #####|#....|#....|####.|#....|#....|#####
F #####|#....|#....|####.|#....|#....|#....
G .###.|#...#|#....|#.###|#...#|#...#|.###.
H #...#|#...#|#...#|#####|#...#|#...#|#...#
I .###.|..#..|..#..|..#..|..#..|..#..|.###.
J ..###|...#.|...#.|...#.|...#.|#..#.|.##..
K #...#|#..#.|#.#..|##...|#.#..|#..#.|#...#
L #....|#....|#....|#....|#....|#....|#####
M #...#|##.##|#.#.#|#.#.#|#...#|#...#|#...#
N #...#|##..#|#.#.#|#..##|#...#|#...#|#...#
O .###.|#...#|#...#|#...#|#...#|#...#|.###.
P ####.|#...#|#...#|####.|#....|#....|#....
Q .###.|#...#|#...#|#...#|#.#.#|#..#.|.##.#
R ####.|#...#|#...#|####.|#.#..|#..#.|#...#
S .####|#....|#....|.###.|....#|....#|####.
T #####|..#..|..#..|..#..|..#..|..#..|..#..
U #...#|#...#|#...#|#...#|#...#|#...#|.###.
V #...#|#...#|#...#|#...#|#...#|.#.#.|..#..
W #...#|#...#|#...#|#.#.#|#.#.#|##.##|#...#
X #...#|#...#|.#.#.|..#..|.#.#.|#...#|#...#
Y #...#|#...#|.#.#.|..#..|..#..|..#..|..#..
Z #####|....#|...#.|..#..|.#...|#....|#####
0 .###.|#...#|#..##|#.#.#|##..#|#...#|.###.
1 ..#..|.##..|..#..|..#..|..#..|..#..|.###.
2 .###.|#...#|....#|...#.|..#..|.#...|#####
3 ####.|....#|....#|.###.|....#|....#|####.
4 ...#.|..##.|.#.#.|#..#.|#####|...#.|...#.
5 #####|#....|####.|....#|....#|#...#|.###.
6 .###.|#....|#....|####.|#...#|#...#|.###.
7 #####|....#|...#.|..#..|.#...|.#...|.#...
8 .###.|#...#|#...#|.###.|#...#|#...#|.###.
9 .###.|#...#|#...#|.####|....#|....#|.###.
& .##..|#..#.|#.#..|.#...|#.#.#|#..#.|.##.#
. .....|.....|.....|.....|.....|.....|..#..
! ..#..|..#..|..#..|..#..|..#..|.....|..#..
- .....|.....|.....|#####|.....|.....|.....
, .....|.....|.....|.....|..#..|..#..|.#...
: .....|..#..|.....|.....|.....|..#..|.....
/ ....#|....#|...#.|..#..|.#...|#....|#....
< ...#.|..#..|.#...|#....|.#...|..#..|...#.
> .#...|..#..|...#.|....#|...#.|..#..|.#...
? .###.|#...#|....#|...#.|..#..|.....|..#..
""".strip().splitlines():
    k, rows = line.split(' ', 1)
    F[k] = rows.split('|')


def text_w(t, s=1):
    return len(t) * 6 * s - s


def draw_text(im, x, y, t, col, s=1, shadow=None):
    d = ImageDraw.Draw(im)
    for pass_, c, ox, oy in ((0, shadow, s, s), (1, col, 0, 0)):
        if pass_ == 0 and shadow is None:
            continue
        for i, ch in enumerate(t.upper()):
            g = F.get(ch)
            if not g:
                continue
            for r, row in enumerate(g):
                for cc, v in enumerate(row):
                    if v == '#':
                        d.rectangle((x + ox + (i * 6 + cc) * s, y + oy + r * s,
                                     x + ox + (i * 6 + cc) * s + s - 1, y + oy + r * s + s - 1), fill=C(c) if isinstance(c, str) else c)


def ctext(im, cx, y, t, col, s=1, shadow=None):
    draw_text(im, cx - text_w(t, s) // 2, y, t, col, s, shadow)


def save_static(group, name, im, note=''):
    path = f'{P}/{group}/{name}.png'
    im.save(path)
    STATIC.append(dict(name=name, file=f'{group}/{name}.png', w=im.width, h=im.height, note=note))


def save_sheet(group, name, frames, tags, fps, note=''):
    w, h = frames[0].size
    write_pxo(f'{P}/{group}/{name}.pxo', w, h, ['sprite'], [[f] for f in frames], tags, fps=fps)
    sheet = new(w * len(frames), h)
    for i, f in enumerate(frames):
        sheet.paste(f, (w * i, 0))
    sheet.save(f'{P}/{group}/{name}_sheet.png')
    REG.append(dict(name=name, file=f'{group}/{name}_sheet.png', pxo=f'{group}/{name}.pxo', fw=w, fh=h,
                    n=len(frames), fps=fps, tags=[dict(name=t[0], frm=t[2] - 1, to=t[3] - 1) for t in tags], note=note))


def png_to_svg(im, path, scale=1):
    w, h = im.size
    px_ = im.load()
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w*scale}" height="{h*scale}" shape-rendering="crispEdges">']
    for y in range(h):
        x = 0
        while x < w:
            c = px_[x, y]
            if c[3] == 0:
                x += 1
                continue
            x2 = x
            while x2 + 1 < w and px_[x2 + 1, y] == c:
                x2 += 1
            out.append(f'<rect x="{x}" y="{y}" width="{x2-x+1}" height="1" fill="#{c[0]:02x}{c[1]:02x}{c[2]:02x}"'
                       + (f' fill-opacity="{c[3]/255:.2f}"' if c[3] < 255 else '') + '/>')
            x = x2 + 1
    out.append('</svg>')
    open(path, 'w').write('\n'.join(out))


# ------------------------------------------------------------------ 1. CHARACTERS
def dd(**k):
    base = dict(bob=0, ll=0, rl=0, la=0, ra=0, tail=0, blink=False, front=False)
    base.update(k)
    return base


FRONT_IDLE = [dd(front=True), dd(front=True, bob=1, tail=1), dd(front=True, bob=1, blink=True), dd(front=True, tail=1)]
WAVE = [dd(front=True, ra=-6, tail=0), dd(front=True, ra=-8, tail=1, bob=1), dd(front=True, ra=-6), dd(front=True, ra=-8, tail=1, bob=1)]
SIDE = (ANIMS['idle'] + ANIMS['walk'] + ANIMS['jump'] +
        [dict(bob=0, ll=-1, rl=-1, la=1, ra=1, tail=0, blink=False)])
CH = {'kai_dino': (kai, kai), 'oyen_cat': (oyen_front, oyen), 'fico_capybara': (fico_front, fico)}
CHAR_PREVIEW = {}
for name, (ffront, fside) in CH.items():
    fr = [ffront(p) for p in FRONT_IDLE + WAVE]
    save_sheet('characters', f'{name}_front', fr,
               [('idle', 'ffd600ff', 1, 4), ('wave', '4caf50ff', 5, 8)], 4,
               'Menghadap depan: kartu pilih karakter (idle) + pose melambai di halaman selamat datang')
    fs = [fside(p) for p in SIDE]
    save_sheet('characters', f'{name}_side', fs,
               [('idle', 'ffd600ff', 1, 2), ('walk', '4caf50ff', 3, 6), ('jump', '4fc3f7ff', 7, 8)], 8,
               'Menghadap kanan: gameplay (idle 2, walk 4, jump 2)')
    CHAR_PREVIEW[name] = (fr, fs)
    png_to_svg(fr[0], f'{P}/svg/{name}_front_idle.svg', 8)

# ------------------------------------------------------------------ 2. MONSTERS
ST, STD, STL = C('#8d93a5'), C('#5f6580'), C('#c3c8da')
MS, MSD, MSL = C('#4caf50'), C('#2e7d32'), C('#9be37f')
GOLD = C('#ffd600')


def rr(d, box, r, main, shade=None):
    x0, y0, x1, y1 = box
    if shade:
        d.rounded_rectangle(box, radius=r, fill=shade)
        d.rounded_rectangle((x0, y0, x1 - 1, y1 - 1), radius=r, fill=main)
    else:
        d.rounded_rectangle(box, radius=r, fill=main)


def sh(box, dx, dy):
    return (box[0] + dx, box[1] + dy, box[2] + dx, box[3] + dy)


def meyes(d, boxes, mode, glow=False):
    for i, (x0, y0, x1, y1) in enumerate(boxes):
        if mode in ('n', 'a'):
            rect(d, x0, y0, x1, y1, GOLD if glow else WHITE)
            pw = max(1, (x1 - x0) // 2)
            if glow:
                rect(d, x0 + 1, y0 + 1, x1 - 1, y1 - 1, C('#fff9c4'))
            else:
                rect(d, x0, y0 + (y1 - y0) // 3, x0 + pw, y1, INK)
            if mode == 'a':
                if i == 0:
                    d.line([(x0 - 1, y0 - 3), (x1, y0 - 1)], fill=INK, width=1)
                else:
                    d.line([(x0, y0 - 1), (x1 + 1, y0 - 3)], fill=INK, width=1)
        elif mode == 'c':
            d.line([(x0, y1 - 1), (x1, y1 - 1)], fill=INK)
            d.line([(x0, y1 - 2), (x0 + 1, y1 - 3)], fill=INK)
        elif mode == 'x':
            d.line([(x0, y0), (x1, y1)], fill=INK)
            d.line([(x0, y1), (x1, y0)], fill=INK)


def tint(im, a):
    p = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, al = p[x, y]
            if al:
                p[x, y] = (int(r + (255 - r) * a), int(g + (255 - g) * a), int(b + (255 - b) * a), al)
    return im


def squash(im, r):
    S = im.size
    h2 = int(S[1] * r)
    sq = im.resize((S[0], h2), Image.NEAREST)
    out = new(*S)
    out.paste(sq, (0, S[1] - h2))
    return out


def m1(p):
    S = 48
    im = new(S, S); d = ImageDraw.Draw(im)
    dx, dy = p.get('dx', 0), p.get('dy', 0)
    lax, lay, ray = p.get('lax', 0), p.get('lay', 0), p.get('ray', 0)
    rect(d, 13 + dx, 41, 20 + dx, 46, STD); rect(d, 28 + dx, 41, 35 + dx, 46, STD)
    ell(d, sh((2, 26, 11, 35), lax + dx, lay + dy), ST, STD)
    ell(d, sh((37, 26, 46, 35), dx, ray + dy), ST, STD)
    ell(d, sh((7, 19, 41, 44), dx, dy), ST, STD)
    ell(d, sh((11, 22, 20, 28), dx, dy), STL)
    for box in [(5, 9, 23, 27), (25, 9, 43, 27), (14, 3, 34, 23)]:
        ell(d, sh(box, dx, dy), MS, MSD)
    for box in [(9, 11, 14, 15), (29, 11, 34, 15), (19, 5, 25, 9)]:
        ell(d, sh(box, dx, dy), MSL)
    rect(d, 8 + dx, 36 + dy, 12 + dx, 39 + dy, MS); rect(d, 36 + dx, 33 + dy, 39 + dx, 37 + dy, MS)
    meyes(d, [sh((14, 28, 20, 35), dx, dy), sh((27, 28, 33, 35), dx, dy)], p.get('eye', 'n'))
    rect(d, 20 + dx, 38 + dy, 27 + dx, 38 + dy, INK)
    px(d, 19 + dx, 37 + dy, INK); px(d, 28 + dx, 37 + dy, INK)
    return im


def m2(p):
    S = 64
    im = new(S, S); d = ImageDraw.Draw(im)
    dx, dy = p.get('dx', 0), p.get('dy', 0)
    lax, lay, ray = p.get('lax', 0), p.get('lay', 0), p.get('ray', 0)
    rr(d, (16 + dx, 50, 29 + dx, 63), 3, STD); rr(d, (35 + dx, 50, 48 + dx, 63), 3, STD)
    # arms
    rr(d, sh((1, 26, 13, 50), lax + dx, lay + dy), 4, ST, STD)
    rr(d, sh((0, 46, 15, 58), lax + dx, lay + dy), 4, STL, STD)
    rr(d, sh((51, 26, 63, 50), dx, ray + dy), 4, ST, STD)
    rr(d, sh((49, 46, 64, 58), dx, ray + dy), 4, STL, STD)
    # torso + head
    rr(d, sh((9, 22, 55, 55), dx, dy), 7, ST, STD)
    rr(d, sh((15, 7, 49, 30), dx, dy), 6, ST, STD)
    # moss cap
    ell(d, sh((12, 2, 52, 16), dx, dy), MS, MSD)
    for box in [(13, 11, 22, 21), (41, 11, 51, 22), (28, 12, 36, 18)]:
        ell(d, sh(box, dx, dy), MS, MSD)
    ell(d, sh((18, 4, 28, 9), dx, dy), MSL)
    for box in [(13, 34, 25, 44), (40, 40, 52, 50), (20, 46, 28, 52)]:
        ell(d, sh(box, dx, dy), MS, MSD)
    d.line([(34 + dx, 32 + dy), (31 + dx, 38 + dy), (35 + dx, 42 + dy)], fill=STD)
    meyes(d, [sh((21, 16, 28, 22), dx, dy), sh((36, 16, 43, 22), dx, dy)], p.get('eye', 'a'))
    rect(d, 26 + dx, 25 + dy, 38 + dx, 27 + dy, INK)
    for tx in (28, 31, 34, 37):
        px(d, tx + dx, 26 + dy, WHITE)
    return im


def m3(p):
    S = 96
    im = new(S, S); d = ImageDraw.Draw(im)
    dx, dy = p.get('dx', 0), p.get('dy', 0)
    lax, lay, ray = p.get('lax', 0), p.get('lay', 0), p.get('ray', 0)
    rr(d, (24 + dx, 74, 45 + dx, 95), 4, STD); rr(d, (51 + dx, 74, 72 + dx, 95), 4, STD)
    rr(d, (21 + dx, 88, 47 + dx, 95), 2, ST); rr(d, (49 + dx, 88, 75 + dx, 95), 2, ST)
    # arms + fists
    rr(d, sh((2, 38, 20, 74), lax + dx, lay + dy), 6, ST, STD)
    rr(d, sh((0, 66, 24, 88), lax + dx, lay + dy), 7, STL, STD)
    rr(d, sh((76, 38, 94, 74), dx, ray + dy), 6, ST, STD)
    rr(d, sh((72, 66, 96, 88), dx, ray + dy), 7, STL, STD)
    # torso
    rr(d, sh((14, 32, 82, 82), dx, dy), 10, ST, STD)
    # head
    rr(d, sh((28, 8, 68, 40), dx, dy), 8, ST, STD)
    # leaf crown
    for i, bx in enumerate((24, 34, 44, 54, 64)):
        hgt = 10 if i % 2 == 0 else 14
        ell(d, sh((bx, 0, bx + 12, hgt + 6), dx, dy), MS, MSD)
        ell(d, sh((bx + 2, 1, bx + 6, 5), dx, dy), MSL)
    for fx in (30, 50, 64):
        rect(d, fx + dx, 12 + dy, fx + 2 + dx, 14 + dy, GOLD)
    # moss shoulders / patches
    for box in [(12, 30, 34, 46), (62, 30, 86, 46), (20, 62, 38, 76), (60, 58, 78, 74)]:
        ell(d, sh(box, dx, dy), MS, MSD)
    ell(d, sh((15, 32, 22, 37), dx, dy), MSL); ell(d, sh((66, 32, 74, 37), dx, dy), MSL)
    # chest rune
    cx, cy = 48 + dx, 56 + dy
    d.ellipse((cx - 9, cy - 9, cx + 9, cy + 9), fill=STD)
    d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), outline=GOLD, width=2)
    rect(d, cx - 1, cy - 6, cx + 1, cy + 6, GOLD); rect(d, cx - 6, cy - 1, cx + 6, cy + 1, GOLD)
    # cracks
    d.line([(26 + dx, 44 + dy), (30 + dx, 52 + dy), (27 + dx, 60 + dy)], fill=STD, width=1)
    d.line([(70 + dx, 48 + dy), (66 + dx, 56 + dy), (69 + dx, 64 + dy)], fill=STD, width=1)
    meyes(d, [sh((34, 20, 44, 28), dx, dy), sh((52, 20, 62, 28), dx, dy)], p.get('eye', 'a'), glow=True)
    rect(d, 38 + dx, 32 + dy, 58 + dx, 35 + dy, INK)
    for tx in (40, 44, 48, 52, 56):
        rect(d, tx + dx, 33 + dy, tx + 1 + dx, 34 + dy, WHITE)
    return im


def debris(S, stage, kind):
    im = new(S, S); d = ImageDraw.Draw(im)
    rnd = random.Random(kind * 10 + stage)
    n = {1: 7, 2: 9, 3: 12}[kind]
    unit = S // 7
    if stage == 1:
        for i in range(n):
            x = rnd.randint(int(S * .1), int(S * .75)); y = rnd.randint(int(S * .35), int(S * .85))
            w = rnd.randint(unit, unit * 2); h = rnd.randint(unit, int(unit * 1.6))
            rr(d, (x, y, x + w, y + h), 2, ST if i % 3 else STL, STD)
            if i % 2 == 0:
                rect(d, x, y, x + w - 1, y + 1, MS)
        for i in range(3):
            x = rnd.randint(int(S * .15), int(S * .7)); y = rnd.randint(int(S * .1), int(S * .35))
            ell(d, (x, y, x + unit, y + unit // 2 + 2), MS, MSD)
    else:
        for i in range(n):
            x = rnd.randint(int(S * .12), int(S * .72)); w = rnd.randint(unit, int(unit * 1.8)); h = rnd.randint(unit - 1, unit + 3)
            y = S - h - rnd.randint(1, int(S * .12))
            rr(d, (x, y, x + w, y + h), 2, ST if i % 2 else STL, STD)
            if i % 3 == 0:
                rect(d, x, y, x + w - 1, y + 1, MS)
        cx = S // 2
        d.line([(cx, S - unit * 2), (cx, S - unit * 3)], fill=MSD, width=2)
        ell(d, (cx - unit, S - unit * 3 - 3, cx, S - unit * 3 + 3), MS, MSD)
        ell(d, (cx, S - unit * 3 - 5, cx + unit, S - unit * 3 + 1), MSL, MS)
        rect(d, cx + unit * 2, S - unit * 2, cx + unit * 2 + 2, S - unit * 2 + 2, GOLD)
    return im


MON = {1: ('monster_1_semak_batu', m1, 48), 2: ('monster_2_penjaga_lumut', m2, 64), 3: ('monster_3_raksasa_batu', m3, 96)}


def mframe(kind, p):
    name, fn, S = MON[kind]
    if p.get('debris'):
        im = debris(S, p['debris'], kind)
    else:
        im = fn(p)
        if p.get('sq'):
            im = squash(im, p['sq'])
        if p.get('flash'):
            im = tint(im, p['flash'])
    im = outline(im, INK)
    if kind == 3:
        im = outline(im, INK)
    return im


for kind, (name, fn, S) in MON.items():
    k = {1: 1, 2: 1.4, 3: 2}[kind]  # attack reach scales
    arm = lambda v: int(v * k)
    idle = [dict(dy=0), dict(dy=1 if kind < 3 else 2)]
    attack = [dict(dx=2, lay=-arm(10), lax=arm(2), eye='a'), dict(dx=-arm(3), lax=-arm(8), lay=arm(6), eye='a'),
              dict(dx=-1, lax=-arm(3), lay=arm(1))]
    hit = [dict(dx=2, flash=.65, eye='c')]
    dead = [dict(eye='x', sq=.88, flash=.25), dict(debris=1), dict(debris=2)]
    fr = [mframe(kind, p) for p in idle + attack + hit + dead]
    save_sheet('monsters', name, fr,
               [('idle', 'ffd600ff', 1, 2), ('attack', 'e53935ff', 3, 5), ('hit', 'ffffffff', 6, 6),
                ('defeated', '9e9e9e', 7, 9)], 6,
               f'Tingkat {kind} ({kind} soal); menghadap kiri; frame {S}x{S}')
    png_to_svg(fr[0], f'{P}/svg/{name}_idle.svg', 6 if S < 80 else 4)
MONF = {k: [Image.open(f'{P}/monsters/{MON[k][0]}_sheet.png')] for k in MON}

# ------------------------------------------------------------------ 3. OBSTACLES + ITEMS
def rock():
    im = new(32, 32); d = ImageDraw.Draw(im)
    ell(d, (3, 12, 29, 31), ST, STD)
    ell(d, (7, 14, 17, 20), STL)
    ell(d, (9, 7, 24, 18), ST, STD)
    ell(d, (10, 4, 22, 11), MS, MSD); ell(d, (12, 5, 17, 8), MSL)
    d.line([(20, 20), (18, 25), (21, 28)], fill=STD)
    return outline(im, INK)


def thorn():
    im = new(32, 32); d = ImageDraw.Draw(im)
    DG, G1 = C('#1f6b2a'), C('#2e8b3a')
    ell(d, (3, 14, 29, 31), G1, DG)
    ell(d, (7, 10, 25, 26), C('#3da34a'), DG)
    for sx in (5, 10, 15, 20, 25):
        hh = 7 if sx in (10, 20) else 5
        d.polygon([(sx - 2, 17), (sx + 2, 17), (sx, 17 - hh)], fill=C('#e8e0c8'))
        d.polygon([(sx, 17), (sx + 2, 17), (sx, 17 - hh)], fill=C('#b9b095'))
    for bx, by in ((9, 22), (21, 24), (15, 27)):
        rect(d, bx, by, bx + 1, by + 1, C('#e53935'))
    return outline(im, INK)


def log_block():
    im = new(32, 32); d = ImageDraw.Draw(im)
    BR, BRD, BRL = C('#a1662f'), C('#6d4326'), C('#c98b4b')
    rr(d, (2, 6, 30, 31), 4, BR, BRD)
    ell(d, (2, 2, 30, 14), BRL, BRD)
    ell(d, (7, 4, 25, 12), C('#e0b070'))
    d.ellipse((11, 6, 21, 10), outline=BR)
    rect(d, 15, 7, 16, 8, BR)
    for x in (8, 15, 22):
        rect(d, x, 16, x, 28, BRD)
    d.line([(1, 28), (-1, 31)], fill=BRD); d.line([(31, 28), (33, 31)], fill=BRD)
    return outline(im, INK)


obs = [rock(), thorn(), log_block()]
save_sheet('obstacles', 'obstacles', obs, [('batu', 'ffd600ff', 1, 1), ('semak_duri', 'e53935ff', 2, 2), ('blok_akar', 'a1662f', 3, 3)], 1,
           'Rintangan lintasan: batu / semak berduri / blok akar. Hitbox: area bawah 28x22')
png_to_svg(obs[0], f'{P}/svg/obstacle_batu.svg', 8)

GEMS = {'kenangan': ('#ffd600', '#fff59d', '#c69a00'), 'memori': ('#f48fb1', '#ffd1e1', '#b4457a'),
        'ingatan': ('#4fc3f7', '#b3e5fc', '#0288d1'), 'kisah': ('#8cf060', '#d4ffb8', '#3a9a1f')}


def gem(col, frame):
    im = new(16, 16); d = ImageDraw.Draw(im)
    m, l, dk = [C(x) for x in col]
    bob = 1 if frame >= 2 else 0
    d.polygon([(8, 2 + bob), (13, 6 + bob), (8, 14 + bob), (3, 6 + bob)], fill=m)
    d.polygon([(8, 2 + bob), (13, 6 + bob), (8, 6 + bob)], fill=l)
    d.polygon([(8, 6 + bob), (13, 6 + bob), (8, 14 + bob)], fill=dk)
    d.polygon([(8, 2 + bob), (3, 6 + bob), (8, 6 + bob)], fill=m)
    im = outline(im, INK)
    d = ImageDraw.Draw(im)
    if frame == 1:
        for (x, y) in ((4, 3), (3, 3), (5, 3), (4, 2), (4, 4)):
            px(d, x, y, WHITE)
    if frame == 2:
        for (x, y) in ((12, 4), (11, 4), (13, 4), (12, 3), (12, 5)):
            px(d, x, y, WHITE)
    return im


gem_frames, gem_tags = [], []
for i, (gname, col) in enumerate(GEMS.items()):
    gem_frames += [gem(col, f) for f in range(4)]
    gem_tags.append((gname, ['ffd600ff', 'f48fb1ff', '4fc3f7ff', '8cf060ff'][i], i * 4 + 1, i * 4 + 4))
save_sheet('items', 'serpihan_kenangan', gem_frames, gem_tags, 6,
           '4 jenis serpihan x 4 frame kilau (urutan: kenangan, memori, ingatan, kisah)')
png_to_svg(gem_frames[0], f'{P}/svg/serpihan_kenangan.svg', 12)

# ------------------------------------------------------------------ 4. UI KIT
PAL = {'green': ('#9be37f', '#4caf50', '#2e7d32', '#173a1c'), 'red': ('#ff8a80', '#e53935', '#a52422', '#4a1010'),
       'blue': ('#82d4ff', '#2b9be0', '#1b6aa8', '#0f2f4f'), 'gold': ('#fff176', '#ffc107', '#c68a00', '#5a3b00')}


def btn(w, h, pal, label='', pressed=False):
    im = button(w, h, *PAL[pal], pressed=pressed)
    if label:
        tc = '#3a2a00' if pal == 'gold' else '#ffffff'
        sc = None if pal == 'gold' else PAL[pal][2]
        off = 2 if pressed else 0
        ctext(im, w // 2, (h - 3 - 7) // 2 + 1 + off + (0 if pressed else 0), label, tc, 1, sc)
    return im


def ribbon2(w, h, main, hi, lo, label, tcol='#1a1f33'):
    im = new(w, h); d = ImageDraw.Draw(im)
    rect(d, 8, 2, w - 9, h - 3, C('#1a1f33'))
    rect(d, 9, 3, w - 10, h - 4, C(main))
    rect(d, 9, 3, w - 10, 4, C(hi))
    rect(d, 9, h - 6, w - 10, h - 4, C(lo))
    for side in (0, 1):
        x0 = 0 if side == 0 else w - 10
        rect(d, x0, 6, x0 + 9, h - 1, C('#1a1f33'))
        rect(d, x0 + 1, 7, x0 + 8, h - 2, C(lo))
    ctext(im, w // 2, (h - 7) // 2, label, tcol, 1)
    return im


def heart_img(kind):
    if kind == 'full':
        return icon('heart')
    if kind == 'empty':
        return icon('heart_empty')
    im = icon('heart_empty'); full = icon('heart')
    im.paste(full.crop((0, 0, 8, 16)), (0, 0))
    return im


def card_art(w, h, kind, letter='', small=False):
    im = new(w, h); d = ImageDraw.Draw(im)
    if kind == 'back':
        bord, fill = '#ffd600', '#5b3fa0'
    else:
        bord, fill = {'front': ('#ffd600', '#fff3d6'), 'hover': ('#fff59d', '#fffbe8'),
                      'correct': ('#4caf50', '#d8f7c8'), 'wrong': ('#e53935', '#ffd6d2')}[kind]
    rect(d, 0, 0, w - 1, h - 1, C('#1a1f33'))
    rect(d, 1, 1, w - 2, h - 2, C(bord))
    rect(d, 3, 3, w - 4, h - 4, C('#1a1f33'))
    rect(d, 4, 4, w - 5, h - 5, C(fill))
    for (x, y) in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        px(d, x, y, (0, 0, 0, 0))
    if kind == 'back':
        for y in range(5, h - 5):
            for x in range(5, w - 5):
                if (x + y) % 8 == 0 or (x - y) % 8 == 0:
                    px(d, x, y, C('#6c4fc0'))
        g = icon('gem')
        if not small:
            g = up(g, 2)
        im.paste(g, ((w - g.width) // 2, (h - g.height) // 2), g)
        for (x, y) in ((8, 8), (w - 9, 8), (8, h - 9), (w - 9, h - 9)):
            rect(d, x - 1, y, x + 1, y, C('#ffd600')); rect(d, x, y - 1, x, y + 1, C('#ffd600'))
    else:
        ink = {'front': '#e6d3a3', 'hover': '#f3e4b8', 'correct': '#a5d98f', 'wrong': '#f0a9a3'}[kind]
        if letter:
            bx = 8 if small else 10
            d.ellipse((bx - 5, 10 - 5, bx + 5, 10 + 5) if False else (5, 5, 5 + 11, 5 + 11), fill=C('#2d3550'))
            draw_text(im, 8, 7, letter, '#ffd600', 1)
        yy = 24 if not small else 20
        for i in range(3 if not small else 2):
            rect(d, 8, yy + i * 9, w - 9, yy + i * 9 + 3, C(ink))
    return im


def card_flip(w, h):
    back, front = card_art(w, h, 'back'), card_art(w, h, 'front', 'A')
    frames = []
    for src, ww in ((back, w), (back, int(w * .6)), (None, 6), (front, int(w * .6)), (front, w)):
        fr = new(w, h)
        if src is None:
            e = new(6, h); ed = ImageDraw.Draw(e)
            rect(ed, 0, 0, 5, h - 1, C('#1a1f33')); rect(ed, 1, 1, 4, h - 2, C('#ffd600'))
            fr.paste(e, ((w - 6) // 2, 0))
        else:
            s = src.resize((ww, h), Image.NEAREST)
            fr.paste(s, ((w - ww) // 2, 0), s)
        frames.append(fr)
    return frames


def dpad(direction, pressed):
    im = new(32, 32); d = ImageDraw.Draw(im)
    off = 2 if pressed else 0
    base, hi = ('#2d3550', '#46527f') if not pressed else ('#1f2540', '#2d3550')
    rr(d, (0, 0, 31, 31), 5, C('#141a2e'))
    rr(d, (1, 1 + off, 30, 30 - (0 if pressed else 3)), 4, C(base))
    if not pressed:
        rect(d, 3, 28, 28, 30, C('#141a2e'))
    rect(d, 3, 2 + off, 28, 2 + off, C(hi))
    cx, cy = 16, 14 + off
    col = C('#ffd600') if pressed else C('#ffffff')
    pts = {'left': [(cx - 7, cy), (cx + 4, cy - 7), (cx + 4, cy + 7)], 'right': [(cx + 7, cy), (cx - 4, cy - 7), (cx - 4, cy + 7)],
           'up': [(cx, cy - 7), (cx - 7, cy + 4), (cx + 7, cy + 4)], 'down': [(cx, cy + 7), (cx - 7, cy - 4), (cx + 7, cy - 4)]}[direction]
    d.polygon(pts, fill=col)
    return im


UI = {}   # group -> list of (name, image)


def add(group, name, im):
    UI.setdefault(group, []).append((name, im))
    save_static('ui/elements', name, im, group)


for k in ('full', 'half', 'empty'):
    add('hp', f'heart_{k}', heart_img(k))
cont = panel(104, 28, '#ffd600', '#141a2e')
cd = ImageDraw.Draw(cont)
for i in range(5):
    rect(cd, 5 + i * 19, 5, 5 + i * 19 + 17, 5 + 17, C('#0a0d18'))
add('hp', 'hp_container_5', cont)
full5 = cont.copy()
for i in range(5):
    hh = heart_img('full'); full5.paste(hh, (5 + i * 19 + 1, 5 + 1), hh)
add('hp', 'hp_container_5_full', full5)
bar = new(76, 14); bd = ImageDraw.Draw(bar)
rect(bd, 0, 0, 75, 13, C('#1a1f33')); rect(bd, 1, 1, 74, 12, C('#ffd600')); rect(bd, 2, 2, 73, 11, C('#0a0d18'))
add('hp', 'hp_bar_frame', bar)
fill = new(70, 8); fd = ImageDraw.Draw(fill)
rect(fd, 0, 0, 69, 7, C('#e53935')); rect(fd, 0, 0, 69, 2, C('#ff7a70')); rect(fd, 0, 6, 69, 7, C('#a52422'))
add('hp', 'hp_bar_fill', fill)
for dname in ('left', 'right', 'up', 'down'):
    add('dpad', f'dpad_{dname}_normal', dpad(dname, False))
    add('dpad', f'dpad_{dname}_pressed', dpad(dname, True))
add('cards', 'card_back_64x88', card_art(64, 88, 'back'))
for st in ('front', 'hover', 'correct', 'wrong'):
    add('cards', f'card_{st}_64x88', card_art(64, 88, st, 'A'))
add('cards', 'card_back_44x60', card_art(44, 60, 'back', small=True))
for L_ in 'ABCD':
    add('cards', f'card_front_44x60_{L_}', card_art(44, 60, 'front', L_, small=True))
for pal in PAL:
    add('buttons', f'btn_{pal}_normal', btn(96, 24, pal))
    add('buttons', f'btn_{pal}_pressed', btn(96, 24, pal, pressed=True))
for lbl, pal, w in (('MULAI PETUALANGAN', 'green', 128), ('LANJUTKAN', 'green', 128), ('KEMBALI KE MENU', 'red', 128),
                    ('MAIN LAGI', 'green', 96), ('COBA LAGI', 'green', 96), ('MENU', 'blue', 96), ('MENU', 'red', 96)):
    nm = f"btn_text_{lbl.lower().replace(' ', '_')}_{pal}"
    add('buttons_text', nm, btn(w, 24, pal, lbl))
add('panels', 'panel_9slice_48', panel(48, 48))
add('panels', 'ribbon_gold_150', ribbon2(150, 26, '#ffd600', '#fff176', '#e0a800', 'PILIH KARAKTER'))
add('misc', 'icon_gem', icon('gem')); add('misc', 'icon_star', icon('star'))

# card flip animation (not a static)
flip = card_flip(64, 88)
save_sheet('ui/elements', 'card_flip_64x88', flip, [('buka', 'ffd600ff', 1, 5)], 10,
           'Animasi membalik kartu: tertutup -> terbuka (putar balik urutan untuk menutup)')

# atlas pxo
layers_names = list(UI.keys())
pos, atlas, rows = {}, {}, {}
for g in layers_names:
    x = y = rowh = 0
    pos[g] = []
    for nm, im in UI[g]:
        if x + im.width > 480:
            x = 0; y += rowh + 2; rowh = 0
        pos[g].append((nm, im, x, y))
        atlas[nm] = dict(layer=g, x=x, y=y, w=im.width, h=im.height)
        x += im.width + 2; rowh = max(rowh, im.height)
    rows[g] = y + rowh + 2
off = 0
lay_imgs = {}
total_h = sum(rows.values())
for g in layers_names:
    L = new(480, total_h)
    for nm, im, x, y in pos[g]:
        L.paste(im, (x, off + y), im); atlas[nm]['y'] = off + y
    lay_imgs[g] = L
    off += rows[g]
write_pxo(f'{P}/ui/ui_kit_v2.pxo', 480, total_h, layers_names, [[lay_imgs[g] for g in layers_names]], fps=1)
composite([lay_imgs[g] for g in layers_names]).save(f'{P}/ui/ui_kit_v2_atlas.png')
json.dump(atlas, open(f'{P}/ui/ui_kit_v2_atlas.json', 'w'), indent=1)
for nm in ('heart_full', 'dpad_left_normal', 'card_back_64x88', 'card_front_64x88'):
    png_to_svg(dict((n, i) for g in UI.values() for n, i in g)[nm], f'{P}/svg/{nm}.svg', 6)

# ------------------------------------------------------------------ 5. POPUPS
STAR = icon('star')
HE = icon('heart_empty')


def popup(name, w, h, build, frames=1):
    out_frames = []
    for fi in range(frames):
        layers = {k: new(w, h) for k in ('panel', 'header', 'text', 'extras', 'buttons')}
        build(layers, fi)
        out_frames.append(layers)
    names = ['panel', 'header', 'text', 'extras', 'buttons']
    write_pxo(f'{P}/ui/popups/{name}.pxo', w, h, names, [[f[n] for n in names] for f in out_frames], 
              [('tertutup', 'ffd600ff', 1, 1), ('terbuka', '4caf50ff', 2, 2)] if frames == 2 else [], fps=1)
    for i, f in enumerate(out_frames):
        im = composite([f[n] for n in names])
        fn = f'{name}' if frames == 1 else f'{name}_{["tertutup", "terbuka"][i]}'
        im.save(f'{P}/ui/popups/{fn}.png')
        STATIC.append(dict(name=fn, file=f'ui/popups/{fn}.png', w=w, h=h, note='popup (layer: panel, header, text, extras, buttons)'))


def pp(L, im, x, y, layer='panel'):
    L[layer].paste(im, (x, y), im)


def welcome(L, fi):
    pp(L, panel(240, 150), 0, 12)
    pp(L, ribbon2(150, 26, '#ffd600', '#fff176', '#e0a800', 'SELAMAT DATANG'), 45, 0, 'header')
    ctext(L['text'], 118, 36, 'MEMORI', '#ffd600', 3, '#8a5a00')
    ctext(L['text'], 118, 62, '& INGATAN', '#8cf060', 2, '#1f5a1f')
    rect(ImageDraw.Draw(L['text']), 20, 82, 216, 82, C('#6a5a20'))
    ctext(L['text'], 118, 90, 'KUMPULKAN SERPIHAN KENANGAN', '#f48fb1', 1)
    ctext(L['text'], 118, 100, 'YANG TERSEBAR DI SUNNY LAND', '#f48fb1', 1)
    pp(L, btn(128, 24, 'green', 'MULAI PETUALANGAN'), 54, 118, 'buttons')


def question(L, fi):
    pp(L, panel(320, 184), 0, 12)
    pp(L, ribbon2(120, 26, '#ffd600', '#fff176', '#e0a800', 'SOAL 1'), 100, 0, 'header')
    d = ImageDraw.Draw(L['panel'])
    rect(d, 16, 34, 300, 80, C('#46527f')); rect(d, 17, 35, 299, 79, C('#141a2e'))
    ctext(L['text'], 158, 50, 'AREA PERTANYAAN', '#ffffff', 1)
    ctext(L['text'], 158, 62, '(TEKS 2-3 BARIS)', '#8a93b5', 1)
    xs = [57 + i * 54 for i in range(4)]
    for i, x in enumerate(xs):
        c = card_art(44, 60, 'back', small=True) if fi == 0 else card_art(44, 60, 'front', 'ABCD'[i], small=True)
        pp(L, c, x, 92, 'extras')
    ctext(L['text'], 158, 164, 'PILIH KARTU JAWABAN' if fi == 1 else 'KARTU DIACAK...', '#f48fb1', 1)


def win(L, fi):
    pp(L, panel(240, 150), 0, 12)
    pp(L, ribbon2(150, 26, '#ffd600', '#fff176', '#e0a800', 'MENANG!'), 45, 0, 'header')
    ctext(L['text'], 118, 34, 'SELAMAT!', '#ffd600', 2, '#8a5a00')
    ctext(L['text'], 118, 54, 'BOSS TELAH DIKALAHKAN', '#ffffff', 1)
    ctext(L['text'], 118, 64, 'SEMUA KENANGAN KEMBALI', '#8cf060', 1)
    for i in range(3):
        s2 = up(STAR, 2); pp(L, s2, 64 + i * 40, 78, 'extras')
    pp(L, btn(96, 24, 'green', 'MAIN LAGI'), 20, 120, 'buttons')
    pp(L, btn(96, 24, 'blue', 'MENU'), 124, 120, 'buttons')


def lose(L, fi):
    pp(L, panel(240, 150), 0, 12)
    pp(L, ribbon2(150, 26, '#e53935', '#ff8a80', '#a52422', 'KALAH', '#ffffff'), 45, 0, 'header')
    ctext(L['text'], 118, 34, 'HP HABIS!', '#ff5c7a', 2, '#4a1010')
    ctext(L['text'], 118, 54, 'JANGAN MENYERAH,', '#ffffff', 1)
    ctext(L['text'], 118, 64, 'COBA LAGI PASTI BISA!', '#ffffff', 1)
    pp(L, up(HE, 2), 104, 78, 'extras')
    pp(L, btn(96, 24, 'green', 'COBA LAGI'), 20, 120, 'buttons')
    pp(L, btn(96, 24, 'red', 'MENU'), 124, 120, 'buttons')


def pause(L, fi):
    pp(L, panel(200, 130), 0, 12)
    pp(L, ribbon2(120, 26, '#2b9be0', '#82d4ff', '#1b6aa8', 'JEDA', '#ffffff'), 40, 0, 'header')
    ctext(L['text'], 98, 36, 'GAME DIJEDA', '#ffffff', 1)
    pp(L, btn(128, 24, 'green', 'LANJUTKAN'), 32, 54, 'buttons')
    pp(L, btn(128, 24, 'red', 'KEMBALI KE MENU'), 32, 86, 'buttons')


popup('popup_welcome', 240, 162, welcome)
popup('popup_soal', 320, 196, question, frames=2)
popup('popup_menang', 240, 162, win)
popup('popup_kalah', 240, 162, lose)
popup('popup_pause', 200, 142, pause)

# ------------------------------------------------------------------ 6. BACKGROUNDS (reuse)
SRC = '/mnt/user-data/outputs/memori_assets'
for n in ('title_bg', 'menu_bg', 'game_bg', 'bird_fly'):
    shutil.copy(f'{SRC}/pxo/scenes/{n}.pxo', f'{P}/backgrounds/{n}.pxo')
for n in ('title_bg', 'menu_bg', 'game_bg'):
    shutil.copy(f'{SRC}/png/scenes/{n}.png', f'{P}/backgrounds/{n}.png')
shutil.copy(f'{SRC}/png/scenes/bird_fly_sheet.png', f'{P}/backgrounds/bird_fly_sheet.png')
REG.append(dict(name='bird_fly', file='backgrounds/bird_fly_sheet.png', pxo='backgrounds/bird_fly.pxo', fw=12, fh=8, n=4,
                fps=6, tags=[dict(name='fly', frm=0, to=3)], note='Burung terbang (ambient)'))

# ------------------------------------------------------------------ 7. PREVIEW
pv = Image.new('RGBA', (1400, 1200), (60, 110, 160, 255))
y = 8
S3 = 4
for name, (fr, fs) in CHAR_PREVIEW.items():
    x = 8
    for im in fr + fs:
        b = up(im, S3); pv.paste(b, (x, y), b); x += 132
    y += 132
x = 8
for kind in MON:
    sheet = Image.open(f'{P}/monsters/{MON[kind][0]}_sheet.png')
    S_ = MON[kind][2]
    k = 2 if kind == 3 else 3
    row_h = S_ * k
    xx = 8
    for i in range(9):
        fr = sheet.crop((i * S_, 0, (i + 1) * S_, S_))
        b = fr.resize((S_ * k // 2 if kind != 3 else S_, S_ * k // 2 if kind != 3 else S_), Image.NEAREST) if False else fr.resize((S_ * 2 if kind < 3 else S_, S_ * 2 if kind < 3 else S_), Image.NEAREST)
        if xx + b.width > 1400:
            break
        pv.paste(b, (xx, y), b); xx += b.width + 4
    y += (S_ * 2 if kind < 3 else S_) + 6
xx = 8
for im in obs + gem_frames[:4] + [x_[1] for x_ in UI['hp']] + [x_[1] for x_ in UI['dpad'][:4]] + [card_art(64, 88, 'back'), card_art(64, 88, 'front', 'A')]:
    b = up(im, 3); pv.paste(b, (xx, y), b); xx += b.width + 6
pv.crop((0, 0, 1400, y + 120)).save(f'{P}/docs/preview_all.png')

# ------------------------------------------------------------------ 8. CODE (Kaboom manifest + canvas preview)
ts = ['// sprites.ts - sprite-ready (Kaboom.js). Letakkan folder aset di /public/assets/', 'import type { KaboomCtx } from "kaboom"', '',
      'export function loadAll(k: KaboomCtx) {', '  const A = "/assets/"']
for r in REG:
    anims = ', '.join(f'{t["name"]}: {{ from: {t["frm"]}, to: {t["to"]}, loop: {"false" if t["name"] in ("hit","defeated","jump","buka","attack") else "true"}, speed: {r["fps"]} }}' for t in r['tags'])
    ts.append(f'  k.loadSprite("{r["name"]}", A + "{r["file"]}", {{ sliceX: {r["n"]}, anims: {{ {anims} }} }})')
for s in STATIC:
    ts.append(f'  k.loadSprite("{s["name"]}", A + "{s["file"]}")')
ts.append('}')
open(f'{P}/code/sprites.ts', 'w').write('\n'.join(ts))
man = json.dumps(REG)
html = '''<!doctype html><meta charset="utf-8"><title>Preview Memori & Ingatan</title>
<style>body{background:#2b3a67;color:#fff;font:12px monospace}canvas{image-rendering:pixelated;background:#6ec6ff;margin:6px;border:1px solid #fff}
.c{display:inline-block;text-align:center}</style><h3>Preview animasi (jalankan lewat server lokal / VS Code Live Server)</h3><div id=o></div>
<script>
const R=%s;const out=document.getElementById('o');
R.forEach(r=>{const img=new Image();img.src='../'+r.file;img.onload=()=>{r.tags.forEach(t=>{
 const sc=Math.max(1,Math.floor(128/Math.max(r.fw,r.fh)));const c=document.createElement('canvas');c.width=r.fw*sc;c.height=r.fh*sc;
 const w=document.createElement('div');w.className='c';w.append(c,document.createElement('br'),r.name+':'+t.name);out.append(w);
 const x=c.getContext('2d');x.imageSmoothingEnabled=false;let f=t.frm;const n=t.to-t.frm+1;
 setInterval(()=>{x.clearRect(0,0,c.width,c.height);x.drawImage(img,f*r.fw,0,r.fw,r.fh,0,0,c.width,c.height);f=t.frm+((f-t.frm+1)%%n)},1000/r.fps)})}});
</script>''' % man
open(f'{P}/code/preview.html', 'w').write(html)
json.dump(dict(animated=REG, static=STATIC), open(f'{P}/docs/manifest.json', 'w'), indent=1)
shutil.copy('/home/claude/gen.py', f'{P}/src/gen_base.py'); shutil.copy('/home/claude/gen2.py', f'{P}/src/gen_pack.py')
print('ok', len(REG), len(STATIC))
