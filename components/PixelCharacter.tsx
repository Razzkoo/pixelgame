'use client';

/**
 * PixelCharacter.tsx
 * Renders a single animated frame from memori_pack_v2 sprite sheets
 * with automatic frame count detection, dual-path fallback, and CSS pixel-grid fallback.
 */

import React, { useEffect, useState } from 'react';
import { Character } from '@/contexts/GameContext';

export type CharacterFacing = 'front' | 'side';

interface PixelCharacterProps {
  character: Character;
  /** Scale multiplier (default 1 = 48px; gunakan 3.5 - 4 untuk kartu menu) */
  scale?: number;
  /** Animation state */
  animate?: 'idle' | 'run' | 'jump';
  /** Arah hadap sprite: 'front' (menu/idle) atau 'side' (jalan/lompat) */
  facing?: CharacterFacing;
  className?: string;
}

interface CharacterSpriteSet {
  frontPaths: string[];
  sidePaths: string[];
  defaultFrames: number;
  fallbackKind: 'fox' | 'cat' | 'bunny';
}

const SPRITE_MAP: Record<string, CharacterSpriteSet> = {
  fico: {
    frontPaths: [
      '/sprites/characters/fico_capybara_front_sheet.png',
      '/sprites/fico_capybara_front_sheet.png',
    ],
    sidePaths: [
      '/sprites/characters/fico_capybara_side_sheet.png',
      '/sprites/fico_capybara_side_sheet.png',
    ],
    defaultFrames: 8,
    fallbackKind: 'fox',
  },
  oyen: {
    frontPaths: [
      '/sprites/characters/oyen_cat_front_sheet.png',
      '/sprites/oyen_cat_front_sheet.png',
    ],
    sidePaths: [
      '/sprites/characters/oyen_cat_side_sheet.png',
      '/sprites/oyen_cat_side_sheet.png',
    ],
    defaultFrames: 8,
    fallbackKind: 'cat',
  },
  kai: {
    frontPaths: [
      '/sprites/characters/kai_dino_front_sheet.png',
      '/sprites/kai_dino_front_sheet.png',
    ],
    sidePaths: [
      '/sprites/characters/kai_dino_side_sheet.png',
      '/sprites/kai_dino_side_sheet.png',
    ],
    defaultFrames: 8,
    fallbackKind: 'bunny',
  },
  // Alias kompatibilitas
  fox: {
    frontPaths: [
      '/sprites/characters/fico_capybara_front_sheet.png',
      '/sprites/fico_capybara_front_sheet.png',
    ],
    sidePaths: [
      '/sprites/characters/fico_capybara_side_sheet.png',
      '/sprites/fico_capybara_side_sheet.png',
    ],
    defaultFrames: 8,
    fallbackKind: 'fox',
  },
  cat: {
    frontPaths: [
      '/sprites/characters/oyen_cat_front_sheet.png',
      '/sprites/oyen_cat_front_sheet.png',
    ],
    sidePaths: [
      '/sprites/characters/oyen_cat_side_sheet.png',
      '/sprites/oyen_cat_side_sheet.png',
    ],
    defaultFrames: 8,
    fallbackKind: 'cat',
  },
  bunny: {
    frontPaths: [
      '/sprites/characters/kai_dino_front_sheet.png',
      '/sprites/kai_dino_front_sheet.png',
    ],
    sidePaths: [
      '/sprites/characters/kai_dino_side_sheet.png',
      '/sprites/kai_dino_side_sheet.png',
    ],
    defaultFrames: 8,
    fallbackKind: 'bunny',
  },
};

