import {
  CONSTANTS,
  type Difficulty,
  type FloatingText,
  type GameMode,
  type GameScreen,
  type GameStateSnapshot,
  type Particle,
} from './types';
import { Fighter, type FighterCallbacks } from './fighter';
import { CpuController } from './ai';
import { ArenaRenderer } from './renderer';
import { InputManager } from './input';
import { SoundEngine } from './sound';

export class StickmanBattleGame {
  private renderer: ArenaRenderer;
  private sound: SoundEngine;
  private input: InputManager;
  private cpu = new CpuController();

  private p1: Fighter;
  private p2: Fighter;

  private screen: GameScreen = 'title';
  private mode: GameMode = 'cpu';
  private difficulty: Difficulty = 'medium';
  private round = 1;
  private roundTimer: number = CONSTANTS.ROUND_TIME;
  private roundIntroTimer = 0;
  private roundEndDelay = 0;
  private waitingForCinematicKO = false;
  private paused = false;

  // Closing arena walls (subtle late-round pressure)
  private wallLeft: number = CONSTANTS.BASE_WALL_LEFT;
  private wallRight: number = CONSTANTS.BASE_WALL_RIGHT;
  private leftWallFlash = 0;
  private rightWallFlash = 0;

  // Effects, camera, hitstop, slow-mo
  private particles: Particle[] = [];
  private floatingTexts: FloatingText[] = [];
  private hitstopTimer = 0;
  private timeScale = 1;
  private targetTimeScale = 1;
  private shakeMag = 0;
  private shakeX = 0;
  private shakeY = 0;
  private impactFlashAlpha = 0;
  private cinematicBars = 0;
  private cameraX: number = CONSTANTS.WORLD_WIDTH * 0.5;
  private cameraZoom = 1;
  private elapsed = 0;

  private rafId = 0;
  private lastTs = 0;

  // Cached DOM references
  private elTitleOverlay!: HTMLElement;
  private elHud!: HTMLElement;
  private elMobileControls!: HTMLElement;
  private elBanner!: HTMLElement;
  private elResultOverlay!: HTMLElement;
  private elResultTitle!: HTMLElement;
  private elResultSub!: HTMLElement;
  private elResultNextBtn!: HTMLButtonElement;
  private elP1Hp!: HTMLElement;
  private elP2Hp!: HTMLElement;
  private elP1Energy!: HTMLElement;
  private elP2Energy!: HTMLElement;
  private elP1Name!: HTMLElement;
  private elP2Name!: HTMLElement;
  private elRoundLabel!: HTMLElement;
  private elTimer!: HTMLElement;
  private elP1Dots!: HTMLElement;
  private elP2Dots!: HTMLElement;
  private elMuteBtn!: HTMLButtonElement;
  private elPauseOverlay!: HTMLElement;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new ArenaRenderer(canvas);
    this.sound = new SoundEngine();

    this.p1 = new Fighter('p1', 'BLUE', 360, 1, '#1565f5', '#0c43a8', '#52a7ff');
    this.p2 = new Fighter('p2', 'CPU', 840, -1, '#e52535', '#9e1320', '#ff6470');

    this.input = new InputManager(
      () => this.mode,
      () => this.sound.unlock(),
      () => this.sound.playChargeReady()
    );

    this.bindDom();
    this.renderer.resize();
    window.addEventListener('resize', () => this.renderer.resize());

