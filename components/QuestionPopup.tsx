'use client';

/**
 * components/QuestionPopup.tsx
 * Popup soal pilihan ganda berbasis kartu.
 *
 * Tahap (stage):
 *   reveal   -> semua kartu terbuka (opsi terlihat) + hitung mundur
 *   closing  -> kartu membalik tertutup
 *   shuffle  -> kartu diacak (posisi saling bertukar dengan animasi)
 *   pick     -> pemain memilih satu kartu (klik / tombol 1-4), ada batas waktu
 *   feedback -> kartu pilihan terbuka (benar/salah), lalu onAnswered() dipanggil
 *
 * Aset (opsional, ada fallback CSS): /ui/elements/card_back_44x60.png, card_front_44x60_{A-D}.png
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { MonsterConfig, QuizQuestion } from '@/lib/gameData';
import { useResolvedAsset } from '@/lib/assetPath';

type Stage = 'reveal' | 'closing' | 'shuffle' | 'pick' | 'feedback';
type Verdict = 'correct' | 'wrong' | 'timeout' | null;

const REVEAL_MS = 5000;
const CLOSE_MS = 700;
const SWAP_COUNT = 7;
const SWAP_MS = 320;
const PICK_MS = 15000;
const FEEDBACK_MS = 1600;
const ART_W = 44;
const ART_H = 60;
const LETTERS = ['A', 'B', 'C', 'D'] as const;

interface QuestionPopupProps {
  monster: MonsterConfig;
  question: QuizQuestion;
  questionNo: number;
  questionTotal: number;
  hp: number;
  maxHp: number;
  /** dipanggil setelah umpan balik selesai; ms = lama menjawab sejak kartu selesai diacak */
  onAnswered: (correct: boolean, ms: number) => void;
}

// ── GAMBAR DENGAN FALLBACK ────────────────────────────────────
function CardImg({ src, fallback }: { src: string; fallback: React.ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      onError={() => setFailed(true)}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', imageRendering: 'pixelated' }}
    />
  );
}

