export type GameScreen = 'title' | 'playing' | 'roundover' | 'gameover';
export type GameMode = 'cpu' | '2p';
export type Difficulty = 'easy' | 'medium' | 'hard';

export type FighterState =
  | 'idle'
  | 'walk'
  | 'run'
  | 'jump'
  | 'land'
  | 'quickPunch'
  | 'heavyPunch'
  | 'normalKick'
  | 'heavyKick'
  | 'dodge'
  | 'block'
  | 'hitstun'
  | 'tornadoKick'
  | 'koNormal'
  | 'koCinematicFly'
  | 'koCinematicFall'
  | 'koGround'
  | 'victory';

export interface Vec2 {
  x: number;
  y: number;
}

export interface SkeletonPose {
  /** Hip center offset relative to fighter feet (0, 0), negative y is up */
  hip: Vec2;
  /** Spine midpoint */
  chest: Vec2;
  /** Neck / shoulder base */
  neck: Vec2;
  /** Head center */
  head: Vec2;
  /** Front (near) arm */
  fShoulder: Vec2;
  fElbow: Vec2;
  fHand: Vec2;
  /** Back (far) arm */
  bShoulder: Vec2;
  bElbow: Vec2;
  bHand: Vec2;
  /** Front (near) leg */
  fKnee: Vec2;
  fFoot: Vec2;
  /** Back (far) leg */
  bKnee: Vec2;
  bFoot: Vec2;
  /** Optional 3D-like Y-axis spin angle in radians (used for Tornado Kick 360 rotation) */
  spinY?: number;
  /** Optional full-body 2D pitch rotation in radians (used for KO tumbling) */
  bodyAngle?: number;
}

export interface AttackSpec {
  id: 'quickPunch' | 'heavyPunch' | 'normalKick' | 'heavyKick' | 'tornadoKick';
  damage: number;
  chipDamage: number;
  knockbackX: number;
  knockbackY: number;
  hitstun: number;
  hitstop: number;
  shake: number;
  duration: number;
  activeStart: number; // normalized 0..1
  activeEnd: number;   // normalized 0..1
  hitRadius: number;
  limb: 'fHand' | 'bHand' | 'fFoot' | 'bFoot';
  energyGain: number;
  energyCost: number;
  isHeavy: boolean;
  isTornado?: boolean;
}

export interface Afterimage {
  x: number;
  y: number;
  facing: 1 | -1;
  pose: SkeletonPose;
  alpha: number;
  color: string;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  gravity: number;
  type: 'spark' | 'dust' | 'ring' | 'slash' | 'splinter';
  angle?: number;
  vAngle?: number;
  maxRadius?: number;
}

export interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

export interface FighterInput {
  left: boolean;
  right: boolean;
  jumpPressed: boolean;
  quickPunchPressed: boolean;
  heavyPunchPressed: boolean;
  normalKickPressed: boolean;
  heavyKickPressed: boolean;
  dodgePressed: boolean;
  blockHeld: boolean;
  tornadoPressed: boolean;
}

export interface ChargeSlotState {
  active: boolean;
  elapsed: number;
  progress: number; // 0..1
  triggered: boolean;
}

export const CONSTANTS = {
  /** Exact hold-to-charge duration in seconds */
  CHARGE_TIME: 0.55,
  /** World arena coordinate system */
  WORLD_WIDTH: 1200,
  WORLD_HEIGHT: 620,
  GROUND_Y: 515,
  BASE_WALL_LEFT: 75,
  BASE_WALL_RIGHT: 1125,
  /** Fighter physics */
  GRAVITY: 2100,
  MOVE_ACCEL: 2900,
  AIR_ACCEL: 1700,
  MAX_WALK_SPEED: 340,
  MAX_RUN_SPEED: 430,
  GROUND_FRICTION: 2400,
  AIR_DRAG: 120,
  JUMP_VELOCITY: -810,
  DODGE_SPEED: 640,
  DODGE_DURATION: 0.28,
  /** Combat */
  MAX_HP: 280,
  MAX_ENERGY: 100,
  START_ENERGY: 45,
  TORNADO_COST: 45,
  ROUNDS_TO_WIN: 2,
  ROUND_TIME: 99,
  WALL_CLOSE_START_TIME: 70,
  WALL_MAX_INSET: 140,
  /** Stickman dimensions */
  HEAD_RADIUS: 14.5,
  LIMB_WIDTH: 11.5,
  TORSO_WIDTH: 13.5,
  BODY_RADIUS: 26,
  FIGHTER_HEIGHT: 132,
} as const;

export const ATTACK_SPECS: Record<AttackSpec['id'], AttackSpec> = {
  quickPunch: {
    id: 'quickPunch',
    damage: 7,
    chipDamage: 2,
    knockbackX: 225,
    knockbackY: -60,
    hitstun: 0.25,
    hitstop: 0.048,
    shake: 4,
    duration: 0.31,
    activeStart: 0.27,
    activeEnd: 0.56,
    hitRadius: 28,
    limb: 'fHand',
    energyGain: 7,
    energyCost: 0,
    isHeavy: false,
  },
  heavyPunch: {
    id: 'heavyPunch',
    damage: 16,
    chipDamage: 4,
    knockbackX: 540,
    knockbackY: -220,
    hitstun: 0.46,
    hitstop: 0.105,
    shake: 11,
    duration: 0.58,
    activeStart: 0.33,
    activeEnd: 0.58,
    hitRadius: 34,
    limb: 'bHand',
    energyGain: 12,
    energyCost: 0,
    isHeavy: true,
  },
  normalKick: {
    id: 'normalKick',
    damage: 10,
    chipDamage: 3,
    knockbackX: 330,
    knockbackY: -110,
    hitstun: 0.31,
    hitstop: 0.064,
    shake: 6,
    duration: 0.41,
    activeStart: 0.29,
    activeEnd: 0.58,
    hitRadius: 32,
    limb: 'fFoot',
    energyGain: 9,
    energyCost: 0,
    isHeavy: false,
  },
  heavyKick: {
    id: 'heavyKick',
    damage: 20,
    chipDamage: 5,
    knockbackX: 660,
    knockbackY: -290,
    hitstun: 0.52,
    hitstop: 0.125,
    shake: 13,
    duration: 0.64,
    activeStart: 0.35,
    activeEnd: 0.61,
    hitRadius: 36,
    limb: 'bFoot',
    energyGain: 14,
    energyCost: 0,
    isHeavy: true,
  },
  tornadoKick: {
    id: 'tornadoKick',
    damage: 30,
    chipDamage: 8,
    knockbackX: 840,
    knockbackY: -440,
    hitstun: 0.66,
    hitstop: 0.155,
    shake: 18,
    duration: 0.96,
    activeStart: 0.44,
    activeEnd: 0.68,
    hitRadius: 46,
    limb: 'fFoot',
    energyGain: 0,
    energyCost: CONSTANTS.TORNADO_COST,
    isHeavy: true,
    isTornado: true,
  },
};

export interface GameStateSnapshot {
  screen: GameScreen;
  mode: GameMode;
  difficulty: Difficulty;
  round: number;
  timer: number;
  score: number;
  lives: number;
  cinematicKO: boolean;
  player: {
    x: number;
    y: number;
    hp: number;
    energy: number;
    state: FighterState;
    wins: number;
  };
  opponent: {
    x: number;
    y: number;
    hp: number;
    energy: number;
    state: FighterState;
    wins: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startMatch(mode?: GameMode, difficulty?: Difficulty): void;
  triggerTornadoKOForTest?: () => void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
