'use client';

/**
 * components/HowToPlay.tsx  —  halaman "Cara Bermain"
 * Dipakai oleh app/how-to-play/page.tsx. 5 halaman panduan (tujuan, kontrol, bertarung, rintangan & HP, poin & menang)
 * dengan navigasi tombol / titik halaman / panah keyboard.
 * Angka (jumlah monster, poin, HP, dst.) dibaca dari lib/gameData.ts sehingga selalu sinkron dengan game.
 * Gambar memakai aset memori_pack_v2 dengan fallback bila tidak ditemukan.
 */

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SunnyLandBackground from '@/components/SunnyLandBackground';
import PixelButton from '@/components/PixelButton';
import { useResolvedAsset } from '@/lib/assetPath';
import type { AssetKind } from '@/lib/assetPath';
import { FRAGMENT_SLOTS, MAX_HP, MONSTERS, SCORING, TOTAL_QUESTIONS } from '@/lib/gameData';
import { MEMORY_FRAGMENTS } from '@/contexts/GameContext';

// ── ELEMEN KECIL ──────────────────────────────────────────────
/** Satu frame dari sprite sheet horizontal (frame persegi). */
function SheetSprite({ kind, file, frames, frame = 0, size = 48, label }: {
  kind: AssetKind; file: string; frames: number; frame?: number; size?: number; label: string;
}) {
  const url = useResolvedAsset(kind, file);
  return (
    <div
      role="img"
      aria-label={label}
      style={{
        width: size, height: size, flexShrink: 0, imageRendering: 'pixelated', backgroundRepeat: 'no-repeat',
        ...(url
          ? { backgroundImage: `url(${url})`, backgroundSize: `${frames * size}px ${size}px`, backgroundPosition: `-${frame * size}px 0` }
          : { backgroundColor: '#46527f', opacity: url === undefined ? 0.35 : 0.8 }),
      }}
    />
  );
}

/** Gambar UI dari /ui/elements; disembunyikan bila gagal dimuat. */
function UiImg({ name, h, w }: { name: string; h: number; w?: number }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div style={{ width: w ?? h, height: h, background: '#46527f' }} />;
  return (
    <img
      src={`/ui/elements/${name}.png`}
      alt=""
      draggable={false}
      onError={() => setFailed(true)}
      style={{ height: h, width: w ?? 'auto', imageRendering: 'pixelated', flexShrink: 0 }}
    />
  );
}

function KeyCap({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="font-pixel"
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 26, padding: '0 6px',
        background: '#46527f', color: '#fff', fontSize: 8, border: '2px solid #1a1f33', boxShadow: '0 3px 0 #141a2e',
      }}
    >
      {children}
    </span>
  );
}

const H2 = ({ children }: { children: React.ReactNode }) => (
  <p className="font-pixel" style={{ fontSize: 11, color: '#ffd600', marginBottom: 10, lineHeight: 1.6 }}>{children}</p>
);
const P = ({ children, dim = false }: { children: React.ReactNode; dim?: boolean }) => (
  <p className="font-pixel" style={{ fontSize: 8, color: dim ? '#94a3b8' : '#e2e8f0', lineHeight: 2.1, marginBottom: 8 }}>{children}</p>
);
const Box = ({ title, children }: { title?: string; children: React.ReactNode }) => (
  <div style={{ background: '#141a2e', border: '2px solid #46527f', padding: 12 }}>
    {title && <p className="font-pixel" style={{ fontSize: 8, color: '#87ceeb', marginBottom: 8 }}>{title}</p>}
    {children}
  </div>
);
const Row = ({ left, right }: { left: React.ReactNode; right: React.ReactNode }) => (
  <div className="flex items-center justify-between" style={{ gap: 10, padding: '5px 0' }}>
    <div className="flex items-center" style={{ gap: 6, flexWrap: 'wrap' }}>{left}</div>
    <span className="font-pixel" style={{ fontSize: 8, color: '#e2e8f0', textAlign: 'right' }}>{right}</span>
  </div>
);

