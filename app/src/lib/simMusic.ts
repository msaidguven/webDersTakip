'use client';

// Tüm simülasyonlarda ortak hafif Web Audio API ortam müziği ve ses efektleri.
// Harici ses dosyası gerektirmez; SimulationModal kapandığında otomatik durur.

const MELODY_HZ = [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 293.66];
const BASS_HZ = [130.81, 130.81, 164.81, 164.81, 174.61, 174.61, 196.0, 146.83];

export class SimAudioPlayer {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private step = 0;
  private running = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  private playTone(freq: number, dur: number, vol: number, type: OscillatorType = 'triangle') {
    const c = this.ensureContext();
    if (!c) return;
    const now = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.ensureContext();
    const tick = () => {
      if (!this.running) return;
      const idx = this.step % MELODY_HZ.length;
      this.playTone(MELODY_HZ[idx], 0.48, 0.04, 'triangle');
      if (idx % 2 === 0) this.playTone(BASS_HZ[idx], 0.85, 0.028, 'sine');
      this.step++;
    };
    tick();
    this.timer = window.setInterval(tick, 560);
  }

  stop() {
    this.running = false;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  destroy() {
    this.stop();
    if (this.ctx) {
      void this.ctx.close().catch(() => undefined);
      this.ctx = null;
    }
  }

  playSfx(kind: 'success' | 'snap') {
    if (kind === 'snap') {
      this.playTone(660, 0.08, 0.04, 'sine');
      return;
    }
    this.playTone(523.25, 0.14, 0.06, 'triangle');
    window.setTimeout(() => this.playTone(659.25, 0.18, 0.06, 'triangle'), 90);
    window.setTimeout(() => this.playTone(783.99, 0.28, 0.06, 'triangle'), 180);
  }
}
