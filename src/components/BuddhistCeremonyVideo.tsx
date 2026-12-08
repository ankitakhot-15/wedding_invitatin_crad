import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { CeremonyItem, WeddingData } from '../types/wedding';
import { BodhiLeaf, DharmaChakra, SacredLotus } from './BuddhistMotifs';

interface BuddhistCeremonyVideoProps {
  ceremony: CeremonyItem;
  weddingData: WeddingData;
  isRevealed: boolean;
  compact?: boolean;
}

interface VideoFrame {
  id: string;
  kind: 'temple' | 'ritual' | 'couple' | 'card';
  image: string;
  objectPos: string;
  durationMs: number;
  startScale: number;
  endScale: number;
  startX: number;
  endX: number;
  startY: number;
  endY: number;
  captionIndex: number;
}

function buildFrames(ceremony: CeremonyItem, data: WeddingData): VideoFrame[] {
  const galleryAlt = data.gallery[1]?.url || data.coupleHeroImage;
  const coupleMain = data.coupleHeroImage || data.bridePortrait;

  if (ceremony.id === 'buddha-vandana') {
    return [
      {
        id: 'temple',
        kind: 'temple',
        image: data.buddhaImage || data.heroBackdropImage,
        objectPos: '50% 20%',
        durationMs: 3600,
        startScale: 1.08,
        endScale: 1.0,
        startX: 0,
        endX: -8,
        startY: 0,
        endY: 4,
        captionIndex: 0,
      },
      {
        id: 'ritual',
        kind: 'ritual',
        image: galleryAlt,
        objectPos: '50% 24%',
        durationMs: 4200,
        startScale: 1.02,
        endScale: 1.1,
        startX: -8,
        endX: 8,
        startY: 4,
        endY: -4,
        captionIndex: 1,
      },
      {
        id: 'couple',
        kind: 'couple',
        image: data.bridePortrait,
        objectPos: '40% 28%',
        durationMs: 3800,
        startScale: 1.09,
        endScale: 1.01,
        startX: 6,
        endX: -6,
        startY: 0,
        endY: -6,
        captionIndex: 2,
      },
      {
        id: 'card',
        kind: 'card',
        image: data.heroBackdropImage,
        objectPos: '50% 30%',
        durationMs: 4400,
        startScale: 1.05,
        endScale: 1.0,
        startX: 0,
        endX: 0,
        startY: 0,
        endY: 0,
        captionIndex: 2,
      },
    ];
  }

  if (ceremony.id === 'blessings-lunch') {
    return [
      {
        id: 'temple',
        kind: 'temple',
        image: data.venueImage,
        objectPos: '50% 35%',
        durationMs: 3600,
        startScale: 1.07,
        endScale: 1.0,
        startX: -6,
        endX: 6,
        startY: 0,
        endY: 0,
        captionIndex: 0,
      },
      {
        id: 'ritual',
        kind: 'ritual',
        image: data.groomPortrait,
        objectPos: '50% 22%',
        durationMs: 4200,
        startScale: 1.01,
        endScale: 1.09,
        startX: 6,
        endX: -6,
        startY: 4,
        endY: -4,
        captionIndex: 1,
      },
      {
        id: 'couple',
        kind: 'couple',
        image: galleryAlt,
        objectPos: '50% 26%',
        durationMs: 3800,
        startScale: 1.08,
        endScale: 1.0,
        startX: -5,
        endX: 5,
        startY: -4,
        endY: 4,
        captionIndex: 2,
      },
      {
        id: 'card',
        kind: 'card',
        image: data.heroBackdropImage,
        objectPos: '50% 30%',
        durationMs: 4400,
        startScale: 1.05,
        endScale: 1.0,
        startX: 0,
        endX: 0,
        startY: 0,
        endY: 0,
        captionIndex: 2,
      },
    ];
  }

  if (ceremony.id === 'evening-reception') {
    return [
      {
        id: 'temple',
        kind: 'temple',
        image: data.heroBackdropImage,
        objectPos: '50% 28%',
        durationMs: 3600,
        startScale: 1.08,
        endScale: 1.0,
        startX: 6,
        endX: -6,
        startY: 0,
        endY: 0,
        captionIndex: 0,
      },
      {
        id: 'ritual',
        kind: 'ritual',
        image: coupleMain,
        objectPos: '50% 22%',
        durationMs: 4200,
        startScale: 1.02,
        endScale: 1.1,
        startX: -6,
        endX: 6,
        startY: 4,
        endY: -4,
        captionIndex: 1,
      },
      {
        id: 'couple',
        kind: 'couple',
        image: data.groomPortrait,
        objectPos: '50% 22%',
        durationMs: 3800,
        startScale: 1.09,
        endScale: 1.0,
        startX: 5,
        endX: -5,
        startY: 0,
        endY: -4,
        captionIndex: 2,
      },
      {
        id: 'card',
        kind: 'card',
        image: data.venueImage,
        objectPos: '50% 35%',
        durationMs: 4400,
        startScale: 1.05,
        endScale: 1.0,
        startX: 0,
        endX: 0,
        startY: 0,
        endY: 0,
        captionIndex: 2,
      },
    ];
  }

  // Default: Buddhist Wedding Ceremony
  return [
    {
      id: 'temple',
      kind: 'temple',
      image: data.buddhaImage || data.heroBackdropImage,
      objectPos: '50% 18%',
      durationMs: 3800,
      startScale: 1.08,
      endScale: 1.0,
      startX: 0,
      endX: 0,
      startY: 4,
      endY: -4,
      captionIndex: 0,
    },
    {
      id: 'ritual',
      kind: 'ritual',
      image: coupleMain,
      objectPos: '50% 22%',
      durationMs: 4400,
      startScale: 1.01,
      endScale: 1.1,
      startX: -8,
      endX: 8,
      startY: 4,
      endY: -4,
      captionIndex: 1,
    },
    {
      id: 'couple',
      kind: 'couple',
      image: data.bridePortrait,
      objectPos: '40% 28%',
      durationMs: 3800,
      startScale: 1.08,
      endScale: 1.0,
      startX: 6,
      endX: -6,
      startY: 0,
      endY: -6,
      captionIndex: 2,
    },
    {
      id: 'card',
      kind: 'card',
      image: data.heroBackdropImage,
      objectPos: '50% 30%',
      durationMs: 4600,
      startScale: 1.05,
      endScale: 1.0,
      startX: 0,
      endX: 0,
      startY: 0,
      endY: 0,
      captionIndex: 2,
    },
  ];
}

