import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundEngine {
  private audio: AudioManager;
  private bgmLoaded = false;
  private bgmPlaying = false;
  private bgmEnabled = true;
  private noiseBuffer: AudioBuffer | null = null;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.85,
      muteStorageKey: 'stickman_battle_muted',
      defaultSfxMinGapMs: 28,
    });
  }

  async init(): Promise<void> {
    try {
      const res = await this.audio.load({
        bgm: 'assets/audio/dojo_theme.mp3',
      });
      this.bgmLoaded = res.loaded.includes('bgm');
    } catch {
      this.bgmLoaded = false;
    }
  }

  unlock(): void {
    this.audio.unlock();
    if (this.bgmEnabled && this.bgmLoaded && !this.bgmPlaying && !this.audio.isMuted()) {
      this.startBgm();
    }
  }

  startBgm(): void {
    if (!this.bgmLoaded || !this.bgmEnabled) return;
    this.audio.unlock();
    this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 350 });
    this.bgmPlaying = true;
  }

  stopBgm(): void {
    this.audio.stopBgm(250);
    this.bgmPlaying = false;
  }

  toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    if (!muted && this.bgmEnabled && this.bgmLoaded && !this.bgmPlaying) {
      this.startBgm();
    }
    return muted;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  private getCtxAndOut(): { ctx: AudioContext; out: GainNode } | null {
    if (this.audio.isMuted()) return null;
    const ctx = this.audio.context;
    const out = this.audio.sfxGain;
    if (!ctx || !out || ctx.state === 'suspended') return null;
    return { ctx, out };
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = Math.floor(ctx.sampleRate * 0.6);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
    return buf;
  }

  playUiClick(): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(780, now + 0.045);
    g.gain.setValueAtTime(0.16, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  playWhoosh(heavy = false): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const dur = heavy ? 0.22 : 0.12;

    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = heavy ? 2.2 : 1.6;
    filter.frequency.setValueAtTime(heavy ? 320 : 650, now);
    filter.frequency.exponentialRampToValueAtTime(heavy ? 1150 : 1800, now + dur * 0.45);
    filter.frequency.exponentialRampToValueAtTime(260, now + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(heavy ? 0.30 : 0.19, now + dur * 0.28);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter).connect(g).connect(out);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  playJump(): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.12);
    g.gain.setValueAtTime(0.15, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  playLand(): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.09);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.11);
  }

  playDodge(): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(2800, now + 0.14);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    src.connect(filter).connect(g).connect(out);
    src.start(now);
    src.stop(now + 0.17);
  }

  playBlock(): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;

    // Crisp metallic/wooden guard parry clang
    for (const freq of [340, 580, 920]) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + 0.11);
      g.gain.setValueAtTime(0.13, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g).connect(out);
      osc.start(now);
      osc.stop(now + 0.13);
    }
  }

  playHit(heavy = false): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;

    // Low punch body thump
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = heavy ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(heavy ? 180 : 230, now);
    osc.frequency.exponentialRampToValueAtTime(heavy ? 36 : 58, now + (heavy ? 0.19 : 0.11));
    g.gain.setValueAtTime(heavy ? 0.44 : 0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.21 : 0.12));
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + (heavy ? 0.22 : 0.13));

    // Crisp slap transient
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = heavy ? 1100 : 1650;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(heavy ? 0.36 : 0.22, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.14 : 0.08));
    noise.connect(filter).connect(ng).connect(out);
    noise.start(now);
    noise.stop(now + 0.16);
  }

  playTornadoLaunch(): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;

    // Rising wind-up whoosh + harmonic swell
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.36);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(500, now);
    lp.frequency.exponentialRampToValueAtTime(2400, now + 0.35);
    g.gain.setValueAtTime(0.01, now);
    g.gain.linearRampToValueAtTime(0.24, now + 0.18);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(lp).connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.5);

    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 3;
    bp.frequency.setValueAtTime(400, now);
    bp.frequency.exponentialRampToValueAtTime(2200, now + 0.32);
    bp.frequency.exponentialRampToValueAtTime(600, now + 0.52);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.01, now);
    ng.gain.linearRampToValueAtTime(0.32, now + 0.25);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.54);
    noise.connect(bp).connect(ng).connect(out);
    noise.start(now);
    noise.stop(now + 0.56);
  }

  playTornadoImpact(isKO = false): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const dur = isKO ? 0.65 : 0.36;

    // Deep echoing sub-bass boom
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(150, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + dur);
    sg.gain.setValueAtTime(isKO ? 0.62 : 0.46, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + dur);
    sub.connect(sg).connect(out);
    sub.start(now);
    sub.stop(now + dur + 0.02);

    // Metallic ring resonance
    for (const freq of [310, 495, 790]) {
      const m = ctx.createOscillator();
      const mg = ctx.createGain();
      m.type = 'square';
      m.frequency.setValueAtTime(freq, now);
      m.frequency.exponentialRampToValueAtTime(freq * 0.65, now + dur * 0.8);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1400;
      mg.gain.setValueAtTime(isKO ? 0.14 : 0.09, now);
      mg.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.85);
      m.connect(lp).connect(mg).connect(out);
      m.start(now);
      m.stop(now + dur);
    }

    // Impact crack noise
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.45, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    noise.connect(ng).connect(out);
    noise.start(now);
    noise.stop(now + 0.26);
  }

  playWallCrash(): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;

    // Massive wooden/metallic wall smash
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(125, now);
    sub.frequency.exponentialRampToValueAtTime(24, now + 0.45);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 320;
    sg.gain.setValueAtTime(0.58, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    sub.connect(lp).connect(sg).connect(out);
    sub.start(now);
    sub.stop(now + 0.5);

    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(750, now);
    bp.frequency.exponentialRampToValueAtTime(180, now + 0.35);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.52, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
    noise.connect(bp).connect(ng).connect(out);
    noise.start(now);
    noise.stop(now + 0.38);
  }

  playRoundBell(): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;

    for (const [freq, amp] of [
      [587.3, 0.2],
      [1174.6, 0.12],
      [1760, 0.07],
    ] as const) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(amp, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      osc.connect(g).connect(out);
      osc.start(now);
      osc.stop(now + 0.75);
    }
  }

  playChargeReady(): void {
    const nodes = this.getCtxAndOut();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(480, now);
    osc.frequency.exponentialRampToValueAtTime(860, now + 0.08);
    g.gain.setValueAtTime(0.14, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.1);
  }
}
