'use client';

import React, { useEffect, useRef, useState } from 'react';

export type SunnyBgVariant = 'title' | 'menu' | 'game';

interface SunnyLandBackgroundProps {
  /** Memilih set latar sesuai halaman: title, menu, atau game */
  variant?: SunnyBgVariant;
  /** Jika true, menyembunyikan lapisan burung/aksen depan agar fokus ke langit */
  skyOnly?: boolean;
  /** Mengaktifkan animasi awan dan kawanan burung */
  animateAtmosphere?: boolean;
  /**
   * 'cover' (default): gambar menutupi seluruh area (halaman title/menu).
   * 'tile': gambar di-fit ke TINGGI area lalu diulang ke kiri-kanan (penuh tanpa sisi kosong).
   *         Cocok untuk halaman game karena skalanya sama dengan kanvas Kaboom (tinggi logis 360).
   */
  fit?: 'cover' | 'tile';
  /**
   * Nama event window yang membawa posisi kamera ({ detail: { x } } = tepi kiri kamera, px dunia).
   * Dipakai bersama fit="tile" agar latar ikut bergeser (lihat EVT.camera di lib/gameData.ts).
   */
  scrollEvent?: string;
  /** Tinggi dunia logis game (default 360) untuk menghitung skala geser latar */
  worldHeight?: number;
  /**
   * Mode 'tile': tinggi gambar latar dalam px (default = tinggi area). Bila lebih kecil dari area, gambar menempel di DASAR
   * dan bagian atasnya diisi `skyFill` (langit) - dipakai pada layar portrait agar stage tidak menyusut/terpotong.
   */
  tileHeight?: number;
  /** Warna langit pengisi di atas gambar (mode tile + tileHeight). Default sama dengan pita langit teratas latar. */
  skyFill?: string;
  className?: string;
}

const BG_MAP: Record<SunnyBgVariant, string> = {
  title: '/tilesets/backgrounds/title_bg.png',
  menu: '/tilesets/backgrounds/menu_bg.png',
  game: '/tilesets/backgrounds/game_bg.png',
};

const BIRD_SHEET_SRC = '/tilesets/backgrounds/bird_fly_sheet.png';
const BIRD_FRAMES = 4; // Jumlah frame pada bird_fly_sheet.png

interface CloudConfig {
  id: string;
  topPercent: number;
  startXPercent: number;
  speed: number; // % per detik
  scale: number;
  opacity: number;
  layerSrc?: string; // Opsional jika file *_layer_clouds.png tersedia
}

interface BirdConfig {
  id: string;
  topPercent: number;
  startXPercent: number;
  speed: number; // % per detik
  scale: number;
  frameOffset: number;
  bobAmp: number;
  bobFreq: number;
}

const MOVING_CLOUDS: CloudConfig[] = [
  { id: 'c1', topPercent: 9, startXPercent: 12, speed: 1.6, scale: 1.15, opacity: 0.92 },
  { id: 'c2', topPercent: 21, startXPercent: 58, speed: 2.3, scale: 0.95, opacity: 0.88 },
  { id: 'c3', topPercent: 31, startXPercent: 85, speed: 1.25, scale: 0.8, opacity: 0.82 },
  { id: 'c4', topPercent: 15, startXPercent: 38, speed: 2.8, scale: 0.7, opacity: 0.78 },
];

const FLOCK_BIRDS: BirdConfig[] = [
  { id: 'b1', topPercent: 14, startXPercent: 10, speed: 7.5, scale: 2.0, frameOffset: 0, bobAmp: 4, bobFreq: 4.5 },
  { id: 'b2', topPercent: 19, startXPercent: 3, speed: 7.2, scale: 1.7, frameOffset: 1, bobAmp: 3, bobFreq: 4.8 },
  { id: 'b3', topPercent: 26, startXPercent: 45, speed: 9.2, scale: 1.85, frameOffset: 2, bobAmp: 5, bobFreq: 5.2 },
  { id: 'b4', topPercent: 11, startXPercent: 72, speed: 6.2, scale: 1.5, frameOffset: 3, bobAmp: 3, bobFreq: 4.0 },
  { id: 'b5', topPercent: 30, startXPercent: 65, speed: 8.4, scale: 1.65, frameOffset: 1, bobAmp: 4, bobFreq: 5.0 },
];

