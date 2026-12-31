import {
  ATTACK_SPECS,
  CONSTANTS,
  type Afterimage,
  type AttackSpec,
  type FighterInput,
  type FighterState,
  type SkeletonPose,
  type Vec2,
} from './types';
import { computeTargetPose, getWorldJoint, lerpPose } from './animation';

export interface FighterCallbacks {
  onWhoosh: (heavy: boolean) => void;
  onJump: () => void;
  onLand: (x: number, y: number) => void;
  onDodge: (x: number, y: number) => void;
  onTornadoLaunch: (x: number, y: number) => void;
  onWallCrash: (x: number, y: number, side: 'left' | 'right') => void;
  onGroundThud: (x: number, y: number, heavy: boolean) => void;
  onTornadoTrail: (x: number, y: number, color: string, progress: number) => void;
}

export class Fighter {
  readonly id: 'p1' | 'p2';
  readonly name: string;
  readonly primaryColor: string;
  readonly backLimbColor: string;
  readonly glowColor: string;

  x: number;
  y: number;
  vx = 0;
  vy = 0;
  facing: 1 | -1;

  hp: number = CONSTANTS.MAX_HP;
  energy: number = CONSTANTS.START_ENERGY;
  wins = 0;

  state: FighterState = 'idle';
  stateTime = 0;
  stateDuration = 0;
  animClock = 0;

  grounded = true;
  invulnTimer = 0;
  hitFlash = 0;
  attackHitDelivered = false;
  tornadoJumped = false;
  runTime = 0;
  afterimageTimer = 0;
  afterimages: Afterimage[] = [];

  // Physics KO state
  bodyAngle = 0;
  angularVel = 0;
  koWallHit = false;
  koGroundBounces = 0;
  koSettled = false;
  koSettleTimer = 0;

  // Smooth pose cross-blend
  pose: SkeletonPose;
  private prevPose: SkeletonPose;
  private blendTimer = 0;
  private blendDuration = 0.06;

  constructor(
    id: 'p1' | 'p2',
    name: string,
    x: number,
    facing: 1 | -1,
    primaryColor: string,
    backLimbColor: string,
    glowColor: string
  ) {
    this.id = id;
    this.name = name;
    this.x = x;
    this.y = CONSTANTS.GROUND_Y;
    this.facing = facing;
    this.primaryColor = primaryColor;
    this.backLimbColor = backLimbColor;
    this.glowColor = glowColor;
    this.pose = computeTargetPose('idle', 0, 0, 0, 0, 0);
    this.prevPose = this.pose;
  }

  resetForRound(spawnX: number, facing: 1 | -1): void {
    this.x = spawnX;
    this.y = CONSTANTS.GROUND_Y;
    this.vx = 0;
    this.vy = 0;
    this.facing = facing;
    this.hp = CONSTANTS.MAX_HP;
    this.energy = CONSTANTS.START_ENERGY;
    this.state = 'idle';
    this.stateTime = 0;
    this.stateDuration = 0;
    this.grounded = true;
    this.invulnTimer = 0;
    this.hitFlash = 0;
    this.attackHitDelivered = false;
    this.tornadoJumped = false;
    this.runTime = 0;
    this.afterimages = [];
    this.bodyAngle = 0;
    this.angularVel = 0;
    this.koWallHit = false;
    this.koGroundBounces = 0;
    this.koSettled = false;
    this.koSettleTimer = 0;
    this.pose = computeTargetPose('idle', 0, 0, 0, 0, 0);
    this.prevPose = this.pose;
    this.blendTimer = 0;
  }

  setState(next: FighterState, duration = 0, blend = 0.06): void {
    if (this.state !== next) {
      this.prevPose = this.pose;
      this.blendTimer = 0;
      this.blendDuration = blend;
    }
    this.state = next;
    this.stateTime = 0;
    this.stateDuration = duration;
    this.attackHitDelivered = false;
    this.tornadoJumped = false;
  }

  isAttacking(): boolean {
    return (
      this.state === 'quickPunch' ||
      this.state === 'heavyPunch' ||
      this.state === 'normalKick' ||
      this.state === 'heavyKick' ||
      this.state === 'tornadoKick'
    );
  }

