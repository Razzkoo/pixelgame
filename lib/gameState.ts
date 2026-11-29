/**
 * lib/gameState.ts
 * State machine murni (reducer) untuk alur game.
 *
 *   playing --(serangan kena monster)--> battle --(jawab)--+--> battle   (benar, masih ada soal)
 *      ^   |                                               +--> playing  (benar & monster kalah / salah)
 *      |   +--(ESC / tombol jeda)--> paused --(lanjut)--> playing
 *      +------------------------------ result <--(menang: semua monster & semua serpihan | HP habis)
 */
import type { MemoryFragment } from '@/contexts/GameContext';
import { MAX_HP, MONSTERS, SCORING, speedBonus, calcBreakdown } from '@/lib/gameData';
import type { ScoreBreakdown } from '@/lib/gameData';

export type Phase = 'playing' | 'battle' | 'paused' | 'result';
export type ResultStatus = 'win' | 'lose';

export interface GameState {
  phase: Phase;
  hp: number;
  collected: MemoryFragment[];
  totalFragments: number;
  defeated: boolean[];
  solved: number[]; // jumlah soal benar per monster
  curMistakes: number; // salah pada soal yang sedang dihadapi
  mistakes: number; // total salah
  monsterPoints: number[];
  questionBonus: number;
  activeMonster: number | null;
  elapsed: number;
  winPending: boolean; // syarat menang terpenuhi, menunggu animasi selesai
  status: ResultStatus | null;
  hint: string | null;
}

export type Action =
  | { type: 'RESET'; totalFragments: number }
  | { type: 'COLLECT'; frag: MemoryFragment }
  | { type: 'HP'; hp: number }
  | { type: 'TICK' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'BATTLE_START'; idx: number }
  | { type: 'ANSWER'; correct: boolean; ms: number }
  | { type: 'SHOW_RESULT'; status: ResultStatus }
  | { type: 'CLEAR_HINT' };

export const initialState = (totalFragments: number): GameState => ({
  phase: 'playing',
  hp: MAX_HP,
  collected: [],
  totalFragments,
  defeated: MONSTERS.map(() => false),
  solved: MONSTERS.map(() => 0),
  curMistakes: 0,
  mistakes: 0,
  monsterPoints: MONSTERS.map(() => 0),
  questionBonus: 0,
  activeMonster: null,
  elapsed: 0,
  winPending: false,
  status: null,
  hint: null,
});

export const fragmentPoints = (s: GameState) => s.collected.reduce((n, f) => n + (f.points ?? 100), 0);

/** Syarat menang mutlak: SEMUA monster kalah DAN SEMUA serpihan memori terambil. */
export const winConditions = (s: GameState) => ({
  allMonsters: s.defeated.every(Boolean),
  allFragments: s.totalFragments > 0 && s.collected.length >= s.totalFragments,
});

export const isWin = (s: GameState) => {
  const c = winConditions(s);
  return c.allMonsters && c.allFragments;
};

export function liveScore(s: GameState): number {
  return calcBreakdown({
    monsterPoints: s.monsterPoints, questionBonus: s.questionBonus, fragmentPoints: fragmentPoints(s),
    hp: s.hp, elapsed: s.elapsed, win: false,
  }).total;
}

export function finalBreakdown(s: GameState, status: ResultStatus): ScoreBreakdown {
  return calcBreakdown({
    monsterPoints: s.monsterPoints, questionBonus: s.questionBonus, fragmentPoints: fragmentPoints(s),
    hp: s.hp, elapsed: s.elapsed, win: status === 'win',
  });
}

function withWinCheck(s: GameState): GameState {
  if (s.phase === 'result') return s;
  if (isWin(s)) return { ...s, winPending: true, hint: null };
  // semua monster kalah tapi serpihan belum lengkap -> beri petunjuk
  const c = winConditions(s);
  if (c.allMonsters && !c.allFragments) return { ...s, hint: 'Semua monster kalah! Ambil sisa serpihan memori untuk menang.' };
  if (c.allFragments && !c.allMonsters) return { ...s, hint: 'Semua serpihan terambil! Kalahkan monster yang tersisa.' };
  return s;
}

export function gameReducer(s: GameState, a: Action): GameState {
  switch (a.type) {
    case 'RESET':
      return initialState(a.totalFragments);

    case 'COLLECT':
      if (s.phase === 'result') return s;
      return withWinCheck({ ...s, collected: [...s.collected, a.frag] });

    case 'HP':
      return { ...s, hp: Math.max(0, a.hp) };

    case 'TICK':
      return s.phase === 'playing' ? { ...s, elapsed: s.elapsed + 1 } : s;

    case 'PAUSE':
      return s.phase === 'playing' ? { ...s, phase: 'paused' } : s;
    case 'RESUME':
      return s.phase === 'paused' ? { ...s, phase: 'playing' } : s;

    case 'BATTLE_START':
      if (s.phase !== 'playing' || s.defeated[a.idx]) return s;
      return { ...s, phase: 'battle', activeMonster: a.idx, curMistakes: 0 };

    case 'ANSWER': {
      const idx = s.activeMonster;
      if (s.phase !== 'battle' || idx === null) return s;
      const m = MONSTERS[idx];

      if (!a.correct) {
        // salah: HP dikurangi oleh Kaboom (animasi serangan balasan), pemain dikembalikan ke depan monster
        return { ...s, phase: 'playing', activeMonster: null, mistakes: s.mistakes + 1, curMistakes: 0 };
      }

      const bonus = (s.curMistakes === 0 ? SCORING.firstTryBonus : SCORING.retryBonus) + speedBonus(a.ms);
      const solved = s.solved.map((n, i) => (i === idx ? n + 1 : n));
      const done = solved[idx] >= m.questions.length;
      const base: GameState = { ...s, solved, questionBonus: s.questionBonus + bonus, curMistakes: 0 };

      if (!done) return base; // lanjut ke soal berikutnya pada monster yang sama (phase tetap 'battle')

      const defeated = s.defeated.map((d, i) => (i === idx ? true : d));
      const monsterPoints = s.monsterPoints.map((p, i) => (i === idx ? m.weight : p));
      return withWinCheck({ ...base, defeated, monsterPoints, phase: 'playing', activeMonster: null });
    }

    case 'SHOW_RESULT':
      if (s.phase === 'result') return s;
      return { ...s, phase: 'result', status: a.status, winPending: false, activeMonster: null };

    case 'CLEAR_HINT':
      return { ...s, hint: null };
  }
}