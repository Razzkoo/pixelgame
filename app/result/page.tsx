'use client';

/**
 * app/result/page.tsx  —  PAGE 4: Result Screen
 * Displays final score, collected memory fragments, and navigation options.
 * Uses updated SunnyLandBackground, PixelCharacter, and memori_pack_v2 UI elements
 * with fallback rendering if an asset fails to load.
 */

import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import SunnyLandBackground from '@/components/SunnyLandBackground';
import PixelCharacter from '@/components/PixelCharacter';
import { CHARACTERS, MEMORY_FRAGMENTS, MemoryFragment } from '@/contexts/GameContext';

function PixelUiImage({
  src,
  alt,
  fallback,
  className = '',
  style,
}: {
  src: string;
  alt: string;
  fallback: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      draggable={false}
      className={`select-none object-contain [image-rendering:pixelated] ${className}`}
      style={style}
    />
  );
}

interface SpriteActionButtonProps {
  normalSrc: string;
  pressedSrc: string;
  fallbackClassName: string;
  onClick: () => void;
  children: React.ReactNode;
}

function SpriteActionButton({
  normalSrc,
  pressedSrc,
  fallbackClassName,
  onClick,
  children,
}: SpriteActionButtonProps) {
  const [pressed, setPressed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const activeSrc = pressed ? pressedSrc : normalSrc;

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      className="relative flex flex-1 cursor-pointer items-center justify-center px-4 py-3.5 transition-transform active:translate-y-0.5"
      style={{ imageRendering: 'pixelated' }}
    >
      {!imgFailed ? (
        <img
          src={activeSrc}
          alt=""
          onError={() => setImgFailed(true)}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-fill [image-rendering:pixelated]"
        />
      ) : (
        <span className={`${fallbackClassName} pointer-events-none absolute inset-0`} />
      )}
      <span
        className="font-pixel relative z-10 text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]"
        style={{ fontSize: 'clamp(7px, 1.5vw, 10px)' }}
      >
        {children}
      </span>
    </button>
  );
}

