import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Hand } from 'lucide-react';
import type { WeddingData } from '../types/wedding';
import { BodhiLeaf, DharmaChakra, SacredLotus } from './BuddhistMotifs';

interface CountdownAndCelebrationProps {
  data: WeddingData;
  onCelebrateBurst: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function computeRemaining(isoDate: string): TimeRemaining {
  const target = new Date(isoDate).getTime();
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: false };
  }
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

export const CountdownAndCelebrationSection: React.FC<CountdownAndCelebrationProps> = ({
  data,
  onCelebrateBurst,
}) => {
  const [selectedSide, setSelectedSide] = useState<'bride' | 'groom' | null>(null);
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeRemaining(data.weddingDateISO)
  );

  // Scratch-to-reveal Date, Time & Countdown state
  const [dateRevealed, setDateRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);

  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerDownRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const revealedLockRef = useRef(false);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    setRemaining(computeRemaining(data.weddingDateISO));
    const timer = window.setInterval(() => {
      setRemaining(computeRemaining(data.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [data.weddingDateISO]);

  const paintGoldenSeal = useCallback(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box || revealedLockRef.current) return;

    const rect = box.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));
    if (canvas.width === w && canvas.height === h && hasInteractedRef.current) return;

    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#E6C97D');
    grad.addColorStop(0.28, '#F4E3AD');
    grad.addColorStop(0.55, '#D8B568');
    grad.addColorStop(0.82, '#C9A24F');
    grad.addColorStop(1, '#9E7B2E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Brushed metallic antique gold finish
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 1;
    for (let y = 4; y < h; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const specks = Math.floor((w * h) / 240);
    for (let i = 0; i < specks; i++) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const sz = 1 + Math.random() * 1.8;
      ctx.fillStyle =
        i % 2 === 0
          ? `rgba(255, 255, 255, ${0.14 + Math.random() * 0.22})`
          : `rgba(7, 27, 73, ${0.06 + Math.random() * 0.1})`;
      ctx.fillRect(sx, sy, sz, sz);
    }

    // Double royal navy & white filigree border
    ctx.strokeStyle = 'rgba(7, 27, 73, 0.38)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 1;
    ctx.strokeRect(15, 15, w - 30, h - 30);
  }, []);

  useEffect(() => {
    paintGoldenSeal();
    const box = boxRef.current;
    if (!box || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      if (!hasInteractedRef.current && !revealedLockRef.current) {
        paintGoldenSeal();
      }
    });
    ro.observe(box);
    return () => ro.disconnect();
  }, [paintGoldenSeal]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedLockRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const radius = Math.max(26, Math.min(46, canvas.width * 0.095));

    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    if (lastPointRef.current) {
      ctx.lineWidth = radius * 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    lastPointRef.current = { x, y };
  };

  const evaluateScratchCompletion = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealedLockRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const dataArr = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let sampled = 0;
    for (let i = 3; i < dataArr.length; i += 32) {
      sampled++;
      if (dataArr[i] < 45) cleared++;
    }
    if (sampled > 0 && cleared / sampled >= 0.34) {
      revealedLockRef.current = true;
      setDateRevealed(true);
      onCelebrateBurst();
    }
  };

  const handleTapRevealFallback = () => {
    if (revealedLockRef.current) return;
    revealedLockRef.current = true;
    setDateRevealed(true);
    onCelebrateBurst();
  };

  const handleChooseSide = (side: 'bride' | 'groom') => {
    setSelectedSide(side);
    onCelebrateBurst();
  };

  const counters = [
    { label: 'Days', value: remaining.days },
    { label: 'Hours', value: remaining.hours },
    { label: 'Minutes', value: remaining.minutes },
    { label: 'Seconds', value: remaining.seconds },
  ];

  return (
    <>
      {/* 1. Joyful Gathering: Pick Your Side — Light Ice Blue Band */}
      <section
        id="teams"
        className="w-full py-14 sm:py-20 px-4 sm:px-10 vihara-paper border-t border-[#D8B568]/40 text-center"
      >
        <div className="mx-auto max-w-3xl">
          <p className="text-xs tracking-[0.26em] uppercase text-[#8A651A] font-medium">
            Join the Joyful Gathering
          </p>
          <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#071B49]">
            Pick Your Side
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#123B70]">
            Tap to send your warm blessings and join the celebration!
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-8 max-w-xl mx-auto">
            <button
              type="button"
              onClick={() => handleChooseSide('bride')}
              className={`group flex flex-col items-center gap-2 rounded-2xl border px-4 py-6 transition-all duration-200 cursor-pointer ${
                selectedSide === 'bride'
                  ? 'border-[#D8B568] bg-[#071B49] text-[#FFFFFF] shadow-[0_14px_34px_rgba(7,27,73,0.28)]'
                  : 'border-[#D8B568]/75 bg-[#FFFFFF]/90 text-[#071B49] hover:border-[#071B49]'
              }`}
            >
              <SacredLotus className="w-10 h-8" tone="sky" />
              <span className="text-xs tracking-[0.2em] uppercase opacity-80">Team Bride</span>
              <span className="font-display-serif italic text-2xl sm:text-3xl font-semibold">
                {data.brideShortName}
              </span>
              <span className="text-xs h-4 text-[#D8B568]">
                {selectedSide === 'bride' ? '✓ Joined with Blessings' : ''}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleChooseSide('groom')}
              className={`group flex flex-col items-center gap-2 rounded-2xl border px-4 py-6 transition-all duration-200 cursor-pointer ${
                selectedSide === 'groom'
                  ? 'border-[#D8B568] bg-[#071B49] text-[#FFFFFF] shadow-[0_14px_34px_rgba(7,27,73,0.28)]'
                  : 'border-[#D8B568]/75 bg-[#FFFFFF]/90 text-[#071B49] hover:border-[#071B49]'
              }`}
            >
              <BodhiLeaf className="w-9 h-8 text-[#D8B568]" />
              <span className="text-xs tracking-[0.2em] uppercase opacity-80">Team Groom</span>
              <span className="font-display-serif italic text-2xl sm:text-3xl font-semibold">
                {data.groomShortName}
              </span>
              <span className="text-xs h-4 text-[#D8B568]">
                {selectedSide === 'groom' ? '✓ Joined with Blessings' : ''}
              </span>
            </button>
          </div>

          <p
            role="status"
            className={`mt-6 min-h-[28px] font-display-serif italic text-xl transition-opacity duration-300 ${
              selectedSide ? 'opacity-100 text-[#071B49]' : 'opacity-0'
            }`}
          >
            {selectedSide === 'bride'
              ? `Warm welcomes from Team ${data.brideShortName}! We look forward to celebrating with you.`
              : selectedSide === 'groom'
                ? `Warm welcomes from Team ${data.groomShortName}! Thank you for bringing your joy and blessings.`
                : ''}
          </p>
        </div>
      </section>

      {/* 2. Scratch-to-Reveal Date & Live Golden Circular Wedding Countdown — Royal Navy Blue Band */}
      <section
        id="countdown"
        aria-label="Scratch to reveal wedding date and live countdown"
        className="relative w-full px-4 sm:px-6 py-16 sm:py-22 text-center text-[#FFFFFF] overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #071B49 0%, #123B70 54%, #051335 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(141, 188, 229, 0.2) 0%, transparent 66%)',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-12"
        >
          <DharmaChakra className="w-[460px] h-[460px] animate-slow-spin" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-xs tracking-[0.28em] uppercase text-[#8DBCE5]">
            Counting Down to the Auspicious Union
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-[#EAF3FA]">
            {dateRevealed
              ? 'Save the date and celebrate every moment with us'
              : 'Scratch the golden seal below to unveil the Wedding Date, Time & Countdown'}
          </p>

          {/* Interactive Scratch-to-Reveal Card */}
          <div
            ref={boxRef}
            className="relative mx-auto mt-7 max-w-2xl overflow-hidden rounded-2xl border-2 border-[#D8B568]/85 bg-[#071B49]/94 px-4 py-8 sm:px-8 sm:py-10 shadow-[0_18px_48px_rgba(3,10,30,0.58)] select-none"
          >
            {/* Revealed Date, Time & Golden Circular Counters underneath */}
            <div className="relative z-0">
              <h2 className="font-display-serif text-2xl sm:text-4xl font-semibold text-[#FFFFFF]">
                {data.weddingDayDisplay}, {data.weddingDateDisplay}
              </h2>
              <p className="mt-1 text-sm sm:text-base font-medium text-[#D8B568] tabular-nums">
                {data.ceremonyTimeDisplay} · {data.ceremonyTimeNote}
              </p>

              {remaining.passed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-7 mx-auto max-w-xl rounded-xl border border-[#D8B568]/65 bg-[#123B70]/75 px-5 py-6"
                >
                  <SacredLotus className="w-10 h-8 mx-auto mb-2 animate-lotus-breathe" tone="gold" />
                  <p className="font-display-serif italic text-xl sm:text-2xl text-[#FFFFFF]">
                    {data.countdownCompletedMessage}
                  </p>
                </motion.div>
              ) : (
                <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 max-w-xl mx-auto">
                  {counters.map((item) => (
                    <div key={item.label} className="flex flex-col items-center">
                      <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border-2 border-[#D8B568] bg-[#123B70]/85 shadow-[0_0_26px_rgba(141,188,229,0.24),inset_0_0_16px_rgba(216,181,104,0.18)]">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#8DBCE5]/55"
                        />
                        <span className="font-display-serif text-3xl sm:text-4xl font-semibold text-[#FFFFFF] tabular-nums">
                          {String(item.value).padStart(2, '0')}
                        </span>
                      </div>
                      <span className="mt-2.5 text-[11px] tracking-[0.2em] uppercase text-[#D8B568] font-medium">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Golden Scratch Overlay */}
            {!dateRevealed && (
              <>
                <canvas
                  ref={canvasRef}
                  aria-label="Scratch to reveal the wedding date, time, and countdown"
                  onPointerDown={(e) => {
                    hasInteractedRef.current = true;
                    setIsScratching(true);
                    pointerDownRef.current = true;
                    lastPointRef.current = null;
                    e.currentTarget.setPointerCapture(e.pointerId);
                    scratchAt(e.clientX, e.clientY);
                  }}
                  onPointerMove={(e) => {
                    if (pointerDownRef.current) {
                      scratchAt(e.clientX, e.clientY);
                    }
                  }}
                  onPointerUp={() => {
                    if (pointerDownRef.current) {
                      pointerDownRef.current = false;
                      lastPointRef.current = null;
                      evaluateScratchCompletion();
                    }
                  }}
                  onPointerCancel={() => {
                    pointerDownRef.current = false;
                    lastPointRef.current = null;
                  }}
                  className="absolute inset-0 z-20 h-full w-full touch-none cursor-grab active:cursor-grabbing"
                />

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 px-5 text-center transition-opacity duration-300 ${
                    isScratching ? 'opacity-0' : 'opacity-100'
                  }`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#071B49]/75 bg-[#071B49]/15">
                    <Hand className="h-7 w-7 text-[#071B49] animate-soft-bob" />
                  </div>
                  <div>
                    <p className="font-display-serif italic text-2xl sm:text-3xl font-semibold text-[#071B49]">
                      Scratch to Reveal Date &amp; Time
                    </p>
                    <p className="mt-1 text-xs tracking-[0.2em] uppercase font-semibold text-[#123B70]">
                      Drag across the golden seal to unveil
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          {!dateRevealed && (
            <button
              type="button"
              onClick={handleTapRevealFallback}
              className="mt-4 text-xs tracking-[0.18em] uppercase text-[#8DBCE5] hover:text-[#FFFFFF] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Tap here to unveil directly
            </button>
          )}

          <p className="mt-7 font-display-serif italic text-lg sm:text-xl text-[#EAF3FA]">
            “Two souls walking together in mindfulness, compassion, and lifelong harmony.”
          </p>
        </div>
      </section>
    </>
  );
};
