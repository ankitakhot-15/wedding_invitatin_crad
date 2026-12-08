import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Clock, MapPin, Navigation, Sun } from 'lucide-react';
import type { WeddingData } from '../types/wedding';
import {
  BodhiLeaf,
  BuddhistMandala,
  LotusDivider,
  SacredLotus,
} from './BuddhistMotifs';

gsap.registerPlugin(ScrollTrigger);

interface CoupleAndDetailsProps {
  data: WeddingData;
}

export const CoupleAndDetailsSection: React.FC<CoupleAndDetailsProps> = ({ data }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.couple-card-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Couple Introduction Section — Royal Navy Blue Band */}
      <section
        id="couple"
        ref={sectionRef}
        className="relative w-full py-14 sm:py-22 px-4 sm:px-10 lg:px-16 royal-navy-canvas border-t border-[#D8B568]/35 text-[#FFFFFF]"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs tracking-[0.28em] uppercase text-[#8DBCE5] font-medium">
              Together With Their Families
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#FFFFFF] [text-wrap:balance]">
              The Bride &amp; The Groom
            </h2>
            <LotusDivider className="mt-4" dark />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* Bride Card */}
            <div className="couple-card-reveal relative flex flex-col items-center text-center rounded-2xl border border-[#D8B568]/65 bg-[#123B70]/75 backdrop-blur-sm p-7 sm:p-10 shadow-[0_18px_46px_rgba(3,10,30,0.45)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 text-[#8DBCE5]/16"
              >
                <BuddhistMandala className="w-56 h-56 animate-slow-spin" />
              </div>

              <SacredLotus className="w-9 h-7 mb-4" tone="sky" />

              {/* Golden Circular Portrait Frame */}
              <div className="relative p-1.5 rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#D8B568] to-[#8C6A23] shadow-[0_10px_30px_rgba(3,10,30,0.5)]">
                <div className="h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-full border-2 border-[#EAF3FA] bg-[#071B49]">
                  <img
                    src={data.bridePortrait}
                    alt={`${data.brideFullName} portrait`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[35%_42%] transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              <p className="mt-5 text-[11px] tracking-[0.26em] uppercase text-[#D8B568]">
                The Bride
              </p>
              <h3 className="mt-1 font-display-serif italic text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
                {data.brideFullName}
              </h3>

              <div
                className="my-4 flex items-center justify-center gap-3 w-full max-w-xs"
                aria-hidden="true"
              >
                <span className="h-px flex-1 bg-[#D8B568]/55" />
                <BodhiLeaf className="w-5 h-5 text-[#D8B568]" />
                <span className="h-px flex-1 bg-[#D8B568]/55" />
              </div>

              <p className="text-sm text-[#EAF3FA] leading-relaxed max-w-md">
                {data.brideLineage}
              </p>
              <p className="mt-3 font-display-serif italic text-base sm:text-lg text-[#D8B568] max-w-md">
                “{data.brideBio}”
              </p>
            </div>

            {/* Groom Card */}
            <div className="couple-card-reveal relative flex flex-col items-center text-center rounded-2xl border border-[#D8B568]/65 bg-[#123B70]/75 backdrop-blur-sm p-7 sm:p-10 shadow-[0_18px_46px_rgba(3,10,30,0.45)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -left-16 text-[#8DBCE5]/16"
              >
                <BuddhistMandala className="w-56 h-56 animate-slow-spin-reverse" />
              </div>

              <SacredLotus className="w-9 h-7 mb-4" tone="gold" />

              {/* Golden Circular Portrait Frame */}
              <div className="relative p-1.5 rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#D8B568] to-[#8C6A23] shadow-[0_10px_30px_rgba(3,10,30,0.5)]">
                <div className="h-44 w-44 sm:h-52 sm:w-52 overflow-hidden rounded-full border-2 border-[#EAF3FA] bg-[#071B49]">
                  <img
                    src={data.groomPortrait}
                    alt={`${data.groomFullName} portrait`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_22%] transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              <p className="mt-5 text-[11px] tracking-[0.26em] uppercase text-[#D8B568]">
                The Groom
              </p>
              <h3 className="mt-1 font-display-serif italic text-3xl sm:text-4xl font-semibold text-[#FFFFFF]">
                {data.groomFullName}
              </h3>

              <div
                className="my-4 flex items-center justify-center gap-3 w-full max-w-xs"
                aria-hidden="true"
              >
                <span className="h-px flex-1 bg-[#D8B568]/55" />
                <BodhiLeaf className="w-5 h-5 text-[#D8B568]" />
                <span className="h-px flex-1 bg-[#D8B568]/55" />
              </div>

              <p className="text-sm text-[#EAF3FA] leading-relaxed max-w-md">
                {data.groomLineage}
              </p>
              <p className="mt-3 font-display-serif italic text-base sm:text-lg text-[#D8B568] max-w-md">
                “{data.groomBio}”
              </p>
            </div>
          </div>

          {/* Twin Arched Couple Showcase */}
          <div className="mt-14 mx-auto grid max-w-3xl grid-cols-2 items-stretch gap-4 sm:gap-10 px-1 sm:px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="rounded-t-[999px] rounded-b-xl border border-[#D8B568]/75 bg-[#123B70]/70 p-2 sm:p-3.5 shadow-[0_18px_44px_rgba(3,10,30,0.45)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-md ring-1 ring-[#8DBCE5]/40 bg-[#071B49]">
                <img
                  src={data.gallery[0]?.url || data.coupleHeroImage}
                  alt={data.gallery[0]?.caption || `${data.brideShortName} and ${data.groomShortName}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_40%]"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="rounded-t-[999px] rounded-b-xl border border-[#D8B568]/75 bg-[#123B70]/70 p-2 sm:p-3.5 shadow-[0_18px_44px_rgba(3,10,30,0.45)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] rounded-b-md ring-1 ring-[#8DBCE5]/40 bg-[#071B49]">
                <img
                  src={data.gallery[1]?.url || data.coupleHeroImage}
                  alt={data.gallery[1]?.caption || `${data.brideShortName} and ${data.groomShortName}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_24%]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Wedding Details Cards Section — Light Ice Blue Band */}
      <section
        id="details"
        aria-label="Wedding Details"
        className="relative w-full py-14 sm:py-20 px-4 sm:px-10 lg:px-16 vihara-paper border-t border-[#D8B568]/40"
      >
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs tracking-[0.28em] uppercase text-[#8A651A] font-medium">
              Auspicious Gathering Details
            </p>
            <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#071B49] [text-wrap:balance]">
              Wedding Details
            </h2>
            <LotusDivider className="mt-4" />
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="group rounded-2xl border border-[#D8B568]/70 bg-[#FFFFFF]/90 p-6 text-center shadow-[0_8px_24px_rgba(7,27,73,0.08)] hover:border-[#123B70] transition-colors"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D8B568] bg-[#071B49] text-[#FFFFFF] transition-transform duration-300 group-hover:scale-110">
                <Calendar className="w-5 h-5 text-[#D8B568]" aria-hidden="true" />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.22em] uppercase text-[#8A651A] font-semibold">
                Wedding Date
              </p>
              <p className="mt-1 font-display-serif text-2xl font-semibold text-[#071B49]">
                {data.weddingDateDisplay}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="group rounded-2xl border border-[#D8B568]/70 bg-[#FFFFFF]/90 p-6 text-center shadow-[0_8px_24px_rgba(7,27,73,0.08)] hover:border-[#123B70] transition-colors"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D8B568] bg-[#071B49] text-[#FFFFFF] transition-transform duration-300 group-hover:scale-110">
                <Sun className="w-5 h-5 text-[#D8B568]" aria-hidden="true" />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.22em] uppercase text-[#8A651A] font-semibold">
                Wedding Day
              </p>
              <p className="mt-1 font-display-serif text-2xl font-semibold text-[#071B49]">
                {data.weddingDayDisplay}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="group rounded-2xl border border-[#D8B568]/70 bg-[#FFFFFF]/90 p-6 text-center shadow-[0_8px_24px_rgba(7,27,73,0.08)] hover:border-[#123B70] transition-colors"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D8B568] bg-[#071B49] text-[#FFFFFF] transition-transform duration-300 group-hover:scale-110">
                <Clock className="w-5 h-5 text-[#D8B568]" aria-hidden="true" />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.22em] uppercase text-[#8A651A] font-semibold">
                Ceremony Time
              </p>
              <p className="mt-1 font-display-serif text-2xl font-semibold text-[#071B49] tabular-nums">
                {data.ceremonyTimeDisplay}
              </p>
              <p className="mt-0.5 text-xs text-[#123B70]">{data.ceremonyTimeNote}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="group rounded-2xl border border-[#D8B568]/70 bg-[#FFFFFF]/90 p-6 text-center shadow-[0_8px_24px_rgba(7,27,73,0.08)] hover:border-[#123B70] transition-colors"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D8B568] bg-[#071B49] text-[#FFFFFF] transition-transform duration-300 group-hover:scale-110">
                <MapPin className="w-5 h-5 text-[#D8B568]" aria-hidden="true" />
              </div>
              <p className="mt-4 text-[11px] tracking-[0.22em] uppercase text-[#8A651A] font-semibold">
                Venue
              </p>
              <p className="mt-1 font-display-serif text-xl font-semibold text-[#071B49] leading-snug">
                {data.venueName}
              </p>
            </motion.div>
          </div>

          {/* Complete Address + Google Maps CTA Strip */}
          <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl border border-[#D8B568]/75 bg-[#071B49] px-6 py-5 sm:px-8 text-[#FFFFFF] shadow-[0_14px_34px_rgba(7,27,73,0.2)]">
            <div className="text-center md:text-left">
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#8DBCE5]">
                Complete Venue Address
              </p>
              <p className="mt-1 text-sm sm:text-base text-[#FFFFFF]">
                {data.venueName} · {data.venueAddress}
              </p>
            </div>
            <a
              href={data.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8B568] bg-[#D8B568] px-5 py-2.5 text-sm font-semibold text-[#071B49] hover:bg-[#E7CA85] transition-colors whitespace-nowrap shrink-0"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
