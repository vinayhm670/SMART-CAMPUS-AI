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
   * Plays an authentic campus emergency alert siren warble (approx 2.2 seconds)
   */
  playEmergencySiren() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Sawtooth waveform gives a classic authoritative emergency siren timbre
      osc.type = 'sawtooth';

      // 3-cycle oscillating frequency ramp (600Hz -> 960Hz -> 600Hz)
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.linearRampToValueAtTime(960, now + 0.35);
      osc.frequency.linearRampToValueAtTime(620, now + 0.7);
      osc.frequency.linearRampToValueAtTime(960, now + 1.05);
      osc.frequency.linearRampToValueAtTime(620, now + 1.4);
      osc.frequency.linearRampToValueAtTime(960, now + 1.75);
      osc.frequency.linearRampToValueAtTime(500, now + 2.1);

      // Smooth volume envelope to avoid speaker pops
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 0.08);
      gain.gain.setValueAtTime(0.35, now + 1.85);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 2.25);
    } catch (err) {
      console.warn('Emergency siren sound could not be played:', err);
    }
  }

  /**
   * Plays a shorter 0.9s preview siren for the test button
   */
  playSirenPreview() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(650, now);
      osc.frequency.linearRampToValueAtTime(920, now + 0.3);
      osc.frequency.linearRampToValueAtTime(650, now + 0.6);
      osc.frequency.linearRampToValueAtTime(800, now + 0.85);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.3, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.95);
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
