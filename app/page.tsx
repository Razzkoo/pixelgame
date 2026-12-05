'use client';

/**
 * app/page.tsx  —  PAGE 1: Landing / Index
 * Popup selamat datang memakai gambar /ui/popups/popup_welcome.png (240x188 px seni, dari memori_pack_v2).
 * Judul "CARD RPG", tombol "Mulai Petualangan" dan "Cara Bermain" sudah ter-bake di gambar, jadi cukup diberi
 * area klik transparan tepat di atas masing-masing tombol. Jika gambar lama (162 px, tanpa tombol Cara Bermain)
 * masih terpasang, tombol Cara Bermain ditampilkan sebagai tombol DOM di bawah popup. Bila gambar gagal dimuat, tampil panel CSS cadangan seperti versi sebelumnya.
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SunnyLandBackground from '@/components/SunnyLandBackground';
import PixelButton from '@/components/PixelButton';
import { GameProvider } from '@/contexts/GameContext';
import HowToPlay from './HowToPlay';

// ── UKURAN & HOTSPOT POPUP (satuan px seni pada popup_welcome.png) ──
const POPUP_SRC = '/ui/popups/popup_welcome.png';
const POPUP_W = 240;
const POPUP_H = 188;
const START_BTN = { x: 54, y: 118, w: 128, h: 24 }; // posisi tombol "MULAI PETUALANGAN" di dalam gambar
const HOWTO_BTN = { x: 54, y: 148, w: 128, h: 24 }; // posisi tombol "CARA BERMAIN" di dalam gambar

/** Skala bilangan bulat agar pixel tetap tajam; mengikuti lebar & tinggi layar. */
function usePopupScale(maxScale = 4) {
  const [scale, setScale] = useState(3);
  useEffect(() => {
    const update = () => {
      const byWidth = Math.floor((window.innerWidth - 32) / POPUP_W);
      const byHeight = Math.floor((window.innerHeight * 0.6) / POPUP_H);
      setScale(Math.max(1, Math.min(maxScale, byWidth, byHeight)));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [maxScale]);
  return scale;
}

// ── POPUP SELAMAT DATANG (gambar + area klik) ─────────────────
function HotspotButton({ rect, label, onClick, scale }: { rect: { x: number; y: number; w: number; h: number }; label: string; onClick: () => void; scale: number }) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      className="absolute cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
      style={{
        left: rect.x * scale,
        top: rect.y * scale,
        width: rect.w * scale,
        height: rect.h * scale,
        border: 0,
        padding: 0,
        background: pressed ? 'rgba(0,0,0,0.22)' : hover ? 'rgba(255,255,255,0.16)' : 'transparent',
        transition: 'background 80ms',
      }}
    />
  );
}

function WelcomePopup({ onStart, onHowTo, fallback }: { onStart: () => void; onHowTo: () => void; fallback: React.ReactNode }) {
  const [failed, setFailed] = useState(false);
  const [bakedHowTo, setBakedHowTo] = useState(true); // false bila gambar lama (tanpa tombol Cara Bermain)
  const scale = usePopupScale();

  if (failed) return <>{fallback}</>;

  return (
    <div className="mx-auto select-none" style={{ width: POPUP_W * scale }}>
      <div className="relative" style={{ width: POPUP_W * scale, height: bakedHowTo ? POPUP_H * scale : undefined }}>
        <img
          src={POPUP_SRC}
          alt="Selamat datang di CARD RPG"
          width={POPUP_W * scale}
          draggable={false}
          onLoad={(e) => setBakedHowTo(e.currentTarget.naturalHeight >= POPUP_H)}
          onError={() => setFailed(true)}
          style={{ display: 'block', imageRendering: 'pixelated', width: POPUP_W * scale, height: 'auto' }}
        />
        {/* area klik tepat di atas tombol yang sudah ter-bake pada gambar */}
        <HotspotButton rect={START_BTN} label="Mulai Petualangan" onClick={onStart} scale={scale} />
        {bakedHowTo && <HotspotButton rect={HOWTO_BTN} label="Cara Bermain" onClick={onHowTo} scale={scale} />}
      </div>

      {/* cadangan: gambar lama tanpa tombol Cara Bermain */}
      {!bakedHowTo && (
        <div className="flex justify-center" style={{ marginTop: 12 }}>
          <PixelButton label="CARA BERMAIN" color="blue" scale={2} onClick={onHowTo} />
        </div>
      )}
    </div>
  );
}

