'use client';

/**
 * components/GameHUD.tsx
 * React overlay HUD displayed over the Kaboom canvas.
 * Uses lib/assetPath.ts (useResolvedAsset) and lib/gameData.ts (MAX_HP, FRAGMENT_SLOTS)
 * with fallback styling if an image fails to load.
 */

import React, { useEffect, useState } from 'react';
import { MemoryFragment } from '@/contexts/GameContext';
import { useResolvedAsset } from '@/lib/assetPath';
import { FRAGMENT_SLOTS, MAX_HP } from '@/lib/gameData';

interface GameHUDProps {
  score: number;
  fragmentsCollected: number;
  totalFragments?: number;
  latestMemory: MemoryFragment | null;
  timeElapsed: number;
  characterEmoji: string;
  characterName: string;
  /** Darah karakter saat ini (default MAX_HP dari lib/gameData.ts) */
  hp?: number;
  /** Darah maksimum karakter (default MAX_HP dari lib/gameData.ts) */
  maxHp?: number;
  /** Callback opsional untuk membuka popup pause */
  onPause?: () => void;
}

function PixelUiImage({
  file,
  alt,
  fallback,
  className = '',
  style,
}: {
  file: string;
  alt: string;
  fallback: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const resolvedUrl = useResolvedAsset('ui', file);
  const [imgFailed, setImgFailed] = useState(false);

  // Saat masih mencari aset, tampilkan fallback sementara agar tidak berkedip kosong
  if (resolvedUrl === undefined || resolvedUrl === null || imgFailed) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={resolvedUrl}
      alt={alt}
      onError={() => setImgFailed(true)}
      draggable={false}
      className={`select-none object-contain [image-rendering:pixelated] ${className}`}
      style={style}
    />
  );
}

