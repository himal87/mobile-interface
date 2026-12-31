/* Shared built-in game catalogue.
   This is the single source used by the homepage game launcher and Game Guides.
   Adding a built-in game here makes it appear in Game Guides automatically.
   Every built-in game must include guide metadata (objective, howToPlay and tips).
   Update the matching entry whenever gameplay, controls, win conditions or steps change.
   Keep title, help, keys and guide metadata aligned with the current playable implementation.
   Browser Back is handled by the shared site launcher for every built-in game; it closes the active game layer before navigating away from the site. */
(function(root){
 'use strict';
 const catalogue = {
 snake:{title:'Neon Snake',icon:'NS',sub:'ARCADE / CLASSIC',help:'Steer with the arrow keys or W/A/S/D. Move the mouse in the direction you want to turn, or click the board in the direction of the snake head. Eat the glowing food and avoid walls and your own tail.',keys:['ARROWS','W A S D','MOUSE'],score:'SCORE'},
 ludo:{title:'Ludo',icon:'LU',sub:'BOARD GAME / MULTIPLAYER',help:'Roll a six to bring a token out of the yard. Move around the board, capture opponents and bring all four tokens home.',keys:['ROLL DICE','SELECT TOKEN','2–4 PLAYERS'],score:'TOKENS HOME'},
 breakout:{title:'Block Breaker',icon:'BB',sub:'ARCADE / ACTION',help:'Move the paddle to bounce the ball into the bricks. Clear the wall before you run out of lives. Move with the arrow keys or your mouse.',keys:['← →','MOUSE'],score:'SCORE'},
 space:{title:'Space Defender',icon:'SD',sub:'ARCADE / SHOOTER',help:'Move the ship by moving your mouse or dragging a finger across the play area. Click or hold either mouse button to fire; on mobile, touch and hold while dragging. Keyboard alternatives: ← / → or A / D to move, Space to fire. Easy starts with 5 lives, Medium with 3 and Hard with 2. Survive and clear all 6 waves to win. Enemy movement speed increases gradually with each wave; Wave 6 is the final wave.',keys:['MOUSE / DRAG','CLICK / HOLD','← → / A D','SPACE','6 WAVES'],score:'SCORE'},
 '2048':{title:'2048',icon:'24',sub:'PUZZLE / NUMBER',help:'Slide all tiles in one direction. Matching numbers merge into one larger tile. Keep merging until you reach 2048.',keys:['ARROWS','W A S D'],score:'SCORE'},
 memory:{title:'Memory Match',icon:'MM',sub:'PUZZLE / MEMORY',help:'Turn over two cards at a time. Find every matching pair using as few moves as possible.',keys:['MOUSE / TAP'],score:'MOVES'},
 tic:{title:'Tic Tac Toe',icon:'XO',sub:'STRATEGY / VS CPU',help:'You are X. The computer is O. Take turns placing marks and make a line of three to win.',keys:['MOUSE / TAP'],score:'WINS'},
 cupshuffle:{title:'Three-Cup Shuffle',icon:'3C',sub:'ARCADE / MEMORY',help:'Choose one or two balls and a shuffle level before starting. Follow the cups and select one cup; finding either ball wins.',keys:['1 OR 2 BALLS','LOW / MEDIUM / HIGH','SELECT ONE CUP'],score:'WINS'},
 mines:{title:'Minefield',icon:'MF',sub:'STRATEGY / LOGIC',help:'Reveal every safe square without hitting a mine. Numbers show how many mines touch that square. Right-click or long-press a square to flag it.',keys:['CLICK','RIGHT-CLICK FLAG'],score:'SAFE CELLS'},
 reaction:{title:'Reaction Rush',icon:'RR',sub:'REFLEX / SPEED TEST',help:'Press START, wait for the panel to turn green, then click as fast as possible. Five rounds make your average.',keys:['MOUSE / TAP'],score:'BEST TIME'},
 word:{title:'Word Scramble',icon:'WS',sub:'PUZZLE / WORD GAME',help:'Unscramble the letters using the clue. Solve five words before the 60-second timer reaches zero.',keys:['TYPE','ENTER TO SUBMIT'],score:'POINTS'},
 simon:{title:'Simon Says',icon:'SS',sub:'REFLEX / SEQUENCE',help:'Watch the coloured pads light up, then repeat the sequence in the same order. Each successful round adds one more step.',keys:['MOUSE / TAP'],score:'LEVEL'},
 stickman:{title:'Stickman Battle',icon:'SB',sub:'ACTION / DOJO DUEL',help:'Fight a best-of-three dojo duel against the CPU or another local player. Mobile: tap HIT or KICK for a quick attack; hold for 0.55 seconds to charge a heavy attack. Tap GUARD to dodge; hold to block. Use the dedicated TORNADO button when your energy is ready. Desktop: A/D move, W jump, J hit, F kick, S block, Shift dodge and K/Space Tornado Kick. Choose Easy, Medium or Hard against the CPU.',keys:['A / D MOVE','W JUMP','J HIT / HOLD HEAVY','F KICK / HOLD HEAVY','S GUARD','SHIFT DODGE','K / SPACE TORNADO','MOBILE TAP / HOLD'],score:'ROUNDS WON'},
 chess:{title:'Chess',icon:'CH',sub:'STRATEGY / CLASSIC',help:'Choose to play against the computer or share the board with another player on the same device. Full legal chess rules are supported.',keys:['CHOOSE MODE','MOUSE / TAP'],score:'MOVES'},
 targettap:{title:'Target Tap',icon:'TT',sub:'REFLEX / AIM PRACTICE',help:'Timed Easy, Medium and Hard modes challenge you to hit their required totals before time runs out. Unlimited starts at Medium intensity, increases falling-object speed, density and danger frequency, and runs without a target quota or time limit. The first danger hit removes one life; the second ends the run. Cancel or exit to stop early.',keys:['MOUSE CLICK','TOUCH / TAP','KEYBOARD TAB + ENTER','CANCEL RUN'],score:'HITS'},
 rift:{title:'Rift Runner',icon:'RR',sub:'ADVENTURE / PLATFORMER',help:'Cross three fractured worlds. Collect at least five rift shards in each stage to open the portal. Move with A/D or the arrow keys, jump with W/Up/Space and dash with Shift. Defeat roaming creatures by landing on them, avoid spikes, activate checkpoints and preserve your hearts across the full adventure. The original canvas-drawn character is the only player renderer. A short left-click gives a small step left; hold the left mouse button to keep moving left. A short right-click gives a small step right; hold the right mouse button to keep moving right. While one direction is being held, clicking the opposite mouse button triggers an immediate jump without cancelling the held movement. After collecting enough shards and reaching the portal, press Enter at the NEXT WORLD screen to enter the next stage; clicking NEXT WORLD also works. Keyboard and mobile touch controls remain available. The Sound On/Off toggle sits at the top and starts enabled.',keys:['LEFT-CLICK: STEP LEFT / HOLD: MOVE LEFT','RIGHT-CLICK: STEP RIGHT / HOLD: MOVE RIGHT','OPPOSITE CLICK WHILE MOVING: JUMP','ENTER: NEXT WORLD AFTER CLEAR','A / D OR ← →','W / ↑ / SPACE JUMP','SHIFT DASH','TOUCH CONTROLS','3 WORLDS / 5 SHARDS EACH'],score:'SCORE'}
};
 const guideData = {
  "2048": {
    "order": 12,
    "anchor": "game-2048",
    "category": "NUMBER PUZZLE",
    "tag": "ARROWS · WASD",
    "objective": "combine matching numbered tiles until a tile reaches 2048. Each move slides the board in one direction. When two tiles with the same value collide, they merge into a single tile with their values added together. A new tile appears after a valid move.",
    "howToPlay": [
      "Use the arrow keys or W, A, S and D to slide tiles up, down, left or right.",
      "Matching values merge when they meet during the move. A tile cannot merge twice in the same move.",
      "Continue combining values while leaving room for new tiles. The game ends when no move can change the board."
    ],
    "tips": "Choose one corner for your largest tile and keep it there. Build a descending sequence along one edge, and avoid moving the biggest tile away from the corner unless there is no safe alternative. Before every move, check whether it breaks your ordered rows or leaves isolated tiles that cannot combine efficiently."
  },
  "snake": {
    "order": 1,
    "anchor": "neon-snake",
    "category": "ARCADE",
    "tag": "ARROWS · WASD",
    "objective": "steer the snake to the food, collect it and grow for as long as possible. Each bite increases the snake's length and makes the available space tighter. The round ends when the snake collides with a wall or runs into its own body.",
    "howToPlay": [
      "Start moving in an open direction and guide the snake toward the food.",
      "Use the arrow keys or W, A, S and D to change direction. Plan turns before the head reaches a corner.",
      "Keep enough room to turn around the growing tail. Avoid trapping the head inside a loop."
    ],
    "tips": "Make wide routes around the board rather than repeated tight turns near the centre. As the snake grows, keep a predictable path and avoid crossing the route you need for your next turn. Do not reverse directly into the body. Short, deliberate turns are safer than last-second corrections."
  },
  "chess": {
    "order": 2,
    "anchor": "chess",
    "category": "STRATEGY",
    "tag": "CHOOSE MODE · CLICK / TAP",
    "objective": "checkmate the opposing king. A king is in check when it is attacked; checkmate occurs when the king is in check and no legal move can remove the threat. The game supports standard piece movement, captures, castling, en passant and pawn promotion through its chess rules engine.",
    "howToPlay": [
      "Choose a play mode first: play against the computer or use the friend-based game flow.",
      "Select a piece, then select a legal destination square. The board updates after each move.",
      "Develop knights and bishops, protect your king and avoid leaving valuable pieces undefended.",
      "When a pawn reaches the far side of the board, use the promotion choice presented by the game."
    ],
    "tips": "Control the centre, develop minor pieces and castle when it improves king safety. Before moving, check whether the destination square is attacked and whether your move exposes your king. Look for checks, captures and direct threats before choosing a quiet move."
  },
  "tic": {
    "order": 3,
    "anchor": "tic-tac-toe",
    "category": "STRATEGY",
    "tag": "MOUSE · TAP",
    "objective": "place three of your marks in a straight line horizontally, vertically or diagonally before the computer does. In the standard game, you play as X and the computer plays as O. A full board with no three-in-a-row result is a draw.",
    "howToPlay": [
      "Choose any empty square to place X. The computer then places O in an available square.",
      "Continue taking turns until one side completes a line or every square is occupied.",
      "Use a mouse click on desktop or tap a square on a touch screen."
    ],
    "tips": "Take the centre when available because it belongs to four possible winning lines. Corners create more opportunities than edge squares. Each turn, first check whether the opponent can win next; block that square before building your own line. Watch for forks: a move that creates two separate winning threats at once."
  },
  "ludo": {
    "order": 4,
    "anchor": "ludo",
    "category": "BOARD GAME",
    "tag": "ROLL DICE · SELECT TOKEN",
    "objective": "move all four tokens from the starting yard, around the track and into your home area before the other players. Ludo supports two to four players in the available game modes. A six is needed to bring a token out of the yard; the roll then determines how far an eligible token can travel.",
    "howToPlay": [
      "Roll the die using the game's roll control. When a token can move, select the token you want to advance.",
      "Choose a token that can use the roll legally. A six can release a token from the yard.",
      "Move around the track, use safe spaces where available and try to send opposing tokens back when a capture is possible.",
      "Bring each of your four tokens home. The first player to finish all four wins."
    ],
    "tips": "Do not move only one token for the whole match. Keeping several tokens in play gives you more options on later rolls. Before choosing a move, compare the distance to a safe square with the risk of an opponent landing on your token. Near the finish, count the exact spaces needed to enter home."
  },
  "breakout": {
    "order": 5,
    "anchor": "block-breaker",
    "category": "ARCADE",
    "tag": "LEFT / RIGHT · MOUSE",
    "objective": "keep the ball in play by moving the paddle underneath it, then use rebounds to clear the wall of bricks. The paddle is your last line of defence. Missing the ball costs a life; clear the targets while preserving enough lives to finish the round.",
    "howToPlay": [
      "Move the paddle horizontally with the left and right arrow keys or position it with the mouse.",
      "Watch the ball's direction and move the paddle to where it will land, not where it is now.",
      "Angle rebounds toward groups of remaining bricks and keep the ball from passing the paddle."
    ],
    "tips": "Use small paddle corrections as the ball approaches. A large movement at the last instant can place the paddle beyond the landing point. When the ball enters a gap above the brick wall, keep tracking it because it can rebound several times before returning. Prioritise keeping the ball alive over chasing a single brick."
  },
  "cupshuffle": {
    "order": 6,
    "anchor": "three-cup-shuffle",
    "category": "MEMORY",
    "tag": "SETUP · WATCH · SELECT",
    "objective": "follow the hidden ball as the cups move, then select the cup that covers it. Before a round begins, choose whether to play with one or two balls and select a shuffle level: low, medium or high. Finding either hidden ball under the selected cup wins the round under the game's current rules.",
    "howToPlay": [
      "Choose the number of balls and shuffle difficulty on the setup screen.",
      "Watch the cup containing a ball before the shuffle starts. Keep your attention on the cup as it trades places with the others.",
      "When the shuffle stops, select one cup. The result reveals whether a ball was underneath."
    ],
    "tips": "Follow one cup at a time instead of trying to track every movement at once. Keep your eyes on its position during each swap and re-establish its location if the movement becomes fast. Start with the low level to learn the motion before increasing the shuffle speed."
  },
  "mines": {
    "order": 7,
    "anchor": "minefield",
    "category": "LOGIC",
    "tag": "CLICK · RIGHT-CLICK FLAG",
    "objective": "reveal every safe square without opening a mine. A numbered square tells you how many mines touch it, including diagonal neighbours. Use those clues to work out which hidden squares are safe and which must be flagged.",
    "howToPlay": [
      "Click or tap a covered square to reveal it. A number gives the count of adjacent mines.",
      "Right-click a square on desktop to place or remove a flag. On supported touch devices, use the game's long-press flag action.",
      "Continue opening squares that can be proven safe until every safe square has been revealed."
    ],
    "tips": "Read a number together with the covered squares around it. If a one touches exactly one unopened square, that square must contain a mine; mark it. If all mines indicated by a number are already flagged, its other covered neighbours are safe. Avoid guessing when another clue can resolve the area."
  },
  "word": {
    "order": 8,
    "anchor": "word-scramble",
    "category": "WORD PUZZLE",
    "tag": "TYPE · ENTER · 60 SECONDS",
    "objective": "rearrange mixed-up letters into the correct word, using the clue to identify the answer. The current round asks you to solve five words before the 60-second timer runs out. Correct answers add points and move the round forward.",
    "howToPlay": [
      "Read the clue first, then inspect the scrambled letters.",
      "Type your proposed word into the answer field and press Enter to submit it.",
      "Continue until all five words are solved or the timer reaches zero."
    ],
    "tips": "Look for common letter pairs, prefixes and endings. Separate vowels from consonants, then test likely word shapes that match the clue. Do not spend the whole timer on one difficult answer; make a reasoned attempt and keep moving. Check that every supplied letter is used once before submitting."
  },
  "space": {
    "order": 11,
    "anchor": "space-defender",
    "category": "ARCADE SHOOTER",
    "tag": "ARROWS / A D · SPACE",
    "objective": "defend your ship from incoming invaders. Move across the play area, fire at enemies and survive the advancing waves. The score rewards successful hits, while allowing enemies to reach or overwhelm your position makes survival harder.",
    "howToPlay": [
      "Use the left and right arrow keys or A and D to move the ship.",
      "Press Space to fire. Continue moving to line up shots with targets.",
      "Watch the formation and respond to enemies that approach the lower part of the screen."
    ],
    "tips": "Fire while repositioning rather than staying in one lane. Track the movement pattern of the nearest threats and move early to avoid being trapped at an edge. Aim at groups when their paths align. A clear escape route is more useful than holding a position that gives you a few extra shots."
  },
  "memory": {
    "order": 13,
    "anchor": "memory-match",
    "category": "MEMORY",
    "tag": "MOUSE · TAP",
    "objective": "reveal cards two at a time and find every matching pair. Each turn gives you a chance to learn where a symbol is located. The game records the number of moves, so the challenge is to clear the board using as few turns as possible.",
    "howToPlay": [
      "Select a face-down card to reveal its symbol.",
      "Select a second card. If the symbols match, the pair stays solved; otherwise the cards turn face down again.",
      "Use a mouse click or tap to select cards and repeat until every pair has been found."
    ],
    "tips": "Remember both the symbol and the position of every card you reveal. When a new card appears, compare it with all previously seen unmatched cards before choosing the second card. Work through the board in a consistent order so you can recall where earlier symbols appeared."
  },
  "reaction": {
    "order": 14,
    "anchor": "reaction-rush",
    "category": "REFLEX TEST",
    "tag": "START · WAIT · CLICK",
    "objective": "measure how quickly you respond to a visual signal. The game runs five rounds and calculates an average reaction time. The signal appears after a waiting period; clicking before it appears is a false start and does not measure a valid response.",
    "howToPlay": [
      "Press Start to begin the round.",
      "Wait until the panel changes to green. Do not click while it is waiting.",
      "Click or tap as soon as the green signal appears. Repeat until all five rounds are complete."
    ],
    "tips": "Keep your pointer or finger ready without pressing early. Look at the signal area rather than moving your attention around the screen. Use the same input method across all five rounds to keep the comparison consistent. Browser performance, display refresh rate, device input and system load can affect measured results."
  },
  "simon": {
    "order": 15,
    "anchor": "simon-says",
    "category": "SEQUENCE",
    "tag": "MOUSE · TAP",
    "objective": "remember and repeat a growing sequence of coloured pads. The game shows a pattern, then asks you to reproduce it in the same order. Each successful round adds another step, so the sequence becomes longer as you progress.",
    "howToPlay": [
      "Watch the pads as they light up and note the order of the colours.",
      "When the display finishes, select the pads in exactly the same order using a mouse or touch input.",
      "A correct sequence advances to the next level. An incorrect choice ends the current run."
    ],
    "tips": "Group the sequence into smaller chunks instead of memorising a long chain as unrelated flashes. Say the colours quietly or associate each pad with a position such as top-left or bottom-right. Wait for the cue sequence to finish before entering your response, and avoid rapid taps that can skip a pad."
  },
  "stickman": {
    "order": 16,
    "anchor": "stickman-battle",
    "category": "ACTION FIGHTER",
    "tag": "TOUCH · KEYBOARD · CPU / 2P",
    "objective": "Win a best-of-three dojo duel by defeating the CPU opponent or the other local player. Reduce the opposing fighter's health to zero while protecting your own. CPU matches offer Easy, Medium and Hard difficulties.",
    "howToPlay": [
      "Choose VS CPU or 2 PLAYERS. In CPU mode, select Easy, Medium or Hard, then press FIGHT.",
      "On mobile, use LEFT and RIGHT to move and JUMP to leap. The combat controls stay along the bottom edge.",
      "Tap HIT for a quick punch or hold it for 0.55 seconds to charge a heavy punch. Tap KICK for a normal kick or hold for a heavy kick.",
      "Tap GUARD to dodge. Hold GUARD for 0.55 seconds to activate a block.",
      "Build energy through combat. Press TORNADO to perform the jumping, rotating Tornado Kick when at least 45 energy is available.",
      "On desktop, use A/D to move, W to jump, J to punch, F to kick, S to block, Shift to dodge and K or Space for Tornado Kick. In local two-player mode, Player 2 uses the arrow keys and U/I/O/P.",
      "Win two rounds to take the match. A final Tornado Kick can trigger the cinematic wall-impact knockout."
    ],
    "tips": "Use short taps when you need quick attacks and charge only when you have enough space to commit to a heavier move. GUARD is context-sensitive: a quick tap dodges, while a full hold blocks. Save energy for a clear Tornado Kick opening; the move costs 45 energy. Avoid repeatedly attacking into an active block, and use jumps and dodges to change your timing."
  },
  "targettap": {
    "order": 9,
    "anchor": "target-tap",
    "category": "REFLEX",
    "tag": "MOUSE · TAP · KEYBOARD",
    "objective": "Complete the timed challenge in Easy (30 hits in 50 seconds), Medium (40 hits in 45 seconds) or Hard (50 hits in 40 seconds). Unlimited has no hit quota or time limit: it begins at Medium intensity, rapidly increases falling speed, target density and danger frequency until reaching roughly twice Hard speed, then continues with smaller gradual increases. Unlimited ends only when the player cancels/exits or hits a danger target twice.",
    "howToPlay": [
      "Choose Easy, Medium, Hard or Unlimited from the level selector.",
      "In Easy, reach 30 hits before 50 seconds. In Medium, reach 40 hits before 45 seconds. In Hard, reach 50 hits before 40 seconds.",
      "In Unlimited, tap as many falling targets as possible. The HUD shows total hits, elapsed time and remaining lives; there is no target quota and no time-based loss.",
      "The first red danger hit removes one life. The second danger hit uses the last life and ends the run. Use CANCEL RUN or exit the game to stop earlier.",
      "Unlimited starts at Medium intensity and ramps quickly toward twice Hard falling speed. After that, speed, spawn frequency, simultaneous targets and danger frequency continue increasing slowly."
    ],
    "tips": "Prioritise safe targets while keeping the red danger symbols in view. In Unlimited, the rising object density and speed become the main challenge; save your two lives by avoiding every danger target. The elapsed clock and hit counter keep running for the entire session."
  },
  "rift": {
    "order": 10,
    "anchor": "rift-runner",
    "category": "ADVENTURE PLATFORMER",
    "tag": "LEFT / RIGHT CLICK · HOLD TO MOVE",
    "objective": "Complete the three-stage Rift Runner adventure. Each world contains more than five glowing rift shards; collect at least five in the current stage to unlock its portal. Reach the portal in all three worlds while keeping at least one heart. The score is built from collected shards, defeated creatures and stage-clear bonuses.",
    "howToPlay": [
      "Choose Easy, Medium or Hard before entering the game. The selected difficulty sets the hearts available for the entire three-world run and adjusts enemy speed.",
      "Move with A and D or the arrow keys. Jump with W, Up or Space. Use Shift to dash through difficult sections; the dash has a short cooldown.",
      "With the mouse, a short left-click gives a small step left and a short right-click gives a small step right. Hold the left button to keep moving left or hold the right button to keep moving right. Movement continues for as long as the direction button is held.",
      "While moving continuously in one direction, click the opposite mouse button to jump immediately. The held direction continues unchanged until its own button is released.",
      "After collecting at least five shards and reaching the portal, press Enter on the WORLD CLEARED / NEXT WORLD screen to enter the next stage. The NEXT WORLD button remains available as an alternative.",
      "Collect the glowing shards as you travel. Land on roaming creatures from above to defeat them and earn bonus points; touching them from the side causes damage.",
      "Avoid spike beds and open gaps. Activate the checkpoint in each world so a hit returns you to a safer position. Collect at least five shards, then touch the portal to continue.",
      "Clear the Lumen Woods, Ember Foundry and Pale Sky to win the full adventure. On touch screens, use the four on-screen movement, jump and dash controls."
    ],
    "tips": "Use short mouse clicks for small corrections and hold a direction button for sustained movement. An opposite-direction click is reserved for an immediate jump and does not interrupt the direction already being held. Do not use Dash immediately after every jump; keep it ready for a wide gap or a crowded hazard section. The portal only checks the shards in the current world, so explore the upper platforms before leaving. Stomping an enemy is safer and more rewarding than running into it. The checkpoint preserves your progress in the current stage, but the hearts are shared across all three worlds. Sound starts enabled; use the SOUND ON control above the game to mute or re-enable effects."
  }
};
 if(root.matchMedia&&root.matchMedia('(max-width: 760px), (max-height: 500px) and (hover: none) and (pointer: coarse)').matches){
  catalogue.snake.help='On a phone, swipe the board up, down, left or right to turn in that same direction. On desktop, use the arrow keys or W/A/S/D, or click the board to steer. Eat the glowing food and avoid walls and your own tail.';
  catalogue.snake.keys=['SWIPE','ARROWS','W A S D','MOUSE CLICK'];
  guideData.snake.howToPlay=[
   'Start moving in an open direction and guide the snake toward the food.',
   'On a phone, swipe the board in the direction you want the snake to turn. A downward finger swipe turns down; an upward swipe turns up.',
   'On a keyboard, use the arrow keys or W, A, S and D. Plan turns before the head reaches a corner.',
   'Keep enough room to turn around the growing tail. Avoid trapping the head inside a loop.'
  ];
  catalogue.rift.help='Cross three fractured worlds. Collect at least five rift shards in each stage to open the portal. Move with A/D or the arrow keys, jump with W/Up/Space and dash with Shift. On a phone, swipe left or right to run, swipe up to jump and swipe down to dash. Defeat roaming creatures by landing on them, avoid spikes, activate checkpoints and preserve your hearts across the full adventure. After collecting enough shards and reaching the portal, press Enter at the NEXT WORLD screen or tap NEXT WORLD. Sound is controlled with the compact speaker icon.';
  catalogue.rift.keys=['SWIPE LEFT / RIGHT: MOVE','SWIPE UP: JUMP','SWIPE DOWN: DASH','A / D OR ← →','W / ↑ / SPACE JUMP','SHIFT DASH','ENTER: NEXT WORLD','3 WORLDS / 5 SHARDS EACH'];
  guideData.rift.tag='SWIPE · KEYBOARD';
  guideData.rift.howToPlay=[
   'Choose Easy, Medium or Hard before entering the game. The selected difficulty sets the hearts available for the entire three-world run and adjusts enemy speed.',
   'On a phone, swipe left or right across the playfield to move. Swipe up to jump and swipe down to dash. These gestures replace the visible touch buttons.',
   'On a keyboard, move with A and D or the arrow keys, jump with W, Up or Space, and use Shift to dash.',
   'With a mouse, hold the left button to move left or the right button to move right. The swipe controls are reserved for touch screens.',
   'Keep each swipe deliberate and finish it before starting another direction. Use jumps for raised platforms and dashes for longer gaps or hazards.',
   'After collecting at least five shards and reaching the portal, press Enter on the WORLD CLEARED / NEXT WORLD screen to enter the next stage. The NEXT WORLD button remains available as an alternative.',
   'Collect the glowing shards as you travel. Land on roaming creatures from above to defeat them and earn bonus points; touching them from the side causes damage.',
   'Avoid spike beds and open gaps. Activate the checkpoint in each world so a hit returns you to a safer position. Collect at least five shards, then touch the portal to continue.',
   'Clear the Lumen Woods, Ember Foundry and Pale Sky to win the full adventure. On touch screens, swipe left/right to move, up to jump and down to dash.'
  ];
  guideData.rift.tips='Use controlled horizontal swipes to adjust position and save upward swipes for jumps. Swipe down to dash through a gap or crowded hazard section. Avoid repeating dash until its short cooldown has ended. The portal only checks the shards in the current world, so explore the upper platforms before leaving. Stomping an enemy is safer and more rewarding than running into it. The checkpoint preserves your progress in the current stage, but the hearts are shared across all three worlds. Sound starts enabled; use the speaker icon above the game to mute or re-enable effects.';
 }
 Object.keys(guideData).forEach(function(id){
  if(catalogue[id]) catalogue[id].guide=guideData[id];
 });
 // Keep the homepage preview separate from the two full guide indexes.
 root.ONLINE_GAMES_HOME_GUIDE_LIST_LIMIT=6;
 root.ONLINE_GAMES_GUIDE_LIST_LIMIT=16;
 root.ONLINE_GAMES_CATALOGUE=catalogue;
 if(typeof module!=='undefined'&&module.exports) module.exports=catalogue;
})(typeof window!=='undefined'?window:globalThis);
