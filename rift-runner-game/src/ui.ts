import type { Difficulty, GameRuntimeState, SaveData } from './types';
import { getAllLevels } from './levels';
import { WORLD_THEMES } from './worlds';

export interface TouchInputState {
  left: boolean;
  right: boolean;
  jumpHeld: boolean;
  jumpPressed: boolean;
  crouchHeld: boolean;
  crouchPressed: boolean;
  attackPressed: boolean;
}

export interface UICallbacks {
  onPlayCampaign: () => void;
  onStartLevel: (levelId: number) => void;
  onSelectDifficulty: (diff: Difficulty) => void;
  onPause: () => void;
  onResume: () => void;
  onRestart: () => void;
  onNextLevel: () => void;
  onReturnMenu: () => void;
  onToggleMute: () => void;
  onBgmVolumeChange: (v: number) => void;
  onSfxVolumeChange: (v: number) => void;
  onTouchModeChange: (mode: 'auto' | 'on' | 'off') => void;
  onUiClick: () => void;
}

export class RiftUI {
  public readonly touch: TouchInputState = {
    left: false,
    right: false,
    jumpHeld: false,
    jumpPressed: false,
    crouchHeld: false,
    crouchPressed: false,
    attackPressed: false,
  };

  private cb: UICallbacks;
  private isCoarsePointer = false;
  private touchMode: 'auto' | 'on' | 'off' = 'auto';
  private bannerTimeout: number | null = null;
  private settingsReturnTo: 'menu' | 'pause' = 'menu';
  private touchReleaseCallbacks: Array<() => void> = [];

  // DOM references
  private elHud = document.getElementById('hud')!;
  private elLives = document.getElementById('hud-lives')!;
  private elShards = document.getElementById('hud-shards')!;
  private elWorld = document.getElementById('hud-world')!;
  private elLevel = document.getElementById('hud-level')!;
  private elScore = document.getElementById('hud-score')!;
  private elProgress = document.getElementById('hud-progress-fill')!;
  private elBanner = document.getElementById('hud-banner')!;
  private elBossBar = document.getElementById('boss-bar')!;
  private elBossName = document.getElementById('boss-name')!;
  private elBossPhase = document.getElementById('boss-phase')!;
  private elBossFill = document.getElementById('boss-bar-fill')!;
  private elTouchControls = document.getElementById('touch-controls')!;
  private elMuteHud = document.getElementById('btn-mute-hud')!;

  private elMenu = document.getElementById('screen-menu')!;
  private elLevels = document.getElementById('screen-levels')!;
  private elInstructions = document.getElementById('screen-instructions')!;
  private elSettings = document.getElementById('screen-settings')!;
  private elPause = document.getElementById('screen-pause')!;
  private elVictory = document.getElementById('screen-victory')!;
  private elGameOver = document.getElementById('screen-gameover')!;
  private elCampaign = document.getElementById('screen-campaign')!;

  constructor(cb: UICallbacks) {
    this.cb = cb;
    this.isCoarsePointer =
      window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.bindButtons();
    this.bindTouchControls();
    this.updateControlCopy();
  }

  public initFromSave(save: SaveData, hostLockedDifficulty: Difficulty | null): void {
    this.touchMode = save.touchMode;
    this.setDifficultyVisual(save.difficulty);

    const diffRow = document.getElementById('difficulty-row')!;
    const hostBadge = document.getElementById('host-diff-badge')!;
    if (hostLockedDifficulty) {
      diffRow.classList.add('hidden');
      hostBadge.classList.remove('hidden');
      hostBadge.textContent = `HOST DIFFICULTY: ${hostLockedDifficulty.toUpperCase()} (3 LIVES)`;
    } else {
      diffRow.classList.remove('hidden');
      hostBadge.classList.add('hidden');
    }

    (document.getElementById('opt-mute') as HTMLInputElement).checked = save.muted;
    (document.getElementById('opt-bgm') as HTMLInputElement).value = String(Math.round(save.bgmVolume * 100));
    (document.getElementById('opt-sfx') as HTMLInputElement).value = String(Math.round(save.sfxVolume * 100));
    (document.getElementById('opt-touch') as HTMLSelectElement).value = save.touchMode;
    this.updateMuteIcon(save.muted);
    this.rebuildLevelGrid(save.unlockedLevel);
  }

  public setDifficultyVisual(diff: Difficulty): void {
    document.querySelectorAll('.diff-btn').forEach((btn) => {
      const b = btn as HTMLElement;
      b.classList.toggle('active', b.dataset.diff === diff);
    });
  }