  isKO(): boolean {
    return (
      this.state === 'koNormal' ||
      this.state === 'koCinematicFly' ||
      this.state === 'koCinematicFall' ||
      this.state === 'koGround'
    );
  }

  canAct(): boolean {
    return (
      this.state === 'idle' ||
      this.state === 'walk' ||
      this.state === 'run' ||
      this.state === 'jump' ||
      this.state === 'block' ||
      this.state === 'land'
    );
  }

  getActiveAttackSpec(): AttackSpec | null {
    if (!this.isAttacking()) return null;
    return ATTACK_SPECS[this.state as AttackSpec['id']];
  }

  isAttackHitboxActive(): boolean {
    const spec = this.getActiveAttackSpec();
    if (!spec || this.attackHitDelivered || this.stateDuration <= 0) return false;
    const progress = this.stateTime / this.stateDuration;
    return progress >= spec.activeStart && progress <= spec.activeEnd;
  }

  getStrikeWorldPoint(): Vec2 | null {
    const spec = this.getActiveAttackSpec();
    if (!spec) return null;
    return getWorldJoint(this.pose, spec.limb, this.x, this.y, this.facing);
  }

  getHurtboxCenter(): Vec2 {
    return {
      x: this.x,
      y: this.y - (this.state === 'dodge' ? 48 : 66),
    };
  }

  update(
    dt: number,
    input: FighterInput,
    opponent: Fighter,
    wallLeft: number,
    wallRight: number,
    cb: FighterCallbacks,
    canControl: boolean
  ): void {
    this.animClock += dt;
    this.stateTime += dt;
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt);

