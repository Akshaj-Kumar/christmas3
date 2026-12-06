import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SnowGlobe } from '../Illustrations';
import { soundEngine } from '../../utils/soundEngine';

export default function Scene1SnowGlobe({ toName, fromName, onNext }) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'settling' | 'revealed'
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [dragTilt, setDragTilt] = useState(0);
  const pointerDownRef = useRef(false);
  const startXRef = useRef(0);
  const dragMovedRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerShake = () => {
    soundEngine.playSnowGlobeShake();
    setShakeTrigger((c) => c + 1);
    setPhase('settling');

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setPhase('revealed');
      soundEngine.playSnowSettleReveal();
      confetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.45 },
        colors: ['#f2c6cf', '#a81d3a', '#ffffff', '#e8c488'],
        scalar: 0.75,
        disableForReducedMotion: true,
      });
    }, 2300);
  };

  const handlePointerDown = (e) => {
    pointerDownRef.current = true;
    startXRef.current = e.clientX;
    dragMovedRef.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!pointerDownRef.current) return;
    const dx = e.clientX - startXRef.current;
    dragMovedRef.current = Math.max(dragMovedRef.current, Math.abs(dx));
    const clampedTilt = Math.max(-16, Math.min(16, dx * 0.14));
    setDragTilt(clampedTilt);
    if (Math.abs(dx) > 28 && phase === 'idle') {
      triggerShake();
    }
  };

  const handlePointerUp = () => {
    if (!pointerDownRef.current) return;
    pointerDownRef.current = false;
    setDragTilt(0);
  };

  const handleClick = () => {
    if (phase === 'idle' || phase === 'revealed') {
      if (phase === 'idle') {
        triggerShake();
      } else {
        // Allow re-shaking gently even after revealed
        soundEngine.playSnowGlobeShake();
        setShakeTrigger((c) => c + 1);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto px-5 py-6 text-center select-none">
      {/* Top rose cursive label */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-script text-[22px] sm:text-[24px] text-[#c86d7c] mb-4"
      >
        a snow globe from {fromName}
      </motion.p>

      {/* Interactive Snow Globe */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="mb-7"
      >
        <SnowGlobe
          shakeTrigger={shakeTrigger}
          dragTilt={dragTilt}
          isSettling={phase === 'settling'}
          revealed={phase === 'revealed'}
          toName={toName}
          fromName={fromName}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={handleClick}
        />
      </motion.div>

      {/* Bottom Interactive Text & CTA */}
      <div className="min-h-[120px] flex flex-col items-center justify-start">
        <AnimatePresence mode="wait">
          {phase === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center"
            >
              <button
                type="button"
                onClick={triggerShake}
                className="font-serif font-semibold text-[38px] sm:text-[44px] leading-none text-[#2c2220] hover:text-[#a81d3a] transition-colors cursor-pointer"
              >
                Shake it!
              </button>
              <p className="mt-2.5 text-[13px] sm:text-[14px] text-[#8b7a74] tracking-wide">
                Press or drag the globe!
              </p>
            </motion.div>
          )}

          {phase === 'settling' && (
            <motion.div
              key="settling"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center"
            >
              <h2 className="font-serif italic text-[36px] sm:text-[42px] leading-none text-[#4c3d3a]">
                Let it settle...
              </h2>
              <p className="mt-2.5 text-[13px] sm:text-[14px] text-[#8b7a74] tracking-wide">
                Something is appearing in the snow!
              </p>
            </motion.div>
          )}

          {phase === 'revealed' && (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="flex flex-col items-center"
            >
              <p className="font-serif italic text-[21px] sm:text-[23px] leading-snug text-[#463835] max-w-[300px]">
                Every Christmas is my
                <br />
                favourite, because of you.
              </p>

              <motion.button
                type="button"
                onClick={onNext}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="mt-5 px-7 py-2.5 rounded-full bg-[#a81d3a] hover:bg-[#8d152e] text-white text-[14px] font-medium tracking-wide shadow-[0_10px_24px_-6px_rgba(168,29,58,0.45)] transition-colors"
              >
                Open your Christmas
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
