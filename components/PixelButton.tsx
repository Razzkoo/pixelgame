'use client';

/**
 * components/PixelButton.tsx
 * Tombol pixel memakai aset UI kit (/ui/elements/btn_<warna>_normal|pressed.png, 96x24 px seni)
 * dengan fallback CSS bila gambar tidak ditemukan.
 */
import React, { useState } from 'react';

export type PixelButtonColor = 'green' | 'red' | 'blue' | 'gold';

const FALLBACK: Record<PixelButtonColor, { bg: string; border: string; text: string }> = {
  green: { bg: '#4caf50', border: '#173a1c', text: '#ffffff' },
  red: { bg: '#e53935', border: '#4a1010', text: '#ffffff' },
  blue: { bg: '#2b9be0', border: '#0f2f4f', text: '#ffffff' },
  gold: { bg: '#ffc107', border: '#5a3b00', text: '#3a2a00' },
};

interface PixelButtonProps {
  label: string;
  onClick: () => void;
  color?: PixelButtonColor;
  /** skala dari ukuran seni 96x24 (default 2 -> 192x48) */
  scale?: number;
  /** lebar seni; tombol dibuat dengan gambar 96 px lalu diregangkan secara horizontal bila > 96 */
  artWidth?: number;
  disabled?: boolean;
  className?: string;
}

export default function PixelButton({
  label,
  onClick,
  color = 'green',
  scale = 2,
  artWidth = 96,
  disabled = false,
  className = '',
}: PixelButtonProps) {
  const [pressed, setPressed] = useState(false);
  const [failed, setFailed] = useState(false);
  const w = artWidth * scale;
  const h = 24 * scale;
  const fb = FALLBACK[color];
  const src = `/ui/elements/btn_${color}_${pressed ? 'pressed' : 'normal'}.png`;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      aria-label={label}
      className={`relative select-none ${disabled ? 'opacity-50' : 'cursor-pointer'} ${className}`}
      style={{ width: w, height: h, padding: 0, border: 0, background: 'transparent', imageRendering: 'pixelated' }}
    >
      {!failed ? (
        <img
          src={src}
          alt=""
          draggable={false}
          onError={() => setFailed(true)}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', imageRendering: 'pixelated' }}
        />
      ) : (
        <span
          style={{
            position: 'absolute', inset: 0, background: fb.bg, border: `3px solid ${fb.border}`,
            boxShadow: pressed ? 'none' : `0 4px 0 ${fb.border}`, transform: pressed ? 'translateY(3px)' : 'none',
          }}
        />
      )}
      <span
        className="font-pixel absolute inset-0 flex items-center justify-center"
        style={{
          fontSize: Math.round(4 * scale),
          color: FALLBACK[color].text,
          textShadow: color === 'gold' ? 'none' : '0 2px 0 rgba(0,0,0,0.45)',
          transform: pressed ? 'translateY(2px)' : 'none',
          paddingBottom: Math.round(2 * scale),
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </button>
  );
}