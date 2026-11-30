# Memori & Ingatan - perombakan alur game (soal, monster, rekap poin)

## Salin ke project Next.js
| File | Keterangan |
|---|---|
| `lib/assetPath.ts` (baru) | pencari lokasi aset di /public + hook `useResolvedAsset` |
| `lib/gameData.ts` (baru) | **data soal & monster**, bobot poin, nama event window |
| `lib/gameState.ts` (baru) | state machine (reducer) `playing / battle / paused / result` |
| `lib/kaboomGame.ts` (ganti) | dunia Kaboom: kontrol, obstacle+hitbox, 3 monster gerbang, serpihan |
| `components/QuestionPopup.tsx` (baru) | popup soal + kartu (lihat -> tutup -> acak -> pilih) |
| `components/ResultPopup.tsx` (baru) | popup hasil / rekap poin berbobot |
| `components/PixelButton.tsx` (baru) | tombol pixel dari UI kit + fallback |
| `components/KaboomCanvas.tsx` (ganti) | callback baru, kanvas 4:3 |
| `components/TouchControls.tsx` (ganti) | prop `active` (nonaktif saat popup) |
| `app/game/page.tsx` (ganti) | orkestrator |
| `public/sprites/items/fx_slash_sheet.png` (baru) | efek tebasan pedang (3 frame 48x48) |

Aset lain (`card_back_44x60.png`, `card_front_44x60_A..D.png`, `btn_*`, `dpad_*`, `btn_attack.png`, monster, obstacle, serpihan)
berasal dari `memori_pack_v2` dan dicari otomatis di `public/sprites/*`, `public/tilesets/*`, `public/ui/elements/*`.

## Kontrol
- Desktop: WASD / panah = gerak, SPACE (W / panah atas) = lompat, **klik kiri mouse pada kanvas** = serang (F = alias), ESC/P = jeda.
- Mobile: D-Pad + tombol JUMP + tombol pedang. Kontrol disembunyikan saat popup terbuka.
- Teks `KeyboardHint` di `GameHUD.tsx`: ubah menjadi `WASD / ← → Gerak   SPACE Loncat   KLIK KIRI Serang`.

## Menyetel
- Soal: `MONSTERS[].questions` di `lib/gameData.ts` (jumlah soal per monster = panjang array; saat ini 1 / 2 / 3).
- Bobot poin & bonus: `MONSTERS[].weight` dan `SCORING`.
- Waktu kartu: konstanta di atas `QuestionPopup.tsx` (`REVEAL_MS`, `SWAP_COUNT`, `PICK_MS`, dst.).
- Tata letak dunia (obstacle, platform, serpihan, posisi monster): bagian KONFIGURASI `lib/kaboomGame.ts` dan `MONSTERS[].x`.
  Peringatan jarak terlalu rapat muncul di console (`[Memori] obstacle ...`).
- Debug hitbox: `window.__MEMORI_DEBUG__ = true` sebelum game dimuat, atau `DEBUG_HITBOX = true`.