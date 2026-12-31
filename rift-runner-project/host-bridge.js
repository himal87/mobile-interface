(function () {
  'use strict';

  var params = new URLSearchParams(window.location.search);
  var allowedDifficulties = ['easy', 'medium', 'hard'];
  var requestedDifficulty = String(params.get('difficulty') || params.get('diff') || '').toLowerCase();
  var difficulty = allowedDifficulties.indexOf(requestedDifficulty) >= 0 ? requestedDifficulty : 'medium';
  var embedded = false;
  try { embedded = window.self !== window.top; } catch (error) { embedded = true; }
  var autoStart = embedded || params.get('autostart') === '1';
  var lastState = null;
  var lastScore = null;
  var started = false;
  var startAttempts = 0;
  var exitButtonIds = ['btn-pause-menu', 'btn-victory-menu', 'btn-gameover-menu', 'btn-campaign-menu'];

  if (embedded) {
    document.documentElement.classList.add('embedded-game');
    exitButtonIds.forEach(function (id) {
      var button = document.getElementById(id);
      if (button) button.textContent = 'EXIT GAME';
    });
  }

  // The website owns Easy / Medium / Hard. The duplicate in-game level grid
  // is unavailable; the campaign advances through its level-complete screens.
  document.documentElement.classList.add('hide-level-select');

  function post(action, payload) {
    if (!embedded || !window.parent || window.parent === window) return;
    try {
      window.parent.postMessage(Object.assign({
        channel: 'himal-arcade-rift-runner',
        action: action
      }, payload || {}), window.location.origin);
    } catch (error) {
      // Standalone use remains fully playable if the host bridge is unavailable.
    }
  }

  // Relay a top-edge swipe from the game iframe so the host can reveal its
  // score/status and exit/fullscreen controls without shrinking the canvas.
  var chromeSwipeStart = null;
  document.addEventListener('pointerdown', function (event) {
    if (!embedded || event.pointerType === 'mouse' || event.clientY > 96) return;
    chromeSwipeStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }, { capture: true, passive: true });
  document.addEventListener('pointerup', function (event) {
    if (!chromeSwipeStart || chromeSwipeStart.id !== event.pointerId) return;
    var start = chromeSwipeStart;
    chromeSwipeStart = null;
    var deltaY = event.clientY - start.y;
    if (Math.abs(event.clientX - start.x) > 110) return;
    if (deltaY > 34) post('chrome-reveal');
    else if (deltaY < -34) post('chrome-hide');
  }, { capture: true, passive: true });
  document.addEventListener('pointercancel', function () {
    chromeSwipeStart = null;
  }, { capture: true, passive: true });

  function sendSnapshot(state) {
    if (!state || typeof state !== 'object') return;

    if (state.score !== lastScore) {
      lastScore = state.score;
      post('score', { score: Number(state.score) || 0 });
    }

    var previous = lastState;
    if (!previous && state.screen === 'playing') {
      post('run-start', { score: Number(state.score) || 0 });
    } else if (previous) {
      var isFreshRun =
        (previous.screen === 'title' || previous.screen === 'gameover' || previous.screen === 'campaign_victory') &&
        state.screen === 'playing';
      if (isFreshRun) post('run-start', { score: Number(state.score) || 0 });
    }

    if (!previous || previous.screen !== state.screen || previous.level !== state.level || previous.world !== state.world) {
      post('state', {
        stage: Number(state.world) || 1,
        world: Number(state.world) || 1,
        level: 'Level ' + (Number(state.level) || 1),
        screen: String(state.screen || '')
      });
    }

    if (state.screen === 'gameover' && (!previous || previous.screen !== 'gameover')) {
      post('result', { outcome: 'lose', score: Number(state.score) || 0, stage: Number(state.world) || 1, level: Number(state.level) || 1 });
    } else if (state.screen === 'campaign_victory' && (!previous || previous.screen !== 'campaign_victory')) {
      post('result', { outcome: 'win', score: Number(state.score) || 0, stage: Number(state.world) || 3, level: Number(state.level) || 15 });
    }

    lastState = {
      screen: state.screen,
      score: state.score,
      level: state.level,
      world: state.world
    };
  }

  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin || event.source !== window.parent) return;
    var data = event.data;
    if (!data) return;
    if (data.type === 'himal-game-viewport') {
      document.documentElement.style.setProperty('--himal-viewport-width', Math.max(1, Number(data.width) || window.innerWidth) + 'px');
      document.documentElement.style.setProperty('--himal-viewport-height', Math.max(1, Number(data.height) || window.innerHeight) + 'px');
      window.requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
      return;
    }
    if (data.type !== 'himal-game-fullscreen') return;
    document.documentElement.classList.toggle('host-fullscreen', !!data.active);
    document.body.classList.toggle('immersive-game', !!data.active);
    window.requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  });

  if (embedded) {
    document.addEventListener('click', function (event) {
      var target = event.target;
      var button = target && target.closest ? target.closest(exitButtonIds.map(function (id) { return '#' + id; }).join(',')) : null;
      if (!button) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      window.parent.postMessage({ channel: 'himal-arcade-navigation', action: 'frame-back' }, window.location.origin);
    }, true);
  }

  function startFirstLevelWhenReady() {
    if (!autoStart || started) return;
    startAttempts += 1;
    var game = window.game;
    var state = game && game.state;
    if (game && typeof game.startLevel === 'function' && state) {
      if (state.screen === 'playing') {
        started = true;
      } else if (state.screen === 'title') {
        // Phaser's onReady callback gates startLevel; retry until accepted.
        game.startLevel(1, difficulty);
        var updated = game.state;
        if (updated && updated.screen === 'playing') started = true;
      }
    }
    if (!started && startAttempts < 1200) window.requestAnimationFrame(startFirstLevelWhenReady);
  }

  function monitorGameState() {
    var game = window.game;
    if (game && game.state) sendSnapshot(game.state);
    window.requestAnimationFrame(monitorGameState);
  }

  var booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    if (autoStart) window.requestAnimationFrame(startFirstLevelWhenReady);
    window.requestAnimationFrame(monitorGameState);
  }
  window.addEventListener('load', boot, { once: true });
  if (document.readyState === 'complete') boot();
})();
