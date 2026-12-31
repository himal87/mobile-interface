#!/usr/bin/env python3
"""Import Pillow Fort's Rift Runner build and connect it to the site launcher."""
from __future__ import annotations

import re
import shutil
import sys
import zipfile
from pathlib import Path, PurePosixPath

ROOT = Path.cwd()
ARCHIVE = Path(sys.argv[1] if len(sys.argv) > 1 else "rift-runner-source.zip")
PROJECT = ROOT / "rift-runner-project"


def read(path: str) -> str:
    return (ROOT / path).read_text(encoding="utf-8")


def write(path: str, content: str) -> None:
    target = ROOT / path
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content, encoding="utf-8", newline="\n")


def replace_once(content: str, old: str, new: str, label: str) -> str:
    count = content.count(old)
    if count != 1:
        raise RuntimeError(f"Expected one occurrence of {label}; found {count}")
    return content.replace(old, new, 1)


if not zipfile.is_zipfile(ARCHIVE):
    raise SystemExit(f"Not a ZIP archive: {ARCHIVE}")
if PROJECT.exists():
    shutil.rmtree(PROJECT)
PROJECT.mkdir(parents=True)
with zipfile.ZipFile(ARCHIVE) as archive:
    bad_member = archive.testzip()
    if bad_member:
        raise SystemExit(f"Corrupt ZIP member: {bad_member}")
    for entry in archive.infolist():
        relative = PurePosixPath(entry.filename)
        if relative.is_absolute() or ".." in relative.parts:
            raise SystemExit(f"Unsafe ZIP path: {entry.filename}")
    archive.extractall(PROJECT)

required = [
    PROJECT / "index.html",
    PROJECT / "styles.css",
    PROJECT / "dist/bundle.js",
    PROJECT / "src/main.ts",
    PROJECT / "src/levels.ts",
    PROJECT / "assets/backgrounds/bg_world3.png",
    PROJECT / "assets/sprites/player_sheet_4x4.png",
]
missing = [str(path.relative_to(ROOT)) for path in required if not path.is_file()]
if missing:
    raise SystemExit(f"Replacement archive is missing required files: {missing}")

project_html_path = PROJECT / "index.html"
project_html = project_html_path.read_text(encoding="utf-8")
project_html = replace_once(
    project_html,
    '  <script src="dist/bundle.js"></script>',
    '  <script src="dist/bundle.js"></script>\n  <script src="host-bridge.js"></script>',
    "game bundle script tag",
)
project_html_path.write_text(project_html, encoding="utf-8", newline="\n")

bridge = r'''(function () {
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
    if (!data || data.type !== 'himal-game-fullscreen') return;
    document.documentElement.classList.toggle('host-fullscreen', !!data.active);
    document.body.classList.toggle('immersive-game', !!data.active);
    window.dispatchEvent(new Event('resize'));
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
'''
write("rift-runner-project/host-bridge.js", bridge)

styles_path = PROJECT / "styles.css"
styles = styles_path.read_text(encoding="utf-8")
styles += r'''

/* Website integration: its standard selector controls difficulty; this build
   never exposes its own duplicate 15-level grid. */
#btn-levels,
#screen-levels {
  display: none !important;
}
html.embedded-game #screen-menu,
html.embedded-game #screen-levels,
html.embedded-game #screen-instructions,
html.embedded-game #screen-settings {
  display: none !important;
}
html.embedded-game,
html.embedded-game body,
html.embedded-game #game-root {
  width: 100%;
  height: 100%;
  min-height: 100%;
  overflow: hidden;
}
html.embedded-game #game-root {
  min-height: 100dvh;
}
'''
styles_path.write_text(styles, encoding="utf-8", newline="\n")

