export type Difficulty = 'easy' | 'medium' | 'hard';
export type WorldId = 1 | 2 | 3;

export type GameScreen =
  | 'title'
  | 'playing'
  | 'paused'
  | 'level_complete'
  | 'gameover'
  | 'campaign_victory';

export type PlayerAnimState =
  | 'idle'
  | 'walk'
  | 'run'
  | 'jump'
  | 'fall'
  | 'land'
  | 'crouch'
  | 'slide'
  | 'attack'
  | 'hurt'
  | 'death'
  | 'victory';

export type PlatformKind = 'solid' | 'moving' | 'collapsing' | 'bridge' | 'ice' | 'low_ceiling';

export interface PlatformDef {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: PlatformKind;
  // Moving platform parameters
  moveAxis?: 'x' | 'y';
  moveRange?: number;
  moveSpeed?: number;
}

export type HazardKind = 'spikes' | 'lava' | 'barrier' | 'falling_rock' | 'snow_slide';

export interface HazardDef {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: HazardKind;
  // For falling rocks & snow slides: periodic interval and trigger radius
  interval?: number;
  // For snow slides: 'high' requires crouch/slide, 'low' requires jump
  slideHeight?: 'high' | 'low';
  speed?: number;
  direction?: -1 | 1;
}

export type EnemyArchetype = 'patrol' | 'jumper' | 'flyer' | 'armored' | 'shooter' | 'gunner';

export interface EnemyDef {
  x: number;
  y: number;
  type: EnemyArchetype;
  patrolMinX?: number;
  patrolMaxX?: number;
  // For gunners/shooters: strictly horizontal or vertical
  fireAxis?: 'horizontal' | 'vertical';
  facing?: -1 | 1;
  minDifficulty?: Difficulty;
}

export interface BossDef {
  id: 'wilds_guardian' | 'abyss_dreadnought' | 'himal_titan';
  name: string;
  x: number;
  y: number;
  arenaMinX: number;
  arenaMaxX: number;
  maxHp: number;
}

export interface ShardDef {
  x: number;
  y: number;
  optional?: boolean;
}

export interface LevelDef {
  id: number; // 1..15
  world: WorldId;
  name: string;
  subtitle: string;
  width: number;
  height: number;
  spawn: { x: number; y: number };
  portal: { x: number; y: number };
  requiredShards: number;
  tip?: string;
  platforms: PlatformDef[];
  hazards: HazardDef[];
  enemies: EnemyDef[];
  shards: ShardDef[];
  boss?: BossDef;
}

export interface SaveData {
  schemaVersion: number;
  unlockedLevel: number; // 1..15
  highScore: number;
  bestLevelScores: Record<number, number>;
  difficulty: Difficulty;
  touchMode: 'auto' | 'on' | 'off';
  bgmVolume: number;
  sfxVolume: number;
  muted: boolean;
}

export interface GameRuntimeState {
  screen: GameScreen;
  score: number;
  lives: number;
  maxLives: number;
  level: number;
  world: WorldId;
  difficulty: Difficulty;
  shardsCollected: number;
  shardsRequired: number;
  portalUnlocked: boolean;
  bossActive: boolean;
  bossHp: number;
  bossMaxHp: number;
  player: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    state: PlayerAnimState;
    grounded: boolean;
    crouching: boolean;
    sliding: boolean;
  };
}

export interface GameHandle {
  state: GameRuntimeState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startLevel(levelId: number, difficulty?: Difficulty): void;
  getLevelCount(): number;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