    // Fade afterimages
    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      this.afterimages[i].alpha -= dt * 3.4;
      if (this.afterimages[i].alpha <= 0) {
        this.afterimages.splice(i, 1);
      }
    }

    // Passive energy trickle during active combat
    if (canControl && !this.isKO()) {
      this.energy = Math.min(CONSTANTS.MAX_ENERGY, this.energy + dt * 2.2);
    }

    // Handle KO physics separately
    if (this.isKO()) {
      this.updateKOPhysics(dt, wallLeft, wallRight, cb);
      this.updatePose(dt);
      return;
    }

    // Auto-face opponent when neutral on ground
    if (
      canControl &&
      (this.state === 'idle' || this.state === 'walk' || this.state === 'run' || this.state === 'block')
    ) {
      if (Math.abs(opponent.x - this.x) > 10) {
        this.facing = opponent.x >= this.x ? 1 : -1;
      }
    }

    // Process combat & movement inputs when able to act
    if (canControl && this.canAct()) {
      if (input.tornadoPressed && this.energy >= CONSTANTS.TORNADO_COST) {
        this.energy -= CONSTANTS.TORNADO_COST;
        const spec = ATTACK_SPECS.tornadoKick;
        this.setState('tornadoKick', spec.duration, 0.04);
        this.vx = this.facing * 90;
        cb.onTornadoLaunch(this.x, this.y - 60);
      } else if (input.heavyKickPressed) {
        const spec = ATTACK_SPECS.heavyKick;
        this.setState('heavyKick', spec.duration, 0.05);
        this.vx = this.facing * 150;
        cb.onWhoosh(true);
      } else if (input.heavyPunchPressed) {
        const spec = ATTACK_SPECS.heavyPunch;
        this.setState('heavyPunch', spec.duration, 0.05);
        this.vx = this.facing * 185;
        cb.onWhoosh(true);
      } else if (input.normalKickPressed) {
        const spec = ATTACK_SPECS.normalKick;
        this.setState('normalKick', spec.duration, 0.04);
        this.vx = this.facing * 110;
        cb.onWhoosh(false);
      } else if (input.quickPunchPressed) {
        const spec = ATTACK_SPECS.quickPunch;
        this.setState('quickPunch', spec.duration, 0.03);
        this.vx = this.facing * 95;
        cb.onWhoosh(false);
      } else if (input.dodgePressed && this.grounded) {
        this.setState('dodge', CONSTANTS.DODGE_DURATION, 0.04);
        const dir = input.left ? -1 : input.right ? 1 : -this.facing;
        this.vx = dir * CONSTANTS.DODGE_SPEED;
        this.invulnTimer = 0.24;
        cb.onDodge(this.x, this.y);
      } else if (input.blockHeld && this.grounded) {
        if (this.state !== 'block') {
          this.setState('block', 0, 0.05);
        }
      } else {
        if (this.state === 'block' && !input.blockHeld) {
          this.setState('idle', 0, 0.05);
        }
        // Jump
        if (input.jumpPressed && this.grounded) {
          this.grounded = false;
          this.vy = CONSTANTS.JUMP_VELOCITY;
          this.setState('jump', 0, 0.05);
          cb.onJump();
        }
      }
    }

    // State-specific behaviors & transitions
    if (this.state === 'tornadoKick') {
      const progress = this.stateTime / Math.max(0.01, this.stateDuration);
      // Stage 2: Launch into the air after crouch prep
      if (!this.tornadoJumped && progress >= 0.14) {
        this.tornadoJumped = true;
        this.grounded = false;
        this.vy = -660;
        this.vx = this.facing * 350;
      }
      // Stage 3-7: Hang slightly during 360 rotation & emit swirling tornado trail + ghosts
      if (progress >= 0.24 && progress <= 0.72) {
        this.vy *= Math.pow(0.88, dt * 60);
        this.afterimageTimer += dt;
        if (this.afterimageTimer >= 0.038) {
          this.afterimageTimer = 0;
          this.afterimages.push({
            x: this.x,
            y: this.y,
            facing: this.facing,
            pose: this.pose,
            alpha: 0.45,
            color: this.glowColor,
          });
          cb.onTornadoTrail(this.x, this.y - 68, this.glowColor, progress);
        }
      }
      if (this.stateTime >= this.stateDuration) {
        this.setState(this.grounded ? 'idle' : 'jump', 0, 0.07);
      }
    } else if (this.isAttacking()) {
      // Heavy attacks emit subtle motion ghost during active lunge
      const spec = this.getActiveAttackSpec();
      if (spec?.isHeavy) {
        const progress = this.stateTime / this.stateDuration;
        if (progress >= 0.34 && progress <= 0.6) {
          this.afterimageTimer += dt;
          if (this.afterimageTimer >= 0.045) {
            this.afterimageTimer = 0;
            this.afterimages.push({
              x: this.x,
              y: this.y,
              facing: this.facing,
              pose: this.pose,
              alpha: 0.35,
              color: this.primaryColor,
            });
          }
        }
      }
      if (this.stateTime >= this.stateDuration) {
        this.setState(this.grounded ? 'idle' : 'jump', 0, 0.07);
      }
    } else if (this.state === 'dodge') {
      this.afterimageTimer += dt;
      if (this.afterimageTimer >= 0.04) {
        this.afterimageTimer = 0;
        this.afterimages.push({
          x: this.x,
          y: this.y,
          facing: this.facing,
          pose: this.pose,
          alpha: 0.42,
          color: this.glowColor,
        });
      }
      if (this.stateTime >= this.stateDuration) {
        this.setState('idle', 0, 0.06);
      }
    } else if (this.state === 'hitstun') {
      if (this.stateTime >= this.stateDuration) {
        this.setState(this.grounded ? 'idle' : 'jump', 0, 0.07);
      }
    } else if (this.state === 'land') {
      if (this.stateTime >= this.stateDuration) {
        this.setState('idle', 0, 0.06);
      }
    }

    // Horizontal movement physics
    const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const canMoveHoriz =
      canControl &&
      (this.state === 'idle' ||
        this.state === 'walk' ||
        this.state === 'run' ||
        this.state === 'jump' ||
        this.state === 'land');

    if (canMoveHoriz && moveDir !== 0) {
      this.runTime += dt;
      const maxSpd = this.runTime > 0.24 ? CONSTANTS.MAX_RUN_SPEED : CONSTANTS.MAX_WALK_SPEED;
      const accel = this.grounded ? CONSTANTS.MOVE_ACCEL : CONSTANTS.AIR_ACCEL;
      this.vx += moveDir * accel * dt;
      if (Math.abs(this.vx) > maxSpd) {
        this.vx = Math.sign(this.vx) * maxSpd;
      }
      if (this.grounded && this.state !== 'land') {
        const targetState = this.runTime > 0.24 ? 'run' : 'walk';
        if (this.state !== targetState) {
          this.setState(targetState, 0, 0.06);
        }
      }
    } else {
      this.runTime = 0;
      const decel =
        this.state === 'dodge'
          ? CONSTANTS.GROUND_FRICTION * 0.55
          : this.grounded
            ? CONSTANTS.GROUND_FRICTION
            : CONSTANTS.AIR_DRAG;
      if (Math.abs(this.vx) <= decel * dt) {
        this.vx = 0;
      } else {
        this.vx -= Math.sign(this.vx) * decel * dt;
      }
      if (this.grounded && (this.state === 'walk' || this.state === 'run') && Math.abs(this.vx) < 25) {
        this.setState('idle', 0, 0.07);
      }
    }

    // Gravity & vertical integration
    if (!this.grounded) {
      this.vy += CONSTANTS.GRAVITY * dt;
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Ground collision
    if (this.y >= CONSTANTS.GROUND_Y) {
      const wasAirborne = !this.grounded;
      this.y = CONSTANTS.GROUND_Y;
      this.vy = 0;
      this.grounded = true;
      if (wasAirborne) {
        cb.onLand(this.x, this.y);
        if (this.state === 'jump') {
          this.setState('land', 0.13, 0.04);
        }
      }
    }

    // Arena wall collision
    const minX = wallLeft + CONSTANTS.BODY_RADIUS;
    const maxX = wallRight - CONSTANTS.BODY_RADIUS;
    if (this.x < minX) {
      this.x = minX;
      if (this.vx < 0) this.vx = 0;
    } else if (this.x > maxX) {
      this.x = maxX;
      if (this.vx > 0) this.vx = 0;
    }

    this.updatePose(dt);
  }

  private updateKOPhysics(
    dt: number,
    wallLeft: number,
    wallRight: number,
    cb: FighterCallbacks
  ): void {
    if (this.state === 'koNormal') {
      // Standard knockdown (no wall-slam cinematic)
      this.vy += CONSTANTS.GRAVITY * dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.vx *= Math.pow(0.92, dt * 60);

      const minX = wallLeft + CONSTANTS.BODY_RADIUS;
      const maxX = wallRight - CONSTANTS.BODY_RADIUS;
      this.x = Math.max(minX, Math.min(maxX, this.x));

      if (this.y >= CONSTANTS.GROUND_Y) {
        this.y = CONSTANTS.GROUND_Y;
        this.vy = 0;
        this.grounded = true;
      }
      if (this.stateTime >= this.stateDuration && this.grounded) {
        this.koSettled = true;
      }
      return;
    }

    if (this.state === 'koCinematicFly' || this.state === 'koCinematicFall') {
      // Air resistance & gravity
      const airDrag = this.state === 'koCinematicFly' ? 0.992 : 0.985;
      this.vx *= Math.pow(airDrag, dt * 60);
      this.vy += CONSTANTS.GRAVITY * (this.state === 'koCinematicFly' ? 0.78 : 1.05) * dt;

      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.bodyAngle += this.angularVel * dt;

      // Motion afterimages while flying toward the wall
      this.afterimageTimer += dt;
      if (this.afterimageTimer >= 0.032) {
        this.afterimageTimer = 0;
        this.afterimages.push({
          x: this.x,
          y: this.y,
          facing: this.facing,
          pose: this.pose,
          alpha: 0.38,
          color: this.primaryColor,
        });
      }

      // Check opposite arena wall collision!
      const minX = wallLeft + 30;
      const maxX = wallRight - 30;
      if (!this.koWallHit && (this.x <= minX || this.x >= maxX)) {
        const hitLeft = this.x <= minX;
        this.x = hitLeft ? minX : maxX;
        this.koWallHit = true;
        cb.onWallCrash(hitLeft ? wallLeft : wallRight, Math.min(this.y - 58, CONSTANTS.GROUND_Y - 50), hitLeft ? 'left' : 'right');

        // Rebound off wall with realistic energy loss
        this.vx = -this.vx * 0.32;
        if (Math.abs(this.vx) < 130) {
          this.vx = (hitLeft ? 1 : -1) * 155;
        }
        this.vy = Math.min(this.vy * 0.35, -140);
        this.angularVel = -this.angularVel * 0.48;
        this.setState('koCinematicFall', 2.0, 0.05);
      } else {
        // Clamp to walls after rebound
        if (this.x < minX) {
          this.x = minX;
          this.vx = Math.abs(this.vx) * 0.3;
        } else if (this.x > maxX) {
          this.x = maxX;
          this.vx = -Math.abs(this.vx) * 0.3;
        }
      }

      // Ground collision + damped bounce + natural settling
      if (this.y >= CONSTANTS.GROUND_Y) {
        this.y = CONSTANTS.GROUND_Y;
        if (this.koGroundBounces === 0 && Math.abs(this.vy) > 160) {
          this.koGroundBounces = 1;
          this.vy = -Math.abs(this.vy) * 0.28;
          this.vx *= 0.55;
          this.angularVel *= 0.3;
          cb.onGroundThud(this.x, this.y, true);
        } else {
          this.vy = 0;
          this.vx = 0;
          this.angularVel = 0;
          this.bodyAngle = 0;
          this.grounded = true;
          cb.onGroundThud(this.x, this.y, false);
          this.setState('koGround', 0.65, 0.14);
        }
      }
      return;
    }

    if (this.state === 'koGround') {
      this.y = CONSTANTS.GROUND_Y;
      this.vx *= Math.pow(0.82, dt * 60);
      this.x += this.vx * dt;
      this.koSettleTimer += dt;
      if (this.koSettleTimer >= 0.55) {
        this.koSettled = true;
      }
    }
  }

  private updatePose(dt: number): void {
    const target = computeTargetPose(
      this.state,
      this.stateTime,
      this.stateDuration,
      this.animClock,
      this.vy,
      this.bodyAngle
    );
    if (this.blendTimer < this.blendDuration) {
      this.blendTimer += dt;
      const t = Math.min(1, this.blendTimer / Math.max(0.001, this.blendDuration));
      this.pose = lerpPose(this.prevPose, target, t);
    } else {
      this.pose = target;
    }
  }

  applyHit(
    spec: AttackSpec,
    attackerFacing: 1 | -1
  ): { blocked: boolean; ko: boolean; cinematicKO: boolean; damage: number } {
    if (this.invulnTimer > 0 || this.isKO()) {
      return { blocked: false, ko: false, cinematicKO: false, damage: 0 };
    }

    const isBlocking = this.state === 'block' && this.facing !== attackerFacing;
    const damage = isBlocking ? spec.chipDamage : spec.damage;

    this.hp = Math.max(0, this.hp - damage);
    this.energy = Math.min(CONSTANTS.MAX_ENERGY, this.energy + (isBlocking ? 8 : 5));
    this.hitFlash = isBlocking ? 0.06 : 0.12;

    if (this.hp <= 0) {
      if (spec.isTornado && !isBlocking) {
        // Trigger Cinematic Tornado Kick Knockout!
        this.facing = -attackerFacing as 1 | -1;
        this.grounded = false;
        this.vx = attackerFacing * 1140;
        this.vy = -540;
        this.bodyAngle = 0;
        this.angularVel = attackerFacing * 11.2;
        this.koWallHit = false;
        this.koGroundBounces = 0;
        this.koSettled = false;
        this.koSettleTimer = 0;
        this.setState('koCinematicFly', 3.0, 0.03);
        return { blocked: false, ko: true, cinematicKO: true, damage };
      } else {
        // Standard KO knockdown
        this.grounded = false;
        this.vx = attackerFacing * 340;
        this.vy = -260;
        this.koSettled = false;
        this.setState('koNormal', 0.72, 0.06);
        return { blocked: isBlocking, ko: true, cinematicKO: false, damage };
      }
    }

    if (isBlocking) {
      this.vx = attackerFacing * spec.knockbackX * 0.42;
      return { blocked: true, ko: false, cinematicKO: false, damage };
    }

    // Standard hitstun & knockback
    this.vx = attackerFacing * spec.knockbackX;
    if (spec.knockbackY < -100) {
      this.grounded = false;
      this.vy = spec.knockbackY;
    }
    this.setState('hitstun', spec.hitstun, 0.03);
    return { blocked: false, ko: false, cinematicKO: false, damage };
  }
}