legacy_page = '''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Rift Runner</title>
  <script>
    (function () {
      var incoming = new URLSearchParams(location.search);
      var next = new URL('rift-runner-project/index.html', location.href);
      var difficulty = (incoming.get('difficulty') || incoming.get('diff') || incoming.get('level') || '').toLowerCase();
      if (['easy', 'medium', 'hard'].includes(difficulty)) next.searchParams.set('difficulty', difficulty);
      if (incoming.get('autostart') === '1') next.searchParams.set('autostart', '1');
      location.replace(next.pathname + next.search + location.hash);
    })();
  </script>
</head>
<body><p>Opening Rift Runner…</p></body>
</html>
'''
write("rift-runner.html", legacy_page)

home = read("index.html")
home = replace_once(
    home,
    " frame.allow='autoplay';frame.loading='eager';frame.referrerPolicy='same-origin';",
    " frame.allow='autoplay; fullscreen';frame.setAttribute('allowfullscreen','');frame.loading='eager';frame.referrerPolicy='same-origin';",
    "Rift Runner iframe permissions",
)
home = replace_once(
    home,
    " frame.src='rift-runner.html?level='+encodeURIComponent(gameDifficulty||'medium');",
    " frame.src='rift-runner-project/index.html?difficulty='+encodeURIComponent(gameDifficulty||'medium')+'&autostart=1';",
    "Rift Runner iframe source",
)
home = replace_once(
    home,
    "  else if(data.action==='state'){if(data.stage)setStatus('WORLD '+data.stage+' / PLAYING');if(data.level)say('Entering '+String(data.level)+'. Collect five rift shards to unlock the portal.');}",
    "  else if(data.action==='state'){if(data.screen==='paused')setStatus('PAUSED');else if(data.screen==='level_complete')setStatus('LEVEL COMPLETE');else if(data.stage)setStatus('WORLD '+data.stage+' / PLAYING');if(data.level&&data.screen==='playing')say('Entering '+String(data.level)+'. Collect the required rift shards to unlock the portal.');}",
    "Rift Runner host status bridge",
)
home = replace_once(
    home,
    "  else if(data.action==='result'){const value=Math.max(0,Math.floor(Number(data.score)||0));setStats(value,'SCORE');saveBest('rift',value);const won=data.outcome==='win';setStatus(won?'YOU WIN':'YOU LOSE');say(won?'All three Rift Runner worlds cleared. Final score: '+value+'.':'Rift Runner ended in World '+(Number(data.stage)||1)+'. Final score: '+value+'.');scheduleAutoRestart();}",
    "  else if(data.action==='result'){const value=Math.max(0,Math.floor(Number(data.score)||0));setStats(value,'SCORE');saveBest('rift',value);const won=data.outcome==='win';setStatus(won?'YOU WIN':'YOU LOSE');say(won?'All 15 Rift Runner levels cleared, including Himal World. Final score: '+value+'.':'Rift Runner ended in World '+(Number(data.stage)||1)+', Level '+(Number(data.level)||1)+'. Final score: '+value+'.');scheduleAutoRestart();}",
    "Rift Runner result bridge",
)
write("index.html", home)

catalogue = read("game-catalogue.js")
old_game = re.search(r"\n rift:\{title:'Rift Runner'.*?score:'SCORE'\}\n\};", catalogue, re.S)
if not old_game:
    raise RuntimeError("Could not locate the Rift Runner game catalogue entry")
new_game = r'''
 rift:{title:'Rift Runner',icon:'RR',sub:'ADVENTURE / 15-LEVEL CAMPAIGN',help:'A single-player platform adventure across 15 levels in three fractured worlds. Collect the required Rift Shards to unlock each portal, defeat the world bosses at Levels 5, 10 and 15, and finish in Himal World. The website selects Easy, Medium or Hard before launch; the campaign always starts at Level 1 and advances through the portals. Every level gives exactly three lives. Move with A/D or Left/Right, jump with W/Up/Space, crouch or slide with S/Down, and fire with left-click, Enter, J or F. Pause with Esc. Touch devices receive on-screen movement, slide, fire and jump controls.',keys:['A / D OR ← / → MOVE','W / ↑ / SPACE JUMP','S / ↓ CROUCH / SLIDE','LEFT CLICK / ENTER / J / F FIRE','ESC PAUSE','TOUCH CONTROLS','15 LEVELS / 3 WORLDS','3 LIVES PER LEVEL'],score:'SCORE'}
};'''
catalogue = catalogue[:old_game.start()] + new_game + catalogue[old_game.end():]
old_guide = re.search(r'  "rift": \{\n.*?\n  \}\n\};', catalogue, re.S)
if not old_guide:
    raise RuntimeError("Could not locate Rift Runner guide metadata")