// Inner component that accesses searchParams
function ResultContent() {
  const router = useRouter();
  const params = useSearchParams();

  // Parse result data from URL
  const score = parseInt(params.get('score') ?? '0', 10);
  const fragments = parseInt(params.get('fragments') ?? '0', 10);
  const total = parseInt(params.get('total') ?? '8', 10);
  const timeElapsed = parseInt(params.get('time') ?? '0', 10);
  const characterId = params.get('character') ?? 'fico';
  const collectedIds = (params.get('ids') ?? '')
    .split(',')
    .map(Number)
    .filter(Boolean);

  const character =
    CHARACTERS.find((c) => c.id === characterId) ?? CHARACTERS[0];

  // Collected memory fragments
  const collectedFragments: MemoryFragment[] = MEMORY_FRAGMENTS.filter((f) =>
    collectedIds.includes(f.id)
  );

  // ── GRADE ──────────────────────────────────────
  const pct = total > 0 ? Math.min(100, Math.max(0, (fragments / total) * 100)) : 0;
  const grade =
    pct >= 90 ? 'S' : pct >= 75 ? 'A' : pct >= 50 ? 'B' : pct >= 25 ? 'C' : 'D';
  const gradeColor = {
    S: '#FFD700',
    A: '#98FB98',
    B: '#87CEEB',
    C: '#DDA0DD',
    D: '#FF6B6B',
  }[grade];
  const gradeLabel = {
    S: 'Memori Sempurna!',
    A: 'Ingatan Luar Biasa!',
    B: 'Cukup Diingat',
    C: 'Banyak Terlupakan',
    D: 'Memori Sangat Kabur',
  }[grade];

  // ── ANIMATION: count-up score ──────────────────
  const [displayScore, setDisplayScore] = useState(0);
  useEffect(() => {
    if (score <= 0) {
      setDisplayScore(0);
      return;
    }
    let current = 0;
    const step = Math.max(1, Math.ceil(score / 60));
    const timer = setInterval(() => {
      current = Math.min(current + step, score);
      setDisplayScore(current);
      if (current >= score) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, [score]);

  // Format timer
  const mins = Math.floor(timeElapsed / 60)
    .toString()
    .padStart(2, '0');
  const secs = (timeElapsed % 60).toString().padStart(2, '0');

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* ── BACKGROUND ── */}
      <SunnyLandBackground variant="menu" animateAtmosphere />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'rgba(10, 15, 32, 0.72)' }}
      />

      {/* ── STARS decoration ── */}
      {starData.map((s, i) => (
        <div
          key={i}
          className="star pointer-events-none"
          style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.d}s` }}
        />
      ))}

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 flex min-h-screen w-full flex-col items-center justify-start px-4 py-6">
        {/* ── HEADER ── */}
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="relative mb-2 inline-flex min-w-[210px] items-center justify-center px-6 py-2">
            <PixelUiImage
              src="/ui/elements/ribbon_gold_150.png"
              alt=""
              className="pointer-events-none absolute inset-0 h-full w-full object-fill"
              style={{ width: '100%', height: '100%' }}
              fallback={null}
            />
            <span
              className="font-pixel relative z-10 text-slate-950"
              style={{ fontSize: 'clamp(7px, 1.4vw, 9px)' }}
            >
              ✦ PETUALANGAN SELESAI ✦
            </span>
          </div>

          <h1
            className="font-pixel"
            style={{
              fontSize: 'clamp(14px, 3vw, 28px)',
              color: '#FFD700',
              textShadow: '3px 3px 0 #000',
            }}
          >
            MEMORI &amp; INGATAN
          </h1>
        </div>

        {/* ── MAIN RESULT PANEL ── */}
        <div className="pixel-panel mb-6 w-full max-w-2xl p-6 md:p-8">
          {/* Character + Grade */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-24 w-24 items-center justify-center">
                <PixelCharacter
                  character={character}
                  scale={2}
                  facing="front"
                  animate="idle"
                />
              </div>
              <div>
                <p
                  className="font-pixel mb-1"
                  style={{ fontSize: 'clamp(7px, 1.5vw, 10px)', color: '#98FB98' }}
                >
                  {character.name}
                </p>
                <p className="font-pixel" style={{ fontSize: 7, color: '#9ca3af' }}>
                  Penjelajah Memori
                </p>
              </div>
            </div>

            {/* Grade badge */}
            <div className="text-center">
              <div
                className="font-pixel"
                style={{
                  fontSize: 'clamp(32px, 8vw, 56px)',
                  color: gradeColor,
                  textShadow: '4px 4px 0 rgba(0,0,0,0.5)',
                  lineHeight: 1,
                }}
              >
                {grade}
              </div>
              <p
                className="font-pixel mt-1"
                style={{ fontSize: 7, color: gradeColor }}
              >
                {gradeLabel}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              height: 3,
              background:
                'linear-gradient(90deg, transparent, #FFD700, transparent)',
              marginBottom: 20,
            }}
          />

          {/* Stats grid */}
          <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatBox
              icon={
                <PixelUiImage
                  src="/ui/elements/icon_star.png"
                  alt="Poin"
                  className="h-5 w-5"
                  style={{ width: 20, height: 20 }}
                  fallback={<span style={{ fontSize: 20 }}>🏆</span>}
                />
              }
              label="TOTAL POIN"
              value={displayScore.toString().padStart(4, '0')}
              color="#FFD700"
              large
            />
            <StatBox
              icon={
                <PixelUiImage
                  src="/ui/elements/icon_gem.png"
                  alt="Fragmen"
                  className="h-4 w-4"
                  style={{ width: 16, height: 16 }}
                  fallback={<span style={{ fontSize: 16 }}>💎</span>}
                />
              }
              label="FRAGMEN"
              value={`${fragments} / ${total}`}
              color="#DDA0DD"
            />
            <StatBox
              icon={<span style={{ fontSize: 16 }}>⏱</span>}
              label="WAKTU"
              value={`${mins}:${secs}`}
              color="#87CEEB"
            />
            <StatBox
              icon={<span style={{ fontSize: 16 }}>📊</span>}
              label="PROGRES"
              value={`${Math.round(pct)}%`}
              color="#98FB98"
            />
          </div>

          {/* Memory progress bar */}
          <div className="mb-6">
            <div className="mb-1 flex justify-between">
              <span className="font-pixel" style={{ fontSize: 7, color: '#9ca3af' }}>
                Memori Terkumpul
              </span>
              <span className="font-pixel" style={{ fontSize: 7, color: '#FFD700' }}>
                {fragments}/{total}
              </span>
            </div>
            <div
              style={{
                height: 12,
                background: '#1a1a2e',
                border: '2px solid #374151',
              }}
            >
              <div
                className="progress-bar"
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  transition: 'width 1.5s ease',
                }}
              />
            </div>
          </div>

          {/* Collected memories list */}
          {collectedFragments.length > 0 && (
            <div>
              <p className="font-pixel mb-3" style={{ fontSize: 8, color: '#DDA0DD' }}>
                💭 Ingatan yang Terkumpul:
              </p>
              <div className="grid max-h-40 grid-cols-1 gap-2 overflow-y-auto md:grid-cols-2">
                {collectedFragments.map((frag) => (
                  <div
                    key={frag.id}
                    className="flex items-center gap-2 px-3 py-2"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: `2px solid ${frag.color}30`,
                      borderLeft: `4px solid ${frag.color}`,
                    }}
                  >
                    <PixelUiImage
                      src="/ui/elements/icon_gem.png"
                      alt=""
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ width: 14, height: 14 }}
                      fallback={
                        <div
                          style={{
                            width: 8,
                            height: 10,
                            background: frag.color,
                            flexShrink: 0,
                          }}
                        />
                      }
                    />
                    <span
                      className="font-pixel"
                      style={{ fontSize: 6, color: '#d1d5db', lineHeight: 1.6 }}
                    >
                      &ldquo;{frag.text}&rdquo;
                    </span>
                    <span
                      className="font-pixel ml-auto"
                      style={{ fontSize: 6, color: frag.color }}
                    >
                      +{frag.points}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── ACTION BUTTONS ── */}
        <div className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
          <SpriteActionButton
            normalSrc="/ui/elements/btn_green_normal.png"
            pressedSrc="/ui/elements/btn_green_pressed.png"
            fallbackClassName="btn-pixel"
            onClick={() => router.push(`/game?character=${character.id}`)}
          >
            🔄 MAIN LAGI
          </SpriteActionButton>

          <SpriteActionButton
            normalSrc="/ui/elements/btn_blue_normal.png"
            pressedSrc="/ui/elements/btn_blue_pressed.png"
            fallbackClassName="btn-pixel btn-pixel-purple"
            onClick={() => router.push('/menu')}
          >
            👥 GANTI KARAKTER
          </SpriteActionButton>

          <SpriteActionButton
            normalSrc="/ui/elements/btn_red_normal.png"
            pressedSrc="/ui/elements/btn_red_pressed.png"
            fallbackClassName="btn-pixel btn-pixel-red"
            onClick={() => router.push('/')}
          >
            🏠 MENU UTAMA
          </SpriteActionButton>
        </div>

        {/* ── FLAVOR TEXT ── */}
        <p
          className="font-pixel mt-6 text-center"
          style={{
            fontSize: 7,
            color: '#93C5FD',
            maxWidth: 400,
            lineHeight: 2,
          }}
        >
          &ldquo;Setiap ingatan adalah cahaya kecil yang menerangi
          <br />
          perjalanan hidupmu...&rdquo;
        </p>
      </div>
    </div>
  );
}

// ── STAT BOX ─────────────────────────────────────

function StatBox({
  icon,
  label,
  value,
  color,
  large = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
  large?: boolean;
}) {
  return (
    <div
      className="flex flex-col items-center p-3 text-center"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: `2px solid ${color}40`,
      }}
    >
      <div className="mb-1 flex min-h-[22px] items-center justify-center">
        {icon}
      </div>
      <p
        className="font-pixel mb-1"
        style={{ fontSize: 6, color: '#9ca3af' }}
      >
        {label}
      </p>
      <p className="font-pixel" style={{ fontSize: large ? 14 : 10, color }}>
        {value}
      </p>
    </div>
  );
}

// ── STAR DATA ─────────────────────────────────────

const starData = [
  { x: 5, y: 10, d: 0 },
  { x: 15, y: 5, d: 0.3 },
  { x: 30, y: 12, d: 0.6 },
  { x: 50, y: 8, d: 0.9 },
  { x: 65, y: 15, d: 0.2 },
  { x: 80, y: 7, d: 0.5 },
  { x: 90, y: 18, d: 0.8 },
  { x: 10, y: 25, d: 0.4 },
  { x: 45, y: 22, d: 0.7 },
  { x: 75, y: 28, d: 0.1 },
  { x: 20, y: 40, d: 0.3 },
  { x: 60, y: 35, d: 0.6 },
  { x: 85, y: 42, d: 0.9 },
  { x: 35, y: 50, d: 0.2 },
  { x: 70, y: 55, d: 0.5 },
];

// ── EXPORT ──────────────────────────────────────

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="sky-bg flex min-h-screen items-center justify-center">
          <p className="font-pixel" style={{ fontSize: 12, color: '#FFD700' }}>
            MENGHITUNG MEMORI...
          </p>
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}