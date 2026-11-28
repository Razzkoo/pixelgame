import zipfile, json, os, math, random
from PIL import Image, ImageDraw

OUT = '/mnt/user-data/outputs/memori_assets'
for sub in ('pxo/characters', 'pxo/scenes', 'pxo/ui', 'png/characters', 'png/scenes', 'png/ui'):
    os.makedirs(f'{OUT}/{sub}', exist_ok=True)


def C(h, a=255):
    h = h.lstrip('#')
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), a)


def new(w, h):
    return Image.new('RGBA', (w, h), (0, 0, 0, 0))


def outline(im, col):
    w, h = im.size
    src = im.copy().load()
    px = im.load()
    for y in range(h):
        for x in range(w):
            if src[x, y][3] == 0:
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < w and 0 <= ny < h and src[nx, ny][3] > 0:
                        px[x, y] = col
                        break
    return im


def ell(d, box, main, shade=None):
    x0, y0, x1, y1 = box
    if shade:
        d.ellipse(box, fill=shade)
        d.ellipse((x0, y0, x1 - 1, y1 - 1), fill=main)
    else:
        d.ellipse(box, fill=main)


def rect(d, x0, y0, x1, y1, col):
    d.rectangle((x0, y0, x1, y1), fill=col)


def px(d, x, y, col):
    d.point((x, y), fill=col)


# ------------------------------------------------------------------ PXO writer
def write_pxo(path, w, h, layer_names, frames, tags=(), fps=6.0):
    data = {
        "pixelorama_version": "v1.1.5",
        "pxo_version": 4,
        "size_x": w, "size_y": h,
        "tile_mode_x_basis_x": w, "tile_mode_x_basis_y": 0,
        "tile_mode_y_basis_x": 0, "tile_mode_y_basis_y": h,
        "layers": [{
            "name": n, "visible": True, "locked": False, "new_cels_linked": False,
            "linked_cels": [], "opacity": 1.0, "blend_mode": 0, "clipping_mask": False,
            "ui_color": "(0, 0, 0, 0)", "parent": -1, "effects": [], "type": 0,
        } for n in layer_names],
        "tags": [{"name": n, "color": c, "from": a, "to": b} for (n, c, a, b) in tags],
        "brushes": [], "reference_images": [], "vanishing_points": [],
        "frames": [{"cels": [{"opacity": 1.0, "z_index": 0, "user_data": "",
                              "ui_color": "(0, 0, 0, 0)"} for _ in layer_names],
                    "duration": 1.0} for _ in frames],
        "symmetry_points": [w, h],
        "export_file_name": os.path.splitext(os.path.basename(path))[0],
        "fps": fps, "user_data": "",
    }
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('data.json', json.dumps(data))
        for fi, layers in enumerate(frames, 1):
            final = new(w, h)
            for li, img in enumerate(layers, 1):
                z.writestr(f'image_data/frames/{fi}/layer_{li}', img.tobytes())
                final = Image.alpha_composite(final, img)
            z.writestr(f'image_data/final_images/{fi}', final.tobytes())


def composite(layers):
    out = new(*layers[0].size)
    for l in layers:
        out = Image.alpha_composite(out, l)
    return out


# ------------------------------------------------------------------ CHARACTERS
INK = C('#2b2140')
PINK = C('#f48fb1')
WHITE = C('#ffffff')


def eyes(d, b, blink, xs, ymid, col_white=WHITE):
    for ex, look in xs:
        if blink:
            rect(d, ex, ymid + b + 1, ex + 4, ymid + b + 1, INK)
        else:
            rect(d, ex, ymid + b, ex + 4, ymid + b + 3, col_white)
            rect(d, ex + (2 if look else 1), ymid + b + 1, ex + (4 if look else 3), ymid + b + 3, INK)
            px(d, ex + (3 if look else 2), ymid + b + 1, WHITE)


def kai(p):
    im = new(32, 32)
    d = ImageDraw.Draw(im)
    G, GD, GL = C('#43b84a'), C('#2a8a3a'), C('#8be08a')
    W, R, RD = C('#f7f3e3'), C('#e53935'), C('#a52422')
    b, tw = p['bob'], p['tail']
    # tail
    d.polygon([(9, 21 + b), (3, 22 + b + tw), (1, 27 + b + tw), (6, 26 + b), (11, 26 + b)], fill=G)
    d.line([(3, 26 + b + tw), (8, 26 + b)], fill=GD)
    # legs
    for x0, off in ((10, p['ll']), (18, p['rl'])):
        rect(d, x0, 25 + off, x0 + 4, 29 + off, G)
        rect(d, x0, 28 + off, x0 + 4, 29 + off, GD)
        px(d, x0, 29 + off, W)
        px(d, x0 + 2, 29 + off, W)
        px(d, x0 + 4, 29 + off, W)
    # body + belly
    ell(d, (9, 15 + b, 23, 27 + b), G, GD)
    ell(d, (12, 19 + b, 20, 26 + b), W, C('#d8d2b8'))
    # arms
    rect(d, 6, 19 + p['la'] + b, 9, 22 + p['la'] + b, G)
    rect(d, 22, 19 + p['ra'] + b, 25, 22 + p['ra'] + b, G)
    rect(d, 6, 22 + p['la'] + b, 9, 22 + p['la'] + b, GD)
    rect(d, 22, 22 + p['ra'] + b, 25, 22 + p['ra'] + b, GD)
    # head
    ell(d, (6, 4 + b, 26, 19 + b), G, GD)
    ell(d, (10, 12 + b, 22, 19 + b), GL)
    # mohawk
    d.polygon([(12, 6 + b), (13, 2 + b), (15, 5 + b), (16, 1 + b), (18, 5 + b), (19, 2 + b), (20, 6 + b)], fill=R)
    rect(d, 13, 5 + b, 19, 6 + b, RD)
    # eyes
    lk = 0 if p.get('front') else 1
    eyes(d, b, p['blink'], [(10, lk), (17, lk)], 9, C('#fff6b0'))
    # nostrils, mouth, fang, cheeks
    px(d, 14, 14 + b, GD); px(d, 18, 14 + b, GD)
    rect(d, 13, 16 + b, 19, 16 + b, INK)
    px(d, 13, 17 + b, WHITE); px(d, 19, 17 + b, WHITE)
    rect(d, 8, 14 + b, 9, 15 + b, PINK); rect(d, 23, 14 + b, 24, 15 + b, PINK)
    return outline(im, INK)


