import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

const DEFAULT_MOMENTS = [
  {
    id: 1,
    src: '/photos/moment1.jpg',
    title: 'Evening Winter Walks',
    caption: 'Hand in hand under the warm streetlamps as the first snow fell.',
    date: 'December 12',
    stringH: 'h-5 sm:h-6',
  },
  {
    id: 2,
    src: '/photos/moment2.jpg',
    title: 'Trimming the Tree',
    caption: 'Golden fairy lights, vintage ornaments, and our favourite playlist.',
    date: 'December 18',
    stringH: 'h-7 sm:h-8',
  },
  {
    id: 3,
    src: '/photos/moment3.jpg',
    title: 'Cocoa by the Fire',
    caption: 'Slow cozy evenings with marshmallows and warm candlelight.',
    date: 'December 21',
    stringH: 'h-5 sm:h-6',
  },
  {
    id: 4,
    src: '/photos/moment4.jpg',
    title: 'Home for Christmas',
    caption: 'Wrapped gifts, snowy windowpanes, and nowhere else to be.',
    date: 'December 24',
    stringH: 'h-6 sm:h-7',
  },
];

export default function Scene4Baubles({ onNext }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [viewedIds, setViewedIds] = useState([]);

  const openMoment = (idx) => {
    soundEngine.playBaubleOpen();
    setActiveIndex(idx);
    const id = DEFAULT_MOMENTS[idx].id;
    setViewedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const closeMoment = () => setActiveIndex(null);

  const goPrev = (e) => {
    e.stopPropagation();
    soundEngine.playBaubleOpen();
    setActiveIndex((i) => (i === 0 ? DEFAULT_MOMENTS.length - 1 : i - 1));
  };

  const goNext = (e) => {
    e.stopPropagation();
    soundEngine.playBaubleOpen();
    setActiveIndex((i) => (i === DEFAULT_MOMENTS.length - 1 ? 0 : i + 1));
  };

  const activeMoment = activeIndex !== null ? DEFAULT_MOMENTS[activeIndex] : null;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto px-5 py-6 text-center select-none">
      {/* Top rose cursive label */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-[22px] sm:text-[24px] text-[#c86d7c] mb-1"
      >
        a few of my favourite moments
      </motion.p>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif font-semibold text-[36px] sm:text-[42px] leading-tight text-[#2c2220] mb-3"
      >
        Our year, in baubles
      </motion.h1>

      {/* 2x2 Hanging Photo Baubles */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:gap-x-8 sm:gap-y-5 mt-1 mb-6 justify-items-center">
        {DEFAULT_MOMENTS.map((moment, idx) => {
          const isViewed = viewedIds.includes(moment.id);
          return (
            <div
              key={moment.id}
              className={`flex flex-col items-center ${
                idx % 2 === 0 ? 'animate-sway-slow' : 'animate-sway-delayed'
              }`}
            >
              {/* Hanging String */}
              <div className={`w-[1.5px] ${moment.stringH} bg-[#cbbcb3]`} />

              {/* Ornament Cap */}
              <div className="flex flex-col items-center -mb-1 z-10">
                <div className="w-3 h-3 rounded-full border-2 border-[#c8a97e]" />
                <div className="w-7 h-2.5 -mt-1 rounded-t-[4px] rounded-b-[2px] bg-gradient-to-r from-[#b99562] via-[#ebd2a4] to-[#b99562] border border-[#9e7c4d]/50 shadow-sm" />
              </div>

              {/* Glass Bauble */}
              <motion.button
                type="button"
                onClick={() => openMoment(idx)}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="relative w-[124px] h-[124px] sm:w-[144px] sm:h-[144px] rounded-full overflow-hidden shadow-[0_16px_32px_-8px_rgba(74,45,45,0.28)] border-[2.5px] border-white/80 cursor-pointer group focus:outline-none"
              >
                <img
                  src={moment.src}
                  alt={moment.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Glass sphere shading & highlight */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-full"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.08) 38%, rgba(44,34,32,0.18) 100%)',
                  }}
                />
                <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none">
                  <path
                    d="M19 42 C22 22 36 14 52 12"
                    stroke="rgba(255,255,255,0.68)"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>

                {isViewed && (
                  <span className="absolute bottom-2 right-3 w-2 h-2 rounded-full bg-white/90 shadow" />
                )}
              </motion.button>
            </div>
          );
        })}
      </div>

      {/* Hint & Next Button */}
      <p className="text-[13px] text-[#8b7a74] mb-4">Tap a bauble to relive a moment</p>

      <motion.button
        type="button"
        onClick={onNext}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="px-8 py-2.5 rounded-full bg-[#a81d3a] hover:bg-[#8d152e] text-white text-[14px] font-medium tracking-wide shadow-[0_10px_24px_-6px_rgba(168,29,58,0.45)] transition-colors"
      >
        Next
      </motion.button>

      {/* Lightbox Modal (00:16) */}
      <AnimatePresence>
        {activeMoment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMoment}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#241a18]/50 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[360px] bg-[#fffcf8] rounded-2xl p-3.5 pb-5 shadow-[0_28px_60px_rgba(20,12,12,0.38)] border border-[#eadfd7]"
            >
              {/* Close */}
              <button
                type="button"
                onClick={closeMoment}
                aria-label="Close photo"
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#fffcf8] text-[#2c2220] border border-[#dfd5ca] shadow-md flex items-center justify-center hover:bg-[#f6ece6] transition-colors z-20"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Polaroid Photo */}
              <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#efe6dd]">
                <img
                  src={activeMoment.src}
                  alt={activeMoment.title}
                  className="w-full h-full object-cover"
                />

                {/* Prev / Next arrows */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous moment"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#2c2220] flex items-center justify-center shadow transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next moment"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#2c2220] flex items-center justify-center shadow transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Caption */}
              <div className="mt-3.5 px-2 text-center">
                <p className="font-script text-[20px] text-[#c86d7c] leading-none">
                  {activeMoment.date}
                </p>
                <h3 className="font-serif font-semibold text-[23px] text-[#2c2220] mt-0.5">
                  {activeMoment.title}
                </h3>
                <p className="text-[13px] text-[#6d5d57] leading-relaxed mt-1">
                  {activeMoment.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
