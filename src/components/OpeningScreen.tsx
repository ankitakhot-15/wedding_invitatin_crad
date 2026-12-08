import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BabasahebAmbedkarArt,
  BuddhistMandala,
  DharmaChakra,
  SacredLotus,
  TempleSilhouette,
} from './BuddhistMotifs';

interface OpeningScreenProps {
  isOpen: boolean;
  brideName: string;
  groomName: string;
  blessingLine: string;
  doorsImage: string;
  buddhaImage?: string;
  ambedkarImage?: string;
  onStartOpening: () => void;
  onOpenComplete: () => void;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({
  isOpen,
  brideName,
  groomName,
  blessingLine,
  doorsImage,
  buddhaImage,
  ambedkarImage,
  onStartOpening,
  onOpenComplete,
}) => {
  const [swinging, setSwinging] = useState(false);
  const [portraitSlide, setPortraitSlide] = useState<'buddha' | 'ambedkar'>('buddha');

  useEffect(() => {
    if (isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Smooth animated transition alternating between Lord Gautam Buddha & Dr. Babasaheb Ambedkar
  useEffect(() => {
    if (isOpen || swinging) return;
    const timer = window.setInterval(() => {
      setPortraitSlide((prev) => (prev === 'buddha' ? 'ambedkar' : 'buddha'));
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isOpen, swinging]);

  const handleOpen = () => {
    if (swinging) return;
    setSwinging(true);
    onStartOpening();
    window.setTimeout(() => {
      onOpenComplete();
    }, 1350);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="buddhist-opening-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 h-full w-full flex items-center justify-center overflow-hidden bg-[#040E2B] door-stage pointer-events-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Royal Buddhist wedding invitation opening screen"
        >
          <div className="relative h-full w-full max-w-[1060px] mx-auto overflow-hidden door-stage shadow-[0_0_95px_rgba(3,10,30,0.95)]">
            {/* Dark royal navy blue starlit sky gradient */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 24%, rgba(141, 188, 229, 0.22) 0%, rgba(18, 59, 112, 0.48) 38%, #071B49 72%, #030B22 100%)',
              }}
            />

            {/* Warm golden & sky-blue burst when doors swing open */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={swinging ? { opacity: [0, 0.9, 0] } : { opacity: 0 }}
              transition={{ duration: 1.25, times: [0, 0.38, 1], ease: 'easeOut' }}
              className="absolute inset-0 pointer-events-none z-20"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.95) 0%, rgba(216, 181, 104, 0.56) 42%, rgba(141, 188, 229, 0.25) 64%, rgba(7, 27, 73, 0) 84%)',
              }}
            />

            {/* Left swinging royal blue & gold Buddhist temple door */}
            <motion.div
              initial={{ rotateY: 0, scale: 1, x: 0 }}
              animate={
                swinging
                  ? { rotateY: -112, scale: 1.15, x: '-14%' }
                  : { rotateY: 0, scale: 1, x: 0 }
              }
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleOpen}
              className="door-panel-left absolute top-0 left-0 w-1/2 h-full overflow-hidden cursor-pointer border-r border-[#D8B568]/80 shadow-[14px_0_44px_rgba(0,0,0,0.72)] bg-[#071B49]"
            >
              <img
                src={doorsImage}
                alt="Carved royal blue Buddhist vihara left entrance door"
                referrerPolicy="no-referrer"
                className="w-[200%] max-w-none h-full object-cover object-center select-none pointer-events-none opacity-65"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#071B49]/78 via-[#123B70]/55 to-[#040E2B]/88 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-[#D8B568]/25 via-[#8DBCE5]/80 to-[#D8B568]/25 pointer-events-none"
              />
            </motion.div>

            {/* Right swinging royal blue & gold Buddhist temple door */}
            <motion.div
              initial={{ rotateY: 0, scale: 1, x: 0 }}
              animate={
                swinging
                  ? { rotateY: 112, scale: 1.15, x: '14%' }
                  : { rotateY: 0, scale: 1, x: 0 }
              }
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={handleOpen}
              className="door-panel-right absolute top-0 right-0 w-1/2 h-full overflow-hidden cursor-pointer border-l border-[#D8B568]/80 shadow-[-14px_0_44px_rgba(0,0,0,0.72)] bg-[#071B49]"
            >
              <img
                src={doorsImage}
                alt="Carved royal blue Buddhist vihara right entrance door"
                referrerPolicy="no-referrer"
                className="w-[200%] max-w-none h-full object-cover object-center -translate-x-1/2 select-none pointer-events-none opacity-65"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-bl from-[#071B49]/78 via-[#123B70]/55 to-[#040E2B]/88 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#D8B568]/25 via-[#8DBCE5]/80 to-[#D8B568]/25 pointer-events-none"
              />
            </motion.div>

            {/* Luminous golden & sky-blue temple light rays */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={swinging ? { opacity: 0 } : { opacity: 0.52 }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'conic-gradient(from 160deg at 50% 34%, transparent 0deg, rgba(216, 181, 104, 0.16) 20deg, transparent 44deg, rgba(141, 188, 229, 0.14) 76deg, transparent 118deg)',
              }}
            />

            {/* Traditional Buddhist Temple Silhouette */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 18 }}
              animate={swinging ? { opacity: 0 } : { opacity: 0.36, y: 0 }}
              transition={{ duration: 1.1, delay: 0.2 }}
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 text-[#030A1F]"
            >
              <TempleSilhouette className="w-full h-32 sm:h-44" />
            </motion.div>

            {/* Subtle rising incense & sky mist wisps */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex gap-24 opacity-45"
            >
              <div className="h-20 w-8 rounded-full bg-[#8DBCE5]/25 blur-xl animate-incense-1" />
              <div className="h-24 w-10 rounded-full bg-[#D8B568]/20 blur-xl animate-incense-2" />
            </div>

            {/* Decorative woven royal blue & antique gold border strip */}
            <motion.div
              aria-hidden="true"
              animate={swinging ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="royal-border-strip absolute top-0 left-0 right-0 z-30"
            />

            {/* Central Opening Composition */}
            <div className="relative z-30 flex h-full w-full flex-col items-center justify-between px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:py-8 pointer-events-none text-center">
              {/* Top Blessing + Glowing Dharma Chakra */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={swinging ? { opacity: 0, y: -16 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="flex flex-col items-center gap-1.5"
              >
                <div className="relative flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute h-14 w-14 rounded-full bg-[#8DBCE5]/30 blur-xl"
                  />
                  <DharmaChakra className="relative w-11 h-11 sm:w-14 sm:h-14 animate-slow-spin drop-shadow-[0_0_20px_rgba(216,181,104,0.55)]" />
                </div>
                <p className="text-[10px] sm:text-xs tracking-[0.26em] uppercase text-[#D8B568] font-medium">
                  {blessingLine}
                </p>
              </motion.div>

              {/* Center Animated HD Shrine Transition: Lord Gautam Buddha & Dr. Babasaheb Ambedkar */}
              <div className="relative flex flex-col items-center justify-center max-w-xl my-auto">
                {/* Rotating Blue & Gold Mandala Halo */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={swinging ? { opacity: 0, scale: 1.1 } : { opacity: 0.28, scale: 1 }}
                  transition={{ duration: 1.1, delay: 0.25 }}
                  className="pointer-events-none absolute -z-10 text-[#8DBCE5]"
                >
                  <BuddhistMandala className="w-72 h-72 sm:w-96 sm:h-96 animate-slow-spin-reverse" />
                </motion.div>

                {/* Ornate Royal Arch HD Portrait Frame with Smooth Animated Transition */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={swinging ? { opacity: 0, scale: 0.94 } : { opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pointer-events-auto"
                >
                  {/* Blue & Gold Halo Radiance */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-t-[999px] rounded-b-2xl bg-gradient-to-b from-[#8DBCE5]/30 via-[#D8B568]/20 to-transparent blur-2xl"
                  />

                  <div className="relative w-44 h-56 sm:w-56 sm:h-72 rounded-t-[999px] rounded-b-2xl border-2 border-[#D8B568]/85 bg-[#071B49] p-1.5 shadow-[0_20px_54px_rgba(0,0,0,0.68),0_0_32px_rgba(141,188,229,0.28)]">
                    <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-xl border border-[#8DBCE5]/45 bg-[#051234]">
                      <AnimatePresence mode="wait">
                        {portraitSlide === 'buddha' ? (
                          <motion.div
                            key="slide-buddha"
                            initial={{ opacity: 0, scale: 1.09 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0"
                          >
                            {buddhaImage ? (
                              <motion.img
                                src={buddhaImage}
                                alt="Lord Gautam Buddha in golden light"
                                referrerPolicy="no-referrer"
                                initial={{ scale: 1.06 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 3.6, ease: 'easeOut' }}
                                className="h-full w-full object-cover object-[50%_18%]"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center bg-[#071B49]">
                                <DharmaChakra className="w-24 h-24 animate-slow-spin" />
                              </div>
                            )}
                            <div
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#040E2B]/90 via-[#040E2B]/45 to-transparent"
                            />
                            <p className="absolute inset-x-2 bottom-2 text-[11px] sm:text-xs font-medium tracking-[0.16em] uppercase text-[#FFFFFF] drop-shadow">
                              Lord Gautam Buddha
                            </p>
                          </motion.div>
                        ) : (
                          <motion.div
                            key="slide-ambedkar"
                            initial={{ opacity: 0, scale: 1.09 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0"
                          >
                            {ambedkarImage ? (
                              <motion.img
                                src={ambedkarImage}
                                alt="Dr. Babasaheb Ambedkar in royal blue and gold frame"
                                referrerPolicy="no-referrer"
                                initial={{ scale: 1.06 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 3.6, ease: 'easeOut' }}
                                className="h-full w-full object-cover object-[50%_14%]"
                              />
                            ) : (
                              <BabasahebAmbedkarArt className="h-full w-full" />
                            )}
                            <div
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#040E2B]/90 via-[#040E2B]/45 to-transparent"
                            />
                            <p className="absolute inset-x-2 bottom-2 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-[#FFFFFF] drop-shadow">
                              Dr. Babasaheb Ambedkar
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Interactive Slide Indicator Buttons */}
                  <div className="mt-2.5 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPortraitSlide('buddha')}
                      aria-label="Show Lord Gautam Buddha portrait"
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        portraitSlide === 'buddha'
                          ? 'w-7 bg-[#D8B568]'
                          : 'w-2 bg-[#8DBCE5]/45 hover:bg-[#8DBCE5]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setPortraitSlide('ambedkar')}
                      aria-label="Show Dr. Babasaheb Ambedkar portrait"
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        portraitSlide === 'ambedkar'
                          ? 'w-7 bg-[#D8B568]'
                          : 'w-2 bg-[#8DBCE5]/45 hover:bg-[#8DBCE5]'
                      }`}
                    />
                  </div>
                </motion.div>

                {/* Blooming Lotus Flowers */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.65, y: 10 }}
                  animate={swinging ? { opacity: 0 } : { opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-2 flex items-center justify-center gap-3"
                >
                  <SacredLotus className="w-7 h-6 opacity-85 animate-lotus-breathe" tone="sky" />
                  <SacredLotus className="w-9 h-7 animate-lotus-breathe" tone="gold" />
                  <SacredLotus className="w-7 h-6 opacity-85 animate-lotus-breathe" tone="sky" />
                </motion.div>

                {/* Cinematic Title Fade-in */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={swinging ? { opacity: 0, y: 8 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="mt-2"
                >
                  <p className="text-[10px] sm:text-xs tracking-[0.32em] uppercase text-[#8DBCE5]">
                    Sacred Wedding Invitation
                  </p>
                  <h1 className="mt-1 font-display-serif italic text-3xl sm:text-5xl font-semibold text-[#FFFFFF] tracking-wide drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                    {brideName} <span className="text-[#D8B568]">&amp;</span> {groomName}
                  </h1>
                </motion.div>
              </div>

              {/* Golden Invitation CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={swinging ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.9 }}
                className="pointer-events-auto"
              >
                <button
                  type="button"
                  onClick={handleOpen}
                  disabled={swinging}
                  className="group relative inline-flex items-center gap-3 rounded-xl border border-[#D8B568] bg-gradient-to-r from-[#071B49]/95 via-[#123B70]/95 to-[#071B49]/95 px-6 py-3 sm:px-8 sm:py-3.5 text-sm sm:text-base font-medium tracking-wide text-[#FFFFFF] shadow-[0_10px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(141,188,229,0.32)] transition-all duration-200 hover:scale-[1.03] hover:border-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B568] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <SacredLotus className="w-5 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span>Open Wedding Invitation</span>
                  <SacredLotus className="w-5 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
