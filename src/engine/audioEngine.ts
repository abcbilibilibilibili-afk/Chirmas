interface Note {
  f: number; // frequency Hz (0 = rest)
  b: number; // duration in beats
}

// Public-domain classic melodies
const CAROLS: Array<{ bpm: number; notes: Note[] }> = [
  // We Wish You a Merry Christmas
  {
    bpm: 132,
    notes: [
      { f: 392, b: 1 }, { f: 523.25, b: 1 }, { f: 523.25, b: 0.5 }, { f: 587.33, b: 0.5 }, { f: 523.25, b: 0.5 }, { f: 493.88, b: 0.5 },
      { f: 440, b: 1 }, { f: 440, b: 1 }, { f: 440, b: 1 },
      { f: 587.33, b: 1 }, { f: 587.33, b: 0.5 }, { f: 659.25, b: 0.5 }, { f: 587.33, b: 0.5 }, { f: 523.25, b: 0.5 },
      { f: 493.88, b: 1 }, { f: 392, b: 1 }, { f: 392, b: 1 },
      { f: 659.25, b: 1 }, { f: 659.25, b: 0.5 }, { f: 698.46, b: 0.5 }, { f: 659.25, b: 0.5 }, { f: 587.33, b: 0.5 },
      { f: 523.25, b: 1 }, { f: 440, b: 1 }, { f: 392, b: 0.5 }, { f: 392, b: 0.5 },
      { f: 440, b: 1 }, { f: 587.33, b: 1 }, { f: 493.88, b: 1 }, { f: 523.25, b: 2 },
    ],
  },
  // Silent Night
  {
    bpm: 88,
    notes: [
      { f: 392, b: 1.5 }, { f: 440, b: 0.5 }, { f: 392, b: 1 }, { f: 329.63, b: 3 },
      { f: 392, b: 1.5 }, { f: 440, b: 0.5 }, { f: 392, b: 1 }, { f: 329.63, b: 3 },
      { f: 587.33, b: 2 }, { f: 587.33, b: 1 }, { f: 493.88, b: 3 },
      { f: 523.25, b: 2 }, { f: 523.25, b: 1 }, { f: 392, b: 3 },
      { f: 440, b: 2 }, { f: 440, b: 1 }, { f: 523.25, b: 1.5 }, { f: 493.88, b: 0.5 }, { f: 440, b: 1 },
      { f: 392, b: 1.5 }, { f: 440, b: 0.5 }, { f: 392, b: 1 }, { f: 329.63, b: 3 },
    ],
  },
  // Jingle Bells chorus
  {
    bpm: 138,
    notes: [
      { f: 659.25, b: 1 }, { f: 659.25, b: 1 }, { f: 659.25, b: 2 },
      { f: 659.25, b: 1 }, { f: 659.25, b: 1 }, { f: 659.25, b: 2 },
      { f: 659.25, b: 1 }, { f: 783.99, b: 1 }, { f: 523.25, b: 1.5 }, { f: 587.33, b: 0.5 }, { f: 659.25, b: 3 },
      { f: 698.46, b: 1 }, { f: 698.46, b: 1 }, { f: 698.46, b: 1.5 }, { f: 698.46, b: 0.5 },
      { f: 698.46, b: 1 }, { f: 659.25, b: 1 }, { f: 659.25, b: 1 }, { f: 659.25, b: 0.5 }, { f: 659.25, b: 0.5 },
      { f: 659.25, b: 1 }, { f: 587.33, b: 1 }, { f: 587.33, b: 1 }, { f: 659.25, b: 1 }, { f: 587.33, b: 2 }, { f: 783.99, b: 2 },
    ],
  },
  // Deck the Halls (opening)
  {
    bpm: 136,
    notes: [
      { f: 783.99, b: 1.5 }, { f: 698.46, b: 0.5 }, { f: 659.25, b: 1 }, { f: 587.33, b: 1 },
      { f: 523.25, b: 1 }, { f: 587.33, b: 1 }, { f: 659.25, b: 1 }, { f: 523.25, b: 1 },
      { f: 587.33, b: 0.5 }, { f: 659.25, b: 0.5 }, { f: 698.46, b: 0.5 }, { f: 587.33, b: 0.5 },
      { f: 659.25, b: 1.5 }, { f: 587.33, b: 0.5 }, { f: 523.25, b: 1 }, { f: 493.88, b: 1 }, { f: 523.25, b: 2 },
    ],
  },
  // O Christmas Tree
  {
    bpm: 112,
    notes: [
      { f: 392, b: 1 }, { f: 523.25, b: 0.75 }, { f: 523.25, b: 0.25 }, { f: 523.25, b: 1 }, { f: 587.33, b: 1 },
      { f: 659.25, b: 0.75 }, { f: 659.25, b: 0.25 }, { f: 659.25, b: 1.5 }, { f: 659.25, b: 0.5 },
      { f: 587.33, b: 0.5 }, { f: 659.25, b: 0.5 }, { f: 698.46, b: 1 }, { f: 493.88, b: 1 }, { f: 587.33, b: 1 }, { f: 523.25, b: 2 },
    ],
  },
];

