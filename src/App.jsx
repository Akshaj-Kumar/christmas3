import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Volume2, VolumeX } from 'lucide-react';
import AmbientSnow from './components/AmbientSnow';
import Scene1SnowGlobe from './components/scenes/Scene1SnowGlobe';
import Scene2Mistletoe from './components/scenes/Scene2Mistletoe';
import Scene3HungWithLove from './components/scenes/Scene3HungWithLove';
import Scene4Baubles from './components/scenes/Scene4Baubles';
import Scene5Letter from './components/scenes/Scene5Letter';
import Scene6Keepsake from './components/scenes/Scene6Keepsake';
import PersonalizeModal from './components/PersonalizeModal';
import { soundEngine } from './utils/soundEngine';

const DEFAULT_WISHES = [
  'More slow mornings with the two of us',
  'A year as wonderful as what is now',
  'Cozy nights, warm laughs & quiet magic',
  'Every tomorrow spent close to you',
];

const DEFAULT_LETTER = [
  "This time next year I hope you'll look back on this winter and remember how warm everything felt even on the coldest nights.",
  'Thank you for the slow Sunday mornings, the winter walks, and for making every ordinary day feel like a little celebration.',
  "I can't wait for all the Christmases still to come. I love you more than all the fairy lights in the world.",
];

export default function App() {
  const initialNames = useMemo(() => {
    if (typeof window === 'undefined') return { to: 'Emma', from: 'James' };
    const params = new URLSearchParams(window.location.search);
    return {
      to: params.get('to')?.trim() || 'Emma',
      from: params.get('from')?.trim() || 'James',
    };
  }, []);

  const [sceneIndex, setSceneIndex] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showPersonalize, setShowPersonalize] = useState(false);

  const [config, setConfig] = useState({
    toName: initialNames.to,
    fromName: initialNames.from,
    wishes: DEFAULT_WISHES,
    letterParagraphs: DEFAULT_LETTER,
  });

  const handleToggleAudio = () => {
    const mutedNow = soundEngine.toggleMute();
    setIsMuted(mutedNow);
  };

  const goNext = () => {
    setSceneIndex((prev) => Math.min(5, prev + 1));
  };

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
    setSceneIndex(0);
  };

  return (
    <div className="relative min-h-screen w-full paper-backdrop flex flex-col justify-between overflow-x-hidden">
      <AmbientSnow />

      {/* Top Subtle Controls */}
      <header className="relative z-30 flex items-center justify-between px-4 sm:px-7 pt-4 sm:pt-5">
        <button
          type="button"
          onClick={() => setShowPersonalize(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#dfd4ca] bg-white/60 hover:bg-white/95 backdrop-blur-sm text-[12px] text-[#786862] hover:text-[#2c2220] transition-all shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#c86d7c]" />
          <span>Personalize</span>
        </button>

        <button
          type="button"
          onClick={handleToggleAudio}
          aria-label={isMuted ? 'Unmute festive music' : 'Mute festive music'}
          title={isMuted ? 'Turn music on' : 'Mute music'}
          className="w-10 h-10 rounded-full border border-[#dfd4ca] bg-white/70 hover:bg-white backdrop-blur-sm flex items-center justify-center text-[#5c4c47] hover:text-[#a81d3a] transition-all shadow-sm"
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </header>

      {/* Main Centered Scene Stage */}
      <main className="relative z-20 flex-1 flex items-center justify-center py-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${sceneIndex}-${replayKey}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: 'easeInOut' }}
            className="w-full"
          >
            {sceneIndex === 0 && (
              <Scene1SnowGlobe
                toName={config.toName}
                fromName={config.fromName}
                onNext={goNext}
              />
            )}
            {sceneIndex === 1 && <Scene2Mistletoe onNext={goNext} />}
            {sceneIndex === 2 && (
              <Scene3HungWithLove wishes={config.wishes} onNext={goNext} />
            )}
            {sceneIndex === 3 && <Scene4Baubles onNext={goNext} />}
            {sceneIndex === 4 && (
              <Scene5Letter
                toName={config.toName}
                fromName={config.fromName}
                letterParagraphs={config.letterParagraphs}
                onNext={goNext}
              />
            )}
            {sceneIndex === 5 && (
              <Scene6Keepsake
                toName={config.toName}
                fromName={config.fromName}
                onReplay={handleReplay}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Subtle Bottom Progress Dots */}
      <footer className="relative z-30 pb-5 pt-1 flex items-center justify-center gap-2">
        {[0, 1, 2, 3, 4, 5].map((idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setSceneIndex(idx)}
            aria-label={`Go to step ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              sceneIndex === idx
                ? 'w-5 bg-[#a81d3a]'
                : 'w-1.5 bg-[#d4c5bc] hover:bg-[#b89f96]'
            }`}
          />
        ))}
      </footer>

      <PersonalizeModal
        isOpen={showPersonalize}
        onClose={() => setShowPersonalize(false)}
        config={config}
        onSave={setConfig}
      />
    </div>
  );
}
