import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundEngine } from '../../utils/soundEngine';

export default function Scene5Letter({ toName, fromName, letterParagraphs, onNext }) {
  const [stage, setStage] = useState('closed'); // 'closed' | 'emerging' | 'open'

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    soundEngine.playEnvelopeOpen();
    setStage('emerging');
    window.setTimeout(() => {
      setStage('open');
    }, 650);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto px-5 py-6 text-center select-none">
      {/* Top rose cursive label */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-[22px] sm:text-[24px] text-[#c86d7c] mb-1"
      >
        sealed with love
      </motion.p>

      {/* Heading */}
      <AnimatePresence mode="wait">
        <motion.h1
          key={stage === 'open' ? 'open-heading' : 'closed-heading'}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          className="font-serif font-semibold text-[36px] sm:text-[42px] leading-tight text-[#2c2220] mb-6"
        >
          {stage === 'open' ? (
            <span className="italic font-medium">a letter, just for you</span>
          ) : (
            'A letter for you'
          )}
        </motion.h1>
      </AnimatePresence>

      {/* Envelope / Letter Stage */}
      <div className="w-full flex flex-col items-center justify-center min-h-[290px]">
        <AnimatePresence mode="wait">
          {stage !== 'open' ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="relative flex flex-col items-center"
            >
              {/* Emerging Letter Preview Sheet */}
              <motion.div
                initial={false}
                animate={{
                  y: stage === 'emerging' ? -72 : 10,
                  opacity: stage === 'emerging' ? 1 : 0,
                }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="w-[248px] sm:w-[276px] h-[150px] bg-[#fffdf9] rounded-t-xl border border-[#e7dcd4] shadow-md px-5 pt-4 text-left z-10 pointer-events-none"
              >
                <p className="font-serif italic text-[17px] text-[#463835]">
                  Merry Christmas, {toName}!
                </p>
                <div className="mt-2 space-y-1.5 opacity-30">
                  <div className="h-1.5 bg-[#b8a59e] rounded w-full" />
                  <div className="h-1.5 bg-[#b8a59e] rounded w-5/6" />
                  <div className="h-1.5 bg-[#b8a59e] rounded w-4/5" />
                </div>
              </motion.div>

              {/* Candy-cane Airmail Envelope */}
              <motion.button
                type="button"
                onClick={handleOpenEnvelope}
                whileHover={stage === 'closed' ? { y: -4, scale: 1.02 } : {}}
                whileTap={stage === 'closed' ? { scale: 0.98 } : {}}
                className="relative -mt-[116px] w-[280px] sm:w-[320px] h-[186px] sm:h-[208px] p-[9px] rounded-xl airmail-border shadow-[0_22px_45px_-12px_rgba(80,45,48,0.28)] cursor-pointer focus:outline-none z-20"
              >
                <div className="relative w-full h-full bg-[#fdfaf5] rounded-[6px] overflow-hidden flex items-center justify-center border border-[#e9ddd3]">
                  {/* Envelope flap lines */}
                  <svg viewBox="0 0 300 190" className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                    <path d="M0 0 L150 105 L300 0" stroke="#e4d6cc" strokeWidth="1.5" fill="#faf4ec" fillOpacity="0.65" />
                    <path d="M0 190 L115 92 M300 190 L185 92" stroke="#eadfd7" strokeWidth="1.3" />
                  </svg>

                  {/* Scalloped Rose Wax Seal */}
                  <motion.div
                    animate={
                      stage === 'emerging'
                        ? { scale: 0.2, opacity: 0, rotate: 45 }
                        : { scale: [1, 1.05, 1] }
                    }
                    transition={
                      stage === 'emerging'
                        ? { duration: 0.35 }
                        : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="relative z-10 w-14 h-14 flex items-center justify-center"
                  >
                    <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-[0_4px_8px_rgba(168,29,58,0.3)]">
                      <path
                        d="M32 5 C36 5 39 7.5 43 8 C47 8.5 50 11.5 52 15 C54 18.5 57.5 21 58 25 C58.5 29 57.5 33 58 37 C58.5 41 55.5 44.5 54 48 C52.5 51.5 48.5 53.5 45 55.5 C41.5 57.5 36.5 59 32 59 C27.5 59 22.5 57.5 19 55.5 C15.5 53.5 11.5 51.5 10 48 C8.5 44.5 5.5 41 6 37 C6.5 33 5.5 29 6 25 C6.5 21 10 18.5 12 15 C14 11.5 17 8.5 21 8 C25 7.5 28 5 32 5 Z"
                        fill="#d66a7e"
                      />
                      <circle cx="32" cy="32" r="18" fill="#c65369" stroke="#e494a3" strokeWidth="1" />
                      {/* Heart Emboss */}
                      <path
                        d="M32 39 C32 39 24 33.5 24 28.5 C24 25.8 26.2 24 28.6 24 C30.2 24 31.4 24.9 32 26.2 C32.6 24.9 33.8 24 35.4 24 C37.8 24 40 25.8 40 28.5 C40 33.5 32 39 32 39 Z"
                        fill="#f8d7de"
                        fillOpacity="0.9"
                      />
                    </svg>
                  </motion.div>
                </div>
              </motion.button>

              <p className="mt-5 text-[13px] text-[#8b7a74] tracking-wide">
                Tap the wax seal to open
              </p>
            </motion.div>
          ) : (
            /* Opened Stationery Letter Card (00:20 - 00:21) */
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="w-full max-w-[410px] bg-[#fffdf9] rounded-2xl border border-[#e7dbd1] shadow-[0_24px_55px_-14px_rgba(78,46,44,0.2)] px-6 py-7 sm:px-8 sm:py-8 text-left relative"
            >
              {/* Subtle top festive border accent */}
              <div className="absolute inset-x-0 top-0 h-1.5 rounded-t-2xl airmail-border opacity-85" />

              <p className="font-serif italic text-[22px] sm:text-[24px] text-[#2c2220] mb-4">
                Merry Christmas, {toName}!
              </p>

              <div className="space-y-3.5 font-serif text-[17px] sm:text-[18px] leading-[1.6] text-[#4e3f3c]">
                {letterParagraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 * (idx + 1), duration: 0.45 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="mt-6 text-right"
              >
                <p className="font-serif italic text-[16px] text-[#7a6863]">Forever yours,</p>
                <p className="font-script text-[30px] text-[#c86d7c] leading-none mt-0.5">
                  {fromName}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Continue Button when letter is open */}
      {stage === 'open' && (
        <motion.button
          type="button"
          onClick={onNext}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="mt-6 px-8 py-2.5 rounded-full bg-[#a81d3a] hover:bg-[#8d152e] text-white text-[14px] font-medium tracking-wide shadow-[0_10px_24px_-6px_rgba(168,29,58,0.45)] transition-colors"
        >
          Continue
        </motion.button>
      )}
    </div>
  );
}
