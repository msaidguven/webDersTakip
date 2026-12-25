import type { SceneTransitionType } from './types';

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Plays a lightweight synthesized Web Audio API transition sound effect
 * (anime/short whoosh, slide swoosh, zoom sweep, pop/sparkle) with zero external assets.
 */
export function playSceneTransitionSfx(
  transition: SceneTransitionType,
  volume = 0.55
): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const master = Math.max(0.05, Math.min(1, volume)) * 0.24;

  try {
    if (transition === 'slide-left') {
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, 0.24);
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.Q.setValueAtTime(1.8, now);
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.14);
      filter.frequency.exponentialRampToValueAtTime(680, now + 0.24);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(master * 0.9, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.25);
      return;
    }

    if (transition === 'zoom-through') {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.16);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.26);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(master * 0.65, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.29);

      const ping = ctx.createOscillator();
      ping.type = 'sine';
      ping.frequency.setValueAtTime(1046.5, now + 0.08);
      ping.frequency.exponentialRampToValueAtTime(1568, now + 0.2);

      const pGain = ctx.createGain();
      pGain.gain.setValueAtTime(0.001, now + 0.08);
      pGain.gain.linearRampToValueAtTime(master * 0.35, now + 0.11);
      pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      ping.connect(pGain);
      pGain.connect(ctx.destination);
      ping.start(now + 0.08);
      ping.stop(now + 0.31);
      return;
    }

    if (transition === 'wipe-up') {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.16);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(master * 0.7, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);
      return;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.2);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.2, now);
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1350, now + 0.16);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(master * 0.55, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.21);
  } catch {
    // Web Audio errors are non-fatal for preview playback
  }
}

export type ShortEventSfxKind = 'impact' | 'pop' | 'tick' | 'victory';

/**
 * Plays a short synthesized anime event cue (impact thump, rising pop, soft wood tick,
 * victory chime). Pass `pitchMul` (e.g. 1.0, 1.12, 1.25...) for ascending stair/step notes.
 */
export function playShortEventSfx(
  kind: ShortEventSfxKind,
  volume = 0.5,
  pitchMul = 1
): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime;
  const master = Math.max(0.05, Math.min(1, volume)) * 0.24;
  const p = Math.max(0.5, Math.min(2.2, pitchMul));

  try {
    if (kind === 'impact') {
      // Layered stamp punch: low body thump + crisp short paper/slap transient
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(195 * p, now);
      osc.frequency.exponentialRampToValueAtTime(46, now + 0.19);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(master * 1.25, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);

      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, 0.09);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1800, now);
      filter.frequency.exponentialRampToValueAtTime(320, now + 0.09);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(master * 0.55, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.1);
      return;
    }

    if (kind === 'pop') {
      // Warm bubbly pop with subtle harmonic overtone
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(410 * p, now);
      osc.frequency.exponentialRampToValueAtTime(860 * p, now + 0.075);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(master * 0.6, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);

      const overtone = ctx.createOscillator();
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(820 * p, now);
      overtone.frequency.exponentialRampToValueAtTime(1320 * p, now + 0.06);
      const oGain = ctx.createGain();
      oGain.gain.setValueAtTime(0.001, now);
      oGain.gain.linearRampToValueAtTime(master * 0.16, now + 0.008);
      oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      overtone.connect(oGain);
      oGain.connect(ctx.destination);
      overtone.start(now);
      overtone.stop(now + 0.09);
      return;
    }

    if (kind === 'tick') {
      // Soft wooden countdown click (warmer than square beep)
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1180 * p, now);
      osc.frequency.exponentialRampToValueAtTime(520 * p, now + 0.045);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(master * 0.42, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
      return;
    }

    // 'victory': bright sparkling anime chime (C6 -> E6 -> G6 -> C7)
    const notes = [1046.5, 1318.51, 1567.98, 2093.0];
    notes.forEach((freq, idx) => {
      const t = now + idx * 0.065;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * p, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(master * 0.45, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.34);
    });
  } catch {
    // non-fatal
  }
}

// --- Lightweight procedural upbeat BGM loop for 9:16 Shorts (zero external assets) ---
let bgmTimerId: number | null = null;
let bgmMasterGain: GainNode | null = null;
let bgmStep = 0;

