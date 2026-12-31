import Phaser from 'phaser';
import { GameScene } from './scenes/GameScene';
import { RiftAudio } from './audio';
import { RiftUI } from './ui';
import { WebsiteIntegration } from './integration';
import { bindAutoSave, hydrateSave, persistSave } from './storage';
import type { Difficulty, SaveData } from './types';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as any)?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (this: any, ctx: any, go: any, el: any) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

async function bootstrap(): Promise<void> {
  const integration = new WebsiteIntegration();
  const preloadOnly = new URLSearchParams(window.location.search).get('preload') === '1';
  const save: SaveData = await hydrateSave(integration.config.hostDifficulty);

  const audio = new RiftAudio({
    bgmVolume: save.bgmVolume,
    sfxVolume: save.sfxVolume,
    muted: save.muted,
  });
  void audio.preload();

  // Unlock game audio on the first interaction inside the game frame.
  const unlockGameAudio = () => {
    audio.unlock();
    window.removeEventListener('pointerdown', unlockGameAudio);
    window.removeEventListener('keydown', unlockGameAudio);
  };
  window.addEventListener('pointerdown', unlockGameAudio, { once: true, passive: true });
  window.addEventListener('keydown', unlockGameAudio, { once: true });

  let phaserGame: Phaser.Game | null = null;
  const gameScene = new GameScene();
  let sceneReady = false;
  let levelAdvanceTimer: number | null = null;

  const ui = new RiftUI({
    onPlayCampaign: () => {
      if (!sceneReady) return;
      audio.unlock();
      gameScene.startCampaign(save.difficulty);
    },
    onStartLevel: (levelId: number) => {
      if (!sceneReady) return;
      audio.unlock();
      gameScene.startLevel(levelId, save.difficulty);
    },
    onSelectDifficulty: (diff: Difficulty) => {
      save.difficulty = diff;
      gameScene.setDifficulty(diff);
      void persistSave(save);
    },
    onPause: () => gameScene.pauseGame(),
    onResume: () => gameScene.resumeGame(),
    onRestart: () => gameScene.restartCurrentLevel(),
    onNextLevel: () => gameScene.nextLevel(),
    onReturnMenu: () => gameScene.returnToMenu(),
    onToggleMute: () => {
      const muted = audio.toggleMute();
      save.muted = muted;
      ui.updateMuteIcon(muted);
      void persistSave(save);
    },
    onBgmVolumeChange: (v: number) => {
      save.bgmVolume = v;
      audio.setBgmVolume(v);
      void persistSave(save);
    },
    onSfxVolumeChange: (v: number) => {
      save.sfxVolume = v;
      audio.setSfxVolume(v);
      void persistSave(save);
    },
    onTouchModeChange: (mode) => {
      save.touchMode = mode;
      void persistSave(save);
    },
    onUiClick: () => {
      audio.unlock();
      audio.playSfx('click');
    },
  });

  ui.initFromSave(save, integration.config.hostDifficulty);

  gameScene.bindHooks({
    audio,
    ui,
    onReady: () => {
      sceneReady = true;
      gameScene.setDifficulty(save.difficulty);
      // Background preload: prepare Phaser and assets without starting the campaign.
      if (preloadOnly) {
        window.dispatchEvent(new Event('rift-runner-assets-ready'));
        return;
      }
      phaserGame?.resume();
      gameScene.startCampaign(save.difficulty);
      window.dispatchEvent(new Event('rift-runner-scene-ready'));
    },
    onStateChange: (state) => {
      integration.postState(state);
    },
    onLevelComplete: (levelId, score, state) => {
      if (levelId + 1 > save.unlockedLevel) {
        save.unlockedLevel = Math.min(15, levelId + 1);
        ui.rebuildLevelGrid(save.unlockedLevel);
      }
      save.highScore = Math.max(save.highScore, score);
      save.bestLevelScores[levelId] = Math.max(save.bestLevelScores[levelId] || 0, score);
      void persistSave(save);
      integration.postResult('level_complete', state);
      // Continue the campaign automatically after a brief completion pause.
      if (levelAdvanceTimer !== null) window.clearTimeout(levelAdvanceTimer);
      levelAdvanceTimer = window.setTimeout(() => {
        levelAdvanceTimer = null;
        const current = gameScene.getRuntimeState();
        if (current.screen === 'level_complete' && current.level === levelId) {
          gameScene.nextLevel();
        }
      }, 1500); 
    },
    onGameOver: (state) => {
      save.highScore = Math.max(save.highScore, state.score);
      void persistSave(save);
      integration.postResult('game_over', state);
    },
    onCampaignVictory: (score, state) => {
      save.unlockedLevel = 15;
      save.highScore = Math.max(save.highScore, score);
      ui.rebuildLevelGrid(save.unlockedLevel);
      void persistSave(save);
      integration.postResult('campaign_victory', state);
    },
  });

  integration.init({
    onDifficultyChange: (diff) => {
      save.difficulty = diff;
      gameScene.setDifficulty(diff);
      ui.setDifficultyVisual(diff);
    },
    onStart: () => {
      if (!sceneReady) {
        window.dispatchEvent(new CustomEvent('rift-runner-start-failed', {
          detail: 'The Phaser scene was not ready when the website requested Level 1.',
        }));
        return;
      }
      try {
        // The website pauses the hidden preloaded iframe to save CPU. Resume
        // Phaser before starting the campaign, or its render/update loop stays frozen.
        if (!phaserGame) throw new Error('The Phaser game loop is not available yet.');
        phaserGame.resume();
        audio.unlock();
        gameScene.startCampaign(save.difficulty);
        const state = gameScene.getRuntimeState();
        if (state.screen !== 'playing' || state.level !== 1) {
          throw new Error('Level 1 did not enter the playing state after Phaser resumed.');
        }
        window.dispatchEvent(new Event('rift-runner-scene-ready'));
      } catch (error) {
        const detail = error instanceof Error ? error.message : 'Level 1 could not be started.';
        window.dispatchEvent(new CustomEvent('rift-runner-start-failed', { detail }));
      }
    },
    onPause: () => {
      gameScene.pauseGame();
      audio.stopBgm();
      phaserGame?.pause();
    },
    onResume: () => {
      phaserGame?.resume();
      gameScene.resumeGame();
    },
    onRestart: () => gameScene.restartCurrentLevel(),
  });

  bindAutoSave(() => ({ ...save }));

  const mount = document.getElementById('canvas-mount')!;
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: mount,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#090d16',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: '100%',
      height: '100%',
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat,
    },
    scene: [gameScene],
  });

  phaserGame = game;

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Register deterministic window.game handle for testing and debugging
  window.game = {
    get state() {
      return gameScene.getRuntimeState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        gameScene.stepSimulation(dt);
      }
    },
    pause() {
      gameScene.pauseGame();
    },
    resume() {
      gameScene.resumeGame();
    },
    startLevel(levelId: number, difficulty?: Difficulty) {
      if (!sceneReady) return;
      gameScene.startLevel(levelId, difficulty ?? save.difficulty);
    },
    getLevelCount() {
      return 15;
    },
  };
}

void bootstrap();
