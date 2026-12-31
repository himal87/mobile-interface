import { CONSTANTS, type ChargeSlotState, type FighterInput, type GameMode } from './types';

type ChargeKey = 'hit' | 'kick' | 'guard';

interface ChargeController {
  hit: ChargeSlotState;
  kick: ChargeSlotState;
  guard: ChargeSlotState;
}

function makeChargeSlot(): ChargeSlotState {
  return { active: false, elapsed: 0, progress: 0, triggered: false };
}

function makeEmptyInput(): FighterInput {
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

export class InputManager {
  private keysDown = new Set<string>();
  private p1TouchMove = { left: false, right: false };
  private p1Queue = makeEmptyInput();
  private p2Queue = makeEmptyInput();

  private p1Charge: ChargeController = {
    hit: makeChargeSlot(),
    kick: makeChargeSlot(),
    guard: makeChargeSlot(),
  };

  private p2Charge: ChargeController = {
    hit: makeChargeSlot(),
    kick: makeChargeSlot(),
    guard: makeChargeSlot(),
  };

  // Track active pointer IDs per touch button so multi-touch (e.g. Move + Attack) is rock-solid
  private pointerMap = new Map<number, string>();
  private buttonEls = new Map<string, HTMLElement>();
  private onFirstGesture: () => void;
  private onChargeReady: () => void;
  private modeGetter: () => GameMode;
  private gamepadPrevButtons: boolean[] = [];

  constructor(
    modeGetter: () => GameMode,
    onFirstGesture: () => void,
    onChargeReady: () => void
  ) {
    this.modeGetter = modeGetter;
    this.onFirstGesture = onFirstGesture;
    this.onChargeReady = onChargeReady;
    this.bindKeyboard();
    this.bindWindowEvents();
  }

  bindTouchButtons(root: HTMLElement): void {
    const buttons = root.querySelectorAll<HTMLElement>('[data-control]');
    buttons.forEach((btn) => {
      const control = btn.dataset.control;
      if (!control) return;
      this.buttonEls.set(control, btn);

      const handleDown = (e: PointerEvent) => {
        e.preventDefault();
        this.onFirstGesture();
        try {
          btn.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if synthetic event cannot capture pointer
        }
        this.pointerMap.set(e.pointerId, control);
        btn.classList.add('pressed');
        this.onControlPress(control);
      };

      const handleUp = (e: PointerEvent) => {
        const mapped = this.pointerMap.get(e.pointerId);
        if (!mapped) return;
        this.pointerMap.delete(e.pointerId);
        btn.classList.remove('pressed');
        this.onControlRelease(mapped, e.type === 'pointercancel');
      };

      btn.addEventListener('pointerdown', handleDown);
      btn.addEventListener('pointerup', handleUp);
      btn.addEventListener('pointercancel', handleUp);
      btn.addEventListener('lostpointercapture', handleUp);
      btn.addEventListener('contextmenu', (e) => e.preventDefault());
    });
  }

  private onControlPress(control: string): void {
    switch (control) {
      case 'left':
        this.p1TouchMove.left = true;
        break;
      case 'right':
        this.p1TouchMove.right = true;
        break;
      case 'jump':
        this.p1Queue.jumpPressed = true;
        break;
      case 'tornado':
        this.p1Queue.tornadoPressed = true;
        break;
      case 'hit':
        this.startCharge(this.p1Charge.hit);
        break;
      case 'kick':
        this.startCharge(this.p1Charge.kick);
        break;
      case 'guard':
        this.startCharge(this.p1Charge.guard);
        break;
    }
  }

  private onControlRelease(control: string, cancelled: boolean): void {
    switch (control) {
      case 'left':
        this.p1TouchMove.left = false;
        break;
      case 'right':
        this.p1TouchMove.right = false;
        break;
      case 'hit':
        this.releaseCharge(this.p1Charge.hit, this.p1Queue, 'hit', cancelled);
        break;
      case 'kick':
        this.releaseCharge(this.p1Charge.kick, this.p1Queue, 'kick', cancelled);
        break;
      case 'guard':
        this.releaseCharge(this.p1Charge.guard, this.p1Queue, 'guard', cancelled);
        break;
    }
  }

  private startCharge(slot: ChargeSlotState): void {
    if (slot.active) return;
    slot.active = true;
    slot.elapsed = 0;
    slot.progress = 0;
    slot.triggered = false;
  }

  private releaseCharge(
    slot: ChargeSlotState,
    queue: FighterInput,
    kind: ChargeKey,
    cancelled: boolean
  ): void {
    if (!slot.active) return;
    const wasTriggered = slot.triggered;
    slot.active = false;
    slot.elapsed = 0;
    slot.progress = 0;
    slot.triggered = false;

    // Only execute tap action if released before 0.55s charge completed and not cancelled
    if (!cancelled && !wasTriggered) {
      if (kind === 'hit') queue.quickPunchPressed = true;
      else if (kind === 'kick') queue.normalKickPressed = true;
      else if (kind === 'guard') queue.dodgePressed = true;
    }
  }

  private bindKeyboard(): void {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.onFirstGesture();
      const code = e.code;

      if (
        code === 'Space' ||
        code === 'ArrowUp' ||
        code === 'ArrowDown' ||
        code === 'ArrowLeft' ||
        code === 'ArrowRight'
      ) {
        e.preventDefault();
      }

      this.keysDown.add(code);
      const is2P = this.modeGetter() === '2p';

      // P1 Desktop Keyboard
      if (code === 'KeyW' || (!is2P && code === 'ArrowUp')) {
        this.p1Queue.jumpPressed = true;
      } else if (code === 'KeyJ') {
        this.startCharge(this.p1Charge.hit);
      } else if (code === 'KeyF') {
        this.startCharge(this.p1Charge.kick);
      } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
        this.p1Queue.dodgePressed = true;
      } else if (code === 'KeyK' || code === 'Space') {
        this.p1Queue.tornadoPressed = true;
      }

      // P2 Desktop Keyboard (Local 2-Player mode)
      if (is2P) {
        if (code === 'ArrowUp') {
          this.p2Queue.jumpPressed = true;
        } else if (code === 'Numpad1' || code === 'KeyU') {
          this.startCharge(this.p2Charge.hit);
        } else if (code === 'Numpad2' || code === 'KeyI') {
          this.startCharge(this.p2Charge.kick);
        } else if (code === 'Numpad3' || code === 'KeyO') {
          this.startCharge(this.p2Charge.guard);
        } else if (code === 'Numpad0' || code === 'KeyP') {
          this.p2Queue.tornadoPressed = true;
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      const code = e.code;
      this.keysDown.delete(code);

      if (code === 'KeyJ') {
        this.releaseCharge(this.p1Charge.hit, this.p1Queue, 'hit', false);
      } else if (code === 'KeyF') {
        this.releaseCharge(this.p1Charge.kick, this.p1Queue, 'kick', false);
      } else if (code === 'Numpad1' || code === 'KeyU') {
        this.releaseCharge(this.p2Charge.hit, this.p2Queue, 'hit', false);
      } else if (code === 'Numpad2' || code === 'KeyI') {
        this.releaseCharge(this.p2Charge.kick, this.p2Queue, 'kick', false);
      } else if (code === 'Numpad3' || code === 'KeyO') {
        this.releaseCharge(this.p2Charge.guard, this.p2Queue, 'guard', false);
      }
    });
  }

  private bindWindowEvents(): void {
    const clearAll = () => {
      this.keysDown.clear();
      this.p1TouchMove.left = false;
      this.p1TouchMove.right = false;
      this.pointerMap.clear();
      for (const btn of this.buttonEls.values()) {
        btn.classList.remove('pressed', 'charging', 'charged');
        btn.style.setProperty('--charge', '0%');
      }
      this.resetCharges();
    };
    window.addEventListener('blur', clearAll);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearAll();
    });
  }

  resetCharges(): void {
    for (const c of [this.p1Charge, this.p2Charge]) {
      for (const k of ['hit', 'kick', 'guard'] as const) {
        c[k].active = false;
        c[k].elapsed = 0;
        c[k].progress = 0;
        c[k].triggered = false;
      }
    }
  }

  private updateChargeController(
    dt: number,
    ctrl: ChargeController,
    queue: FighterInput,
    syncButtons: boolean
  ): void {
    const entries: Array<[ChargeKey, ChargeSlotState]> = [
      ['hit', ctrl.hit],
      ['kick', ctrl.kick],
      ['guard', ctrl.guard],
    ];

    for (const [kind, slot] of entries) {
      if (slot.active) {
        if (!slot.triggered) {
          slot.elapsed += dt;
          slot.progress = Math.min(1, slot.elapsed / CONSTANTS.CHARGE_TIME);
          if (slot.elapsed >= CONSTANTS.CHARGE_TIME) {
            slot.triggered = true;
            slot.progress = 1;
            this.onChargeReady();
            // Trigger heavy action immediately once; holding further will NOT repeat
            if (kind === 'hit') queue.heavyPunchPressed = true;
            else if (kind === 'kick') queue.heavyKickPressed = true;
          }
        }
      } else {
        slot.elapsed = 0;
        slot.progress = 0;
      }

      if (syncButtons) {
        const el = this.buttonEls.get(kind);
        if (el) {
          const pct = Math.round(slot.progress * 100);
          el.style.setProperty('--charge', `${pct}%`);
          el.classList.toggle('charging', slot.active && !slot.triggered);
          el.classList.toggle('charged', slot.active && slot.triggered);
        }
      }
    }
  }

  private pollHardwareGamepad(): { left: boolean; right: boolean; block: boolean } {
    const res = { left: false, right: false, block: false };
    if (!navigator.getGamepads) return res;
    const pads = navigator.getGamepads();
    const gp = pads?.[0];
    if (!gp) return res;

    const axisX = gp.axes[0] ?? 0;
    const dLeft = gp.buttons[14]?.pressed ?? false;
    const dRight = gp.buttons[15]?.pressed ?? false;
    res.left = axisX < -0.35 || dLeft;
    res.right = axisX > 0.35 || dRight;

    const pressedNow = gp.buttons.map((b) => b.pressed);
    const justPressed = (idx: number) => pressedNow[idx] && !this.gamepadPrevButtons[idx];
    const justReleased = (idx: number) => !pressedNow[idx] && this.gamepadPrevButtons[idx];

    if (justPressed(0)) this.p1Queue.jumpPressed = true; // A
    if (justPressed(3)) this.p1Queue.tornadoPressed = true; // Y

    // X = Hit (chargeable)
    if (justPressed(2)) this.startCharge(this.p1Charge.hit);
    if (justReleased(2)) this.releaseCharge(this.p1Charge.hit, this.p1Queue, 'hit', false);

    // B = Kick (chargeable)
    if (justPressed(1)) this.startCharge(this.p1Charge.kick);
    if (justReleased(1)) this.releaseCharge(this.p1Charge.kick, this.p1Queue, 'kick', false);

    // LB / RB = Guard (chargeable)
    if (justPressed(4) || justPressed(5)) this.startCharge(this.p1Charge.guard);
    if (justReleased(4) || justReleased(5)) {
      this.releaseCharge(this.p1Charge.guard, this.p1Queue, 'guard', false);
    }

    this.gamepadPrevButtons = pressedNow;
    return res;
  }

  sample(dt: number, mode: GameMode): { p1: FighterInput; p2: FighterInput } {
    this.updateChargeController(dt, this.p1Charge, this.p1Queue, true);
    this.updateChargeController(dt, this.p2Charge, this.p2Queue, false);

    const gp = this.pollHardwareGamepad();
    const is2P = mode === '2p';

    const p1: FighterInput = {
      ...this.p1Queue,
      left:
        this.keysDown.has('KeyA') ||
        (!is2P && this.keysDown.has('ArrowLeft')) ||
        this.p1TouchMove.left ||
        gp.left,
      right:
        this.keysDown.has('KeyD') ||
        (!is2P && this.keysDown.has('ArrowRight')) ||
        this.p1TouchMove.right ||
        gp.right,
      blockHeld:
        this.keysDown.has('KeyS') ||
        (!is2P && this.keysDown.has('ArrowDown')) ||
        (this.p1Charge.guard.active && this.p1Charge.guard.triggered) ||
        gp.block,
    };

    const p2: FighterInput = {
      ...this.p2Queue,
      left: is2P && this.keysDown.has('ArrowLeft'),
      right: is2P && this.keysDown.has('ArrowRight'),
      blockHeld:
        is2P &&
        (this.keysDown.has('ArrowDown') ||
          (this.p2Charge.guard.active && this.p2Charge.guard.triggered)),
    };

    // Clear one-shot triggers
    this.p1Queue = makeEmptyInput();
    this.p2Queue = makeEmptyInput();

    return { p1, p2 };
  }

  updateTornadoButtonReady(ready: boolean): void {
    const btn = this.buttonEls.get('tornado');
    if (btn) {
      btn.classList.toggle('ready', ready);
    }
  }
}
