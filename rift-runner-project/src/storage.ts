import { loadState, saveState, registerAutoSave } from '@pillowfort/web-kit/platform';
import type { Difficulty, SaveData } from './types';

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  unlockedLevel: 1,
  highScore: 0,
  bestLevelScores: {},
  difficulty: 'medium',
  touchMode: 'auto',
  bgmVolume: 0.45,
  sfxVolume: 0.75,
  muted: false,
};

const SAVE_KEY = 'rift_runner_save_v1';

export async function hydrateSave(hostDifficulty: Difficulty | null): Promise<SaveData> {
  const raw = await loadState<Partial<SaveData>>(SAVE_KEY, DEFAULT_SAVE);
  const safe = raw && typeof raw === 'object' ? raw : {};
  const unlocked = Number.isFinite(safe.unlockedLevel)
    ? Math.max(1, Math.min(15, Math.floor(safe.unlockedLevel as number)))
    : 1;
  const diff: Difficulty =
    hostDifficulty ||
    (safe.difficulty === 'easy' || safe.difficulty === 'medium' || safe.difficulty === 'hard'
      ? safe.difficulty
      : 'medium');

  return {
    schemaVersion: 1,
    unlockedLevel: unlocked,
    highScore: Number.isFinite(safe.highScore) ? Math.max(0, safe.highScore as number) : 0,
    bestLevelScores:
      safe.bestLevelScores && typeof safe.bestLevelScores === 'object'
        ? { ...safe.bestLevelScores }
        : {},
    difficulty: diff,
    touchMode:
      safe.touchMode === 'on' || safe.touchMode === 'off' || safe.touchMode === 'auto'
        ? safe.touchMode
        : 'auto',
    bgmVolume: Number.isFinite(safe.bgmVolume)
      ? Math.max(0, Math.min(1, safe.bgmVolume as number))
      : DEFAULT_SAVE.bgmVolume,
    sfxVolume: Number.isFinite(safe.sfxVolume)
      ? Math.max(0, Math.min(1, safe.sfxVolume as number))
      : DEFAULT_SAVE.sfxVolume,
    muted: Boolean(safe.muted),
  };
}

export async function persistSave(data: SaveData): Promise<void> {
  try {
    await saveState(SAVE_KEY, data);
  } catch {
    // Fallback handled inside web-kit
  }
}

export function bindAutoSave(getSnapshot: () => SaveData): () => void {
  return registerAutoSave(() => ({ [SAVE_KEY]: getSnapshot() }), { intervalMs: 12000 });
}