// ── ISI HALAMAN ───────────────────────────────────────────────
function PageGoal() {
  const gems = ['KENANGAN', 'MEMORI', 'INGATAN', 'KISAH'];
  return (
    <>
      <H2>TUJUAN PERMAINAN</H2>
      <P>
        Jelajahi Negeri Sunny Land, kumpulkan {Math.min(MEMORY_FRAGMENTS.length, FRAGMENT_SLOTS)} serpihan memori yang tersebar,
        lalu kalahkan {MONSTERS.length} monster penjaga ingatan dengan menjawab soal kartu.
      </P>
      <P>Kamu MENANG hanya jika SEMUA monster kalah DAN SEMUA serpihan memori terambil.</P>
      <div className="grid gap-3 sm:grid-cols-2" style={{ marginTop: 6 }}>
        <Box title="SERPIHAN MEMORI">
          <div className="flex flex-wrap items-end" style={{ gap: 12 }}>
            {gems.map((g, i) => (
              <div key={g} className="text-center">
                <SheetSprite kind="items" file="serpihan_kenangan_sheet.png" frames={16} frame={i * 4} size={32} label={g} />
                <p className="font-pixel" style={{ fontSize: 6, color: '#cbd5e1', marginTop: 4 }}>{g}</p>
              </div>
            ))}
          </div>
        </Box>
        <Box title="MONSTER PENJAGA">
          <div className="flex flex-wrap items-end" style={{ gap: 12 }}>
            {MONSTERS.map((m) => (
              <div key={m.id} className="text-center">
                <SheetSprite kind="monsters" file={m.sheet} frames={9} frame={0} size={m.id === 3 ? 56 : 44} label={m.name} />
                <p className="font-pixel" style={{ fontSize: 6, color: '#cbd5e1', marginTop: 4 }}>
                  {m.id === 3 ? 'BOSS' : `MONSTER ${m.id}`} · {m.questions.length} SOAL
                </p>
              </div>
            ))}
          </div>
        </Box>
      </div>
    </>
  );
}

function PageControls() {
  return (
    <>
      <H2>KONTROL</H2>
      <div className="grid gap-3 sm:grid-cols-2">
        <Box title="KOMPUTER (KEYBOARD & MOUSE)">
          <Row left={<><KeyCap>W</KeyCap><KeyCap>A</KeyCap><KeyCap>S</KeyCap><KeyCap>D</KeyCap></>} right="GERAK" />
          <Row left={<><KeyCap>←</KeyCap><KeyCap>→</KeyCap></>} right="GERAK" />
          <Row left={<KeyCap>SPACE</KeyCap>} right="LOMPAT" />
          <Row left={<KeyCap>KLIK KIRI</KeyCap>} right="SERANG" />
          <Row left={<><KeyCap>ESC</KeyCap><KeyCap>P</KeyCap></>} right="JEDA" />
        </Box>
        <Box title="PONSEL (LAYAR SENTUH)">
          <Row left={<><UiImg name="dpad_left_normal" h={30} /><UiImg name="dpad_right_normal" h={30} /></>} right="GERAK KIRI / KANAN" />
          <Row left={<UiImg name="dpad_up_normal" h={30} />} right="LOMPAT" />
          <Row left={<UiImg name="btn_green_normal" h={26} />} right="LOMPAT (JUMP)" />
          <Row left={<UiImg name="btn_attack" h={30} />} right="SERANG" />
          <Row left={<KeyCap>II</KeyCap>} right="JEDA" />
        </Box>
      </div>
      <P dim>Tips: tebas monster dari jarak dekat. Tebasan yang mengenai monster membuka soal.</P>
    </>
  );
}