export default function SunnyLandBackground({
  variant = 'title',
  skyOnly = false,
  animateAtmosphere = true,
  fit = 'cover',
  scrollEvent,
  worldHeight = 360,
  tileHeight,
  skyFill = '#3fb8f5',
  className = '',
}: SunnyLandBackgroundProps) {
  const [failedAssets, setFailedAssets] = useState<Record<string, boolean>>({});
  const [elapsed, setElapsed] = useState(0);
  const [baseFrame, setBaseFrame] = useState(0);
  const tileRef = useRef<HTMLDivElement>(null);
  const camXRef = useRef(0);

  const handleError = (key: string) => {
    setFailedAssets((prev) => ({ ...prev, [key]: true }));
  };

  const bgSrc = BG_MAP[variant] ?? BG_MAP.title;
  const bgFailed = Boolean(failedAssets[bgSrc]);
  const birdFailed = Boolean(failedAssets[BIRD_SHEET_SRC]);

  useEffect(() => {
    if (!animateAtmosphere) return;

    let rafId: number;
    let lastTime = performance.now();
    let frameTimer = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      frameTimer += dt;

      if (frameTimer >= 0.12) {
        frameTimer = 0;
        setBaseFrame((prev) => (prev + 1) % BIRD_FRAMES);
      }

      setElapsed((prev) => prev + dt);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [animateAtmosphere]);

  // Geser latar mengikuti kamera game (hanya mode 'tile'); diubah langsung pada elemen agar tanpa re-render
  useEffect(() => {
    if (fit !== 'tile' || !scrollEvent) return;
    const apply = () => {
      const el = tileRef.current;
      if (!el) return;
      const scale = (tileHeight ?? el.clientHeight) / worldHeight;
      el.style.backgroundPositionX = `${Math.round(-camXRef.current * scale)}px`;
    };
    const onCam = (e: Event) => {
      camXRef.current = (e as CustomEvent<{ x: number }>).detail.x;
      apply();
    };
    window.addEventListener(scrollEvent, onCam);
    window.addEventListener('resize', apply);
    apply();
    return () => {
      window.removeEventListener(scrollEvent, onCam);
      window.removeEventListener('resize', apply);
    };
  }, [fit, scrollEvent, worldHeight, tileHeight]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Fallback warna langit dasar saat gambar belum dimuat atau gagal */}
      <div
        className="absolute inset-0"
        style={{
          background:
            fit === 'tile' && tileHeight
              ? skyFill
              : 'linear-gradient(180deg, #4fc3f7 0%, #81d4fa 52%, #b9f6ca 100%)',
        }}
      />

      {/* Latar utama Sunny Land sesuai halaman */}
      {!bgFailed && fit === 'cover' && (
        <img
          src={bgSrc}
          alt=""
          onError={() => handleError(bgSrc)}
          className="absolute inset-0 h-full w-full object-cover [image-rendering:pixelated]"
        />
      )}

      {/* Mode tile: tinggi = tinggi area, diulang horizontal -> penuh kiri & kanan, skala sama dengan kanvas game */}
      {!bgFailed && fit === 'tile' && (
        <>
          <div
            ref={tileRef}
            className="absolute inset-0"
            style={{
              backgroundImage: `url(${bgSrc})`,
              backgroundRepeat: 'repeat-x',
              backgroundSize: tileHeight ? `auto ${tileHeight}px` : 'auto 100%',
              backgroundPosition: tileHeight ? '0px 100%' : '0px 0px',
              imageRendering: 'pixelated',
            }}
          />
          {/* probe untuk mendeteksi gambar latar gagal dimuat */}
          <img src={bgSrc} alt="" onError={() => handleError(bgSrc)} className="hidden" />
        </>
      )}

      {/* Lapisan Awan Pixel Bergerak */}
      {MOVING_CLOUDS.map((cloud) => {
        const xPercent = ((cloud.startXPercent + elapsed * cloud.speed + 20) % 130) - 20;
        return (
          <div
            key={cloud.id}
            className="absolute"
            style={{
              top: `${cloud.topPercent}%`,
              left: 0,
              opacity: cloud.opacity,
              transform: `translate3d(${xPercent}vw, 0, 0) scale(${cloud.scale})`,
              transformOrigin: 'top left',
              imageRendering: 'pixelated',
            }}
          >
            <PixelCloud />
          </div>
        );
      })}

      {/* Kawanan Burung Terbang (bird_fly_sheet.png + fallback pixel CSS) */}
      {!skyOnly &&
        FLOCK_BIRDS.map((bird) => {
          const xPercent = ((bird.startXPercent + elapsed * bird.speed + 12) % 122) - 12;
          const bobY = Math.round(Math.sin(elapsed * bird.bobFreq + bird.frameOffset) * bird.bobAmp);
          const frame = (baseFrame + bird.frameOffset) % BIRD_FRAMES;

          return (
            <div
              key={bird.id}
              className="absolute"
              style={{
                top: `${bird.topPercent}%`,
                left: 0,
                width: 16,
                height: 16,
                transform: `translate3d(${xPercent}vw, ${bobY}px, 0) scale(${bird.scale})`,
                transformOrigin: 'top left',
                imageRendering: 'pixelated',
              }}
            >
              {!birdFailed ? (
                <div
                  style={{
                    width: 16,
                    height: 16,
                    backgroundImage: `url(${BIRD_SHEET_SRC})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: `${BIRD_FRAMES * 100}% 100%`,
                    backgroundPosition: `${(frame / (BIRD_FRAMES - 1)) * 100}% 0%`,
                    imageRendering: 'pixelated',
                  }}
                />
              ) : (
                <PixelBirdFallback frame={frame} />
              )}
            </div>
          );
        })}

      {/* Preload tersembunyi untuk mendeteksi bila bird_fly_sheet.png gagal dimuat */}
      {!birdFailed && (
        <img
          src={BIRD_SHEET_SRC}
          alt=""
          onError={() => handleError(BIRD_SHEET_SRC)}
          className="hidden"
        />
      )}

      {/* Fallback sederhana jika gambar latar utama belum tersedia */}
      {bgFailed && (
        <>
          <div
            className="absolute"
            style={{
              top: '7%',
              right: '9%',
              width: 56,
              height: 56,
              background: '#FFD700',
              boxShadow: '0 0 0 8px #FFF176, 0 0 0 16px rgba(255,235,59,0.3)',
            }}
          />
          {!skyOnly && (
            <>
              <div
                className="absolute right-0 left-0"
                style={{ bottom: '20%', height: 24, background: '#5db85b' }}
              />
              <div
                className="absolute right-0 left-0"
                style={{ bottom: 0, height: '20%', background: '#8b6355' }}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}

/** Awan pixel art bergaya Sunny Land */
function PixelCloud() {
  return (
    <div
      style={{
        position: 'relative',
        width: 96,
        height: 36,
        imageRendering: 'pixelated',
      }}
    >
      {/* Bayangan bawah awan */}
      <div style={{ position: 'absolute', left: 8, top: 24, width: 80, height: 8, background: '#D8EEF8' }} />
      <div style={{ position: 'absolute', left: 4, top: 20, width: 88, height: 6, background: '#EBF7FD' }} />
      {/* Badan utama awan */}
      <div style={{ position: 'absolute', left: 12, top: 12, width: 72, height: 12, background: '#FFFFFF' }} />
      <div style={{ position: 'absolute', left: 22, top: 4, width: 28, height: 12, background: '#FFFFFF' }} />
      <div style={{ position: 'absolute', left: 46, top: 8, width: 24, height: 10, background: '#FFFFFF' }} />
      <div style={{ position: 'absolute', left: 6, top: 16, width: 12, height: 8, background: '#FFFFFF' }} />
      <div style={{ position: 'absolute', left: 78, top: 16, width: 12, height: 8, background: '#FFFFFF' }} />
    </div>
  );
}

/** Fallback burung pixel kecil jika sprite sheet burung tidak ditemukan */
function PixelBirdFallback({ frame }: { frame: number }) {
  const wingUp = frame === 0 || frame === 1;
  return (
    <div style={{ position: 'relative', width: 16, height: 16, imageRendering: 'pixelated' }}>
      {/* Badan */}
      <div style={{ position: 'absolute', left: 6, top: 7, width: 4, height: 3, background: '#1E293B' }} />
      {/* Paruh oranye */}
      <div style={{ position: 'absolute', left: 10, top: 8, width: 2, height: 2, background: '#FB923C' }} />
      {/* Sayap */}
      {wingUp ? (
        <>
          <div style={{ position: 'absolute', left: 4, top: 4, width: 3, height: 3, background: '#1E293B' }} />
          <div style={{ position: 'absolute', left: 2, top: 2, width: 2, height: 2, background: '#1E293B' }} />
        </>
      ) : (
        <>
          <div style={{ position: 'absolute', left: 4, top: 10, width: 3, height: 3, background: '#1E293B' }} />
          <div style={{ position: 'absolute', left: 2, top: 12, width: 2, height: 2, background: '#1E293B' }} />
        </>
      )}
    </div>
  );
}