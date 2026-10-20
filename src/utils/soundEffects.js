/**
 * Web Audio API Emergency Siren and Alert Sounds
 * Synthesizes authentic audible alert siren without requiring external audio files.
 */

class SoundController {
  constructor() {
    this.audioCtx = null;
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  /**
   * Plays a professional, high-fidelity campus emergency siren.
   * Uses warm dual-oscillators (triangle + sine harmonics) and smooth filtering
   * for an authentic university public address system tone without harsh buzzing.
   */
  playEmergencySiren() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      // Master output filter to soften high frequencies and add warm resonance
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, now);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.32, now + 0.1);
      masterGain.gain.setValueAtTime(0.32, now + 2.4);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 2.8);

      masterGain.connect(filter);
      filter.connect(ctx.destination);

      // --- Oscillator 1: Primary warm carrier (Triangle wave) ---
      const osc1 = ctx.createOscillator();
      osc1.type = 'triangle';

      // --- Oscillator 2: Harmonics body (Sine wave) ---
      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';

      // Modern Campus Hi-Lo / Sweep Pattern (550Hz -> 850Hz smooth rising and falling cadence)
      const freqs = [
        { t: 0.0, f1: 580, f2: 870 },
        { t: 0.45, f1: 880, f2: 1320 },
        { t: 0.9, f1: 580, f2: 870 },
        { t: 1.35, f1: 880, f2: 1320 },
        { t: 1.8, f1: 580, f2: 870 },
        { t: 2.25, f1: 880, f2: 1320 },
        { t: 2.7, f1: 520, f2: 780 }
      ];

      freqs.forEach(({ t, f1, f2 }) => {
        osc1.frequency.linearRampToValueAtTime(f1, now + t);
        osc2.frequency.linearRampToValueAtTime(f2, now + t);
      });

      // Individual gain stages
      const gain1 = ctx.createGain();
      gain1.gain.value = 0.75;
      osc1.connect(gain1);
      gain1.connect(masterGain);

      const gain2 = ctx.createGain();
      gain2.gain.value = 0.25;
      osc2.connect(gain2);
      gain2.connect(masterGain);

      osc1.start(now);
      osc2.start(now);

      osc1.stop(now + 2.85);
      osc2.stop(now + 2.85);
    } catch (err) {
      console.warn('Emergency siren sound could not be played:', err);
    }
  }

  /**
   * Plays a shorter 1.0s preview of the modern siren for quick UI testing
   */
  playSirenPreview() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.3, now + 0.05);
      masterGain.gain.setValueAtTime(0.3, now + 0.9);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

      masterGain.connect(filter);
      filter.connect(ctx.destination);

      const osc1 = ctx.createOscillator();
      osc1.type = 'triangle';
      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';

      osc1.frequency.setValueAtTime(600, now);
      osc1.frequency.linearRampToValueAtTime(880, now + 0.45);
      osc1.frequency.linearRampToValueAtTime(600, now + 0.9);

      osc2.frequency.setValueAtTime(900, now);
      osc2.frequency.linearRampToValueAtTime(1320, now + 0.45);
      osc2.frequency.linearRampToValueAtTime(900, now + 0.9);

      const gain1 = ctx.createGain();
      gain1.gain.value = 0.75;
      osc1.connect(gain1);
      gain1.connect(masterGain);

      const gain2 = ctx.createGain();
      gain2.gain.value = 0.25;
      osc2.connect(gain2);
      gain2.connect(masterGain);

      osc1.start(now);
      osc2.start(now);

      osc1.stop(now + 1.15);
      osc2.stop(now + 1.15);
    } catch (err) {
      console.warn('Siren preview error:', err);
    }
  }

  /**
   * General university notification chime
   */
  playNotificationChime() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startTime = now + idx * 0.12;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.linearRampToValueAtTime(0.25, startTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startTime);
        osc.stop(startTime + 0.55);
      });
    } catch (err) {
      console.warn('Notification chime error:', err);
    }
  }
}

export const soundEffects = new SoundController();
