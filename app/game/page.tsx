'use client';

/**
 * app/game/page.tsx  —  PAGE 3: Main Gameplay (orkestrator)
 *
 * Arsitektur:
 *   lib/gameData.ts        data soal, monster, bobot poin, event window
 *   lib/gameState.ts       reducer state machine: playing | battle | paused | result
 *   lib/kaboomGame.ts      dunia Kaboom (fisika, kontrol, monster, serpihan)  <-> React lewat callback & event
 *   components/QuestionPopup.tsx  soal + kartu (reveal -> tutup -> acak -> pilih)
 *   components/ResultPopup.tsx    rekap poin berbobot + tombol aksi
 *
 * Alur:
 *   1. Serangan (klik kiri / F / tombol pedang) mengenai monster -> Kaboom membekukan dunia, onBattleStart(idx)
 *   2. React: phase 'battle' -> QuestionPopup. Jawaban benar -> soal berikutnya (monster sama) atau monster kalah.
 *      Jawaban salah -> HP-1 (di Kaboom), monster memukul, pemain dikembalikan ke depan monster.
 *   3. Menang HANYA jika semua monster kalah DAN semua serpihan terambil. HP habis -> kalah.
 */

import React, { useCallback, useEffect, useMemo, useReducer, useRef, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { CHARACTERS, Character, MemoryFragment, MEMORY_FRAGMENTS } from '@/contexts/GameContext';
import GameHUD from '@/components/GameHUD';
import TouchControls from '@/components/TouchControls';
import SunnyLandBackground from '@/components/SunnyLandBackground';
import QuestionPopup from '@/components/QuestionPopup';
import ResultPopup from '@/components/ResultPopup';
import type { ResultData } from '@/components/ResultPopup';
import type { GameCallbacks } from '@/lib/kaboomGame';
import { EVT, FRAGMENT_SLOTS, GAME_H, MAX_HP, MIN_VIEW_W, MONSTERS, TOTAL_QUESTIONS, touchBtnSize } from '@/lib/gameData';
import { finalBreakdown, gameReducer, initialState, liveScore, winConditions } from '@/lib/gameState';

/** tinggi bar HUD (px): ringkas di ponsel, lebih tinggi di desktop */
const HUD_HEIGHT_DESKTOP = 52;
const HUD_HEIGHT_COMPACT = 44;
/** lebar layar (px) di bawah ini memakai HUD ringkas & chip objektif kecil */
const COMPACT_BREAKPOINT = 640;

const TOTAL_FRAGMENTS = Math.min(MEMORY_FRAGMENTS.length, FRAGMENT_SLOTS);

// KaboomCanvas hanya dirender di client
const KaboomCanvas = dynamic(() => import('@/components/KaboomCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <p className="font-pixel" style={{ fontSize: 10, color: '#fff', textShadow: '1px 1px 0 #000' }}>MEMUAT DUNIA MEMORI...</p>
    </div>
  ),
});

