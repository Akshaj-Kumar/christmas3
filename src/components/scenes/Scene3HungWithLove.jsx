import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { soundEngine } from '../../utils/soundEngine';

const HEART_STYLES = [
  { fill: '#f2c4ce', stroke: '#e4aeb9', hasStar: false, stringH: 'h-6 sm:h-7' },
  { fill: '#f2c4ce', stroke: '#e4aeb9', hasStar: false, stringH: 'h-8 sm:h-9' },
  { fill: '#ce8a7b', stroke: '#b87667', hasStar: true, stringH: 'h-6 sm:h-7' },
  { fill: '#b51d45', stroke: '#931436', hasStar: true, stringH: 'h-6 sm:h-7' },
];

function HeartSvg({ fill, stroke, hasStar, isBack = false, children }) {
  return (
    <div className="relative w-[132px] h-[124px] sm:w-[150px] sm:h-[140px] flex items-center justify-center">
      <svg
        viewBox="0 0 160 150"
        className="absolute inset-0 w-full h-full drop-shadow-[0_10px_18px_rgba(92,50,55,0.14)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Metallic Ornament Loop & Cap */}
        <circle cx="80" cy="10" r="4" stroke="#b9a8a0" strokeWidth="2" />
        <rect x="73" y="13" width="14" height="7" rx="2.5" fill="#d5c6be" />
        {/* Heart Body */}
        <path
          d="M80 142 C80 142 14 102 14 55 C14 31 32 16 52 16 C65 16 75 23 80 32 C85 23 95 16 108 16 C128 16 146 31 146 55 C146 102 80 142 80 142 Z"
          fill={isBack ? '#fffcf8' : fill}
          stroke={isBack ? '#e3c7cb' : stroke}
          strokeWidth={isBack ? '2.5' : '1.5'}
        />
        {/* Inner delicate dashed/thin border on back */}
        {isBack && (
          <path
            d="M80 133 C80 133 22 97 22 55 C22 36 36 24 52 24 C64 24 73 30 80 39 C87 30 96 24 108 24 C124 24 138 36 138 55 C138 97 80 133 80 133 Z"
            stroke="#efd5da"
            strokeWidth="1.2"
          />
        )}
        {/* Subtle gloss on front */}
        {!isBack && (
          <path
            d="M32 45 C34 32 44 26 55 26"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}
        {/* Cute white star at bottom tip for bottom hearts */}
        {!isBack && hasStar && (
          <polygon
            points="80,103 82.4,109 88.8,109 83.6,112.8 85.6,118.8 80,115.1 74.4,118.8 76.4,112.8 71.2,109 77.6,109"
            fill="#ffffff"
            fillOpacity="0.92"
          />
        )}
      </svg>
      {children}
    </div>
  );
}

export default function Scene3HungWithLove({ wishes, onNext }) {
  const [flipped, setFlipped] = useState([false, false, false, false]);
  const [celebrated, setCelebrated] = useState(false);

  const allFlipped = flipped.every(Boolean);

  useEffect(() => {
    if (allFlipped && !celebrated) {
      setCelebrated(true);
      confetti({
        particleCount: 34,
        spread: 60,
        origin: { y: 0.55 },
        colors: ['#f2c4ce', '#ce8a7b', '#b51d45', '#ffffff'],
        scalar: 0.8,
        disableForReducedMotion: true,
      });
    }
  }, [allFlipped, celebrated]);

  const handleFlip = (index) => {
    if (flipped[index]) return;
    soundEngine.playHeartFlip(index);
    setFlipped((prev) => prev.map((v, idx) => (idx === index ? true : v)));
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto px-5 py-6 text-center select-none">
      {/* Top rose cursive label */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-[22px] sm:text-[24px] text-[#c86d7c] mb-1"
      >
        four little wishes
      </motion.p>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif font-semibold text-[38px] sm:text-[44px] leading-tight text-[#2c2220] mb-1"
      >
        Hung with love
      </motion.h1>

      {/* Curved Garland String */}
      <div className="relative w-full max-w-[330px] mt-1">
        <svg viewBox="0 0 340 24" className="w-full h-6 overflow-visible" fill="none">
          <path
            d="M10 4 Q170 28 330 4"
            stroke="#cfc2ba"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>

        {/* 2x2 Hanging Hearts Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:gap-x-6 -mt-3 pb-2 justify-items-center">
          {HEART_STYLES.map((style, index) => {
            const isFlipped = flipped[index];
            return (
              <div
                key={index}
                className={`flex flex-col items-center ${
                  index % 2 === 0 ? 'animate-sway-slow' : 'animate-sway-delayed'
                }`}
              >
                {/* Vertical Hanging String */}
                <div className={`w-[1.5px] ${style.stringH} bg-[#cec1b9]`} />

                {/* 3D Flip Button */}
                <button
                  type="button"
                  onClick={() => handleFlip(index)}
                  aria-label={`Reveal wish ${index + 1}`}
                  className="perspective-1000 group focus:outline-none cursor-pointer -mt-1"
                >
                  <motion.div
                    className="relative preserve-3d transition-transform"
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    whileHover={!isFlipped ? { scale: 1.05 } : {}}
                    whileTap={!isFlipped ? { scale: 0.96 } : {}}
                    transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                  >
                    {/* Front Face */}
                    <div className="backface-hidden">
                      <HeartSvg
                        fill={style.fill}
                        stroke={style.stroke}
                        hasStar={style.hasStar}
                      />
                    </div>

                    {/* Back Face (Wish Text) */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180">
                      <HeartSvg isBack>
                        <div className="relative z-10 px-6 pt-3 pb-5 flex items-center justify-center text-center">
                          <p className="font-serif italic text-[13px] sm:text-[14px] leading-snug text-[#463835]">
                            {wishes[index]}
                          </p>
                        </div>
                      </HeartSvg>
                    </div>
                  </motion.div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Prompt / Complete CTA */}
      <div className="min-h-[96px] flex flex-col items-center justify-start mt-3">
        <AnimatePresence mode="wait">
          {!allFlipped ? (
            <motion.p
              key="tap-hearts"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[13px] sm:text-[14px] text-[#8b7a74] tracking-wide"
            >
              Tap each heart to reveal
            </motion.p>
          ) : (
            <motion.div
              key="all-revealed"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center"
            >
              <p className="font-serif italic text-[20px] sm:text-[22px] text-[#554440]">
                All these, just for you.
              </p>
              <motion.button
                type="button"
                onClick={onNext}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="mt-4 px-8 py-2.5 rounded-full bg-[#a81d3a] hover:bg-[#8d152e] text-white text-[14px] font-medium tracking-wide shadow-[0_10px_24px_-6px_rgba(168,29,58,0.45)] transition-colors"
              >
                Next
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
