import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function AmbientSnow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 4.3 + (i % 5) * 3) % 100}%`,
        size: 3 + (i % 4) * 1.5,
        duration: 11 + (i % 7) * 2.5,
        delay: -(i * 1.3),
        drift: (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 8),
        opacity: 0.28 + (i % 4) * 0.12,
        isRose: i % 5 === 0,
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {flakes.map((flake) => (
        <motion.span
          key={flake.id}
          className="absolute rounded-full"
          style={{
            left: flake.left,
            top: '-5%',
            width: flake.size,
            height: flake.size,
            background: flake.isRose
              ? 'radial-gradient(circle, rgba(212,132,148,0.6) 0%, rgba(212,132,148,0) 75%)'
              : 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.2) 75%)',
            boxShadow: flake.isRose ? 'none' : '0 0 6px rgba(255,255,255,0.7)',
            opacity: flake.opacity,
          }}
          animate={{
            y: ['0vh', '108vh'],
            x: [0, flake.drift, -flake.drift * 0.6, 0],
          }}
          transition={{
            y: {
              duration: flake.duration,
              repeat: Infinity,
              ease: 'linear',
              delay: flake.delay,
            },
            x: {
              duration: flake.duration * 0.7,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: flake.delay,
            },
          }}
        />
      ))}
    </div>
  );
}