new_guide = '''  "rift": {
    "order": 10,
    "anchor": "rift-runner",
    "category": "ADVENTURE PLATFORMER",
    "tag": "A / D · JUMP · SLIDE · FIRE · TOUCH",
    "objective": "Complete the single-player Rift Runner campaign: 15 levels across three fractured worlds. Collect the Rift Shards required in each level to unlock its portal, defeat the world bosses at Levels 5, 10 and 15, and conquer the final Himal World. The website's standard Easy, Medium or Hard choice sets the difficulty before the game opens. The campaign starts at Level 1, advances through the level-complete portal screens and gives exactly three lives in every level.",
    "howToPlay": [
      "Choose Easy, Medium or Hard in the website's standard level selector. The game then opens directly at Level 1; there is no second in-game level or player-selection screen.",
      "Move with A and D or the Left and Right Arrow keys. Jump with W, Up Arrow or Space; holding the jump input gives a higher jump.",
      "Use S or Down Arrow to crouch or slide under low obstacles and incoming hazards. Fire with left-click, Enter, J or F to hit enemies and bosses.",
      "On touch devices, use the on-screen Left, Right, Slide, Fire and Jump controls. Tap or hold a movement control as needed for each platform section.",
      "Collect the required Rift Shards in the current level to unlock the portal. Reach the portal, then choose NEXT LEVEL to continue the campaign; REPLAY LEVEL restarts the current level.",
      "Pause with Esc or the on-screen pause button. Each level has exactly three lives. Defeat the bosses at Levels 5, 10 and 15 to complete the three worlds."
    ],
    "tips": "Look for shard routes on upper platforms before entering the portal. Use crouch/slide for low overhangs and snow hazards in Himal World, and keep firing while approaching shooter enemies. Save jump height for wide gaps and moving platforms. Each level resets the life allowance to three, so focus on clearing the current stage rather than carrying unused lives forward. The final boss is at Level 15 in Himal World."
  }
};'''
catalogue = catalogue[:old_guide.start()] + new_guide + catalogue[old_guide.end():]
write("game-catalogue.js", catalogue)

guides = read("game-guides.html")
guides = replace_once(
    guides,
    '<div class="jump-list" id="builtInGuideJumpList"><a href="#stickman-battle">Stickman Battle</a></div>',
    '<div class="jump-list" id="builtInGuideJumpList"><a href="#rift-runner">Rift Runner</a><a href="#stickman-battle">Stickman Battle</a></div>',
    "static built-in guide jump links",
)
static_rift = '''<article class="guide built-in-guide-card" id="rift-runner" data-built-in-guide-id="rift">
 <div class="guide-head"><div><div class="guide-number">10 / ADVENTURE PLATFORMER</div><h2>Rift Runner</h2></div><span class="tag">A / D · JUMP · SLIDE · FIRE · TOUCH</span></div>
 <section class="guide-detail"><h3>OBJECTIVE</h3><p>Complete 15 single-player levels across three fractured worlds. Collect each level's required Rift Shards, unlock its portal, defeat the bosses at Levels 5, 10 and 15, and conquer Himal World. Select Easy, Medium or Hard in the website before the game opens. Every level has exactly three lives.</p></section>
 <section class="guide-detail"><h3>CONTROLS</h3><p>A / D or Left / Right Arrows to move · W / Up / Space to jump · S / Down to crouch or slide · Left-click / Enter / J / F to fire · Esc to pause. Touch screens show Left, Right, Slide, Fire and Jump controls.</p></section>
 <section class="guide-detail"><h3>HOW TO PLAY</h3><ul>
  <li>Choose Easy, Medium or Hard using the website's standard selector. The campaign starts directly at Level 1; there is no duplicate in-game level or player selector.</li>
  <li>Move, jump, crouch and fire to cross each level, defeat enemies and avoid hazards.</li>
  <li>Collect the required Rift Shards in the current level to unlock its portal, then choose NEXT LEVEL to continue.</li>
  <li>Use REPLAY LEVEL to retry a stage, or Esc / the pause button to pause. Each level grants exactly three lives.</li>
  <li>Defeat the bosses at Levels 5, 10 and 15. The final world is Himal World.</li>
 </ul></section>
 <section class="guide-detail"><h3>TACTICAL TIPS</h3><p>Search upper platforms for shards before entering a portal. Slide beneath low overhangs and snow hazards in Himal World. Save full-height jumps for wide gaps and moving platforms, and fire while approaching shooter enemies. The final boss waits at Level 15.</p></section>
 <a class="play" href="/#gameLibrary">PLAY RIFT RUNNER ↗</a>
</article>
'''
guides = replace_once(
    guides,
    '<div id="builtInGuideList">\n',
    '<div id="builtInGuideList">\n' + static_rift,
    "static Rift Runner fallback article",
)
write("game-guides.html", guides)