// ── POPUP JEDA BERBASIS GAMBAR (fallback CSS bila gambar tidak ada) ──
function usePopupScale(width: number, max = 3) {
  const [scale, setScale] = useState(2);
  useEffect(() => {
    const update = () => setScale(Math.max(1, Math.min(max, Math.floor((window.innerWidth - 24) / width))));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [width, max]);
  return scale;
}

function PausePopup({ onResume, onMenu }: { onResume: () => void; onMenu: () => void }) {
  const [failed, setFailed] = useState(false);
  const scale = usePopupScale(200);
  const W = 200;
  const H = 142;

  if (failed) {
    return (
      <div className="pixel-panel p-8 text-center" style={{ maxWidth: 300 }}>
        <p className="font-pixel mb-6" style={{ fontSize: 14, color: '#FFD700' }}>⏸ JEDA</p>
        <div className="flex flex-col gap-3">
          <button onClick={onResume} className="btn-pixel" style={{ fontSize: 9 }}>▶ LANJUTKAN</button>
          <button onClick={onMenu} className="btn-pixel btn-pixel-red" style={{ fontSize: 9 }}>← KEMBALI KE MENU</button>
        </div>
      </div>
    );
  }
  const hit = (x: number, y: number, w: number, h: number, label: string, onClick: () => void) => (
    <button
      key={label} type="button" aria-label={label} onClick={onClick}
      className="absolute cursor-pointer bg-transparent hover:bg-white/10"
      style={{ left: x * scale, top: y * scale, width: w * scale, height: h * scale, border: 0 }}
    />
  );
  return (
    <div className="relative select-none" style={{ width: W * scale, height: H * scale }}>
      <img
        src="/ui/popups/popup_pause.png" alt="" width={W * scale} height={H * scale} draggable={false}
        onError={() => setFailed(true)} style={{ imageRendering: 'pixelated', display: 'block' }}
      />
      {hit(32, 54, 128, 24, 'Lanjutkan', onResume)}
      {hit(32, 86, 128, 24, 'Kembali ke Menu', onMenu)}
    </div>
  );
}

// ── HALAMAN ───────────────────────────────────────────────────
function GameContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const characterId = searchParams.get('character') ?? 'fox';
  const character: Character = CHARACTERS.find((c) => c.id === characterId) ?? CHARACTERS[0];

  const [state, dispatch] = useReducer(gameReducer, TOTAL_FRAGMENTS, initialState);
  const [latestFrag, setLatestFrag] = useState<MemoryFragment | null>(null);
  const [battleNo, setBattleNo] = useState(0); // berubah tiap pertarungan -> popup soal di-reset
  const [runId, setRunId] = useState(0); // berubah -> KaboomCanvas dipasang ulang (restart)

  const { phase } = state;

  // ── UKURAN LAYAR & AREA GAME (responsif) ──────
  const [vw, setVw] = useState(1280);
  useEffect(() => {
    const on = () => setVw(window.innerWidth);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const compact = vw < COMPACT_BREAKPOINT;
  const hudH = compact ? HUD_HEIGHT_COMPACT : HUD_HEIGHT_DESKTOP;

  const areaRef = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const measure = () => setArea({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ── TATA LETAK STAGE ──────────────────────────
  // Layar sentuh (ponsel) portrait: panel kontrol di dasar; stage (4:3) menempel di atas panel dan SELEBAR layar
  // (skala = lebar area / MIN_VIEW_W, jadi satu ruang penuh terlihat tanpa menyusut); sisa tinggi di atas = langit.
  // Landscape / desktop: stage mengisi seluruh area (kontrol sentuh melayang di atas kanvas).
  const showTouch = vw < 768;
  const portrait = area.h > area.w;
  const controlsH = showTouch && portrait ? touchBtnSize(vw) * 2 + 32 : 0;
  const availH = Math.max(0, area.h - controlsH);
  const stageScale = area.h > 0 && area.w > 0 ? Math.min(area.w / MIN_VIEW_W, availH / GAME_H) : 1;
  const stageH = availH > 0 ? Math.min(availH, Math.round(GAME_H * stageScale)) : 0;
  const stageTop = availH - stageH; // langit di atas stage (portrait)

  // ── TIMER (hanya saat 'playing') ──────────────
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(id);
  }, [phase]);

  // ── SYARAT MENANG TERPENUHI -> tunggu animasi lalu tampilkan hasil ──
  useEffect(() => {
    if (!state.winPending || phase !== 'playing') return;
    const t = setTimeout(() => dispatch({ type: 'SHOW_RESULT', status: 'win' }), 1400);
    return () => clearTimeout(t);
  }, [state.winPending, phase]);

  // ── PETUNJUK SEMENTARA ────────────────────────
  useEffect(() => {
    if (!state.hint) return;
    const t = setTimeout(() => dispatch({ type: 'CLEAR_HINT' }), 4500);
    return () => clearTimeout(t);
  }, [state.hint]);

  // ── CALLBACK DARI KABOOM (stabil) ─────────────
  const callbacks: GameCallbacks = useMemo(
    () => ({
      onMemoryCollect: (frag) => {
        setLatestFrag(frag);
        dispatch({ type: 'COLLECT', frag });
      },
      onHpChange: (hp) => dispatch({ type: 'HP', hp }),
      onBattleStart: (idx) => {
        setBattleNo((n) => n + 1);
        dispatch({ type: 'BATTLE_START', idx });
      },
      onGameOver: () => dispatch({ type: 'SHOW_RESULT', status: 'lose' }),
    }),
    []
  );

  // ── JAWABAN SOAL ──────────────────────────────
  const handleAnswered = useCallback(
    (correct: boolean, ms: number) => {
      const idx = state.activeMonster;
      if (idx === null) return;
      const defeated = correct && state.solved[idx] + 1 >= MONSTERS[idx].questions.length;
      dispatch({ type: 'ANSWER', correct, ms });
      // beri tahu Kaboom: lanjutkan dunia + animasi (monster kalah / serangan balasan)
      window.dispatchEvent(new CustomEvent(EVT.battleAnswer, { detail: { idx, correct, defeated } }));
    },
    [state.activeMonster, state.solved]
  );

  // ── JEDA / RESTART / NAVIGASI ─────────────────
  const togglePause = useCallback(() => {
    dispatch({ type: phase === 'paused' ? 'RESUME' : 'PAUSE' });
  }, [phase]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') togglePause();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [togglePause]);

  const restart = useCallback(() => {
    dispatch({ type: 'RESET', totalFragments: TOTAL_FRAGMENTS });
    setLatestFrag(null);
    setRunId((r) => r + 1);
  }, []);

  // ── DATA HASIL ────────────────────────────────
  const result: ResultData | null = useMemo(() => {
    if (phase !== 'result' || !state.status) return null;
    const cond = winConditions(state);
    return {
      status: state.status,
      breakdown: finalBreakdown(state, state.status),
      monstersDefeated: state.defeated.filter(Boolean).length,
      totalMonsters: MONSTERS.length,
      fragments: state.collected.length,
      totalFragments: TOTAL_FRAGMENTS,
      hp: state.hp,
      maxHp: MAX_HP,
      timeSec: state.elapsed,
      mistakes: state.mistakes,
      conditions: cond,
    };
  }, [phase, state]);

  // ── SOAL AKTIF ────────────────────────────────
  const activeIdx = state.activeMonster;
  const activeMonster = activeIdx !== null ? MONSTERS[activeIdx] : null;
  const activeQuestion = activeMonster && activeIdx !== null ? activeMonster.questions[state.solved[activeIdx]] : null;

  const monstersDefeated = state.defeated.filter(Boolean).length;

  return (
    <div className="relative w-full overflow-hidden" style={{ height: '100svh', background: '#1a1a2e' }}>
      {/* ── AREA GAME ── */}
      <div ref={areaRef} id="game-canvas-wrapper" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: hudH, overflow: 'hidden' }}>
        {/* latar STATIS (tidak ikut bergerak saat karakter berjalan): langit + awan/burung bergerak sendiri.
            Gambar latar menempel di dasar stage; ruang di atasnya (portrait) diisi warna langit. */}
        {stageH > 0 && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: availH, overflow: 'hidden', zIndex: 0 }}>
            <SunnyLandBackground variant="game" fit="tile" tileHeight={stageH} animateAtmosphere />
          </div>
        )}

        {/* panel kontrol (portrait ponsel): tanah yang menyambung dengan stage */}
        {controlsH > 0 && (
          <div
            style={{
              position: 'absolute', left: 0, right: 0, top: availH, bottom: 0,
              background: 'linear-gradient(#6d4c3d 0%, #5a4033 45%, #3f2d24 100%)',
              borderTop: '3px solid #3d8b37',
              zIndex: 0,
            }}
          />
        )}

        {/* kanvas Kaboom transparan, menempel di dasar area di atas panel */}
        {stageH > 0 && (
          <div style={{ position: 'absolute', left: 0, right: 0, top: stageTop, height: stageH, zIndex: 1 }}>
            <KaboomCanvas
              key={runId}
              character={character}
              callbacks={callbacks}
              paused={phase === 'paused' || phase === 'result'}
            />
          </div>
        )}

        {/* kontrol sentuh: di dasar area (di panel bawah saat portrait, melayang di atas kanvas saat landscape) */}
        <TouchControls active={phase === 'playing'} />
      </div>

      {/* ── HUD ── */}
      <GameHUD
        score={liveScore(state)}
        fragmentsCollected={state.collected.length}
        totalFragments={TOTAL_FRAGMENTS}
        latestMemory={latestFrag}
        timeElapsed={state.elapsed}
        characterEmoji=""
        characterName={character.name}
        hp={state.hp}
        maxHp={MAX_HP}
        onPause={phase === 'playing' || phase === 'paused' ? togglePause : undefined}
        compact={compact}
        height={hudH}
      />

      {/* ── OBJEKTIF ── */}
      <div className="font-pixel pointer-events-none absolute z-30 flex flex-col gap-1" style={{ top: hudH + 6, left: 6, fontSize: compact ? 6 : 7 }}>
        <span style={{ background: 'rgba(0,0,0,0.65)', color: '#ffd600', padding: '3px 6px', border: '1px solid #374151' }}>
          MONSTER {monstersDefeated}/{MONSTERS.length} · SOAL {state.solved.reduce((a, b) => a + b, 0)}/{TOTAL_QUESTIONS}
        </span>
        <span style={{ background: 'rgba(0,0,0,0.65)', color: '#87ceeb', padding: '3px 6px', border: '1px solid #374151' }}>
          SERPIHAN {state.collected.length}/{TOTAL_FRAGMENTS}
        </span>
      </div>

      {state.hint && (
        <div
          className="font-pixel pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 text-center"
          style={{ top: hudH + (compact ? 48 : 52), fontSize: compact ? 7 : 8, color: '#fff', background: 'rgba(20,26,46,0.92)', border: '2px solid #ffd600', padding: '6px 10px', maxWidth: '90%', lineHeight: 1.7 }}
          role="status"
        >
          {state.hint}
        </div>
      )}

      {/* ── POPUP SOAL ── */}
      {phase === 'battle' && activeMonster && activeQuestion && activeIdx !== null && (
        <QuestionPopup
          key={`${battleNo}-${activeIdx}-${state.solved[activeIdx]}`}
          monster={activeMonster}
          question={activeQuestion}
          questionNo={state.solved[activeIdx] + 1}
          questionTotal={activeMonster.questions.length}
          hp={state.hp}
          maxHp={MAX_HP}
          onAnswered={handleAnswered}
        />
      )}

      {/* ── POPUP JEDA ── */}
      {phase === 'paused' && (
        <div className="absolute inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <PausePopup onResume={() => dispatch({ type: 'RESUME' })} onMenu={() => router.push('/menu')} />
        </div>
      )}

      {/* ── POPUP HASIL / REKAP POIN ── */}
      {result && (
        <ResultPopup
          data={result}
          onRestart={restart}
          onPickCharacter={() => router.push('/menu')}
          onHome={() => router.push('/')}
        />
      )}

    </div>
  );
}

export default function GamePage() {
  return (
    <Suspense
      fallback={
        <div className="sky-bg flex min-h-screen items-center justify-center">
          <p className="font-pixel" style={{ fontSize: 12, color: '#FFD700' }}>MEMUAT...</p>
        </div>
      }
    >
      <GameContent />
    </Suspense>
  );
}