/**
 * lib/gameData.ts
 * Struktur data soal, monster, dan sistem poin berbobot.
 * Ganti isi QUESTIONS sesuai materi Anda - jumlah soal per monster = panjang array `questions`.
 */

// ── EVENT WINDOW (React <-> Kaboom) ──────────────────────────
export const EVT = {
  left: 'game_left',
  right: 'game_right',
  stopH: 'game_stop_h',
  jump: 'game_jump',
  attack: 'game_attack',
  setPaused: 'game_set_paused', // detail: boolean
  battleAnswer: 'game_battle_answer', // detail: { idx:number; correct:boolean; defeated:boolean }
  camera: 'game_camera', // Kaboom -> latar DOM; detail: { x:number } = tepi kiri area TERLIHAT (px dunia)
  view: 'game_view', // React -> Kaboom; detail: { w:number } = lebar area terlihat (px logis)
} as const;

/** resolusi logis game: tinggi tetap, lebar menyesuaikan rasio layar (minimal GAME_W) */
export const GAME_W = 480;
export const GAME_H = 360;
/** lebar kanvas logis TETAP (cukup untuk layar hingga rasio ~2.67:1); bagian yang terlihat ditentukan ukuran kontainer */
export const GAME_VIEW_W = 960;
/**
 * Lebar logis minimum yang harus terlihat = lebar satu RUANG (layar). Dunia dibagi ruang selebar ini;
 * kamera TIDAK mengikuti pemain, hanya berpindah ruang saat pemain melewati tepi ruang.
 */
export const MIN_VIEW_W = 480;

/** ukuran tombol kontrol sentuh (px) menurut lebar layar - dipakai TouchControls & page.tsx untuk tinggi panel kontrol */
export const touchBtnSize = (vw: number) => Math.max(44, Math.min(60, Math.floor(vw / 7)));

export const MAX_HP = 5;
/** jumlah slot serpihan memori yang ditempatkan di dunia (lihat FRAG_SLOTS di kaboomGame.ts) */
export const FRAGMENT_SLOTS = 8;

// ── SOAL ──────────────────────────────────────────────────────
export interface QuizQuestion {
  id: string;
  text: string;
  /** tepat 4 opsi; kartu diberi huruf A-D sesuai urutan ini */
  options: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3;
}

const Q = (id: string, text: string, options: QuizQuestion['options'], answerIndex: QuizQuestion['answerIndex']): QuizQuestion => ({
  id, text, options, answerIndex,
});

// ── MONSTER ───────────────────────────────────────────────────
export interface MonsterConfig {
  id: 1 | 2 | 3;
  name: string;
  /** nama sprite sheet (9 frame: idle 0-1, attack 2-4, hit 5, dead 6-8) */
  sheet: string;
  frameSize: number; // px frame asli
  scale: number; // skala di dunia game
  x: number; // posisi tengah monster di dunia
  weight: number; // poin dasar saat dikalahkan
  questions: QuizQuestion[];
}

export const MONSTERS: MonsterConfig[] = [
  {
    id: 1, name: 'Semak Batu', sheet: 'monster_1_semak_batu_sheet.png', frameSize: 48, scale: 1.25, x: 860, weight: 200,
    questions: [
      Q('m1q1', 'Planet yang paling dekat dengan Matahari adalah...', ['Merkurius', 'Venus', 'Bumi', 'Mars'], 0),
    ],
  },
  {
    id: 2, name: 'Penjaga Lumut', sheet: 'monster_2_penjaga_lumut_sheet.png', frameSize: 64, scale: 1.5, x: 1760, weight: 400,
    questions: [
      Q('m2q1', 'Hasil dari 12 x 8 adalah...', ['86', '96', '108', '98'], 1),
      Q('m2q2', 'Ibu kota negara Jepang adalah...', ['Osaka', 'Kyoto', 'Nagoya', 'Tokyo'], 3),
    ],
  },
  {
    id: 3, name: 'Raksasa Batu', sheet: 'monster_3_raksasa_batu_sheet.png', frameSize: 96, scale: 1.75, x: 2640, weight: 800,
    questions: [
      Q('m3q1', 'Hewan yang dijuluki "Raja Hutan" adalah...', ['Harimau', 'Singa', 'Gajah', 'Beruang'], 1),
      Q('m3q2', 'Proses tumbuhan membuat makanan dengan bantuan cahaya matahari disebut...', ['Respirasi', 'Evaporasi', 'Fotosintesis', 'Transpirasi'], 2),
      Q('m3q3', 'Bahasa yang membuat halaman web di browser menjadi interaktif adalah...', ['HTML', 'CSS', 'SQL', 'JavaScript'], 3),
    ],
  },
];

export const TOTAL_QUESTIONS = MONSTERS.reduce((n, m) => n + m.questions.length, 0); // 6

// ── POIN BERBOBOT ─────────────────────────────────────────────
export const SCORING = {
  firstTryBonus: 50, // soal benar pada percobaan pertama
  retryBonus: 20, // soal benar setelah pernah salah
  speedBonusMax: 30, // bonus kecepatan menjawab (setelah kartu diacak)
  speedFastMs: 4000,
  speedSlowMs: 12000,
  hpBonusPerHeart: 100, // hanya saat menang
  timeBonusMax: 300, // hanya saat menang; berkurang 1 poin / detik
} as const;

export function speedBonus(ms: number): number {
  if (ms <= SCORING.speedFastMs) return SCORING.speedBonusMax;
  if (ms >= SCORING.speedSlowMs) return 0;
  const t = (SCORING.speedSlowMs - ms) / (SCORING.speedSlowMs - SCORING.speedFastMs);
  return Math.round(SCORING.speedBonusMax * t);
}

export interface ScoreBreakdown {
  monsters: number[]; // poin per monster [M1, M2, M3]
  questionBonus: number;
  fragments: number;
  hpBonus: number;
  timeBonus: number;
  total: number;
}

export function calcBreakdown(input: {
  monsterPoints: number[];
  questionBonus: number;
  fragmentPoints: number;
  hp: number;
  elapsed: number;
  win: boolean;
}): ScoreBreakdown {
  const hpBonus = input.win ? input.hp * SCORING.hpBonusPerHeart : 0;
  const timeBonus = input.win ? Math.max(0, SCORING.timeBonusMax - input.elapsed) : 0;
  const monstersSum = input.monsterPoints.reduce((a, b) => a + b, 0);
  return {
    monsters: input.monsterPoints,
    questionBonus: input.questionBonus,
    fragments: input.fragmentPoints,
    hpBonus,
    timeBonus,
    total: monstersSum + input.questionBonus + input.fragmentPoints + hpBonus + timeBonus,
  };
}

export function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}