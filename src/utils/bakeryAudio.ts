import type { QuizMode } from '../data/quizData';

/**
 * Pure Web Audio API cozy bakery music & tiny sound effects engine.
 * Zero external audio files required — loads instantly and works offline.
 * Starts muted by default until the visitor taps the sound toggle.
 */
class BakeryAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private enabled = false;
  private mode: QuizMode = 'cozy';
  private nightMode = false;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setMode(nextMode: QuizMode): void {
    if (this.mode === nextMode) return;
    this.mode = nextMode;
    if (this.enabled) {
      this.stopLoop();
      this.stepIndex = 0;
      this.startLoop();
    }
  }

  public setNightMode(isNight: boolean): void {
    if (this.nightMode === isNight) return;
    this.nightMode = isNight;
    if (this.enabled) {
      this.stopLoop();
      this.stepIndex = 0;
      this.startLoop();
    }
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return this.enabled;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    if (this.enabled) {
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(this.nightMode ? 0.36 : 0.45, now + 0.4);
      this.stepIndex = 0;
      this.startLoop();
      this.playPop();
    } else {
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      this.stopLoop();
    }
    return this.enabled;
  }

  private startLoop(): void {
    this.stopLoop();
    const tick = () => {
      if (!this.enabled) return;
      if (this.mode === 'chaotic') {
        this.playChaoticStep(this.stepIndex);
      } else if (this.nightMode) {
        this.playLullabyStep(this.stepIndex);
      } else {
        this.playCozyStep(this.stepIndex);
      }
      this.stepIndex = (this.stepIndex + 1) % 32;
    };
    tick();
    const stepMs = this.mode === 'chaotic' ? (this.nightMode ? 290 : 245) : this.nightMode ? 620 : 420;
    this.musicTimer = window.setInterval(tick, stepMs);
  }

  private stopLoop(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  /** Soft filtered tone resembling a warm music box / celesta key */
  private playNote(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0,
    filterHz = 1800
  ): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime + delay;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterHz, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  /** Warm rainy-day café progression: Fmaj7 -> Dm7 -> Bbmaj7 -> C7 */
  private playCozyStep(step: number): void {
    const chords = [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [116.54, 174.61, 220.0, 293.66], // Bbmaj7
      [130.81, 196.0, 233.08, 293.66], // C9-ish warm
    ];
    const melodies = [
      523.25, 0, 440.0, 523.25, 659.25, 0, 587.33, 523.25,
      440.0, 0, 523.25, 440.0, 392.0, 0, 349.23, 0,
      466.16, 0, 440.0, 392.0, 440.0, 0, 523.25, 0,
      587.33, 0, 523.25, 440.0, 392.0, 0, 349.23, 0,
    ];

    const chordIdx = Math.floor(step / 8);
    const beatInBar = step % 8;

    // Gentle warm chord pad on downbeat of each bar
    if (beatInBar === 0) {
      chords[chordIdx].forEach((hz, i) => {
        this.playNote(hz, 2.9, 0.045, 'triangle', i * 0.06, 950);
      });
    }

    // Soft lilting music-box melody
    const note = melodies[step];
    if (note > 0) {
      this.playNote(note, 0.85, 0.075, 'sine', 0, 2200);
      // Faint octave sparkle
      this.playNote(note * 2, 0.4, 0.018, 'sine', 0.01, 2600);
    }
  }

  /** Dreamy, slow bedtime music-box lullaby: Cmaj7 -> Am7 -> Fmaj7 -> G6 */
  private playLullabyStep(step: number): void {
    const pads = [
      [130.81, 196.0, 246.94], // Cmaj7 soft open voicing
      [110.0, 164.81, 196.0],  // Am7
      [174.61, 220.0, 261.63], // Fmaj7
      [196.0, 246.94, 293.66], // G
    ];
    const lullaby = [
      392.0, 0, 493.88, 0, 523.25, 0, 493.88, 0,
      440.0, 0, 392.0, 0, 329.63, 0, 0, 0,
      349.23, 0, 440.0, 0, 523.25, 0, 440.0, 0,
      392.0, 0, 329.63, 0, 293.66, 0, 0, 0,
    ];

    const chordIdx = Math.floor(step / 8);
    const beatInBar = step % 8;

    // Warm velvety rocking pad at the start of each bar
    if (beatInBar === 0) {
      pads[chordIdx].forEach((hz, i) => {
        this.playNote(hz, 4.4, 0.032, 'sine', i * 0.14, 720);
      });
    }

    // Tender filtered music-box chime
    const note = lullaby[step];
    if (note > 0) {
      this.playNote(note, 1.85, 0.058, 'sine', 0, 1350);
      // Whisper-soft upper harmonic shimmer
      this.playNote(note * 2, 0.9, 0.011, 'sine', 0.03, 1700);
    }
  }

  /** Playful, bouncy café romp: C -> A7 -> Dm7 -> G7 */
  private playChaoticStep(step: number): void {
    const bass = [130.81, 110.0, 146.83, 98.0];
    const plucks = [
      523.25, 659.25, 783.99, 0, 659.25, 587.33, 523.25, 0,
      554.37, 0, 659.25, 880.0, 659.25, 0, 554.37, 0,
      587.33, 698.46, 880.0, 0, 783.99, 698.46, 587.33, 0,
      783.99, 659.25, 587.33, 493.88, 523.25, 0, 659.25, 0,
    ];

    const chordIdx = Math.floor(step / 8);
    const beatInBar = step % 8;

    // Bouncy oom-pah bass
    if (beatInBar === 0 || beatInBar === 4) {
      const f = beatInBar === 0 ? bass[chordIdx] : bass[chordIdx] * 1.5;
      this.playNote(f, 0.28, 0.09, 'triangle', 0, 700);
    }

    // Playful marimba plucks
    const note = plucks[step];
    if (note > 0) {
      this.playNote(note, 0.24, 0.07, 'sine', 0, 2600);
    }
  }

  /** Soft cookie pop for button presses & answer picks */
  public playPop(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.07);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  /** Light bouncy boing for tapping hero desserts */
  public playBounce(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(490, now + 0.09);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.18);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  /** Sparkling fairy-chime burst for tossing sprinkles */
  public playSprinkle(): void {
    if (!this.enabled) return;
    this.ensureContext();
    const notes = [880, 1046.5, 1318.5, 1568, 1760];
    notes.forEach((hz, idx) => {
      this.playNote(hz, 0.28, 0.055, 'sine', idx * 0.035, 3600);
    });
  }

  /** Crisp gentle biscuit crunch when taking a bite */
  public playCrunch(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    // Tiny filtered white noise burst
    const bufferSize = Math.floor(ctx.sampleRate * 0.11);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1650, now);
    filter.Q.setValueAtTime(1.1, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start(now);

    // Subtle second nibble snap
    this.playNote(210, 0.06, 0.09, 'triangle', 0.03, 900);
  }

  /** Cheerful bakery oven bell "Ding!" */
  public playOvenDing(): void {
    if (!this.enabled) return;
    this.ensureContext();
    this.playNote(1318.5, 1.3, 0.16, 'sine', 0, 4000);
    this.playNote(2637, 0.85, 0.055, 'sine', 0, 4800);
    this.playNote(1975.5, 0.65, 0.04, 'sine', 0.015, 4200);
  }

  /** Cozy trembling soft purr when tapping Suntoup the chef kitty */
  public playPurr(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    const isNight = this.nightMode;
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(isNight ? 68 : 76, now);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(isNight ? 18 : 22, now);
    lfoGain.gain.setValueAtTime(isNight ? 0.045 : 0.06, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isNight ? 200 : 240, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(isNight ? 0.085 : 0.11, now + 0.1);
    gain.gain.linearRampToValueAtTime(isNight ? 0.07 : 0.09, now + 0.45);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);

    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    lfo.start(now);
    osc.stop(now + 0.75);
    lfo.stop(now + 0.75);

    // Tiny happy "mew!" (or soft sleepy yawn-mew at night)
    this.playNote(isNight ? 520 : 680, isNight ? 0.22 : 0.14, isNight ? 0.03 : 0.045, 'sine', 0.18, isNight ? 1200 : 2000);
  }

  /** Soft wooden spoon batter swirl sound for the mini-game */
  public playStir(step = 0): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const baseFreq = 220 + (step % 6) * 28;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.38, now + 0.09);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  /** Warm victorious bakery arpeggio when pulling a Golden Cookie */
  public playGoldenWin(): void {
    if (!this.enabled) return;
    this.ensureContext();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((hz, idx) => {
      this.playNote(hz, 0.55, 0.085, 'sine', idx * 0.075, 3400);
    });
  }
}

export const bakeryAudio = new BakeryAudioEngine();
