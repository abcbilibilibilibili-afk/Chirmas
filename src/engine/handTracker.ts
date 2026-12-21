export interface HandCallbacks {
  onMove: (normX: number, normY: number) => void;
  onSpin: (deltaRad: number) => void;
  onWave: () => void;
  onBurst: (normX: number, normY: number) => void;
  onDwellOpen: (normX: number, normY: number) => void;
  onStatus: (status: 'active' | 'denied' | 'unavailable' | 'stopped') => void;
}

/**
 * Lightweight 100% on-device webcam motion centroid tracker.
 * Runs purely in memory via Canvas frame differencing; zero network calls.
 */
export class HandTracker {
  private video: HTMLVideoElement;
  private starEl: HTMLElement;
  private liveEl: HTMLElement;
  private cb: HandCallbacks;
  private stream: MediaStream | null = null;
  private off: HTMLCanvasElement;
  private octx: CanvasRenderingContext2D;
  private prev: Uint8ClampedArray | null = null;
  private raf = 0;
  private running = false;
  private smoothX = 0.5;
  private smoothY = 0.5;
  private prevSmoothX = 0.5;
  private waveFlipCount = 0;
  private lastWaveDir = 0;
  private waveWindowStart = 0;
  private lastBurst = 0;
  private dwellStart = 0;
  private lastDwellOpen = 0;

  constructor(video: HTMLVideoElement, starEl: HTMLElement, liveEl: HTMLElement, cb: HandCallbacks) {
    this.video = video;
    this.starEl = starEl;
    this.liveEl = liveEl;
    this.cb = cb;
    this.off = document.createElement('canvas');
    this.off.width = 64;
    this.off.height = 48;
    const ctx = this.off.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Could not initialize tracker context');
    this.octx = ctx;
  }

  async start(): Promise<boolean> {
    if (!navigator.mediaDevices?.getUserMedia) {
      this.cb.onStatus('unavailable');
      return false;
    }
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 320 }, height: { ideal: 240 }, facingMode: 'user' },
        audio: false,
      });
      this.video.srcObject = this.stream;
      await this.video.play();
      this.running = true;
      this.prev = null;
      this.liveEl.classList.add('active');
      this.starEl.classList.add('active');
      this.cb.onStatus('active');
      this.loop();
      return true;
    } catch {
      this.cb.onStatus('denied');
      return false;
    }
  }

  stop(): void {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (this.stream) {
      this.stream.getTracks().forEach((tr) => tr.stop());
      this.stream = null;
    }
    this.video.srcObject = null;
    this.prev = null;
    this.liveEl.classList.remove('active');
    this.starEl.classList.remove('active');
    this.cb.onStatus('stopped');
  }

  isRunning(): boolean {
    return this.running;
  }

  private loop = (): void => {
    if (!this.running) return;
    this.processFrame();
    this.raf = requestAnimationFrame(this.loop);
  };

  private processFrame(): void {
    if (this.video.readyState < 2) return;
    const w = this.off.width;
    const h = this.off.height;
    this.octx.drawImage(this.video, 0, 0, w, h);
    const frame = this.octx.getImageData(0, 0, w, h).data;

    if (!this.prev) {
      this.prev = new Uint8ClampedArray(frame);
      return;
    }

    let sumX = 0;
    let sumY = 0;
    let weightSum = 0;

    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        const idx = (y * w + x) * 4;
        const diff =
          Math.abs(frame[idx] - this.prev[idx]) +
          Math.abs(frame[idx + 1] - this.prev[idx + 1]) +
          Math.abs(frame[idx + 2] - this.prev[idx + 2]);
        if (diff > 68) {
          const wt = diff;
          // Mirror X so moving right hand moves star right on screen
          sumX += (1 - x / w) * wt;
          sumY += (y / h) * wt;
          weightSum += wt;
        }
      }
    }

    this.prev.set(frame);
    const now = performance.now();
    const energy = weightSum / ((w * h) / 4);

    if (energy > 6.5 && weightSum > 0) {
      const targetX = sumX / weightSum;
      const targetY = sumY / weightSum;
      this.prevSmoothX = this.smoothX;
      this.smoothX += (targetX - this.smoothX) * 0.28;
      this.smoothY += (targetY - this.smoothY) * 0.28;

      this.starEl.style.left = `${this.smoothX * window.innerWidth}px`;
      this.starEl.style.top = `${this.smoothY * window.innerHeight}px`;
      this.cb.onMove(this.smoothX, this.smoothY);

      const dx = this.smoothX - this.prevSmoothX;
      if (Math.abs(dx) > 0.008) {
        this.cb.onSpin(dx * 5.2);
        const dir = dx > 0 ? 1 : -1;
        if (dir !== this.lastWaveDir) {
          if (now - this.waveWindowStart > 950) {
            this.waveFlipCount = 0;
            this.waveWindowStart = now;
          }
          this.waveFlipCount++;
          this.lastWaveDir = dir;
          if (this.waveFlipCount >= 4) {
            this.waveFlipCount = 0;
            this.cb.onWave();
          }
        }
      }

      if (energy > 42 && now - this.lastBurst > 1200) {
        this.lastBurst = now;
        this.cb.onBurst(this.smoothX, this.smoothY);
      }
      this.dwellStart = now;
    } else {
      if (now - this.dwellStart > 900 && now - this.lastDwellOpen > 2600) {
        this.lastDwellOpen = now;
        this.cb.onDwellOpen(this.smoothX, this.smoothY);
      }
    }
  }
}