export default function GameHUD({
  score,
  fragmentsCollected,
  totalFragments = FRAGMENT_SLOTS,
  latestMemory,
  timeElapsed,
  characterEmoji,
  characterName,
  hp = MAX_HP,
  maxHp = MAX_HP,
  onPause,
}: GameHUDProps) {
  const [toasts, setToasts] = useState<MemoryFragment[]>([]);

  // Show toast when a new memory is collected
  useEffect(() => {
    if (!latestMemory) return;
    setToasts((prev) => [...prev, latestMemory]);
    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== latestMemory.id));
    }, 3000);
    return () => clearTimeout(timer);
  }, [latestMemory]);

  // Format timer
  const mins = Math.floor(timeElapsed / 60)
    .toString()
    .padStart(2, '0');
  const secs = (timeElapsed % 60).toString().padStart(2, '0');
  const progress =
    totalFragments > 0 ? Math.min(100, (fragmentsCollected / totalFragments) * 100) : 0;

  const safeMaxHp = Math.max(1, maxHp);
  const clampedHp = Math.max(0, Math.min(safeMaxHp, hp));

  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="false">
      {/* ── TOP HUD BAR ── */}
      <div
        className="absolute top-0 right-0 left-0 flex flex-wrap items-center justify-between gap-2 px-3 py-2"
        style={{
          background: 'rgba(10, 15, 28, 0.78)',
          borderBottom: '3px solid #3d8b37',
        }}
      >
        {/* Character info */}
        <div className="flex items-center gap-2">
          <span style={{ fontSize: 18 }}>{characterEmoji}</span>
          <span
            className="font-pixel hidden sm:block"
            style={{ fontSize: 7, color: '#98FB98' }}
          >
            {characterName}
          </span>
        </div>

        {/* Memory progress */}
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1.5">
            <PixelUiImage
              file="icon_gem.png"
              alt="Fragmen Memori"
              className="h-4 w-4"
              style={{ width: 16, height: 16 }}
              fallback={<span style={{ fontSize: 14 }}>💎</span>}
            />
            <span className="font-pixel" style={{ fontSize: 9, color: '#FFD700' }}>
              {fragmentsCollected} / {totalFragments}
            </span>
          </div>
          {/* Progress bar */}
          <div
            style={{
              width: 100,
              height: 6,
              background: '#1a1a2e',
              border: '2px solid #374151',
            }}
          >
            <div
              className="progress-bar"
              style={{ width: `${progress}%`, height: '100%' }}
            />
          </div>
        </div>

        {/* Score */}
        <div className="flex items-center gap-1.5 text-center">
          <PixelUiImage
            file="icon_star.png"
            alt="Poin"
            className="h-3.5 w-3.5"
            style={{ width: 14, height: 14 }}
            fallback={null}
          />
          <div>
            <p className="font-pixel" style={{ fontSize: 7, color: '#9ca3af' }}>
              POIN
            </p>
            <p className="font-pixel" style={{ fontSize: 12, color: '#FFD700' }}>
              {score.toString().padStart(4, '0')}
            </p>
          </div>
        </div>

        {/* Timer */}
        <div className="text-center">
          <p className="font-pixel" style={{ fontSize: 7, color: '#9ca3af' }}>
            WAKTU
          </p>
          <p className="font-pixel" style={{ fontSize: 10, color: '#87CEEB' }}>
            {mins}:{secs}
          </p>
        </div>

        {/* Darah / HP Karakter (Pojok Kanan Atas) + Tombol Pause Opsional */}
        <div className="flex items-center gap-2">
          <div
            className="flex flex-col items-end gap-0.5 border-2 border-amber-400/70 bg-slate-950/85 px-2 py-1"
            aria-label={`Darah ${clampedHp} dari ${safeMaxHp}`}
          >
            <span className="font-pixel" style={{ fontSize: 6, color: '#FCA5A5' }}>
              HP
            </span>
            <div className="flex items-center gap-1">
              {Array.from({ length: safeMaxHp }).map((_, idx) => {
                const heartIndex = idx + 1;
                const heartFile =
                  clampedHp >= heartIndex
                    ? 'heart_full.png'
                    : clampedHp >= heartIndex - 0.5
                    ? 'heart_half.png'
                    : 'heart_empty.png';

                return (
                  <PixelUiImage
                    key={idx}
                    file={heartFile}
                    alt={`Heart ${heartIndex}`}
                    className="h-4 w-4"
                    style={{ width: 16, height: 16 }}
                    fallback={
                      <span style={{ fontSize: 12 }}>
                        {clampedHp >= heartIndex ? '❤️' : '🖤'}
                      </span>
                    }
                  />
                );
              })}
            </div>
          </div>

          {onPause && (
            <button
              type="button"
              onClick={onPause}
              aria-label="Pause Game"
              className="font-pixel pointer-events-auto cursor-pointer border-2 border-amber-300/70 bg-slate-900/90 px-2.5 py-2 text-amber-300 transition hover:bg-slate-800 active:translate-y-0.5"
              style={{ fontSize: 8 }}
            >
              II
            </button>
          )}
        </div>
      </div>

      {/* ── MEMORY TOAST NOTIFICATIONS ── */}
      <div
        className="absolute top-16 right-3 flex flex-col gap-2"
        style={{ maxWidth: 230 }}
      >
        {toasts.map((toast, i) => (
          <div
            key={`${toast.id}-${i}`}
            className="memory-toast relative flex items-center gap-2 overflow-hidden px-3 py-2"
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.92)',
              border: `2px solid ${toast.color}`,
            }}
          >
            <PixelUiImage
              file="icon_gem.png"
              alt=""
              className="h-4 w-4 shrink-0"
              style={{ width: 16, height: 16 }}
              fallback={
                <div
                  style={{
                    width: 10,
                    height: 12,
                    background: toast.color,
                    flexShrink: 0,
                    imageRendering: 'pixelated',
                  }}
                />
              }
            />
            <div>
              <p
                className="font-pixel"
                style={{ fontSize: 7, color: toast.color, marginBottom: 2 }}
              >
                +{toast.points} POIN
              </p>
              <p
                className="font-pixel"
                style={{ fontSize: 6, color: '#fff', lineHeight: 1.6 }}
              >
                &ldquo;{toast.text}&rdquo;
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── KEYBOARD HINT (desktop only, fade after 5s) ── */}
      <KeyboardHint />
    </div>
  );
}

function KeyboardHint() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="font-pixel absolute bottom-16 left-1/2 -translate-x-1/2 transform px-3 py-1 md:bottom-4"
      style={{
        fontSize: 7,
        color: '#87CEEB',
        background: 'rgba(0,0,0,0.65)',
        border: '1px solid #374151',
        whiteSpace: 'nowrap',
      }}
    >
      WASD / ← → Gerak &nbsp;|&nbsp; SPACE Loncat &nbsp;|&nbsp; Klik Kiri Attack
    </div>
  );
}