export default function PixelCharacter({
  character,
  scale = 1,
  animate = 'idle',
  facing,
  className = '',
}: PixelCharacterProps) {
  const entry = SPRITE_MAP[character.id] ?? SPRITE_MAP.fico;
  const resolvedFacing: CharacterFacing =
    facing ?? (animate === 'idle' ? 'front' : 'side');
  const candidatePaths =
    resolvedFacing === 'front' ? entry.frontPaths : entry.sidePaths;

  const [pathIndex, setPathIndex] = useState(0);
  const [frameCount, setFrameCount] = useState(entry.defaultFrames);
  const [frameIndex, setFrameIndex] = useState(0);

  // Reset jika karakter atau arah hadap berubah
  useEffect(() => {
    setPathIndex(0);
    setFrameCount(entry.defaultFrames);
    setFrameIndex(0);
  }, [character.id, resolvedFacing, entry.defaultFrames]);

  const allPathsFailed = pathIndex >= candidatePaths.length;
  const activeSrc = !allPathsFailed ? candidatePaths[pathIndex] : '';
  const size = Math.round(48 * scale);

  useEffect(() => {
    if (allPathsFailed || frameCount <= 1) return;

    const intervalMs = animate === 'run' ? 110 : animate === 'idle' ? 220 : 160;
    const timer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frameCount);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [animate, frameCount, allPathsFailed]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      const detectedFrames = Math.max(
        1,
        Math.round(img.naturalWidth / img.naturalHeight)
      );
      setFrameCount(detectedFrames);
    }
  };

  const handleImageError = () => {
    setPathIndex((prev) => prev + 1);
  };

  return (
    <div
      className={`relative inline-block overflow-hidden select-none ${className}`}
      style={{
        width: size,
        height: size,
        imageRendering: 'pixelated',
      }}
    >
      {!allPathsFailed ? (
        <img
          key={activeSrc}
          src={activeSrc}
          alt={character.name ?? character.id}
          onLoad={handleImageLoad}
          onError={handleImageError}
          draggable={false}
          className="pointer-events-none block max-w-none [image-rendering:pixelated]"
          style={{
            width: `${frameCount * 100}%`,
            height: '100%',
            transform: `translate3d(-${(frameIndex / frameCount) * 100}%, 0, 0)`,
          }}
        />
      ) : entry.fallbackKind === 'cat' ? (
        <CatSprite
          color={character.color}
          accent={character.accentColor}
          scale={scale}
        />
      ) : entry.fallbackKind === 'bunny' ? (
        <BunnySprite
          color={character.color}
          accent={character.accentColor}
          scale={scale}
        />
      ) : (
        <FoxSprite
          color={character.color}
          accent={character.accentColor}
          scale={scale}
        />
      )}
    </div>
  );
}

// ── SHARED HELPERS ───────────────────────────
const PX = (n: number, scale: number) => n * scale;
const cell = (
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  scale: number
): React.CSSProperties => ({
  position: 'absolute',
  left: PX(x, scale),
  top: PX(y, scale),
  width: PX(w, scale),
  height: PX(h, scale),
  background: color,
  imageRendering: 'pixelated',
});

// ── FOX SPRITE (Fallback) ────────────────────
function FoxSprite({
  color,
  accent,
  scale,
}: {
  color: string;
  accent: string;
  scale: number;
}) {
  const s = scale;
  const dark = '#8B3A0F';
  const white = '#FFF5E0';
  return (
    <div style={{ position: 'relative', width: PX(48, s), height: PX(48, s) }}>
      <div style={cell(8, 4, 8, 10, color, s)} />
      <div style={cell(32, 4, 8, 10, color, s)} />
      <div style={cell(10, 6, 4, 6, accent, s)} />
      <div style={cell(34, 6, 4, 6, accent, s)} />
      <div style={cell(8, 12, 32, 20, color, s)} />
      <div style={cell(14, 24, 20, 8, white, s)} />
      <div style={cell(14, 16, 6, 6, dark, s)} />
      <div style={cell(28, 16, 6, 6, dark, s)} />
      <div style={cell(16, 17, 2, 2, white, s)} />
      <div style={cell(30, 17, 2, 2, white, s)} />
      <div style={cell(22, 26, 4, 3, dark, s)} />
      <div style={cell(10, 32, 28, 14, color, s)} />
      <div style={cell(36, 28, 8, 18, color, s)} />
      <div style={cell(37, 36, 7, 10, white, s)} />
      <div style={cell(12, 44, 8, 4, dark, s)} />
      <div style={cell(28, 44, 8, 4, dark, s)} />
      <div style={cell(16, 34, 16, 8, white, s)} />
    </div>
  );
}

