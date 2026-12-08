import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BuddhistMandala,
  DharmaChakra,
  LotusDivider,
  SacredLotus,
  TempleSilhouette,
} from './BuddhistMotifs';

interface ClosingCurtainProps {
  isClosed: boolean;
  brideName: string;
  groomName: string;
  weddingDateDisplay: string;
  city: string;
  doorsImage: string;
  onStartReopening?: () => void;
  onReopen: () => void;
}

export const ClosingCurtain: React.FC<ClosingCurtainProps> = ({
  isClosed,
  brideName,
  groomName,
  weddingDateDisplay,
  city,
  doorsImage,
  onStartReopening,
  onReopen,
}) => {
  const [openingBack, setOpeningBack] = useState(false);

  useEffect(() => {
    if (!isClosed) {
      setOpeningBack(false);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isClosed]);

  const handleReopen = () => {
    if (openingBack) return;
    setOpeningBack(true);
    onStartReopening?.();
    window.setTimeout(() => {
      onReopen();
    }, 1150);
  };

  return (
    <AnimatePresence>
      {isClosed && (
        <motion.div
          key="buddhist-closing-curtain"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 h-full w-full flex items-center justify-center overflow-hidden bg-[#040E2B]/95 door-stage pointer-events-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Closing Buddhist wedding invitation curtain"
        >
          <div className="relative h-full w-full max-w-[1060px] mx-auto overflow-hidden door-stage shadow-[0_0_95px_rgba(3,10,30,0.95)]">
            {/* Dark royal navy sky background */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 35%, rgba(141, 188, 229, 0.2) 0%, rgba(18, 59, 112, 0.48) 42%, #071B49 74%, #030B22 100%)',
              }}
            />

            {/* Left royal blue & gold temple curtain swinging shut */}
            <motion.div
              initial={{ rotateY: -108, scale: 1.12, x: '-16%' }}
              animate={
                openingBack
                  ? { rotateY: -108, scale: 1.12, x: '-16%' }
                  : { rotateY: 0, scale: 1, x: 0 }
              }
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="door-panel-left absolute top-0 left-0 w-1/2 h-full overflow-hidden border-r border-[#D8B568]/80 shadow-[14px_0_44px_rgba(0,0,0,0.72)] bg-[#071B49]"
            >
              <img
                src={doorsImage}
                alt="Carved royal blue Buddhist vihara left closing curtain"
                referrerPolicy="no-referrer"
                className="w-[200%] max-w-none h-full object-cover object-center select-none pointer-events-none opacity-65"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#071B49]/80 via-[#123B70]/58 to-[#040E2B]/90 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-[#D8B568]/25 via-[#8DBCE5]/80 to-[#D8B568]/25 pointer-events-none"
              />
            </motion.div>

            {/* Right royal blue & gold temple curtain swinging shut */}
            <motion.div
              initial={{ rotateY: 108, scale: 1.12, x: '16%' }}
              animate={
                openingBack
                  ? { rotateY: 108, scale: 1.12, x: '16%' }
                  : { rotateY: 0, scale: 1, x: 0 }
              }
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="door-panel-right absolute top-0 right-0 w-1/2 h-full overflow-hidden border-l border-[#D8B568]/80 shadow-[-14px_0_44px_rgba(0,0,0,0.72)] bg-[#071B49]"
            >
              <img
                src={doorsImage}
                alt="Carved royal blue Buddhist vihara right closing curtain"
                referrerPolicy="no-referrer"
                className="w-[200%] max-w-none h-full object-cover object-center -translate-x-1/2 select-none pointer-events-none opacity-65"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-bl from-[#071B49]/80 via-[#123B70]/58 to-[#040E2B]/90 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#D8B568]/25 via-[#8DBCE5]/80 to-[#D8B568]/25 pointer-events-none"
              />
            </motion.div>

            {/* Decorative woven royal blue & antique gold border strip */}
            <div
              aria-hidden="true"
              className="royal-border-strip absolute top-0 left-0 right-0 z-30"
            />

            {/* Temple silhouette at bottom */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 text-[#030A1F] opacity-40"
            >
              <TempleSilhouette className="w-full h-32 sm:h-44" />
            </div>

            {/* Closing Gratitude Composition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={openingBack ? { opacity: 0, scale: 0.96 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: openingBack ? 0 : 0.6 }}
              className="relative z-30 flex h-full w-full flex-col items-center justify-center px-6 text-center"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute text-[#8DBCE5]/16"
              >
                <BuddhistMandala className="w-80 h-80 sm:w-96 sm:h-96 animate-slow-spin-reverse" />
              </div>

              <div className="relative z-10 flex flex-col items-center max-w-lg">
                <div className="flex items-center justify-center gap-4">
                  <SacredLotus className="w-8 h-6 animate-lotus-breathe" tone="sky" />
                  <DharmaChakra className="w-16 h-16 animate-slow-spin drop-shadow-[0_0_24px_rgba(216,181,104,0.6)]" />
                  <SacredLotus className="w-8 h-6 animate-lotus-breathe" tone="gold" />
                </div>

                <p className="mt-5 text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#8DBCE5] font-medium">
                  With Blessings of Lord Buddha
                </p>

                <h2 className="mt-2 font-display-serif italic text-3xl sm:text-5xl font-semibold text-[#FFFFFF] drop-shadow">
                  Thank You With Warmth
                </h2>

                <LotusDivider className="my-5 w-full max-w-xs" dark />

                <p className="font-display-serif italic text-3xl sm:text-4xl font-semibold text-[#D8B568]">
                  {brideName} &amp; {groomName}
                </p>
                <p className="mt-2 text-xs sm:text-sm tracking-[0.22em] uppercase text-[#EAF3FA]">
                  {weddingDateDisplay} · {city}
                </p>

                <button
                  type="button"
                  onClick={handleReopen}
                  disabled={openingBack}
                  className="mt-8 group inline-flex items-center gap-3 rounded-xl border border-[#D8B568] bg-gradient-to-r from-[#071B49]/95 via-[#123B70]/95 to-[#071B49]/95 px-6 py-3 sm:px-8 sm:py-3.5 text-sm sm:text-base font-medium tracking-wide text-[#FFFFFF] shadow-[0_10px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(141,188,229,0.32)] transition-all duration-200 hover:scale-[1.03] hover:border-[#FFFFFF] cursor-pointer whitespace-nowrap"
                >
                  <SacredLotus className="w-5 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span>Open Wedding Invitation Again</span>
                  <SacredLotus className="w-5 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
