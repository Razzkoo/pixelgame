'use client';

/**
 * app/menu/page.tsx  —  PAGE 2: Character Selection Menu
 * Memakai popup /ui/popups/popup_menu.png (300x200 px seni, satu tema dengan popup_welcome.png).
 * Gambar hanya berisi bingkai: 3 slot karakter, kotak info, dan tombol "MULAI PERMAINAN" ter-bake.
 * Karakter animasi, nama, deskripsi, dan area klik ditumpuk di atas gambar sesuai koordinat seni.
 * Layar sempit (<620px) atau gambar gagal dimuat -> tampilan kartu lama (fallback).
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SunnyLandBackground from '@/components/SunnyLandBackground';
import PixelCharacter from '@/components/PixelCharacter';
import { CHARACTERS, Character, useGame } from '@/contexts/GameContext';

// ── KOORDINAT PADA popup_menu.png (px seni) ──
const POPUP_SRC = '/ui/popups/popup_menu.png';
const POPUP_W = 300;
const POPUP_H = 200;
const SLOT = { xs: [14, 106, 198], y: 44, w: 84, h: 84, groundY: 57, plateY: 62, plateH: 18 };
const INFO = { x: 14, y: 134, w: 268, h: 28 };
const BTN = { x: 84, y: 168, w: 128, h: 24 };

// ── TOMBOL SPRITE (header) ────────────────────
interface SpriteButtonProps {
  normalSrc: string;
  pressedSrc: string;
  fallbackClassName: string;
  disabled?: boolean;
  onClick: () => void;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

function PixelActionButton({ normalSrc, pressedSrc, fallbackClassName, disabled = false, onClick, style, children }: SpriteButtonProps) {
  const [pressed, setPressed] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const activeSrc = pressed ? pressedSrc : normalSrc;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseDown={() => !disabled && setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => !disabled && setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      className="relative inline-flex items-center justify-center transition-transform active:translate-y-0.5"
      style={{ opacity: disabled ? 0.45 : 1, cursor: disabled ? 'not-allowed' : 'pointer', imageRendering: 'pixelated', ...style }}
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
      <span className="font-pixel relative z-10 text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]">{children}</span>
    </button>
  );
}

// ── UKURAN LAYAR ──────────────────────────────
function useViewport() {
  const [vp, setVp] = useState({ w: 1280, h: 720 });
  useEffect(() => {
    const on = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return vp;
}

// ── HALAMAN ───────────────────────────────────
export default function MenuPage() {
  const router = useRouter();
  const { setSelectedCharacter } = useGame();
  const [selected, setSelected] = useState<Character | null>(null);
  const [hovering, setHovering] = useState<string | null>(null);
  const [popupFailed, setPopupFailed] = useState(false);
  const { w: vw, h: vh } = useViewport();

  const handleSelect = (char: Character) => {
    setSelected(char);
    setSelectedCharacter(char);
  };

  const handleStart = () => {
    if (!selected) return;
    setSelectedCharacter(selected);
    router.push(`/game?character=${selected.id}`);
  };

  // ENTER = mulai, panah kiri/kanan = ganti pilihan
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && selected) {
        e.preventDefault();
        router.push(`/game?character=${selected.id}`);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const i = selected ? CHARACTERS.findIndex((c) => c.id === selected.id) : -1;
        const next = e.key === 'ArrowRight' ? (i + 1) % CHARACTERS.length : (i <= 0 ? CHARACTERS.length - 1 : i - 1);
        setSelected(CHARACTERS[next]);
        setSelectedCharacter(CHARACTERS[next]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected, router, setSelectedCharacter]);

  // skala popup (bilangan bulat) mengikuti lebar & tinggi layar
  const scale = Math.max(1, Math.min(4, Math.floor((vw - 32) / POPUP_W), Math.floor((vh * 0.72) / POPUP_H)));
  const useImagePopup = vw >= 620 && !popupFailed;

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden" style={{ minHeight: '100svh' }}>
      {/* ── BACKGROUND ── */}
      <SunnyLandBackground variant="menu" animateAtmosphere />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(26,26,46,0.82) 100%)' }}
      />

      {/* ── HEADER ── */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-4 pb-2 md:px-8">
        <PixelActionButton
          normalSrc="/ui/elements/btn_red_normal.png"
          pressedSrc="/ui/elements/btn_red_pressed.png"
          fallbackClassName="btn-pixel btn-pixel-red"
          onClick={() => router.push('/')}
          style={{ padding: '10px 16px' }}
        >
          <span style={{ fontSize: 8 }}>← KEMBALI</span>
        </PixelActionButton>

        {!useImagePopup && (
          <h2 className="font-pixel text-center" style={{ fontSize: 'clamp(8px, 2vw, 14px)', color: '#FFD700', textShadow: '2px 2px 0 #000' }}>
            PILIH KARAKTER
          </h2>
        )}
        <div className="hidden w-[100px] sm:block" />
      </div>

      {/* ── KONTEN ── */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-4">
        {useImagePopup ? (
          <MenuPopup
            scale={scale}
            selected={selected}
            hovering={hovering}
            onSelect={handleSelect}
            onHover={setHovering}
            onStart={handleStart}
            onImageError={() => setPopupFailed(true)}
          />
        ) : (
          <MenuFallback
            selected={selected}
            hovering={hovering}
            onSelect={handleSelect}
            onHover={setHovering}
            onStart={handleStart}
          />
        )}

        <p className="font-pixel mt-4 text-center" style={{ fontSize: 7, color: '#E0F2FE', textShadow: '1px 1px 0 rgba(0,0,0,0.8)' }}>
          Tekan ENTER setelah memilih karakter · ← → untuk berganti
        </p>
      </div>
    </div>
  );
}