// ── PANEL CSS CADANGAN (dipakai bila popup_welcome.png tidak ditemukan) ──
function WelcomeFallbackPanel({ onStart, onHowTo, showPress }: { onStart: () => void; onHowTo: () => void; showPress: boolean }) {
  return (
    <div
      className="pixel-panel mx-auto w-full max-w-2xl rounded-none p-6 text-center md:p-10"
      style={{ border: '4px solid #FFD700' }}
    >
      <p className="font-pixel mb-4 text-xs md:text-sm" style={{ color: '#87CEEB', letterSpacing: 2 }}>
        ✦ PIXEL GAME 2D ✦
      </p>
      <h1
        className="font-pixel mb-2 leading-relaxed"
        style={{ fontSize: 'clamp(18px, 4vw, 36px)', color: '#FFD700', textShadow: '4px 4px 0 #8B6355, 2px 2px 0 #000', lineHeight: 1.5 }}
      >
        CARD
      </h1>
      <div
        className="font-pixel mb-6"
        style={{ fontSize: 'clamp(10px, 2.5vw, 20px)', color: '#98FB98', letterSpacing: 3, textShadow: '2px 2px 0 #2d6a27' }}
      >
        RPG
      </div>
      <div style={{ height: 3, background: 'linear-gradient(90deg, transparent, #FFD700, transparent)', marginBottom: 20 }} />
      <p className="font-pixel mb-8" style={{ fontSize: 'clamp(7px, 1.5vw, 10px)', color: '#DDA0DD', lineHeight: 2.2 }}>
        Kumpulkan serpihan kenangan yang tersebar
        <br />
        di Negeri Sunny Land yang cerah.
      </p>
      <button type="button" onClick={onStart} className="btn-pixel mx-auto" style={{ fontSize: 'clamp(8px, 2vw, 12px)' }}>
        ▶ MULAI PETUALANGAN
      </button>
      <div style={{ marginTop: 12 }}>
        <button type="button" onClick={onHowTo} className="btn-pixel mx-auto" style={{ fontSize: 'clamp(8px, 2vw, 12px)' }}>
          CARA BERMAIN
        </button>
      </div>
      <p className="font-pixel mt-6" style={{ fontSize: 8, color: '#87CEEB', opacity: showPress ? 1 : 0, transition: 'opacity 0.1s' }}>
        Tekan ENTER atau SPACE untuk mulai
      </p>
    </div>
  );
}

// ── SERPIHAN KENANGAN (frame dari serpihan_kenangan_sheet.png) ──
const GEM_SHEET = '/sprites/items/serpihan_kenangan_sheet.png'; // 16 frame 16x16: tiap jenis 4 frame kilau
const GEM_SCALE = 2;

