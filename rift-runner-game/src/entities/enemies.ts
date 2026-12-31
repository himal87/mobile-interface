import type { BossDef, Difficulty, EnemyArchetype, EnemyDef, WorldId } from '../types';
import type { Rect } from './player';

export interface Projectile {
  id: number;
  x: number;
  y: number;
  vx: number; // Strictly horizontal (vy === 0) OR strictly vertical (vx === 0)
  vy: number;
  w: number;
  h: number;
  life: number;
  color: number;
  fromBoss?: boolean;
  fromPlayer?: boolean;
}

export interface EnemyEntity {
  id: number;
  type: EnemyArchetype;
  world: WorldId;
  x: number;
  y: number; // bottom-center for ground enemies, center for flyers
  vx: number;
  vy: number;
  w: number;
  h: number;
  facing: -1 | 1;
  hp: number;
  maxHp: number;
  patrolMinX: number;
  patrolMaxX: number;
  baseY: number;
  fireAxis: 'horizontal' | 'vertical';
  state: 'patrol' | 'aiming' | 'cooldown' | 'hurt' | 'dead';
  timer: number;
  aimDuration: number;
  aimDirX: number; // -1, 0, or 1
  aimDirY: number; // -1, 0, or 1 (never both non-zero!)
  hurtFlash: number;
  jumpTimer: number;
  phaseClock: number;
  chasing: boolean;
}

export interface BossEntity {
  def: BossDef;
  x: number;
  y: number; // bottom-center
  vx: number;
  vy: number;
  w: number;
  h: number;
  facing: -1 | 1;
  hp: number;
  maxHp: number;
  phase: 1 | 2 | 3;
  active: boolean;
  state: 'idle' | 'telegraph' | 'charge' | 'slam' | 'volley' | 'vulnerable' | 'defeated';
  stateTimer: number;
  attackIndex: number;
  hurtFlash: number;
  defeatTimer: number;
}

let nextEntityId = 1;

export function createEnemyEntity(
  def: EnemyDef,
  world: WorldId,
  difficulty: Difficulty
): EnemyEntity {
  const isFlyer = def.type === 'flyer';
  const isArmored = def.type === 'armored';
  const isGunner = def.type === 'gunner' || def.type === 'shooter';

  // Fair aiming warning delay (1.2s–2.1s) for gunners/shooters
  const aimDuration =
    difficulty === 'easy' ? 2.1 : difficulty === 'hard' ? 1.25 : 1.65;

  const hp = isArmored ? (difficulty === 'hard' ? 4 : 3) : isGunner ? 2 : 2;
  const w = isArmored ? 44 : isFlyer ? 40 : 34;
  const h = isArmored ? 54 : isFlyer ? 36 : 48;

  return {
    id: nextEntityId++,
    type: def.type,
    world,
    x: def.x,
    y: def.y,
    vx: def.type === 'patrol' || isArmored || isFlyer ? 85 : 0,
    vy: 0,
    w,
    h,
    facing: def.facing ?? -1,
    hp,
    maxHp: hp,
    patrolMinX: def.patrolMinX ?? def.x - 110,
    patrolMaxX: def.patrolMaxX ?? def.x + 110,
    baseY: def.y,
    fireAxis: def.fireAxis ?? 'horizontal',
    state: 'patrol',
    timer: 0,
    aimDuration,
    aimDirX: def.facing ?? -1,
    aimDirY: 0,
    hurtFlash: 0,
    jumpTimer: 1.4,
    phaseClock: Math.random() * Math.PI * 2,
    chasing: false,
  };
}

export function getEnemyHitbox(e: EnemyEntity): Rect {
  if (e.type === 'flyer') {
    return { x: e.x - e.w / 2, y: e.y - e.h / 2, w: e.w, h: e.h };
  }
  return { x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h };
}

export function createBossEntity(def: BossDef): BossEntity {
  return {
    def,
    x: def.x,
    y: def.y,
    vx: 0,
    vy: 0,
    w: 76,
    h: 102,
    facing: -1,
    hp: def.maxHp,
    maxHp: def.maxHp,
    phase: 1,
    active: false,
    state: 'idle',
    stateTimer: 1.2,
    attackIndex: 0,
    hurtFlash: 0,
    defeatTimer: 0,
  };
}

export function getBossHitbox(b: BossEntity): Rect {
  return { x: b.x - b.w / 2, y: b.y - b.h, w: b.w, h: b.h };
}

export interface EnemyStepCallbacks {
  hasLineOfSight: (x1: number, y1: number, x2: number, y2: number) => boolean;
  onGunWarn: () => void;
  onGunFire: (proj: Projectile) => void;
  onBossRoar: () => void;
  onBossRockSpawn: (x: number) => void;
  onBossSnowSlide: (slideHeight: 'high' | 'low', fromRight: boolean) => void;
}

