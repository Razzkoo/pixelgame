'use client';

/**
 * app/game/page.tsx  —  PAGE 3: Main Gameplay
 * - Memuat game Kaboom.js dengan karakter dari halaman menu.
 * - HUD (poin, serpihan, waktu, HP) memakai aset memori_pack_v2.
 * - Popup Jeda & Kalah memakai gambar popup dari pack (tombol transparan di atas gambar),
 *   dengan fallback panel CSS bila gambar tidak ditemukan.
 * - Menang -> /result (alur lama dipertahankan).
 */

import React, { useState, useCallback, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { CHARACTERS, Character, MemoryFragment, MEMORY_FRAGMENTS } from '@/contexts/GameContext';
import GameHUD from '@/components/GameHUD';
import TouchControls from '@/components/TouchControls';
import type { GameCallbacks, GameResult } from '@/lib/kaboomGame';

const MAX_HP = 5;

// emoji kecil untuk HUD (id lama fox/cat/bunny tetap didukung)
const CHARACTER_EMOJI: Record<string, string> = {
  kai: '🦖', bunny: '🦖', oyen: '🐱', cat: '🐱', fico: '🐹', fox: '🐹',
};

// KaboomCanvas hanya dirender di client
const KaboomCanvas = dynamic(() => import('@/components/KaboomCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center" style={{ background: '#1a1a2e' }}>
      <p className="font-pixel" style={{ fontSize: 10, color: '#5db85b' }}>
        MEMUAT DUNIA MEMORI...
      </p>
    </div>
  ),
});

