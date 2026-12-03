/**
 * lib/kaboomGame.ts
 * Dunia platformer Kaboom.js untuk "Memori & Ingatan".
 *
 * Tugas Kaboom: fisika, kontrol, obstacle, serpihan memori, 3 monster penjaga (gerbang) dan animasi.
 * Tugas React (page.tsx): soal, skor berbobot, syarat menang, popup.
 *
 * KOMUNIKASI
 *  Kaboom -> React (callback):  onMemoryCollect, onHpChange, onBattleStart(idx), onGameOver
 *  React  -> Kaboom (event window, lihat EVT di gameData.ts):
 *      game_set_paused   {detail:boolean}                      jeda dari menu / popup hasil
 *      game_battle_answer {detail:{idx,correct,defeated}}      hasil jawaban soal
 *
 * KONTROL: A/D / panah = gerak, SPACE/W/Atas = lompat, KLIK KIRI mouse pada kanvas (atau F) = serang.
 *          Mobile: D-Pad + tombol aksi (event game_*).
 *
 * MODE PEMAIN (satu sumber kebenaran, mencegah double-trigger):
 *   free       -> bebas bergerak / lompat / menyerang
 *   asking     -> serangan kena monster; dunia DIBEKUKAN (debug.paused) menunggu jawaban
 *   resolving  -> animasi hasil jawaban (monster kalah / serangan balasan); input dikunci
 *   over       -> HP habis
 *
 * Dibuat untuk kaboom@3000.x
 */
import kaboom from 'kaboom';
import { MEMORY_FRAGMENTS } from '@/contexts/GameContext';
import type { Character, MemoryFragment } from '@/contexts/GameContext';
import { resolveAsset, BLANK_PNG } from '@/lib/assetPath';
import { EVT, FRAGMENT_SLOTS, GAME_H, GAME_VIEW_W, GAME_W, MAX_HP, MIN_VIEW_W, MONSTERS } from '@/lib/gameData';

export interface GameCallbacks {
  onMemoryCollect: (frag: MemoryFragment) => void;
  onHpChange: (hp: number, maxHp: number) => void;
  /** serangan mengenai monster ke-idx (0..2) -> tampilkan popup soal */
  onBattleStart: (monsterIndex: number) => void;
  /** HP habis (setelah animasi singkat) */
  onGameOver: () => void;
}

// ── KONFIGURASI DUNIA ─────────────────────────────────────────
const H = GAME_H;
/** true -> kanvas transparan; latar (langit, awan bergerak, burung, bukit, tanah) dirender komponen SunnyLandBackground */
const TRANSPARENT_CANVAS = true;
const WORLD_W = 2880; // 6 ruang x 480
const ROOM_W = MIN_VIEW_W; // lebar satu ruang (layar)
const ROOMS = Math.ceil(WORLD_W / ROOM_W);
const GROUND_Y = 296; // garis tanah pada game_bg.png (480x360)
const DEBUG_HITBOX = false; // true -> tampilkan kotak hitbox (atau set window.__MEMORI_DEBUG__ = true)

const ATTACK_COOLDOWN = 0.4;
const ATTACK_ACTIVE = 0.24; // durasi state `attacking`
const ATTACK_LUNGE = 0.1; // dorongan maju singkat saat menebas
const ATTACK_REACH_EXTRA = 110; // jangkauan di luar setengah lebar monster

type Stats = { base: string; speed: number; jump: number };
const KAI: Stats = { base: 'kai_dino', speed: 230, jump: 540 }; // cepat
const OYEN: Stats = { base: 'oyen_cat', speed: 200, jump: 640 }; // lompat tinggi
const FICO: Stats = { base: 'fico_capybara', speed: 210, jump: 540 }; // seimbang
const STATS: Record<string, Stats> = { kai: KAI, bunny: KAI, oyen: OYEN, cat: OYEN, fico: FICO, fox: FICO };

// Hitbox pemain (px seni, dikalikan scale 2): lebih kecil dari frame 32x32 agar adil
const PLAYER_BOX = { w: 20, h: 28 };

const GEM_ANIMS = ['kenangan', 'memori', 'ingatan', 'kisah'];