export function updateEnemy(
  e: EnemyEntity,
  dt: number,
  playerX: number,
  playerY: number,
  cameraLeft: number,
  cameraRight: number,
  difficulty: Difficulty,
  cb: EnemyStepCallbacks
): void {
  if (e.state === 'dead') return;
  e.phaseClock += dt;
  e.hurtFlash = Math.max(0, e.hurtFlash - dt);

  const speedMult = difficulty === 'easy' ? 0.88 : difficulty === 'hard' ? 1.15 : 1.0;
  const nearVisible = e.x >= cameraLeft - 120 && e.x <= cameraRight + 120;
  const dxToPlayer = playerX - e.x;
  const dyToPlayer = playerY - e.y;

  if (e.type === 'patrol' || e.type === 'armored') {
    const canChase = nearVisible && Math.abs(dxToPlayer) < 460 && Math.abs(dyToPlayer) < 160;
    e.chasing = canChase;

    if (canChase && Math.abs(dxToPlayer) > 10) {
      const chaseSpd = (e.type === 'armored' ? 160 : 220) * speedMult;
      const dir: -1 | 1 = dxToPlayer >= 0 ? 1 : -1;
      e.vx = dir * chaseSpd;
      e.facing = dir;
    } else {
      const patrolSpd = (e.type === 'armored' ? 78 : 115) * speedMult;
      if (e.vx === 0) e.vx = patrolSpd;
      else e.vx = Math.sign(e.vx) * patrolSpd;
    }

    e.x += e.vx * dt;
    if (e.x <= e.patrolMinX) {
      e.x = e.patrolMinX;
      if (!canChase) e.vx = Math.abs(e.vx);
    } else if (e.x >= e.patrolMaxX) {
      e.x = e.patrolMaxX;
      if (!canChase) e.vx = -Math.abs(e.vx);
    }
    if (!canChase) {
      e.facing = e.vx >= 0 ? 1 : -1;
    }
    return;
  }

  if (e.type === 'jumper') {
    const canChase = nearVisible && Math.abs(dxToPlayer) < 450 && Math.abs(dyToPlayer) < 190;
    e.chasing = canChase;

    if (canChase && Math.abs(dxToPlayer) > 10) {
      const chaseSpd = 195 * speedMult;
      const dir: -1 | 1 = dxToPlayer >= 0 ? 1 : -1;
      e.vx = dir * chaseSpd;
      e.facing = dir;
    } else {
      const patrolSpd = 105 * speedMult;
      if (e.vx === 0) e.vx = patrolSpd;
      else e.vx = Math.sign(e.vx) * patrolSpd;
    }

    e.x += e.vx * dt;
    if (e.x <= e.patrolMinX) {
      e.x = e.patrolMinX;
      if (!canChase) e.vx = Math.abs(e.vx);
    } else if (e.x >= e.patrolMaxX) {
      e.x = e.patrolMaxX;
      if (!canChase) e.vx = -Math.abs(e.vx);
    }
    if (!canChase) {
      e.facing = e.vx >= 0 ? 1 : -1;
    }

    e.jumpTimer -= dt;
    if (e.y >= e.baseY && e.jumpTimer <= 0 && Math.abs(dxToPlayer) < 420) {
      e.vy = -430;
      e.jumpTimer = difficulty === 'hard' ? 1.1 : 1.45;
    }
    e.vy += 1250 * dt;
    e.y += e.vy * dt;
    if (e.y > e.baseY) {
      e.y = e.baseY;
      e.vy = 0;
    }
    return;
  }

  if (e.type === 'flyer') {
    const canChase = nearVisible && Math.abs(dxToPlayer) < 470 && Math.abs(dyToPlayer) < 230;
    e.chasing = canChase;

    if (canChase && Math.abs(dxToPlayer) > 12) {
      const chaseSpd = 210 * speedMult;
      const dir: -1 | 1 = dxToPlayer >= 0 ? 1 : -1;
      e.vx = dir * chaseSpd;
      e.facing = dir;
    } else {
      const patrolSpd = 125 * speedMult;
      if (e.vx === 0) e.vx = patrolSpd;
      else e.vx = Math.sign(e.vx) * patrolSpd;
    }

    e.x += e.vx * dt;
    if (e.x <= e.patrolMinX) {
      e.x = e.patrolMinX;
      if (!canChase) e.vx = Math.abs(e.vx);
    } else if (e.x >= e.patrolMaxX) {
      e.x = e.patrolMaxX;
      if (!canChase) e.vx = -Math.abs(e.vx);
    }
    if (!canChase) {
      e.facing = e.vx >= 0 ? 1 : -1;
    }

    const hoverY = e.baseY + Math.sin(e.phaseClock * 3.4) * 26;
    if (canChase) {
      const targetY = Math.max(e.baseY - 45, Math.min(e.baseY + 55, playerY - 34));
      e.y += (targetY - e.y) * Math.min(1, dt * 3.2);
    } else {
      e.y += (hoverY - e.y) * Math.min(1, dt * 5.0);
    }
    return;
  }

  // Gunner (Himal World) & Shooter (Abyss) — STRICT FAIR FIRING RULES:
  // 1. Only active when visible or near-visible on screen (no off-screen sniping)
  // 2. Requires unobstructed line-of-sight (no shooting through walls)
  // 3. 1.2s–2.1s aiming warning delay before firing
  // 4. Strictly horizontal OR strictly vertical projectiles ONLY (never diagonal!)
  if (e.type === 'gunner' || e.type === 'shooter') {
    const nearVisible = e.x >= cameraLeft - 40 && e.x <= cameraRight + 40;
    const dx = playerX - e.x;
    const dy = (playerY - 26) - (e.y - 32);
    const inRange =
      e.fireAxis === 'horizontal'
        ? Math.abs(dx) < 510 && Math.abs(dy) < 165
        : Math.abs(dx) < 140 && Math.abs(dy) < 380;

    if (e.fireAxis === 'horizontal' && Math.abs(dx) > 12) {
      e.facing = dx >= 0 ? 1 : -1;
    }

    if (e.state === 'cooldown') {
      e.timer -= dt;
      if (e.timer <= 0) {
        e.state = 'patrol';
      }
      return;
    }

    if (e.state === 'patrol') {
      if (nearVisible && inRange) {
        const muzzleX = e.x + (e.fireAxis === 'horizontal' ? e.facing * 20 : 0);
        const muzzleY = e.y - 34;
        if (cb.hasLineOfSight(muzzleX, muzzleY, playerX, playerY - 26)) {
          e.state = 'aiming';
          e.timer = e.aimDuration;
          if (e.fireAxis === 'horizontal') {
            e.aimDirX = dx >= 0 ? 1 : -1;
            e.aimDirY = 0;
          } else {
            e.aimDirX = 0;
            e.aimDirY = dy >= 0 ? 1 : -1;
          }
          cb.onGunWarn();
        }
      }
      return;
    }

    if (e.state === 'aiming') {
      if (!nearVisible) {
        e.state = 'patrol';
        return;
      }
      e.timer -= dt;
      if (e.timer <= 0) {
        const projSpeed = difficulty === 'easy' ? 320 : difficulty === 'hard' ? 430 : 375;
        // Strictly horizontal OR vertical: never both non-zero
        const vx = e.fireAxis === 'horizontal' ? e.aimDirX * projSpeed : 0;
        const vy = e.fireAxis === 'vertical' ? e.aimDirY * projSpeed : 0;
        // Position horizontal shots at torso/head height (y - 36) so crouching/sliding (28px tall) ducks cleanly beneath!
        const muzzleX = e.x + (e.fireAxis === 'horizontal' ? e.aimDirX * 24 : 0);
        const muzzleY = e.fireAxis === 'horizontal' ? e.y - 36 : e.y - 16;

        cb.onGunFire({
          id: nextEntityId++,
          x: muzzleX,
          y: muzzleY,
          vx,
          vy,
          w: e.fireAxis === 'horizontal' ? 20 : 12,
          h: e.fireAxis === 'horizontal' ? 10 : 20,
          life: 2.2,
          color: e.world === 3 ? 0xff2e55 : 0xff8c2b,
        });

        e.state = 'cooldown';
        e.timer = difficulty === 'easy' ? 1.8 : difficulty === 'hard' ? 1.05 : 1.4;
      }
    }
  }
}