  public updateMuteIcon(muted: boolean): void {
    this.elMuteHud.textContent = muted ? '🔇' : '🔊';
    (document.getElementById('opt-mute') as HTMLInputElement).checked = muted;
  }

  public rebuildLevelGrid(unlockedLevel: number): void {
    const container = document.getElementById('level-grid-container')!;
    container.innerHTML = '';
    const all = getAllLevels();

    ([1, 2, 3] as const).forEach((wId) => {
      const theme = WORLD_THEMES[wId];
      const sec = document.createElement('div');
      sec.className = 'world-section';

      const heading = document.createElement('h3');
      heading.className = 'world-section-title';
      heading.textContent = `${theme.shortName} — ${theme.name}`;
      sec.appendChild(heading);

      const row = document.createElement('div');
      row.className = 'level-buttons-row';

      all
        .filter((l) => l.world === wId)
        .forEach((lvl) => {
          const unlocked = lvl.id <= unlockedLevel;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `lvl-btn${lvl.boss ? ' boss-lvl' : ''}${unlocked ? '' : ' locked'}`;
          btn.disabled = !unlocked;
          btn.innerHTML = `<span class="lvl-num">L${lvl.id}${lvl.boss ? ' ★' : ''}</span><span class="lvl-sub">${
            unlocked ? lvl.name.split(' ')[0] : 'LOCKED'
          }</span>`;
          if (unlocked) {
            btn.addEventListener('click', () => {
              this.cb.onUiClick();
              this.hideAllModals();
              this.cb.onStartLevel(lvl.id);
            });
          }
          row.appendChild(btn);
        });

      sec.appendChild(row);
      container.appendChild(sec);
    });
  }

  public showBanner(text: string, warn = false, durationMs = 3400): void {
    this.elBanner.textContent = text;
    this.elBanner.classList.toggle('warn', warn);
    this.elBanner.classList.remove('hidden');
    if (this.bannerTimeout !== null) {
      window.clearTimeout(this.bannerTimeout);
    }
    this.bannerTimeout = window.setTimeout(() => {
      this.elBanner.classList.add('hidden');
      this.bannerTimeout = null;
    }, durationMs);
  }

  public hideAllModals(): void {
    this.elMenu.classList.add('hidden');
    this.elLevels.classList.add('hidden');
    this.elInstructions.classList.add('hidden');
    this.elSettings.classList.add('hidden');
    this.elPause.classList.add('hidden');
    this.elVictory.classList.add('hidden');
    this.elGameOver.classList.add('hidden');
    this.elCampaign.classList.add('hidden');
  }

  public syncScreen(state: GameRuntimeState, levelName: string, progressPct: number, bossName?: string, bossPhase?: number): void {
    // HUD visibility
    const showHud = state.screen === 'playing' || state.screen === 'paused' || state.screen === 'level_complete';
    this.elHud.classList.toggle('hidden', !showHud);

    const showTouch =
      state.screen === 'playing' &&
      (this.touchMode === 'on' || (this.touchMode === 'auto' && this.isCoarsePointer));
    this.elTouchControls.classList.toggle('hidden', !showTouch);
    if (!showTouch) {
      this.clearTouchState();
    }

    if (showHud) {
      // Strictly 3 lives display
      let heartsHtml = '';
      for (let i = 0; i < 3; i++) {
        heartsHtml += `<span class="${i < state.lives ? 'heart-full' : 'heart-empty'}">♥</span>`;
      }
      this.elLives.innerHTML = heartsHtml;
      this.elShards.textContent = `${state.shardsCollected} / ${state.shardsRequired}`;
      const theme = WORLD_THEMES[state.world];
      this.elWorld.textContent = theme.shortName;
      this.elLevel.textContent = `LVL ${state.level} · ${levelName.toUpperCase()}`;
      this.elScore.textContent = String(state.score);
      this.elProgress.style.width = `${Math.max(0, Math.min(100, progressPct))}%`;

      if (state.bossActive && state.bossMaxHp > 0) {
        this.elBossBar.classList.remove('hidden');
        this.elBossName.textContent = bossName || 'BOSS';
        this.elBossPhase.textContent = `PHASE ${bossPhase || 1}`;
        this.elBossFill.style.width = `${Math.max(0, (state.bossHp / state.bossMaxHp) * 100)}%`;
      } else {
        this.elBossBar.classList.add('hidden');
      }
    }

    // Screens
    if (state.screen === 'title') {
      this.hideAllModals();
      this.elMenu.classList.remove('hidden');
    } else if (state.screen === 'playing') {
      this.hideAllModals();
    } else if (state.screen === 'paused') {
      this.hideAllModals();
      document.getElementById('pause-subtitle')!.textContent =
        `World ${state.world} · Level ${state.level} (${levelName})`;
      this.elPause.classList.remove('hidden');
    } else if (state.screen === 'level_complete') {
      this.hideAllModals();
      document.getElementById('victory-title')!.textContent = `LEVEL ${state.level} COMPLETE`;
      document.getElementById('victory-score')!.textContent = String(state.score);
      document.getElementById('victory-shards')!.textContent =
        `${state.shardsCollected} / ${state.shardsRequired}`;
      document.getElementById('victory-lives')!.textContent = `${state.lives} / 3`;
      this.elVictory.classList.remove('hidden');
    } else if (state.screen === 'gameover') {
      this.hideAllModals();
      document.getElementById('gameover-score')!.textContent = String(state.score);
      document.getElementById('gameover-shards')!.textContent =
        `${state.shardsCollected} / ${state.shardsRequired}`;
      this.elGameOver.classList.remove('hidden');
    } else if (state.screen === 'campaign_victory') {
      this.hideAllModals();
      document.getElementById('campaign-score')!.textContent = String(state.score);
      document.getElementById('campaign-diff')!.textContent = state.difficulty.toUpperCase();
      this.elCampaign.classList.remove('hidden');
    }
  }