interface CeremonyParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  vRot: number;
  alpha: number;
  color: string;
  kind: 'petal' | 'spark' | 'lantern';
}

export const BuddhistCeremonyVideo: React.FC<BuddhistCeremonyVideoProps> = ({
  ceremony,
  weddingData,
  isRevealed,
  compact = false,
}) => {
  const frames = useMemo(() => buildFrames(ceremony, weddingData), [ceremony, weddingData]);
  const [frameIndex, setFrameIndex] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const captions = useMemo(
    () =>
      ceremony.videoCaptions && ceremony.videoCaptions.length >= 3
        ? ceremony.videoCaptions
        : [
            `Sacred Buddhist Blessings · ${ceremony.subtitle}`,
            `${weddingData.brideShortName} & ${weddingData.groomShortName} · ${ceremony.title}`,
            `${ceremony.fullDate} · ${ceremony.timeText}`,
          ],
    [ceremony, weddingData.brideShortName, weddingData.groomShortName]
  );

  useEffect(() => {
    setFrameIndex(0);
  }, [ceremony.id, isRevealed]);

  useEffect(() => {
    if (!isRevealed) return;
    const active = frames[frameIndex] ?? frames[0];
    const timer = window.setTimeout(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, active.durationMs);
    return () => window.clearTimeout(timer);
  }, [isRevealed, frameIndex, frames]);

  // Live ceremonial canvas animation (lotus petals, incense sparks, floating lanterns)
  useEffect(() => {
    if (!isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = Math.max(200, parent.clientWidth);
      canvas.height = Math.max(180, parent.clientHeight);
    };
    resize();
    window.addEventListener('resize', resize);

    const palette =
      ceremony.id === 'evening-reception'
        ? ['#D8B568', '#8DBCE5', '#FFF5D6']
        : ['#D8B568', '#8DBCE5', '#F3DAA0', '#FFFFFF'];

    const baseCount = ceremony.id === 'evening-reception' ? 24 : 30;
    const count = compact ? Math.round(baseCount * 0.65) : baseCount;
    const isLanternMode = ceremony.id === 'evening-reception' || ceremony.id === 'buddha-vandana';

    const particles: CeremonyParticle[] = Array.from({ length: count }, (_, idx) => {
      const kind: CeremonyParticle['kind'] =
        isLanternMode && idx % 4 === 0
          ? 'lantern'
          : idx % 3 === 0
            ? 'spark'
            : 'petal';
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: kind === 'lantern' ? -(0.35 + Math.random() * 0.55) : 0.45 + Math.random() * 0.7,
        r: kind === 'lantern' ? 5 + Math.random() * 4 : kind === 'spark' ? 1.8 + Math.random() * 2 : 3.5 + Math.random() * 3.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        alpha: 0.4 + Math.random() * 0.45,
        color: palette[idx % palette.length],
        kind,
      };
    });

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx + Math.sin(p.y * 0.02) * 0.25;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.kind === 'lantern' && p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        } else if (p.kind !== 'lantern' && p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;
      }

      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        if (p.kind === 'lantern') {
          const glow = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.r * 2.6);
          glow.addColorStop(0, 'rgba(255, 240, 195, 0.95)');
          glow.addColorStop(0.45, 'rgba(216, 181, 104, 0.55)');
          glow.addColorStop(1, 'rgba(216, 181, 104, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#D8B568';
          ctx.fillRect(p.x - p.r * 0.45, p.y - p.r * 0.65, p.r * 0.9, p.r * 1.2);
        } else if (p.kind === 'spark') {
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.3, p.r * 0.65, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isRevealed, ceremony.id, compact]);

  const currentFrame = frames[frameIndex] ?? frames[0];
  const isCardFrame = currentFrame.kind === 'card';
  const isRitualFrame = currentFrame.kind === 'ritual';

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#040E2B] select-none">
      {/* Crossfading Ken Burns Video Scenes */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`${ceremony.id}-${currentFrame.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 overflow-hidden"
        >
          <motion.img
            src={currentFrame.image}
            alt={`${ceremony.title} animated Buddhist wedding ceremony scene`}
            referrerPolicy="no-referrer"
            initial={{
              scale: currentFrame.startScale,
              x: currentFrame.startX,
              y: currentFrame.startY,
            }}
            animate={{
              scale: currentFrame.endScale,
              x: currentFrame.endX,
              y: currentFrame.endY,
            }}
            transition={{
              duration: currentFrame.durationMs / 1000 + 0.8,
              ease: 'easeInOut',
            }}
            className="h-full w-full object-cover select-none"
            style={{ objectPosition: currentFrame.objectPos }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#040E2B]/90 via-[#071B49]/30 to-[#040E2B]/55"
          />
        </motion.div>
      </AnimatePresence>

      {/* Radiant Royal Blue & Gold Stupa Aura */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.22, 0.44, 0.22] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-0 z-[4]"
        style={{
          background:
            'radial-gradient(ellipse 75% 50% at 50% 24%, rgba(216, 181, 104, 0.36) 0%, rgba(141, 188, 229, 0.16) 45%, transparent 74%)',
        }}
      />

      {/* Ceremony-Specific Buddhist Ritual Overlay during Scene 2 */}
      {isRevealed && isRitualFrame && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute inset-0 z-[8] flex flex-col items-center justify-center px-4 text-center"
        >
          <div className="relative flex items-center justify-center">
            <span className="absolute h-28 w-28 rounded-full bg-[#D8B568]/25 blur-2xl" />
            {ceremony.id === 'blessings-lunch' ? (
              <motion.div
                animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.07, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="text-[#D8B568]"
              >
                <BodhiLeaf className="w-16 h-16 drop-shadow-[0_4px_20px_rgba(216,181,104,0.65)]" />
              </motion.div>
            ) : (
              <DharmaChakra className="w-20 h-20 animate-slow-spin opacity-90 drop-shadow-[0_0_24px_rgba(216,181,104,0.75)]" />
            )}
          </div>

          {ceremony.id === 'buddha-vandana' && (
            <div className="mt-4 flex items-center gap-6">
              {[0, 1, 2].map((lamp) => (
                <div key={lamp} className="flex flex-col items-center">
                  <motion.span
                    animate={{ scaleY: [1, 1.25, 0.92, 1.18, 1], opacity: [0.85, 1, 0.8, 1] }}
                    transition={{ duration: 1.2 + lamp * 0.25, repeat: Infinity }}
                    className="h-4 w-2.5 rounded-full bg-gradient-to-t from-[#E8A338] via-[#FFE69A] to-[#FFFFFF] shadow-[0_0_16px_#FFD66B]"
                  />
                  <span className="mt-0.5 h-2.5 w-7 rounded-b-full border border-[#D8B568] bg-[#9E7B2E]" />
                </div>
              ))}
            </div>
          )}

          {ceremony.id === 'wedding-ceremony' && (
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-3 flex items-center gap-2 rounded-full border border-[#D8B568]/80 bg-[#071B49]/85 px-4 py-1.5 backdrop-blur-sm"
            >
              <SacredLotus className="w-5 h-4" tone="gold" />
              <span className="text-[11px] tracking-[0.2em] uppercase text-[#FFFFFF] font-medium">
                Trisarana &amp; Panchsheel Union
              </span>
              <SacredLotus className="w-5 h-4" tone="sky" />
            </motion.div>
          )}
        </motion.div>
      )}

      {/* Sacred Invitation Card Frame (Final Video Scene) */}
      {isCardFrame && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className={`pointer-events-none absolute z-[9] flex flex-col items-center justify-center rounded-xl border border-[#D8B568]/80 bg-[#071B49]/88 text-center backdrop-blur-md shadow-[0_16px_40px_rgba(0,0,0,0.65)] ${
            compact ? 'inset-x-3 top-3 bottom-3 px-3 py-2.5' : 'inset-x-6 top-8 bottom-16 px-4 py-5'
          }`}
        >
          <DharmaChakra className={compact ? 'w-8 h-8 animate-slow-spin' : 'w-12 h-12 animate-slow-spin'} />
          <p className="mt-2 text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-[#8DBCE5]">
            With Blessings of Lord Buddha
          </p>
          <p
            className={`mt-1 font-display-serif italic font-semibold text-[#FFFFFF] ${
              compact ? 'text-xl sm:text-2xl' : 'text-3xl'
            }`}
          >
            {weddingData.brideShortName} &amp; {weddingData.groomShortName}
          </p>
          <div className="my-1.5 h-px w-16 bg-[#D8B568]/75" />
          <p className={`font-display-serif text-[#D8B568] ${compact ? 'text-sm sm:text-base' : 'text-xl'}`}>
            {ceremony.title}
          </p>
          <p className="mt-0.5 text-[11px] text-[#EAF3FA]">{ceremony.fullDate}</p>
          <p className="text-[11px] font-semibold text-[#FFFFFF] tabular-nums">{ceremony.timeText}</p>
        </motion.div>
      )}

      {/* Live Ceremonial Petals / Embers / Lanterns Canvas */}
      {isRevealed && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      )}

      {/* Animated Story Caption Footer (Clean Frame With No Overlay Bars or Logos) */}
      {isRevealed && !isCardFrame && (
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#030A1F]/95 via-[#040E2B]/65 to-transparent text-center ${
            compact ? 'px-3 pt-8 pb-2.5' : 'px-4 pt-12 pb-4'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={`${ceremony.id}-cap-${currentFrame.captionIndex}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35 }}
            >
              <p
                className={`font-display-serif italic font-semibold text-[#FFFFFF] drop-shadow ${
                  compact ? 'text-base sm:text-lg' : 'text-xl'
                }`}
              >
                {ceremony.title}
              </p>
              <p className="mt-0.5 text-[11px] sm:text-xs text-[#D8B568] drop-shadow">
                {captions[currentFrame.captionIndex] || captions[0]}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
