'use client';

/**
 * app/menu/page.tsx  —  PAGE 2: Character Selection Menu
 * Player picks a character (fico, oyen, kai) before entering the game.
 * Selected character is passed via URL query param to the game page.
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SunnyLandBackground from '@/components/SunnyLandBackground';
import PixelCharacter from '@/components/PixelCharacter';
import { CHARACTERS, Character, useGame } from '@/contexts/GameContext';

interface SpriteButtonProps {
  normalSrc: string;
  pressedSrc: string;
  fallbackClassName: string;
  disabled?: boolean;
  onClick: () => void;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

function PixelActionButton({
  normalSrc,
  pressedSrc,
  fallbackClassName,
  disabled = false,
  onClick,
  style,
  children,
}: SpriteButtonProps) {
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
      style={{
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        imageRendering: 'pixelated',
        ...style,
      }}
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
      <span className="font-pixel relative z-10 text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]">
        {children}
      </span>
    </button>
  );
}

export default function MenuPage() {
  const router = useRouter();
  const { setSelectedCharacter } = useGame();
  const [selected, setSelected] = useState<Character | null>(null);
  const [hovering, setHovering] = useState<string | null>(null);

  const handleSelect = (char: Character) => {
    setSelected(char);
    setSelectedCharacter(char);
  };

  const handleStart = () => {
    if (!selected) return;
    setSelectedCharacter(selected);
    router.push(`/game?character=${selected.id}`);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && selected) {
        e.preventDefault();
        router.push(`/game?character=${selected.id}`);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected, router]);

  return (
    <div
      className="relative flex min-h-screen w-full flex-col overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* ── BACKGROUND ── */}
      <SunnyLandBackground variant="menu" animateAtmosphere />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(15,23,42,0.18) 0%, rgba(26,26,46,0.82) 100%)',
        }}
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

        <h2
          className="font-pixel text-center"
          style={{
            fontSize: 'clamp(8px, 2vw, 14px)',
            color: '#FFD700',
            textShadow: '2px 2px 0 #000',
          }}
        >
          PILIH KARAKTER
        </h2>

        <div className="hidden w-[100px] sm:block" />
      </div>

      {/* ── MAIN CONTENT ── */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-6">
        <p
          className="font-pixel mb-8 text-center"
          style={{
            fontSize: 'clamp(7px, 1.5vw, 10px)',
            color: '#F8FAFC',
            textShadow: '2px 2px 0 rgba(0,0,0,0.85)',
            lineHeight: 2,
          }}
        >
          Siapa yang akan menemanimu mengumpulkan kenangan?
        </p>

        {/* ── CHARACTER CARDS ── */}
        <div className="mb-8 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {CHARACTERS.map((char) => (
            <CharacterCard
              key={char.id}
              character={char}
              isSelected={selected?.id === char.id}
              isHovering={hovering === char.id}
              onSelect={() => handleSelect(char)}
              onHover={(h) => setHovering(h ? char.id : null)}
            />
          ))}
        </div>

        {/* ── SELECTED INFO ── */}
        <div
          className="pixel-panel mb-6 w-full max-w-md p-4 text-center"
          style={{ minHeight: 68, border: '3px solid #FFD700' }}
        >
          {selected ? (
            <>
              <p className="font-pixel mb-2" style={{ fontSize: 10, color: '#FFD700' }}>
                {selected.name}
              </p>
              <div className="flex justify-center gap-4">
                <StatBadge label="SPD" value={selected.speed} max={1.5} color="#5db85b" />
                <StatBadge label="JMP" value={selected.jumpPower} max={1.5} color="#87CEEB" />
              </div>
            </>
          ) : (
            <p className="font-pixel" style={{ fontSize: 8, color: '#CBD5E1' }}>
              Pilih karaktermu di atas ↑
            </p>
          )}
        </div>

        {/* ── START BUTTON ── */}
        <PixelActionButton
          normalSrc="/ui/elements/btn_blue_normal.png"
          pressedSrc="/ui/elements/btn_blue_pressed.png"
          fallbackClassName="btn-pixel btn-pixel-purple"
          disabled={!selected}
          onClick={handleStart}
          style={{
            minWidth: 240,
            padding: '15px 36px',
          }}
        >
          <span style={{ fontSize: 'clamp(8px, 2vw, 12px)' }}>▶ MULAI PERMAINAN</span>
        </PixelActionButton>

        <p
          className="font-pixel mt-4"
          style={{
            fontSize: 7,
            color: '#E0F2FE',
            textShadow: '1px 1px 0 rgba(0,0,0,0.8)',
          }}
        >
          Tekan ENTER setelah memilih karakter
        </p>
      </div>
      
    </div>
  );
}

// ── CHARACTER CARD ────────────────────────────

interface CharacterCardProps {
  character: Character;
  isSelected: boolean;
  isHovering: boolean;
  onSelect: () => void;
  onHover: (h: boolean) => void;
}

function CharacterCard({
  character,
  isSelected,
  isHovering,
  onSelect,
  onHover,
}: CharacterCardProps) {
  const activeAnim = isSelected || isHovering ? 'run' : 'idle';

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onTouchStart={() => onSelect()}
      className={`char-card flex w-full cursor-pointer flex-col items-center rounded-none px-5 py-6 transition-all ${
        isSelected ? 'selected' : ''
      }`}
      style={{ outline: 'none' }}
    >
      {/* Character sprite besar menghadap depan */}
      <div
        className="mb-4 flex min-h-[180px] items-center justify-center"
        style={{
          animation: isSelected ? 'float 2s ease-in-out infinite' : 'none',
        }}
      >
        <PixelCharacter
          character={character}
          scale={3.75}
          facing="front"
          animate={activeAnim}
        />
      </div>

      {/* Name */}
      <p
        className="font-pixel mb-2 text-center"
        style={{
          fontSize: 10,
          color: isSelected ? '#FFD700' : '#fff',
          lineHeight: 1.6,
        }}
      >
        {character.name}
      </p>

      {/* Description */}
      <p
        className="font-pixel text-center"
        style={{ fontSize: 7, color: '#CBD5E1', lineHeight: 1.8 }}
      >
        {character.description}
      </p>

      {/* Selected badge */}
      {isSelected && (
        <div
          className="font-pixel mt-3"
          style={{
            fontSize: 8,
            color: '#FFD700',
            padding: '4px 8px',
            border: '2px solid #FFD700',
            background: 'rgba(241,196,15,0.12)',
          }}
        >
          ✓ DIPILIH
        </div>
      )}
    </button>
  );
}

// ── STAT BADGE ────────────────────────────────

function StatBadge({
  label,
  value,
  max,
  color,
}: {
  label: string;
  value: number;
  max: number;
  color: string;
}) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  return (
    <div className="text-center">
      <p className="font-pixel mb-1" style={{ fontSize: 7, color: '#CBD5E1' }}>
        {label}
      </p>
      <div
        style={{
          width: 60,
          height: 8,
          background: '#1a1a2e',
          border: '2px solid #374151',
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            background: color,
          }}
        />
      </div>
    </div>
  );
}