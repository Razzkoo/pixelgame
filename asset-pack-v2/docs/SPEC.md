# Memori & Ingatan - Paket Aset & Spesifikasi (Sunny Land)

Semua aset dibuat dengan gaya pixel art tegas: outline gelap `#2b2140`, bayangan 1 langkah (bawah-kanan), palet cerah-hangat
(langit `#3fb8f5`-`#d4f2fe`, rumput `#4caf50`/`#8cf060`, tanah `#8d6e63`/`#6d4c3d`, aksen emas `#ffd600`, merah `#e53935`).

## 1. Aturan teknis (wajib agar pixel-crisp)
- Latar **transparan** (PNG RGBA 8-bit), tanpa anti-aliasing, 1 piksel = 1 piksel seni.
- Skala di game selalu **bilangan bulat** (x2/x3/x4), render `nearest`: Kaboom `kaboom({ crisp: true })`, CSS `image-rendering: pixelated`.
- Sprite sheet = frame berjejer horizontal tanpa jarak; `sliceX = jumlah frame`.
- Titik pijak karakter/monster = **bawah-tengah** frame (`anchor: "bot"`).
- Karakter gameplay (side) menghadap **kanan**; monster menghadap **kiri** (ke arah pemain). Balik dengan `flipX`.
- File `.pxo` bisa diedit di Pixelorama (tag animasi sudah terpasang). Jika gagal dibuka, impor PNG sheet dengan *Import as Spritesheet*.

## 2. Struktur folder
```
memori_pack_v2/
  backgrounds/
    bird_fly.pxo
    bird_fly_sheet.png
    game_bg.png
    game_bg.pxo
    menu_bg.png
    menu_bg.pxo
    title_bg.png
    title_bg.pxo
  characters/
    fico_capybara_front.pxo
    fico_capybara_front_sheet.png
    fico_capybara_side.pxo
    fico_capybara_side_sheet.png
    kai_dino_front.pxo
    kai_dino_front_sheet.png
    kai_dino_side.pxo
    kai_dino_side_sheet.png
    oyen_cat_front.pxo
    oyen_cat_front_sheet.png
    oyen_cat_side.pxo
    oyen_cat_side_sheet.png
  code/
    preview.html
    sprites.ts
  docs/
    manifest.json
    preview_all.png
  items/
    serpihan_kenangan.pxo
    serpihan_kenangan_sheet.png
  monsters/
    monster_1_semak_batu.pxo
    monster_1_semak_batu_sheet.png
    monster_2_penjaga_lumut.pxo
    monster_2_penjaga_lumut_sheet.png
    monster_3_raksasa_batu.pxo
    monster_3_raksasa_batu_sheet.png
  obstacles/
    obstacles.pxo
    obstacles_sheet.png
  src/
    gen_base.py
    gen_pack.py
  svg/
    card_back_64x88.svg
    card_front_64x88.svg
    dpad_left_normal.svg
    fico_capybara_front_idle.svg
    heart_full.svg
    kai_dino_front_idle.svg
    monster_1_semak_batu_idle.svg
    monster_2_penjaga_lumut_idle.svg
    monster_3_raksasa_batu_idle.svg
    obstacle_batu.svg
    oyen_cat_front_idle.svg
    serpihan_kenangan.svg
  ui/
    ui_kit_v2.pxo
    ui_kit_v2_atlas.json
    ui_kit_v2_atlas.png
    elements/
      btn_blue_normal.png
      btn_blue_pressed.png
      btn_gold_normal.png
      btn_gold_pressed.png
      btn_green_normal.png
      btn_green_pressed.png
      btn_red_normal.png
      ... (+39 file elemen UI lain)
    popups/
      popup_kalah.png
      popup_kalah.pxo
      popup_menang.png
      popup_menang.pxo
      popup_pause.png
      popup_pause.pxo
      popup_soal.pxo
      popup_soal_terbuka.png
      popup_soal_tertutup.png
      popup_welcome.png
      popup_welcome.pxo
```

## 3. Karakter (3) - kanvas 32x32

| File | Frame | Animasi (indeks mulai 0) | FPS | Dipakai di |
|---|---|---|---|---|
| `characters/kai_dino_front_sheet.png` | 8 @ 32x32 | idle 0-3, wave 4-7 | 4 | Halaman selamat datang (wave) & kartu pilih karakter (idle depan) |
| `characters/kai_dino_side_sheet.png` | 8 @ 32x32 | idle 0-1, walk 2-5, jump 6-7 | 8 | Gameplay: idle, walk (4), jump (2) |
| `characters/oyen_cat_front_sheet.png` | 8 @ 32x32 | idle 0-3, wave 4-7 | 4 | Halaman selamat datang (wave) & kartu pilih karakter (idle depan) |
| `characters/oyen_cat_side_sheet.png` | 8 @ 32x32 | idle 0-1, walk 2-5, jump 6-7 | 8 | Gameplay: idle, walk (4), jump (2) |
| `characters/fico_capybara_front_sheet.png` | 8 @ 32x32 | idle 0-3, wave 4-7 | 4 | Halaman selamat datang (wave) & kartu pilih karakter (idle depan) |
| `characters/fico_capybara_side_sheet.png` | 8 @ 32x32 | idle 0-1, walk 2-5, jump 6-7 | 8 | Gameplay: idle, walk (4), jump (2) |