// ── CAT SPRITE (Fallback) ────────────────────
function CatSprite({
  color,
  accent,
  scale,
}: {
  color: string;
  accent: string;
  scale: number;
}) {
  const s = scale;
  const dark = '#3A1A5A';
  const white = '#F0E0FF';
  return (
    <div style={{ position: 'relative', width: PX(48, s), height: PX(48, s) }}>
      <div style={cell(10, 2, 6, 12, color, s)} />
      <div style={cell(32, 2, 6, 12, color, s)} />
      <div style={cell(11, 4, 4, 7, accent, s)} />
      <div style={cell(33, 4, 4, 7, accent, s)} />
      <div style={cell(6, 12, 36, 18, color, s)} />
      <div style={cell(8, 20, 10, 8, white, s)} />
      <div style={cell(30, 20, 10, 8, white, s)} />
      <div style={cell(13, 15, 8, 8, dark, s)} />
      <div style={cell(27, 15, 8, 8, dark, s)} />
      <div style={cell(15, 17, 4, 4, '#00FFAA', s)} />
      <div style={cell(29, 17, 4, 4, '#00FFAA', s)} />
      <div style={cell(14, 16, 2, 2, white, s)} />
      <div style={cell(28, 16, 2, 2, white, s)} />
      <div style={cell(22, 24, 4, 3, '#FF69B4', s)} />
      <div style={cell(4, 24, 10, 1, dark, s)} />
      <div style={cell(34, 24, 10, 1, dark, s)} />
      <div style={cell(8, 30, 32, 14, color, s)} />
      <div style={cell(14, 32, 20, 10, white, s)} />
      <div style={cell(0, 32, 10, 6, color, s)} />
      <div style={cell(0, 36, 8, 4, accent, s)} />
      <div style={cell(10, 42, 8, 4, dark, s)} />
      <div style={cell(30, 42, 8, 4, dark, s)} />
    </div>
  );
}

// ── BUNNY SPRITE (Fallback) ──────────────────
function BunnySprite({
  color,
  accent,
  scale,
}: {
  color: string;
  accent: string;
  scale: number;
}) {
  const s = scale;
  const dark = '#2a4a2a';
  const white = '#F0FFF0';
  const pink = '#FFB6C1';
  return (
    <div style={{ position: 'relative', width: PX(48, s), height: PX(48, s) }}>
      <div style={cell(13, 0, 7, 20, color, s)} />
      <div style={cell(28, 0, 7, 20, color, s)} />
      <div style={cell(14, 2, 5, 15, pink, s)} />
      <div style={cell(29, 2, 5, 15, pink, s)} />
      <div style={cell(8, 16, 32, 20, color, s)} />
      <div style={cell(8, 24, 10, 8, pink, s)} />
      <div style={cell(30, 24, 10, 8, pink, s)} />
      <div style={cell(14, 20, 6, 6, dark, s)} />
      <div style={cell(28, 20, 6, 6, dark, s)} />
      <div style={cell(16, 21, 2, 2, white, s)} />
      <div style={cell(30, 21, 2, 2, white, s)} />
      <div style={cell(22, 28, 4, 3, pink, s)} />
      <div style={cell(8, 34, 32, 12, color, s)} />
      <div style={cell(13, 35, 22, 10, white, s)} />
      <div style={cell(36, 32, 10, 10, white, s)} />
      <div style={cell(10, 44, 10, 4, accent, s)} />
      <div style={cell(28, 44, 10, 4, accent, s)} />
    </div>
  );
}