validator = read("scripts/validate-game-catalogue.js")
validator = replace_once(
    validator,
    "const riftRunnerHtml = read('rift-runner.html');",
    "const riftRunnerHtml = read('rift-runner.html');\nconst riftRunnerProjectHtml = read('rift-runner-project/index.html');\nconst riftRunnerProjectCss = read('rift-runner-project/styles.css');\nconst riftRunnerHostBridge = read('rift-runner-project/host-bridge.js');\nconst riftRunnerLevels = read('rift-runner-project/src/levels.ts');\nconst riftRunnerWorlds = read('rift-runner-project/src/worlds.ts');",
    "Rift Runner validator file inputs",
)
old_checks = re.search(r"const riftRunnerHasRenderer =\n.*?const riftRunnerSlotTenOrderIsComplete =", validator, re.S)
if not old_checks:
    raise RuntimeError("Could not locate legacy Rift Runner validator checks")
new_checks = '''const riftRunnerHasRenderer =
  indexHtml.includes('function renderRiftRunner()') &&
  indexHtml.includes('rift:renderRiftRunner') &&
  indexHtml.includes("frame.src='rift-runner-project/index.html?difficulty='+encodeURIComponent(gameDifficulty||'medium')+'&autostart=1'") &&
  indexHtml.includes("data.channel!=='himal-arcade-rift-runner'") &&
  indexHtml.includes("data.action==='run-start'");
const riftRunnerPageIsComplete =
  riftRunnerProjectHtml.includes('id="canvas-mount"') &&
  riftRunnerProjectHtml.includes('src="dist/bundle.js"') &&
  riftRunnerProjectHtml.includes('src="host-bridge.js"') &&
  riftRunnerProjectHtml.includes('href="styles.css"') &&
  riftRunnerProjectCss.includes('#screen-levels') &&
  riftRunnerProjectCss.includes('#btn-levels') &&
  riftRunnerLevels.includes('world: 3') &&
  riftRunnerLevels.includes("subtitle: 'Himal World'") &&
  riftRunnerWorlds.includes("name: 'HIMAL WORLD'") &&
  riftRunnerProjectHtml.includes('id="btn-next-level"') &&
  riftRunnerProjectHtml.includes('id="btn-retry"') &&
  riftRunnerProjectHtml.includes('id="btn-pause-hud"');
const riftRunnerGuideIsComplete =
  Boolean(catalogue.rift && catalogue.rift.guide) &&
  catalogue.rift.guide.order === 10 &&
  catalogue.rift.guide.anchor === 'rift-runner' &&
  catalogue.rift.guide.howToPlay.length >= 5 &&
  catalogue.rift.guide.objective.includes('15 levels') &&
  catalogue.rift.guide.objective.includes('three lives');
const riftRunnerInternalLevelSelectIsRemoved =
  riftRunnerProjectCss.includes('#btn-levels') &&
  riftRunnerProjectCss.includes('#screen-levels') &&
  riftRunnerHostBridge.includes("classList.add('hide-level-select')") &&
  riftRunnerHostBridge.includes("classList.add('embedded-game')") &&
  !riftRunnerProjectHtml.includes('autostart=0');
const riftRunnerHostBridgeIsComplete =
  riftRunnerHostBridge.includes('game.startLevel(1, difficulty)') &&
  riftRunnerHostBridge.includes("channel: 'himal-arcade-rift-runner'") &&
  riftRunnerHostBridge.includes("post('run-start'") &&
  riftRunnerHostBridge.includes("post('result'") &&
  riftRunnerHostBridge.includes("channel: 'himal-arcade-navigation'") &&
  riftRunnerHostBridge.includes("action: 'frame-back'") &&
  riftRunnerHostBridge.includes("data.type !== 'himal-game-fullscreen'");
const riftRunnerStaticGuideFallbackExists =
  guideHtml.includes('id="rift-runner" data-built-in-guide-id="rift"') &&
  guideHtml.includes('Rift Runner') &&
  guideHtml.includes('Himal World') &&
  guideHtml.includes('PLAY RIFT RUNNER');
const riftRunnerInputLifecycleIsComplete =
  riftRunnerHostBridge.includes("state.screen === 'gameover'") &&
  riftRunnerHostBridge.includes("state.screen === 'campaign_victory'") &&
  riftRunnerHostBridge.includes("previous.screen === 'title'") &&
  indexHtml.includes("data.action==='run-start'") &&
  indexHtml.includes("data.action==='result'");
const riftRunnerSlotTenOrderIsComplete ='''
validator = validator[:old_checks.start()] + new_checks + validator[old_checks.end():]
obsolete_lifecycle = """const riftRunnerInputLifecycleIsComplete =
  riftRunnerHtml.includes("c==='Enter'&&!e.repeat&&state==='between'") &&
  riftRunnerHtml.includes('runFinished=false') &&
  riftRunnerHtml.includes("if(runFinished||!['running','between'].includes(state))return;") &&
  riftRunnerHtml.includes("notify('run-start'") &&
  indexHtml.includes("data.action==='run-start'") &&
  indexHtml.includes("resetGameResult();const reviewPanel=$('#gameReviewPanel');if(reviewPanel)reviewPanel.hidden=true;");
"""
validator = replace_once(validator, obsolete_lifecycle, "", "obsolete Rift Runner lifecycle validator")
validator = replace_once(
    validator,
    "if (!riftRunnerInputLifecycleIsComplete) errors.push('Rift Runner is missing the Enter-to-advance action or fresh-run result reset.');",
    "if (!riftRunnerInputLifecycleIsComplete) errors.push('Rift Runner is missing its start/retry/terminal-result host lifecycle.');\nif (!riftRunnerInternalLevelSelectIsRemoved) errors.push('Rift Runner still exposes its duplicate in-game 15-level selection UI.');\nif (!riftRunnerHostBridgeIsComplete) errors.push('Rift Runner is missing its auto-start, website result, fullscreen or exit bridge.');\nif (!riftRunnerStaticGuideFallbackExists) errors.push('Rift Runner is missing its static guide fallback.');",
    "Rift Runner validator error messages",
)
write("scripts/validate-game-catalogue.js", validator)

assert (PROJECT / "host-bridge.js").is_file()
assert "rift-runner-project/index.html?difficulty=" in read("index.html")
assert 'data-built-in-guide-id="rift"' in read("game-guides.html")
assert "getRuntimeState(): GameRuntimeState" in (PROJECT / "src/scenes/GameScene.ts").read_text(encoding="utf-8")
print("Rift Runner replacement imported and integrated. Files now ready for validation.")
print(f"Project size: {sum(p.stat().st_size for p in PROJECT.rglob('*') if p.is_file()):,} bytes")
