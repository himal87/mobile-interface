import type { PlayerAnimState } from '../types';

export interface PlayerInput {
  left: boolean;
  right: boolean;
  jumpHeld: boolean;
  jumpPressed: boolean;
  crouchHeld: boolean;
  crouchPressed: boolean;
  attackPressed: boolean;
}

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export const PLAYER_STAND_W = 28;
export const PLAYER_STAND_H = 54;
export const PLAYER_CROUCH_H = 28;
export const STRICT_MAX_LIVES = 3;

export const PHYSICS = {
  GRAVITY: 1580,
  MAX_FALL: 760,
  WALK_SPEED: 125,
  RUN_SPEED: 310,
  RUN_HOLD_THRESHOLD: 0.16,
  CROUCH_SPEED: 115,
  SLIDE_SPEED: 420,
  ACCEL_GROUND: 2400,
  DECEL_GROUND: 2600,
  ACCEL_ICE: 1100,
  DECEL_ICE: 700,
  ACCEL_AIR: 1650,
  DECEL_AIR: 900,
  JUMP_VEL: -630,
  JUMP_CUT_MULT: 0.48,
  COYOTE_TIME: 0.11,
  JUMP_BUFFER: 0.12,
  SLIDE_DURATION: 0.38,
  SLIDE_COOLDOWN: 0.45,
  ATTACK_DURATION: 0.18,
  ATTACK_COOLDOWN: 0.24,
  HURT_INVULN: 1.35,
  HURT_LOCK: 0.28,
  LAND_ANIM_TIME: 0.09,
};

export interface PlayerStepEvents {
  jumped: boolean;
  landed: boolean;
  slid: boolean;
  attacked: boolean;
}

export class PlayerController {
  // Position represents bottom-center of the player's physics hitbox
  public x = 90;
  public y = 476;
  public vx = 0;
  public vy = 0;
  public facing: -1 | 1 = 1;
  public lives = STRICT_MAX_LIVES;
  public grounded = false;
  public onIce = false;
  public crouching = false;
  public sliding = false;
  public state: PlayerAnimState = 'idle';

  public coyoteTimer = 0;
  public jumpBufferTimer = 0;
  public slideTimer = 0;
  public slideCooldown = 0;
  public attackTimer = 0;
  public attackCooldown = 0;
  public hurtTimer = 0;
  public invulnTimer = 0;
  public landTimer = 0;
  public dead = false;
  public victorious = false;

  // Track safe respawn point on ground
  public lastSafeX = 90;
  public lastSafeY = 476;

  private wasGrounded = false;
  private runAnimClock = 0;
  private moveHoldTime = 0;
  private moveHoldDir: -1 | 0 | 1 = 0;

  public reset(spawnX: number, spawnY: number, preserveLives = false): void {
    this.x = spawnX;
    this.y = spawnY + PLAYER_STAND_H;
    this.lastSafeX = this.x;
    this.lastSafeY = this.y;
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    if (!preserveLives) {
      this.lives = STRICT_MAX_LIVES;
    }
    this.grounded = false;
    this.wasGrounded = false;
    this.onIce = false;
    this.crouching = false;
    this.sliding = false;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.slideTimer = 0;
    this.slideCooldown = 0;
    this.attackTimer = 0;
    this.attackCooldown = 0;
    this.hurtTimer = 0;
    this.invulnTimer = 0.6;
    this.landTimer = 0;
    this.dead = false;
    this.victorious = false;
    this.state = 'idle';
    this.runAnimClock = 0;
    this.moveHoldTime = 0;
    this.moveHoldDir = 0;
  }

  public getHitbox(): Rect {
    const h = this.crouching || this.sliding ? PLAYER_CROUCH_H : PLAYER_STAND_H;
    return {
      x: this.x - PLAYER_STAND_W / 2,
      y: this.y - h,
      w: PLAYER_STAND_W,
      h,
    };
  }