    void this.sound.init();
    this.registerWindowHandle();
  }

  private bindDom(): void {
    this.elTitleOverlay = document.getElementById('title-overlay')!;
    this.elHud = document.getElementById('hud')!;
    this.elMobileControls = document.getElementById('mobile-controls')!;
    this.elBanner = document.getElementById('center-banner')!;
    this.elResultOverlay = document.getElementById('result-overlay')!;
    this.elResultTitle = document.getElementById('result-title')!;
    this.elResultSub = document.getElementById('result-sub')!;
    this.elResultNextBtn = document.getElementById('btn-result-primary') as HTMLButtonElement;
    this.elP1Hp = document.getElementById('p1-hp-fill')!;
    this.elP2Hp = document.getElementById('p2-hp-fill')!;
    this.elP1Energy = document.getElementById('p1-energy-fill')!;
    this.elP2Energy = document.getElementById('p2-energy-fill')!;
    this.elP1Name = document.getElementById('p1-name')!;
    this.elP2Name = document.getElementById('p2-name')!;
    this.elRoundLabel = document.getElementById('round-label')!;
    this.elTimer = document.getElementById('round-timer')!;
    this.elP1Dots = document.getElementById('p1-wins')!;
    this.elP2Dots = document.getElementById('p2-wins')!;
    this.elMuteBtn = document.getElementById('btn-mute') as HTMLButtonElement;
    this.elPauseOverlay = document.getElementById('pause-overlay')!;

    this.input.bindTouchButtons(this.elMobileControls);

    // Mode buttons on title screen
    const modeBtns = document.querySelectorAll<HTMLButtonElement>('[data-mode]');
    const diffRow = document.getElementById('difficulty-row')!;
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.sound.playUiClick();
        this.mode = (btn.dataset.mode as GameMode) ?? 'cpu';
        modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
        diffRow.classList.toggle('hidden', this.mode === '2p');
      });
    });

    // Difficulty buttons
    const diffBtns = document.querySelectorAll<HTMLButtonElement>('[data-diff]');
    diffBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sound.unlock();
        this.sound.playUiClick();
        this.difficulty = (btn.dataset.diff as Difficulty) ?? 'medium';
        diffBtns.forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    // Primary Start Fight button
    document.getElementById('btn-start')!.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playUiClick();
      this.startMatch(this.mode, this.difficulty);
    });

    // Result overlay actions
    this.elResultNextBtn.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playUiClick();
      if (this.screen === 'roundover') {
        this.startNextRound();
      } else {
        this.startMatch(this.mode, this.difficulty);
      }
    });

    document.getElementById('btn-result-menu')!.addEventListener('click', () => {
      this.sound.unlock();
      this.sound.playUiClick();
      this.returnToTitle();
    });

    // Utility buttons (Mute, Fullscreen, Pause) — desktop + mobile floating
    const handleMute = () => {
      this.sound.unlock();
      const muted = this.sound.toggleMute();
      this.elMuteBtn.textContent = muted ? 'MUTED' : 'SFX ON';
      this.elMuteBtn.setAttribute('aria-pressed', String(muted));
      const mobMute = document.getElementById('btn-mute-mob');
      if (mobMute) mobMute.textContent = muted ? 'OFF' : 'SFX';
    };

    const handleFullscreen = () => {
      this.sound.unlock();
      this.sound.playUiClick();
      void this.toggleFullscreen();
    };

    const handlePause = () => {
      this.sound.unlock();
      this.sound.playUiClick();
      if (this.screen === 'playing') {
        this.togglePause();
      }
    };

    this.elMuteBtn.addEventListener('click', handleMute);
    document.getElementById('btn-fullscreen')!.addEventListener('click', handleFullscreen);
    document.getElementById('btn-pause')!.addEventListener('click', handlePause);
    document.getElementById('btn-mute-mob')?.addEventListener('click', handleMute);
    document.getElementById('btn-fullscreen-mob')?.addEventListener('click', handleFullscreen);
    document.getElementById('btn-pause-mob')?.addEventListener('click', handlePause);

    document.getElementById('btn-resume')!.addEventListener('click', () => {
      this.sound.playUiClick();
      this.resume();
    });

    document.getElementById('btn-restart-pause')!.addEventListener('click', () => {
      this.sound.playUiClick();
      this.resume();
      this.startMatch(this.mode, this.difficulty);
    });

    document.getElementById('btn-menu-pause')!.addEventListener('click', () => {
      this.sound.playUiClick();
      this.resume();
      this.returnToTitle();
    });

    // Escape to pause/resume
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape' && this.screen === 'playing') {
        this.togglePause();
      }
    });
  }

  private async toggleFullscreen(): Promise<void> {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        const orient = screen.orientation as ScreenOrientation & {
          lock?: (o: string) => Promise<void>;
        };
        if (orient?.lock) {
          await orient.lock('landscape').catch(() => {});
        }
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen or orientation lock not supported in this context
    }
  }

  start(): void {
    this.lastTs = performance.now();
    const loop = (ts: number) => {
      const rawDt = Math.min(0.05, Math.max(0, (ts - this.lastTs) / 1000));
      this.lastTs = ts;
      if (!this.paused) {
        this.step(rawDt);
      }
      this.renderFrame();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  startMatch(mode: GameMode = this.mode, difficulty: Difficulty = this.difficulty): void {
    this.mode = mode;
    this.difficulty = difficulty;
    this.p1.wins = 0;
    this.p2.wins = 0;
    this.round = 1;

    this.elP1Name.textContent = mode === '2p' ? 'P1 BLUE' : 'YOU';
    this.elP2Name.textContent = mode === '2p' ? 'P2 RED' : `CPU (${difficulty.toUpperCase()})`;

    this.elTitleOverlay.classList.add('hidden');
    this.elResultOverlay.classList.add('hidden');
    this.elHud.classList.remove('hidden');
    document.getElementById('mobile-util-bar')?.classList.remove('hidden');
    this.elMobileControls.classList.toggle('hidden', mode === '2p');

    this.sound.startBgm();
    this.setupRound();
  }

  private startNextRound(): void {
    this.round += 1;
    this.elResultOverlay.classList.add('hidden');
    this.setupRound();
  }

  private setupRound(): void {
    this.screen = 'playing';
    this.roundTimer = CONSTANTS.ROUND_TIME;
    this.roundIntroTimer = 1.15;
    this.roundEndDelay = 0;
    this.waitingForCinematicKO = false;
    this.wallLeft = CONSTANTS.BASE_WALL_LEFT;
    this.wallRight = CONSTANTS.BASE_WALL_RIGHT;
    this.leftWallFlash = 0;
    this.rightWallFlash = 0;
    this.particles = [];
    this.floatingTexts = [];
    this.hitstopTimer = 0;
    this.timeScale = 1;
    this.targetTimeScale = 1;
    this.cinematicBars = 0;
    this.shakeMag = 0;
    this.impactFlashAlpha = 0;
    this.cameraX = CONSTANTS.WORLD_WIDTH * 0.5;
    this.cameraZoom = 1;

    this.p1.resetForRound(380, 1);
    this.p2.resetForRound(820, -1);
    this.cpu.reset();
    this.input.resetCharges();

    this.showBanner(`ROUND ${this.round}`);
    this.sound.playRoundBell();
    this.syncHud();
  }

  private returnToTitle(): void {
    this.screen = 'title';
    this.paused = false;
    this.elPauseOverlay.classList.add('hidden');
    this.elResultOverlay.classList.add('hidden');
    this.elHud.classList.add('hidden');
    document.getElementById('mobile-util-bar')?.classList.add('hidden');
    this.elMobileControls.classList.add('hidden');
    this.elBanner.classList.add('hidden');
    this.elTitleOverlay.classList.remove('hidden');
    this.p1.resetForRound(400, 1);
    this.p2.resetForRound(800, -1);
  }

  private showBanner(text: string): void {
    this.elBanner.textContent = text;
    this.elBanner.classList.remove('hidden');
  }

  private hideBanner(): void {
    this.elBanner.classList.add('hidden');
  }

  private togglePause(): void {
    if (this.paused) this.resume();
    else this.pause();
  }

  pause(): void {
    this.paused = true;
    if (this.screen === 'playing') {
      this.elPauseOverlay.classList.remove('hidden');
    }
  }

  resume(): void {
    this.paused = false;
    this.elPauseOverlay.classList.add('hidden');
    this.lastTs = performance.now();
  }

  /** Deterministic simulation advance for playtesting */
  sim(seconds: number): void {
    const fixedDt = 1 / 60;
    let remaining = Math.max(0, seconds);
    while (remaining > 0.0001) {
      const step = Math.min(fixedDt, remaining);
      this.step(step);
      remaining -= step;
    }
    this.renderFrame();
  }

  private step(rawDt: number): void {
    this.elapsed += rawDt;

    // Decay screen flash & wall flashes in real time
    if (this.impactFlashAlpha > 0) this.impactFlashAlpha = Math.max(0, this.impactFlashAlpha - rawDt * 2.4);
    if (this.leftWallFlash > 0) this.leftWallFlash = Math.max(0, this.leftWallFlash - rawDt * 2.0);
    if (this.rightWallFlash > 0) this.rightWallFlash = Math.max(0, this.rightWallFlash - rawDt * 2.0);

    // Smooth cinematic letterbox bars
    const targetBars = this.waitingForCinematicKO ? 1 : 0;
    this.cinematicBars += (targetBars - this.cinematicBars) * Math.min(1, rawDt * 7);

    // Screen shake decay
    if (this.shakeMag > 0.1) {
      this.shakeMag *= Math.pow(0.84, rawDt * 60);
      this.shakeX = (Math.random() * 2 - 1) * this.shakeMag;
      this.shakeY = (Math.random() * 2 - 1) * this.shakeMag;
    } else {
      this.shakeMag = 0;
      this.shakeX = 0;
      this.shakeY = 0;
    }

    // Hitstop freeze frames for heavy impact punchiness
    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - rawDt);
      return;
    }

    // Smooth slow-motion recovery
    this.timeScale += (this.targetTimeScale - this.timeScale) * Math.min(1, rawDt * 4.5);
    const dt = rawDt * this.timeScale;

    // Title screen live background showcase (fighters shadow-boxing/bouncing)
    if (this.screen === 'title') {
      const empty = {
        left: false,
        right: false,
        jumpPressed: false,
        quickPunchPressed: false,
        heavyPunchPressed: false,
        normalKickPressed: false,
        heavyKickPressed: false,
        dodgePressed: false,
        blockHeld: false,
        tornadoPressed: false,
      };
      const cb = this.makeFighterCallbacks();
      this.p1.update(dt, empty, this.p2, this.wallLeft, this.wallRight, cb, false);
      this.p2.update(dt, empty, this.p1, this.wallLeft, this.wallRight, cb, false);
      this.updateCamera(rawDt);
      return;
    }

    // Round intro countdown ("ROUND 1" -> "FIGHT!")
    let canControl = this.screen === 'playing' && !this.waitingForCinematicKO;
    if (this.screen === 'playing' && this.roundIntroTimer > 0) {
      canControl = false;
      const prev = this.roundIntroTimer;
      this.roundIntroTimer = Math.max(0, this.roundIntroTimer - rawDt);
      if (prev > 0.42 && this.roundIntroTimer <= 0.42) {
        this.showBanner('FIGHT!');
      } else if (this.roundIntroTimer <= 0) {
        this.hideBanner();
      }
    }

    // Sample inputs
    const sampled = this.input.sample(rawDt, this.mode);
    const p1Input = canControl ? sampled.p1 : this.emptyInput();
    const p2Input = canControl
      ? this.mode === 'cpu'
        ? this.cpu.update(dt, this.p2, this.p1, this.difficulty)
        : sampled.p2
      : this.emptyInput();

    const cb = this.makeFighterCallbacks();
    this.p1.update(dt, p1Input, this.p2, this.wallLeft, this.wallRight, cb, canControl);
    this.p2.update(dt, p2Input, this.p1, this.wallLeft, this.wallRight, cb, canControl);

    // Body pushbox separation (when neither is KO or dodging through)
    if (!this.p1.isKO() && !this.p2.isKO() && this.p1.state !== 'dodge' && this.p2.state !== 'dodge') {
      const dx = this.p2.x - this.p1.x;
      const dy = Math.abs(this.p2.y - this.p1.y);
      const minDist = CONSTANTS.BODY_RADIUS * 2.05;
      if (dy < 85 && Math.abs(dx) < minDist) {
        const push = (minDist - Math.abs(dx)) * 0.5;
        const dir = dx >= 0 ? 1 : -1;
        this.p1.x = Math.max(this.wallLeft + CONSTANTS.BODY_RADIUS, this.p1.x - dir * push);
        this.p2.x = Math.min(this.wallRight - CONSTANTS.BODY_RADIUS, this.p2.x + dir * push);
      }
    }

    // Combat hit detection
    if (canControl) {
      this.checkAttackHit(this.p1, this.p2);
      this.checkAttackHit(this.p2, this.p1);
    }

    // Round timer & gradual closing arena walls
    if (canControl && !this.p1.isKO() && !this.p2.isKO()) {
      this.roundTimer = Math.max(0, this.roundTimer - dt);

      if (this.roundTimer < CONSTANTS.WALL_CLOSE_START_TIME) {
        const closeT = (CONSTANTS.WALL_CLOSE_START_TIME - this.roundTimer) / CONSTANTS.WALL_CLOSE_START_TIME;
        this.wallLeft = CONSTANTS.BASE_WALL_LEFT + closeT * CONSTANTS.WALL_MAX_INSET;
        this.wallRight = CONSTANTS.BASE_WALL_RIGHT - closeT * CONSTANTS.WALL_MAX_INSET;
      }

      if (this.roundTimer <= 0) {
        const winner = this.p1.hp >= this.p2.hp ? this.p1 : this.p2;
        this.finishRound(winner, 'TIME UP!');
      }
    }

    // Check KO completion — NEVER interrupt Cinematic Tornado Kick KO until fighter has hit wall, fallen & settled!
    if (this.screen === 'playing' && (this.p1.isKO() || this.p2.isKO())) {
      const loser = this.p1.isKO() ? this.p1 : this.p2;
      const winner = loser === this.p1 ? this.p2 : this.p1;

      if (this.waitingForCinematicKO) {
        // Ease slow-mo back up after wall crash
        if (loser.koWallHit) {
          this.targetTimeScale = 0.85;
        }
        if (loser.koSettled) {
          this.targetTimeScale = 1;
          this.timeScale = 1;
          this.waitingForCinematicKO = false;
          winner.setState('victory', 0, 0.1);
          this.finishRound(winner, 'TORNADO K.O.!');
        }
      } else {
        this.roundEndDelay += rawDt;
        if (loser.koSettled && this.roundEndDelay >= 0.75) {
          winner.setState('victory', 0, 0.1);
          this.finishRound(winner, 'K.O.!');
        }
      }
    }

    this.updateParticles(dt);
    this.updateFloatingTexts(dt);
    this.updateCamera(rawDt);
    this.syncHud();
  }

  private checkAttackHit(attacker: Fighter, defender: Fighter): void {
    if (!attacker.isAttackHitboxActive() || defender.isKO()) return;
    const spec = attacker.getActiveAttackSpec();
    const strikePt = attacker.getStrikeWorldPoint();
    if (!spec || !strikePt) return;

    const hurtCenter = defender.getHurtboxCenter();
    const dx = strikePt.x - hurtCenter.x;
    const dy = strikePt.y - hurtCenter.y;
    const hitDist = spec.hitRadius + CONSTANTS.BODY_RADIUS + 14;

    if (dx * dx + dy * dy <= hitDist * hitDist) {
      attacker.attackHitDelivered = true;

      if (defender.invulnTimer > 0) {
        this.spawnFloatingText(defender.x, defender.y - 125, 'DODGE!', '#38bdf8', 28);
        return;
      }

      const res = defender.applyHit(spec, attacker.facing);
      if (!res.blocked) {
        attacker.energy = Math.min(CONSTANTS.MAX_ENERGY, attacker.energy + spec.energyGain);
      }

      const midX = (strikePt.x + hurtCenter.x) * 0.5;
      const midY = (strikePt.y + hurtCenter.y) * 0.5;

      if (res.cinematicKO) {
        // CINEMATIC TORNADO KICK KNOCKOUT!
        this.waitingForCinematicKO = true;
        this.hitstopTimer = 0.22;
        this.timeScale = 0.34;
        this.targetTimeScale = 0.65;
        this.shakeMag = 24;
        this.impactFlashAlpha = 0.58;
        this.sound.playTornadoImpact(true);
        this.spawnHitBurst(midX, midY, attacker.glowColor, true, true);
        this.spawnFloatingText(midX, midY - 45, 'TORNADO K.O.!', '#facc15', 44);
        this.showBanner('K.O.!');
      } else if (res.blocked) {
        this.hitstopTimer = spec.hitstop * 0.5;
        this.shakeMag = Math.max(this.shakeMag, spec.shake * 0.45);
        this.sound.playBlock();
        this.spawnBlockSparks(midX, midY);
        this.spawnFloatingText(midX, midY - 35, 'BLOCK!', '#e2e8f0', 26);
      } else {
        this.hitstopTimer = res.ko ? 0.16 : spec.hitstop;
        this.shakeMag = Math.max(this.shakeMag, res.ko ? 16 : spec.shake);
        if (spec.isTornado) {
          this.sound.playTornadoImpact(false);
          this.impactFlashAlpha = 0.32;
          this.spawnHitBurst(midX, midY, attacker.glowColor, true, true);
          this.spawnFloatingText(midX, midY - 40, 'TORNADO KICK!', '#facc15', 36);
        } else {
          this.sound.playHit(spec.isHeavy);
          this.spawnHitBurst(midX, midY, attacker.glowColor, spec.isHeavy, false);
          if (spec.isHeavy) {
            this.spawnFloatingText(midX, midY - 35, 'HEAVY!', '#fb923c', 32);
          }
        }
        if (res.ko) {
          this.showBanner('K.O.!');
        }
      }
    }
  }

  private finishRound(winner: Fighter, headline: string): void {
    winner.wins += 1;
    this.syncHud();
    this.hideBanner();

    const matchOver = winner.wins >= CONSTANTS.ROUNDS_TO_WIN;
    this.screen = matchOver ? 'gameover' : 'roundover';

    const winnerLabel =
      winner.id === 'p1'
        ? this.mode === '2p'
          ? 'PLAYER 1 (BLUE)'
          : 'BLUE FIGHTER'
        : this.mode === '2p'
          ? 'PLAYER 2 (RED)'
          : 'CPU (RED)';

    if (matchOver) {
      this.elResultTitle.textContent =
        winner.id === 'p1' && this.mode === 'cpu' ? 'VICTORY!' : `${winnerLabel} WINS!`;
      this.elResultSub.textContent = `${headline} • FINAL SCORE ${this.p1.wins} - ${this.p2.wins}`;
      this.elResultNextBtn.textContent = 'PLAY AGAIN';
    } else {
      this.elResultTitle.textContent = headline;
      this.elResultSub.textContent = `${winnerLabel} TAKES ROUND ${this.round}`;
      this.elResultNextBtn.textContent = `NEXT ROUND (${this.round + 1})`;
    }

    this.elResultOverlay.classList.remove('hidden');
  }

  private makeFighterCallbacks(): FighterCallbacks {
    return {
      onWhoosh: (heavy) => this.sound.playWhoosh(heavy),
      onJump: () => {
        this.sound.playJump();
        this.spawnDust(this.p1.grounded ? this.p2.x : this.p1.x, CONSTANTS.GROUND_Y, 5);
      },
      onLand: (x, y) => {
        this.sound.playLand();
        this.spawnDust(x, y, 6);
      },
      onDodge: (x, y) => {
        this.sound.playDodge();
        this.spawnDust(x, y, 7);
      },
      onTornadoLaunch: (x, y) => {
        this.sound.playTornadoLaunch();
        this.particles.push({
          x,
          y,
          vx: 0,
          vy: 0,
          size: 16,
          maxRadius: 95,
          color: '#fef08a',
          alpha: 0.7,
          life: 0.32,
          maxLife: 0.32,
          gravity: 0,
          type: 'ring',
        });
      },
      onTornadoTrail: (x, y, color) => {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 34,
          y: y + (Math.random() - 0.5) * 28,
          vx: (Math.random() - 0.5) * 90,
          vy: (Math.random() - 0.5) * 60,
          size: 4 + Math.random() * 4,
          color,
          alpha: 0.78,
          life: 0.25,
          maxLife: 0.25,
          gravity: 0,
          type: 'spark',
        });
      },
      onWallCrash: (x, y, side) => {
        this.sound.playWallCrash();
        this.shakeMag = 26;
        this.impactFlashAlpha = 0.52;
        if (side === 'left') this.leftWallFlash = 1.0;
        else this.rightWallFlash = 1.0;

        // Expanding shockwave ring on wall
        this.particles.push({
          x,
          y,
          vx: 0,
          vy: 0,
          size: 18,
          maxRadius: 150,
          color: '#fef08a',
          alpha: 0.95,
          life: 0.42,
          maxLife: 0.42,
          gravity: 0,
          type: 'ring',
        });

        // Sparks & wooden splinters flying inward off the wall
        const dir = side === 'left' ? 1 : -1;
        for (let i = 0; i < 26; i++) {
          const speed = 180 + Math.random() * 520;
          const ang = (Math.random() - 0.5) * 1.9;
          const isSplinter = i % 3 === 0;
          this.particles.push({
            x,
            y: y + (Math.random() - 0.5) * 40,
            vx: Math.cos(ang) * speed * dir,
            vy: Math.sin(ang) * speed - 120,
            size: isSplinter ? 6 + Math.random() * 6 : 3 + Math.random() * 5,
            color: isSplinter ? '#8b5e34' : i % 2 === 0 ? '#fde047' : '#ffffff',
            alpha: 1,
            life: 0.45 + Math.random() * 0.35,
            maxLife: 0.8,
            gravity: 980,
            type: isSplinter ? 'splinter' : 'spark',
            angle: Math.random() * Math.PI * 2,
            vAngle: (Math.random() - 0.5) * 14,
          });
        }
        this.spawnFloatingText(x + dir * 70, y - 35, 'CRASH!', '#f97316', 42);
      },
      onGroundThud: (x, y, heavy) => {
        this.sound.playLand();
        if (heavy) this.shakeMag = Math.max(this.shakeMag, 9);
        this.spawnDust(x, y, heavy ? 14 : 8);
      },
    };
  }

  private spawnHitBurst(x: number, y: number, color: string, heavy: boolean, tornado: boolean): void {
    const count = tornado ? 24 : heavy ? 16 : 9;
    this.particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      size: 10,
      maxRadius: tornado ? 130 : heavy ? 85 : 46,
      color: tornado ? '#fde047' : color,
      alpha: 0.9,
      life: tornado ? 0.34 : 0.22,
      maxLife: tornado ? 0.34 : 0.22,
      gravity: 0,
      type: 'ring',
    });

    if (heavy || tornado) {
      this.particles.push({
        x,
        y,
        vx: 0,
        vy: 0,
        size: tornado ? 12 : 8,
        color: '#ffffff',
        alpha: 0.95,
        life: 0.16,
        maxLife: 0.16,
        gravity: 0,
        type: 'slash',
        angle: (Math.random() - 0.5) * 1.4,
      });
    }

    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (tornado ? 260 : heavy ? 180 : 120) + Math.random() * 280;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 3 + Math.random() * (heavy ? 5 : 3),
        color: i % 3 === 0 ? '#ffffff' : tornado ? '#fde047' : color,
        alpha: 1,
        life: 0.22 + Math.random() * 0.22,
        maxLife: 0.44,
        gravity: 650,
        type: 'spark',
      });
    }
  }

  private spawnBlockSparks(x: number, y: number): void {
    this.particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      size: 12,
      maxRadius: 52,
      color: '#ffffff',
      alpha: 0.85,
      life: 0.18,
      maxLife: 0.18,
      gravity: 0,
      type: 'ring',
    });
    for (let i = 0; i < 8; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 120 + Math.random() * 180;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 3.5,
        color: '#e2e8f0',
        alpha: 0.9,
        life: 0.2,
        maxLife: 0.2,
        gravity: 300,
        type: 'spark',
      });
    }
  }

  private spawnDust(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y - 4,
        vx: (Math.random() - 0.5) * 140,
        vy: -30 - Math.random() * 85,
        size: 5 + Math.random() * 6,
        color: '#d6c3a5',
        alpha: 0.65,
        life: 0.3 + Math.random() * 0.2,
        maxLife: 0.5,
        gravity: 160,
        type: 'dust',
      });
    }
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string, size: number): void {
    this.floatingTexts.push({
      x,
      y,
      vy: -55,
      text,
      color,
      size,
      life: 0.72,
      maxLife: 0.72,
    });
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.angle !== undefined && p.vAngle !== undefined) {
        p.angle += p.vAngle * dt;
      }
    }
  }

  private updateFloatingTexts(dt: number): void {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life -= dt;
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
        continue;
      }
      ft.y += ft.vy * dt;
    }
  }

  private updateCamera(rawDt: number): void {
    let targetX = (this.p1.x + this.p2.x) * 0.5;
    let targetZoom = 1.0;

    if (this.waitingForCinematicKO) {
      const loser = this.p1.isKO() ? this.p1 : this.p2;
      targetX = loser.x * 0.75 + CONSTANTS.WORLD_WIDTH * 0.25;
      targetZoom = 1.12;
    } else if (this.screen === 'playing') {
      const dist = Math.abs(this.p1.x - this.p2.x);
      targetZoom = dist < 340 ? 1.08 : dist > 680 ? 0.96 : 1.02;
    }

    targetX = Math.max(380, Math.min(CONSTANTS.WORLD_WIDTH - 380, targetX));
    this.cameraX += (targetX - this.cameraX) * Math.min(1, rawDt * 6);
    this.cameraZoom += (targetZoom - this.cameraZoom) * Math.min(1, rawDt * 4);
  }

  private syncHud(): void {
    this.elP1Hp.style.width = `${Math.max(0, (this.p1.hp / CONSTANTS.MAX_HP) * 100)}%`;
    this.elP2Hp.style.width = `${Math.max(0, (this.p2.hp / CONSTANTS.MAX_HP) * 100)}%`;
    this.elP1Energy.style.width = `${Math.max(0, (this.p1.energy / CONSTANTS.MAX_ENERGY) * 100)}%`;
    this.elP2Energy.style.width = `${Math.max(0, (this.p2.energy / CONSTANTS.MAX_ENERGY) * 100)}%`;
    this.elP1Energy.classList.toggle('ready', this.p1.energy >= CONSTANTS.TORNADO_COST);
    this.elP2Energy.classList.toggle('ready', this.p2.energy >= CONSTANTS.TORNADO_COST);
    this.input.updateTornadoButtonReady(this.p1.energy >= CONSTANTS.TORNADO_COST);

    this.elRoundLabel.textContent = `R${this.round}`;
    this.elTimer.textContent = String(Math.ceil(this.roundTimer)).padStart(2, '0');

    this.updateWinDots(this.elP1Dots, this.p1.wins);
    this.updateWinDots(this.elP2Dots, this.p2.wins);
  }

  private updateWinDots(container: HTMLElement, wins: number): void {
    const dots = container.children;
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('won', i < wins);
    }
  }

  private renderFrame(): void {
    this.renderer.render({
      p1: this.p1,
      p2: this.p2,
      wallLeft: this.wallLeft,
      wallRight: this.wallRight,
      leftWallFlash: this.leftWallFlash,
      rightWallFlash: this.rightWallFlash,
      particles: this.particles,
      floatingTexts: this.floatingTexts,
      shakeX: this.shakeX,
      shakeY: this.shakeY,
      cameraX: this.cameraX,
      cameraZoom: this.cameraZoom,
      impactFlashAlpha: this.impactFlashAlpha,
      cinematicBars: this.cinematicBars,
      time: this.elapsed,
    });
  }

  private emptyInput() {
    return {
      left: false,
      right: false,
      jumpPressed: false,
      quickPunchPressed: false,
      heavyPunchPressed: false,
      normalKickPressed: false,
      heavyKickPressed: false,
      dodgePressed: false,
      blockHeld: false,
      tornadoPressed: false,
    };
  }

  private getSnapshot(): GameStateSnapshot {
    return {
      screen: this.screen,
      mode: this.mode,
      difficulty: this.difficulty,
      round: this.round,
      timer: Math.ceil(this.roundTimer),
      score: this.p1.wins * 1000 + Math.round(((CONSTANTS.MAX_HP - this.p2.hp) / CONSTANTS.MAX_HP) * 1000),
      lives: Math.max(0, CONSTANTS.ROUNDS_TO_WIN - this.p2.wins),
      cinematicKO: this.waitingForCinematicKO,
      player: {
        x: Math.round(this.p1.x),
        y: Math.round(this.p1.y),
        hp: Math.round(this.p1.hp),
        energy: Math.round(this.p1.energy),
        state: this.p1.state,
        wins: this.p1.wins,
      },
      opponent: {
        x: Math.round(this.p2.x),
        y: Math.round(this.p2.y),
        hp: Math.round(this.p2.hp),
        energy: Math.round(this.p2.energy),
        state: this.p2.state,
        wins: this.p2.wins,
      },
    };
  }

  private registerWindowHandle(): void {
    const self = this;
    window.game = {
      get state() {
        return self.getSnapshot();
      },
      sim(seconds: number) {
        self.sim(seconds);
      },
      pause() {
        self.pause();
      },
      resume() {
        self.resume();
      },
      startMatch(mode?: GameMode, difficulty?: Difficulty) {
        self.startMatch(mode ?? self.mode, difficulty ?? self.difficulty);
      },
      triggerTornadoKOForTest() {
        if (self.screen !== 'playing') self.startMatch('cpu', 'easy');
        self.roundIntroTimer = 0;
        self.hideBanner();
        self.p1.x = 540;
        self.p2.x = 640;
        self.p1.facing = 1;
        self.p2.facing = -1;
        self.p1.energy = 100;
        self.p2.hp = 15;
        self.p1.setState('tornadoKick', 0.96, 0.02);
      },
    };
  }
}
