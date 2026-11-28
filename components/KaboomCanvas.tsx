'use client';

/**
 * components/KaboomCanvas.tsx
 * Memasang game Kaboom.js ke <canvas>.
 * - Kanvas selalu berukuran 4:3 (sesuai background 480x360), di-fit & di-tengah pada area yang tersedia.
 * - Aman terhadap React StrictMode (init ganda dibatalkan).
 * - Callback selalu memakai versi terbaru (ref) tanpa me-restart game.
 * - Prop `paused` diteruskan lewat event window "game_set_paused".
 */

import React, { useEffect, useRef } from 'react';
import { Character } from '@/contexts/GameContext';
import type { GameCallbacks } from '@/lib/kaboomGame';

interface KaboomCanvasProps {
  character: Character;
  callbacks: GameCallbacks;
  paused?: boolean;
  className?: string;
  /** tinggi area yang dipakai HUD di atas (px) - dipakai untuk menghitung ukuran maksimum kanvas */
  topOffset?: number;
}

function setPausedEvent(value: boolean) {
  window.dispatchEvent(new CustomEvent('game_set_paused', { detail: value }));
}

export default function KaboomCanvas({
  character,
  callbacks,
  paused = false,
  className = '',
  topOffset = 42,
}: KaboomCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const callbacksRef = useRef<GameCallbacks>(callbacks);
  const pausedRef = useRef(paused);

  callbacksRef.current = callbacks;
  pausedRef.current = paused;

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | null = null;

    const proxy: GameCallbacks = {
      onScoreChange: (s) => callbacksRef.current.onScoreChange(s),
      onMemoryCollect: (f) => callbacksRef.current.onMemoryCollect(f),
      onGameComplete: (r) => callbacksRef.current.onGameComplete(r),
      onHpChange: (hp, max) => callbacksRef.current.onHpChange?.(hp, max),
      onGameOver: (r) => callbacksRef.current.onGameOver?.(r),
    };

    import('@/lib/kaboomGame')
      .then(async ({ initKaboomGame }) => {
        if (cancelled || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const dispose = await initKaboomGame(canvas, character, proxy);
        if (cancelled) {
          dispose();
          return;
        }
        cleanup = dispose;
        // Kaboom menulis ukuran piksel pada style; kembalikan ke 100% agar mengikuti wrapper CSS 4:3
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.focus();
        if (pausedRef.current) setPausedEvent(true);
      })
      .catch((err) => {
        console.error('[KaboomCanvas] Gagal memuat modul game:', err);
      });

    return () => {
      cancelled = true;
      if (cleanup) {
        cleanup();
        cleanup = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character.id]);

  useEffect(() => {
    setPausedEvent(paused);
  }, [paused]);

  return (
    <div className="flex h-full w-full items-center justify-center" style={{ background: '#1a1a2e' }}>
      <div
        className={className}
        style={{
          aspectRatio: '4 / 3',
          // lebar = min(lebar layar, tinggi tersedia * 4/3) -> kanvas tidak pernah terpotong / menciut
          width: `min(100%, calc((100svh - ${topOffset}px) * 4 / 3))`,
          maxHeight: `calc(100svh - ${topOffset}px)`,
          boxShadow: '0 0 0 3px #3d8b37',
        }}
      >
        <canvas
          ref={canvasRef}
          className="pixel-art"
          style={
            {
              width: '100%',
              height: '100%',
              display: 'block',
              imageRendering: 'pixelated',
              outline: 'none',
            } as React.CSSProperties
          }
          tabIndex={0}
          aria-label="Game canvas - panah / WASD, SPACE lompat, F serang, atau kontrol sentuh"
        />
      </div>
    </div>
  );
}