export default function QuestionPopup({
  monster, question, questionNo, questionTotal, hp, maxHp, onAnswered,
}: QuestionPopupProps) {
  const [stage, setStage] = useState<Stage>('reveal');
  const [order, setOrder] = useState<number[]>([0, 1, 2, 3]); // order[slot] = id kartu
  const [faceUp, setFaceUp] = useState<boolean[]>([true, true, true, true]); // per id kartu
  const [selected, setSelected] = useState<number | null>(null);
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [remaining, setRemaining] = useState(REVEAL_MS);
  const [vw, setVw] = useState(1024);
  const [vh, setVh] = useState(768);

  const answered = useRef(false);
  const pickStart = useRef(0);
  const doneTimer = useRef<number | null>(null);
  const thumbUrl = useResolvedAsset('monsters', monster.sheet);

  // ── UKURAN LAYAR ────────────────────────────────────────────
  useEffect(() => {
    const on = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
    };
    on();
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);

  const wide = vw >= 640;
  // layar lebar & tinggi cukup: kartu 3x; landscape ponsel (pendek) atau portrait: kartu 2x
  const scale = wide && vh >= 560 ? 3 : 2;
  const cols = wide ? 4 : 2;
  const gap = scale === 3 ? 14 : 10;
  const cardW = ART_W * scale;
  const cardH = ART_H * scale;
  const rows = Math.ceil(4 / cols);
  const areaW = cols * cardW + (cols - 1) * gap;
  const areaH = rows * cardH + (rows - 1) * gap;
  const slotPos = (slot: number) => ({
    x: (slot % cols) * (cardW + gap),
    y: Math.floor(slot / cols) * (cardH + gap),
  });
  const slotOf = (cardId: number) => order.indexOf(cardId);

  // ── JAWAB ───────────────────────────────────────────────────
  const finish = (cardId: number | null) => {
    if (answered.current) return;
    answered.current = true;
    const correct = cardId === question.answerIndex;
    setSelected(cardId);
    setVerdict(cardId === null ? 'timeout' : correct ? 'correct' : 'wrong');
    setStage('feedback');
    // buka kartu pilihan + kartu yang benar
    setFaceUp([0, 1, 2, 3].map((id) => id === cardId || id === question.answerIndex));
    const ms = performance.now() - pickStart.current;
    doneTimer.current = window.setTimeout(() => onAnswered(correct, ms), FEEDBACK_MS);
  };

  useEffect(() => () => {
    if (doneTimer.current) window.clearTimeout(doneTimer.current);
  }, []);

  // ── MESIN TAHAP ─────────────────────────────────────────────
  // hitung mundur (reveal & pick)
  useEffect(() => {
    if (stage !== 'reveal' && stage !== 'pick') return;
    const total = stage === 'reveal' ? REVEAL_MS : PICK_MS;
    const start = performance.now();
    setRemaining(total);
    const id = window.setInterval(() => {
      const left = total - (performance.now() - start);
      setRemaining(Math.max(0, left));
      if (left <= 0) {
        window.clearInterval(id);
        if (stage === 'reveal') {
          setFaceUp([false, false, false, false]);
          setStage('closing');
        } else {
          finish(null); // waktu habis dihitung salah
        }
      }
    }, 100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  // closing -> shuffle
  useEffect(() => {
    if (stage !== 'closing') return;
    const t = window.setTimeout(() => setStage('shuffle'), CLOSE_MS);
    return () => window.clearTimeout(t);
  }, [stage]);

  // shuffle -> pick
  useEffect(() => {
    if (stage !== 'shuffle') return;
    let n = 0;
    let after: number | undefined;
    const id = window.setInterval(() => {
      n += 1;
      setOrder((o) => {
        const a = [...o];
        const i = Math.floor(Math.random() * 4);
        let j = Math.floor(Math.random() * 4);
        while (j === i) j = Math.floor(Math.random() * 4);
        [a[i], a[j]] = [a[j], a[i]];
        return a;
      });
      if (n >= SWAP_COUNT) {
        window.clearInterval(id);
        after = window.setTimeout(() => {
          pickStart.current = performance.now();
          setStage('pick');
        }, SWAP_MS + 80);
      }
    }, SWAP_MS);
    return () => {
      window.clearInterval(id);
      if (after) window.clearTimeout(after);
    };
  }, [stage]);

  // tombol 1-4 = kartu pada slot ke-1..4
  useEffect(() => {
    if (stage !== 'pick') return;
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 4) finish(order[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, order]);

  // ── TAMPILAN ────────────────────────────────────────────────
  const total = stage === 'reveal' ? REVEAL_MS : PICK_MS;
  const pct = stage === 'reveal' || stage === 'pick' ? (remaining / total) * 100 : stage === 'feedback' ? 0 : 100;
  const barColor = pct > 50 ? '#4caf50' : pct > 25 ? '#ffc107' : '#e53935';
  const secs = Math.ceil(remaining / 1000);

  const status = useMemo(() => {
    switch (stage) {
      case 'reveal': return `HAFALKAN OPSI! ${secs}`;
      case 'closing': return 'KARTU DITUTUP...';
      case 'shuffle': return 'KARTU DIACAK!';
      case 'pick': return `PILIH JAWABANMU (1-4)  ${secs}`;
      default:
        return verdict === 'correct' ? 'BENAR!' : verdict === 'timeout' ? 'WAKTU HABIS!' : 'SALAH!';
    }
  }, [stage, secs, verdict]);
  const statusColor = stage === 'feedback' ? (verdict === 'correct' ? '#8cf060' : '#ff5c7a') : '#f48fb1';

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto sm:items-center"
      style={{ background: 'rgba(0,0,0,0.78)', padding: 12 }}
      role="dialog"
      aria-modal="true"
      aria-label={`Soal ${questionNo} dari ${questionTotal}`}
    >
      <div
        className="w-full"
        style={{
          maxWidth: Math.min(Math.max(areaW + 48, 340), Math.max(280, vw - 24)),
          margin: '0 auto',
          background: '#2d3550',
          border: '4px solid #ffd600',
          boxShadow: '6px 6px 0 #141a2e',
          padding: 14,
        }}
      >
        {/* header */}
        <div className="flex items-center gap-3" style={{ marginBottom: 12 }}>
          <div
            aria-hidden
            style={{
              width: 48, height: 48, flexShrink: 0, imageRendering: 'pixelated',
              ...(thumbUrl
                ? { backgroundImage: `url(${thumbUrl})`, backgroundSize: '900% 100%', backgroundPosition: '0 0', backgroundRepeat: 'no-repeat' }
                : { backgroundColor: '#46527f' }),
            }}
          >
            {thumbUrl === null && <span style={{ fontSize: 28 }}>👾</span>}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-pixel" style={{ fontSize: 10, color: '#ffd600' }}>{monster.name.toUpperCase()}</p>
            <p className="font-pixel" style={{ fontSize: 8, color: '#98fb98', marginTop: 4 }}>
              SOAL {questionNo}/{questionTotal}
            </p>
          </div>
          <p className="font-pixel" style={{ fontSize: 12, color: '#ff5c7a', whiteSpace: 'nowrap' }} aria-label={`Darah ${hp} dari ${maxHp}`}>
            {'♥'.repeat(hp)}
            <span style={{ color: '#4a4f6a' }}>{'♥'.repeat(Math.max(0, maxHp - hp))}</span>
          </p>
        </div>

        {/* soal */}
        <div style={{ background: '#141a2e', border: '2px solid #46527f', padding: 12, minHeight: 64 }}>
          <p className="font-pixel" style={{ fontSize: scale >= 3 ? 11 : 9, color: '#fff', lineHeight: 1.9 }}>
            {question.text}
          </p>
        </div>

        {/* status + timer */}
        <p className="font-pixel text-center" style={{ fontSize: 9, color: statusColor, marginTop: 12 }} aria-live="polite">
          {status}
        </p>
        <div style={{ margin: '8px auto 16px', width: areaW, maxWidth: '100%', height: 8, background: '#0a0d18', border: '2px solid #46527f' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: barColor, transition: 'width 100ms linear' }} />
        </div>

        {/* kartu */}
        <div className="relative" style={{ margin: '0 auto', width: areaW, height: areaH, maxWidth: '100%' }}>
          {[0, 1, 2, 3].map((id) => {
            const pos = slotPos(slotOf(id));
            const isSel = selected === id;
            const isAns = id === question.answerIndex;
            const showVerdict = stage === 'feedback' && faceUp[id];
            const tint = showVerdict ? (isAns ? 'rgba(76,175,80,0.45)' : isSel ? 'rgba(229,57,53,0.5)' : '') : '';
            const glow = showVerdict ? (isAns ? '0 0 0 3px #8cf060' : isSel ? '0 0 0 3px #ff5c7a' : 'none') : 'none';
            return (
              <button
                key={id}
                type="button"
                disabled={stage !== 'pick'}
                onClick={() => finish(id)}
                aria-label={stage === 'reveal' || faceUp[id] ? `Kartu ${LETTERS[id]}: ${question.options[id]}` : 'Kartu tertutup'}
                className="absolute p-0"
                style={{
                  width: cardW, height: cardH, left: 0, top: 0, border: 0, background: 'transparent',
                  transform: `translate(${pos.x}px, ${pos.y}px)`,
                  transition: `transform ${SWAP_MS - 20}ms ease-in-out`,
                  perspective: 700,
                  cursor: stage === 'pick' ? 'pointer' : 'default',
                  boxShadow: glow,
                  zIndex: isSel ? 2 : 1,
                }}
              >
                <div
                  style={{
                    position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d',
                    transition: 'transform 500ms', transform: faceUp[id] ? 'rotateY(0deg)' : 'rotateY(180deg)',
                  }}
                >
                  {/* muka depan */}
                  <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden' }}>
                    <CardImg
                      src={`/ui/elements/card_front_44x60_${LETTERS[id]}.png`}
                      fallback={
                        <div style={{ position: 'absolute', inset: 0, background: '#fff3d6', border: '4px solid #ffd600' }}>
                          <span className="font-pixel" style={{ position: 'absolute', left: 6, top: 6, fontSize: 10, color: '#2d3550' }}>
                            {LETTERS[id]}
                          </span>
                        </div>
                      }
                    />
                    <div
                      className="font-pixel absolute flex items-center justify-center text-center"
                      style={{
                        left: 5 * scale, top: 22 * scale, width: (ART_W - 10) * scale, height: 32 * scale,
                        fontSize: scale >= 3 ? 9 : 6, lineHeight: 1.5, color: '#3a2a00', wordBreak: 'break-word', overflow: 'hidden',
                      }}
                    >
                      {question.options[id]}
                    </div>
                    {tint && <div style={{ position: 'absolute', inset: 0, background: tint }} />}
                  </div>
                  {/* muka belakang */}
                  <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                    <CardImg
                      src="/ui/elements/card_back_44x60.png"
                      fallback={
                        <div style={{ position: 'absolute', inset: 0, background: '#5b3fa0', border: '4px solid #ffd600' }}>
                          <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
                            💎
                          </span>
                        </div>
                      }
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}