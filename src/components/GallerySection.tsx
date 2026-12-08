import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import type { GalleryPhoto } from '../types/wedding';
import { LotusDivider, SacredLotus } from './BuddhistMotifs';

interface GallerySectionProps {
  photos: GalleryPhoto[];
  coupleNames: string;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ photos, coupleNames }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((idx) => (idx === null ? null : (idx + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((idx) =>
          idx === null ? null : (idx - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, photos.length]);

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="w-full py-16 sm:py-24 px-4 sm:px-10 lg:px-16 vihara-paper border-b border-[#D8B568]/40"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-xs tracking-[0.26em] uppercase text-[#8A651A] font-medium">
            Cherished Moments · {coupleNames}
          </p>
          <h2 className="mt-2 font-display-serif text-3xl sm:text-5xl font-semibold text-[#071B49]">
            Photo Gallery
          </h2>
          <LotusDivider className="mt-4" />
        </div>

        {photos.length === 0 ? (
          <div className="mt-10 mx-auto max-w-xl rounded-2xl border border-[#D8B568]/65 bg-[#FFFFFF]/90 p-8 text-center">
            <SacredLotus className="w-10 h-8 mx-auto mb-3" tone="sky" />
            <p className="font-display-serif text-2xl text-[#071B49]">
              Couple &amp; Family Gallery
            </p>
            <p className="mt-2 text-sm text-[#123B70]">
              Upload couple and family photographs through the Family Admin Panel to display them here.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {photos.map((photo, index) => {
              const hasFailed = Boolean(failedIds[photo.id]);
              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#D8B568]/75 bg-[#FFFFFF] text-left shadow-[0_10px_28px_rgba(7,27,73,0.1)] hover:border-[#071B49] transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br from-[#123B70] to-[#071B49]">
                    {hasFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#FFFFFF]">
                        <SacredLotus className="w-10 h-8 mb-2 opacity-80" tone="gold" />
                        <p className="font-display-serif text-lg">{photo.caption}</p>
                      </div>
                    ) : (
                      <img
                        src={photo.url}
                        alt={photo.caption}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className="h-full w-full object-cover object-[50%_30%] transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#040E2B]/75 via-transparent to-transparent opacity-65 group-hover:opacity-85 transition-opacity"
                    />

                    <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#D8B568]/80 bg-[#071B49]/80 text-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="p-4">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#8A651A] font-semibold">
                      {photo.category}
                    </p>
                    <p className="mt-1 font-display-serif text-lg font-semibold text-[#071B49] line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Preview */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePhoto && activeIndex !== null && (
              <motion.div
                key="gallery-lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveIndex(null)}
                className="fixed inset-0 z-[110] flex items-center justify-center bg-[#040E2B]/94 backdrop-blur-md p-4 sm:p-8"
                role="dialog"
                aria-modal="true"
                aria-label="Photo lightbox preview"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex w-full max-w-4xl flex-col items-center"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close photo preview"
                    className="self-end mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#D8B568]/75 bg-[#071B49] text-[#FFFFFF] hover:bg-[#123B70] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="relative w-full overflow-hidden rounded-2xl border border-[#D8B568]/80 bg-[#071B49] shadow-2xl">
                    <img
                      src={activePhoto.url}
                      alt={activePhoto.caption}
                      referrerPolicy="no-referrer"
                      className="max-h-[72dvh] w-full object-contain mx-auto"
                    />

                    {photos.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
                          }
                          aria-label="Previous photo"
                          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B568]/75 bg-[#071B49]/85 text-[#FFFFFF] hover:bg-[#123B70] transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
                          aria-label="Next photo"
                          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8B568]/75 bg-[#071B49]/85 text-[#FFFFFF] hover:bg-[#123B70] transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="mt-4 text-center text-[#FFFFFF]">
                    <p className="text-xs tracking-[0.2em] uppercase text-[#8DBCE5]">
                      {activePhoto.category} · {activeIndex + 1} / {photos.length}
                    </p>
                    <p className="mt-1 font-display-serif text-xl sm:text-2xl text-[#FFFFFF]">
                      {activePhoto.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
