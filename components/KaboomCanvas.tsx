'use client';

/**
 * components/KaboomCanvas.tsx
 * Memasang game Kaboom.js ke <canvas>.
 * - Kanvas selalu 4:3 (sesuai background 480x360), di-fit & di-tengah di area yang tersedia.
 * - Aman terhadap React StrictMode; callback selalu memakai versi terbaru (ref).
 * - Prop `paused` diteruskan lewat event window "game_set_paused".
 * - Klik kiri mouse pada kanvas = serang (ditangani di lib/kaboomGame.ts). Popup/tombol berada di luar
 *   elemen <canvas>, sehingga kliknya tidak memicu serangan.
 */

import React, { useEffect, useRef } from 'react';
import { Character } from '@/contexts/GameContext';
import type { GameCallbacks } from '@/lib/kaboomGame';
import { EVT } from '@/lib/gameData';

interface KaboomCanvasProps {
  character: Character;
  callbacks: GameCallbacks;
  paused?: boolean;
  className?: string;
  /** tinggi area HUD di atas (px) untuk menghitung ukuran maksimum kanvas */
  topOffset?: number;
}

function setPausedEvent(value: boolean) {
  window.dispatchEvent(new CustomEvent(EVT.setPaused, { detail: value }));
}

export default function KaboomCanvas({
  character,
  callbacks,
  paused = false,
  className = '',
  topOffset = 52,
}: KaboomCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const callbacksRef = useRef<GameCallbacks>(callbacks);
  const pausedRef = useRef(paused);
  const readyRef = useRef(false);

  callbacksRef.current = callbacks;
  pausedRef.current = paused;

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | null = null;
    readyRef.current = false;

    const proxy: GameCallbacks = {
      onMemoryCollect: (f) => callbacksRef.current.onMemoryCollect(f),
      onHpChange: (hp, max) => callbacksRef.current.onHpChange(hp, max),
      onBattleStart: (i) => callbacksRef.current.onBattleStart(i),
      onGameOver: () => callbacksRef.current.onGameOver(),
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
        readyRef.current = true;
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.focus();
        if (pausedRef.current) setPausedEvent(true);
      })
      .catch((err) => console.error('[KaboomCanvas] Gagal memuat modul game:', err));

    return () => {
      cancelled = true;
      readyRef.current = false;
      cleanup?.();
      cleanup = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character.id]);

  useEffect(() => {
    if (readyRef.current) setPausedEvent(paused);
  }, [paused]);

  return (
    <div className="flex h-full w-full items-center justify-center" style={{ background: '#1a1a2e' }}>
      <div
        className={className}
        style={{
          aspectRatio: '4 / 3',
          width: `min(100%, calc((100svh - ${topOffset}px) * 4 / 3))`,
          maxHeight: `calc(100svh - ${topOffset}px)`,
          boxShadow: '0 0 0 3px #3d8b37',
        }}
      >
        <canvas
          ref={canvasRef}
          className="pixel-art"
          style={{ width: '100%', height: '100%', display: 'block', imageRendering: 'pixelated', outline: 'none' } as React.CSSProperties}
          tabIndex={0}
          aria-label="Game canvas - WASD / panah, SPACE lompat, klik kiri serang"
        />
      </div>
    </div>
  );
}