  public consumeTouchEdges(): void {
    this.touch.jumpPressed = false;
    this.touch.crouchPressed = false;
    this.touch.attackPressed = false;
  }

  public clearTouchState(): void {
    this.touchReleaseCallbacks.forEach((release) => release());
    this.touch.left = false;
    this.touch.right = false;
    this.touch.jumpHeld = false;
    this.touch.jumpPressed = false;
    this.touch.crouchHeld = false;
    this.touch.crouchPressed = false;
    this.touch.attackPressed = false;
  }

  private updateControlCopy(): void {
    const list = document.getElementById('controls-list');
    if (!list || !this.isCoarsePointer) return;
    list.innerHTML = `
      <li><strong>Move:</strong> Tap Left / Right for a step, hold to run</li>
      <li><strong>Jump:</strong> Tap or hold the large JUMP button</li>
      <li><strong>Crouch / Slide:</strong> Hold SLIDE to pass under Himal hazards &amp; gunfire</li>
      <li><strong>Fire Gun:</strong> Tap FIRE to shoot enemies and bosses</li>
      <li><strong>Pause:</strong> Tap the top-right Pause button</li>
    `;
  }

  private bindButtons(): void {
    document.getElementById('btn-play')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onPlayCampaign();
    });

    document.querySelectorAll('.diff-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.cb.onUiClick();
        const diff = (btn as HTMLElement).dataset.diff as Difficulty;
        this.setDifficultyVisual(diff);
        this.cb.onSelectDifficulty(diff);
      });
    });

    document.getElementById('btn-levels')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.elMenu.classList.add('hidden');
      this.elLevels.classList.remove('hidden');
    });
    document.getElementById('btn-levels-close')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.elLevels.classList.add('hidden');
      this.elMenu.classList.remove('hidden');
    });

    document.getElementById('btn-instructions')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.elMenu.classList.add('hidden');
      this.elInstructions.classList.remove('hidden');
    });
    const closeInst = () => {
      this.cb.onUiClick();
      this.elInstructions.classList.add('hidden');
      this.elMenu.classList.remove('hidden');
    };
    document.getElementById('btn-instructions-close')!.addEventListener('click', closeInst);
    document.getElementById('btn-instructions-ok')!.addEventListener('click', closeInst);

    const openSettings = (from: 'menu' | 'pause') => {
      this.cb.onUiClick();
      this.settingsReturnTo = from;
      this.elMenu.classList.add('hidden');
      this.elPause.classList.add('hidden');
      this.elSettings.classList.remove('hidden');
    };
    const closeSettings = () => {
      this.cb.onUiClick();
      this.elSettings.classList.add('hidden');
      if (this.settingsReturnTo === 'pause') {
        this.elPause.classList.remove('hidden');
      } else {
        this.elMenu.classList.remove('hidden');
      }
    };
    document.getElementById('btn-settings')!.addEventListener('click', () => openSettings('menu'));
    document.getElementById('btn-pause-sound')!.addEventListener('click', () => openSettings('pause'));
    document.getElementById('btn-settings-close')!.addEventListener('click', closeSettings);
    document.getElementById('btn-settings-ok')!.addEventListener('click', closeSettings);

    document.getElementById('opt-mute')!.addEventListener('change', () => {
      this.cb.onToggleMute();
    });
    document.getElementById('opt-bgm')!.addEventListener('input', (e) => {
      const val = Number((e.target as HTMLInputElement).value) / 100;
      this.cb.onBgmVolumeChange(val);
    });
    document.getElementById('opt-sfx')!.addEventListener('input', (e) => {
      const val = Number((e.target as HTMLInputElement).value) / 100;
      this.cb.onSfxVolumeChange(val);
    });
    document.getElementById('opt-touch')!.addEventListener('change', (e) => {
      const mode = (e.target as HTMLSelectElement).value as 'auto' | 'on' | 'off';
      this.touchMode = mode;
      this.cb.onTouchModeChange(mode);
    });

    this.elMuteHud.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement)?.blur();
      this.cb.onToggleMute();
    });
    document.getElementById('btn-pause-hud')!.addEventListener('click', (e) => {
      (e.currentTarget as HTMLElement)?.blur();
      this.cb.onUiClick();
      this.cb.onPause();
    });
    document.getElementById('btn-resume')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onResume();
    });
    document.getElementById('btn-restart')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onRestart();
    });
    document.getElementById('btn-pause-menu')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onReturnMenu();
    });

    document.getElementById('btn-next-level')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onNextLevel();
    });
    document.getElementById('btn-replay-level')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onRestart();
    });
    document.getElementById('btn-victory-menu')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onReturnMenu();
    });

    document.getElementById('btn-retry')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onRestart();
    });
    document.getElementById('btn-gameover-menu')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onReturnMenu();
    });

    document.getElementById('btn-campaign-replay')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onStartLevel(1);
    });
    document.getElementById('btn-campaign-menu')!.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onReturnMenu();
    });
  }

  private bindTouchControls(): void {
    const bindHold = (
      id: string,
      onDown: () => void,
      onUp: () => void
    ) => {
      const el = document.getElementById(id)!;
      const activePointers = new Set<number>();

      const release = (pointerId?: number) => {
        if (pointerId !== undefined) {
          if (!activePointers.has(pointerId)) return;
          activePointers.delete(pointerId);
          if (activePointers.size > 0) return;
        } else {
          if (activePointers.size === 0 && !el.classList.contains('pressed')) return;
          activePointers.clear();
        }
        el.classList.remove('pressed');
        onUp();
      };

      const down = (e: PointerEvent) => {
        e.preventDefault();
        activePointers.add(e.pointerId);
        el.classList.add('pressed');
        onDown();
      };

      const move = (e: PointerEvent) => {
        if (!activePointers.has(e.pointerId)) return;
        const rect = el.getBoundingClientRect();
        const inside =
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom;
        if (!inside) {
          release(e.pointerId);
        }
      };

      const up = (e: PointerEvent) => {
        e.preventDefault();
        release(e.pointerId);
      };

      const leave = (e: PointerEvent) => {
        release(e.pointerId);
      };

      const touchCancel = () => {
        release();
      };

      el.addEventListener('pointerdown', down);
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('pointerleave', leave);
      el.addEventListener('lostpointercapture', leave);
      el.addEventListener('touchcancel', touchCancel);
      el.addEventListener('contextmenu', (e) => e.preventDefault());

      window.addEventListener('pointerup', (e) => release(e.pointerId));
      window.addEventListener('pointercancel', (e) => release(e.pointerId));

      this.touchReleaseCallbacks.push(() => release());
    };

    window.addEventListener('blur', () => this.clearTouchState());
    window.addEventListener('touchcancel', () => this.clearTouchState());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.clearTouchState();
      }
    });

    bindHold(
      'tc-left',
      () => {
        this.touch.left = true;
      },
      () => {
        this.touch.left = false;
      }
    );
    bindHold(
      'tc-right',
      () => {
        this.touch.right = true;
      },
      () => {
        this.touch.right = false;
      }
    );
    bindHold(
      'tc-jump',
      () => {
        this.touch.jumpHeld = true;
        this.touch.jumpPressed = true;
      },
      () => {
        this.touch.jumpHeld = false;
      }
    );
    bindHold(
      'tc-crouch',
      () => {
        this.touch.crouchHeld = true;
        this.touch.crouchPressed = true;
      },
      () => {
        this.touch.crouchHeld = false;
      }
    );
    bindHold(
      'tc-attack',
      () => {
        this.touch.attackPressed = true;
      },
      () => {}
    );
  }
}
