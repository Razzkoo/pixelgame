'use client';

/**
 * components/KaboomCanvas.tsx
 * Memasang game Kaboom.js ke <canvas> yang responsif (desktop, tablet, ponsel portrait & landscape).
 * - Kanvas logis berukuran tetap GAME_VIEW_W x GAME_H; tinggi tampilan = tinggi kontainer, bagian tengah yang terlihat.
 * - Lebar area terlihat dikirim ke Kaboom (EVT.view) dan diperbarui otomatis saat ukuran/orientasi berubah,
 *   jadi tidak perlu memuat ulang game ketika layar diputar.
 * - Kanvas transparan: latar dirender <SunnyLandBackground fit="tile"> di belakangnya.
 * - Aman terhadap React StrictMode; callback selalu versi terbaru (ref); prop `paused` lewat event window.
 */

import React, { useEffect, useRef, useState } from 'react';
import { Character } from '@/contexts/GameContext';
import type { GameCallbacks } from '@/lib/kaboomGame';
import { EVT, GAME_H, GAME_VIEW_W, GAME_W } from '@/lib/gameData';

interface KaboomCanvasProps {
  character: Character;
  callbacks: GameCallbacks;
  paused?: boolean;
  className?: string;
}

function setPausedEvent(value: boolean) {
  window.dispatchEvent(new CustomEvent(EVT.setPaused, { detail: value }));
}

export default function KaboomCanvas({ character, callbacks, paused = false, className = '' }: KaboomCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const callbacksRef = useRef<GameCallbacks>(callbacks);
  const pausedRef = useRef(paused);
  const readyRef = useRef(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState('');

  callbacksRef.current = callbacks;
  pausedRef.current = paused;

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | null = null;
    let observer: ResizeObserver | null = null;
    readyRef.current = false;
    setStatus('loading');

    const proxy: GameCallbacks = {
      onMemoryCollect: (f) => callbacksRef.current.onMemoryCollect(f),
      onHpChange: (hp, max) => callbacksRef.current.onHpChange(hp, max),
      onBattleStart: (i) => callbacksRef.current.onBattleStart(i),
      onGameOver: () => callbacksRef.current.onGameOver(),
    };

    /** lebar area terlihat dalam px logis = lebar kontainer / skala (skala = tinggi kontainer / GAME_H) */
    const visibleW = () => {
      const el = wrapRef.current;
      if (!el || el.clientHeight <= 0) return GAME_W;
      return Math.min(GAME_VIEW_W, (GAME_H * el.clientWidth) / el.clientHeight);
    };

    import('@/lib/kaboomGame')
      .then(async ({ initKaboomGame }) => {
        if (cancelled || !canvasRef.current || !wrapRef.current) return;
        const canvas = canvasRef.current;

        const dispose = await initKaboomGame(canvas, character, proxy, { visibleW: visibleW() });
        if (cancelled) {
          dispose();
          return;
        }
        cleanup = dispose;
        readyRef.current = true;
        setStatus('ready');

        // tinggi kanvas = tinggi kontainer; lebar mengikuti rasio logis, dipusatkan & dipotong oleh kontainer
        canvas.style.height = '100%';
        canvas.style.width = 'auto';
        canvas.style.maxWidth = 'none';
        canvas.style.flexShrink = '0';
        canvas.style.aspectRatio = `${GAME_VIEW_W} / ${GAME_H}`;
        canvas.focus();
        if (pausedRef.current) setPausedEvent(true);

        // perbarui lebar area terlihat saat ukuran / orientasi berubah
        const send = () => window.dispatchEvent(new CustomEvent(EVT.view, { detail: { w: visibleW() } }));
        send();
        observer = new ResizeObserver(send);
        observer.observe(wrapRef.current);
      })
      .catch((err) => {
        console.error('[KaboomCanvas] Gagal memuat modul game:', err);
        if (!cancelled) {
          setErrorMsg(String(err?.message ?? err));
          setStatus('error');
        }
      });

    return () => {
      cancelled = true;
      readyRef.current = false;
      observer?.disconnect();
      cleanup?.();
      cleanup = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character.id]);

  useEffect(() => {
    if (readyRef.current) setPausedEvent(paused);
  }, [paused]);

  return (
    <div ref={wrapRef} className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="pixel-art"
        style={{ height: '100%', display: 'block', imageRendering: 'pixelated', outline: 'none', background: 'transparent', touchAction: 'none' } as React.CSSProperties}
        tabIndex={0}
        aria-label="Game canvas - WASD / panah, SPACE lompat, klik kiri serang, atau kontrol sentuh"
      />
      {status !== 'ready' && (
        <div className="font-pixel pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-center" style={{ fontSize: 9, color: '#fff', textShadow: '1px 1px 0 #000' }}>
          {status === 'loading' ? 'MEMUAT DUNIA MEMORI...' : (
            <>
              <span style={{ color: '#ff9a90' }}>GAME GAGAL DIMUAT</span>
              <span style={{ fontSize: 7, maxWidth: 480, lineHeight: 1.8 }}>{errorMsg} (lihat Console browser)</span>
            </>
          )}
        </div>
      )}
    </div>
  );
}