// Platform satu arah (y = permukaan atas)
const PLATFORMS = [
  { x: 540, y: 210, w: 120 },  // ruang 1
  { x: 1010, y: 210, w: 120 }, // ruang 2
  { x: 1180, y: 140, w: 130 }, // ruang 2
  { x: 1990, y: 210, w: 120 }, // ruang 4
];

// 8 serpihan memori (pusat gem). Serpihan terakhir sengaja di belakang Boss.
const FRAG_SLOTS = [
  { x: 170, y: GROUND_Y - 34 },
  { x: 600, y: 210 - 26 },
  { x: 720, y: GROUND_Y - 34 },
  { x: 1070, y: 210 - 26 },
  { x: 1245, y: 140 - 26 },
  { x: 1350, y: GROUND_Y - 34 },
  { x: 2050, y: 210 - 26 },
  { x: 2810, y: GROUND_Y - 34 },
];

/**
 * Hitbox obstacle dihitung dari dimensi ASLI konten tiap frame di obstacles_sheet.png (px seni):
 *   batu  : konten 29x29  -> hitbox 23x24 (margin 3 px kiri/kanan, 4 px atas)
 *   semak : konten 29x23  -> hitbox 23x17 (duri atas tipis tidak dihitung penuh)
 *   blok  : konten 32x31  -> hitbox 26x27
 * Frame 32x32, anchor bawah-tengah, scale 1.5.
 */
const OBSTACLE_SCALE = 1.5;
const OBSTACLE_TYPES = {
  rock: { frame: 0, box: { w: 23, h: 24 } },
  thorn: { frame: 1, box: { w: 23, h: 17 } },
  log: { frame: 2, box: { w: 26, h: 27 } },
} as const;
// Jumlah dibatasi (5) dengan jarak aman
const OBSTACLES: Array<{ x: number; t: keyof typeof OBSTACLE_TYPES }> = [
  { x: 330, t: 'rock' },
  { x: 600, t: 'thorn' },
  { x: 1050, t: 'log' },
  { x: 1480, t: 'thorn' },
  { x: 2330, t: 'rock' },
];

/** Geometri gerbang monster: dinding tak terlihat di depan monster; pemain berdiri di `standX`. */
function gate(idx: number) {
  const m = MONSTERS[idx];
  const halfW = (m.frameSize * m.scale) / 2;
  const barrierX = m.x - halfW - 18;
  return { halfW, barrierX, standX: barrierX - 38 };
}

/** Peringatan dev bila tata letak terlalu rapat. */
function validateLayout() {
  const MIN_OBS_GAP = 180;
  const MIN_OBS_FRAG = 110;
  const MIN_OBS_GATE = 160;
  OBSTACLES.forEach((a, i) => {
    OBSTACLES.slice(i + 1).forEach((b) => {
      if (Math.abs(a.x - b.x) < MIN_OBS_GAP) console.warn('[Memori] obstacle terlalu rapat', a.x, b.x);
    });
    FRAG_SLOTS.forEach((f) => {
      if (f.y > GROUND_Y - 60 && Math.abs(a.x - f.x) < MIN_OBS_FRAG) console.warn('[Memori] obstacle dekat serpihan', a.x, f.x);
    });
    MONSTERS.forEach((_, mi) => {
      if (Math.abs(a.x - gate(mi).standX) < MIN_OBS_GATE) console.warn('[Memori] obstacle dekat monster', a.x, mi);
    });
  });
}

