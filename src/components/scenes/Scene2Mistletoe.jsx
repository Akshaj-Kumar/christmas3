import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BoyCharacter, GirlCharacter, MistletoeSprig, RudolphCharacter } from '../Illustrations';
import { soundEngine } from '../../utils/soundEngine';

export default function Scene2Mistletoe({ onNext }) {
  const [stage, setStage] = useState('idle'); // 'idle' | 'kiss' | 'rudolph'
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleMistletoeTap = () => {
    if (stage !== 'idle') return;
    soundEngine.playKissChime();
    setStage('kiss');

    timerRef.current = window.setTimeout(() => {
      setStage('rudolph');
      soundEngine.playRudolphBoop();
    }, 1250);
  };

  const floatingHearts = [
    { id: 1, x: -16, delay: 0, size: 15 },
    { id: 2, x: 14, delay: 0.14, size: 18 },
    { id: 3, x: 0, delay: 0.25, size: 22 },
  ];

  const mood = stage === 'kiss' ? 'kiss' : stage === 'rudolph' ? 'rudolph' : 'idle';

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto px-5 py-6 text-center select-none">
      {/* Top rose cursive label */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-[22px] sm:text-[24px] text-[#c86d7c] mb-1"
      >
        a little kiss?
      </motion.p>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-serif font-semibold text-[36px] sm:text-[42px] leading-[1.08] text-[#2c2220] mb-3"
      >
        Meet me under
        <br />
        the mistletoe
      </motion.h1>

      {/* Interactive Stage */}
      <div
        onClick={handleMistletoeTap}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') handleMistletoeTap();
        }}
        className={`relative flex flex-col items-center justify-end w-full max-w-[330px] h-[270px] sm:h-[290px] ${
          stage === 'idle' ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        {/* Hanging Mistletoe */}
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 z-20"
          whileHover={stage === 'idle' ? { scale: 1.07 } : {}}
          whileTap={stage === 'idle' ? { scale: 0.95 } : {}}
        >
          <MistletoeSprig className="w-24 h-24 sm:w-28 sm:h-28" active={stage === 'kiss'} />
          {stage === 'idle' && (
            <motion.span
              className="absolute inset-0 rounded-full bg-rose-300/20 blur-xl -z-10"
              animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.4, 0.75, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
          )}
        </motion.div>

        {/* Floating Hearts on Kiss */}
        <AnimatePresence>
          {stage === 'kiss' && (
            <div className="absolute top-[95px] left-1/2 -translate-x-1/2 pointer-events-none z-30">
              {floatingHearts.map((heart) => (
                <motion.svg
                  key={heart.id}
                  viewBox="0 0 24 24"
                  style={{ width: heart.size, height: heart.size }}
                  className="absolute -translate-x-1/2 text-[#d13251]"
                  fill="currentColor"
                  initial={{ opacity: 0, y: 12, x: heart.x, scale: 0.4 }}
                  animate={{ opacity: [0, 1, 0], y: -54, x: heart.x * 1.4, scale: [0.6, 1.15, 0.95] }}
                  transition={{ duration: 1.2, delay: heart.delay, ease: 'easeOut' }}
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </motion.svg>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Characters Row */}
        <div className="relative flex items-end justify-center w-full pb-2">
          <motion.div
            animate={{
              x: stage === 'idle' ? -14 : stage === 'kiss' ? 24 : -10,
              rotate: stage === 'kiss' ? 4 : 0,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="z-10"
          >
            <BoyCharacter mood={mood} className="w-[96px] h-[144px] sm:w-[106px] sm:h-[158px]" />
          </motion.div>

          {/* Rudolph popping up between them */}
          <AnimatePresence>
            {stage === 'rudolph' && (
              <motion.div
                initial={{ opacity: 0, y: 65, scale: 0.4 }}
                animate={{ opacity: 1, y: 4, scale: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 17 }}
                className="absolute left-1/2 -translate-x-1/2 bottom-2 z-20"
              >
                <RudolphCharacter className="w-[74px] h-[102px] sm:w-[82px] sm:h-[112px]" />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            animate={{
              x: stage === 'idle' ? 14 : stage === 'kiss' ? -24 : 10,
              rotate: stage === 'kiss' ? -4 : 0,
            }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="z-10"
          >
            <GirlCharacter mood={mood} className="w-[96px] h-[144px] sm:w-[106px] sm:h-[158px]" />
          </motion.div>
        </div>
      </div>

      {/* Bottom Prompt / Rudolph Reaction / Next */}
      <div className="min-h-[104px] flex flex-col items-center justify-start mt-2">
        <AnimatePresence mode="wait">
          {stage === 'idle' && (
            <motion.p
              key="tap-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-[13px] sm:text-[14px] text-[#8b7a74] tracking-wide"
            >
              Tap the mistletoe!
            </motion.p>
          )}

          {stage === 'kiss' && (
            <motion.p
              key="mwah"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="font-script text-[26px] text-[#c86d7c]"
            >
              mwah! ♥
            </motion.p>
          )}

          {stage === 'rudolph' && (
            <motion.div
              key="rudolph-caption"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center"
            >
              <p className="font-script text-[28px] sm:text-[30px] text-[#b82441] leading-tight">
                Not now, Rudolph!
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