// ── POPUP BERBASIS GAMBAR ─────────────────────
interface MenuViewProps {
  selected: Character | null;
  hovering: string | null;
  onSelect: (c: Character) => void;
  onHover: (id: string | null) => void;
  onStart: () => void;
}

function MenuPopup({ scale: s, selected, hovering, onSelect, onHover, onStart, onImageError }: MenuViewProps & { scale: number; onImageError: () => void }) {
  // ukuran piksel karakter dibuat bilangan bulat (P px per piksel seni karakter 32x32)
  const P = Math.round(1.5 * s);
  const charBox = 32 * P;
  const spriteScale = charBox / 48; // PixelCharacter: ukuran kotak = 48 * scale

  return (
    <div className="relative mx-auto select-none" style={{ width: POPUP_W * s, height: POPUP_H * s }}>
      <img
        src={POPUP_SRC}
        alt="Pilih karakter"
        width={POPUP_W * s}
        height={POPUP_H * s}
        draggable={false}
        onError={onImageError}
        style={{ display: 'block', imageRendering: 'pixelated' }}
      />

      {/* 3 slot karakter */}
      {CHARACTERS.map((char, i) => {
        const isSel = selected?.id === char.id;
        const isHover = hovering === char.id;
        const x = SLOT.xs[i];
        return (
          <button
            key={char.id}
            type="button"
            aria-label={`Pilih ${char.name}`}
            aria-pressed={isSel}
            onClick={() => onSelect(char)}
            onMouseEnter={() => onHover(char.id)}
            onMouseLeave={() => onHover(null)}
            className="absolute cursor-pointer p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
            style={{
              left: x * s,
              top: SLOT.y * s,
              width: SLOT.w * s,
              height: SLOT.h * s,
              border: 0,
              background: isSel ? 'rgba(255,214,0,0.10)' : isHover ? 'rgba(255,255,255,0.06)' : 'transparent',
              boxShadow: isSel ? `0 0 0 ${s}px #ffd600, 0 0 ${6 * s}px rgba(255,214,0,0.45)` : 'none',
              transition: 'box-shadow 120ms, background 120ms',
            }}
          >
            {/* karakter berdiri di garis tanah slot */}
            <div
              className="absolute"
              style={{
                left: (SLOT.w * s - charBox) / 2,
                top: SLOT.groundY * s - charBox + 2 * P,
                animation: isSel ? 'float 2s ease-in-out infinite' : 'none',
              }}
            >
              <PixelCharacter character={char} scale={spriteScale} facing="front" animate={isSel || isHover ? 'run' : 'idle'} />
            </div>

            {/* nama di papan nama */}
            <span
              className="font-pixel absolute flex items-center justify-center text-center"
              style={{
                left: 4 * s,
                width: (SLOT.w - 8) * s,
                top: SLOT.plateY * s,
                height: SLOT.plateH * s,
                fontSize: Math.max(6, Math.round(2.6 * s)),
                color: isSel ? '#FFD700' : '#fff',
                textShadow: '1px 1px 0 #141a2e',
                lineHeight: 1.2,
              }}
            >
              {char.name}
            </span>
          </button>
        );
      })}

      {/* kotak info */}
      <div
        className="absolute flex items-center justify-between gap-3 overflow-hidden"
        style={{ left: INFO.x * s, top: INFO.y * s, width: INFO.w * s, height: INFO.h * s, padding: `${s}px ${3 * s}px` }}
      >
        {selected ? (
          <>
            <div className="min-w-0 flex-1">
              <p className="font-pixel" style={{ fontSize: Math.max(7, Math.round(2.6 * s)), color: '#FFD700', lineHeight: 1.4 }}>
                {selected.name}
              </p>
              <p className="font-pixel" style={{ fontSize: Math.max(6, Math.round(2 * s)), color: '#CBD5E1', lineHeight: 1.5 }}>
                {selected.description}
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-1">
              <StatBadge label="SPD" value={selected.speed} max={1.5} color="#5db85b" />
              <StatBadge label="JMP" value={selected.jumpPower} max={1.5} color="#87CEEB" />
            </div>
          </>
        ) : (
          <p className="font-pixel w-full text-center" style={{ fontSize: Math.max(7, Math.round(2.4 * s)), color: '#CBD5E1' }}>
            Pilih karaktermu di atas ↑
          </p>
        )}
      </div>

      {/* tombol MULAI PERMAINAN (ter-bake di gambar) */}
      <button
        type="button"
        aria-label="Mulai Permainan"
        disabled={!selected}
        onClick={onStart}
        className="absolute focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
        style={{
          left: BTN.x * s,
          top: BTN.y * s,
          width: BTN.w * s,
          height: BTN.h * s,
          border: 0,
          padding: 0,
          cursor: selected ? 'pointer' : 'not-allowed',
          // belum memilih karakter -> tombol tampak redup
          background: selected ? 'transparent' : 'rgba(20,26,46,0.68)',
        }}
        onMouseDown={(e) => selected && (e.currentTarget.style.background = 'rgba(0,0,0,0.22)')}
        onMouseUp={(e) => selected && (e.currentTarget.style.background = 'transparent')}
        onMouseEnter={(e) => selected && (e.currentTarget.style.background = 'rgba(255,255,255,0.16)')}
        onMouseLeave={(e) => selected && (e.currentTarget.style.background = 'transparent')}
      />
    </div>
  );
}