def oyen_front(p):
    im = new(32, 32)
    d = ImageDraw.Draw(im)
    O, OD, OL = C('#f5a031'), C('#d9731a'), C('#ffcf70')
    CR = C('#fff0c8')
    b, tw = p['bob'], p['tail']
    # tail (right side, curled up)
    rect(d, 22, 23 + b, 27, 26 + b, O)
    rect(d, 26, 18 + b + tw, 29, 25 + b, O)
    rect(d, 26, 17 + b + tw, 28, 18 + b + tw, OD)
    # legs
    for x0, off in ((10, p['ll']), (18, p['rl'])):
        rect(d, x0, 25 + off, x0 + 4, 29 + off, CR)
        rect(d, x0, 28 + off, x0 + 4, 29 + off, C('#f0d79c'))
    # body
    ell(d, (9, 15 + b, 23, 27 + b), O, OD)
    ell(d, (12, 19 + b, 20, 26 + b), CR, C('#f0d79c'))
    rect(d, 9, 20 + b, 11, 20 + b, OD); rect(d, 9, 23 + b, 11, 23 + b, OD)
    rect(d, 21, 20 + b, 23, 20 + b, OD); rect(d, 21, 23 + b, 23, 23 + b, OD)
    # arms
    rect(d, 7, 19 + p['la'] + b, 10, 22 + p['la'] + b, CR)
    rect(d, 21, 19 + p['ra'] + b, 24, 22 + p['ra'] + b, CR)
    # ears
    d.polygon([(6, 10 + b), (6, 1 + b), (14, 5 + b)], fill=O)
    d.polygon([(26, 10 + b), (26, 1 + b), (18, 5 + b)], fill=O)
    d.polygon([(8, 8 + b), (8, 4 + b), (11, 6 + b)], fill=PINK)
    d.polygon([(24, 8 + b), (24, 4 + b), (21, 6 + b)], fill=PINK)
    # head
    ell(d, (5, 5 + b, 27, 20 + b), O, OD)
    ell(d, (10, 13 + b, 22, 20 + b), CR)
    # forehead stripes
    rect(d, 15, 5 + b, 16, 8 + b, OD)
    rect(d, 12, 6 + b, 12, 8 + b, OD); rect(d, 19, 6 + b, 19, 8 + b, OD)
    # eyes
    for ex in (10, 19):
        if p['blink']:
            rect(d, ex, 12 + b, ex + 2, 12 + b, INK)
        else:
            rect(d, ex, 10 + b, ex + 2, 13 + b, INK)
            px(d, ex + 1, 10 + b, WHITE)
    px(d, 15, 14 + b, PINK); px(d, 16, 14 + b, PINK)
    px(d, 14, 16 + b, INK); px(d, 15, 17 + b, INK); px(d, 16, 17 + b, INK); px(d, 17, 16 + b, INK)
    rect(d, 7, 14 + b, 9, 15 + b, PINK); rect(d, 23, 14 + b, 25, 15 + b, PINK)
    im = outline(im, INK)
    d = ImageDraw.Draw(im)
    for y in (13, 15):  # whiskers drawn over outline
        d.line([(2, y + b), (5, y + b)], fill=C('#6b4a3a'))
        d.line([(27, y + b), (30, y + b)], fill=C('#6b4a3a'))
    return im


def fico_front(p):
    im = new(32, 32)
    d = ImageDraw.Draw(im)
    B, BD, BL = C('#b9824f'), C('#8a5a34'), C('#dcad74')
    NOSE = C('#4a2f1c')
    b = p['bob']
    # legs
    for x0, off in ((9, p['ll']), (19, p['rl'])):
        rect(d, x0, 25 + off, x0 + 4, 29 + off, BD)
        rect(d, x0, 28 + off, x0 + 4, 29 + off, NOSE)
    # body
    ell(d, (5, 15 + b, 27, 28 + b), B, BD)
    ell(d, (10, 20 + b, 22, 27 + b), BL)
    # arms
    rect(d, 5, 20 + p['la'] + b, 8, 23 + p['la'] + b, BD)
    rect(d, 24, 20 + p['ra'] + b, 27, 23 + p['ra'] + b, BD)
    # ears
    ell(d, (7, 3 + b, 12, 8 + b), B, BD)
    ell(d, (20, 3 + b, 25, 8 + b), B, BD)
    px(d, 9, 5 + b, PINK); px(d, 22, 5 + b, PINK)
    # head (blocky capybara)
    d.rounded_rectangle((6, 5 + b, 26, 20 + b), radius=6, fill=BD)
    d.rounded_rectangle((6, 5 + b, 25, 19 + b), radius=6, fill=B)
    # muzzle + nose
    d.rounded_rectangle((10, 11 + b, 22, 20 + b), radius=4, fill=BL)
    rect(d, 12, 11 + b, 20, 14 + b, NOSE)
    px(d, 13, 12 + b, C('#8a5a34')); px(d, 19, 12 + b, C('#8a5a34'))
    # eyes
    for ex in (9, 21):
        if p['blink']:
            rect(d, ex, 9 + b, ex + 1, 9 + b, INK)
        else:
            rect(d, ex, 8 + b, ex + 1, 10 + b, INK)
            px(d, ex, 8 + b, WHITE)
    rect(d, 14, 17 + b, 18, 17 + b, INK)
    rect(d, 7, 12 + b, 9, 13 + b, PINK); rect(d, 23, 12 + b, 25, 13 + b, PINK)
    # little yuzu on head
    ell(d, (13, 1 + b, 18, 6 + b), C('#ffb02e'), C('#e0841a'))
    rect(d, 16, 0 + b, 18, 1 + b, C('#4caf50'))
    return outline(im, INK)


