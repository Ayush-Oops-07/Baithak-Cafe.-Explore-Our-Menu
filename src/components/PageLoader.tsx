import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PageLoaderProps {
  onComplete?: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setProgress(100);
      const t = window.setTimeout(() => {
        setVisible(false);
        onComplete?.();
      }, 150);
      return () => window.clearTimeout(t);
    }

    const start = performance.now();
    const duration = 750;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 160);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F0E5] px-6 text-[#211812]"
          aria-label="Loading Baithak Cafe"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-5 flex h-16 w-16 items-center justify-center border border-[#70452D]/35 bg-[#FFFAF2] shadow-sm">
              <svg
                viewBox="0 0 40 40"
                className="h-9 w-9 text-[#70452D]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M20 5L31 16L20 27L9 16L20 5Z" />
                <path d="M20 13L31 24L20 35L9 24L20 13Z" />
                <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none" />
              </svg>
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.42em] text-[#70452D]">
              Rath • Uttar Pradesh
            </p>
            <h1 className="mt-2.5 font-serif text-4xl font-semibold tracking-[0.12em] text-[#211812] sm:text-5xl">
              BAITHAK CAFE
            </h1>
            <p className="mt-1.5 font-serif text-base italic text-[#70452D]/85">
              Pause, connect & savour every sip
            </p>

            <div className="mt-7 w-56 sm:w-64">
              <div className="h-[2px] w-full overflow-hidden bg-[#211812]/12">
                <div
                  className="h-full bg-[#70452D] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.26em] text-[#70452D]">
                <span>Brewing Experience</span>
                <span>{progress}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
