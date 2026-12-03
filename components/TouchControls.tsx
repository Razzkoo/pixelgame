'use client';

/**
 * components/TouchControls.tsx
 * D-pad + tombol aksi (SERANG & LONCAT) untuk layar sentuh. RESPONSIF:
 *  - ukuran tombol menyesuaikan lebar layar (tidak terpotong di ponsel kecil)
 *  - diposisikan `absolute` di dasar area game (di panel kontrol bawah saat portrait, melayang di atas kanvas saat landscape)
 *  - `active={false}` -> disembunyikan & semua gerak dihentikan (saat popup soal / jeda / hasil)
 * Event window: game_left, game_right, game_stop_h, game_jump, game_attack (didengarkan lib/kaboomGame.ts).
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { touchBtnSize } from '@/lib/gameData';

function dispatch(name: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(name));
  }
}

interface TouchControlsProps {
  /** Tampilkan juga di desktop (untuk testing) */
  forceShow?: boolean;
  /** false -> kontrol disembunyikan & semua gerak dihentikan */
  active?: boolean;
}

interface PadButtonProps {
  normalSrc: string;
  pressedSrc: string;
  fallbackLabel: string;
  ariaLabel: string;
  size: number;
  disabled?: boolean;
  onPressStart?: () => void;
  onPressEnd?: () => void;
}

function PixelPadButton({ normalSrc, pressedSrc, fallbackLabel, ariaLabel, size, disabled = false, onPressStart, onPressEnd }: PadButtonProps) {
  const [pressed, setPressed] = useState(false);
  const [failedSrc, setFailedSrc] = useState<Record<string, boolean>>({});

  const activeSrc = pressed ? pressedSrc : normalSrc;
  const imgFailed = Boolean(failedSrc[activeSrc]);

  const handleDown = (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (disabled) return;
    setPressed(true);
    onPressStart?.();
  };

  const handleUp = (e?: React.SyntheticEvent) => {
    e?.preventDefault();
    if (!pressed) return;
    setPressed(false);
    onPressEnd?.();
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onTouchStart={handleDown}
      onTouchEnd={handleUp}
      onTouchCancel={handleUp}
      onMouseDown={handleDown}
      onMouseUp={handleUp}
      onMouseLeave={handleUp}
      aria-label={ariaLabel}
      className={`relative flex items-center justify-center select-none transition-transform duration-75 ${
        disabled ? 'cursor-default opacity-45' : 'cursor-pointer active:scale-95'
      }`}
      style={{ width: size, height: size, imageRendering: 'pixelated', touchAction: 'none', padding: 0, border: 0, background: 'transparent' }}
    >
      {!imgFailed ? (
        <img
          src={activeSrc}
          alt={ariaLabel}
          onError={() => setFailedSrc((prev) => ({ ...prev, [activeSrc]: true }))}
          draggable={false}
          className="h-full w-full object-contain [image-rendering:pixelated]"
        />
      ) : (
        <span className="font-pixel flex h-full w-full items-center justify-center border-2 border-white/70 bg-slate-900/80 text-xs text-white">
          {fallbackLabel}
        </span>
      )}
    </button>
  );
}