def oyen(p):
    im = new(32, 32)
    d = ImageDraw.Draw(im)
    O, OD = C('#f5a031'), C('#d9731a')
    CR = C('#fff0c8')
    b, tw = p['bob'], p['tail']
    # tail on the LEFT (behind), curled up
    rect(d, 4, 23 + b, 10, 26 + b, O)
    rect(d, 2, 18 + b + tw, 5, 25 + b, O)
    rect(d, 2, 17 + b + tw, 4, 18 + b + tw, OD)
    rect(d, 6, 23 + b, 6, 26 + b, OD)
    # legs
    for x0, off in ((11, p['ll']), (18, p['rl'])):
        rect(d, x0, 25 + off, x0 + 4, 29 + off, CR)
        rect(d, x0, 28 + off, x0 + 4, 29 + off, C('#f0d79c'))
    # body
    ell(d, (9, 15 + b, 23, 27 + b), O, OD)
    ell(d, (13, 19 + b, 21, 26 + b), CR, C('#f0d79c'))
    rect(d, 9, 20 + b, 11, 20 + b, OD); rect(d, 9, 23 + b, 11, 23 + b, OD)
    # arms (far, near)
    rect(d, 9, 19 + p['la'] + b, 12, 22 + p['la'] + b, CR)
    rect(d, 20, 19 + p['ra'] + b, 23, 22 + p['ra'] + b, CR)
    # ears (head turned right)
    d.polygon([(8, 10 + b), (8, 2 + b), (15, 5 + b)], fill=O)
    d.polygon([(28, 10 + b), (28, 1 + b), (20, 5 + b)], fill=O)
    d.polygon([(10, 8 + b), (10, 4 + b), (13, 6 + b)], fill=PINK)
    d.polygon([(26, 8 + b), (26, 4 + b), (23, 6 + b)], fill=PINK)
    # head
    ell(d, (7, 5 + b, 29, 20 + b), O, OD)
    ell(d, (15, 13 + b, 27, 20 + b), CR)
    rect(d, 18, 5 + b, 19, 8 + b, OD)
    rect(d, 15, 6 + b, 15, 8 + b, OD); rect(d, 22, 6 + b, 22, 8 + b, OD)
    # eyes looking right
    for ex in (13, 22):
        if p['blink']:
            rect(d, ex, 12 + b, ex + 2, 12 + b, INK)
        else:
            rect(d, ex, 10 + b, ex + 2, 13 + b, INK)
            px(d, ex + 2, 10 + b, WHITE)
    px(d, 25, 14 + b, PINK); px(d, 26, 14 + b, PINK)
    px(d, 22, 16 + b, INK); px(d, 23, 17 + b, INK); px(d, 24, 17 + b, INK); px(d, 25, 16 + b, INK)
    rect(d, 10, 14 + b, 12, 15 + b, PINK)
    im = outline(im, INK)
    d = ImageDraw.Draw(im)
    for y in (13, 15):
        d.line([(28, y + b), (31, y + b)], fill=C('#6b4a3a'))
        d.line([(4, y + b), (7, y + b)], fill=C('#6b4a3a'))
    return im


def fico(p):
    im = new(32, 32)
    d = ImageDraw.Draw(im)
    B, BD, BL = C('#b9824f'), C('#8a5a34'), C('#dcad74')
    NOSE = C('#4a2f1c')
    b = p['bob']
    for x0, off in ((8, p['ll']), (17, p['rl'])):
        rect(d, x0, 25 + off, x0 + 4, 29 + off, BD)
        rect(d, x0, 28 + off, x0 + 4, 29 + off, NOSE)
    ell(d, (4, 15 + b, 26, 28 + b), B, BD)
    ell(d, (11, 20 + b, 23, 27 + b), BL)
    rect(d, 5, 20 + p['la'] + b, 8, 23 + p['la'] + b, BD)
    rect(d, 20, 20 + p['ra'] + b, 23, 23 + p['ra'] + b, BD)
    # ears (back of head, left)
    ell(d, (8, 4 + b, 13, 9 + b), B, BD)
    ell(d, (15, 3 + b, 20, 8 + b), B, BD)
    px(d, 10, 6 + b, PINK); px(d, 17, 5 + b, PINK)
    # head with long snout to the right
    d.rounded_rectangle((8, 5 + b, 30, 20 + b), radius=6, fill=BD)
    d.rounded_rectangle((8, 5 + b, 29, 19 + b), radius=6, fill=B)
    d.rounded_rectangle((17, 11 + b, 30, 20 + b), radius=4, fill=BL)
    rect(d, 24, 11 + b, 30, 14 + b, NOSE)
    px(d, 26, 12 + b, BD); px(d, 29, 12 + b, BD)
    for ex in (14, 21):
        if p['blink']:
            rect(d, ex, 9 + b, ex + 1, 9 + b, INK)
        else:
            rect(d, ex, 8 + b, ex + 1, 10 + b, INK)
            px(d, ex + 1, 8 + b, WHITE)
    rect(d, 22, 17 + b, 27, 17 + b, INK)
    rect(d, 12, 12 + b, 14, 13 + b, PINK)
    ell(d, (14, 1 + b, 19, 6 + b), C('#ffb02e'), C('#e0841a'))
    rect(d, 17, 0 + b, 19, 1 + b, C('#4caf50'))
    return outline(im, INK)


