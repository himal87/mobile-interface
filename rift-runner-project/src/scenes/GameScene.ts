import Phaser from 'phaser';
import type {
  Difficulty,
  GameRuntimeState,
  GameScreen,
  HazardDef,
  LevelDef,
  PlatformDef,
  WorldId,
} from '../types';
import { getLevelForDifficulty } from '../levels';
import { WORLD_THEMES } from '../worlds';
import {
  PLAYER_CROUCH_H,
  PLAYER_STAND_H,
  PLAYER_STAND_W,
  PlayerController,
  STRICT_MAX_LIVES,
  type PlayerInput,
  type Rect,
} from '../entities/player';
import {
  createBossEntity,
  createEnemyEntity,
  getBossHitbox,
  getEnemyHitbox,
  updateBoss,
  updateEnemy,
  type BossEntity,
  type EnemyEntity,
  type Projectile,
} from '../entities/enemies';
import type { RiftAudio } from '../audio';
import type { RiftUI } from '../ui';

interface RuntimePlatform {
  def: PlatformDef;
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  w: number;
  h: number;
  phase: number;
  collapseState: 'solid' | 'shaking' | 'fallen';
  collapseTimer: number;
}

interface RuntimeHazard {
  def: HazardDef;
  x: number;
  y: number;
  w: number;
  h: number;
  timer: number;
  active: boolean;
  warning: boolean;
  vy: number;
  vx: number;
  originX: number;
  originY: number;
  ephemeral?: boolean;
}

interface RuntimeShard {
  x: number;
  y: number;
  baseY: number;
  collected: boolean;
  optional: boolean;
  sprite: Phaser.GameObjects.Image;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface WeatherFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

export interface SceneHooks {
  audio: RiftAudio;
  ui: RiftUI;
  onStateChange: (state: GameRuntimeState) => void;
  onLevelComplete: (levelId: number, score: number, state: GameRuntimeState) => void;
  onGameOver: (state: GameRuntimeState) => void;
  onCampaignVictory: (score: number, state: GameRuntimeState) => void;
  onReady: () => void;
}

function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

export class GameScene extends Phaser.Scene {
  private hooks!: SceneHooks;
  private screen: GameScreen = 'title';
  private difficulty: Difficulty = 'medium';
  private currentLevelId = 1;
  private levelDef!: LevelDef;
  private score = 0;
  private levelStartScore = 0;
  private shardsCollected = 0;
  private portalUnlocked = false;
  private worldClock = 0;

  private player = new PlayerController();
  private platforms: RuntimePlatform[] = [];
  private ridingPlatform: RuntimePlatform | null = null;
  private hazards: RuntimeHazard[] = [];
  private enemies: EnemyEntity[] = [];
  private projectiles: Projectile[] = [];
  private shards: RuntimeShard[] = [];
  private boss: BossEntity | null = null;
  private particles: Particle[] = [];
  private weather: WeatherFlake[] = [];

  // Visual objects
  private bgTile!: Phaser.GameObjects.TileSprite;
  private worldGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private weatherGfx!: Phaser.GameObjects.Graphics;
  private playerSprite!: Phaser.GameObjects.Sprite;
  private playerGlowSprite!: Phaser.GameObjects.Sprite;
  private portalSprite!: Phaser.GameObjects.Image;
  private enemySprites = new Map<number, Phaser.GameObjects.Image>();
  private bossSprite: Phaser.GameObjects.Image | null = null;

  // Input state
  private keys!: {
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
    a: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    up: Phaser.Input.Keyboard.Key;
    w: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    s: Phaser.Input.Keyboard.Key;
    j: Phaser.Input.Keyboard.Key;
    f: Phaser.Input.Keyboard.Key;
    enter: Phaser.Input.Keyboard.Key;
    esc: Phaser.Input.Keyboard.Key;
  };
  private prevJumpKey = false;
  private prevCrouchKey = false;
  private prevAttackKey = false;
  private pointerFireQueued = false;
  private muzzleFlashTimer = 0;
  private nextPlayerProjId = -1;
  private resizeHandler: (() => void) | null = null;
  private blurHandler: (() => void) | null = null;
  private visibilityHandler: (() => void) | null = null;
  private deathSequenceTimer = 0;
  private victorySequenceTimer = 0;
  private shakeTimer = 0;
  private shakeIntensity = 0;
  private lastHudSync = 0;

  constructor() {
    super({ key: 'GameScene' });
  }

  public bindHooks(hooks: SceneHooks): void {
    this.hooks = hooks;
  }

  public preload(): void {
    this.load.image('bg_world1', 'assets/backgrounds/bg_world1.png');
    this.load.image('bg_world2', 'assets/backgrounds/bg_world2.png');
    this.load.image('bg_world3', 'assets/backgrounds/bg_world3.png');
    this.load.spritesheet('player_sheet', 'assets/sprites/player_sheet_4x4.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.image('enemy_patrol', 'assets/sprites/enemy_patrol.png');
    this.load.image('enemy_flyer', 'assets/sprites/enemy_flyer.png');
    this.load.image('enemy_mech', 'assets/sprites/enemy_mech.png');
    this.load.image('enemy_gunner', 'assets/sprites/enemy_gunner.png');
    this.load.image('enemy_boss', 'assets/sprites/enemy_boss.png');
    this.load.image('rift_shard', 'assets/sprites/rift_shard.png');
    this.load.image('rift_portal', 'assets/sprites/rift_portal.png');
  }

  public create(): void {
    // Background parallax tile sprite
    this.bgTile = this.add.tileSprite(0, 0, this.scale.width, this.scale.height, 'bg_world1');
    this.bgTile.setOrigin(0, 0).setScrollFactor(0).setDepth(0);

    this.worldGfx = this.add.graphics().setDepth(10);
    this.portalSprite = this.add.image(0, 0, 'rift_portal').setOrigin(0.5, 1).setDepth(14);
    this.playerGlowSprite = this.add.sprite(0, 0, 'player_sheet', 4)
      .setOrigin(0.5, 0.92)
      .setDepth(21)
      .setTintFill(0x42dfff)
      .setAlpha(0.48);
    this.playerSprite = this.add.sprite(0, 0, 'player_sheet', 4).setOrigin(0.5, 0.92).setDepth(22);
    this.playerSprite.setScale(0.21);

    this.fxGfx = this.add.graphics().setDepth(30);
    this.weatherGfx = this.add.graphics().setDepth(35).setScrollFactor(0);

    // Keyboard bindings
    const kb = this.input.keyboard!;
    this.keys = {
      left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
      right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
      a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
      w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
      down: kb.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
      s: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      j: kb.addKey(Phaser.Input.Keyboard.KeyCodes.J),
      f: kb.addKey(Phaser.Input.Keyboard.KeyCodes.F),
      enter: kb.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER),
      esc: kb.addKey(Phaser.Input.Keyboard.KeyCodes.ESC),
    };

    kb.on('keydown-ESC', () => {
      if (this.screen === 'playing') {
        this.pauseGame();
      } else if (this.screen === 'paused') {
        this.resumeGame();
      }
    });

    // Left mouse click on game canvas fires the energy blaster when playing
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.hooks?.audio.unlock();
      if (
        this.screen === 'playing' &&
        !pointer.wasTouch &&
        pointer.button === 0 &&
        (!pointer.event || pointer.event.target === this.game.canvas)
      ) {
        this.pointerFireQueued = true;
      }
    });

    // Clear all held inputs if the window/tab loses focus so keys never stick
    this.blurHandler = () => this.resetAllInputs();
    this.visibilityHandler = () => {
      if (document.hidden) {
        this.resetAllInputs();
      }
    };
    window.addEventListener('blur', this.blurHandler);
    document.addEventListener('visibilitychange', this.visibilityHandler);
    this.game.events.on(Phaser.Core.Events.BLUR, this.blurHandler);