export function updateBoss(
  b: BossEntity,
  dt: number,
  playerX: number,
  difficulty: Difficulty,
  cb: EnemyStepCallbacks
): void {
  if (b.state === 'defeated') {
    b.defeatTimer += dt;
    return;
  }

  b.hurtFlash = Math.max(0, b.hurtFlash - dt);

  if (!b.active) {
    if (playerX >= b.def.arenaMinX - 80) {
      b.active = true;
      b.state = 'idle';
      b.stateTimer = 1.0;
      cb.onBossRoar();
    }
    return;
  }

  // Update phase based on HP
  const hpRatio = b.hp / b.maxHp;
  b.phase = hpRatio <= 0.34 ? 3 : hpRatio <= 0.67 ? 2 : 1;
  const speedMult =
    (difficulty === 'easy' ? 0.85 : difficulty === 'hard' ? 1.18 : 1.0) *
    (b.phase === 3 ? 1.2 : b.phase === 2 ? 1.08 : 1.0);

  b.stateTimer -= dt;

  // Apply gravity when leaping
  if (b.y < b.def.y || b.vy < 0) {
    b.vy += 1350 * dt;
    b.y += b.vy * dt;
    if (b.y >= b.def.y) {
      b.y = b.def.y;
      b.vy = 0;
    }
  }

  if (b.state === 'idle') {
    b.facing = playerX < b.x ? -1 : 1;
    b.vx *= 0.85;
    if (b.stateTimer <= 0) {
      b.state = 'telegraph';
      b.stateTimer = difficulty === 'easy' ? 1.05 : difficulty === 'hard' ? 0.72 : 0.88;
      cb.onBossRoar();
    }
    return;
  }

  if (b.state === 'telegraph') {
    b.facing = playerX < b.x ? -1 : 1;
    if (b.stateTimer <= 0) {
      const pattern = b.attackIndex % 3;
      b.attackIndex++;

      if (pattern === 0) {
        // Charge dash across arena
        b.state = 'charge';
        b.vx = b.facing * 335 * speedMult;
        b.stateTimer = 1.1;
      } else if (pattern === 1) {
        // Leap Slam + Mountain/Volcanic falling boulders
        b.state = 'slam';
        b.vy = -520;
        b.vx = b.facing * 210 * speedMult;
        b.stateTimer = 1.1;
        if (b.def.id === 'abyss_dreadnought' || b.def.id === 'himal_titan') {
          const rockCount = b.phase === 3 ? 3 : 2;
          for (let i = 0; i < rockCount; i++) {
            const rx = b.def.arenaMinX + 140 + ((i + 0.5) / rockCount) * (b.def.arenaMaxX - b.def.arenaMinX - 280);
            cb.onBossRockSpawn(rx);
          }
        }
      } else {
        // Signature Volley / Himal Snow Slide
        b.state = 'volley';
        b.vx = 0;
        b.stateTimer = 0.9;
        // Strictly horizontal boss blast at crouch-dodgable height
        const dir = playerX < b.x ? -1 : 1;
        cb.onGunFire({
          id: nextEntityId++,
          x: b.x + dir * 42,
          y: b.y - 38,
          vx: dir * 355 * speedMult,
          vy: 0,
          w: 28,
          h: 14,
          life: 2.6,
          color: b.def.id === 'himal_titan' ? 0x4be8ff : 0xff5a2b,
          fromBoss: true,
        });
        if (b.def.id === 'himal_titan') {
          // Alternate high snow surge (slide under!) and low snow slide (jump over!)
          cb.onBossSnowSlide(b.attackIndex % 2 === 0 ? 'high' : 'low', b.x > (b.def.arenaMinX + b.def.arenaMaxX) / 2);
        }
      }
    }
    return;
  }

  if (b.state === 'charge') {
    b.x += b.vx * dt;
    if (b.x < b.def.arenaMinX + 40) {
      b.x = b.def.arenaMinX + 40;
      b.vx = 0;
      b.stateTimer = Math.min(b.stateTimer, 0.1);
    } else if (b.x > b.def.arenaMaxX - 40) {
      b.x = b.def.arenaMaxX - 40;
      b.vx = 0;
      b.stateTimer = Math.min(b.stateTimer, 0.1);
    }
    if (b.stateTimer <= 0) {
      b.vx = 0;
      b.state = 'vulnerable';
      b.stateTimer = difficulty === 'easy' ? 1.55 : difficulty === 'hard' ? 1.05 : 1.3;
    }
    return;
  }

  if (b.state === 'slam') {
    b.x = Math.max(b.def.arenaMinX + 40, Math.min(b.def.arenaMaxX - 40, b.x + b.vx * dt));
    if (b.y >= b.def.y && b.stateTimer <= 0.35) {
      b.vx = 0;
      b.state = 'vulnerable';
      b.stateTimer = difficulty === 'easy' ? 1.5 : difficulty === 'hard' ? 1.0 : 1.25;
    }
    return;
  }

  if (b.state === 'volley') {
    if (b.stateTimer <= 0) {
      b.state = 'vulnerable';
      b.stateTimer = difficulty === 'easy' ? 1.35 : difficulty === 'hard' ? 0.9 : 1.15;
    }
    return;
  }

  if (b.state === 'vulnerable') {
    b.vx = 0;
    if (b.stateTimer <= 0) {
      b.state = 'idle';
      b.stateTimer = difficulty === 'easy' ? 0.85 : difficulty === 'hard' ? 0.45 : 0.65;
    }
  }
}