function PageBattle() {
  const steps = [
    'Dekati monster penjaga, lalu SERANG. Dunia berhenti dan soal muncul.',
    'Kartu terbuka beberapa detik: HAFALKAN opsi jawabannya.',
    'Kartu menutup dan DIACAK. Ikuti posisi kartu yang benar.',
    'PILIH satu kartu jawaban (klik / sentuh, atau tombol 1-4) sebelum waktu habis.',
    'BENAR: lanjut ke soal berikutnya. Semua soal monster benar = monster KALAH dan jalan terbuka.',
    'SALAH: darah -1, monster memukul, dan kamu kembali ke depan monster untuk mencoba lagi.',
  ];
  return (
    <>
      <H2>BERTARUNG DENGAN SOAL</H2>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {steps.map((t, i) => (
            <li key={i} className="flex items-start" style={{ gap: 8, marginBottom: 6 }}>
              <span className="font-pixel" style={{ flexShrink: 0, width: 18, height: 18, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#ffd600', color: '#1a1f33', fontSize: 8 }}>
                {i + 1}
              </span>
              <span className="font-pixel" style={{ fontSize: 8, color: '#e2e8f0', lineHeight: 1.9 }}>{t}</span>
            </li>
          ))}
        </ol>
        <div className="flex items-center justify-center" style={{ gap: 8 }}>
          <UiImg name="card_front_44x60_A" h={60} />
          <UiImg name="card_back_44x60" h={60} />
          <UiImg name="card_back_44x60" h={60} />
        </div>
      </div>
      <P dim>Total {TOTAL_QUESTIONS} soal: Monster 1 ({MONSTERS[0].questions.length}), Monster 2 ({MONSTERS[1].questions.length}), Boss ({MONSTERS[2].questions.length}).</P>
    </>
  );
}

function PageHazards() {
  const obs = [
    { name: 'BATU', frame: 0 },
    { name: 'SEMAK BERDURI', frame: 1 },
    { name: 'BLOK AKAR', frame: 2 },
  ];
  return (
    <>
      <H2>RINTANGAN &amp; DARAH (HP)</H2>
      <P>Rintangan di lintasan mengurangi 1 darah. Lompati rintangan! Setelah terkena, kamu kebal sebentar agar tidak tersangkut.</P>
      <div className="grid gap-3 sm:grid-cols-2">
        <Box title="RINTANGAN (-1 HP)">
          <div className="flex items-end" style={{ gap: 14 }}>
            {obs.map((o) => (
              <div key={o.name} className="text-center">
                <SheetSprite kind="obstacles" file="obstacles_sheet.png" frames={3} frame={o.frame} size={40} label={o.name} />
                <p className="font-pixel" style={{ fontSize: 6, color: '#cbd5e1', marginTop: 4 }}>{o.name}</p>
              </div>
            ))}
          </div>
        </Box>
        <Box title={`DARAH: ${MAX_HP} HATI`}>
          <div className="flex items-center" style={{ gap: 4, marginBottom: 8 }}>
            {Array.from({ length: MAX_HP }).map((_, i) => <UiImg key={i} name="heart_full" h={22} />)}
          </div>
          <P dim>Jawaban salah &amp; rintangan = -1 hati. Darah habis = KALAH.</P>
        </Box>
      </div>
    </>
  );
}

function PageScoring() {
  const checks = [
    `Semua ${MONSTERS.length} monster dikalahkan`,
    `Semua ${Math.min(MEMORY_FRAGMENTS.length, FRAGMENT_SLOTS)} serpihan memori terambil`,
  ];
  return (
    <>
      <H2>POIN &amp; KEMENANGAN</H2>
      <div className="grid gap-3 sm:grid-cols-2">
        <Box title="POIN DASAR">
          {MONSTERS.map((m, i) => (
            <Row key={m.id} left={<span className="font-pixel" style={{ fontSize: 8, color: '#cbd5e1' }}>{i === 2 ? 'BOSS' : `MONSTER ${m.id}`}: {m.name.toUpperCase()}</span>} right={`+${m.weight}`} />
          ))}
          <Row left={<span className="font-pixel" style={{ fontSize: 8, color: '#cbd5e1' }}>SERPIHAN MEMORI</span>} right="+10 s/d +30" />
        </Box>
        <Box title="BONUS">
          <Row left={<span className="font-pixel" style={{ fontSize: 8, color: '#cbd5e1' }}>BENAR PERCOBAAN PERTAMA</span>} right={`+${SCORING.firstTryBonus}`} />
          <Row left={<span className="font-pixel" style={{ fontSize: 8, color: '#cbd5e1' }}>BENAR SETELAH MENGULANG</span>} right={`+${SCORING.retryBonus}`} />
          <Row left={<span className="font-pixel" style={{ fontSize: 8, color: '#cbd5e1' }}>JAWAB CEPAT</span>} right={`s/d +${SCORING.speedBonusMax}`} />
          <Row left={<span className="font-pixel" style={{ fontSize: 8, color: '#cbd5e1' }}>SISA DARAH (MENANG)</span>} right={`+${SCORING.hpBonusPerHeart}/hati`} />
          <Row left={<span className="font-pixel" style={{ fontSize: 8, color: '#cbd5e1' }}>WAKTU (MENANG)</span>} right={`s/d +${SCORING.timeBonusMax}`} />
        </Box>
      </div>
      <div style={{ marginTop: 12 }}>
        <Box title="SYARAT MENANG (KEDUANYA HARUS TERPENUHI)">
          {checks.map((c) => (
            <div key={c} className="flex items-center" style={{ gap: 8, marginBottom: 6 }}>
              <span aria-hidden className="font-pixel" style={{ width: 16, height: 16, background: '#2e7d32', color: '#fff', fontSize: 10, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #141a2e' }}>✓</span>
              <span className="font-pixel" style={{ fontSize: 8, color: '#8cf060', lineHeight: 1.7 }}>{c}</span>
            </div>
          ))}
        </Box>
      </div>
    </>
  );
}

const PAGES: Array<{ title: string; render: () => React.ReactNode }> = [
  { title: 'TUJUAN', render: () => <PageGoal /> },
  { title: 'KONTROL', render: () => <PageControls /> },
  { title: 'BERTARUNG', render: () => <PageBattle /> },
  { title: 'RINTANGAN', render: () => <PageHazards /> },
  { title: 'POIN', render: () => <PageScoring /> },
];

// ── HALAMAN ───────────────────────────────────────────────────
export default function HowToPlay() {
  const router = useRouter();
  const [page, setPage] = useState(0);
  const last = PAGES.length - 1;

  const prev = () => setPage((p) => Math.max(0, p - 1));
  const next = () => (page === last ? router.push('/menu') : setPage((p) => Math.min(last, p + 1)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') setPage((p) => Math.max(0, p - 1));
      else if (e.key === 'ArrowRight') setPage((p) => Math.min(PAGES.length - 1, p + 1));
      else if (e.key === 'Escape') router.push('/');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [router]);

  return (
    <div className="relative flex w-full flex-col overflow-hidden" style={{ minHeight: '100svh' }}>
      <SunnyLandBackground variant="menu" animateAtmosphere />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(15,23,42,0.25) 0%, rgba(26,26,46,0.85) 100%)' }} />

      {/* header */}
      <div className="relative z-10 flex items-center justify-between" style={{ padding: '12px 12px 4px' }}>
        <PixelButton label="← KEMBALI" color="red" scale={1.75} onClick={() => router.push('/')} />
        <span className="font-pixel" style={{ fontSize: 8, color: '#fff', textShadow: '1px 1px 0 #000' }}>{page + 1} / {PAGES.length}</span>
      </div>

      {/* panel */}
      <div className="relative z-10 flex flex-1 items-center justify-center" style={{ padding: 12 }}>
        <div style={{ width: '100%', maxWidth: 760, background: '#2d3550', border: '4px solid #ffd600', boxShadow: '6px 6px 0 #141a2e' }}>
          <div
            className="font-pixel text-center"
            style={{ background: 'linear-gradient(#fff176,#ffc107)', color: '#3a2a00', padding: '10px 8px', fontSize: 13, borderBottom: '4px solid #141a2e' }}
          >
            CARA BERMAIN · {PAGES[page].title}
          </div>

          <div style={{ padding: 16, minHeight: 300 }} role="region" aria-live="polite">
            {PAGES[page].render()}
          </div>

          {/* navigasi */}
          <div className="flex flex-wrap items-center justify-between" style={{ gap: 10, padding: '0 16px 16px' }}>
            <PixelButton label="SEBELUMNYA" color="blue" scale={1.75} onClick={prev} disabled={page === 0} />
            <div className="flex items-center" style={{ gap: 6 }} aria-label="Halaman panduan">
              {PAGES.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  aria-label={`Halaman ${i + 1}: ${p.title}`}
                  aria-current={i === page}
                  onClick={() => setPage(i)}
                  style={{ width: 12, height: 12, padding: 0, border: '2px solid #141a2e', background: i === page ? '#ffd600' : '#46527f', cursor: 'pointer' }}
                />
              ))}
            </div>
            <PixelButton label={page === last ? 'MULAI MAIN' : 'SELANJUTNYA'} color="green" scale={1.75} onClick={next} />
          </div>
        </div>
      </div>
    </div>
  );
}