ANIMS = {
    'idle': [dict(bob=0, ll=0, rl=0, la=0, ra=0, tail=0, blink=False),
             dict(bob=1, ll=0, rl=0, la=0, ra=0, tail=1, blink=True)],
    'walk': [dict(bob=0, ll=-2, rl=0, la=-1, ra=1, tail=0, blink=False),
             dict(bob=1, ll=0, rl=0, la=0, ra=0, tail=1, blink=False),
             dict(bob=0, ll=0, rl=-2, la=1, ra=-1, tail=1, blink=False),
             dict(bob=1, ll=0, rl=0, la=0, ra=0, tail=0, blink=False)],
    'jump': [dict(bob=0, ll=-3, rl=-3, la=-4, ra=-4, tail=1, blink=False)],
}
TAGS = [('idle', 'ffd600ff', 1, 2), ('walk', '4caf50ff', 3, 6), ('jump', '4fc3f7ff', 7, 7)]
CHARS = {'kai_dino': kai, 'oyen_cat': oyen, 'fico_capybara': fico}
PREVIEW = []
for name, fn in CHARS.items():
    frames = []
    for a in ('idle', 'walk', 'jump'):
        for p in ANIMS[a]:
            frames.append(fn(p))
    write_pxo(f'{OUT}/pxo/characters/{name}.pxo', 32, 32, ['body'], [[f] for f in frames], TAGS, fps=8)
    sheet = new(32 * len(frames), 32)
    for i, f in enumerate(frames):
        sheet.paste(f, (32 * i, 0))
    sheet.save(f'{OUT}/png/characters/{name}_sheet.png')
    sheet.resize((sheet.width * 4, 128), Image.NEAREST).save(f'{OUT}/png/characters/{name}_sheet_x4.png')
    PREVIEW.append(sheet)

# ------------------------------------------------------------------ SCENES
W, H = 480, 360


def cloud(d, x, y, s, shade='#bfe3fa', main='#ffffff'):
    puffs = [(0, 10, 24, 22), (8, 3, 32, 20), (20, 0, 46, 20), (34, 6, 58, 22), (14, 12, 44, 24)]
    for ox in (-W, 0, W):
        for col, dy in ((C(shade), 2), (C(main), 0)):
            for (a, b, c, e) in puffs:
                d.ellipse((x + a * s + ox, y + b * s + dy * s, x + c * s + ox, y + e * s + dy * s), fill=col)
        d.rectangle((x + 8 * s + ox, y + 18 * s, x + 50 * s + ox, y + 23 * s), fill=C(main))


