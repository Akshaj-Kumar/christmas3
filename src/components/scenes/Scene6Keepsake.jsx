import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Download, Heart, RotateCcw } from 'lucide-react';
import { SnowGlobe } from '../Illustrations';
import { soundEngine } from '../../utils/soundEngine';

function downloadSnowGlobeKeepsake(toName, fromName) {
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d');

  // Cream backdrop
  const bg = ctx.createRadialGradient(500, 420, 80, 500, 640, 780);
  bg.addColorStop(0, '#fdfaf6');
  bg.addColorStop(1, '#eee4da');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1000, 1280);

  // Subtle card border
  ctx.strokeStyle = '#e0d2c7';
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, 916, 1196);

  // Top script label
  ctx.fillStyle = '#c86d7c';
  ctx.font = 'italic 36px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`a snow globe from ${fromName}`, 500, 145);

  // Snow globe sphere
  const cx = 500;
  const cy = 460;
  const r = 240;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  const sky = ctx.createRadialGradient(cx, cy - 60, 20, cx, cy, r);
  sky.addColorStop(0, '#fdf9f5');
  sky.addColorStop(0.65, '#f7e9ec');
  sky.addColorStop(1, '#ebd9de');
  ctx.fillStyle = sky;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  // Snow ground
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + 125);
  ctx.quadraticCurveTo(cx, cy + 95, cx + r, cy + 125);
  ctx.lineTo(cx + r, cy + r);
  ctx.lineTo(cx - r, cy + r);
  ctx.closePath();
  ctx.fill();

  // Lamppost (left)
  ctx.fillStyle = '#3a2f32';
  ctx.fillRect(cx - 145, cy + 10, 8, 125);
  ctx.fillStyle = '#ffe794';
  ctx.fillRect(cx - 152, cy - 12, 22, 24);

  // Christmas tree (right)
  ctx.fillStyle = '#4f7653';
  ctx.beginPath();
  ctx.moveTo(cx + 125, cy - 35);
  ctx.lineTo(cx + 80, cy + 120);
  ctx.lineTo(cx + 170, cy + 120);
  ctx.closePath();
  ctx.fill();

  // Couple silhouettes in festive colors
  // Boy
  ctx.fillStyle = '#c32944';
  ctx.fillRect(cx - 52, cy + 52, 42, 62);
  ctx.fillStyle = '#fce1d2';
  ctx.beginPath();
  ctx.arc(cx - 31, cy + 32, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4d3228';
  ctx.beginPath();
  ctx.arc(cx - 31, cy + 24, 21, Math.PI, 0);
  ctx.fill();

  // Girl
  ctx.fillStyle = '#e57a8d';
  ctx.fillRect(cx + 8, cy + 54, 40, 58);
  ctx.fillStyle = '#fce1d2';
  ctx.beginPath();
  ctx.arc(cx + 28, cy + 34, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f0a8b8';
  ctx.beginPath();
  ctx.arc(cx + 28, cy + 25, 21, Math.PI, 0);
  ctx.fill();

  // Snowflakes
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 65; i++) {
    const sx = cx + (Math.sin(i * 19.3) * 0.85) * r;
    const sy = cy + (Math.cos(i * 7.7) * 0.85) * r;
    ctx.beginPath();
    ctx.arc(sx, sy, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  // Name inside globe
  ctx.fillStyle = '#7a5b5f';
  ctx.font = 'italic 28px Georgia, serif';
  ctx.fillText('Merry Christmas,', cx, cy - 115);
  ctx.fillStyle = '#2c2220';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText(toName, cx, cy - 62);

  ctx.restore();

  // Globe rim
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Pedestal base
  ctx.fillStyle = '#9b6b64';
  ctx.beginPath();
  ctx.moveTo(cx - 145, cy + r - 18);
  ctx.lineTo(cx + 145, cy + r - 18);
  ctx.lineTo(cx + 170, cy + r + 52);
  ctx.lineTo(cx - 170, cy + r + 52);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f6ebe0';
  ctx.fillRect(cx - 88, cy + r + 4, 176, 30);
  ctx.fillStyle = '#5e4439';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(`${toName.toUpperCase()} & ${fromName.toUpperCase()}`, cx, cy + r + 25);

  // Bottom title
  ctx.fillStyle = '#2c2220';
  ctx.font = 'bold 62px Georgia, serif';
  ctx.fillText(`Merry Christmas, ${toName}`, 500, 895);

  ctx.fillStyle = '#c86d7c';
  ctx.font = 'italic 42px Georgia, serif';
  ctx.fillText(`love, ${fromName}`, 500, 965);

  ctx.fillStyle = '#9b8b84';
  ctx.font = '22px sans-serif';
  ctx.fillText('A little winter keepsake • 2026', 500, 1140);

  const link = document.createElement('a');
  link.download = `merry-christmas-${toName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export default function Scene6Keepsake({ toName, fromName, onReplay }) {
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [loveSent, setLoveSent] = useState(false);

  const handleSave = () => {
    soundEngine.playSnowSettleReveal();
    downloadSnowGlobeKeepsake(toName, fromName);
  };

  const handleSendLove = () => {
    soundEngine.playLoveBurst();
    setLoveSent(true);
    confetti({
      particleCount: 55,
      spread: 80,
      origin: { y: 0.65 },
      colors: ['#a81d3a', '#f2c4ce', '#ffffff', '#eab354'],
      disableForReducedMotion: true,
    });
  };

  const handleShake = () => {
    soundEngine.playSnowGlobeShake();
    setShakeTrigger((c) => c + 1);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto px-5 py-6 text-center select-none">
      {/* Top rose cursive label */}
      <motion.p
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-script text-[22px] sm:text-[24px] text-[#c86d7c] mb-4"
      >
        a snow globe to keep
      </motion.p>

      {/* Keepsake Snow Globe */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65 }}
        className="mb-6"
      >
        <SnowGlobe
          shakeTrigger={shakeTrigger}
          isSettling={false}
          revealed={true}
          toName={toName}
          fromName={fromName}
          onClick={handleShake}
          size="sm"
        />
      </motion.div>

      {/* Greeting & Signature */}
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="font-serif font-semibold text-[34px] sm:text-[40px] leading-tight text-[#2c2220]"
      >
        Merry Christmas, {toName}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="font-script text-[28px] sm:text-[32px] text-[#c86d7c] mt-0.5 mb-5"
      >
        love, {fromName}
      </motion.p>

      {/* Action Buttons (00:23 - 00:25) */}
      <div className="flex flex-col items-center gap-2.5 w-full max-w-[260px]">
        <motion.button
          type="button"
          onClick={handleSave}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#a81d3a] hover:bg-[#8d152e] text-white text-[14px] font-medium shadow-[0_10px_24px_-6px_rgba(168,29,58,0.45)] transition-colors"
        >
          <Download className="w-4 h-4" />
          Save this snow globe
        </motion.button>

        <motion.button
          type="button"
          onClick={handleSendLove}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white/75 hover:bg-white text-[#5d4b46] border border-[#dcd0c7] text-[14px] font-medium transition-colors"
        >
          <Heart className={`w-4 h-4 ${loveSent ? 'fill-[#a81d3a] text-[#a81d3a]' : 'text-[#c86d7c]'}`} />
          {loveSent ? 'Love sent!' : 'Send your love back'}
        </motion.button>
      </div>

      <AnimatePresence>
        {loveSent && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-3 font-script text-[21px] text-[#a81d3a]"
          >
            Sending warm hugs to {fromName} ♥
          </motion.p>
        )}
      </AnimatePresence>

      {/* Replay button */}
      <button
        type="button"
        onClick={onReplay}
        className="mt-5 inline-flex items-center gap-1.5 text-[12px] text-[#8b7a74] hover:text-[#2c2220] transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Shake again from start
      </button>
    </div>
  );
}
