'use client';

/**
 * components/ResultPopup.tsx
 * Popup hasil / rekap poin game (Menang atau Kalah).
 * Menampilkan: status + indikator syarat menang, rekap poin berbobot, statistik, dan tombol aksi.
 * Murni presentasional - data dihitung oleh lib/gameState.ts (finalBreakdown).
 */
import React, { useEffect, useState } from 'react';
import { MONSTERS } from '@/lib/gameData';
import type { ScoreBreakdown } from '@/lib/gameData';
import PixelButton from '@/components/PixelButton';

export interface ResultData {
  status: 'win' | 'lose';
  breakdown: ScoreBreakdown;
  monstersDefeated: number;
  totalMonsters: number;
  fragments: number;
  totalFragments: number;
  hp: number;
  maxHp: number;
  timeSec: number;
  mistakes: number;
  conditions: { allMonsters: boolean; allFragments: boolean };
}

interface ResultPopupProps {
  data: ResultData;
  onRestart: () => void;
  onPickCharacter: () => void;
  onHome: () => void;
}

const mmss = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

function useCountUp(target: number, ms = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function Check({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2">
      <span
        aria-hidden
        className="font-pixel flex items-center justify-center"
        style={{ width: 16, height: 16, fontSize: 10, background: ok ? '#2e7d32' : '#a52422', color: '#fff', border: '2px solid #141a2e', flexShrink: 0 }}
      >
        {ok ? '✓' : '✕'}
      </span>
      <span className="font-pixel" style={{ fontSize: 8, color: ok ? '#8cf060' : '#ff9a90', lineHeight: 1.6 }}>
        {children}
      </span>
    </li>
  );
}

function Row({ label, value, dim = false, strong = false }: { label: string; value: string; dim?: boolean; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3" style={{ opacity: dim ? 0.45 : 1 }}>
      <span className="font-pixel" style={{ fontSize: 8, color: strong ? '#ffd600' : '#cbd5e1', lineHeight: 1.7 }}>{label}</span>
      <span className="font-pixel" style={{ fontSize: strong ? 12 : 9, color: strong ? '#ffd600' : '#fff' }}>{value}</span>
    </div>
  );
}

export default function ResultPopup({ data, onRestart, onPickCharacter, onHome }: ResultPopupProps) {
  const win = data.status === 'win';
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const on = () => setNarrow(window.innerWidth < 480);
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  const btnScale = narrow ? 1.75 : 2;
  const b = data.breakdown;
  const total = useCountUp(b.total);
  const accent = win ? '#ffd600' : '#e53935';

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto sm:items-center"
      style={{ background: 'rgba(0,0,0,0.8)', padding: 12 }}
      role="dialog"
      aria-modal="true"
      aria-label={win ? 'Hasil: Menang' : 'Hasil: Kalah'}
    >
      <div style={{ width: '100%', maxWidth: 560, margin: '0 auto', background: '#2d3550', border: `4px solid ${accent}`, boxShadow: '6px 6px 0 #141a2e' }}>
        {/* header */}
        <div
          className="font-pixel text-center"
          style={{
            background: win ? 'linear-gradient(#fff176,#ffc107)' : 'linear-gradient(#ff8a80,#e53935)',
            color: win ? '#3a2a00' : '#fff', padding: '10px 8px', fontSize: 14, borderBottom: '4px solid #141a2e',
          }}
        >
          {win ? '★ MENANG! ★' : 'KALAH - DARAH HABIS'}
        </div>

        <div className="grid gap-4 sm:grid-cols-2" style={{ padding: 16 }}>
          {/* kiri: syarat + statistik */}
          <div className="flex flex-col gap-3">
            <div style={{ background: '#141a2e', border: '2px solid #46527f', padding: 10 }}>
              <p className="font-pixel" style={{ fontSize: 8, color: '#87ceeb', marginBottom: 8 }}>SYARAT MENANG</p>
              <ul className="flex flex-col gap-2">
                <Check ok={data.conditions.allMonsters}>
                  Semua monster dikalahkan ({data.monstersDefeated}/{data.totalMonsters})
                </Check>
                <Check ok={data.conditions.allFragments}>
                  Semua serpihan memori terambil ({data.fragments}/{data.totalFragments})
                </Check>
              </ul>
            </div>

            <div style={{ background: '#141a2e', border: '2px solid #46527f', padding: 10 }}>
              <p className="font-pixel" style={{ fontSize: 8, color: '#87ceeb', marginBottom: 8 }}>STATISTIK</p>
              <div className="flex flex-col gap-1.5">
                <Row label="Monster kalah" value={`${data.monstersDefeated}/${data.totalMonsters}`} />
                <Row label="Serpihan memori" value={`${data.fragments}/${data.totalFragments}`} />
                <Row label="Sisa darah" value={`${data.hp}/${data.maxHp}`} />
                <Row label="Waktu bermain" value={mmss(data.timeSec)} />
                <Row label="Jawaban salah" value={`${data.mistakes}`} />
              </div>
            </div>
          </div>

          {/* kanan: rekap poin */}
          <div style={{ background: '#141a2e', border: '2px solid #46527f', padding: 10 }}>
            <p className="font-pixel" style={{ fontSize: 8, color: '#87ceeb', marginBottom: 8 }}>REKAP POIN</p>
            <div className="flex flex-col gap-1.5">
              {MONSTERS.map((m, i) => (
                <Row key={m.id} label={`${i === 2 ? 'Boss' : `Monster ${m.id}`}: ${m.name}`} value={`+${b.monsters[i] ?? 0}`} dim={!(b.monsters[i] > 0)} />
              ))}
              <Row label="Bonus ketepatan & kecepatan" value={`+${b.questionBonus}`} dim={b.questionBonus === 0} />
              <Row label="Serpihan memori" value={`+${b.fragments}`} dim={b.fragments === 0} />
              <Row label="Bonus sisa darah" value={`+${b.hpBonus}`} dim={!win} />
              <Row label="Bonus waktu" value={`+${b.timeBonus}`} dim={!win} />
            </div>
            <div style={{ borderTop: '2px dashed #46527f', marginTop: 10, paddingTop: 10 }}>
              <Row label="TOTAL POIN" value={total.toString().padStart(4, '0')} strong />
            </div>
            {!win && (
              <p className="font-pixel" style={{ fontSize: 7, color: '#94a3b8', lineHeight: 1.8, marginTop: 12 }}>
                Bonus darah &amp; waktu hanya diberikan saat menang.
              </p>
            )}
          </div>
        </div>

        {/* aksi */}
        <div className="flex flex-wrap items-center justify-center gap-3" style={{ padding: '0 16px 16px' }}>
          <PixelButton label="MAIN LAGI" color="green" onClick={onRestart} scale={btnScale} />
          <PixelButton label="PILIH KARAKTER" color="blue" onClick={onPickCharacter} scale={btnScale} />
          <PixelButton label="KE AWAL" color="red" onClick={onHome} scale={btnScale} />
        </div>
      </div>
    </div>
  );
}