// ── TAMPILAN LAMA (layar sempit / gambar gagal) ──
function MenuFallback({ selected, hovering, onSelect, onHover, onStart }: MenuViewProps) {
  return (
    <>
      <p
        className="font-pixel mb-6 text-center"
        style={{ fontSize: 'clamp(7px, 1.5vw, 10px)', color: '#F8FAFC', textShadow: '2px 2px 0 rgba(0,0,0,0.85)', lineHeight: 2 }}
      >
        Siapa yang akan menemanimu mengumpulkan kenangan?
      </p>

      <div className="mb-6 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
        {CHARACTERS.map((char) => (
          <CharacterCard
            key={char.id}
            character={char}
            isSelected={selected?.id === char.id}
            isHovering={hovering === char.id}
            onSelect={() => onSelect(char)}
            onHover={(h) => onHover(h ? char.id : null)}
          />
        ))}
      </div>

      <div className="pixel-panel mb-6 w-full max-w-md p-4 text-center" style={{ minHeight: 68, border: '3px solid #FFD700' }}>
        {selected ? (
          <>
            <p className="font-pixel mb-2" style={{ fontSize: 10, color: '#FFD700' }}>{selected.name}</p>
            <div className="flex justify-center gap-4">
              <StatBadge label="SPD" value={selected.speed} max={1.5} color="#5db85b" />
              <StatBadge label="JMP" value={selected.jumpPower} max={1.5} color="#87CEEB" />
            </div>
          </>
        ) : (
          <p className="font-pixel" style={{ fontSize: 8, color: '#CBD5E1' }}>Pilih karaktermu di atas ↑</p>
        )}
      </div>

      <PixelActionButton
        normalSrc="/ui/elements/btn_green_normal.png"
        pressedSrc="/ui/elements/btn_green_pressed.png"
        fallbackClassName="btn-pixel"
        disabled={!selected}
        onClick={onStart}
        style={{ minWidth: 240, padding: '15px 36px' }}
      >
        <span style={{ fontSize: 'clamp(8px, 2vw, 12px)' }}>▶ MULAI PERMAINAN</span>
      </PixelActionButton>
    </>
  );
}

// ── KARTU KARAKTER (fallback) ─────────────────
interface CharacterCardProps {
  character: Character;
  isSelected: boolean;
  isHovering: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}

function CharacterCard({ character, isSelected, isHovering, onSelect, onHover }: CharacterCardProps) {
  const activeAnim = isSelected || isHovering ? 'run' : 'idle';
  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onTouchStart={() => onSelect()}
      className={`char-card flex w-full cursor-pointer flex-col items-center rounded-none px-5 py-6 transition-all ${isSelected ? 'selected' : ''}`}
      style={{ outline: 'none' }}
    >
      <div className="mb-4 flex min-h-[180px] items-center justify-center" style={{ animation: isSelected ? 'float 2s ease-in-out infinite' : 'none' }}>
        <PixelCharacter character={character} scale={3.75} facing="front" animate={activeAnim} />
      </div>
      <p className="font-pixel mb-2 text-center" style={{ fontSize: 10, color: isSelected ? '#FFD700' : '#fff', lineHeight: 1.6 }}>
        {character.name}
      </p>
      <p className="font-pixel text-center" style={{ fontSize: 7, color: '#CBD5E1', lineHeight: 1.8 }}>{character.description}</p>
      {isSelected && (
        <div className="font-pixel mt-3" style={{ fontSize: 8, color: '#FFD700', padding: '4px 8px', border: '2px solid #FFD700', background: 'rgba(241,196,15,0.12)' }}>
          ✓ DIPILIH
        </div>
      )}
    </button>
  );
}

// ── STAT BADGE ────────────────────────────────
function StatBadge({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  return (
    <div className="flex items-center gap-2 text-center">
      <p className="font-pixel" style={{ fontSize: 7, color: '#CBD5E1', width: 22, textAlign: 'left' }}>{label}</p>
      <div style={{ width: 60, height: 8, background: '#1a1a2e', border: '2px solid #374151' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color }} />
      </div>
    </div>
  );
}