    // Responsive camera & viewport layout
    this.resizeHandler = () => this.applyViewportLayout();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
        this.resizeHandler = null;
      }
      if (this.blurHandler) {
        window.removeEventListener('blur', this.blurHandler);
        this.game.events.off(Phaser.Core.Events.BLUR, this.blurHandler);
        this.blurHandler = null;
      }
      if (this.visibilityHandler) {
        document.removeEventListener('visibilitychange', this.visibilityHandler);
        this.visibilityHandler = null;
      }
    });

    // Load Level 1 as live animated backdrop behind Title Screen
    this.loadLevel(1, this.difficulty, true);
    this.applyViewportLayout();
    this.hooks?.onReady();
  }

  private resetAllInputs(): void {
    this.input?.keyboard?.resetKeys();
    this.pointerFireQueued = false;
    this.prevJumpKey = false;
    this.prevCrouchKey = false;
    this.prevAttackKey = false;
    this.hooks?.ui.clearTouchState();
  }

  public setDifficulty(diff: Difficulty): void {
    this.difficulty = diff;
  }

  public startCampaign(difficulty: Difficulty): void {
    this.difficulty = difficulty;
    this.score = 0;
    this.startLevel(1, difficulty);
  }

  public startLevel(levelId: number, difficulty?: Difficulty): void {
    if (difficulty) this.difficulty = difficulty;
    this.levelStartScore = levelId === 1 ? 0 : this.score;
    this.loadLevel(levelId, this.difficulty, false);
    this.screen = 'playing';
    this.hooks.audio.playWorldBgm(this.levelDef.world);
    if (this.levelDef.tip) {
      this.hooks.ui.showBanner(this.levelDef.tip, false, 4000);
    }
    this.syncUI(true);
    this.hooks.onStateChange(this.getRuntimeState());
  }

  public restartCurrentLevel(): void {
    this.score = this.levelStartScore;
    this.startLevel(this.currentLevelId, this.difficulty);
  }

  public nextLevel(): void {
    if (this.currentLevelId < 15) {
      this.startLevel(this.currentLevelId + 1, this.difficulty);
    } else {
      this.returnToMenu();
    }
  }

  public pauseGame(): void {
    if (this.screen !== 'playing') return;
    this.screen = 'paused';
    this.resetAllInputs();
    this.syncUI(true);
    this.hooks.onStateChange(this.getRuntimeState());
  }

  public resumeGame(): void {
    if (this.screen !== 'paused') return;
    this.screen = 'playing';
    this.syncUI(true);
    this.hooks.onStateChange(this.getRuntimeState());
  }

  public returnToMenu(): void {
    this.screen = 'title';
    this.resetAllInputs();
    this.hooks.audio.stopBgm();
    this.loadLevel(this.currentLevelId, this.difficulty, true);
    this.syncUI(true);
    this.hooks.onStateChange(this.getRuntimeState());
  }

  public getRuntimeState(): GameRuntimeState {
    return {
      screen: this.screen,
      score: this.score,
      lives: this.player.lives,
      maxLives: STRICT_MAX_LIVES,
      level: this.currentLevelId,
      world: this.levelDef ? this.levelDef.world : 1,
      difficulty: this.difficulty,
      shardsCollected: this.shardsCollected,
      shardsRequired: this.levelDef ? this.levelDef.requiredShards : 3,
      portalUnlocked: this.portalUnlocked,
      bossActive: Boolean(this.boss && this.boss.active && this.boss.state !== 'defeated'),
      bossHp: this.boss ? Math.max(0, this.boss.hp) : 0,
      bossMaxHp: this.boss ? this.boss.maxHp : 0,
      player: {
        x: Math.round(this.player.x),
        y: Math.round(this.player.y),
        vx: Math.round(this.player.vx),
        vy: Math.round(this.player.vy),
        state: this.player.state,
        grounded: this.player.grounded,
        crouching: this.player.crouching,
        sliding: this.player.sliding,
      },
    };
  }

  private loadLevel(levelId: number, difficulty: Difficulty, isTitlePreview: boolean): void {
    this.resetAllInputs();
    this.currentLevelId = Math.max(1, Math.min(15, levelId));
    this.levelDef = getLevelForDifficulty(this.currentLevelId, difficulty);
    const theme = WORLD_THEMES[this.levelDef.world];

    // Cleanup previous sprites
    this.shards.forEach((s) => s.sprite.destroy());
    this.shards = [];
    this.enemySprites.forEach((sp) => sp.destroy());
    this.enemySprites.clear();
    if (this.bossSprite) {
      this.bossSprite.destroy();
      this.bossSprite = null;
    }

    this.bgTile.setTexture(theme.bgKey);
    this.cameras.main.setBackgroundColor(theme.skyTop);
    this.cameras.main.setBounds(0, 0, this.levelDef.width, this.levelDef.height);

    // Build runtime platforms
    this.platforms = this.levelDef.platforms.map((def, idx) => ({
      def,
      x: def.x,
      y: def.y,
      prevX: def.x,
      prevY: def.y,
      w: def.w,
      h: def.h,
      phase: idx * 0.9,
      collapseState: 'solid',
      collapseTimer: 0,
    }));

    // Build runtime hazards
    this.hazards = this.levelDef.hazards.map((def, idx) => ({
      def,
      x: def.x,
      y: def.y,
      w: def.w,
      h: def.h,
      timer: (def.interval ?? 3.0) * (0.4 + (idx % 3) * 0.2),
      active: def.kind === 'spikes' || def.kind === 'lava' || def.kind === 'barrier',
      warning: false,
      vx: 0,
      vy: 0,
      originX: def.x,
      originY: def.y,
    }));

    // Build shards
    this.shardsCollected = 0;
    this.portalUnlocked = false;
    this.shards = this.levelDef.shards.map((s) => {
      const sprite = this.add.image(s.x, s.y, 'rift_shard').setDepth(16).setScale(0.17);
      return {
        x: s.x,
        y: s.y,
        baseY: s.y,
        collected: false,
        optional: Boolean(s.optional),
        sprite,
      };
    });

    // Portal
    this.portalSprite.setPosition(this.levelDef.portal.x, this.levelDef.portal.y + 4);
    this.portalSprite.setScale(0.42);
    this.portalSprite.setAlpha(0.48);

    // Build enemies
    this.enemies = this.levelDef.enemies.map((ed) => {
      const ent = createEnemyEntity(ed, this.levelDef.world, difficulty);
      const texKey = this.getEnemyTextureKey(ent);
      const sp = this.add.image(ent.x, ent.y, texKey).setDepth(20);
      if (ent.type === 'flyer') {
        sp.setOrigin(0.5, 0.5).setScale(0.21);
      } else if (ent.type === 'armored') {
        sp.setOrigin(0.5, 0.94).setScale(0.26);
      } else {
        sp.setOrigin(0.5, 0.95).setScale(0.23);
      }
      this.enemySprites.set(ent.id, sp);
      return ent;
    });

    // Build Boss if present
    if (this.levelDef.boss) {
      this.boss = createBossEntity(this.levelDef.boss);
      this.bossSprite = this.add
        .image(this.boss.x, this.boss.y, 'enemy_boss')
        .setOrigin(0.5, 0.94)
        .setDepth(21)
        .setScale(0.42);
      if (this.boss.def.id === 'wilds_guardian') {
        this.bossSprite.setTint(0x9ee8a6);
      } else if (this.boss.def.id === 'abyss_dreadnought') {
        this.bossSprite.setTint(0xffa07a);
      } else {
        this.bossSprite.clearTint();
      }
    } else {
      this.boss = null;
    }

    this.projectiles = [];
    this.particles = [];
    this.deathSequenceTimer = 0;
    this.victorySequenceTimer = 0;
    this.worldClock = 0;

    // Reset player with strict 3 lives
    this.ridingPlatform = null;
    this.player.reset(this.levelDef.spawn.x, this.levelDef.spawn.y, false);
    this.playerGlowSprite.setPosition(this.player.x, this.player.y);
    this.playerGlowSprite.setFrame(4);
    this.playerGlowSprite.setFlipX(false).setScale(0.27).setAlpha(0.48);
    this.playerSprite.setPosition(this.player.x, this.player.y);
    this.playerSprite.setFrame(4);
    this.playerSprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);

    // Init weather particles
    this.initWeather(this.levelDef.world);

    // Center camera
    this.cameras.main.scrollX = Math.max(0, this.player.x - this.scale.width * 0.3);
    this.cameras.main.scrollY = 0;

    if (isTitlePreview) {
      this.screen = 'title';
    }
    this.applyViewportLayout();
  }

  private getEnemyTextureKey(e: EnemyEntity): string {
    if (e.type === 'flyer') return 'enemy_flyer';
    if (e.type === 'gunner') return 'enemy_gunner';
    if (e.type === 'shooter') return 'enemy_mech';
    if (e.type === 'armored') return 'enemy_mech';
    if (e.world === 2) return 'enemy_mech';
    return 'enemy_patrol';
  }

  private initWeather(world: WorldId): void {
    const count = world === 3 ? 65 : 30;
    const w = Math.max(800, this.scale.width);
    const h = Math.max(450, this.scale.height);
    this.weather = [];
    for (let i = 0; i < count; i++) {
      this.weather.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: world === 3 ? -(90 + Math.random() * 120) : (Math.random() - 0.5) * 28,
        vy: world === 3 ? 75 + Math.random() * 95 : world === 2 ? -(35 + Math.random() * 45) : 14 + Math.random() * 22,
        size: world === 3 ? 2 + Math.random() * 2.5 : 2 + Math.random() * 2,
        alpha: 0.35 + Math.random() * 0.5,
      });
    }
  }

  private applyViewportLayout(): void {
    if (!this.bgTile || !this.cameras?.main) return;
    const vw = Math.max(320, this.scale.width);
    const vh = Math.max(240, this.scale.height);

    // Compute camera zoom so vertical world height (~680px) frames nicely on both desktop & landscape phones
    const targetZoom = Math.max(0.62, Math.min(1.25, vh / 620));
    this.cameras.main.setZoom(targetZoom);

    // Compensate scrollFactor(0) TileSprite for camera zoom so background always fills 100% edge-to-edge
    const coverW = Math.ceil(vw / targetZoom) + 12;
    const coverH = Math.ceil(vh / targetZoom) + 12;
    this.bgTile.setOrigin(0.5, 0.5);
    this.bgTile.setPosition(vw / 2, vh / 2);
    this.bgTile.setSize(coverW, coverH);
    const bgScale = coverH / 1024;
    this.bgTile.setTileScale(bgScale, bgScale);
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(0.05, Math.max(0.001, deltaMs / 1000));
    this.stepSimulation(dt);
  }

  public stepSimulation(dt: number): void {
    this.worldClock += dt;

    // Gentle animated title background
    if (this.screen === 'title') {
      this.bgTile.tilePositionX += dt * 18;
      this.updateWeather(dt);
      this.renderWorld();
      return;
    }

    if (this.screen !== 'playing') {
      this.renderWorld();
      return;
    }

    // Handle victory or death short cinematic sequence
    if (this.victorySequenceTimer > 0) {
      this.victorySequenceTimer -= dt;
      this.updateParticles(dt);
      this.updateWeather(dt);
      this.renderWorld();
      if (this.victorySequenceTimer <= 0) {
        if (this.currentLevelId >= 15) {
          this.screen = 'campaign_victory';
          this.hooks.audio.playSfx('victory');
          this.syncUI(true);
          this.hooks.onCampaignVictory(this.score, this.getRuntimeState());
        } else {
          this.screen = 'level_complete';
          this.hooks.audio.playSfx('victory');
          this.syncUI(true);
          this.hooks.onLevelComplete(this.currentLevelId, this.score, this.getRuntimeState());
        }
      }
      return;
    }

    if (this.deathSequenceTimer > 0) {
      this.deathSequenceTimer -= dt;
      this.updateParticles(dt);
      this.updateWeather(dt);
      this.renderWorld();
      if (this.deathSequenceTimer <= 0) {
        this.screen = 'gameover';
        this.syncUI(true);
        this.hooks.onGameOver(this.getRuntimeState());
      }
      return;
    }

    // 1. Update platforms (moving + collapsing)
    this.updatePlatforms(dt);

    // 2. Gather input (Keyboard + Touch + Gamepad + Left Click fire)
    const input = this.readInput();
    this.muzzleFlashTimer = Math.max(0, this.muzzleFlashTimer - dt);

    // 3. Update player physics & state
    const pEvents = this.player.update(dt, input, () => this.canPlayerStandUp());
    if (pEvents.jumped) {
      this.hooks.audio.playSfx('jump');
      this.spawnBurst(this.player.x, this.player.y, 0xd8f3ff, 7);
    }
    if (pEvents.landed) {
      this.hooks.audio.playSfx('land');
      this.spawnBurst(this.player.x, this.player.y, 0xc0d6e4, 5);
    }
    if (pEvents.slid) {
      this.hooks.audio.playSfx('slide');
      this.spawnBurst(this.player.x, this.player.y, 0x9ef0ff, 8);
    }
    if (pEvents.attacked) {
      this.hooks.audio.playSfx('attack');
      this.muzzleFlashTimer = 0.065;
      const muzzle = this.player.getMuzzlePosition();
      this.projectiles.push({
        id: this.nextPlayerProjId--,
        x: muzzle.x + this.player.facing * 6,
        y: muzzle.y,
        vx: this.player.facing * 780,
        vy: 0,
        w: 22,
        h: 8,
        life: 0.95,
        color: 0x4be8ff,
        fromPlayer: true,
      });
      this.spawnBurst(muzzle.x, muzzle.y, 0x9ef7ff, 5);
    }

    // 4. Move & collide player against platforms
    this.moveAndCollidePlayer(dt);

    // 5. Pitfall check
    if (this.player.y > this.levelDef.height + 90) {
      this.handlePlayerFallInPit();
    }

    // 6. Update hazards (spikes, lava, barriers, falling rocks, Himal snow slides)
    this.updateHazards(dt);

    // 7. Update enemies, boss & projectiles
    this.updateEnemiesAndBoss(dt);
    this.updateProjectiles(dt);

    // 8. Check Rift Shards & Portal
    this.updateShardsAndPortal();

    // 9. Update particles, weather & camera
    this.updateParticles(dt);
    this.updateWeather(dt);
    this.updateCamera(dt);

    // 10. Render & sync HUD
    this.renderWorld();
    this.syncUI(false);
  }

  private readInput(): PlayerInput {
    const touch = this.hooks.ui.touch;
    let gpLeft = false;
    let gpRight = false;
    let gpJump = false;
    let gpCrouch = false;
    let gpAttack = false;

    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads[0];
    if (pad) {
      if ((pad.axes[0] ?? 0) < -0.35 || pad.buttons[14]?.pressed) gpLeft = true;
      if ((pad.axes[0] ?? 0) > 0.35 || pad.buttons[15]?.pressed) gpRight = true;
      if (pad.buttons[0]?.pressed) gpJump = true;
      if ((pad.axes[1] ?? 0) > 0.45 || pad.buttons[13]?.pressed || pad.buttons[1]?.pressed) gpCrouch = true;
      if (pad.buttons[2]?.pressed || pad.buttons[3]?.pressed) gpAttack = true;
    }

    const left = this.keys.left.isDown || this.keys.a.isDown || touch.left || gpLeft;
    const right = this.keys.right.isDown || this.keys.d.isDown || touch.right || gpRight;
    const jumpDown =
      this.keys.space.isDown ||
      this.keys.up.isDown ||
      this.keys.w.isDown ||
      touch.jumpHeld ||
      gpJump;
    const crouchDown = this.keys.down.isDown || this.keys.s.isDown || touch.crouchHeld || gpCrouch;
    const attackDown =
      this.keys.j.isDown || this.keys.f.isDown || this.keys.enter.isDown || gpAttack;

    const jumpPressed = (jumpDown && !this.prevJumpKey) || touch.jumpPressed;
    const crouchPressed = (crouchDown && !this.prevCrouchKey) || touch.crouchPressed;
    const attackPressed =
      (attackDown && !this.prevAttackKey) || this.pointerFireQueued || touch.attackPressed;

    this.prevJumpKey = jumpDown;
    this.prevCrouchKey = crouchDown;
    this.prevAttackKey = attackDown;
    this.pointerFireQueued = false;
    this.hooks.ui.consumeTouchEdges();

    return {
      left,
      right,
      jumpHeld: jumpDown,
      jumpPressed,
      crouchHeld: crouchDown,
      crouchPressed,
      attackPressed,
    };
  }

  private canPlayerStandUp(): boolean {
    const standBox: Rect = {
      x: this.player.x - PLAYER_STAND_W / 2,
      y: this.player.y - PLAYER_STAND_H,
      w: PLAYER_STAND_W,
      h: PLAYER_STAND_H,
    };
    for (const p of this.platforms) {
      if (p.collapseState === 'fallen') continue;
      if (rectsOverlap(standBox, { x: p.x, y: p.y, w: p.w, h: p.h })) {
        return false;
      }
    }
    return true;
  }

  private updatePlatforms(dt: number): void {
    for (const p of this.platforms) {
      p.prevX = p.x;
      p.prevY = p.y;

      if (p.def.kind === 'moving' && p.def.moveRange && p.def.moveSpeed) {
        p.phase += dt * p.def.moveSpeed;
        const offset = Math.sin(p.phase) * p.def.moveRange;
        if (p.def.moveAxis === 'x') {
          p.x = p.def.x + offset;
        } else {
          p.y = p.def.y + offset;
        }

        // Carry player smoothly with the moving platform before player input & collision
        if (this.ridingPlatform === p && this.player.grounded && p.collapseState !== 'fallen') {
          this.player.x = Math.max(16, Math.min(this.levelDef.width - 16, this.player.x + (p.x - p.prevX)));
          this.player.y = p.y;
        }
      }

      if (p.def.kind === 'collapsing') {
        if (p.collapseState === 'shaking') {
          p.collapseTimer -= dt;
          if (p.collapseTimer <= 0) {
            p.collapseState = 'fallen';
            p.collapseTimer = 3.2; // Respawn after 3.2s
            if (this.ridingPlatform === p) {
              this.ridingPlatform = null;
            }
            this.hooks.audio.playSfx('rockFall');
            this.spawnBurst(p.x + p.w / 2, p.y + 10, 0x8f7e70, 10);
          }
        } else if (p.collapseState === 'fallen') {
          p.collapseTimer -= dt;
          if (p.collapseTimer <= 0) {
            p.collapseState = 'solid';
          }
        }
      }
    }
  }

  private moveAndCollidePlayer(dt: number): void {
    const h = this.player.crouching || this.player.sliding ? PLAYER_CROUCH_H : PLAYER_STAND_H;
    const prevRidingPlatform = this.player.grounded ? this.ridingPlatform : null;

    // Horizontal move
    this.player.x += this.player.vx * dt;
    this.player.x = Math.max(16, Math.min(this.levelDef.width - 16, this.player.x));

    let box: Rect = {
      x: this.player.x - PLAYER_STAND_W / 2,
      y: this.player.y - h,
      w: PLAYER_STAND_W,
      h,
    };

    for (const p of this.platforms) {
      if (p.collapseState === 'fallen') continue;
      if (p === prevRidingPlatform) continue;
      // Avoid treating top-surface overlap (e.g., an upward-moving platform rising into the player's feet) as a side wall
      if (this.player.vy >= 0 && this.player.y <= Math.max(p.y, p.prevY) + 8) continue;
      if (rectsOverlap(box, { x: p.x, y: p.y, w: p.w, h: p.h })) {
        if (this.player.vx > 0) {
          this.player.x = p.x - PLAYER_STAND_W / 2;
        } else if (this.player.vx < 0) {
          this.player.x = p.x + p.w + PLAYER_STAND_W / 2;
        }
        this.player.vx = 0;
        box.x = this.player.x - PLAYER_STAND_W / 2;
      }
    }

    // Vertical move
    const prevY = this.player.y;
    this.player.y += this.player.vy * dt;
    this.player.grounded = false;
    this.player.onIce = false;
    this.ridingPlatform = null;

    box = {
      x: this.player.x - PLAYER_STAND_W / 2,
      y: this.player.y - h,
      w: PLAYER_STAND_W,
      h,
    };

    for (const p of this.platforms) {
      if (p.collapseState === 'fallen') continue;
      if (rectsOverlap(box, { x: p.x, y: p.y, w: p.w, h: p.h })) {
        const topRef = Math.max(p.y, p.prevY);
        if (this.player.vy >= 0 && prevY <= topRef + 16) {
          // Landed on top (moving platform carry is applied cleanly in updatePlatforms)
          this.player.y = p.y;
          this.player.vy = 0;
          this.player.grounded = true;
          this.player.onIce = p.def.kind === 'ice';
          this.ridingPlatform = p;

          // Trigger collapsing platform
          if (p.def.kind === 'collapsing' && p.collapseState === 'solid') {
            p.collapseState = 'shaking';
            p.collapseTimer = this.difficulty === 'easy' ? 0.9 : this.difficulty === 'hard' ? 0.55 : 0.72;
          }

          // Record safe respawn spot on solid ground away from edges
          if (
            (p.def.kind === 'solid' || p.def.kind === 'ice' || p.def.kind === 'bridge') &&
            this.player.x > p.x + 28 &&
            this.player.x < p.x + p.w - 28
          ) {
            this.player.lastSafeX = this.player.x;
            this.player.lastSafeY = p.y;
          }
        } else if (this.player.vy < 0) {
          // Hit ceiling
          this.player.y = p.y + p.h + h;
          this.player.vy = 0;
        }
        box.y = this.player.y - h;
      }
    }
  }

  private handlePlayerFallInPit(): void {
    this.ridingPlatform = null;
    const res = this.player.applyDamage(-this.player.facing as -1 | 1);
    if (res === 'dead') {
      this.hooks.audio.playSfx('death');
      this.triggerShake(0.35, 8);
      this.deathSequenceTimer = 0.85;
      this.syncUI(true);
    } else if (res === 'hurt') {
      this.hooks.audio.playSfx('hurt');
      this.triggerShake(0.22, 6);
      this.player.x = this.player.lastSafeX;
      this.player.y = this.player.lastSafeY - 8;
      this.player.vx = 0;
      this.player.vy = 0;
      this.syncUI(true);
    }
  }

  private damagePlayer(fromX: number): void {
    const dir: -1 | 1 = this.player.x < fromX ? -1 : 1;
    const res = this.player.applyDamage(dir);
    if (res === 'ignored') return;
    if (res === 'dead') {
      this.hooks.audio.playSfx('death');
      this.triggerShake(0.35, 8);
      this.spawnBurst(this.player.x, this.player.y - 26, 0xff4769, 18);
      this.deathSequenceTimer = 0.85;
    } else {
      this.hooks.audio.playSfx('hurt');
      this.triggerShake(0.2, 5);
      this.spawnBurst(this.player.x, this.player.y - 26, 0xff6b88, 12);
    }
    this.syncUI(true);
  }

  private updateHazards(dt: number): void {
    const pBox = this.player.getHitbox();
    // Slight forgiving inset on player hurtbox (4px) for fair platforming feel
    const hurtBox: Rect = {
      x: pBox.x + 4,
      y: pBox.y + 4,
      w: Math.max(8, pBox.w - 8),
      h: Math.max(8, pBox.h - 6),
    };

    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];

      if (h.def.kind === 'spikes' || h.def.kind === 'lava') {
        if (rectsOverlap(hurtBox, { x: h.x + 4, y: h.y + 4, w: h.w - 8, h: h.h - 4 })) {
          this.damagePlayer(h.x + h.w / 2);
        }
        continue;
      }

      if (h.def.kind === 'barrier') {
        const period = h.def.interval ?? 2.6;
        h.timer -= dt;
        if (h.timer <= 0) {
          h.active = !h.active;
          h.timer = period * 0.5;
        }
        h.warning = !h.active && h.timer < 0.45;
        if (h.active && rectsOverlap(hurtBox, { x: h.x, y: h.y, w: h.w, h: h.h })) {
          this.damagePlayer(h.x + h.w / 2);
        }
        continue;
      }

      if (h.def.kind === 'falling_rock') {
        const period = h.def.interval ?? 3.2;
        if (!h.active && !h.warning) {
          h.timer -= dt;
          if (h.timer <= 0 && Math.abs(this.player.x - h.originX) < 620) {
            h.warning = true;
            h.timer = 1.05; // Clear 1.05s warning before drop!
            h.x = h.originX;
            h.y = h.originY;
            h.vy = 0;
          }
        } else if (h.warning) {
          h.timer -= dt;
          if (h.timer <= 0) {
            h.warning = false;
            h.active = true;
            h.vy = 140;
            this.hooks.audio.playSfx('rockFall');
          }
        } else if (h.active) {
          h.vy += 1150 * dt;
          h.y += h.vy * dt;
          if (rectsOverlap(hurtBox, { x: h.x + 4, y: h.y + 4, w: h.w - 8, h: h.h - 8 })) {
            this.damagePlayer(h.x + h.w / 2);
          }
          if (h.y > this.levelDef.height + 40) {
            if (h.ephemeral) {
              this.hazards.splice(i, 1);
            } else {
              h.active = false;
              h.timer = period;
            }
          }
        }
        continue;
      }

      if (h.def.kind === 'snow_slide') {
        const period = h.def.interval ?? 4.0;
        if (!h.active && !h.warning) {
          h.timer -= dt;
          if (h.timer <= 0 && Math.abs(this.player.x - h.originX) < 760) {
            h.warning = true;
            h.timer = 1.15; // Clear 1.15s directional warning!
            h.x = h.originX;
            h.y = h.originY;
            this.hooks.audio.playSfx('snowSlide');
          }
        } else if (h.warning) {
          h.timer -= dt;
          if (h.timer <= 0) {
            h.warning = false;
            h.active = true;
            const dir = h.def.direction ?? -1;
            h.vx = dir * (h.def.speed ?? 275);
          }
        } else if (h.active) {
          h.x += h.vx * dt;
          if (Math.random() < 0.45) {
            this.particles.push({
              x: h.x + h.w / 2,
              y: h.y + Math.random() * h.h,
              vx: -h.vx * 0.2,
              vy: -30 - Math.random() * 40,
              size: 4 + Math.random() * 4,
              color: 0xe6f7ff,
              alpha: 0.85,
              life: 0.35,
              maxLife: 0.35,
            });
          }
          if (rectsOverlap(hurtBox, { x: h.x + 6, y: h.y + 4, w: h.w - 12, h: h.h - 6 })) {
            this.damagePlayer(h.x + h.w / 2);
          }
          if (Math.abs(h.x - h.originX) > 760) {
            if (h.ephemeral) {
              this.hazards.splice(i, 1);
            } else {
              h.active = false;
              h.timer = period;
            }
          }
        }
      }
    }
  }

  private hasLineOfSight(x1: number, y1: number, x2: number, y2: number): boolean {
    const steps = 10;
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      const px = x1 + (x2 - x1) * t;
      const py = y1 + (y2 - y1) * t;
      for (const p of this.platforms) {
        if (p.collapseState === 'fallen') continue;
        if (px >= p.x && px <= p.x + p.w && py >= p.y && py <= p.y + p.h) {
          return false;
        }
      }
    }
    return true;
  }

  private updateEnemiesAndBoss(dt: number): void {
    const cam = this.cameras.main;
    const camLeft = cam.worldView.x;
    const camRight = cam.worldView.x + cam.worldView.width;
    const pBox = this.player.getHitbox();

    const cb = {
      hasLineOfSight: (x1: number, y1: number, x2: number, y2: number) =>
        this.hasLineOfSight(x1, y1, x2, y2),
      onGunWarn: () => this.hooks.audio.playSfx('gunWarn'),
      onGunFire: (proj: Projectile) => {
        this.projectiles.push(proj);
        this.hooks.audio.playSfx('gunFire');
      },
      onBossRoar: () => {
        this.hooks.audio.playSfx('bossRoar');
        this.triggerShake(0.24, 5);
      },
      onBossRockSpawn: (rx: number) => {
        this.hazards.push({
          def: { x: rx, y: 95, w: 44, h: 44, kind: 'falling_rock', interval: 99 },
          x: rx,
          y: 95,
          w: 44,
          h: 44,
          timer: 1.0,
          active: false,
          warning: true,
          vx: 0,
          vy: 0,
          originX: rx,
          originY: 95,
          ephemeral: true,
        });
      },
      onBossSnowSlide: (slideHeight: 'high' | 'low', fromRight: boolean) => {
        const y = slideHeight === 'high' ? this.levelDef.portal.y - 70 : this.levelDef.portal.y - 26;
        const startX = fromRight ? this.boss!.def.arenaMaxX - 30 : this.boss!.def.arenaMinX + 30;
        const dir: -1 | 1 = fromRight ? -1 : 1;
        this.hazards.push({
          def: {
            x: startX,
            y,
            w: 84,
            h: slideHeight === 'high' ? 36 : 26,
            kind: 'snow_slide',
            slideHeight,
            speed: 295,
            direction: dir,
          },
          x: startX,
          y,
          w: 84,
          h: slideHeight === 'high' ? 36 : 26,
          timer: 1.0,
          active: false,
          warning: true,
          vx: 0,
          vy: 0,
          originX: startX,
          originY: y,
          ephemeral: true,
        });
        this.hooks.audio.playSfx('snowSlide');
      },
    };

    // Update regular enemies
    for (const e of this.enemies) {
      if (e.state === 'dead') continue;
      updateEnemy(e, dt, this.player.x, this.player.y, camLeft, camRight, this.difficulty, cb);

      const eBox = getEnemyHitbox(e);

      // Contact damage (with stomp check on non-armored enemies!)
      if (rectsOverlap(pBox, eBox)) {
        const isStomp =
          this.player.vy > 80 &&
          this.player.y - this.player.vy * dt <= eBox.y + 18 &&
          e.type !== 'armored';
        if (isStomp) {
          this.player.vy = -440;
          e.hp -= 2;
          e.hurtFlash = 0.16;
          if (e.hp <= 0) {
            e.state = 'dead';
            this.score += 150;
            this.hooks.audio.playSfx('defeat');
            this.spawnBurst(e.x, e.y - e.h / 2, 0x4be8ff, 14);
            const sp = this.enemySprites.get(e.id);
            if (sp) sp.setVisible(false);
          } else {
            this.hooks.audio.playSfx('hit');
          }
        } else {
          const contactHurtBox: Rect = {
            x: pBox.x + 4,
            y: pBox.y + 4,
            w: Math.max(8, pBox.w - 8),
            h: Math.max(8, pBox.h - 6),
          };
          if (rectsOverlap(contactHurtBox, eBox)) {
            this.damagePlayer(e.x);
          }
        }
      }
    }

    // Update boss
    if (this.boss) {
      updateBoss(this.boss, dt, this.player.x, this.difficulty, cb);
      if (this.boss.state !== 'defeated' && this.boss.active) {
        const bBox = getBossHitbox(this.boss);
        if (this.boss.state !== 'vulnerable' && rectsOverlap(pBox, bBox)) {
          this.damagePlayer(this.boss.x);
        }
      }
    }
  }

  private updateProjectiles(dt: number): void {
    const pBox = this.player.getHitbox();
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      pr.life -= dt;

      const prRect: Rect = { x: pr.x - pr.w / 2, y: pr.y - pr.h / 2, w: pr.w, h: pr.h };

      // Stop projectiles on solid platforms (never shoot through walls!)
      let hitWall = false;
      for (const p of this.platforms) {
        if (p.collapseState === 'fallen') continue;
        if (rectsOverlap(prRect, { x: p.x, y: p.y, w: p.w, h: p.h })) {
          hitWall = true;
          break;
        }
      }

      if (hitWall || pr.life <= 0) {
        if (hitWall) this.spawnBurst(pr.x, pr.y, pr.color, 7);
        this.projectiles.splice(i, 1);
        continue;
      }

      if (pr.fromPlayer) {
        // Check hit against regular enemies
        let hitTarget = false;
        for (const e of this.enemies) {
          if (e.state === 'dead') continue;
          const eBox = getEnemyHitbox(e);
          if (rectsOverlap(prRect, eBox)) {
            hitTarget = true;
            e.hp -= 1;
            e.hurtFlash = 0.16;
            this.spawnBurst(pr.x, pr.y, 0x4be8ff, 10);
            if (e.hp <= 0) {
              e.state = 'dead';
              this.score += e.type === 'armored' ? 250 : 150;
              this.hooks.audio.playSfx('defeat');
              this.spawnBurst(e.x, e.y - e.h / 2, 0xffaa44, 16);
              const sp = this.enemySprites.get(e.id);
              if (sp) sp.setVisible(false);
            } else {
              this.hooks.audio.playSfx('hit');
            }
            break;
          }
        }

        // Check hit against active Boss
        if (!hitTarget && this.boss && this.boss.active && this.boss.state !== 'defeated') {
          const bBox = getBossHitbox(this.boss);
          if (rectsOverlap(prRect, bBox)) {
            hitTarget = true;
            this.boss.hp -= 1;
            this.boss.hurtFlash = 0.18;
            this.score += 100;
            this.spawnBurst(pr.x, pr.y, 0x4be8ff, 14);
            if (this.boss.hp <= 0) {
              this.boss.state = 'defeated';
              this.score += 1000;
              this.hooks.audio.playSfx('victory');
              this.triggerShake(0.45, 9);
              this.spawnBurst(this.boss.x, this.boss.y - 55, 0x57f0ff, 34);
              this.hooks.ui.showBanner(`${this.boss.def.name} DEFEATED! Enter the Rift Portal!`, false, 4000);
              this.checkPortalUnlock();
            } else {
              this.hooks.audio.playSfx('hit');
            }
          }
        }

        if (hitTarget) {
          this.projectiles.splice(i, 1);
        }
        continue;
      }

      if (rectsOverlap(pBox, prRect)) {
        this.damagePlayer(pr.x);
        this.projectiles.splice(i, 1);
      }
    }
  }

  private updateShardsAndPortal(): void {
    const pBox = this.player.getHitbox();

    for (const s of this.shards) {
      if (s.collected) continue;
      s.y = s.baseY + Math.sin(this.worldClock * 3.4 + s.x * 0.01) * 6;
      s.sprite.setPosition(s.x, s.y);

      const sBox: Rect = { x: s.x - 16, y: s.y - 20, w: 32, h: 40 };
      if (rectsOverlap(pBox, sBox)) {
        s.collected = true;
        s.sprite.setVisible(false);
        this.shardsCollected++;
        this.score += s.optional ? 250 : 125;
        this.hooks.audio.playSfx('shard');
        this.spawnBurst(s.x, s.y, 0x4be8ff, 12);
        this.checkPortalUnlock();
        this.syncUI(true);
      }
    }

    // Check portal entry
    const portalBox: Rect = {
      x: this.levelDef.portal.x - 36,
      y: this.levelDef.portal.y - 96,
      w: 72,
      h: 96,
    };
    if (rectsOverlap(pBox, portalBox)) {
      if (this.portalUnlocked) {
        this.player.victorious = true;
        this.player.state = 'victory';
        this.score += this.player.lives * 200;
        this.hooks.audio.playSfx('portalEnter');
        this.spawnBurst(this.levelDef.portal.x, this.levelDef.portal.y - 48, 0x57f0ff, 26);
        this.victorySequenceTimer = 0.75;
      } else {
        const bossAlive = this.boss && this.boss.state !== 'defeated';
        const msg = bossAlive
          ? `Defeat ${this.boss!.def.name} & collect ${this.levelDef.requiredShards} Rift Shards!`
          : `Collect ${this.levelDef.requiredShards - this.shardsCollected} more Rift Shard(s) to unlock the Portal!`;
        this.hooks.ui.showBanner(msg, true, 2200);
      }
    }
  }

  private checkPortalUnlock(): void {
    const bossCleared = !this.boss || this.boss.state === 'defeated';
    if (!this.portalUnlocked && this.shardsCollected >= this.levelDef.requiredShards && bossCleared) {
      this.portalUnlocked = true;
      this.portalSprite.setAlpha(1);
      this.hooks.audio.playSfx('portalUnlock');
      this.hooks.ui.showBanner('RIFT PORTAL UNLOCKED! Proceed to the exit!', false, 3000);
    }
  }

  private spawnBurst(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      if (this.particles.length > 140) break;
      const angle = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 170;
      const maxLife = 0.25 + Math.random() * 0.35;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 40,
        size: 2.5 + Math.random() * 3.5,
        color,
        alpha: 1,
        life: maxLife,
        maxLife,
      });
    }
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 320 * dt;
      p.alpha = p.life / p.maxLife;
    }
  }

  private updateWeather(dt: number): void {
    const w = Math.max(800, this.scale.width);
    const h = Math.max(450, this.scale.height);
    for (const f of this.weather) {
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      if (f.x < -10) f.x = w + 10;
      if (f.x > w + 10) f.x = -10;
      if (f.y < -10) f.y = h + 10;
      if (f.y > h + 10) f.y = -10;
    }
  }

  private triggerShake(duration: number, intensity: number): void {
    this.shakeTimer = Math.max(this.shakeTimer, duration);
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
  }

  private updateCamera(dt: number): void {
    const cam = this.cameras.main;
    const targetX = this.player.x + this.player.facing * 65 - cam.width * 0.42;
    const targetY = this.player.y - cam.height * 0.62;
    cam.scrollX += (targetX - cam.scrollX) * Math.min(1, dt * 7.5);
    cam.scrollY += (targetY - cam.scrollY) * Math.min(1, dt * 5.0);

    if (this.shakeTimer > 0) {
      this.shakeTimer -= dt;
      cam.scrollX += (Math.random() - 0.5) * this.shakeIntensity;
      cam.scrollY += (Math.random() - 0.5) * this.shakeIntensity;
    } else {
      this.shakeIntensity = 0;
    }

    // Parallax scrolling on background TileSprite
    this.bgTile.tilePositionX = cam.scrollX * 0.28;
  }

  private renderWorld(): void {
    const theme = WORLD_THEMES[this.levelDef.world];
    const g = this.worldGfx;
    const fx = this.fxGfx;
    g.clear();
    fx.clear();

    // 1. Draw platforms with strong high-contrast outlines (critical for Himal World snow visibility!)
    for (const p of this.platforms) {
      if (p.collapseState === 'fallen') continue;
      const shakeX = p.collapseState === 'shaking' ? (Math.random() - 0.5) * 5 : 0;
      const px = p.x + shakeX;
      const py = p.y;

      let fill = theme.platformFill;
      if (p.def.kind === 'bridge') fill = theme.bridgeFill;
      else if (p.def.kind === 'moving') fill = theme.movingFill;
      else if (p.def.kind === 'collapsing') fill = theme.collapsingFill;

      // Dark outer border for strong contrast
      g.fillStyle(theme.platformOutline, 1);
      g.fillRoundedRect(px - 3, py - 3, p.w + 6, p.h + 6, 5);

      // Main body
      g.fillStyle(fill, 1);
      g.fillRoundedRect(px, py, p.w, p.h, 4);

      // Sculpted stone/rock strata texture lines for rich depth
      if (p.h >= 40) {
        g.fillStyle(0xffffff, 0.05);
        g.fillRect(px + 4, py + 16, p.w - 8, 6);
        g.fillStyle(0x000000, 0.16);
        for (let sy = py + 28; sy < py + p.h - 10; sy += 26) {
          g.fillRect(px + 4, sy, p.w - 8, 3);
        }
        for (let sx = px + 36; sx < px + p.w - 20; sx += 58) {
          g.fillRect(sx, py + 14, 3, Math.min(p.h - 20, 44));
        }
      }

      // Top cap (moss / volcanic crust / snow-ice cap)
      if (p.def.kind !== 'low_ceiling') {
        g.fillStyle(p.def.kind === 'ice' ? 0xd8f5ff : theme.platformTop, 1);
        g.fillRect(px + 2, py + 1, p.w - 4, 8);
        // Dark separation line beneath snow cap for crisp silhouette
        g.fillStyle(theme.platformOutline, 0.75);
        g.fillRect(px + 2, py + 9, p.w - 4, 2);
      } else {
        // Low-ceiling rock/icicle overhang with clear downward chevron cue
        g.fillStyle(0x7be2ff, 0.85);
        for (let ix = px + 14; ix < px + p.w - 14; ix += 24) {
          g.fillTriangle(ix - 6, py + p.h, ix + 6, py + p.h, ix, py + p.h + 9);
        }
      }

      // Cracks on collapsing platforms
      if (p.def.kind === 'collapsing') {
        g.lineStyle(2, 0x110a08, 0.85);
        g.lineBetween(px + p.w * 0.3, py + 4, px + p.w * 0.38, py + p.h - 4);
        g.lineBetween(px + p.w * 0.68, py + 4, px + p.w * 0.6, py + p.h - 4);
      }
    }

    // 2. Draw hazards
    for (const h of this.hazards) {
      if (h.def.kind === 'spikes') {
        const count = Math.max(2, Math.floor(h.w / 16));
        const sw = h.w / count;
        for (let i = 0; i < count; i++) {
          const sx = h.x + i * sw;
          g.fillStyle(theme.spikeOutline, 1);
          g.fillTriangle(sx - 1, h.y + h.h, sx + sw + 1, h.y + h.h, sx + sw / 2, h.y - 2);
          g.fillStyle(theme.spikeFill, 1);
          g.fillTriangle(sx + 2, h.y + h.h, sx + sw - 2, h.y + h.h, sx + sw / 2, h.y + 2);
        }
      } else if (h.def.kind === 'lava') {
        g.fillStyle(0xd93814, 0.94);
        g.fillRect(h.x, h.y, h.w, h.h);
        g.fillStyle(0xffa726, 0.9);
        const wave = Math.sin(this.worldClock * 4.5) * 4;
        g.fillRect(h.x, h.y + wave * 0.3, h.w, 8);
      } else if (h.def.kind === 'barrier') {
        // Emitters top & bottom
        g.fillStyle(0x141824, 1);
        g.fillRect(h.x - 4, h.y - 6, h.w + 8, 10);
        g.fillRect(h.x - 4, h.y + h.h - 4, h.w + 8, 10);
        if (h.active) {
          fx.fillStyle(0xc855ff, 0.45);
          fx.fillRect(h.x - 4, h.y, h.w + 8, h.h);
          fx.fillStyle(0x64f0ff, 0.95);
          fx.fillRect(h.x + 4, h.y, h.w - 8, h.h);
        } else if (h.warning) {
          fx.lineStyle(2, 0xff5577, 0.85);
          fx.lineBetween(h.x + h.w / 2, h.y, h.x + h.w / 2, h.y + h.h);
        }
      } else if (h.def.kind === 'falling_rock') {
        if (h.warning) {
          const pulse = 0.55 + Math.sin(this.worldClock * 18) * 0.45;
          fx.lineStyle(2, 0xff4769, pulse * 0.65);
          fx.lineBetween(h.originX + h.w / 2, h.originY + 20, h.originX + h.w / 2, this.levelDef.height - 110);
          fx.fillStyle(0xff3b5c, pulse);
          fx.fillTriangle(
            h.originX + h.w / 2,
            h.originY - 12,
            h.originX + h.w / 2 - 14,
            h.originY + 14,
            h.originX + h.w / 2 + 14,
            h.originY + 14
          );
        } else if (h.active) {
          fx.fillStyle(0x090d16, 1);
          fx.fillCircle(h.x + h.w / 2, h.y + h.h / 2, h.w * 0.54);
          fx.fillStyle(0x55647a, 1);
          fx.fillCircle(h.x + h.w / 2, h.y + h.h / 2, h.w * 0.45);
          fx.fillStyle(0xc8e4ff, 0.7);
          fx.fillCircle(h.x + h.w * 0.38, h.y + h.h * 0.35, h.w * 0.16);
        }
      } else if (h.def.kind === 'snow_slide') {
        if (h.warning) {
          const pulse = 0.5 + Math.sin(this.worldClock * 18) * 0.5;
          fx.fillStyle(0xff3b5c, pulse);
          fx.fillRoundedRect(h.originX - 24, h.originY - 10, 48, 28, 6);
          fx.lineStyle(3, 0xffcf56, pulse);
          const dir = h.def.direction ?? -1;
          fx.lineBetween(h.originX, h.originY + 14, h.originX + dir * 95, h.originY + 14);
        } else if (h.active) {
          // Dark-outlined rolling snow wave so it stands out sharply against Himal snow!
          fx.fillStyle(0x0a172e, 0.95);
          fx.fillRoundedRect(h.x - 3, h.y - 3, h.w + 6, h.h + 6, 10);
          fx.fillStyle(0x9be2ff, 0.95);
          fx.fillRoundedRect(h.x, h.y, h.w, h.h, 8);
          fx.fillStyle(0xffffff, 0.9);
          fx.fillRoundedRect(h.x + 6, h.y + 4, h.w - 14, h.h * 0.42, 5);
        }
      }
    }

    // 3. Portal aura when unlocked
    if (this.portalUnlocked) {
      const pulse = 38 + Math.sin(this.worldClock * 5) * 6;
      fx.lineStyle(3, 0x57f0ff, 0.8);
      fx.strokeCircle(this.levelDef.portal.x, this.levelDef.portal.y - 52, pulse);
    }

    // 4. Sync enemy sprites & draw aiming lasers
    for (const e of this.enemies) {
      const sp = this.enemySprites.get(e.id);
      if (!sp) continue;
      if (e.state === 'dead') {
        sp.setVisible(false);
        continue;
      }
      sp.setVisible(true);
      const bobRate = e.chasing ? 16 : 8;
      const bob = e.type === 'patrol' || e.type === 'armored' ? Math.abs(Math.sin(e.phaseClock * bobRate)) * (e.chasing ? 4.5 : 3) : 0;
      sp.setPosition(e.x, e.y - bob);
      sp.setFlipX(e.facing < 0);
      if (e.hurtFlash > 0) {
        sp.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
      } else {
        sp.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
      }

      // Draw clear aiming warning laser for Himal gunners & Abyss shooters
      if (e.state === 'aiming') {
        const pulse = 0.5 + Math.sin(this.worldClock * 26) * 0.5;
        const mx = e.x + (e.fireAxis === 'horizontal' ? e.aimDirX * 22 : 0);
        const my = e.fireAxis === 'horizontal' ? e.y - 36 : e.y - 16;
        const ex = mx + e.aimDirX * 420;
        const ey = my + e.aimDirY * 320;
        fx.lineStyle(2.5, 0xff2e55, 0.5 + pulse * 0.5);
        fx.lineBetween(mx, my, ex, ey);
        // Bright warning exclamation ring above enemy head
        fx.fillStyle(0xff2e55, 0.95);
        fx.fillCircle(e.x, e.y - e.h - 14, 7 + pulse * 2);
      }
    }

    // 5. Sync Boss sprite
    if (this.boss && this.bossSprite) {
      if (this.boss.state === 'defeated') {
        this.bossSprite.setAlpha(Math.max(0, 1 - this.boss.defeatTimer * 1.4));
      } else {
        this.bossSprite.setAlpha(1);
        this.bossSprite.setPosition(this.boss.x, this.boss.y);
        // enemy_boss sprite natively faces LEFT, so flip when facing RIGHT
        this.bossSprite.setFlipX(this.boss.facing > 0);
        if (this.boss.hurtFlash > 0) {
          this.bossSprite.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
        } else if (this.boss.state === 'telegraph') {
          this.bossSprite.setTint(0xff5577).setTintMode(Phaser.TintModes.MULTIPLY);
        } else if (this.boss.state === 'vulnerable') {
          this.bossSprite.setTint(0x72f0ff).setTintMode(Phaser.TintModes.MULTIPLY);
        } else if (this.boss.def.id === 'wilds_guardian') {
          this.bossSprite.setTint(0x9ee8a6).setTintMode(Phaser.TintModes.MULTIPLY);
        } else if (this.boss.def.id === 'abyss_dreadnought') {
          this.bossSprite.setTint(0xffa07a).setTintMode(Phaser.TintModes.MULTIPLY);
        } else {
          this.bossSprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      }
    }

    // 6. Sync Player sprite + Energy Blaster Muzzle Flash
    this.playerGlowSprite.setPosition(this.player.x, this.player.y + 4);
    this.playerGlowSprite.setFlipX(this.player.facing < 0);
    this.playerGlowSprite.setFrame(this.player.getSpriteFrameIndex());
    this.playerSprite.setPosition(this.player.x, this.player.y + 4);
    this.playerSprite.setFlipX(this.player.facing < 0);
    this.playerSprite.setFrame(this.player.getSpriteFrameIndex());

    // Keep the character fully opaque; pulse the larger cyan silhouette
    // instead of dimming the sprite during its brief invulnerability window.
    const sy = this.player.crouching || this.player.sliding ? 0.185 : 0.24;
    const sx = this.player.sliding ? 0.265 : 0.24;
    this.playerSprite.setScale(sx, sy);
    this.playerGlowSprite.setScale(sx * 1.13, sy * 1.13);
    const invulnerabilityPulse =
      this.player.invulnTimer > 0 &&
      Math.floor(this.worldClock * 18) % 2 === 0 &&
      !this.player.dead;
    this.playerSprite.setAlpha(1);
    this.playerGlowSprite.setAlpha(this.player.dead ? 0.18 : invulnerabilityPulse ? 0.88 : 0.48);

    if (this.muzzleFlashTimer > 0 && !this.player.dead) {
      const muzzle = this.player.getMuzzlePosition();
      const dir = this.player.facing;
      const ratio = this.muzzleFlashTimer / 0.065;
      const r = 10 + ratio * 7;
      // Outer cyan bloom
      fx.fillStyle(0x4be8ff, 0.55 * ratio);
      fx.fillCircle(muzzle.x + dir * 4, muzzle.y, r * 1.15);
      // Directional muzzle cone flare
      fx.fillStyle(0x9ef7ff, 0.9);
      fx.fillTriangle(
        muzzle.x,
        muzzle.y - 7 * ratio,
        muzzle.x,
        muzzle.y + 7 * ratio,
        muzzle.x + dir * (22 * ratio + 6),
        muzzle.y
      );
      // Bright white hot core
      fx.fillStyle(0xffffff, 0.95);
      fx.fillCircle(muzzle.x + dir * 3, muzzle.y, 5.5 * ratio + 2);
    }

    // 7. Draw projectiles (high-contrast dark outer ring + bright core + plasma trail for player shots)
    for (const pr of this.projectiles) {
      if (pr.fromPlayer) {
        const dir = pr.vx >= 0 ? 1 : -1;
        // Soft trailing energy wake
        fx.fillStyle(0x4be8ff, 0.35);
        fx.fillRoundedRect(
          pr.x - pr.w / 2 - (dir > 0 ? 14 : 0),
          pr.y - pr.h / 2 - 1,
          pr.w + 14,
          pr.h + 2,
          5
        );
        // Dark crisp outline for readability against snow & bright skies
        fx.fillStyle(0x06101e, 0.95);
        fx.fillRoundedRect(pr.x - pr.w / 2 - 2.5, pr.y - pr.h / 2 - 2.5, pr.w + 5, pr.h + 5, 5);
        // Glowing cyan energy bolt
        fx.fillStyle(pr.color, 1);
        fx.fillRoundedRect(pr.x - pr.w / 2, pr.y - pr.h / 2, pr.w, pr.h, 4);
        // White-hot plasma core
        fx.fillStyle(0xffffff, 0.95);
        fx.fillRoundedRect(pr.x - pr.w * 0.35, pr.y - pr.h * 0.25, pr.w * 0.7, pr.h * 0.5, 2);
      } else {
        fx.fillStyle(0x060912, 1);
        fx.fillRoundedRect(pr.x - pr.w / 2 - 3, pr.y - pr.h / 2 - 3, pr.w + 6, pr.h + 6, 5);
        fx.fillStyle(pr.color, 1);
        fx.fillRoundedRect(pr.x - pr.w / 2, pr.y - pr.h / 2, pr.w, pr.h, 4);
        fx.fillStyle(0xffffff, 0.9);
        fx.fillRoundedRect(pr.x - pr.w / 4, pr.y - pr.h / 4, pr.w / 2, pr.h / 2, 2);
      }
    }

    // 8. Draw particles
    for (const pt of this.particles) {
      fx.fillStyle(pt.color, pt.alpha);
      fx.fillCircle(pt.x, pt.y, pt.size);
    }

    // 9. Draw screen-space weather (spores / embers / Himal blizzard snow)
    const wg = this.weatherGfx;
    wg.clear();
    for (const f of this.weather) {
      wg.fillStyle(theme.particleColor, f.alpha);
      wg.fillCircle(f.x, f.y, f.size);
    }
  }

  private syncUI(force: boolean): void {
    const now = performance.now();
    if (!force && now - this.lastHudSync < 80) return;
    this.lastHudSync = now;

    const progress =
      this.levelDef.width > 0
        ? Math.min(100, Math.max(0, ((this.player.x - this.levelDef.spawn.x) / (this.levelDef.portal.x - this.levelDef.spawn.x)) * 100))
        : 0;

    this.hooks.ui.syncScreen(
      this.getRuntimeState(),
      this.levelDef.name,
      progress,
      this.boss?.def.name,
      this.boss?.phase
    );
  }
}
