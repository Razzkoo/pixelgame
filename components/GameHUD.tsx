'use client';

/**
 * components/GameHUD.tsx
 * HUD overlay di atas kanvas Kaboom. RESPONSIF:
 *  - compact (ponsel): satu baris, tanpa wrap -> [jeda] [serpihan] [poin] [waktu] [HP]
 *  - desktop: karakter, serpihan + bar, poin, waktu, HP, tombol jeda.
 * Tinggi bar = prop `height` (harus sama dengan offset area game di page.tsx).
 * Memakai aset memori_pack_v2 dengan fallback bila gambar gagal dimuat.
 */

import React, { useEffect, useState } from 'react';
import { MemoryFragment } from '@/contexts/GameContext';

interface GameHUDProps {
  score: number;
  fragmentsCollected: number;
  totalFragments: number;
  latestMemory: MemoryFragment | null;
  timeElapsed: number;
  /** dipertahankan demi kompatibilitas; kosongkan agar tidak ada emoji */
  characterEmoji?: string;
  characterName: string;
  hp?: number;
  maxHp?: number;
  onPause?: () => void;
  /** tampilan ringkas satu baris untuk layar sempit */
  compact?: boolean;
  /** tinggi bar HUD (px) */
  height?: number;
}

function PixelUiImage({ src, alt, fallback, style }: { src: string; alt: string; fallback: React.ReactNode; style?: React.CSSProperties }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      draggable={false}
      className="select-none object-contain [image-rendering:pixelated]"
      style={style}
    />
  );
}