// Festive pentatonic Lunar New Year melody
const SPRING_TUNE: { bpm: number; notes: Note[] } = {
  bpm: 124,
  notes: [
    { f: 523.25, b: 1 }, { f: 659.25, b: 1 }, { f: 783.99, b: 1 }, { f: 659.25, b: 1 },
    { f: 880, b: 1 }, { f: 783.99, b: 0.5 }, { f: 659.25, b: 0.5 }, { f: 587.33, b: 2 },
    { f: 523.25, b: 1 }, { f: 587.33, b: 1 }, { f: 659.25, b: 1 }, { f: 783.99, b: 1 },
    { f: 1046.5, b: 1.5 }, { f: 880, b: 0.5 }, { f: 783.99, b: 2 },
  ],
};

export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private playing = false;
  private springMode = false;
  private sfxEnabled = true;
  private timer = 0;
  private carolIdx = 0;
  private noteIdx = 0;

  private ensureContext(): AudioContext | null {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => undefined);
      }
      return this.ctx;
    }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.28;
    this.master.connect(this.ctx.destination);
    return this.ctx;
  }

  isPlaying(): boolean {
    return this.playing;
  }

  setSfxEnabled(on: boolean): void {
    this.sfxEnabled = on;
  }

  setSpringMode(on: boolean): void {
    this.springMode = on;
    this.noteIdx = 0;
  }

  start(): void {
    this.ensureContext();
    if (this.playing) return;
    this.playing = true;
    this.scheduleNext();
  }

  stop(): void {
    this.playing = false;
    if (this.timer) {
      window.clearTimeout(this.timer);
      this.timer = 0;
    }
  }

  toggle(): boolean {
    if (this.playing) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  private scheduleNext(): void {
    if (!this.playing) return;
    const seq = this.springMode ? SPRING_TUNE : CAROLS[this.carolIdx];
    const note = seq.notes[this.noteIdx];
    const secPerBeat = 60 / seq.bpm;
    const dur = note.b * secPerBeat;

    if (note.f > 0) {
      this.playMusicBoxNote(note.f, dur * 1.4, this.springMode);
      if (this.noteIdx % 4 === 0) {
        this.playPadNote(note.f * 0.5, dur * 3.4);
      }
    }

    this.noteIdx++;
    if (this.noteIdx >= seq.notes.length) {
      this.noteIdx = 0;
      if (!this.springMode) {
        this.carolIdx = (this.carolIdx + 1) % CAROLS.length;
      }
    }

    this.timer = window.setTimeout(() => this.scheduleNext(), Math.max(90, dur * 1000));
  }

  private playMusicBoxNote(freq: number, dur: number, bright = false): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = bright ? 'triangle' : 'sine';
    overtone.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    overtone.frequency.setValueAtTime(freq * 2, now);

    const oGain = ctx.createGain();
    oGain.gain.setValueAtTime(bright ? 0.14 : 0.08, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.28, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.28, dur));

    osc.connect(gain);
    overtone.connect(oGain);
    oGain.connect(gain);
    gain.connect(this.master);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + dur + 0.05);
    overtone.stop(now + dur + 0.05);
  }

  private playPadNote(freq: number, dur: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.09, now + 0.2);
    g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + dur + 0.08);
  }

  playChime(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, i) => {
      window.setTimeout(() => this.playMusicBoxNote(f, 0.9, true), i * 70);
    });
  }

  playUnwrap(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((f, i) => {
      window.setTimeout(() => this.playMusicBoxNote(f, 0.75, true), i * 55);
    });
  }

  playPop(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.08);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  playFireworkPop(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ctx;
    if (!ctx || !this.master || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.18);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.2);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900 + Math.random() * 400, now);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    noise.connect(filter);
    filter.connect(g);
    g.connect(this.master);
    noise.start(now);
  }

  playFirecracker(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;
    for (let i = 0; i < 8; i++) {
      window.setTimeout(() => {
        if (!this.ctx || !this.master) return;
        const now = this.ctx.currentTime;
        const len = Math.floor(this.ctx.sampleRate * 0.06);
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const ch = buf.getChannelData(0);
        for (let k = 0; k < len; k++) ch[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1200 + Math.random() * 1400;
        const g = this.ctx.createGain();
        g.gain.value = 0.25;
        src.connect(bp);
        bp.connect(g);
        g.connect(this.master);
        src.start(now);
      }, i * 68 + Math.random() * 35);
    }
  }

  playGong(): void {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.master) return;
    const now = ctx.currentTime;
    [130.81, 196.0, 261.63].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(idx === 0 ? 0.28 : 0.1, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 2.2);
      osc.connect(g);
      g.connect(this.master!);
      osc.start(now);
      osc.stop(now + 2.3);
    });
  }
}
