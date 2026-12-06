import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export function BoyCharacter({ mood = 'idle', className = 'w-24 h-36' }) {
  const isKiss = mood === 'kiss';
  const isRudolph = mood === 'rudolph';

  return (
    <svg viewBox="0 0 110 165" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow */}
      <ellipse cx="55" cy="157" rx="26" ry="5" fill="#2c2220" fillOpacity="0.09" />

      {/* Legs & Boots */}
      <rect x="39" y="114" width="12" height="32" rx="5" fill="#3a3034" />
      <rect x="59" y="114" width="12" height="32" rx="5" fill="#3a3034" />
      <ellipse cx="44" cy="148" rx="9" ry="5.5" fill="#271f22" />
      <ellipse cx="66" cy="148" rx="9" ry="5.5" fill="#271f22" />

      {/* Arms */}
      <path d="M27 77 C19 88 18 103 24 111" stroke="#c32944" strokeWidth="12" strokeLinecap="round" />
      <path d="M83 77 C91 88 92 103 86 111" stroke="#c32944" strokeWidth="12" strokeLinecap="round" />
      {/* White cuffs */}
      <rect x="17" y="104" width="13" height="5" rx="2.5" fill="#fdf8f3" transform="rotate(-14 17 104)" />
      <rect x="80" y="101" width="13" height="5" rx="2.5" fill="#fdf8f3" transform="rotate(14 80 101)" />
      {/* Hands */}
      <circle cx="24" cy="114" r="5.5" fill="#f7d5c2" />
      <circle cx="86" cy="114" r="5.5" fill="#f7d5c2" />

      {/* Cozy Red Nordic Sweater */}
      <path
        d="M27 72 C27 64 38 61 55 61 C72 61 83 64 83 72 L85 114 C85 118 81 120 76 120 L34 120 C29 120 25 118 25 114 Z"
        fill="#c32944"
      />
      {/* Sweater white fair-isle pattern */}
      <path d="M27 83 L34 77 L41 83 L48 77 L55 83 L62 77 L69 83 L76 77 L83 83" stroke="#fdf8f3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="41" cy="96" r="2.2" fill="#fdf8f3" />
      <circle cx="55" cy="96" r="2.2" fill="#fdf8f3" />
      <circle cx="69" cy="96" r="2.2" fill="#fdf8f3" />
      <rect x="26" y="112" width="58" height="6" rx="3" fill="#fdf8f3" fillOpacity="0.92" />

      {/* Sweater Collar */}
      <ellipse cx="55" cy="64" rx="15" ry="6" fill="#fdf8f3" />

      {/* Neck & Ears */}
      <rect x="49" y="53" width="12" height="12" rx="5" fill="#f7d5c2" />
      <circle cx="29" cy="40" r="5.5" fill="#f7d5c2" />
      <circle cx="81" cy="40" r="5.5" fill="#f7d5c2" />

      {/* Head */}
      <ellipse cx="55" cy="39" rx="25" ry="23" fill="#fce1d2" />

      {/* Hair */}
      <path
        d="M29 37 C28 19 41 11 56 11 C71 11 83 19 81 37 C79 29 73 25 65 25 C59 25 56 28 53 26 C49 24 41 24 35 29 C32 31 30 34 29 37 Z"
        fill="#4d3228"
      />
      <path d="M51 12 C56 7 63 8 66 13" stroke="#4d3228" strokeWidth="4" strokeLinecap="round" />

      {/* Rosy Cheeks */}
      <ellipse cx="39" cy="45" rx="5.5" ry="3.3" fill="#f2959d" fillOpacity={isKiss ? '0.85' : '0.55'} />
      <ellipse cx="71" cy="45" rx="5.5" ry="3.3" fill="#f2959d" fillOpacity={isKiss ? '0.85' : '0.55'} />

      {/* Eyes */}
      {isKiss ? (
        <>
          <path d="M40 38 Q44 33 48 38" stroke="#2c2220" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M62 38 Q66 33 70 38" stroke="#2c2220" strokeWidth="2.3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="44" cy="38" r="2.7" fill="#2c2220" />
          <circle cx="66" cy="38" r="2.7" fill="#2c2220" />
          <circle cx="45" cy="37" r="0.9" fill="#ffffff" />
          <circle cx="67" cy="37" r="0.9" fill="#ffffff" />
        </>
      )}

      {/* Mouth */}
      {isRudolph ? (
        <circle cx="55" cy="49" r="3" fill="#c95b67" />
      ) : isKiss ? (
        <path d="M52 48 Q55 51 58 48" stroke="#2c2220" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M50 47 Q55 52 60 47" stroke="#2c2220" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}

export function GirlCharacter({ mood = 'idle', className = 'w-24 h-36' }) {
  const isKiss = mood === 'kiss';
  const isRudolph = mood === 'rudolph';

  return (
    <svg viewBox="0 0 110 165" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow */}
      <ellipse cx="55" cy="157" rx="26" ry="5" fill="#2c2220" fillOpacity="0.09" />

      {/* Back Hair */}
      <path d="M26 42 C21 62 21 90 28 103 L82 103 C89 90 89 62 84 42 Z" fill="#8b5a3c" />

      {/* Legs & Boots */}
      <rect x="40" y="122" width="10" height="24" rx="4" fill="#3a3034" />
      <rect x="60" y="122" width="10" height="24" rx="4" fill="#3a3034" />
      <ellipse cx="44" cy="148" rx="8.5" ry="5.5" fill="#271f22" />
      <ellipse cx="66" cy="148" rx="8.5" ry="5.5" fill="#271f22" />

      {/* Skirt */}
      <path d="M32 109 L78 109 L84 128 C66 132 44 132 26 128 Z" fill="#46373c" />

      {/* Arms */}
      <path d="M29 79 C21 89 21 102 26 110" stroke="#e57a8d" strokeWidth="11" strokeLinecap="round" />
      <path d="M81 79 C89 89 89 102 84 110" stroke="#e57a8d" strokeWidth="11" strokeLinecap="round" />
      <circle cx="26" cy="113" r="5.2" fill="#fce1d2" />
      <circle cx="84" cy="113" r="5.2" fill="#fce1d2" />

      {/* Cozy Pink Heart Sweater */}
      <path
        d="M29 74 C29 66 39 63 55 63 C71 63 81 66 81 74 L81 112 L29 112 Z"
        fill="#e57a8d"
      />
      {/* White Sweater Trim */}
      <ellipse cx="55" cy="66" rx="14" ry="5.5" fill="#fdf8f3" />
      {/* Heart motif on sweater */}
      <path
        d="M55 96 C55 96 44 89 44 82 C44 78 47 76 50.5 76 C52.8 76 54.4 77.3 55 79 C55.6 77.3 57.2 76 59.5 76 C63 76 66 78 66 82 C66 89 55 96 55 96 Z"
        fill="#fdf8f3"
      />

      {/* Neck & Ears */}
      <rect x="49" y="55" width="12" height="12" rx="5" fill="#f7d5c2" />
      <circle cx="30" cy="44" r="5" fill="#f7d5c2" />
      <circle cx="80" cy="44" r="5" fill="#f7d5c2" />

      {/* Head */}
      <ellipse cx="55" cy="43" rx="24" ry="22" fill="#fce1d2" />

      {/* Bangs */}
      <path
        d="M31 40 C33 27 44 23 55 24 C66 23 77 27 79 40 C73 33 64 31 55 32 C46 31 37 33 31 40 Z"
        fill="#8b5a3c"
      />

      {/* Pastel Pink Knitted Beanie with Pom-Pom */}
      <circle cx="55" cy="8" r="7.5" fill="#f9dde3" />
      <path d="M29 33 C30 15 42 10 55 10 C68 10 80 15 81 33 Z" fill="#f0a8b8" />
      <rect x="27" y="29" width="56" height="9" rx="4.5" fill="#f7c6d1" />
      {/* Beanie Ear Strings */}
      <path d="M31 38 L29 58" stroke="#f0a8b8" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M79 38 L81 58" stroke="#f0a8b8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Rosy Cheeks */}
      <ellipse cx="39" cy="49" rx="5.5" ry="3.3" fill="#f28d98" fillOpacity={isKiss ? '0.88' : '0.55'} />
      <ellipse cx="71" cy="49" rx="5.5" ry="3.3" fill="#f28d98" fillOpacity={isKiss ? '0.88' : '0.55'} />

      {/* Eyes */}
      {isKiss ? (
        <>
          <path d="M40 42 Q44 37 48 42" stroke="#2c2220" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M62 42 Q66 37 70 42" stroke="#2c2220" strokeWidth="2.3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="44" cy="42" r="2.7" fill="#2c2220" />
          <circle cx="66" cy="42" r="2.7" fill="#2c2220" />
          <circle cx="45" cy="41" r="0.9" fill="#ffffff" />
          <circle cx="67" cy="41" r="0.9" fill="#ffffff" />
        </>
      )}

      {/* Mouth */}
      {isRudolph ? (
        <circle cx="55" cy="53" r="2.8" fill="#c95b67" />
      ) : isKiss ? (
        <path d="M52 52 Q55 55 58 52" stroke="#2c2220" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M50 51 Q55 56 60 51" stroke="#2c2220" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}

export function RudolphCharacter({ className = 'w-20 h-28' }) {
  return (
    <svg viewBox="0 0 100 130" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="123" rx="22" ry="4.5" fill="#2c2220" fillOpacity="0.1" />

      {/* Antlers */}
      <path d="M36 28 C30 18 27 12 24 8 M31 18 L22 20 M33 13 L36 7" stroke="#7d5338" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M64 28 C70 18 73 12 76 8 M69 18 L78 20 M67 13 L64 7" stroke="#7d5338" strokeWidth="3.5" strokeLinecap="round" />

      {/* Ears */}
      <ellipse cx="26" cy="38" rx="9" ry="5" transform="rotate(-20 26 38)" fill="#a56c43" />
      <ellipse cx="74" cy="38" rx="9" ry="5" transform="rotate(20 74 38)" fill="#a56c43" />
      <ellipse cx="26" cy="38" rx="5" ry="2.6" transform="rotate(-20 26 38)" fill="#f2c4ba" />
      <ellipse cx="74" cy="38" rx="5" ry="2.6" transform="rotate(20 74 38)" fill="#f2c4ba" />

      {/* Body */}
      <path d="M31 74 C31 64 39 60 50 60 C61 60 69 64 69 74 L72 114 C72 118 68 121 63 121 L37 121 C32 121 28 118 28 114 Z" fill="#a56c43" />
      <ellipse cx="50" cy="96" rx="13" ry="18" fill="#ecd5be" />

      {/* Paws/Hooves */}
      <ellipse cx="38" cy="119" rx="6" ry="4" fill="#4f3322" />
      <ellipse cx="62" cy="119" rx="6" ry="4" fill="#4f3322" />

      {/* Cozy Red Scarf */}
      <rect x="33" y="65" width="34" height="10" rx="5" fill="#b91c3b" />
      <path d="M56 72 L64 91 L55 93 L50 75 Z" fill="#b91c3b" />
      <path d="M54 84 L62 83" stroke="#fdf8f3" strokeWidth="2" strokeLinecap="round" />

      {/* Head */}
      <ellipse cx="50" cy="46" rx="22" ry="20" fill="#b5794d" />
      <ellipse cx="50" cy="54" rx="15" ry="11" fill="#f3dfc9" />

      {/* Eyes */}
      <circle cx="40" cy="42" r="2.8" fill="#2c2220" />
      <circle cx="60" cy="42" r="2.8" fill="#2c2220" />
      <circle cx="41" cy="41" r="1" fill="#ffffff" />
      <circle cx="61" cy="41" r="1" fill="#ffffff" />

      {/* Glowing Red Rudolph Nose */}
      <circle cx="50" cy="50" r="6" fill="#d91e36" />
      <circle cx="48" cy="48" r="2" fill="#ff9ea8" />

      {/* Cute smile */}
      <path d="M46 58 Q50 61 54 58" stroke="#5e3d28" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MistletoeSprig({ className = 'w-24 h-24', active = false }) {
  return (
    <motion.svg
      viewBox="0 0 120 110"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={active ? { rotate: [0, -5, 5, 0], scale: [1, 1.06, 1] } : { rotate: [-2, 2, -2] }}
      transition={{ duration: active ? 0.6 : 4, repeat: active ? 0 : Infinity, ease: 'easeInOut' }}
    >
      {/* Hanging string */}
      <line x1="60" y1="0" x2="60" y2="26" stroke="#c8b8ae" strokeWidth="2" />

      {/* Leaves */}
      <path d="M60 34 C44 26 24 34 18 52 C32 58 50 52 60 34 Z" fill="#5e8762" />
      <path d="M60 34 C76 26 96 34 102 52 C88 58 70 52 60 34 Z" fill="#4f7653" />
      <path d="M60 38 C46 50 38 68 42 82 C54 78 62 60 60 38 Z" fill="#6f9973" />
      <path d="M60 38 C74 50 82 68 78 82 C66 78 58 60 60 38 Z" fill="#5b845f" />

      {/* Leaf veins */}
      <path d="M56 36 C42 40 30 44 23 50" stroke="#85ae89" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M64 36 C78 40 90 44 97 50" stroke="#85ae89" strokeWidth="1.4" strokeLinecap="round" />

      {/* Berries */}
      <circle cx="53" cy="61" r="5" fill="#fffdf9" stroke="#e5ddd5" strokeWidth="1" />
      <circle cx="67" cy="61" r="5" fill="#fffdf9" stroke="#e5ddd5" strokeWidth="1" />
      <circle cx="60" cy="69" r="5.5" fill="#fffdf9" stroke="#e5ddd5" strokeWidth="1" />
      <circle cx="58.5" cy="67" r="1.5" fill="#ffffff" />

      {/* Red Ribbon Bow */}
      <path d="M60 32 C48 22 40 28 45 36 C49 41 56 36 60 32 Z" fill="#b82441" />
      <path d="M60 32 C72 22 80 28 75 36 C71 41 64 36 60 32 Z" fill="#a21c36" />
      <path d="M58 34 L49 52 L55 50 L60 36 Z" fill="#9c1a33" />
      <path d="M62 34 L71 52 L65 50 L60 36 Z" fill="#b82441" />
      <circle cx="60" cy="32" r="4.5" fill="#d13251" />
    </motion.svg>
  );
}

export function SnowGlobe({
  shakeTrigger = 0,
  dragTilt = 0,
  isSettling = false,
  revealed = false,
  toName = 'Emma',
  fromName = 'James',
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onClick,
  size = 'lg',
}) {
  const canvasRef = useRef(null);
  const swirlRef = useRef(0);

  useEffect(() => {
    if (shakeTrigger > 0) {
      swirlRef.current = 1.0;
    }
  }, [shakeTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = 320;
    const H = 320;
    const cx = W / 2;
    const cy = H / 2;
    const radius = 152;

    const flakes = Array.from({ length: 120 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1.1 + Math.random() * 2.4,
      vy: 0.35 + Math.random() * 0.7,
      vx: (Math.random() - 0.5) * 0.4,
      alpha: 0.45 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    let animId;
    const render = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // Decay swirl smoothly
      swirlRef.current = Math.max(0, swirlRef.current * 0.985 - 0.0015);
      const swirl = swirlRef.current;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.03;

        if (swirl > 0.05) {
          // Circular vortex physics inside globe
          const dx = f.x - cx;
          const dy = f.y - cy;
          const angle = Math.atan2(dy, dx);
          const speed = swirl * (4.5 + (i % 5) * 0.9);
          f.x += -Math.sin(angle) * speed + Math.cos(f.phase) * swirl * 2.2;
          f.y += Math.cos(angle) * speed * 0.75 - swirl * 1.4;
        } else {
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.phase) * 0.32;
        }

        // Keep inside circular globe bounds cleanly
        const ndx = f.x - cx;
        const ndy = f.y - cy;
        const dist = Math.hypot(ndx, ndy);
        if (dist > radius - 4 || f.y > cy + radius - 18) {
          if (swirl > 0.15) {
            const randAngle = Math.random() * Math.PI * 2;
            const randR = Math.random() * (radius - 12);
            f.x = cx + Math.cos(randAngle) * randR;
            f.y = cy + Math.sin(randAngle) * randR;
          } else {
            f.y = cy - radius + Math.random() * 24;
            f.x = cx + (Math.random() - 0.5) * (radius * 1.5);
          }
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * (1 + swirl * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, f.alpha + swirl * 0.2)})`;
        ctx.fill();
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const globeSizeClass =
    size === 'sm'
      ? 'w-[228px] h-[228px] sm:w-[252px] sm:h-[252px]'
      : 'w-[256px] h-[256px] sm:w-[292px] sm:h-[292px]';

  const baseWidthClass =
    size === 'sm' ? 'w-[174px] sm:w-[192px]' : 'w-[196px] sm:w-[220px]';

  return (
    <motion.div
      className="relative flex flex-col items-center select-none cursor-grab active:cursor-grabbing touch-none"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={onClick}
      animate={
        shakeTrigger > 0 && isSettling
          ? {
              rotate: [0, -11, 11, -8, 7, -4, 2, 0],
              y: [0, -8, 3, -5, 2, 0],
            }
          : { rotate: dragTilt, y: 0 }
      }
      transition={
        shakeTrigger > 0 && isSettling
          ? { duration: 0.72, ease: 'easeOut' }
          : { type: 'spring', stiffness: 320, damping: 22 }
      }
    >
      {/* Glass Sphere */}
      <div
        className={`relative ${globeSizeClass} rounded-full overflow-hidden shadow-[0_24px_55px_-14px_rgba(92,58,64,0.28),inset_0_0_24px_rgba(255,255,255,0.85)] border-[3px] border-white/85`}
        style={{
          background:
            'radial-gradient(circle at 50% 34%, #fdf9f5 0%, #f7e9ec 55%, #ebd9de 100%)',
        }}
      >
        {/* Subtle twinkling stars in upper sky */}
        <svg viewBox="0 0 300 300" className="absolute inset-0 w-full h-full pointer-events-none">
          <g fill="#d5a6b1" opacity="0.65">
            <circle cx="72" cy="70" r="1.5" />
            <circle cx="115" cy="48" r="1.2" />
            <circle cx="188" cy="54" r="1.6" />
            <circle cx="232" cy="84" r="1.3" />
            <circle cx="90" cy="112" r="1.1" />
            <circle cx="215" cy="118" r="1.4" />
          </g>

          {/* Snow Floor Mound inside globe */}
          <path
            d="M0 226 Q75 210 150 218 Q225 226 300 214 L300 300 L0 300 Z"
            fill="#ffffff"
          />
          <path
            d="M0 242 Q85 232 155 240 Q230 248 300 236 L300 300 L0 300 Z"
            fill="#f5eff1"
          />

          {/* Vintage Street Lamppost (Left) */}
          <g transform="translate(46, 118)">
            <rect x="8" y="20" width="4" height="86" rx="2" fill="#3a2f32" />
            <rect x="4" y="100" width="12" height="7" rx="2" fill="#3a2f32" />
            <path d="M2 20 L18 20 L15 6 L5 6 Z" fill="#ffe794" />
            <path d="M0 7 L20 7 L10 0 Z" fill="#3a2f32" />
            {/* Warm lantern glow */}
            <circle cx="10" cy="14" r="22" fill="#ffd966" opacity="0.28" />
          </g>

          {/* Christmas Tree (Right) */}
          <g transform="translate(206, 124)">
            <rect x="20" y="76" width="8" height="18" rx="2" fill="#7c523c" />
            <polygon points="24,14 4,48 44,48" fill="#5e8762" />
            <polygon points="24,30 1,66 47,66" fill="#4f7653" />
            <polygon points="24,46 -3,82 51,82" fill="#426546" />
            {/* Tree snow tips */}
            <path d="M24 14 L18 25 Q24 28 30 25 Z" fill="#ffffff" opacity="0.9" />
            {/* Gold star */}
            <polygon points="24,3 26.5,9.5 33,9.5 27.8,13.5 29.8,20 24,16 18.2,20 20.2,13.5 15,9.5 21.5,9.5" fill="#eab354" />
            {/* Ornaments */}
            <circle cx="19" cy="40" r="2.4" fill="#d13251" />
            <circle cx="30" cy="56" r="2.4" fill="#f3c669" />
            <circle cx="16" cy="68" r="2.5" fill="#d13251" />
            <circle cx="33" cy="73" r="2.2" fill="#ffffff" />
          </g>
        </svg>

        {/* Mini Couple Standing in Center */}
        <div className="absolute bottom-[17%] left-1/2 -translate-x-1/2 flex items-end justify-center gap-0.5 pointer-events-none">
          <BoyCharacter mood="idle" className="w-[54px] h-[82px] sm:w-[62px] sm:h-[94px]" />
          <GirlCharacter mood="idle" className="w-[54px] h-[82px] sm:w-[62px] sm:h-[94px]" />
        </div>

        {/* Emerging Message Inside Upper Dome */}
        <motion.div
          className="absolute inset-x-4 top-[14%] flex flex-col items-center text-center pointer-events-none z-10"
          initial={false}
          animate={{
            opacity: revealed ? 1 : 0,
            y: revealed ? 0 : 8,
            scale: revealed ? 1 : 0.96,
          }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
        >
          <span className="font-serif italic text-[15px] sm:text-[17px] text-[#7a5b5f] tracking-wide">
            Merry Christmas,
          </span>
          <span className="font-serif font-semibold text-[30px] sm:text-[34px] leading-tight text-[#2c2220] drop-shadow-[0_1px_6px_rgba(255,255,255,0.95)]">
            {toName}
          </span>
        </motion.div>

        {/* Real-time Swirling Snowflakes Canvas */}
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
        />

        {/* Glass Specular Reflections & Rim Gloss */}
        <svg viewBox="0 0 300 300" className="absolute inset-0 w-full h-full pointer-events-none z-30">
          <path
            d="M46 112 C56 62 96 34 146 28"
            stroke="rgba(255,255,255,0.75)"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M36 140 C37 132 39 125 41 119"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="150" cy="278" rx="95" ry="14" fill="rgba(255,255,255,0.22)" />
        </svg>
      </div>

      {/* Warm Rosewood / Cream Pedestal Base */}
      <div className={`relative -mt-5 z-10 flex flex-col items-center ${baseWidthClass}`}>
        {/* Top Collar Ring */}
        <div className="w-[82%] h-3.5 rounded-full bg-gradient-to-b from-[#d8c1ba] to-[#b5948d] border border-[#96746c]/50 shadow-sm" />
        {/* Trapezoid Wooden Base */}
        <div
          className="w-full h-11 sm:h-12 -mt-1 rounded-b-xl rounded-t-md flex items-center justify-center shadow-[0_14px_26px_-8px_rgba(74,45,45,0.34)] border-b-[3px] border-[#6b4844]"
          style={{
            background: 'linear-gradient(180deg, #b88b84 0%, #9b6b64 55%, #84554f 100%)',
            clipPath: 'polygon(7% 0%, 93% 0%, 100% 100%, 0% 100%)',
          }}
        >
          {/* Brass/Cream Nameplate Plaque */}
          <div className="px-3.5 py-0.5 rounded-[4px] bg-gradient-to-b from-[#f6ebe0] to-[#e4d0bd] border border-[#9f7f67]/60 shadow-inner">
            <span className="block font-serif text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#5e4439] font-semibold">
              {toName} &amp; {fromName}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
