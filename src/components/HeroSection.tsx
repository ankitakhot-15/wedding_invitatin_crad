import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, MapPin, Calendar, Clock } from 'lucide-react';
import type { WeddingData } from '../types/wedding';
import {
  BuddhistMandala,
  DharmaChakra,
  LotusDivider,
  SacredLotus,
  TempleSilhouette,
} from './BuddhistMotifs';

interface HeroSectionProps {
  data: WeddingData;
  doorOpen: boolean;
  onScrollDown: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ data, doorOpen, onScrollDown }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 6).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <>
      {/* 1. Full-bleed Royal Navy Buddhist Vihara Hero Composition */}
      <section
        id="welcome"
        aria-label="Royal Buddhist Wedding Invitation Hero"
        className="relative min-h-[92dvh] w-full flex items-center justify-center overflow-hidden bg-[#071B49] px-4 py-14 sm:py-20"
      >
        {/* Royal blue stupa courtyard photo backdrop */}
        <img
          src={data.heroBackdropImage}
          alt="Royal Buddhist vihara courtyard beneath night sky illuminated with golden lamps"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-60 scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#040E2B]/80 via-[#071B49]/58 to-[#071B49]/95"
        />

        {/* Glowing Sky Blue Atmospheric Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 38%, rgba(141, 188, 229, 0.24) 0%, rgba(18, 59, 112, 0.14) 42%, transparent 72%)',
          }}
        />

        {/* Temple Architectural Silhouette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 text-[#040E2B]/80"
        >
          <TempleSilhouette className="w-full h-28 sm:h-40" />
        </div>

        {/* Rotating Blue & Gold Mandala backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-[#8DBCE5]/20"
        >
          <BuddhistMandala className="w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] animate-slow-spin-reverse" />
        </div>

        {/* 3D Tilt Royal Invitation Card Composition */}
        <motion.div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          initial={{ opacity: 0, y: 22 }}
          animate={doorOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="relative z-10 w-full max-w-3xl rounded-2xl border border-[#D8B568]/85 bg-[#071B49]/85 backdrop-blur-md px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[0_28px_80px_rgba(3,10,30,0.72),0_0_40px_rgba(141,188,229,0.2),inset_0_0_0_1px_rgba(216,181,104,0.22)]"
        >
          {/* Corner Lotus Ornaments */}
          <SacredLotus className="hidden sm:block absolute top-4 left-4 w-8 h-7 opacity-75" tone="sky" />
          <SacredLotus className="hidden sm:block absolute top-4 right-4 w-8 h-7 opacity-75" tone="gold" />
          <SacredLotus className="hidden sm:block absolute bottom-4 left-4 w-8 h-7 opacity-75" tone="gold" />
          <SacredLotus className="hidden sm:block absolute bottom-4 right-4 w-8 h-7 opacity-75" tone="sky" />

          {/* Glowing Dharma Chakra Emblem */}
          <div className="mx-auto flex items-center justify-center relative">
            <span
              aria-hidden="true"
              className="absolute h-24 w-24 rounded-full bg-[#8DBCE5]/25 blur-xl"
            />
            <DharmaChakra className="relative w-16 h-16 sm:w-20 sm:h-20 animate-slow-spin drop-shadow-[0_0_22px_rgba(216,181,104,0.55)]" />
          </div>

          <h1 className="mt-4 text-xs sm:text-sm font-semibold tracking-[0.34em] uppercase text-[#D8B568]">
            {data.heroHeading}
          </h1>

          <p className="mt-2 font-display-serif italic text-lg sm:text-2xl text-[#FFFFFF]/95">
            {data.blessingLine}
          </p>

          {/* Bride & Groom Display Names with Animated Lotus Divider */}
          <div className="mt-6 sm:mt-8">
            <h2 className="font-display-serif italic text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#FFFFFF] [text-wrap:balance] drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
              <span className="gold-shimmer-text">{data.brideShortName}</span>
            </h2>

            <LotusDivider className="my-3 sm:my-4" dark />

            <h2 className="font-display-serif italic text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[#FFFFFF] [text-wrap:balance] drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]">
              <span className="gold-shimmer-text">{data.groomShortName}</span>
            </h2>
          </div>

          {/* Date, Day, Time & Venue Strip */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 border-y border-[#D8B568]/40 py-4 text-xs sm:text-sm text-[#EAF3FA]">
            <div className="flex flex-col items-center gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8DBCE5]">
                <Calendar className="w-3.5 h-3.5 text-[#D8B568]" aria-hidden="true" />
                <span>Date &amp; Day</span>
              </span>
              <span className="font-medium text-[#FFFFFF]">
                {data.weddingDayDisplay}, {data.weddingDateDisplay}
              </span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8DBCE5]">
                <Clock className="w-3.5 h-3.5 text-[#D8B568]" aria-hidden="true" />
                <span>Ceremony Time</span>
              </span>
              <span className="font-medium text-[#FFFFFF] tabular-nums">
                {data.ceremonyTimeDisplay}
              </span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#8DBCE5]">
                <MapPin className="w-3.5 h-3.5 text-[#D8B568]" aria-hidden="true" />
                <span>Venue</span>
              </span>
              <span className="font-medium text-[#FFFFFF] line-clamp-1">
                {data.venueName}, {data.city}
              </span>
            </div>
          </div>

          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={onScrollDown}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8B568]/85 bg-[#123B70]/90 px-6 py-2.5 text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#FFFFFF] hover:bg-[#1A4B8C] transition-colors cursor-pointer whitespace-nowrap shadow-[0_0_20px_rgba(141,188,229,0.22)]"
            >
              <span>Scroll Down</span>
              <ChevronDown className="w-4 h-4 animate-soft-bob text-[#D8B568]" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* 2. Sacred Heirloom Invitation Card (Light Ice Blue Section) */}
      <section
        id="invitation-card"
        className="relative w-full pt-12 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-10 lg:px-16 vihara-paper"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="heirloom-frame mx-auto w-full max-w-4xl rounded-xl bg-[#FFFFFF]/92 px-6 py-10 sm:px-14 sm:py-16 text-center"
        >
          <div className="mx-auto flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 border-[#D8B568] bg-[#071B49] shadow-[0_8px_24px_rgba(7,27,73,0.28)]">
            <DharmaChakra className="w-14 h-14 sm:w-16 sm:h-16" />
          </div>

          <p className="mt-5 text-sm sm:text-base font-medium text-[#071B49] tracking-wide">
            {data.paliBlessing}
          </p>
          <p className="mt-1 font-display-serif italic text-base sm:text-lg text-[#123B70]">
            {data.blessingLine}
          </p>

          <LotusDivider className="my-6" />

          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#8A651A] font-medium">
            Two Families · One Path of Harmony
          </p>

          <div className="mt-6 space-y-2">
            <div className="font-display-serif italic text-4xl sm:text-6xl font-semibold text-[#071B49] leading-tight">
              {data.brideFullName}
            </div>
            <p className="mx-auto max-w-lg text-xs sm:text-sm text-[#123B70] leading-relaxed">
              {data.brideLineage}
            </p>

            <div className="flex items-center justify-center gap-4 py-2" aria-hidden="true">
              <span className="h-px w-16 bg-[#D8B568]/80" />
              <span className="font-display-serif italic text-3xl text-[#8A651A]">&amp;</span>
              <span className="h-px w-16 bg-[#D8B568]/80" />
            </div>

            <div className="font-display-serif italic text-4xl sm:text-6xl font-semibold text-[#071B49] leading-tight">
              {data.groomFullName}
            </div>
            <p className="mx-auto max-w-lg text-xs sm:text-sm text-[#123B70] leading-relaxed">
              {data.groomLineage}
            </p>
          </div>

          <p className="mx-auto mt-7 max-w-xl font-display-serif italic text-lg sm:text-xl leading-relaxed text-[#071B49]">
            “{data.inviteMessage}”
          </p>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D8B568]/45 border-y border-[#D8B568]/45 py-5">
            <div className="py-3 sm:py-0 sm:px-4">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#8A651A] font-semibold">
                When
              </h3>
              <p className="mt-1 font-display-serif text-lg sm:text-xl font-semibold text-[#071B49]">
                {data.weddingDateDisplay}
              </p>
              <p className="text-xs text-[#123B70]">{data.weddingDayDisplay}</p>
            </div>
            <div className="py-3 sm:py-0 sm:px-4">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#8A651A] font-semibold">
                Ceremony Time
              </h3>
              <p className="mt-1 font-display-serif text-lg sm:text-xl font-semibold text-[#071B49] tabular-nums">
                {data.ceremonyTimeDisplay}
              </p>
              <p className="text-xs text-[#123B70]">{data.ceremonyTimeNote}</p>
            </div>
            <div className="py-3 sm:py-0 sm:px-4">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#8A651A] font-semibold">
                Where
              </h3>
              <p className="mt-1 font-display-serif text-lg sm:text-xl font-semibold text-[#071B49]">
                {data.venueName}
              </p>
              <p className="text-xs text-[#123B70]">{data.venueAddress}</p>
            </div>
          </div>

          <p className="mt-6 font-display-serif italic text-lg text-[#123B70] tracking-wide font-semibold">
            {data.hashtag}
          </p>
        </motion.div>
      </section>
    </>
  );
};
