import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';
import type { WorldId } from './types';

export type SfxName =
  | 'jump'
  | 'land'
  | 'slide'
  | 'attack'
  | 'hit'
  | 'defeat'
  | 'shard'
  | 'hurt'
  | 'death'
  | 'portalUnlock'
  | 'portalEnter'
  | 'bossRoar'
  | 'rockFall'
  | 'snowSlide'
  | 'gunWarn'
  | 'gunFire'
  | 'click'
  | 'victory';

export class RiftAudio {
  private mgr: AudioManager;
  private loaded = false;
  private currentWorld: WorldId | null = null;
  private lastSfxTime: Record<string, number> = {};

  constructor(opts: { bgmVolume: number; sfxVolume: number; muted: boolean }) {
    this.mgr = createAudio({
      bgmVolume: opts.bgmVolume,
      sfxVolume: opts.sfxVolume,
      muted: opts.muted,
      muteStorageKey: 'rift_runner_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.mgr.load({
        bgm_1: 'assets/audio/bgm_world1.mp3',
        bgm_2: 'assets/audio/bgm_world2.mp3',
        bgm_3: 'assets/audio/bgm_world3.mp3',
      });
    } catch {
      // Non-fatal if audio fails in headless browser
    }
  }

  public unlock(): void {
    try {
      this.mgr.unlock();
    } catch {
      // Safe no-op
    }
  }

  public playWorldBgm(world: WorldId): void {
    this.unlock();
    if (this.currentWorld === world) return;
    this.currentWorld = world;
    try {
      this.mgr.playBgm(`bgm_${world}`, { loop: true, volume: 0.85, fadeMs: 350 });
    } catch {
      // Safe no-op
    }
  }

  public stopBgm(): void {
    this.currentWorld = null;
    try {
      this.mgr.stopBgm();
    } catch {
      // Safe no-op
    }
  }

  public setMuted(muted: boolean): void {
    this.mgr.setMuted(muted);
  }

  public toggleMute(): boolean {
    return this.mgr.toggleMute();
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }

  public setBgmVolume(v: number): void {
    this.mgr.setBgmVolume(Math.max(0, Math.min(1, v)));
  }

  public setSfxVolume(v: number): void {
    this.mgr.setSfxVolume(Math.max(0, Math.min(1, v)));
  }

  public playSfx(name: SfxName): void {
    if (this.mgr.isMuted()) return;
    const nowMs = performance.now();
    const prev = this.lastSfxTime[name] || 0;
    if (nowMs - prev < 45) return;
    this.lastSfxTime[name] = nowMs;

    const ctx = this.mgr.context;
    const out = this.mgr.sfxGain;
    if (!ctx || !out || ctx.state === 'suspended') return;

    const t = ctx.currentTime;
    switch (name) {
      case 'jump':
        this.tone(ctx, out, 'triangle', 240, 560, 0.13, 0.24, t);
        break;
      case 'land':
        this.noise(ctx, out, 0.07, 420, 0.16, t);
        this.tone(ctx, out, 'sine', 120, 62, 0.07, 0.18, t);
        break;
      case 'slide':
        this.noise(ctx, out, 0.22, 1100, 0.18, t);
        this.tone(ctx, out, 'sawtooth', 210, 115, 0.18, 0.08, t);
        break;
      case 'attack':
        this.noise(ctx, out, 0.085, 3400, 0.3, t);
        this.tone(ctx, out, 'sawtooth', 980, 145, 0.095, 0.22, t);
        this.tone(ctx, out, 'triangle', 220, 65, 0.08, 0.2, t);
        break;
      case 'hit':
        this.tone(ctx, out, 'square', 280, 90, 0.11, 0.24, t);
        this.noise(ctx, out, 0.08, 900, 0.18, t);
        break;
      case 'defeat':
        this.tone(ctx, out, 'sawtooth', 320, 75, 0.24, 0.22, t);
        this.tone(ctx, out, 'triangle', 520, 140, 0.2, 0.14, t + 0.05);
        break;
      case 'shard':
        this.tone(ctx, out, 'sine', 660, 990, 0.11, 0.22, t);
        this.tone(ctx, out, 'triangle', 990, 1320, 0.16, 0.18, t + 0.07);
        break;
      case 'hurt':
        this.tone(ctx, out, 'sawtooth', 220, 85, 0.24, 0.28, t);
        this.noise(ctx, out, 0.14, 650, 0.2, t);
        break;
      case 'death':
        this.tone(ctx, out, 'sawtooth', 260, 70, 0.42, 0.28, t);
        this.tone(ctx, out, 'triangle', 180, 55, 0.48, 0.22, t + 0.12);
        break;
      case 'portalUnlock':
        this.tone(ctx, out, 'sine', 440, 660, 0.18, 0.2, t);
        this.tone(ctx, out, 'sine', 660, 880, 0.22, 0.2, t + 0.12);
        this.tone(ctx, out, 'triangle', 880, 1320, 0.34, 0.22, t + 0.24);
        break;
      case 'portalEnter':
        this.tone(ctx, out, 'sine', 380, 1180, 0.42, 0.24, t);
        this.tone(ctx, out, 'triangle', 520, 1560, 0.36, 0.16, t + 0.06);
        break;
      case 'bossRoar':
        this.tone(ctx, out, 'sawtooth', 120, 52, 0.55, 0.32, t);
        this.noise(ctx, out, 0.45, 500, 0.24, t);
        break;
      case 'rockFall':
        this.noise(ctx, out, 0.28, 360, 0.26, t);
        this.tone(ctx, out, 'sine', 110, 48, 0.25, 0.24, t);
        break;
      case 'snowSlide':
        this.noise(ctx, out, 0.48, 1300, 0.26, t);
        this.tone(ctx, out, 'sine', 160, 80, 0.38, 0.16, t);
        break;
      case 'gunWarn':
        this.tone(ctx, out, 'square', 880, 1120, 0.09, 0.15, t);
        break;
      case 'gunFire':
        this.noise(ctx, out, 0.12, 1800, 0.26, t);
        this.tone(ctx, out, 'sawtooth', 540, 130, 0.14, 0.24, t);
        break;
      case 'click':
        this.tone(ctx, out, 'triangle', 520, 680, 0.06, 0.14, t);
        break;
      case 'victory':
        this.tone(ctx, out, 'triangle', 523.25, 523.25, 0.14, 0.22, t);
        this.tone(ctx, out, 'triangle', 659.25, 659.25, 0.14, 0.22, t + 0.13);
        this.tone(ctx, out, 'triangle', 783.99, 783.99, 0.16, 0.22, t + 0.26);
        this.tone(ctx, out, 'triangle', 1046.5, 1046.5, 0.42, 0.26, t + 0.4);
        break;
    }
  }

  private tone(
    ctx: AudioContext,
    out: GainNode,
    type: OscillatorType,
    f0: number,
    f1: number,
    dur: number,
    vol: number,
    t0: number
  ): void {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t0);
    if (f0 !== f1) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(out);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  private noise(
    ctx: AudioContext,
    out: GainNode,
    dur: number,
    cutoffHz: number,
    vol: number,
    t0: number
  ): void {
    const length = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoffHz, t0);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(out);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  }

  public dispose(): void {
    this.mgr.dispose();
  }
}