- **Kai Dino** (hijau, jambul merah, perut krem), **Oyen Cat** (oranye bergaris, kumis), **Fico Capybara** (cokelat, moncong balok, jeruk yuzu di kepala).
- Proporsi seragam: kepala besar (~60% tinggi), badan bulat, kaki di baris y=25-29, bobot visual sama agar rapi di kartu.
- Pose menyambut: `*_front` frame 4-7 (tangan kanan melambai) - letakkan di samping/atas panel judul, skala x4 (128 px).
- Idle depan 4 frame: napas (naik-turun 1 px), ekor bergoyang, berkedip di frame 2.

## 4. Monster (3 tingkat) - menghadap kiri
| Tingkat | File | Kanvas | Soal | Konsep |
|---|---|---|---|---|
| 1 | `monsters/monster_1_semak_batu_sheet.png` | 48x48 | 1 | Semak-batu ramah, mata bulat |
| 2 | `monsters/monster_2_penjaga_lumut_sheet.png` | 64x64 | 2 | Penjaga lumut, alis marah, lengan kokoh |
| 3 (Boss) | `monsters/monster_3_raksasa_batu_sheet.png` | 96x96 | 3 | Raksasa batu: mahkota daun, mata emas menyala, rune dada |

Setiap sheet 9 frame: **idle 0-1** (loop, 6 fps), **attack 2-4** (angkat, hantam, pulih - jalankan saat jawaban salah), **hit 5** (kilat putih, mata terpejam), **defeated 6-8** (mata X, hancur, tumpukan batu + tunas).
Hitbox saran: 70% lebar x 85% tinggi frame; boss tampil ~x2 di layar, tingkat 1 ~x3.

## 5. Rintangan & item
- `obstacles/obstacles_sheet.png`: 3 frame 32x32 -> 0 batu, 1 semak berduri, 2 blok akar. Hitbox: kotak 28x22 di bawah-tengah. Letakkan di lintasan jalan ke kanan; pemain melompat atau kena -1 HP.
- `items/serpihan_kenangan_sheet.png`: 16 frame 16x16 (4 jenis x 4 frame kilau): kenangan 0-3, memori 4-7, ingatan 8-11, kisah 12-15 (6 fps, loop).

## 6. UI Kit
Atlas gabungan: `ui/ui_kit_v2.pxo` (layer: hp, dpad, cards, buttons, buttons_text, panels, misc) + koordinat di `ui/ui_kit_v2_atlas.json`. Tiap elemen juga ada sebagai PNG terpisah di `ui/elements/`.
- **HP**: `heart_full/half/empty` (16x16), `hp_container_5` (kontainer 5 slot, pojok kanan atas, 104x28) dan `hp_container_5_full`, `hp_bar_frame` + `hp_bar_fill` (alternatif bar, 76x14 / 70x8). Posisi saran: `pos(width()-8, 8)` anchor `topright`; isi hati di offset (6,6) + 19 px per slot.
- **D-Pad mobile**: `dpad_{left,right,up,down}_{normal,pressed}` 32x32 (skala x2 = 64 px sentuh). Pressed = turun 2 px & panah emas.
- **Kartu**: `card_back_64x88` (tertutup), `card_front/hover/correct/wrong_64x88` (terbuka, hover emas, benar hijau, salah merah), versi kecil 44x60 (`card_back_44x60`, `card_front_44x60_A..D`), animasi balik `card_flip_64x88_sheet.png` (5 frame, 10 fps; putar urutan untuk menutup). Alur: tampil terbuka -> flip tertutup -> acak posisi (tween) -> pemain pilih -> flip buka -> beri status correct/wrong.
- **Tombol**: hijau/merah/biru/emas (normal & pressed, 96x24) + versi bertulisan (`btn_text_*`).
- **Popup** (`ui/popups/*.pxo`, layer: panel, header, text, extras, buttons):
  - `popup_welcome` 240x162 - judul, deskripsi, tombol *Mulai Petualangan*.
  - `popup_soal` 320x196 - 2 frame: tertutup (kartu back) & terbuka (kartu A-D); area pertanyaan di atas, kartu pilihan ganda di bawah.
  - `popup_menang` 240x162 - 3 bintang, tombol *Main Lagi* / *Menu*.
  - `popup_kalah` 240x162 - hati kosong, tombol *Coba Lagi* / *Menu*.
  - `popup_pause` 200x142 - tombol *Lanjutkan* & *Kembali ke Menu*.
  Teks pertanyaan/skor dinamis sebaiknya dirender oleh game di atas area kosong (area pertanyaan: x16-300, y34-80 pada popup_soal).

## 7. Latar & lainnya
`backgrounds/` berisi title_bg, menu_bg, game_bg (480x360, 10 layer di .pxo: langit, matahari, awan padat, burung, bukit, pohon, semak, tanah berumput) dan `bird_fly` 4 frame.

## 8. Kode siap pakai
- `code/sprites.ts` - `loadAll(k)` untuk Kaboom (semua sheet + anim sudah terdefinisi).
- `code/preview.html` - pratinjau animasi di canvas (buka via server lokal).
- `svg/` - SVG pixel-perfect (`shape-rendering: crispEdges`) untuk aset kunci: 3 karakter depan, monster, batu, serpihan, hati, D-pad, kartu.
- `src/gen_base.py`, `src/gen_pack.py` - generator Python (Pillow): semua aset digambar dari kode, jadi mudah diubah warna/ukurannya lalu dijalankan ulang.

Contoh Kaboom:
```ts
loadAll(k)
const p = k.add([k.sprite("kai_dino_side", { anim: "idle" }), k.pos(80, 200), k.anchor("bot"), k.scale(3)])
p.play("walk")
const boss = k.add([k.sprite("monster_3_raksasa_batu", { anim: "idle" }), k.pos(700, 220), k.anchor("bot"), k.scale(2)])
boss.play("attack")
```
