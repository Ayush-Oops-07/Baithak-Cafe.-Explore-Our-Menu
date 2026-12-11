import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/cafeInfo';

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | GalleryPhoto['category']>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const photos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev === null ? 0 : (prev - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, photos.length]);

  const activePhoto = lightboxIdx !== null ? photos[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="relative border-t border-[#211812]/10 bg-[#FFFAF2] py-20 text-[#211812] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#211812]/12 pb-8 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#70452D]">
              <Camera className="h-3.5 w-3.5 text-[#C89B66]" />
              <span>Real Moments Inside Baithak</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-semibold text-[#211812] sm:text-5xl">
              The Cafe <span className="italic text-[#70452D]">Gallery</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#211812]/72">
              Unfiltered glimpses of our lighting, board-game evenings, kitchen plates, and the
              people who make Baithak feel like home.
            </p>
          </div>

          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
            {(
              [
                { id: 'all', label: 'All Photos' },
                { id: 'ambience', label: 'Ambience' },
                { id: 'hangout', label: 'Hangouts & Games' },
                { id: 'kitchen', label: 'Kitchen & Bar' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id);
                  setLightboxIdx(null);
                }}
                className={`shrink-0 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  filter === tab.id
                    ? 'border-[#211812] bg-[#211812] text-[#FFFAF2]'
                    : 'border-[#211812]/18 bg-[#F7F0E5] text-[#211812]/78 hover:border-[#C89B66]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Column Grid */}
        <div className="mt-10 columns-1 gap-5 space-y-5 sm:mt-12 sm:columns-2 sm:gap-6 sm:space-y-6 lg:columns-3">
          {photos.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.4 }}
              onClick={() => setLightboxIdx(index)}
              data-cursor="VIEW"
              className="group relative block w-full break-inside-avoid overflow-hidden border border-[#211812]/12 bg-[#F7F0E5] p-2.5 text-left transition-colors duration-300 hover:border-[#C89B66] hover:shadow-lg"
            >
              <div className="relative overflow-hidden bg-[#e8dcc9]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211812]/55 via-transparent to-transparent opacity-65 transition-opacity group-hover:opacity-85" />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center border border-[#FFFAF2]/50 bg-[#211812]/80 text-[#FFFAF2] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="px-1 pb-1 pt-3">
                <p className="font-serif text-lg leading-snug text-[#211812]">{photo.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Screen Image Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center border border-[#C89B66]/50 bg-[#FFFAF2] text-[#211812] hover:bg-[#C89B66]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C89B66]/40 bg-[#FFFAF2]/95 text-[#211812] hover:bg-[#C89B66]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % photos.length);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-[#C89B66]/40 bg-[#FFFAF2]/95 text-[#211812] hover:bg-[#C89B66]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl border border-[#C89B66]/40 bg-[#FFFAF2] p-3 sm:p-4"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="mx-auto max-h-[75vh] w-auto object-contain"
              />
              <div className="mt-3 flex items-center justify-between gap-4 px-1">
                <p className="font-serif text-xl text-[#211812]">{activePhoto.caption}</p>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#70452D]">
                  {lightboxIdx + 1} / {photos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
