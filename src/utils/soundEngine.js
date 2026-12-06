// Web Audio API synthesizer for warm music-box "Jingle Bells" & tactile festive SFX

class FestiveSoundEngine {
  constructor() {
    this.ctx = null;
    this.musicPlaying = false;
    this.muted = false;
    this.musicTimer = null;
    this.noteIndex = 0;
  }

  getContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.25, delay = 0, volume = 0.05, type = 'sine') {
    if (this.muted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.03);
    } catch {
      // Ignore blocked audio contexts
    }
  }

  // Gentle music-box bell note (fundamental + soft 2nd harmonic)
  playMusicBoxNote(freq, duration = 0.45, volume = 0.028) {
    if (this.muted || !freq) return;
    this.playTone(freq, duration, 0, volume, 'sine');
    this.playTone(freq * 2, duration * 0.65, 0.005, volume * 0.28, 'triangle');
  }

  startMusic() {
    if (this.musicPlaying || this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;
    this.musicPlaying = true;

    // Gentle Jingle Bells chorus + verse melody in C major (music box register)
    // [freq, beatMultiplier]
    const E5 = 659.25;
    const G5 = 783.99;
    const C5 = 523.25;
    const D5 = 587.33;
    const F5 = 698.46;
    const A4 = 440.0;
    const B4 = 493.88;
    const G4 = 392.0;

    const melody = [
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5], [E5, 4],
      [F5, 1], [F5, 1], [F5, 1.5], [F5, 0.5],
      [F5, 1], [E5, 1], [E5, 1], [E5, 0.5], [E5, 0.5],
      [E5, 1], [D5, 1], [D5, 1], [E5, 1], [D5, 2], [G5, 2],

      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5], [E5, 4],
      [F5, 1], [F5, 1], [F5, 1.5], [F5, 0.5],
      [F5, 1], [E5, 1], [E5, 1], [E5, 0.5], [E5, 0.5],
      [G5, 1], [G5, 1], [F5, 1], [D5, 1], [C5, 4],
      [0, 1], [G4, 0.5], [A4, 0.5], [B4, 1], [C5, 1],
    ];

    const stepMs = 340;

    const tick = () => {
      if (!this.musicPlaying || this.muted) return;
      const [freq, beats] = melody[this.noteIndex % melody.length];
      if (freq > 0) {
        this.playMusicBoxNote(freq, Math.max(0.38, beats * 0.42), 0.025);
      }
      this.noteIndex = (this.noteIndex + 1) % melody.length;
      this.musicTimer = window.setTimeout(tick, beats * stepMs);
    };

    tick();
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
    return this.muted;
  }

  ensureStarted() {
    if (!this.muted && !this.musicPlaying) {
      this.startMusic();
    }
  }

  // Sleigh-bell shimmer when shaking the snow globe
  playSnowGlobeShake() {
    this.ensureStarted();
    const notes = [1046.5, 1318.51, 1567.98, 2093.0, 1760.0];
    notes.forEach((f, i) => {
      this.playTone(f, 0.16, i * 0.045, 0.026, 'sine');
    });
  }

  playSnowSettleReveal() {
    this.playTone(523.25, 0.4, 0, 0.04, 'sine');
    this.playTone(659.25, 0.45, 0.09, 0.04, 'sine');
    this.playTone(783.99, 0.55, 0.18, 0.045, 'sine');
    this.playTone(1046.5, 0.7, 0.27, 0.04, 'triangle');
  }

  playKissChime() {
    this.ensureStarted();
    this.playTone(587.33, 0.24, 0, 0.045, 'sine');
    this.playTone(783.99, 0.28, 0.08, 0.045, 'sine');
    this.playTone(987.77, 0.45, 0.16, 0.05, 'triangle');
  }

  playRudolphBoop() {
    this.playTone(440, 0.12, 0, 0.045, 'triangle');
    this.playTone(660, 0.18, 0.07, 0.05, 'sine');
  }

  playHeartFlip(index = 0) {
    this.ensureStarted();
    const scale = [523.25, 587.33, 659.25, 783.99];
    const base = scale[index % scale.length];
    this.playTone(base, 0.28, 0, 0.045, 'sine');
    this.playTone(base * 1.5, 0.34, 0.06, 0.028, 'triangle');
  }

  playBaubleOpen() {
    this.ensureStarted();
    this.playTone(783.99, 0.22, 0, 0.04, 'sine');
    this.playTone(1174.66, 0.35, 0.06, 0.035, 'triangle');
  }

  playEnvelopeOpen() {
    this.ensureStarted();
    this.playTone(523.25, 0.28, 0, 0.04, 'sine');
    this.playTone(659.25, 0.3, 0.08, 0.04, 'sine');
    this.playTone(783.99, 0.42, 0.16, 0.045, 'sine');
    this.playTone(987.77, 0.52, 0.24, 0.038, 'triangle');
  }

  playLoveBurst() {
    this.ensureStarted();
    [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, idx) => {
      this.playTone(f, 0.45, idx * 0.07, 0.04, 'sine');
    });
  }
}

export const soundEngine = new FestiveSoundEngine();