const BGM_CHORD_ROOTS = [261.63, 293.66, 329.63, 261.63]; // C - Dm - Em - C feel
const BGM_ARP = [
  [523.25, 659.25, 783.99, 659.25],
  [587.33, 698.46, 880.0, 698.46],
  [659.25, 783.99, 987.77, 783.99],
  [523.25, 659.25, 783.99, 1046.5],
];

/**
 * Starts a gentle, upbeat marimba/pluck background loop sized for short educational videos.
 * Designed to sit softly beneath voiceover narration (~8-12% level).
 */
export function startShortBgmLoop(volume = 0.09): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (!bgmMasterGain) {
    bgmMasterGain = ctx.createGain();
    bgmMasterGain.gain.setValueAtTime(Math.max(0.01, Math.min(0.25, volume)), ctx.currentTime);
    bgmMasterGain.connect(ctx.destination);
  } else {
    bgmMasterGain.gain.setTargetAtTime(Math.max(0.01, Math.min(0.25, volume)), ctx.currentTime, 0.08);
  }

  if (bgmTimerId !== null) return;

  const tickMs = 230; // ~130 BPM eighth-note groove
  bgmTimerId = window.setInterval(() => {
    const activeCtx = getAudioContext();
    if (!activeCtx || activeCtx.state !== 'running' || !bgmMasterGain) return;
    const now = activeCtx.currentTime;
    const bar = Math.floor(bgmStep / 8) % BGM_CHORD_ROOTS.length;
    const beat = bgmStep % 8;

    try {
      // Soft bass pulse on beats 0 and 4
      if (beat === 0 || beat === 4) {
        const bass = activeCtx.createOscillator();
        bass.type = 'sine';
        bass.frequency.setValueAtTime(BGM_CHORD_ROOTS[bar] * 0.5, now);
        const bGain = activeCtx.createGain();
        bGain.gain.setValueAtTime(0.001, now);
        bGain.gain.linearRampToValueAtTime(0.45, now + 0.015);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        bass.connect(bGain);
        bGain.connect(bgmMasterGain);
        bass.start(now);
        bass.stop(now + 0.24);
      }

      // Light plucky marimba arpeggio on alternating steps
      if (beat % 2 === 0) {
        const noteFreq = BGM_ARP[bar][Math.floor(beat / 2)];
        const pluck = activeCtx.createOscillator();
        pluck.type = 'triangle';
        pluck.frequency.setValueAtTime(noteFreq, now);
        const pGain = activeCtx.createGain();
        pGain.gain.setValueAtTime(0.001, now);
        pGain.gain.linearRampToValueAtTime(0.22, now + 0.008);
        pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        pluck.connect(pGain);
        pGain.connect(bgmMasterGain);
        pluck.start(now);
        pluck.stop(now + 0.18);
      }

      // Very subtle hi-hat shaker on off-beats
      if (beat % 2 === 1) {
        const hat = activeCtx.createBufferSource();
        hat.buffer = createNoiseBuffer(activeCtx, 0.035);
        const hp = activeCtx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.setValueAtTime(6500, now);
        const hGain = activeCtx.createGain();
        hGain.gain.setValueAtTime(0.055, now);
        hGain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
        hat.connect(hp);
        hp.connect(hGain);
        hGain.connect(bgmMasterGain);
        hat.start(now);
        hat.stop(now + 0.04);
      }
    } catch {
      // non-fatal
    }

    bgmStep = (bgmStep + 1) % (BGM_CHORD_ROOTS.length * 8);
  }, tickMs);
}

/** Smoothly updates the live BGM volume (e.g. ducking or mute). */
export function setShortBgmVolume(volume: number): void {
  if (!bgmMasterGain || !sharedAudioCtx) return;
  try {
    bgmMasterGain.gain.setTargetAtTime(Math.max(0, Math.min(0.25, volume)), sharedAudioCtx.currentTime, 0.08);
  } catch {
    // non-fatal
  }
}

/** Stops the procedural BGM loop and releases the interval timer. */
export function stopShortBgmLoop(): void {
  if (bgmTimerId !== null) {
    window.clearInterval(bgmTimerId);
    bgmTimerId = null;
  }
  if (bgmMasterGain && sharedAudioCtx) {
    try {
      bgmMasterGain.gain.setTargetAtTime(0.0001, sharedAudioCtx.currentTime, 0.04);
    } catch {
      // non-fatal
    }
  }
}