export default function TouchControls({ forceShow = false, active = true }: TouchControlsProps) {
  const leftRef = useRef(false);
  const rightRef = useRef(false);
  const [jumpPressed, setJumpPressed] = useState(false);
  const [jumpBtnFailed, setJumpBtnFailed] = useState(false);
  const [atkPressed, setAtkPressed] = useState(false);
  const [atkBtnFailed, setAtkBtnFailed] = useState(false);
  const [vw, setVw] = useState(390);

  useEffect(() => {
    const on = () => setVw(window.innerWidth);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  // ukuran tombol: 44 px (ponsel kecil) .. 60 px (tablet); lebar total selalu muat di layar
  const btn = touchBtnSize(vw);
  const atk = btn + 8;
  const jumpW = Math.round(btn * 1.5);
  const showControls = forceShow || vw < 768;

  const startLeft = useCallback(() => {
    if (leftRef.current) return;
    leftRef.current = true;
    const loop = () => {
      if (!leftRef.current) return;
      dispatch('game_left');
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }, []);

  const stopLeft = useCallback(() => {
    leftRef.current = false;
    dispatch('game_stop_h');
  }, []);

  const startRight = useCallback(() => {
    if (rightRef.current) return;
    rightRef.current = true;
    const loop = () => {
      if (!rightRef.current) return;
      dispatch('game_right');
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }, []);

  const stopRight = useCallback(() => {
    rightRef.current = false;
    dispatch('game_stop_h');
  }, []);

  const handleJumpDown = useCallback((e: React.SyntheticEvent) => {
    e.preventDefault();
    setJumpPressed(true);
    dispatch('game_jump');
  }, []);
  const handleJumpUp = useCallback((e?: React.SyntheticEvent) => {
    e?.preventDefault();
    setJumpPressed(false);
  }, []);

  const handleAtkDown = useCallback((e: React.SyntheticEvent) => {
    e.preventDefault();
    setAtkPressed(true);
    dispatch('game_attack');
  }, []);
  const handleAtkUp = useCallback((e?: React.SyntheticEvent) => {
    e?.preventDefault();
    setAtkPressed(false);
  }, []);

  // Saat tidak aktif: hentikan loop gerak agar karakter tidak "terus berjalan" setelah popup ditutup
  useEffect(() => {
    if (!active) {
      leftRef.current = false;
      rightRef.current = false;
      setJumpPressed(false);
      setAtkPressed(false);
      dispatch('game_stop_h');
    }
  }, [active]);

  if (!showControls) return null;

  const jumpBtnSrc = jumpPressed ? '/ui/elements/btn_green_pressed.png' : '/ui/elements/btn_green_normal.png';

  return (
    <div
      className="pointer-events-none absolute right-0 bottom-0 left-0 z-50 flex items-end justify-between"
      style={{
        padding: '8px 10px calc(12px + env(safe-area-inset-bottom, 0px))',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.35))',
        visibility: active ? 'visible' : 'hidden',
      }}
    >
      {/* ── D-PAD KIRI ── */}
      <div className="pointer-events-auto flex items-center" style={{ gap: 4 }}>
        <PixelPadButton
          normalSrc="/ui/elements/dpad_left_normal.png"
          pressedSrc="/ui/elements/dpad_left_pressed.png"
          fallbackLabel="◀"
          ariaLabel="Move Left"
          size={btn}
          onPressStart={startLeft}
          onPressEnd={stopLeft}
        />
        <div className="flex flex-col" style={{ gap: 4 }}>
          <PixelPadButton
            normalSrc="/ui/elements/dpad_up_normal.png"
            pressedSrc="/ui/elements/dpad_up_pressed.png"
            fallbackLabel="▲"
            ariaLabel="Jump"
            size={btn}
            onPressStart={() => dispatch('game_jump')}
          />
          <PixelPadButton
            normalSrc="/ui/elements/dpad_down_normal.png"
            pressedSrc="/ui/elements/dpad_down_pressed.png"
            fallbackLabel="▼"
            ariaLabel="Down (unused)"
            size={btn}
            disabled
          />
        </div>
        <PixelPadButton
          normalSrc="/ui/elements/dpad_right_normal.png"
          pressedSrc="/ui/elements/dpad_right_pressed.png"
          fallbackLabel="▶"
          ariaLabel="Move Right"
          size={btn}
          onPressStart={startRight}
          onPressEnd={stopRight}
        />
      </div>

      {/* ── TOMBOL AKSI: SERANG (pedang) + LONCAT ── */}
      <div className="pointer-events-auto flex items-end" style={{ gap: 10 }}>
        <button
          type="button"
          onTouchStart={handleAtkDown}
          onTouchEnd={handleAtkUp}
          onTouchCancel={handleAtkUp}
          onMouseDown={handleAtkDown}
          onMouseUp={handleAtkUp}
          onMouseLeave={handleAtkUp}
          aria-label="Serang (pedang)"
          className="relative flex cursor-pointer items-center justify-center select-none"
          style={{
            width: atk,
            height: atk,
            padding: 0,
            border: 0,
            background: 'transparent',
            touchAction: 'none',
            imageRendering: 'pixelated',
            transform: atkPressed ? 'translateY(3px) scale(0.95)' : 'none',
            filter: atkPressed ? 'brightness(0.85)' : 'none',
            transition: 'transform 60ms, filter 60ms',
          }}
        >
          {!atkBtnFailed ? (
            <img
              src="/ui/elements/btn_attack.png"
              alt="Serang"
              onError={() => setAtkBtnFailed(true)}
              draggable={false}
              className="h-full w-full object-contain [image-rendering:pixelated]"
            />
          ) : (
            <span className="font-pixel flex h-full w-full items-center justify-center border-2 border-red-200 bg-red-600/90 text-[10px] text-white">⚔</span>
          )}
        </button>

        <button
          type="button"
          onTouchStart={handleJumpDown}
          onTouchEnd={handleJumpUp}
          onTouchCancel={handleJumpUp}
          onMouseDown={handleJumpDown}
          onMouseUp={handleJumpUp}
          onMouseLeave={handleJumpUp}
          aria-label="Jump (Action Button)"
          className="relative flex cursor-pointer items-center justify-center select-none active:scale-95"
          style={{ width: jumpW, height: atk, padding: 0, border: 0, background: 'transparent', touchAction: 'none', imageRendering: 'pixelated' }}
        >
          {!jumpBtnFailed ? (
            <img
              src={jumpBtnSrc}
              alt="Jump"
              onError={() => setJumpBtnFailed(true)}
              draggable={false}
              className="h-full w-full object-fill [image-rendering:pixelated]"
            />
          ) : (
            <span className="font-pixel flex h-full w-full items-center justify-center border-2 border-emerald-200 bg-emerald-600/90 text-[10px] text-white">JUMP</span>
          )}
          <span className="font-pixel pointer-events-none absolute text-white drop-shadow-[0_2px_0_rgba(0,0,0,0.85)]" style={{ fontSize: 8 }}>
            JUMP
          </span>
        </button>
      </div>
    </div>
  );
}