// ── INIT ──────────────────────────────────────────────────────
export async function initKaboomGame(
  canvas: HTMLCanvasElement,
  character: Character,
  cb: GameCallbacks,
  opts?: { visibleW?: number }
): Promise<() => void> {
  // Kanvas logis berlebar tetap (GAME_VIEW_W); yang terlihat hanya bagian tengah sesuai ukuran kontainer.
  // visW = lebar area terlihat (px logis), diperbarui lewat event EVT.view saat layar diputar / diubah ukurannya.
  const W = GAME_VIEW_W;
  let visW = Math.min(W, Math.max(200, Number(opts?.visibleW) || GAME_W));
  const stats = STATS[character.id] ?? KAI;
  const frags = MEMORY_FRAGMENTS.slice(0, Math.min(FRAGMENT_SLOTS, FRAG_SLOTS.length));
  validateLayout();

  // cari semua aset lebih dulu (paralel)
  const [bgUrl, playerUrl, obstacleUrl, gemUrl, fxUrl, ...monUrls] = await Promise.all([
    resolveAsset('backgrounds', ['game_bg.png', 'game_bg_480x360.png', 'game_bg_960x720.png']),
    resolveAsset('characters', [`${stats.base}_side_sheet.png`]),
    resolveAsset('obstacles', ['obstacles_sheet.png']),
    resolveAsset('items', ['serpihan_kenangan_sheet.png']),
    resolveAsset('items', ['fx_slash_sheet.png']),
    ...MONSTERS.map((m) => resolveAsset('monsters', [m.sheet])),
  ]);

  const k = kaboom({
    canvas,
    width: W,
    height: H,
    scale: 1,
    pixelDensity: 1,
    crisp: true,
    background: TRANSPARENT_CANVAS ? [0, 0, 0, 0] : [110, 198, 255],
    global: false,
    debug: false,
  });
  // Kanvas transparan hanya bila konteks WebGL mendukung alpha. Jika tidak, Kaboom menggambar latarnya sendiri.
  const glCtx = canvas.getContext('webgl') as WebGLRenderingContext | null;
  const transparent = TRANSPARENT_CANVAS && !!glCtx && glCtx.getContextAttributes()?.alpha !== false;
  if (transparent) (k as any).setBackground?.(k.rgb(0, 0, 0), 0);
  else (k as any).setBackground?.(k.rgb(110, 198, 255), 1);
  console.info(`[Memori] game siap: viewW=${W}, transparan=${transparent}, bg=${bgUrl ?? 'tidak ada'}`);
  if (DEBUG_HITBOX || (window as any).__MEMORI_DEBUG__) k.debug.inspect = true;

  // ── ASET ────────────────────────────────────────────────────
  if (bgUrl) k.loadSprite('bg', bgUrl);
  k.loadSprite('player', playerUrl ?? BLANK_PNG, {
    sliceX: 8,
    anims: {
      idle: { from: 0, to: 1, loop: true, speed: 2 },
      walk: { from: 2, to: 5, loop: true, speed: 10 },
      jumpUp: { from: 6, to: 6 },
      jumpFall: { from: 7, to: 7 },
    },
  });
  const monAnims = {
    idle: { from: 0, to: 1, loop: true, speed: 3 },
    attack: { from: 2, to: 4, speed: 9 },
    hit: { from: 5, to: 5 },
    dead: { from: 6, to: 8, speed: 6 },
  };
  MONSTERS.forEach((m, i) => k.loadSprite(`mon${m.id}`, monUrls[i] ?? BLANK_PNG, { sliceX: 9, anims: monAnims }));
  k.loadSprite('obstacles', obstacleUrl ?? BLANK_PNG, { sliceX: 3 });
  k.loadSprite('gems', gemUrl ?? BLANK_PNG, {
    sliceX: 16,
    anims: {
      kenangan: { from: 0, to: 3, loop: true, speed: 6 },
      memori: { from: 4, to: 7, loop: true, speed: 6 },
      ingatan: { from: 8, to: 11, loop: true, speed: 6 },
      kisah: { from: 12, to: 15, loop: true, speed: 6 },
    },
  });
  k.loadSprite('fx', fxUrl ?? BLANK_PNG, { sliceX: 3, anims: { slash: { from: 0, to: 2, speed: 14 } } });

  // ── LISTENER WINDOW ─────────────────────────────────────────
  let leftUntil = 0;
  let rightUntil = 0;
  let externalPause = false; // jeda dari React (menu / popup hasil)
  let jumpRequest: (() => void) | null = null;
  let attackRequest: (() => void) | null = null;
  let answerHandler: ((d: { idx: number; correct: boolean; defeated: boolean }) => void) | null = null;

  const onLeft = () => { leftUntil = k.time() + 0.1; };
  const onRight = () => { rightUntil = k.time() + 0.1; };
  const onStopH = () => { leftUntil = 0; rightUntil = 0; };
  const onJump = () => jumpRequest?.();
  const onAttack = () => attackRequest?.();
  const onPause = (e: Event) => {
    externalPause = Boolean((e as CustomEvent<boolean>).detail);
    k.debug.paused = externalPause;
  };
  const onAnswer = (e: Event) => answerHandler?.((e as CustomEvent).detail);
  const onView = (e: Event) => {
    const v = Number((e as CustomEvent<{ w: number }>).detail?.w);
    if (Number.isFinite(v) && v > 100) visW = Math.min(W, v);
  };
  // klik kiri mouse pada KANVAS = serang (klik pada popup/tombol UI ada di luar kanvas, jadi tidak memicu)
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button === 0) {
      canvas.focus();
      attackRequest?.();
    }
  };
  window.addEventListener(EVT.left, onLeft);
  window.addEventListener(EVT.right, onRight);
  window.addEventListener(EVT.stopH, onStopH);
  window.addEventListener(EVT.jump, onJump);
  window.addEventListener(EVT.attack, onAttack);
  window.addEventListener(EVT.setPaused, onPause);
  window.addEventListener(EVT.battleAnswer, onAnswer);
  window.addEventListener(EVT.view, onView);
  canvas.addEventListener('pointerdown', onPointerDown);

  // ── SCENE ───────────────────────────────────────────────────
  k.scene('main', () => {
    k.setGravity(1200);

    type Mode = 'free' | 'asking' | 'resolving' | 'over';
    let mode: Mode = 'free';
    let hp = MAX_HP;
    let facing = 1;
    let attackUntil = 0;
    let lungeUntil = 0;
    let lastAttack = -10;
    let invincibleUntil = 0;
    let knockUntil = 0;
    let knockDir = 0;
    let prevY = GROUND_Y;
    let rising = false;
    let falling = false;
    let lastCamX = -1;
    let lastVisW = -1;

    // ── LATAR ─────────────────────────────────────────────────
    if (transparent) {
      // latar dirender oleh <SunnyLandBackground fit="tile" scrollEvent="game_camera"> di belakang kanvas
    } else if (bgUrl) {
      for (let i = 0; i * GAME_W < WORLD_W; i++) {
        k.add([k.sprite('bg', { width: GAME_W, height: H }), k.pos(i * GAME_W, 0), k.z(-100)]);
      }
    } else {
      k.add([k.rect(WORLD_W, GROUND_Y), k.pos(0, 0), k.color(110, 198, 255), k.z(-100)]);
      k.add([k.rect(WORLD_W, H - GROUND_Y), k.pos(0, GROUND_Y), k.color(141, 110, 99), k.z(-100)]);
      k.add([k.rect(WORLD_W, 8), k.pos(0, GROUND_Y), k.color(92, 184, 91), k.z(-99)]);
    }

    // tanah & dinding dunia
    k.add([k.rect(WORLD_W + 400, 200), k.pos(-200, GROUND_Y), k.area(), k.body({ isStatic: true }), k.opacity(0), 'ground']);
    k.add([k.rect(40, 1000), k.pos(-40, -500), k.area(), k.body({ isStatic: true }), k.opacity(0)]);
    k.add([k.rect(40, 1000), k.pos(WORLD_W, -500), k.area(), k.body({ isStatic: true }), k.opacity(0)]);

    // platform satu arah
    PLATFORMS.forEach((p) => {
      k.add([
        k.rect(p.w, 14), k.pos(p.x, p.y), k.area(), k.body({ isStatic: true }),
        k.color(141, 110, 99), k.outline(2, k.rgb(43, 33, 64)), 'platform', 'soft',
      ]);
      k.add([k.rect(p.w, 5), k.pos(p.x, p.y), k.color(140, 240, 96), k.z(1)]);
    });

    // obstacle (non-solid; hitbox sesuai dimensi aktual per varian)
    OBSTACLES.forEach((o) => {
      const t = OBSTACLE_TYPES[o.t];
      k.add([
        k.sprite('obstacles', { frame: t.frame }),
        k.pos(o.x, GROUND_Y + 1), k.anchor('bot'), k.scale(OBSTACLE_SCALE),
        k.area({ shape: new k.Rect(k.vec2(0), t.box.w, t.box.h) }),
        k.z(3), 'obstacle',
      ]);
    });

    // serpihan memori
    frags.forEach((frag, i) => {
      const s = FRAG_SLOTS[i];
      const g: any = k.add([
        k.sprite('gems', { anim: GEM_ANIMS[i % 4] }),
        k.pos(s.x, s.y), k.anchor('center'), k.scale(2),
        k.area({ shape: new k.Rect(k.vec2(0), 12, 12) }), k.z(5),
        'fragment', { frag, baseY: s.y, phase: i },
      ]);
      g.onUpdate(() => { g.pos.y = g.baseY + Math.sin(k.time() * 3 + g.phase) * 4; });
    });

    // monster penjaga + gerbang tak terlihat
    const monsterObjs: any[] = [];
    const gateObjs: any[] = [];
    MONSTERS.forEach((m, idx) => {
      const g = gate(idx);
      const e: any = k.add([
        k.sprite(`mon${m.id}`, { anim: 'idle' }),
        k.pos(m.x, GROUND_Y + 1), k.anchor('bot'), k.scale(m.scale), k.z(4),
        'monster', { idx, homeX: m.x, defeated: false },
      ]);
      monsterObjs.push(e);
      const barrier = k.add([k.rect(10, 1000), k.pos(g.barrierX, -700), k.area(), k.body({ isStatic: true }), k.opacity(0), 'gate']);
      gateObjs.push(barrier);
    });

    // pemain
    const player: any = k.add([
      k.sprite('player', { anim: 'idle' }),
      k.pos(80, GROUND_Y), k.anchor('bot'), k.scale(2),
      k.area({ shape: new k.Rect(k.vec2(0), PLAYER_BOX.w, PLAYER_BOX.h) }),
      k.body({ jumpForce: stats.jump }), k.opacity(1), k.z(10), 'player',
    ]);
    prevY = player.pos.y;

    // ── HELPER ────────────────────────────────────────────────
    const canAct = () => mode === 'free' && !externalPause && !k.debug.paused;

    const floatText = (txt: string, x: number, y: number, col: [number, number, number], size = 12) => {
      k.add([k.text(txt, { size }), k.pos(x, y), k.anchor('center'), k.color(...col), k.z(50), k.lifespan(0.9, { fade: 0.3 }), k.move(k.UP, 40)]);
    };

    const loseHp = () => {
      hp = Math.max(0, hp - 1);
      cb.onHpChange(hp, MAX_HP);
      k.shake(5);
      if (hp <= 0) {
        mode = 'over';
        k.wait(0.7, () => cb.onGameOver());
        return true;
      }
      return false;
    };

    // ── AKSI ──────────────────────────────────────────────────
    const tryJump = () => {
      if (!canAct()) return;
      if (player.isGrounded()) player.jump();
    };
    jumpRequest = tryJump;
    ['space', 'up', 'w'].forEach((key) => k.onKeyPress(key as any, tryJump));

    // efek tebasan: fx_slash_sheet.png (3 frame 48x48). Busur membuka ke arah pemain; diayun sambil memutar
    const spawnSlash = () => {
      const f = facing;
      const px = () => player.pos.x + f * 46;
      const py = () => player.pos.y - 34;
      if (fxUrl) {
        const born = k.time();
        const fx: any = k.add([
          k.sprite('fx', { anim: 'slash' }), k.pos(px(), py()), k.anchor('center'), k.scale(2.1),
          k.rotate(f * -32), k.z(20), k.opacity(1), k.lifespan(0.26, { fade: 0.1 }),
        ]);
        fx.flipX = f < 0;
        fx.onUpdate(() => {
          const t = Math.min(1, (k.time() - born) / 0.22);
          fx.pos.x = px();
          fx.pos.y = py();
          fx.angle = f * (-32 + 64 * t); // ayunan dari atas ke bawah
        });
      } else {
        for (let i = 0; i < 3; i++) {
          k.add([k.rect(26, 4), k.pos(player.pos.x + f * (34 + i * 4), player.pos.y - 26 + (i - 1) * 14),
            k.rotate(f * (-35 + i * 35)), k.anchor('center'), k.color(255, 255, 255), k.opacity(0.95), k.z(20),
            k.lifespan(0.18, { fade: 0.12 })]);
        }
      }
    };

    // percikan saat tebasan mengenai monster (frame ke-3 fx_slash_sheet)
    const spawnSpark = (m: any) => {
      if (!fxUrl) return;
      const info = MONSTERS[m.idx];
      k.add([
        k.sprite('fx', { frame: 2 }), k.pos(m.pos.x - facing * info.frameSize * info.scale * 0.35, m.pos.y - info.frameSize * info.scale * 0.5),
        k.anchor('center'), k.scale(1.6), k.z(21), k.opacity(1), k.lifespan(0.3, { fade: 0.22 }),
      ]);
    };

    const startBattle = (idx: number) => {
      mode = 'asking';
      leftUntil = 0;
      rightUntil = 0;
      const m = monsterObjs[idx];
      m.play('hit');
      k.shake(3);
      // beri waktu tebasan terlihat sebelum dunia dibekukan
      k.wait(0.16, () => {
        cb.onBattleStart(idx);
        k.debug.paused = true;
      });
    };

    const tryAttack = () => {
      if (!canAct()) return;
      const now = k.time();
      if (now < lastAttack + ATTACK_COOLDOWN || now < attackUntil) return;
      lastAttack = now;
      attackUntil = now + ATTACK_ACTIVE;
      lungeUntil = now + ATTACK_LUNGE;
      spawnSlash();

      // monster di depan dalam jangkauan?
      for (const m of monsterObjs) {
        if (m.defeated) continue;
        const dx = (m.pos.x - player.pos.x) * facing; // positif = di depan pemain
        const halfW = (MONSTERS[m.idx].frameSize * MONSTERS[m.idx].scale) / 2;
        if (dx > 0 && dx < halfW + ATTACK_REACH_EXTRA && Math.abs(m.pos.y - player.pos.y) < 60) {
          spawnSpark(m);
          startBattle(m.idx);
          break;
        }
      }
    };
    attackRequest = tryAttack;
    k.onKeyPress('f' as any, tryAttack); // alias keyboard

    // platform satu arah
    if (typeof player.onBeforePhysicsResolve === 'function') {
      player.onBeforePhysicsResolve((collision: any) => {
        const t = collision.target;
        if (t && t.is && t.is('soft')) {
          const feetAbove = player.pos.y <= t.pos.y + 8;
          if (rising || !feetAbove) collision.preventResolution();
        }
      });
    }

    // ── TABRAKAN ──────────────────────────────────────────────
    player.onCollide('fragment', (g: any) => {
      if (g.taken || mode === 'over') return;
      g.taken = true;
      k.destroy(g);
      cb.onMemoryCollect(g.frag);
      floatText(`+${g.frag.points ?? 100}`, g.pos.x, g.pos.y - 14, [255, 214, 0]);
    });

    // obstacle: HP -1 + knockback singkat + frame kebal; obstacle non-solid sehingga pemain tidak tersangkut
    player.onCollide('obstacle', (o: any) => {
      const now = k.time();
      if (mode !== 'free' || now < invincibleUntil) return;
      invincibleUntil = now + 1.2;
      knockDir = player.pos.x < o.pos.x ? -1 : 1;
      knockUntil = now + 0.2;
      if (player.isGrounded()) player.jump(280);
      loseHp();
    });

    // ── HASIL JAWABAN DARI REACT ──────────────────────────────
    answerHandler = ({ idx, correct, defeated }) => {
      if (mode !== 'asking') return;
      const m = monsterObjs[idx];
      const g = gate(idx);

      // benar tapi masih ada soal berikutnya: tetap beku, hanya tandai kena
      if (correct && !defeated) {
        m.play('hit');
        return;
      }

      k.debug.paused = externalPause; // lanjutkan dunia (kecuali sedang dijeda dari menu)
      mode = 'resolving';

      if (correct && defeated) {
        m.defeated = true;
        m.play('hit');
        k.shake(7);
        floatText('MONSTER KALAH!', m.pos.x, m.pos.y - MONSTERS[idx].frameSize * MONSTERS[idx].scale - 6, [255, 255, 255], 12);
        k.wait(0.25, () => m.exists() && m.play('dead'));
        k.wait(1.1, () => {
          if (m.exists()) k.destroy(m);
          if (gateObjs[idx]?.exists()) k.destroy(gateObjs[idx]); // jalan terbuka
        });
        k.wait(0.5, () => { if (mode === 'resolving') mode = 'free'; });
        return;
      }

      // SALAH: monster memukul, HP -1, lalu pemain dikembalikan ke depan monster
      m.play('attack');
      m.pos.x = m.homeX - 22; // maju sejenak
      k.wait(0.3, () => {
        knockDir = -1;
        knockUntil = k.time() + 0.3;
        invincibleUntil = k.time() + 1.2;
        const dead = loseHp();
        if (dead) return;
      });
      k.wait(0.95, () => {
        if (mode === 'over') return;
        m.pos.x = m.homeX;
        m.play('idle');
        player.pos.x = g.standX; // posisi awal di depan monster
        player.pos.y = GROUND_Y;
        facing = 1;
        invincibleUntil = k.time() + 0.8;
        mode = 'free';
      });
    };

    // ── LOOP UTAMA ────────────────────────────────────────────
    k.onUpdate(() => {
      const now = k.time();
      falling = player.pos.y > prevY + 0.01;
      rising = player.pos.y < prevY - 0.01;
      prevY = player.pos.y;

      // KAMERA PER RUANG: layar diam saat pemain berjalan (benda lain tidak ikut bergeser);
      // kamera hanya berpindah ke ruang berikutnya ketika pemain melewati tepi ruang.
      const room = Math.min(ROOMS - 1, Math.max(0, Math.floor(player.pos.x / ROOM_W)));
      const camX = room * ROOM_W + ROOM_W / 2;
      k.camPos(camX, H / 2);
      if (camX !== lastCamX || visW !== lastVisW) {
        lastCamX = camX;
        lastVisW = visW;
        window.dispatchEvent(new CustomEvent(EVT.camera, { detail: { x: camX - visW / 2 } }));
      }
      if (mode === 'over') {
        player.opacity = 1;
        return;
      }

      const free = mode === 'free';
      const attacking = now < attackUntil;
      const knocked = now < knockUntil;

      let dir = 0;
      if (free) {
        if (k.isKeyDown('left') || k.isKeyDown('a') || now < leftUntil) dir -= 1;
        if (k.isKeyDown('right') || k.isKeyDown('d') || now < rightUntil) dir += 1;
      }

      // gerak: knockback > serang (lunge + melambat) > gerak biasa
      let vx = dir * stats.speed;
      if (attacking) vx = dir * stats.speed * 0.35 + (now < lungeUntil ? facing * 90 : 0);
      if (knocked) vx = knockDir * 170;
      player.move(vx, 0);

      if (dir !== 0 && !knocked && !attacking) facing = dir;
      player.flipX = facing < 0;

      // peregangan singkat saat menebas (tidak ada frame serang pada sheet karakter)
      const atkProgress = attacking ? 1 - (attackUntil - now) / ATTACK_ACTIVE : 1;
      const pulse = attacking ? Math.sin(Math.min(1, atkProgress * 1.6) * Math.PI) : 0;
      player.scale = k.vec2(2 * (1 + 0.16 * pulse), 2 * (1 - 0.1 * pulse));

      const grounded = player.isGrounded();
      const want = !grounded ? (falling ? 'jumpFall' : 'jumpUp') : dir !== 0 && !attacking ? 'walk' : 'idle';
      if (player.curAnim() !== want) player.play(want);

      player.opacity = now < invincibleUntil ? (Math.floor(now * 14) % 2 ? 0.35 : 1) : 1;
    });

    cb.onHpChange(hp, MAX_HP);
  });

  k.go('main');

  // ── CLEANUP ─────────────────────────────────────────────────
  return () => {
    window.removeEventListener(EVT.left, onLeft);
    window.removeEventListener(EVT.right, onRight);
    window.removeEventListener(EVT.stopH, onStopH);
    window.removeEventListener(EVT.jump, onJump);
    window.removeEventListener(EVT.attack, onAttack);
    window.removeEventListener(EVT.setPaused, onPause);
    window.removeEventListener(EVT.battleAnswer, onAnswer);
    window.removeEventListener(EVT.view, onView);
    canvas.removeEventListener('pointerdown', onPointerDown);
    try {
      (k as any).quit?.();
    } catch {
      /* ignore */
    }
  };
}