export default function GameHUD({
  score,
  fragmentsCollected,
  totalFragments,
  latestMemory,
  timeElapsed,
  characterEmoji,
  characterName,
  hp = 5,
  maxHp = 5,
  onPause,
  compact = false,
  height = 52,
}: GameHUDProps) {
  const [toasts, setToasts] = useState<MemoryFragment[]>([]);

  useEffect(() => {
    if (!latestMemory) return;
    setToasts((prev) => [...prev, latestMemory]);
    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== latestMemory.id));
    }, 3000);
    return () => clearTimeout(timer);
  }, [latestMemory]);

  const mins = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
  const secs = (timeElapsed % 60).toString().padStart(2, '0');
  const progress = totalFragments > 0 ? Math.min(100, (fragmentsCollected / totalFragments) * 100) : 0;
  const safeMaxHp = Math.max(1, maxHp);
  const clampedHp = Math.max(0, Math.min(safeMaxHp, hp));

  const labelSize = compact ? 6 : 7;
  const heartSize = compact ? 12 : 16;
  const iconSize = compact ? 12 : 16;

  const gems = (
    <div className="flex flex-col items-center" style={{ gap: 2, flexShrink: 0 }}>
      <div className="flex items-center" style={{ gap: 4 }}>
        <PixelUiImage src="/ui/elements/icon_gem.png" alt="Serpihan" style={{ width: iconSize, height: iconSize }} fallback={<span style={{ fontSize: iconSize - 2 }}>💎</span>} />
        <span className="font-pixel" style={{ fontSize: compact ? 8 : 9, color: '#FFD700' }}>
          {fragmentsCollected}/{totalFragments}
        </span>
      </div>
      <div style={{ width: compact ? 52 : 100, height: compact ? 4 : 6, background: '#1a1a2e', border: '2px solid #374151' }}>
        <div className="progress-bar" style={{ width: `${progress}%`, height: '100%' }} />
      </div>
    </div>
  );

  const scoreBox = (
    <div className="flex items-center" style={{ gap: 4, flexShrink: 0 }}>
      <PixelUiImage src="/ui/elements/icon_star.png" alt="Poin" style={{ width: compact ? 12 : 14, height: compact ? 12 : 14 }} fallback={null} />
      <div className="text-center">
        <p className="font-pixel" style={{ fontSize: labelSize, color: '#9ca3af' }}>POIN</p>
        <p className="font-pixel" style={{ fontSize: compact ? 10 : 12, color: '#FFD700' }}>{score.toString().padStart(4, '0')}</p>
      </div>
    </div>
  );

  const timeBox = (
    <div className="text-center" style={{ flexShrink: 0 }}>
      <p className="font-pixel" style={{ fontSize: labelSize, color: '#9ca3af' }}>WAKTU</p>
      <p className="font-pixel" style={{ fontSize: compact ? 9 : 10, color: '#87CEEB' }}>{mins}:{secs}</p>
    </div>
  );

  const hearts = (
    <div
      className="flex flex-col items-end"
      style={{ flexShrink: 0, gap: 1, padding: compact ? '2px 4px' : '4px 8px', border: '2px solid rgba(251,191,36,0.7)', background: 'rgba(2,6,23,0.85)' }}
      aria-label={`Darah ${clampedHp} dari ${safeMaxHp}`}
    >
      {!compact && <span className="font-pixel" style={{ fontSize: 6, color: '#FCA5A5' }}>HP</span>}
      <div className="flex items-center" style={{ gap: compact ? 1 : 4 }}>
        {Array.from({ length: safeMaxHp }).map((_, idx) => {
          const n = idx + 1;
          const src = clampedHp >= n ? '/ui/elements/heart_full.png' : clampedHp >= n - 0.5 ? '/ui/elements/heart_half.png' : '/ui/elements/heart_empty.png';
          return (
            <PixelUiImage
              key={idx}
              src={src}
              alt={`Heart ${n}`}
              style={{ width: heartSize, height: heartSize }}
              fallback={<span style={{ fontSize: heartSize - 2 }}>{clampedHp >= n ? '❤' : '♡'}</span>}
            />
          );
        })}
      </div>
    </div>
  );

  const pauseBtn = onPause && (
    <button
      type="button"
      onClick={onPause}
      aria-label="Pause Game"
      className="font-pixel pointer-events-auto cursor-pointer"
      style={{
        flexShrink: 0, fontSize: 8, width: compact ? 26 : 30, height: compact ? 26 : 30, color: '#fcd34d',
        border: '2px solid rgba(252,211,77,0.7)', background: 'rgba(15,23,42,0.9)', padding: 0,
      }}
    >
      II
    </button>
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {/* ── BAR HUD ── */}
      <div
        className="absolute top-0 right-0 left-0 flex items-center justify-between"
        style={{
          height,
          padding: compact ? '0 6px' : '0 12px',
          gap: compact ? 4 : 8,
          flexWrap: 'nowrap',
          overflow: 'hidden',
          background: 'rgba(10, 15, 28, 0.85)',
          borderBottom: '3px solid #3d8b37',
        }}
      >
        {compact ? (
          <>
            {pauseBtn}
            {gems}
            {scoreBox}
            {timeBox}
            {hearts}
          </>
        ) : (
          <>
            <div className="flex items-center" style={{ gap: 8, minWidth: 0 }}>
              {characterEmoji ? <span style={{ fontSize: 18 }}>{characterEmoji}</span> : null}
              <span className="font-pixel hidden sm:block" style={{ fontSize: 7, color: '#98FB98' }}>{characterName}</span>
            </div>
            {gems}
            {scoreBox}
            {timeBox}
            <div className="flex items-center" style={{ gap: 8 }}>
              {hearts}
              {pauseBtn}
            </div>
          </>
        )}
      </div>

      {/* ── TOAST MEMORI ── */}
      <div className="absolute flex flex-col" style={{ top: height + 8, right: 8, gap: 8, maxWidth: compact ? 180 : 230 }}>
        {toasts.map((toast, i) => (
          <div
            key={`${toast.id}-${i}`}
            className="memory-toast relative flex items-center overflow-hidden"
            style={{ gap: 8, padding: compact ? '6px 8px' : '8px 12px', backgroundColor: 'rgba(15, 23, 42, 0.92)', border: `2px solid ${toast.color}` }}
          >
            <PixelUiImage
              src="/ui/elements/icon_gem.png"
              alt=""
              style={{ width: 16, height: 16, flexShrink: 0 }}
              fallback={<div style={{ width: 10, height: 12, background: toast.color, flexShrink: 0 }} />}
            />
            <div>
              <p className="font-pixel" style={{ fontSize: compact ? 6 : 7, color: toast.color, marginBottom: 2 }}>+{toast.points} POIN</p>
              <p className="font-pixel" style={{ fontSize: compact ? 5 : 6, color: '#fff', lineHeight: 1.6 }}>&ldquo;{toast.text}&rdquo;</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── PETUNJUK KEYBOARD (hanya desktop, hilang setelah 5 dtk) ── */}
      {!compact && <KeyboardHint />}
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
      className="font-pixel absolute left-1/2 hidden -translate-x-1/2 transform md:block"
      style={{ bottom: 16, fontSize: 7, color: '#87CEEB', background: 'rgba(0,0,0,0.65)', border: '1px solid #374151', whiteSpace: 'nowrap', padding: '4px 12px' }}
    >
      WASD / ← → Gerak &nbsp; SPACE Loncat &nbsp; KLIK KIRI Serang
    </div>
  );
}