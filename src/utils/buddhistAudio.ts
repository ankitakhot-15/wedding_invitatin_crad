// Gentle Web Audio API Buddhist Bamboo Flute & Singing Bowl Synthesizer
// plus safe custom audio URL playback. Starts strictly on user interaction.

class BuddhistAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private droneOscs: OscillatorNode[] = [];
  private htmlAudio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private volume = 0.55;
  private mode: 'buddhist-flute-synth' | 'custom-url' = 'buddhist-flute-synth';
  private customUrl = '';
  private stepIdx = 0;

  // Peaceful pentatonic meditation melody in C major / D Dorian warmth (Hz)
  private readonly melodyNotes = [
    523.25, // C5
    587.33, // D5
    659.25, // E5
    783.99, // G5
    659.25, // E5
    587.33, // D5
    523.25, // C5
    440.0,  // A4
    523.25, // C5
    659.25, // E5
    587.33, // D5
    523.25, // C5
    392.0,  // G4
    440.0,  // A4
    523.25, // C5
    0,      // gentle rest
  ];

  private resolvedCustomUrl = '';

  public configure(opts: {
    mode: 'buddhist-flute-synth' | 'custom-url';
    customUrl?: string;
    volume?: number;
  }) {
    const prevMode = this.mode;
    const prevUrl = this.customUrl;
    this.mode = opts.mode;
    this.customUrl = (opts.customUrl || '').trim();
    this.resolvedCustomUrl =
      this.customUrl && typeof window !== 'undefined'
        ? new URL(this.customUrl, window.location.origin).href
        : this.customUrl;

    if (typeof opts.volume === 'number') {
      this.volume = Math.max(0.05, Math.min(1, opts.volume));
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.volume * 0.35, this.ctx.currentTime, 0.25);
      }
      if (this.htmlAudio) {
        this.htmlAudio.volume = this.volume;
      }
    }

    if (this.mode === 'custom-url' && this.customUrl && typeof Audio !== 'undefined') {
      if (!this.htmlAudio || this.htmlAudio.src !== this.resolvedCustomUrl) {
        if (this.htmlAudio) {
          this.htmlAudio.pause();
        }
        const audio = new Audio(this.customUrl);
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = this.volume;
        this.htmlAudio = audio;
      }
    }

    if (this.isPlaying && (prevMode !== this.mode || prevUrl !== this.customUrl)) {
      this.stop();
      this.start();
    }
  }

  public start(resetToBeginning = false): boolean {
    if (this.isPlaying && !resetToBeginning) return true;

    if (this.mode === 'custom-url' && this.customUrl) {
      try {
        const targetHref =
          typeof window !== 'undefined'
            ? new URL(this.customUrl, window.location.origin).href
            : this.customUrl;

        if (!this.htmlAudio || this.htmlAudio.src !== targetHref) {
          if (this.htmlAudio) {
            this.htmlAudio.pause();
          }
          const audio = new Audio(this.customUrl);
          audio.loop = true;
          audio.preload = 'auto';
          this.htmlAudio = audio;
        }

        if (resetToBeginning) {
          this.htmlAudio.currentTime = 0;
        }
        this.htmlAudio.loop = true;
        this.htmlAudio.volume = this.volume;

        const playPromise = this.htmlAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Only fallback if element truly errored and wasn't explicitly stopped
            if (this.isPlaying && this.htmlAudio?.error) {
              this.startSynth();
            }
          });
        }
        this.isPlaying = true;
        return true;
      } catch {
        return this.startSynth();
      }
    }

    return this.startSynth();
  }

  private startSynth(): boolean {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      const master = this.ctx.createGain();
      master.gain.setValueAtTime(0.001, this.ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(
        Math.max(0.01, this.volume * 0.32),
        this.ctx.currentTime + 1.2
      );
      master.connect(this.ctx.destination);
      this.masterGain = master;

      // Soft tanpura/meditation drone (C3 + G3)
      const createDrone = (freq: number, gainLevel: number) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        g.gain.value = gainLevel;
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start();
        this.droneOscs.push(osc);
      };

      createDrone(130.81, 0.14); // C3
      createDrone(196.0, 0.08);  // G3

      this.isPlaying = true;
      this.playNextPhrase();
      this.timerId = window.setInterval(() => {
        this.playNextPhrase();
      }, 1500);

      return true;
    } catch {
      return false;
    }
  }

  private playNextPhrase() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const freq = this.melodyNotes[this.stepIdx % this.melodyNotes.length];
    this.stepIdx += 1;

    if (freq > 0) {
      this.triggerFluteNote(freq, now, 1.38);
    }
    // Every 4 steps, strike a gentle singing bowl chime
    if (this.stepIdx % 4 === 1) {
      this.triggerSingingBowl(261.63, now);
    }
  }

  private triggerFluteNote(freq: number, startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const vibrato = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    vibrato.frequency.value = 4.5;
    vibratoGain.gain.value = 2.6;
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1150, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.18, startTime + 0.35);
    env.gain.exponentialRampToValueAtTime(0.11, startTime + duration * 0.75);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    vibrato.start(startTime);
    osc.stop(startTime + duration + 0.05);
    vibrato.stop(startTime + duration + 0.05);
  }

  private triggerSingingBowl(freq: number, startTime: number) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2.756, startTime);

    const hGain = this.ctx.createGain();
    hGain.gain.value = 0.25;

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.11, startTime + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + 3.2);

    osc.connect(env);
    harmonic.connect(hGain);
    hGain.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + 3.25);
    harmonic.stop(startTime + 3.25);
  }

  public stop(resetToBeginning = false) {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.droneOscs.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    this.droneOscs = [];
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {
        // ignore
      }
      this.masterGain = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      if (resetToBeginning) {
        try {
          this.htmlAudio.currentTime = 0;
        } catch {
          // ignore if metadata not loaded yet
        }
      }
    }
  }

  public getIsPlaying() {
    return this.isPlaying;
  }
}

export const buddhistAudio = new BuddhistAudioEngine();