// ── POPUP BERBASIS GAMBAR ─────────────────────────────────────
function usePopupScale(width: number, max = 3) {
  const [scale, setScale] = useState(2);
  useEffect(() => {
    const update = () =>
      setScale(Math.max(1, Math.min(max, Math.floor((window.innerWidth - 24) / width))));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [width, max]);
  return scale;
}

interface PopupHit {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  onClick: () => void;
}

/** Menampilkan gambar popup (pixel-crisp) + area klik transparan di posisi tombol yang sudah ter-bake. */
function ImagePopup({
  src,
  width,
  height,
  hits,
  fallback,
}: {
  src: string;
  width: number;
  height: number;
  hits: PopupHit[];
  fallback: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  const scale = usePopupScale(width);

  if (failed) return <>{fallback}</>;

  return (
    <div className="relative select-none" style={{ width: width * scale, height: height * scale }}>
      <img
        src={src}
        alt=""
        width={width * scale}
        height={height * scale}
        draggable={false}
        onError={() => setFailed(true)}
        style={{ imageRendering: 'pixelated', display: 'block' }}
      />
      {hits.map((h) => (
        <button
          key={h.label}
          type="button"
          aria-label={h.label}
          onClick={h.onClick}
          className="absolute cursor-pointer bg-transparent transition active:translate-y-0.5 hover:bg-white/10"
          style={{
            left: h.x * scale,
            top: h.y * scale,
            width: h.w * scale,
            height: h.h * scale,
            border: 0,
          }}
        />
      ))}
    </div>
  );
}

// ── HALAMAN ───────────────────────────────────────────────────
function GameContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const characterId = searchParams.get('character') ?? 'fox';

  const character: Character = CHARACTERS.find((c) => c.id === characterId) ?? CHARACTERS[0];

  // ── STATE ─────────────────────────────────────
  const [score, setScore] = useState(0);
  const [collected, setCollected] = useState<MemoryFragment[]>([]);
  const [latestFrag, setLatestFrag] = useState<MemoryFragment | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [hp, setHp] = useState(MAX_HP);
  const [paused, setPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [runId, setRunId] = useState(0); // ganti -> KaboomCanvas dipasang ulang (restart)

  // ── TIMER (berhenti saat jeda / game over) ────
  useEffect(() => {
    if (paused || gameOver) return;
    const id = setInterval(() => setTimeElapsed((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [paused, gameOver, runId]);

  // ── CALLBACK DARI KABOOM ──────────────────────
  const onScoreChange = useCallback((s: number) => setScore(s), []);
  const onMemoryCollect = useCallback((frag: MemoryFragment) => {
    setCollected((prev) => [...prev, frag]);
    setLatestFrag(frag);
  }, []);
  const onHpChange = useCallback((value: number) => setHp(Math.max(0, value)), []);
  const onGameOver = useCallback(() => {
    setGameOver(true);
    setPaused(false);
  }, []);
  const onGameComplete = useCallback(
    (result: GameResult) => {
      setGameOver(true);
      const params = new URLSearchParams({
        score: result.score.toString(),
        fragments: result.collected.length.toString(),
        total: result.total.toString(),
        time: result.timeElapsed.toString(),
        character: character.id,
        ids: result.collected.map((f) => f.id).join(','),
      });
      router.push(`/result?${params.toString()}`);
    },
    [router, character.id]
  );

  const callbacks: GameCallbacks = { onScoreChange, onMemoryCollect, onHpChange, onGameOver, onGameComplete };

  // ── RESTART ───────────────────────────────────
  const restart = useCallback(() => {
    setScore(0);
    setCollected([]);
    setLatestFrag(null);
    setTimeElapsed(0);
    setHp(MAX_HP);
    setGameOver(false);
    setPaused(false);
    setRunId((r) => r + 1);
  }, []);

  const togglePause = useCallback(() => {
    if (!gameOver) setPaused((v) => !v);
  }, [gameOver]);

  // ── PAUSE KEYBOARD ────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') togglePause();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [togglePause]);

  return (
    <div className="relative w-full overflow-hidden" style={{ height: '100svh', background: '#1a1a2e' }}>
      {/* ── GAME CANVAS ── */}
      <div id="game-canvas-wrapper" className="absolute inset-0" style={{ top: 52 /* tinggi HUD */ }}>
        <KaboomCanvas
          key={runId}
          character={character}
          callbacks={callbacks}
          paused={paused}
          topOffset={52}
        />
      </div>

      {/* ── HUD ── */}
      <GameHUD
        score={score}
        fragmentsCollected={collected.length}
        totalFragments={MEMORY_FRAGMENTS.length}
        latestMemory={latestFrag}
        timeElapsed={timeElapsed}
        characterEmoji={CHARACTER_EMOJI[character.id] ?? ''}
        characterName={character.name}
        hp={hp}
        maxHp={MAX_HP}
        onPause={togglePause}
      />

      {/* ── POPUP JEDA ── */}
      {paused && !gameOver && (
        <div className="absolute inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.7)' }}>
          <ImagePopup
            src="/ui/popups/popup_pause.png"
            width={200}
            height={142}
            hits={[
              { x: 32, y: 54, w: 128, h: 24, label: 'Lanjutkan', onClick: () => setPaused(false) },
              { x: 32, y: 86, w: 128, h: 24, label: 'Kembali ke Menu', onClick: () => router.push('/menu') },
            ]}
            fallback={
              <div className="pixel-panel p-8 text-center" style={{ maxWidth: 300 }}>
                <p className="font-pixel mb-6" style={{ fontSize: 14, color: '#FFD700' }}>⏸ JEDA</p>
                <div className="flex flex-col gap-3">
                  <button onClick={() => setPaused(false)} className="btn-pixel" style={{ fontSize: 9 }}>
                    ▶ LANJUTKAN
                  </button>
                  <button onClick={() => router.push('/menu')} className="btn-pixel btn-pixel-red" style={{ fontSize: 9 }}>
                    ← KEMBALI KE MENU
                  </button>
                </div>
              </div>
            }
          />
        </div>
      )}

      {/* ── POPUP KALAH (HP habis) ── */}
      {gameOver && hp <= 0 && (
        <div className="absolute inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.72)' }}>
          <ImagePopup
            src="/ui/popups/popup_kalah.png"
            width={240}
            height={162}
            hits={[
              { x: 20, y: 120, w: 96, h: 24, label: 'Coba Lagi', onClick: restart },
              { x: 124, y: 120, w: 96, h: 24, label: 'Menu', onClick: () => router.push('/menu') },
            ]}
            fallback={
              <div className="pixel-panel p-8 text-center" style={{ maxWidth: 300 }}>
                <p className="font-pixel mb-4" style={{ fontSize: 14, color: '#ff5c7a' }}>HP HABIS!</p>
                <div className="flex flex-col gap-3">
                  <button onClick={restart} className="btn-pixel" style={{ fontSize: 9 }}>COBA LAGI</button>
                  <button onClick={() => router.push('/menu')} className="btn-pixel btn-pixel-red" style={{ fontSize: 9 }}>
                    MENU
                  </button>
                </div>
              </div>
            }
          />
        </div>
      )}

      {/* ── KONTROL SENTUH ── */}
      <TouchControls />
    </div>
  );
}

export default function GamePage() {
  return (
    <Suspense
      fallback={
        <div className="sky-bg flex min-h-screen items-center justify-center">
          <p className="font-pixel" style={{ fontSize: 12, color: '#FFD700' }}>
            MEMUAT...
          </p>
        </div>
      }
    >
      <GameContent />
    </Suspense>
  );
}