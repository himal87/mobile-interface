import { ATTACK_SPECS, CONSTANTS, type Difficulty, type FighterInput } from './types';
import type { Fighter } from './fighter';

interface DifficultyProfile {
  decisionMin: number;
  decisionMax: number;
  blockChance: number;
  dodgeChance: number;
  heavyChance: number;
  tornadoChance: number;
  jumpChance: number;
  comboChance: number;
  aggression: number; // 0..1
  mistakeChance: number;
}

const PROFILES: Record<Difficulty, DifficultyProfile> = {
  easy: {
    decisionMin: 0.55,
    decisionMax: 0.92,
    blockChance: 0.16,
    dodgeChance: 0.08,
    heavyChance: 0.15,
    tornadoChance: 0.14,
    jumpChance: 0.10,
    comboChance: 0.12,
    aggression: 0.38,
    mistakeChance: 0.32,
  },
  medium: {
    decisionMin: 0.32,
    decisionMax: 0.56,
    blockChance: 0.46,
    dodgeChance: 0.24,
    heavyChance: 0.32,
    tornadoChance: 0.40,
    jumpChance: 0.22,
    comboChance: 0.34,
    aggression: 0.56,
    mistakeChance: 0.14,
  },
  hard: {
    decisionMin: 0.16,
    decisionMax: 0.30,
    blockChance: 0.66,
    dodgeChance: 0.36,
    heavyChance: 0.44,
    tornadoChance: 0.72,
    jumpChance: 0.32,
    comboChance: 0.58,
    aggression: 0.76,
    mistakeChance: 0.04,
  },
};

export class CpuController {
  private decisionTimer = 0.25;
  private blockTimer = 0;
  private moveIntent: -1 | 0 | 1 = 0;
  private queuedCombo: 'normalKick' | 'heavyPunch' | 'heavyKick' | 'tornadoKick' | null = null;
  private comboDelay = 0;

  reset(): void {
    this.decisionTimer = 0.25;
    this.blockTimer = 0;
    this.moveIntent = 0;
    this.queuedCombo = null;
    this.comboDelay = 0;
  }

  update(dt: number, self: Fighter, target: Fighter, difficulty: Difficulty): FighterInput {
    const input: FighterInput = {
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

    if (self.isKO() || target.isKO()) return input;

    const p = PROFILES[difficulty];
    const dx = target.x - self.x;
    const dist = Math.abs(dx);
    const dirToTarget: 1 | -1 = dx >= 0 ? 1 : -1;

    // Sustained block timer
    if (this.blockTimer > 0) {
      this.blockTimer -= dt;
      input.blockHeld = true;
      return input;
    }

    // Execute queued follow-up combo when neutral
    if (this.queuedCombo && self.canAct()) {
      this.comboDelay -= dt;
      if (this.comboDelay <= 0) {
        const move = this.queuedCombo;
        this.queuedCombo = null;
        if (dist < 145) {
          if (move === 'normalKick') input.normalKickPressed = true;
          else if (move === 'heavyPunch') input.heavyPunchPressed = true;
          else if (move === 'heavyKick') input.heavyKickPressed = true;
          else if (move === 'tornadoKick' && self.energy >= CONSTANTS.TORNADO_COST) {
            input.tornadoPressed = true;
          }
          return input;
        }
      }
    }

    this.decisionTimer -= dt;

    // Reactive defense when opponent launches an attack nearby
    if (target.isAttacking() && dist < 155 && this.decisionTimer <= 0.08) {
      const roll = Math.random();
      if (roll < p.dodgeChance && self.grounded) {
        input.dodgePressed = true;
        // Dodge away from heavy or Tornado Kick
        input.left = dirToTarget === 1;
        input.right = dirToTarget === -1;
        this.decisionTimer = p.decisionMax;
        return input;
      } else if (roll < p.dodgeChance + p.blockChance) {
        this.blockTimer = difficulty === 'hard' ? 0.34 : 0.42;
        input.blockHeld = true;
        this.decisionTimer = p.decisionMin;
        return input;
      }
    }

    if (this.decisionTimer <= 0) {
      this.decisionTimer = p.decisionMin + Math.random() * (p.decisionMax - p.decisionMin);

      // Occasional hesitation/mistake on Easy/Medium
      if (Math.random() < p.mistakeChance) {
        this.moveIntent = Math.random() < 0.5 ? 0 : (-dirToTarget as -1 | 1);
      } else if (dist > 135) {
        // Approach opponent
        this.moveIntent = Math.random() < p.aggression ? dirToTarget : 0;

        // Tornado Kick gap-closer or finisher!
        if (
          dist < 225 &&
          self.energy >= CONSTANTS.TORNADO_COST &&
          (target.hp <= ATTACK_SPECS.tornadoKick.damage
            ? Math.random() < p.tornadoChance * 1.25
            : Math.random() < p.tornadoChance * 0.40)
        ) {
          input.tornadoPressed = true;
          return input;
        }

        // Occasional jump-in
        if (dist > 160 && dist < 300 && self.grounded && Math.random() < p.jumpChance) {
          input.jumpPressed = true;
        }
      } else {
        // In close combat range!
        this.moveIntent = 0;

        // Finisher Tornado Kick when opponent is low HP
        if (
          self.energy >= CONSTANTS.TORNADO_COST &&
          (target.hp <= ATTACK_SPECS.tornadoKick.damage
            ? Math.random() < p.tornadoChance
            : Math.random() < p.tornadoChance * 0.30)
        ) {
          input.tornadoPressed = true;
          return input;
        }

        const r = Math.random();
        if (r < p.aggression) {
          const heavyRoll = Math.random();
          if (heavyRoll < p.heavyChance) {
            if (Math.random() < 0.5) input.heavyPunchPressed = true;
            else input.heavyKickPressed = true;
          } else {
            if (Math.random() < 0.52) {
              input.quickPunchPressed = true;
              // Queue a fair combo follow-up
              if (Math.random() < p.comboChance) {
                this.queuedCombo =
                  self.energy >= CONSTANTS.TORNADO_COST && Math.random() < 0.32
                    ? 'tornadoKick'
                    : Math.random() < 0.55
                      ? 'normalKick'
                      : 'heavyKick';
                this.comboDelay = 0.10;
              }
            } else {
              input.normalKickPressed = true;
            }
          }
        } else if (Math.random() < 0.45) {
          // Slight spacing step back
          this.moveIntent = -dirToTarget as -1 | 1;
        }
      }
    }

    if (this.moveIntent === -1) input.left = true;
    else if (this.moveIntent === 1) input.right = true;

    return input;
  }
}
