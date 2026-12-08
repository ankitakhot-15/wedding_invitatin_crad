import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import type { CeremonyItem, WeddingData } from '../types/wedding';
import {
  BodhiLeaf,
  BuddhistMandala,
  LotusDivider,
  SacredLotus,
} from './BuddhistMotifs';
import { BuddhistCeremonyVideo } from './BuddhistCeremonyVideo';

interface CeremonySectionProps {
  data: WeddingData;
  revealedMap: Record<string, boolean>;
  onSelectCeremony: (ceremony: CeremonyItem) => void;
}

function getTrailPosition(progress: number) {
  const t = Math.max(0, Math.min(1, progress));
  const yPct = 8 + t * 84;
  const xPct = 50 + Math.sin(t * Math.PI * 3) * 14;
  const deriv = Math.cos(t * Math.PI * 3) * 14 * Math.PI * 3;
  return {
    xPct,
    yPct,
    tiltDeg: Math.max(-22, Math.min(22, deriv * 0.14)),
  };
}

export const CeremonySection: React.FC<CeremonySectionProps> = ({
  data,
  revealedMap,
  onSelectCeremony,
}) => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0.06);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const el = timelineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.height < 40) return;
      const raw = (window.innerHeight * 0.52 - rect.top) / rect.height;
      setScrollProgress(Math.max(0, Math.min(1, raw)));
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const trailPos = getTrailPosition(scrollProgress);

  return (
    <>
      {/* 1. Celebration Timeline — Royal Navy Blue Band */}
      <section
        id="ceremonies"
        className="relative py-16 sm:py-24 px-5 sm:px-10 royal-navy-canvas border-y border-[#D8B568]/35 overflow-hidden text-[#FFFFFF]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-0 translate-x-1/3 text-[#8DBCE5]/14"
        >
          <BuddhistMandala className="w-96 h-96 animate-slow-spin" />
        </div>

        <div className="mx-auto max-w-4xl relative z-10">
          <div className="text-center">
            <p className="text-xs tracking-[0.26em] uppercase text-[#8DBCE5] font-medium">
              The Journey of Celebrations
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#FFFFFF] [text-wrap:balance]">
              Wedding Ceremonies &amp; Gatherings
            </h2>
            <p className="mt-2 font-display-serif italic text-lg sm:text-xl text-[#D8B568]">
              {data.weddingDateDisplay} · {data.city}
            </p>
            <LotusDivider className="mt-4" dark />
          </div>

          {data.ceremonies.length === 0 ? (
            <div className="mt-12 rounded-2xl border border-[#D8B568]/60 bg-[#123B70]/75 p-8 text-center text-sm text-[#EAF3FA]">
              Ceremony schedule details will be shared shortly.
            </div>
          ) : (
            <div ref={timelineRef} className="relative mt-14 sm:mt-16 py-6">
              {/* Winding Sky-Blue & Gold SVG Trail */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 880"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 h-full w-48 sm:w-64 opacity-90"
              >
                <defs>
                  <linearGradient id="buddhistGoldTrail" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8DBCE5" stopOpacity="0.2" />
                    <stop offset="18%" stopColor="#D8B568" stopOpacity="0.92" />
                    <stop offset="50%" stopColor="#8DBCE5" stopOpacity="0.88" />
                    <stop offset="82%" stopColor="#D8B568" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#8DBCE5" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <path
                  d="M 160 20 C 235 120, 235 200, 160 290 C 85 380, 85 480, 160 570 C 235 660, 235 760, 160 860"
                  fill="none"
                  stroke="url(#buddhistGoldTrail)"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <path
                  d="M 160 20 C 235 120, 235 200, 160 290 C 85 380, 85 480, 160 570 C 235 660, 235 760, 160 860"
                  fill="none"
                  stroke="#8DBCE5"
                  strokeOpacity="0.24"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>

              {/* Floating Golden Lotus Marker traveling along trail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-30 transition-[left,top,transform] duration-150 ease-out"
                style={{
                  left: `${trailPos.xPct}%`,
                  top: `${trailPos.yPct}%`,
                  transform: `translate(-50%, -50%) rotate(${trailPos.tiltDeg.toFixed(1)}deg)`,
                }}
              >
                <div className="relative flex items-center justify-center">
                  <span className="absolute h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-[#8DBCE5]/40 blur-md" />
                  <SacredLotus className="relative w-10 h-9 sm:w-12 sm:h-10 drop-shadow-[0_6px_14px_rgba(3,10,30,0.55)]" />
                </div>
              </div>

              {/* Alternating Ceremony Cards */}
              <div className="relative z-10 space-y-10 sm:space-y-14">
                {data.ceremonies.map((ceremony, index) => {
                  const isLeft = index % 2 === 0;
                  return (
                    <motion.div
                      key={ceremony.id}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="grid grid-cols-1 md:grid-cols-2 items-center gap-6"
                    >
                      <div
                        className={`${
                          isLeft ? 'md:col-start-1 md:pr-8' : 'md:col-start-2 md:pl-8'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectCeremony(ceremony)}
                          className="group w-full text-left rounded-2xl border border-[#D8B568]/75 bg-[#123B70]/88 backdrop-blur-sm overflow-hidden shadow-[0_14px_36px_rgba(3,10,30,0.48)] hover:border-[#FFFFFF] hover:bg-[#174685] transition-all duration-200 cursor-pointer"
                        >
                          {/* Embedded Animated Buddhist Ceremony Video Preview */}
                          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#D8B568]/45 bg-[#040E2B]">
                            <BuddhistCeremonyVideo
                              ceremony={ceremony}
                              weddingData={data}
                              isRevealed
                              compact
                            />
                          </div>

                          <div className="p-5 sm:p-6">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8DBCE5] tabular-nums">
                                {ceremony.dateNumber} {ceremony.monthYear} · {ceremony.timeText}
                              </span>
                              <BodhiLeaf className="w-5 h-5 text-[#D8B568] shrink-0 transition-transform duration-200 group-hover:scale-110" />
                            </div>

                            <h3 className="mt-2 font-display-serif text-2xl sm:text-3xl font-semibold text-[#FFFFFF] leading-tight">
                              {ceremony.title}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-[#D8B568]">
                              {ceremony.subtitle}
                            </p>
                            <p className="mt-2.5 text-sm text-[#EAF3FA]/90 leading-relaxed">
                              {ceremony.description}
                            </p>

                            <div className="mt-4 pt-3 border-t border-[#D8B568]/35 flex items-center justify-between gap-2 text-xs text-[#EAF3FA]">
                              <span className="truncate">{ceremony.venueLine}</span>
                              <span className="font-semibold text-[#D8B568] whitespace-nowrap shrink-0 group-hover:underline">
                                {ceremony.revealMode === 'wipe-gold'
                                  ? 'Scratch & Watch Full →'
                                  : 'Unveil Ceremony →'}
                              </span>
                            </div>
                          </div>
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Interactive Invitations Deck — Light Ice Blue Band */}
      {data.ceremonies.length > 0 && (
        <section
          id="invites"
          className="w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-16 vihara-paper"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="text-center">
              <p className="text-xs tracking-[0.26em] uppercase text-[#8A651A] font-medium">
                One by One · Tap Each Card to Explore
              </p>
              <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#071B49] [text-wrap:balance]">
                Our Ceremony Invitations
              </h2>
              <p className="mt-2 font-display-serif italic text-lg sm:text-xl text-[#123B70]">
                Each invitation carries an interactive blessing seal to unveil
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.ceremonies.map((ceremony, idx) => {
                const isRevealed = Boolean(revealedMap[ceremony.id]);
                return (
                  <motion.button
                    key={ceremony.id}
                    type="button"
                    onClick={() => onSelectCeremony(ceremony)}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.06 }}
                    className="group relative flex flex-col justify-between rounded-2xl border border-[#D8B568]/80 bg-gradient-to-b from-[#123B70] to-[#071B49] p-6 text-left text-[#FFFFFF] shadow-[0_14px_34px_rgba(7,27,73,0.22)] hover:-translate-y-1 transition-all duration-200 cursor-pointer overflow-hidden"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -bottom-10 text-[#8DBCE5]/16 transition-transform duration-500 group-hover:rotate-12"
                    >
                      <BuddhistMandala className="w-40 h-40" />
                    </div>

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display-serif text-3xl font-semibold text-[#D8B568] tabular-nums">
                          {ceremony.dateNumber}{' '}
                          <span className="text-sm font-normal text-[#EAF3FA]">
                            {ceremony.monthYear}
                          </span>
                        </span>
                        <SacredLotus className="w-8 h-6 shrink-0" tone="gold" />
                      </div>

                      <h3 className="mt-4 font-display-serif text-2xl font-semibold text-[#FFFFFF] leading-snug">
                        {ceremony.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#8DBCE5]">{ceremony.subtitle}</p>

                      <div className="my-4 h-px bg-[#D8B568]/35" />

                      <div className="space-y-2 text-xs text-[#EAF3FA]">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-[#D8B568] shrink-0" aria-hidden="true" />
                          <span>{ceremony.fullDate}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-[#D8B568] shrink-0" aria-hidden="true" />
                          <span className="tabular-nums">{ceremony.timeText}</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-3.5 h-3.5 text-[#D8B568] shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="line-clamp-2">{ceremony.venueLine}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-3 border-t border-[#D8B568]/35 flex items-center justify-between text-xs font-medium text-[#D8B568]">
                      <span>
                        {isRevealed
                          ? 'Watch Ceremony Video Again →'
                          : ceremony.revealMode === 'wipe-gold'
                            ? 'Scratch seal to watch ceremony video →'
                            : 'Tap to unveil ceremony video →'}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
