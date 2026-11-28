'use client';

/**
 * app/page.tsx  —  PAGE 1: Landing / Index
 * Displays the game title with pixel font and Sunny Land background.
 * Uses updated SunnyLandBackground and memori_pack_v2 UI/item assets
 * with fallback rendering if an asset fails to load.
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SunnyLandBackground from '@/components/SunnyLandBackground';
import { GameProvider } from '@/contexts/GameContext';

function PixelAssetImage({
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

// Inner component that uses hooks (needs to be wrapped in provider at app level)
function LandingContent() {
  const router = useRouter();
  const [showPress, setShowPress] = useState(true);
  const [btnPressed, setBtnPressed] = useState(false);
  const [btnImgFailed, setBtnImgFailed] = useState(false);

  // Blinking "press start" effect
  useEffect(() => {
    const timer = setInterval(() => setShowPress((v) => !v), 700);
    return () => clearInterval(timer);
  }, []);

  // Keyboard shortcut to start
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        router.push('/menu');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [router]);

  const startBtnSrc = btnPressed
    ? '/ui/elements/btn_green_pressed.png'
    : '/ui/elements/btn_green_normal.png';

  return (
    <div
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* ── BACKGROUND ── */}
      <SunnyLandBackground variant="title" animateAtmosphere />

      {/* ── DECORATIVE FIREFLIES / SPARKLES ── */}
      {sparklePositions.map((pos, i) => (
        <div
          key={i}
          className="pointer-events-none absolute rounded-none"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            width: 4,
            height: 4,
            background: '#FFD700',
            opacity: 0.8,
            animation: `twinkle ${pos.delay}s step-end infinite`,
            animationDelay: `${pos.offset}s`,
            imageRendering: 'pixelated',
          }}
        />
      ))}

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4 pt-12">
        {/* Title panel */}
        <div
          className="pixel-panel mx-auto w-full max-w-2xl rounded-none p-6 text-center md:p-10"
          style={{ border: '4px solid #FFD700' }}
        >
          {/* Sub-title */}
          <p
            className="font-pixel mb-4 text-xs md:text-sm"
            style={{ color: '#87CEEB', letterSpacing: 2 }}
          >
            ✦ PIXEL GAME 2D ✦
          </p>

          {/* Main Title */}
          <h1
            className="font-pixel mb-2 leading-relaxed"
            style={{
              fontSize: 'clamp(18px, 4vw, 36px)',
              color: '#FFD700',
              textShadow: '4px 4px 0 #8B6355, 2px 2px 0 #000',
              lineHeight: 1.5,
            }}
          >
            MEMORI
          </h1>
          <div
            className="font-pixel mb-6"
            style={{
              fontSize: 'clamp(10px, 2.5vw, 20px)',
              color: '#98FB98',
              letterSpacing: 3,
              textShadow: '2px 2px 0 #2d6a27',
            }}
          >
            &amp; INGATAN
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

          {/* Description */}
          <p
            className="font-pixel mb-8"
            style={{
              fontSize: 'clamp(7px, 1.5vw, 10px)',
              color: '#DDA0DD',
              lineHeight: 2.2,
            }}
          >
            Kumpulkan serpihan kenangan yang tersebar
            <br />
            di Negeri Sunny Land yang cerah.
          </p>

          {/* START Button (UI Kit sprite + fallback) */}
          <button
            type="button"
            onClick={() => router.push('/menu')}
            onMouseDown={() => setBtnPressed(true)}
            onMouseUp={() => setBtnPressed(false)}
            onMouseLeave={() => setBtnPressed(false)}
            onTouchStart={() => setBtnPressed(true)}
            onTouchEnd={() => setBtnPressed(false)}
            className="relative mx-auto inline-flex min-w-[230px] cursor-pointer items-center justify-center px-8 py-4 transition-transform active:translate-y-0.5 md:min-w-[270px]"
            style={{ imageRendering: 'pixelated' }}
          >
            {!btnImgFailed ? (
              <img
                src={startBtnSrc}
                alt=""
                onError={() => setBtnImgFailed(true)}
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-fill [image-rendering:pixelated]"
              />
            ) : (
              <span className="btn-pixel pointer-events-none absolute inset-0" />
            )}
            <span
              className="font-pixel relative z-10 text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]"
              style={{ fontSize: 'clamp(8px, 2vw, 12px)' }}
            >
              ▶ MULAI PETUALANGAN
            </span>
          </button>

          {/* Blinking hint */}
          <p
            className="font-pixel mt-6"
            style={{
              fontSize: 8,
              color: '#87CEEB',
              opacity: showPress ? 1 : 0,
              transition: 'opacity 0.1s',
            }}
          >
            Tekan ENTER atau SPACE untuk mulai
          </p>
        </div>

        {/* ── DECORATION: Small memory gems floating ── */}
        <div className="mt-8 flex flex-wrap justify-center gap-6">
          {memoryGems.map((gem, i) => (
            <div
              key={i}
              className="font-pixel text-center"
              style={{
                animation: `float ${2 + i * 0.4}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            >
              <PixelAssetImage
                src={gem.spriteSrc}
                alt={gem.label}
                className="mx-auto h-6 w-6"
                style={{ width: 24, height: 24, filter: `hue-rotate(${gem.hueDeg}deg)` }}
                fallback={<MemoryGem color={gem.color} />}
              />
              <p
                style={{
                  fontSize: 6,
                  color: '#fff',
                  marginTop: 4,
                  textShadow: '1px 1px 0 #000',
                }}
              >
                {gem.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div
        className="relative z-10 w-full py-3 text-center"
        style={{ background: 'rgba(0,0,0,0.5)' }}
      >
        <p className="font-pixel" style={{ fontSize: 7, color: '#5db85b' }}>
          ⌨ WASD / ARROW KEYS &nbsp;|&nbsp; SPACE to JUMP &nbsp;|&nbsp; 📱
          TOUCH CONTROLS SUPPORTED
        </p>
      </div>
    </div>
  );
}

// ── DECORATIVE COMPONENTS ─────────────────────

function MemoryGem({ color }: { color: string }) {
  return (
    <div
      style={{
        position: 'relative',
        width: 20,
        height: 24,
        imageRendering: 'pixelated',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 6,
          width: 8,
          height: 4,
          background: color,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 4,
          left: 2,
          width: 16,
          height: 10,
          background: color,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 4,
          left: 2,
          width: 8,
          height: 10,
          background: `${color}CC`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 14,
          left: 4,
          width: 12,
          height: 6,
          background: color,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 8,
          width: 4,
          height: 4,
          background: color,
        }}
      />
      {/* Shine */}
      <div
        style={{
          position: 'absolute',
          top: 5,
          left: 4,
          width: 4,
          height: 4,
          background: 'rgba(255,255,255,0.6)',
        }}
      />
    </div>
  );
}

// ── STATIC DATA ───────────────────────────────

const sparklePositions = [
  { x: 10, y: 20, delay: 1.2, offset: 0 },
  { x: 85, y: 15, delay: 0.8, offset: 0.3 },
  { x: 50, y: 10, delay: 1.5, offset: 0.6 },
  { x: 25, y: 60, delay: 1.0, offset: 0.9 },
  { x: 75, y: 55, delay: 1.3, offset: 0.2 },
  { x: 15, y: 75, delay: 0.9, offset: 0.5 },
  { x: 90, y: 70, delay: 1.1, offset: 0.8 },
];

const memoryGems = [
  { color: '#FFD700', label: 'KENANGAN', spriteSrc: '/ui/elements/icon_gem.png', hueDeg: 0 },
  { color: '#DDA0DD', label: 'MEMORI', spriteSrc: '/ui/elements/icon_gem.png', hueDeg: 265 },
  { color: '#87CEEB', label: 'INGATAN', spriteSrc: '/ui/elements/icon_gem.png', hueDeg: 165 },
  { color: '#98FB98', label: 'KISAH', spriteSrc: '/ui/elements/icon_gem.png', hueDeg: 85 },
];

// ── EXPORT ───────────────────────────────────

export default function HomePage() {
  return (
    <GameProvider>
      <LandingContent />
    </GameProvider>
  );
}