  public getMuzzlePosition(): { x: number; y: number } {
    const low = this.crouching || this.sliding;
    return {
      x: this.x + this.facing * 28,
      y: this.y - (low ? 20 : 34),
    };
  }

  public update(
    dt: number,
    input: PlayerInput,
    canStandUp: () => boolean
  ): PlayerStepEvents {
    const events: PlayerStepEvents = {
      jumped: false,
      landed: false,
      slid: false,
      attacked: false,
    };

    if (this.dead) {
      this.vx *= 0.85;
      this.vy = Math.min(PHYSICS.MAX_FALL, this.vy + PHYSICS.GRAVITY * dt);
      this.state = 'death';
      return events;
    }

    if (this.victorious) {
      this.vx *= 0.8;
      this.vy = Math.min(PHYSICS.MAX_FALL, this.vy + PHYSICS.GRAVITY * dt);
      this.state = 'victory';
      return events;
    }

    this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
    this.slideCooldown = Math.max(0, this.slideCooldown - dt);
    this.attackTimer = Math.max(0, this.attackTimer - dt);
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.hurtTimer = Math.max(0, this.hurtTimer - dt);
    this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    this.landTimer = Math.max(0, this.landTimer - dt);

    if (this.grounded) {
      this.coyoteTimer = PHYSICS.COYOTE_TIME;
      if (!this.wasGrounded) {
        this.landTimer = PHYSICS.LAND_ANIM_TIME;
        events.landed = true;
      }
    }
    this.wasGrounded = this.grounded;

    if (input.jumpPressed) {
      this.jumpBufferTimer = PHYSICS.JUMP_BUFFER;
    }

    const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);

    // Attack
    if (input.attackPressed && this.attackCooldown <= 0 && this.hurtTimer <= 0) {
      this.attackTimer = PHYSICS.ATTACK_DURATION;
      this.attackCooldown = PHYSICS.ATTACK_COOLDOWN;
      events.attacked = true;
    }

    // Crouch & Slide logic
    if (this.hurtTimer <= 0) {
      if (this.sliding) {
        this.slideTimer -= dt;
        if (this.slideTimer <= 0) {
          this.sliding = false;
          if (!input.crouchHeld && canStandUp()) {
            this.crouching = false;
          } else {
            this.crouching = true;
          }
          if (moveDir === 0) {
            this.vx = 0;
          }
        }
      } else if (this.grounded && input.crouchPressed && Math.abs(this.vx) > 130 && this.slideCooldown <= 0) {
        this.sliding = true;
        this.crouching = true;
        this.slideTimer = PHYSICS.SLIDE_DURATION;
        this.slideCooldown = PHYSICS.SLIDE_COOLDOWN;
        this.facing = moveDir !== 0 ? (moveDir as -1 | 1) : this.facing;
        this.vx = this.facing * PHYSICS.SLIDE_SPEED;
        events.slid = true;
      } else if (this.grounded && input.crouchHeld) {
        this.crouching = true;
      } else if (this.crouching && canStandUp()) {
        this.crouching = false;
      }
    }

