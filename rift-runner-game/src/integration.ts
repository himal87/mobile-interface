import type { Difficulty, GameRuntimeState } from './types';

export interface HostConfig {
  embedded: boolean;
  hostDifficulty: Difficulty | null;
}

export interface HostCallbacks {
  onDifficultyChange?: (diff: Difficulty) => void;
  onStart?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onRestart?: () => void;
}

function parseDifficultyParam(raw: string | null): Difficulty | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'easy' || normalized === 'medium' || normalized === 'hard') {
    return normalized;
  }
  return null;
}

export class WebsiteIntegration {
  public readonly config: HostConfig;
  private callbacks: HostCallbacks = {};
  private messageHandler: ((e: MessageEvent) => void) | null = null;

  constructor() {
    let embedded = false;
    try {
      embedded = window.self !== window.top;
    } catch {
      embedded = true;
    }

    const params = new URLSearchParams(window.location.search);
    const hostDifficulty = parseDifficultyParam(params.get('difficulty') || params.get('diff'));

    this.config = {
      embedded,
      hostDifficulty,
    };
  }

  public init(callbacks: HostCallbacks): void {
    this.callbacks = callbacks;
    if (this.messageHandler) {
      window.removeEventListener('message', this.messageHandler);
    }
    this.messageHandler = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      const type = String(data.type || data.action || '').toLowerCase();
      if (type === 'setdifficulty' || type === 'set_difficulty' || type === 'difficulty') {
        const diff = parseDifficultyParam(String(data.difficulty || data.value || ''));
        if (diff && this.callbacks.onDifficultyChange) {
          this.callbacks.onDifficultyChange(diff);
        }
      } else if (type === 'start') {
        this.callbacks.onStart?.();
      } else if (type === 'pause') {
        this.callbacks.onPause?.();
      } else if (type === 'resume') {
        this.callbacks.onResume?.();
      } else if (type === 'restart') {
        this.callbacks.onRestart?.();
      } else if (type === 'fullscreen' || type === 'enter_fullscreen') {
        this.requestFullscreen();
      }
    };
    window.addEventListener('message', this.messageHandler);

    this.postToParent('RIFT_RUNNER_READY', {
      game: 'rift-runner',
      difficulty: this.config.hostDifficulty || 'medium',
      livesPerLevel: 3,
      totalLevels: 15,
    });
  }

  public postState(state: GameRuntimeState): void {
    this.postToParent('RIFT_RUNNER_STATE', {
      game: 'rift-runner',
      screen: state.screen,
      score: state.score,
      lives: state.lives,
      level: state.level,
      world: state.world,
      difficulty: state.difficulty,
      shardsCollected: state.shardsCollected,
      shardsRequired: state.shardsRequired,
    });
  }

  public postResult(
    outcome: 'level_complete' | 'game_over' | 'campaign_victory',
    state: GameRuntimeState
  ): void {
    this.postToParent('RIFT_RUNNER_RESULT', {
      game: 'rift-runner',
      outcome,
      won: outcome !== 'game_over',
      score: state.score,
      level: state.level,
      world: state.world,
      difficulty: state.difficulty,
      livesRemaining: state.lives,
      shardsCollected: state.shardsCollected,
      shardsRequired: state.shardsRequired,
    });
  }

  public requestFullscreen(): void {
    try {
      const el = document.documentElement;
      if (el.requestFullscreen && !document.fullscreenElement) {
        el.requestFullscreen().catch(() => {});
      }
      this.postToParent('RIFT_RUNNER_FULLSCREEN', { requested: true });
    } catch {
      // Ignore fullscreen denial in restricted iframes
    }
  }

  private postToParent(type: string, payload: Record<string, unknown>): void {
    if (!this.config.embedded) return;
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type, ...payload }, '*');
      }
    } catch {
      // Standalone or cross-origin blocked; safe no-op
    }
  }

  public dispose(): void {
    if (this.messageHandler) {
      window.removeEventListener('message', this.messageHandler);
      this.messageHandler = null;
    }
  }
}