def round_tree(d, x, gy, s, pal):
    dark, mid, light, trunk = [C(c) for c in pal]
    tw, th = max(3, int(5 * s)), int(20 * s)
    rect(d, x - tw // 2, gy - th, x + tw // 2, gy, trunk)
    rect(d, x + tw // 2 - 1, gy - th, x + tw // 2, gy, C('#5d3a1f'))
    cr = int(15 * s)
    cy = gy - th - int(cr * 0.3)
    blobs = [(x, cy - int(cr * .3), cr), (x - int(cr * .8), cy + int(cr * .3), int(cr * .75)),
             (x + int(cr * .8), cy + int(cr * .3), int(cr * .75))]
    for bx, by, r in blobs:
        d.ellipse((bx - r, by - r + 2, bx + r, by + r + 2), fill=dark)
    for bx, by, r in blobs:
        d.ellipse((bx - r, by - r, bx + r - 1, by + r - 1), fill=mid)
    for bx, by, r in blobs:
        d.ellipse((bx - r * .6, by - r * .7, bx + r * .1, by - r * .1), fill=light)


def pine_tree(d, x, gy, s, pal):
    dark, mid, light, trunk = [C(c) for c in pal]
    rect(d, x - 2, gy - int(8 * s), x + 2, gy, trunk)
    tiers = 4
    for i in range(tiers):
        w = int((22 - i * 4) * s)
        y1 = gy - int(6 * s) - i * int(10 * s)
        y0 = y1 - int(16 * s)
        d.polygon([(x - w // 2, y1 + 1), (x + w // 2, y1 + 1), (x, y0 + 1)], fill=dark)
        d.polygon([(x - w // 2, y1), (x + w // 2 - 1, y1), (x, y0)], fill=mid)
        d.polygon([(x - w // 2 + 2, y1 - 2), (x - 1, y1 - 2), (x, y0 + 3)], fill=light)


def bird(d, x, y, f, col='#2d3550'):
    shapes = [
        [(0, 0), (1, 1), (2, 2), (3, 3), (4, 2), (5, 1), (6, 0)],
        [(0, 2), (1, 2), (2, 2), (3, 3), (4, 2), (5, 2), (6, 2)],
        [(0, 4), (1, 3), (2, 3), (3, 3), (4, 3), (5, 3), (6, 4)],
        [(0, 2), (1, 2), (2, 2), (3, 3), (4, 2), (5, 2), (6, 2)],
    ]
    for (a, b) in shapes[f % 4]:
        px(d, x + a, y + b, C(col))
    px(d, x + 3, y + 4, C(col))
    px(d, x + 7, y + 3, C('#ff9800'))


def build_scene(seed, gy, n_clouds, n_far, n_near, n_birds, flowers=True):
    rnd = random.Random(seed)
    L = {}
    # sky
    sky = new(W, H); d = ImageDraw.Draw(sky)
    cols = ['#3fb8f5', '#5cc6f8', '#7dd3fa', '#9ddffc', '#bbe9fd', '#d4f2fe']
    n = len(cols); bh = gy / n
    for y in range(H):
        i = min(int(y / bh), n - 1)
        pos = y - i * bh
        for x in range(W):
            c = cols[i]
            if i < n - 1 and pos > bh - 4:
                k = int(pos - (bh - 4))
                if (k == 0 and x % 2 == 0 and y % 2 == 0) or (k in (1, 2) and (x + y) % 2 == 0) or \
                        (k == 3 and not (x % 2 == 1 and y % 2 == 1)):
                    c = cols[i + 1]
            px(d, x, y, C(c))
    L['sky'] = sky
    # sun
    sun = new(W, H); d = ImageDraw.Draw(sun)
    cx, cy = 404, 52
    for r, a in ((34, 40), (28, 80)):
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=C('#fff59d', a))
    d.ellipse((cx - 20, cy - 20, cx + 20, cy + 20), fill=C('#ffd600'))
    d.ellipse((cx - 20, cy - 20, cx + 17, cy + 17), fill=C('#ffe84d'))
    d.ellipse((cx - 14, cy - 14, cx - 4, cy - 6), fill=C('#fff9c4'))
    for k in range(8):
        a = k * math.pi / 4
        x0, y0 = cx + math.cos(a) * 40, cy + math.sin(a) * 40
        rect(d, int(x0) - 2, int(y0) - 2, int(x0) + 2, int(y0) + 2, C('#ffe84d'))
    L['sun'] = sun
    # clouds (dense, 2 depths)
    cl = new(W, H); d = ImageDraw.Draw(cl)
    for i in range(n_clouds):
        far = i < n_clouds // 2
        s = rnd.uniform(.5, .8) if far else rnd.uniform(.9, 1.6)
        y = rnd.randint(8, int(gy * .55)) if not far else rnd.randint(10, int(gy * .7))
        cx_ = rnd.randint(0, W)
        if cx_ + 58 * s > 350 and cx_ < 470 and y < 100:
            y += 80
        cloud(d, cx_, y, s, shade='#cfe9fb' if far else '#bfe3fa',
              main='#f4fbff' if far else '#ffffff')
    L['clouds'] = cl
    # birds
    bi = new(W, H); d = ImageDraw.Draw(bi)
    for i in range(n_birds):
        bird(d, rnd.randint(30, W - 30), rnd.randint(30, int(gy * .55)), rnd.randint(0, 3))
    L['birds'] = bi
    # hills
    for nm, base, amp, col, ph in (('hills_far', gy - 78, 14, '#a6e3ab', 0.8), ('hills_near', gy - 46, 12, '#6fcf78', 2.1)):
        im = new(W, H); d = ImageDraw.Draw(im)
        for x in range(W):
            t = 2 * math.pi * x / W
            h = int(base + amp * math.sin(t + ph) + amp * .5 * math.sin(3 * t + ph * 2) + 3 * math.sin(7 * t))
            rect(d, x, h, x, gy, C(col))
            px(d, x, h, C('#c5f0c8' if nm == 'hills_far' else '#93e29a'))
        L[nm] = im
    # trees
    far = new(W, H); d = ImageDraw.Draw(far)
    xs = sorted(rnd.randint(10, W - 10) for _ in range(n_far))
    for x in xs:
        s = rnd.uniform(.6, .9)
        pal = ('#4f9d63', '#63b277', '#7cc68c', '#8a6a50')
        (pine_tree if rnd.random() < .35 else round_tree)(d, x, gy - 8, s, pal)
    L['trees_far'] = far
    near = new(W, H); d = ImageDraw.Draw(near)
    xs = sorted(rnd.randint(20, W - 20) for _ in range(n_near))
    for x in xs:
        s = rnd.uniform(1.0, 1.5)
        pal = ('#2e7d32', '#43a047', '#7bd36f', '#7b4a26')
        (pine_tree if rnd.random() < .3 else round_tree)(d, x, gy + 2, s, pal)
    L['trees_near'] = near
    # bushes + flowers
    bu = new(W, H); d = ImageDraw.Draw(bu)
    for _ in range(14):
        x = rnd.randint(5, W - 5); r = rnd.randint(6, 10)
        d.ellipse((x - r, gy - r, x + r, gy + r), fill=C('#2e7d32'))
        d.ellipse((x - r, gy - r, x + r - 2, gy + r - 3), fill=C('#4caf50'))
        d.ellipse((x - r // 2 - 1, gy - r + 1, x - 1, gy - r // 2), fill=C('#8be08a'))
        if rnd.random() < .5:
            px(d, x + 2, gy - r // 2, C('#ff5c8a')); px(d, x - 3, gy - 2, C('#ffe84d'))
    L['bushes'] = bu
    # ground
    g = new(W, H); d = ImageDraw.Draw(g)
    rect(d, 0, gy, W, H, C('#8d6e63'))
    for y in range(gy + 10, H):
        for x in range(0, W, 1):
            if ((x // 4) + (y // 3)) % 5 == 0 and (x + y) % 3 == 0:
                px(d, x, y, C('#7d5f54'))
    rect(d, 0, gy + 40, W, H, C('#6d4c3d'))
    for y in range(gy + 40, H):
        for x in range(W):
            if ((x // 3) * 7 + y) % 9 == 0:
                px(d, x, y, C('#5d4037'))
    for _ in range(40):
        x, y = rnd.randint(0, W - 4), rnd.randint(gy + 14, H - 4)
        rect(d, x, y, x + 2, y + 1, C('#a1887f'))
        rect(d, x, y + 1, x + 2, y + 1, C('#8d6e63'))
    rect(d, 0, gy, W, gy + 2, C('#8cf060'))
    rect(d, 0, gy + 3, W, gy + 8, C('#4caf50'))
    rect(d, 0, gy + 9, W, gy + 9, C('#2e7d32'))
    for x in range(0, W, 3):
        hh = rnd.randint(1, 3)
        rect(d, x, gy - hh, x, gy - 1, C('#6bcf47'))
    for x in range(0, W, 4):  # hanging grass fringe
        if rnd.random() < .6:
            rect(d, x, gy + 10, x + 1, gy + 10 + rnd.randint(1, 3), C('#4caf50'))
    if flowers:
        for _ in range(26):
            x = rnd.randint(2, W - 3)
            col = rnd.choice(['#ff5c8a', '#ffe84d', '#ffffff', '#b388ff'])
            rect(d, x, gy - 4, x, gy - 1, C('#2e7d32'))
            rect(d, x - 1, gy - 6, x + 1, gy - 5, C(col))
            px(d, x, gy - 7, C(col))
    L['ground'] = g
    return L


ORDER = ['sky', 'sun', 'clouds', 'birds', 'hills_far', 'hills_near', 'trees_far', 'trees_near', 'bushes', 'ground']
SCENES = {
    'title_bg': dict(seed=11, gy=290, n_clouds=24, n_far=12, n_near=8, n_birds=6),
    'menu_bg': dict(seed=23, gy=298, n_clouds=18, n_far=14, n_near=9, n_birds=5),
    'game_bg': dict(seed=37, gy=292, n_clouds=22, n_far=11, n_near=7, n_birds=7),
}
for name, kw in SCENES.items():
    L = build_scene(**kw)
    layers = [L[k] for k in ORDER]
    write_pxo(f'{OUT}/pxo/scenes/{name}.pxo', W, H, ORDER, [layers], fps=1)
    composite(layers).save(f'{OUT}/png/scenes/{name}.png')
    for k in ORDER:
        L[k].save(f'{OUT}/png/scenes/{name}_layer_{k}.png')

# birds animation
bframes = []
for f in range(4):
    im = new(12, 8); d = ImageDraw.Draw(im); bird(d, 1, 1, f); bframes.append(im)
write_pxo(f'{OUT}/pxo/scenes/bird_fly.pxo', 12, 8, ['bird'], [[f] for f in bframes],
          [('fly', 'ffd600ff', 1, 4)], fps=6)
sh = new(48, 8)
for i, f in enumerate(bframes):
    sh.paste(f, (12 * i, 0))
sh.save(f'{OUT}/png/scenes/bird_fly_sheet.png')

# ------------------------------------------------------------------ UI KIT
UW, UH = 360, 270


def panel(w, h, border='#ffd600', fill='#2d3550'):
    im = new(w, h); d = ImageDraw.Draw(im)
    rect(d, 4, 4, w - 1, h - 1, C('#141a2e', 150))
    bw, bh = w - 5, h - 5
    rect(d, 0, 0, bw, bh, C('#1a1f33'))
    rect(d, 1, 1, bw - 1, bh - 1, C(border))
    rect(d, 3, 3, bw - 3, bh - 3, C('#1a1f33'))
    rect(d, 4, 4, bw - 4, bh - 4, C(fill))
    rect(d, 4, 4, bw - 4, 4, C('#46527f'))
    rect(d, 4, 4, 4, bh - 4, C('#3a4468'))
    for (x, y) in ((0, 0), (bw, 0), (0, bh), (bw, bh)):
        px(d, x, y, (0, 0, 0, 0))
    for (x, y) in ((2, 2), (bw - 2, 2), (2, bh - 2), (bw - 2, bh - 2)):
        px(d, x, y, C('#1a1f33'))
    return im


def ribbon(w, h):
    im = new(w, h); d = ImageDraw.Draw(im)
    rect(d, 8, 2, w - 9, h - 3, C('#1a1f33'))
    rect(d, 9, 3, w - 10, h - 4, C('#ffd600'))
    rect(d, 9, 3, w - 10, 5, C('#fff176'))
    rect(d, 9, h - 7, w - 10, h - 4, C('#e0a800'))
    for side in (0, 1):
        x0 = 0 if side == 0 else w - 10
        rect(d, x0, 6, x0 + 9, h - 1, C('#1a1f33'))
        rect(d, x0 + 1, 7, x0 + 8, h - 2, C('#e0a800'))
    return im


def button(w, h, hi, mid, lo, ol, pressed=False):
    im = new(w, h); d = ImageDraw.Draw(im)
    lip = 0 if pressed else 3
    off = 2 if pressed else 0
    rect(d, 0, 0, w - 1, h - 1, C(ol))
    rect(d, 1, 1, w - 2, h - 2, C(lo))
    rect(d, 1, 1 + off, w - 2, h - 2 - lip, C(mid))
    rect(d, 2, 2 + off, w - 3, 2 + off, C(hi))
    rect(d, 2, 2 + off, 2, h - 3 - lip, C(hi))
    for (x, y) in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        px(d, x, y, (0, 0, 0, 0))
    return im


def card(w, h, border, selected=False, locked=False):
    im = panel(w, h, border, '#2d3550' if not locked else '#3b3f4f')
    d = ImageDraw.Draw(im)
    rect(d, 8, 8, w - 13, 54, C('#1f2540'))
    for y in range(9, 54):
        for x in range(9, w - 13):
            if (x + y) % 8 == 0:
                px(d, x, y, C('#262d4c'))
    rect(d, 8, 58, w - 13, h - 14, C('#3a4468'))
    rect(d, 8, 58, w - 13, 58, C('#56639a'))
    if selected:
        for i in range(3):
            rect(d, 3 + i, 3, 3 + i, 5, C('#fff176'))
            rect(d, w - 9 - i, 3, w - 9 - i, 5, C('#fff176'))
    return im


def icon(kind):
    im = new(16, 16); d = ImageDraw.Draw(im)
    if kind == 'gem':
        d.polygon([(8, 2), (13, 6), (8, 14), (3, 6)], fill=C('#4fc3f7'))
        d.polygon([(8, 2), (13, 6), (8, 6)], fill=C('#b3e5fc'))
        d.polygon([(8, 6), (13, 6), (8, 14)], fill=C('#0288d1'))
    elif kind in ('heart', 'heart_empty'):
        c = C('#ff5c7a') if kind == 'heart' else C('#4a4f6a')
        d.ellipse((2, 3, 8, 9), fill=c); d.ellipse((7, 3, 13, 9), fill=c)
        d.polygon([(2, 7), (13, 7), (8, 13)], fill=c)
        if kind == 'heart':
            px(d, 4, 5, C('#ffd1da'))
    elif kind == 'star':
        pts = []
        for i in range(10):
            r = 6 if i % 2 == 0 else 2.7
            a = -math.pi / 2 + i * math.pi / 5
            pts.append((8 + r * math.cos(a), 8.5 + r * math.sin(a)))
        d.polygon(pts, fill=C('#ffd600'))
    elif kind == 'coin':
        d.ellipse((3, 3, 12, 12), fill=C('#ffd600')); d.ellipse((5, 5, 10, 10), fill=C('#e0a800'))
    elif kind == 'clock':
        d.ellipse((2, 2, 13, 13), fill=C('#f5f5f5')); d.line([(8, 8), (8, 4)], fill=INK); d.line([(8, 8), (11, 8)], fill=INK)
    elif kind == 'left':
        d.polygon([(3, 8), (11, 3), (11, 13)], fill=C('#ffffff'))
    elif kind == 'right':
        d.polygon([(12, 8), (4, 3), (4, 13)], fill=C('#ffffff'))
    elif kind == 'up':
        d.polygon([(8, 2), (3, 11), (13, 11)], fill=C('#ffffff'))
    elif kind == 'play':
        d.polygon([(4, 2), (13, 8), (4, 14)], fill=C('#ffffff'))
    elif kind == 'pause':
        rect(d, 4, 3, 6, 12, C('#ffffff')); rect(d, 9, 3, 11, 12, C('#ffffff'))
    elif kind == 'back':
        d.polygon([(2, 8), (8, 2), (8, 6), (14, 6), (14, 10), (8, 10), (8, 14)], fill=C('#ffffff'))
    return outline(im, INK)


atlas = {}
lay = {k: new(UW, UH) for k in ('panels', 'buttons', 'cards', 'icons', 'hud')}


def put(layer, name, im, x, y, **extra):
    lay[layer].paste(im, (x, y), im)
    atlas[name] = dict(layer=layer, x=x, y=y, w=im.width, h=im.height, **extra)


put('panels', 'panel_small_9slice', panel(48, 48), 4, 4, slice=8)
put('panels', 'panel_large_9slice', panel(128, 64), 56, 4, slice=8)
put('panels', 'title_ribbon', ribbon(144, 32), 190, 4)
put('panels', 'panel_info_9slice', panel(96, 48, '#4fc3f7'), 4, 56, slice=8)
G = ('#9be37f', '#4caf50', '#2e7d32', '#173a1c')
put('buttons', 'btn_green_normal', button(96, 24, *G), 4, 112)
put('buttons', 'btn_green_hover', button(96, 24, '#c8f5b0', '#66d36a', '#388e3c', '#173a1c'), 104, 112)
put('buttons', 'btn_green_pressed', button(96, 24, *G, pressed=True), 204, 112)
put('buttons', 'btn_gray_disabled', button(96, 24, '#9aa0b5', '#6b7088', '#4a4f6a', '#2b2d40'), 4, 140)
put('buttons', 'btn_red_normal', button(64, 20, '#ff8a80', '#e53935', '#a52422', '#4a1010'), 104, 140)
put('buttons', 'btn_red_pressed', button(64, 20, '#ff8a80', '#e53935', '#a52422', '#4a1010', True), 172, 140)
put('buttons', 'btn_square_pause', button(24, 24, '#82d4ff', '#2b9be0', '#1b6aa8', '#0f2f4f'), 244, 140)
put('cards', 'card_normal', card(72, 88, '#4caf50'), 4, 170)
put('cards', 'card_selected', card(72, 88, '#ffd600', True), 80, 170)
put('cards', 'card_locked', card(72, 88, '#6b7088', locked=True), 156, 170)
for i, k in enumerate(['gem', 'heart', 'heart_empty', 'star', 'coin', 'clock', 'left', 'right', 'up', 'play', 'pause', 'back']):
    put('icons', f'icon_{k}', icon(k), 240 + (i % 6) * 20, 176 + (i // 6) * 20)
hud = new(240, 24); d = ImageDraw.Draw(hud)
rect(d, 0, 0, 239, 23, C('#0a0d18')); rect(d, 0, 21, 239, 23, C('#2e7d32'))
rect(d, 0, 21, 239, 21, C('#4caf50'))
put('hud', 'hud_bar_tile', hud, 4, 242)
slot = panel(60, 22, '#4fc3f7', '#141a2e')
put('hud', 'hud_slot', slot, 250, 240, slice=6)

write_pxo(f'{OUT}/pxo/ui/ui_kit.pxo', UW, UH, list(lay.keys()), [list(lay.values())], fps=1)
composite(list(lay.values())).save(f'{OUT}/png/ui/ui_kit.png')
json.dump(atlas, open(f'{OUT}/png/ui/ui_kit_atlas.json', 'w'), indent=2)

# ------------------------------------------------------------------ previews
pv = new(1440, 1200)
pv.paste(Image.new('RGBA', pv.size, (40, 40, 60, 255)))
y = 10
for sh in PREVIEW:
    big = sh.resize((sh.width * 6, sh.height * 6), Image.NEAREST)
    pv.paste(big, (10, y), big)
    y += 200
for nm in ('title_bg', 'menu_bg'):
    pass
pv.crop((0, 0, 1440, 620)).save('/home/claude/preview_chars.png')
print('done')


# ================================================================== GANDI EXPORT
import hashlib, shutil
GO = f'{OUT}/gandi'
for sub in ('backdrops', 'backdrops/game_parallax_layers', 'costumes/kai_dino', 'costumes/oyen_cat',
            'costumes/fico_capybara', 'costumes/bird', 'costumes/ui', 'sprites_sprite3'):
    os.makedirs(f'{GO}/{sub}', exist_ok=True)


def up(im, k):
    return im.resize((im.width * k, im.height * k), Image.NEAREST)


def png_bytes(im):
    import io
    b = io.BytesIO(); im.save(b, 'PNG'); return b.getvalue()


def make_sprite3(name, costumes, path, size=100, x=0, y=0):
    """costumes: list of (name, RGBA image already scaled, cx, cy). bitmapResolution=2."""
    assets, cj = {}, []
    for cname, im, cx, cy in costumes:
        data = png_bytes(im)
        h = hashlib.md5(data).hexdigest()
        assets[f'{h}.png'] = data
        cj.append({"assetId": h, "name": cname, "bitmapResolution": 2, "md5ext": f'{h}.png',
                   "dataFormat": "png", "rotationCenterX": cx, "rotationCenterY": cy})
    sj = {"isStage": False, "name": name, "variables": {}, "lists": {}, "broadcasts": {}, "blocks": {},
          "comments": {}, "currentCostume": 0, "costumes": cj, "sounds": [], "volume": 100,
          "layerOrder": 1, "visible": True, "x": x, "y": y, "size": size, "direction": 90,
          "draggable": False, "rotationStyle": "all around"}
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('sprite.json', json.dumps(sj))
        for k, v in assets.items():
            z.writestr(k, v)


K = 4  # stored 4x, bitmapResolution 2  => 1 art pixel = 2 stage pixels at size 100
names = ['idle_1', 'idle_2', 'walk_1', 'walk_2', 'walk_3', 'walk_4', 'jump']
for cname, fn in CHARS.items():
    frames = [fn(p) for a in ('idle', 'walk', 'jump') for p in ANIMS[a]]
    costs = []
    for n, f in zip(names, frames):
        big = up(f, K)
        big.save(f'{GO}/costumes/{cname}/{cname}_{n}.png')
        costs.append((f'{cname}_{n}', big, 16 * K, 30 * K))  # rotation center = bottom-centre (feet)
    make_sprite3(cname, costs, f'{GO}/sprites_sprite3/{cname}.sprite3', y=-100)

costs = []
for i, f in enumerate(bframes):
    big = up(f, K); big.save(f'{GO}/costumes/bird/bird_fly_{i+1}.png')
    costs.append((f'bird_fly_{i+1}', big, 6 * K, 4 * K))
make_sprite3('bird', costs, f'{GO}/sprites_sprite3/bird.sprite3', y=100)

# backdrops: 480x360 shown, stored 960x720 (bitmapResolution 2) so Scratch scaling stays crisp
for name in SCENES:
    L = build_scene(**SCENES[name])
    full = composite([L[k] for k in ORDER])
    up(full, 2).save(f'{GO}/backdrops/{name}_960x720.png')
    full.save(f'{GO}/backdrops/{name}_480x360.png')
    if name == 'game_bg':
        for k in ORDER:
            up(L[k], 2).save(f'{GO}/backdrops/game_parallax_layers/{k}_960x720.png')
        make_sprite3('game_parallax', [(k, up(L[k], 2), 480, 360) for k in ORDER],
                     f'{GO}/sprites_sprite3/game_parallax.sprite3')


def crop(name):
    a = atlas[name]
    return lay[a['layer']].crop((a['x'], a['y'], a['x'] + a['w'], a['y'] + a['h']))


def ui_sprite(sname, items, size_src=None, y=0, x=0):
    costs = []
    for cname in items:
        im = crop(cname)
        # trim the 4px drop shadow offset from centering is unnecessary; centre on image
        big = up(im, K)
        big.save(f'{GO}/costumes/ui/{cname}.png')
        costs.append((cname, big, big.width // 2, big.height // 2))
    make_sprite3(sname, costs, f'{GO}/sprites_sprite3/{sname}.sprite3', x=x, y=y)


ui_sprite('btn_green', ['btn_green_normal', 'btn_green_hover', 'btn_green_pressed', 'btn_gray_disabled'], y=-60)
ui_sprite('btn_red_back', ['btn_red_normal', 'btn_red_pressed'], x=-190, y=165)
ui_sprite('btn_pause', ['btn_square_pause'], x=210, y=165)
ui_sprite('card_character', ['card_normal', 'card_selected', 'card_locked'], y=20)
ui_sprite('title_ribbon', ['title_ribbon'], y=150)
ui_sprite('icons', [f'icon_{k}' for k in ['gem', 'heart', 'heart_empty', 'star', 'coin', 'clock', 'left',
                                           'right', 'up', 'play', 'pause', 'back']], x=-200, y=165)
# fixed-size panels (Scratch has no 9-slice)
pan = []
for pname, (pw, ph, col) in {'panel_title_104x64': (104, 64, '#ffd600'), 'panel_info_80x28': (80, 28, '#4fc3f7'),
                             'panel_dialog_120x72': (120, 72, '#ffd600')}.items():
    im = panel(pw, ph, col); big = up(im, K); big.save(f'{GO}/costumes/ui/{pname}.png')
    pan.append((pname, big, big.width // 2, big.height // 2))
make_sprite3('panels', pan, f'{GO}/sprites_sprite3/panels.sprite3')
hud = Image.new('RGBA', (240, 24)); 
crop('hud_bar_tile').save(f'{GO}/costumes/ui/hud_bar.png')
ui_sprite('hud_bar', ['hud_bar_tile'], y=168)

open(f'{GO}/README_GANDI.md', 'w').write("""# Aset untuk Gandi IDE
backdrops/   title / menu / game  (480x360 dan 960x720)  -> Stage > Backdrop > Upload
  game_parallax_layers/  layer terpisah (langit, awan, bukit, pohon, tanah) 960x720
costumes/    PNG per frame (idle_1-2, walk_1-4, jump) tiap karakter, burung, UI
sprites_sprite3/  satu file per sprite (costume sudah berurutan), import via Sprite > Upload

Skala: 1 piksel-art = 2 piksel stage (disimpan 4x, bitmap resolution 2).
Pusat rotasi karakter = kaki (bawah tengah), jadi 'go to y' = posisi tanah.
Tanah di backdrop: y stage = 180 - gy  (title -110, menu -118, game -112).
Animasi jalan: ganti costume ke walk_1..walk_4 tiap ~0.1 dtk; kiri/kanan pakai 'set rotation style left-right' lalu point in direction -90/90.
""")
print('gandi done')