    // Horizontal movement
    if (this.hurtTimer > 0) {
      this.moveHoldTime = 0;
      this.moveHoldDir = 0;
    } else if (this.sliding) {
      this.vx *= Math.pow(0.28, dt);
    } else {
      const accel = this.grounded
        ? this.onIce
          ? PHYSICS.ACCEL_ICE
          : PHYSICS.ACCEL_GROUND
        : PHYSICS.ACCEL_AIR;

      if (moveDir !== 0) {
        const dir = moveDir as -1 | 1;
        if (dir !== this.moveHoldDir) {
          this.moveHoldDir = dir;
          this.moveHoldTime = 0;
          // Clear opposite momentum for crisp directional reversal
          if ((dir > 0 && this.vx < 0) || (dir < 0 && this.vx > 0)) {
            this.vx = 0;
          }
        }
        this.facing = dir;
        this.moveHoldTime += dt;

        if (this.crouching) {
          const targetVx = dir * PHYSICS.CROUCH_SPEED;
          if (this.vx < targetVx) {
            this.vx = Math.min(targetVx, this.vx + accel * dt);
          } else {
            this.vx = Math.max(targetVx, this.vx - accel * dt);
          }
        } else if (this.moveHoldTime < PHYSICS.RUN_HOLD_THRESHOLD) {
          // Quick press / tap: crisp single-step walking pace
          this.vx = dir * PHYSICS.WALK_SPEED;
        } else {
          // Held past threshold: smoothly transition into full running speed
          const targetVx = dir * PHYSICS.RUN_SPEED;
          if (this.vx < targetVx) {
            this.vx = Math.min(targetVx, this.vx + accel * dt);
          } else {
            this.vx = Math.max(targetVx, this.vx - accel * dt);
          }
        }
      } else {
        // Stop immediately when no horizontal movement input is held
        this.moveHoldDir = 0;
        this.moveHoldTime = 0;
        this.vx = 0;
      }
    }

    // Jump (with coyote time + jump buffer)
    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0 && this.hurtTimer <= 0 && canStandUp()) {
      this.vy = PHYSICS.JUMP_VEL;
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.crouching = false;
      this.sliding = false;
      events.jumped = true;
    }

    // Variable jump height when button released early
    if (!input.jumpHeld && this.vy < -180) {
      this.vy *= Math.pow(PHYSICS.JUMP_CUT_MULT, dt * 10);
    }

    // Gravity
    this.vy = Math.min(PHYSICS.MAX_FALL, this.vy + PHYSICS.GRAVITY * dt);

    // Update animation state
    this.runAnimClock += dt;
    if (this.hurtTimer > 0) {
      this.state = 'hurt';
    } else if (this.attackTimer > 0) {
      this.state = 'attack';
    } else if (this.sliding) {
      this.state = 'slide';
    } else if (this.crouching && this.grounded) {
      this.state = 'crouch';
    } else if (!this.grounded) {
      this.state = this.vy < 0 ? 'jump' : 'fall';
    } else if (this.landTimer > 0 && Math.abs(this.vx) < 40) {
      this.state = 'land';
    } else if (Math.abs(this.vx) > 190) {
      this.state = 'run';
    } else if (Math.abs(this.vx) > 22) {
      this.state = 'walk';
    } else {
      this.state = 'idle';
    }

    return events;
  }

  public getSpriteFrameIndex(): number {
    // Frame map for assets/sprites/player_sheet_4x4.png (12 frames, 4x4 grid):
    // 0-3: run cycle, 4: idle, 5: jump, 6: fall, 7: crouch/slide/land,
    // 8: attack, 9: hurt, 10: death, 11: victory
    switch (this.state) {
      case 'run':
        return Math.floor(this.runAnimClock * 11) % 4;
      case 'walk':
        return Math.floor(this.runAnimClock * 6.5) % 4;
      case 'idle':
        return 4;
      case 'jump':
        return 5;
      case 'fall':
        return 6;
      case 'crouch':
      case 'slide':
      case 'land':
        return 7;
      case 'attack':
        return 8;
      case 'hurt':
        return 9;
      case 'death':
        return 10;
      case 'victory':
        return 11;
    }
  }

  public applyDamage(knockDir: -1 | 1): 'ignored' | 'hurt' | 'dead' {
    if (this.invulnTimer > 0 || this.dead || this.victorious) return 'ignored';
    this.lives = Math.max(0, this.lives - 1);
    this.invulnTimer = PHYSICS.HURT_INVULN;
    this.hurtTimer = PHYSICS.HURT_LOCK;
    this.sliding = false;
    this.crouching = false;
    this.vx = knockDir * 210;
    this.vy = -310;
    this.grounded = false;
    if (this.lives <= 0) {
      this.dead = true;
      this.state = 'death';
      return 'dead';
    }
    this.state = 'hurt';
    return 'hurt';
  }
}