function GemSprite({ typeIndex, tick, color }: { typeIndex: number; tick: number; color: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <MemoryGem color={color} />;
  const frame = typeIndex * 4 + (tick % 4);
  return (
    <>
      {/* probe untuk mendeteksi gambar gagal dimuat */}
      <img src={GEM_SHEET} alt="" onError={() => setFailed(true)} style={{ display: 'none' }} />
      <div
        aria-hidden
        className="mx-auto"
        style={{
          width: 16 * GEM_SCALE,
          height: 16 * GEM_SCALE,
          backgroundImage: `url(${GEM_SHEET})`,
          backgroundSize: `${16 * 16 * GEM_SCALE}px ${16 * GEM_SCALE}px`,
          backgroundPosition: `-${frame * 16 * GEM_SCALE}px 0`,
          backgroundRepeat: 'no-repeat',
          imageRendering: 'pixelated',
        }}
      />
    </>
  );
}

function MemoryGem({ color }: { color: string }) {
  const box = (top: number, left: number, w: number, h: number, bg: string) => (
    <div style={{ position: 'absolute', top, left, width: w, height: h, background: bg }} />
  );
  return (
    <div style={{ position: 'relative', width: 20, height: 24, imageRendering: 'pixelated', margin: '0 auto' }}>
      {box(0, 6, 8, 4, color)}
      {box(4, 2, 16, 10, color)}
      {box(4, 2, 8, 10, `${color}CC`)}
      {box(14, 4, 12, 6, color)}
      {box(20, 8, 4, 4, color)}
      {box(5, 4, 4, 4, 'rgba(255,255,255,0.6)')}
    </div>
  );
}

// ── HALAMAN ───────────────────────────────────────────────────
function LandingContent() {
  const router = useRouter();
  const [showPress, setShowPress] = useState(true);
  const [gemTick, setGemTick] = useState(0);

  // teks "tekan ENTER" berkedip
  useEffect(() => {
    const timer = setInterval(() => setShowPress((v) => !v), 700);
    return () => clearInterval(timer);
  }, []);

  // animasi kilau serpihan
  useEffect(() => {
    const timer = setInterval(() => setGemTick((t) => t + 1), 180);
    return () => clearInterval(timer);
  }, []);

  const start = () => router.push('/menu');
  const howTo = () => router.push('/how-to-play');

  // pintasan keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        router.push('/menu');
      } else if (e.key === 'h' || e.key === 'H') {
        router.push('/how-to-play');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [router]);

  return (
    <div
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* ── BACKGROUND ── */}
      <SunnyLandBackground variant="title" animateAtmosphere />

      {/* ── KILAU DEKORATIF ── */}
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

      {/* ── KONTEN UTAMA ── */}
      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4 pt-6">
        <WelcomePopup onStart={start} onHowTo={howTo} fallback={<WelcomeFallbackPanel onStart={start} onHowTo={howTo} showPress={showPress} />} />

        {/* petunjuk berkedip (popup gambar tidak memuat teks ini) */}
        <p
          className="font-pixel mt-4 text-center"
          style={{
            fontSize: 8,
            color: '#fff',
            textShadow: '1px 1px 0 #000',
            opacity: showPress ? 1 : 0,
            transition: 'opacity 0.1s',
          }}
        >
          Tekan ENTER atau SPACE untuk mulai · H untuk cara bermain
        </p>

        {/* ── SERPIHAN MEMORI ── */}
        <div className="mt-5 flex flex-wrap justify-center gap-6">
          {memoryGems.map((gem, i) => (
            <div
              key={gem.label}
              className="font-pixel text-center"
              style={{ animation: `float ${2 + i * 0.4}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}
            >
              <GemSprite typeIndex={i} tick={gemTick} color={gem.color} />
              <p style={{ fontSize: 6, color: '#fff', marginTop: 4, textShadow: '1px 1px 0 #000' }}>{gem.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div className="relative z-10 w-full py-3 text-center" style={{ background: 'rgba(0,0,0,0.5)' }}>
        <p className="font-pixel" style={{ fontSize: 7, color: '#5db85b' }}>
          ⌨ WASD / ARROW KEYS &nbsp;|&nbsp; SPACE to JUMP &nbsp;|&nbsp; KLIK KIRI to ATTACK &nbsp;|&nbsp; 📱 TOUCH CONTROLS
          SUPPORTED
        </p>
      </div>
    </div>
  );
}

// ── DATA STATIS ───────────────────────────────────────────────
const sparklePositions = [
  { x: 10, y: 20, delay: 1.2, offset: 0 },
  { x: 85, y: 15, delay: 0.8, offset: 0.3 },
  { x: 50, y: 10, delay: 1.5, offset: 0.6 },
  { x: 25, y: 60, delay: 1.0, offset: 0.9 },
  { x: 75, y: 55, delay: 1.3, offset: 0.2 },
  { x: 15, y: 75, delay: 0.9, offset: 0.5 },
  { x: 90, y: 70, delay: 1.1, offset: 0.8 },
];

// urutan sama dengan baris pada serpihan_kenangan_sheet.png: kenangan, memori, ingatan, kisah
const memoryGems = [
  { color: '#FFD700', label: 'KENANGAN' },
  { color: '#F48FB1', label: 'MEMORI' },
  { color: '#4FC3F7', label: 'INGATAN' },
  { color: '#8CF060', label: 'KISAH' },
];

// ── EXPORT ────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <GameProvider>
      <LandingContent />
    </GameProvider>
  );
}