import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Calendar, Clock, Hand, MapPin } from 'lucide-react';
import type { CeremonyItem, WeddingData } from '../types/wedding';
import { BodhiLeaf, DharmaChakra, SacredLotus } from './BuddhistMotifs';
import { BuddhistCeremonyVideo } from './BuddhistCeremonyVideo';

interface CeremonyRevealModalProps {
  ceremony: CeremonyItem | null;
  weddingData: WeddingData;
  onClose: () => void;
  onRevealed: (id: string) => void;
}

export const CeremonyRevealModal: React.FC<CeremonyRevealModalProps> = ({
  ceremony,
  weddingData,
  onClose,
  onRevealed,
}) => {
  const [revealed, setRevealed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [gongTaps, setGongTaps] = useState(0);
  const [gongShake, setGongShake] = useState(false);
  const [lotusOpening, setLotusOpening] = useState(false);
  const [leavesFlying, setLeavesFlying] = useState<
    { id: number; dx: number; dy: number; rot: number; delay: number }[]
  >([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const drawingRef = useRef(false);
  const revealedLockRef = useRef(false);

  const triggerReveal = useCallback(() => {
    if (revealedLockRef.current) return;
    revealedLockRef.current = true;
    setRevealed(true);
    if (ceremony) onRevealed(ceremony.id);
  }, [ceremony, onRevealed]);

  useEffect(() => {
    if (!ceremony) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [ceremony]);

  useEffect(() => {
    if (!ceremony) return;
    revealedLockRef.current = false;
    setRevealed(false);
    setHasInteracted(false);
    setGongTaps(0);
    setGongShake(false);
    setLotusOpening(false);
    setLeavesFlying([]);
    lastPointRef.current = null;
  }, [ceremony]);

  useEffect(() => {
    if (!ceremony) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ceremony, onClose]);

  // Setup royal blue & gold textured scratch seal canvas
  useEffect(() => {
    if (!ceremony || revealed || ceremony.revealMode !== 'wipe-gold') return;
    const canvas = canvasRef.current;
    const box = containerRef.current;
    if (!canvas || !box) return;

    const rect = box.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = Math.max(360, Math.floor(rect.height));
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#E8CC82');
    grad.addColorStop(0.45, '#D8B568');
    grad.addColorStop(1, '#9E7B2E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic foil flecks matching reference texture
    const specks = Math.floor((w * h) / 280);
    for (let i = 0; i < specks; i++) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const sr = 1 + Math.random() * 2;
      ctx.fillStyle = `rgba(255, 244, 200, ${0.12 + Math.random() * 0.24})`;
      ctx.fillRect(sx, sy, sr, sr);
    }

    ctx.strokeStyle = 'rgba(7, 27, 73, 0.42)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(19, 19, w - 38, h - 38);
  }, [ceremony, revealed]);

  const eraseAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealedLockRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const radius = Math.max(26, canvas.width * 0.13);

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

  const checkScratchDone = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealedLockRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 32) {
      total++;
      if (data[i] < 45) cleared++;
    }
    if (total > 0 && cleared / total > 0.34) {
      triggerReveal();
    }
  };

  const handleLotusTap = () => {
    if (revealedLockRef.current || lotusOpening) return;
    setLotusOpening(true);
    window.setTimeout(() => triggerReveal(), 650);
  };

  const handleGongTap = () => {
    if (revealedLockRef.current) return;
    setGongShake(true);
    window.setTimeout(() => setGongShake(false), 260);
    const next = gongTaps + 1;
    setGongTaps(next);
    if (next >= 2) {
      window.setTimeout(() => triggerReveal(), 320);
    }
  };

  const handleBodhiTap = () => {
    if (revealedLockRef.current || leavesFlying.length > 0) return;
    const items = Array.from({ length: 16 }, (_, idx) => {
      const angle = (idx / 16) * Math.PI * 2;
      const dist = 160 + Math.random() * 140;
      return {
        id: idx,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 40,
        rot: (Math.random() - 0.5) * 90,
        delay: idx * 0.025,
      };
    });
    setLeavesFlying(items);
    window.setTimeout(() => triggerReveal(), 750);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {ceremony && (
        <motion.div
          key="ceremony-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] h-dvh w-full overflow-y-auto bg-[#040E2B]/92 backdrop-blur-md p-3 sm:p-6 lg:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${ceremony.title} ceremony video & invitation`}
        >
          <div className="min-h-full flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-2xl border border-[#D8B568]/80 bg-[#EAF3FA] shadow-2xl overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#D8B568]/40 bg-[#071B49] px-4 sm:px-6 py-3 text-[#FFFFFF]">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#FFFFFF] hover:text-[#D8B568] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to Invitation</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left: Scratch-to-Unveil Stage -> Animated Buddhist Ceremony Video */}
                <div
                  ref={containerRef}
                  className="relative min-h-[380px] sm:min-h-[460px] bg-[#040E2B] overflow-hidden"
                >
                  <BuddhistCeremonyVideo
                    ceremony={ceremony}
                    weddingData={weddingData}
                    isRevealed={revealed}
                  />

                  {/* Scratch Seal Overlay */}
                  {!revealed && ceremony.revealMode === 'wipe-gold' && (
                    <>
                      <canvas
                        ref={canvasRef}
                        onPointerDown={(e) => {
                          setHasInteracted(true);
                          drawingRef.current = true;
                          lastPointRef.current = null;
                          e.currentTarget.setPointerCapture(e.pointerId);
                          eraseAt(e.clientX, e.clientY);
                        }}
                        onPointerMove={(e) => {
                          if (drawingRef.current) {
                            eraseAt(e.clientX, e.clientY);
                            checkScratchDone();
                          }
                        }}
                        onPointerUp={() => {
                          if (drawingRef.current) {
                            drawingRef.current = false;
                            lastPointRef.current = null;
                            checkScratchDone();
                          }
                        }}
                        onPointerCancel={() => {
                          drawingRef.current = false;
                          lastPointRef.current = null;
                        }}
                        className="absolute inset-0 z-20 h-full w-full touch-none cursor-grab active:cursor-grabbing"
                      />
                      <div
                        className={`pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 px-6 text-center transition-opacity duration-300 ${
                          hasInteracted ? 'opacity-0' : 'opacity-100'
                        }`}
                      >
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-[#071B49]/75 bg-[#FFFFFF]/35">
                          <Hand className="h-7 w-7 text-[#071B49] animate-pulse" aria-hidden="true" />
                        </div>
                        <SacredLotus className="w-10 h-8" tone="sky" />
                        <p className="font-display-serif italic text-2xl sm:text-3xl font-semibold text-[#071B49]">
                          {ceremony.revealTitle}
                        </p>
                        <p className="max-w-xs text-xs uppercase tracking-[0.18em] font-semibold text-[#071B49]/90">
                          {ceremony.revealSubtitle}
                        </p>
                      </div>
                    </>
                  )}

                  {!revealed && ceremony.revealMode === 'lotus-bloom' && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#071B49]/95 px-6 text-center">
                      <motion.button
                        type="button"
                        onClick={handleLotusTap}
                        animate={lotusOpening ? { scale: [1, 1.35, 1.5], opacity: [1, 1, 0] } : {}}
                        transition={{ duration: 0.6 }}
                        className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#D8B568] bg-[#123B70] shadow-[0_0_32px_rgba(141,188,229,0.4)] hover:scale-105 transition-transform cursor-pointer"
                        aria-label="Bloom lotus to watch ceremony video"
                      >
                        <SacredLotus className="w-16 h-14 animate-lotus-breathe" tone="sky" />
                      </motion.button>
                      <p className="mt-5 font-display-serif italic text-2xl text-[#FFFFFF]">
                        {ceremony.revealTitle}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8DBCE5]">
                        {ceremony.revealSubtitle}
                      </p>
                    </div>
                  )}

                  {!revealed && ceremony.revealMode === 'gong-chime' && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#071B49]/95 px-6 text-center">
                      <motion.button
                        type="button"
                        onClick={handleGongTap}
                        animate={gongShake ? { rotate: [-4, 4, -3, 3, 0], scale: [1, 1.06, 1] } : {}}
                        transition={{ duration: 0.25 }}
                        className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#D8B568] bg-gradient-to-br from-[#D8B568] to-[#9A7A2C] text-[#071B49] shadow-[0_0_36px_rgba(216,181,104,0.45)] hover:scale-105 transition-transform cursor-pointer"
                        aria-label="Ring temple gong twice to watch ceremony video"
                      >
                        <DharmaChakra className="w-16 h-16" />
                      </motion.button>
                      <p className="mt-5 font-display-serif italic text-2xl text-[#FFFFFF]">
                        {gongTaps === 0 ? ceremony.revealTitle : 'One More Gentle Chime!'}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8DBCE5]">
                        {ceremony.revealSubtitle}
                      </p>
                    </div>
                  )}

                  {!revealed && ceremony.revealMode === 'bodhi-release' && (
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#071B49]/95 px-6 text-center overflow-hidden">
                      <button
                        type="button"
                        onClick={handleBodhiTap}
                        className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-[#D8B568] bg-[#123B70] text-[#D8B568] shadow-[0_0_30px_rgba(141,188,229,0.38)] hover:scale-105 transition-transform cursor-pointer"
                        aria-label="Tap Bodhi leaf emblem to watch ceremony video"
                      >
                        <BodhiLeaf className="w-14 h-14" />
                      </button>
                      <p className="mt-5 font-display-serif italic text-2xl text-[#FFFFFF]">
                        {ceremony.revealTitle}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8DBCE5]">
                        {ceremony.revealSubtitle}
                      </p>

                      {leavesFlying.map((leaf) => (
                        <motion.div
                          key={leaf.id}
                          initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                          animate={{
                            x: leaf.dx,
                            y: leaf.dy,
                            opacity: [0, 1, 1, 0],
                            scale: 1,
                            rotate: leaf.rot,
                          }}
                          transition={{ duration: 0.85, delay: leaf.delay, ease: [0.16, 1, 0.3, 1] }}
                          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#D8B568]"
                        >
                          <BodhiLeaf className="w-10 h-10" />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Ceremony Invitation Details */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10 text-[#071B49] bg-[#FFFFFF]">
                  <div>
                    <p className="text-[11px] tracking-[0.24em] uppercase text-[#8A651A] font-semibold">
                      Ceremony Invitation Details
                    </p>
                    <h3 className="mt-1 font-display-serif text-3xl sm:text-4xl font-semibold text-[#071B49] leading-tight">
                      {ceremony.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#123B70]">{ceremony.subtitle}</p>
                    <p className="mt-3 font-display-serif italic text-lg text-[#123B70]">
                      “{ceremony.quote}”
                    </p>
                    <p className="mt-3 text-sm text-[#123B70] leading-relaxed">
                      {ceremony.description}
                    </p>

                    <div className="my-5 gold-divider" aria-hidden="true" />

                    <div className="space-y-4 text-sm">
                      <div className="flex items-start gap-3">
                        <Calendar className="w-4 h-4 text-[#8A651A] shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <p className="text-[11px] tracking-widest uppercase text-[#8A651A] font-semibold">
                            Date
                          </p>
                          <p className="font-semibold text-[#071B49]">{ceremony.fullDate}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="w-4 h-4 text-[#8A651A] shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <p className="text-[11px] tracking-widest uppercase text-[#8A651A] font-semibold">
                            Time
                          </p>
                          <p className="font-semibold text-[#071B49] tabular-nums">
                            {ceremony.timeText}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-[#123B70] shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          <p className="text-[11px] tracking-widest uppercase text-[#8A651A] font-semibold">
                            Location
                          </p>
                          <p className="font-semibold text-[#071B49]">{ceremony.venueLine}</p>
                          <p className="text-xs text-[#123B70]">{ceremony.venueSubLine}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#D8B568]/40 flex flex-wrap gap-3">
                    {ceremony.showMapButton && (
                      <a
                        href={weddingData.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#071B49] px-5 py-3 text-sm font-medium text-[#FFFFFF] hover:bg-[#123B70] transition-colors whitespace-nowrap"
                      >
                        <MapPin className="w-4 h-4 shrink-0 text-[#D8B568]" aria-hidden="true" />
                        <span>Open Location Map</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={onClose}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D8B568] bg-[#EAF3FA] px-5 py-3 text-sm font-medium text-[#071B49] hover:bg-[#DCEAF7] transition-colors cursor-pointer whitespace-nowrap ${
                        ceremony.showMapButton ? '' : 'w-full'
                      }`}
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Back</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
