# Sprite Assets — Memori & Ingatan

This folder contains character sprite sheets exported from Aseprite.
The game engine renders CSS pixel art fallbacks when these files are absent.

## Expected files & format

```
public/
├── sprites/
│   ├── fox.png          # Fox character — 576×48px (12 frames × 48px)
│   ├── cat.png          # Cat character — 576×48px (12 frames × 48px)
│   ├── bunny.png        # Bunny character — 576×48px (12 frames × 48px)
│   └── memory.png       # Memory gem — 64×16px (4 frames × 16px)
└── tilesets/
    ├── ground.png       # Ground/grass tileset — 160×64px (10×4 tiles, 16×16)
    └── bg.png           # Background tileset (sky, clouds, trees)
```

## Aseprite Export Settings

1. **Sprite sheets**: File → Export Sprite Sheet
   - Layout: Horizontal strip
   - Frame size: 48×48 (characters), 16×16 (gems/tiles)
   - Format: PNG
   - Output: `public/sprites/<name>.png`

2. **Animation frames** (per character sprite sheet):
   | Frames | Animation |
   |--------|-----------|
   | 0–3    | idle      |
   | 4–9    | run       |
   | 10–11  | jump      |

3. **Memory gem** (4 frames): spinning / floating animation

4. **Tileset** (ground.png, 10×4 grid of 16×16 tiles):
   - Row 0: grass-top tiles (various)
   - Row 1: earth/dirt tiles
   - Row 2: stone/platform tiles
   - Row 3: decorative tiles

## Fallback Behavior

The game automatically uses CSS pixel art characters if sprite PNGs are not present.
No errors will be thrown. Place your Aseprite exports in the paths above to activate them.
