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
 rift:{
  title:'Rift Runner',icon:'RR',sub:'ADVENTURE / PLATFORMER',
  help:'Explore 15 levels across The Forgotten Wilds, The Fractured Abyss and Himal World. Use the original in-game menu to choose Easy, Medium or Hard, start the campaign, or open an unlocked stage through Level Select. Collect each level’s required Rift Shards, unlock its portal and defeat bosses on Levels 5, 10 and 15. Every level starts with exactly 3 lives. Move with A/D or Left/Right Arrows, jump with W/Up/Space, crouch or slide with S/Down, fire with Left Click/J/F/Enter and pause with Esc. Mobile play uses the original landscape touch controls.',
  keys:['A / D OR ARROWS: MOVE','W / UP / SPACE: JUMP','S / DOWN: CROUCH / SLIDE','LEFT CLICK / J / F / ENTER: FIRE','ESC: PAUSE','MOBILE LANDSCAPE TOUCH CONTROLS','15 LEVELS / 3 WORLDS'],
  score:'SCORE'
 }
};
 catalogue.midnightmischief={title:'Midnight Mischief',icon:'MM',sub:'STEALTH / HEIST',help:'Guide Milo through 50 stealth missions across five districts. Avoid guard patrols, dogs, security cameras and sensors; collect the required loot, use hiding places and gadgets, then reach the escape point. The website difficulty selector maps Easy, Medium and Hard to the game’s native Easy, Normal and Hard settings.',keys:['W A S D / ARROWS','SHIFT: RUN','SPACE: HIDE','E: INTERACT','Q: GADGET','F: WHISTLE','R: DASH','TOUCH CONTROLS'],score:'LOOT'};
 const guideData = {
  "2048": {
    "order": 14,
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
    "order": 10,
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
    "order": 12,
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
    "order": 13,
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
    "order": 15,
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
    "order": 16,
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
    "order": 17,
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
    "order": 7,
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
    "order": 11,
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
    "order": 8,
    "anchor": "rift-runner",
    "category": "ADVENTURE PLATFORMER",
    "tag": "KEYBOARD · MOUSE · LANDSCAPE TOUCH",
    "objective": "Complete all 15 levels across The Forgotten Wilds (Levels 1–5), The Fractured Abyss (Levels 6–10) and Himal World (Levels 11–15). Collect the required Rift Shards in each level to unlock its portal and defeat the world bosses on Levels 5, 10 and 15. Every level starts with exactly three lives.",
    "howToPlay": [
      "Open the original Rift Runner home screen. Choose Easy, Medium or Hard, then select PLAY CAMPAIGN to begin. LEVEL SELECT opens the stages you have unlocked. HOW TO PLAY and SOUND remain available from the original menu.",
      "Move left or right with A and D or the Left and Right Arrow keys. On a phone, press and hold the on-screen Left or Right button.",
      "Jump with W, Up Arrow or Space. On a phone, use the JUMP touch button.",
      "Crouch or slide with S or Down Arrow to pass beneath low obstacles and hazards. On a phone, use the SLIDE touch button.",
      "Fire with Left Click, J, F or Enter. On a phone, use the FIRE touch button. Press Esc to pause.",
      "Collect the required Rift Shards shown in the HUD, then reach the portal to clear the level. The campaign contains 15 levels in three worlds; boss encounters appear on Levels 5, 10 and 15.",
      "Each level begins with exactly three lives. Use checkpoints, watch moving platforms and avoid spikes, lava, collapsing platforms, falling rocks and snow slides.",
      "On a phone, rotate the device to landscape for the intended play view. The original game includes a portrait rotation prompt and touch controls."
    ],
    "tips": "Read the shard requirement in the HUD before moving toward the portal. Use the original Level Select screen to replay unlocked stages, and activate checkpoints as you pass them. Save jumps for gaps and raised platforms; use SLIDE beneath low barriers and incoming hazards. Boss levels occur at the end of each world. In Himal World, watch the marksman warning and snow-slide patterns before crossing an exposed route."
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
  catalogue.rift.help='On a phone, play the original Rift Runner game in landscape. Use the on-screen Left and Right buttons to move, JUMP to leap, SLIDE to crouch or slide and FIRE to attack. Choose a difficulty and start the campaign or open an unlocked level from the original game menu. Complete all 15 levels across The Forgotten Wilds, The Fractured Abyss and Himal World, collecting each level’s required shards and defeating bosses on Levels 5, 10 and 15. Every level starts with three lives.';
  catalogue.rift.keys=['LANDSCAPE MODE','LEFT / RIGHT: MOVE','JUMP','SLIDE / CROUCH','FIRE','15 LEVELS / 3 WORLDS'];
  guideData.rift.tag='LANDSCAPE TOUCH · KEYBOARD';
  guideData.rift.howToPlay=[
   'Rotate the phone to landscape. If the portrait prompt appears, tap TRY LANDSCAPE; rotate manually when the browser does not support orientation locking.',
   'Tap and hold the on-screen Left or Right button to move across platforms.',
   'Use JUMP to cross gaps and reach raised platforms.',
   'Use SLIDE to crouch under low ceilings and pass beneath suitable hazards.',
   'Use FIRE to attack enemies. Collect the shard requirement shown in the HUD before entering the portal.',
   'Complete all 15 levels. Boss encounters appear on Levels 5, 10 and 15. Each level starts with three lives.'
  ];
  guideData.rift.tips='Use the landscape view to see more of the route ahead. Keep the next platform and hazard in view before jumping. Save SLIDE for low barriers and snow slides, use FIRE when enemies block the route, and collect the displayed shard requirement before reaching each portal. Every level grants three lives.';
 }
 guideData.midnightmischief = {
  order: 9,
  anchor: 'midnight-mischief',
  category: 'STEALTH HEIST',
  tag: 'WASD · SHIFT · SPACE · E · Q · F · R · TOUCH',
  objective: 'Guide Milo through five districts and 50 stealth missions. Avoid or distract guards, dogs and security systems, collect each mission’s required loot, and reach the green escape point without being caught. The districts progress from Maplewood Neighborhood and Downtown District through Grand Estates and Industrial Harbor to the Secret Research Facility.',
  howToPlay: [
    'Choose a mission from the district and mission selection screens. Early missions introduce movement, hiding, loot and escape; later districts add more cameras, doors, sensors and tougher patrols.',
    'Move with W, A, S, D or the arrow keys. Use the virtual joystick and on-screen action buttons on touch devices.',
    'Hold Shift to run. Running covers ground faster but can attract attention; use slower movement when guards are close.',
    'Press Space to hide in a nearby hiding place. Leave hiding when the patrol route is clear.',
    'Press E to interact with nearby objects, doors, hiding places and mission items when the prompt appears.',
    'Use Q for the selected gadget, F to whistle and lure nearby enemies, and R to dash when you need a quick reposition.',
    'Collect all required mission loot to unlock the green escape point, then reach it to complete the mission. Optional loot can improve the result.',
    'The website difficulty selector offers Easy, Medium and Hard, mapped to the original game’s Easy, Normal and Hard settings. The native game menu, mission progression, upgrades and save data remain intact.'
  ],
  tips: 'Study patrol routes before crossing an exposed area. Use furniture and hiding spaces to break sightlines, and deploy the Wind-Up Mouse or another gadget to draw guards away from a route. Cameras and sensors can expose a direct approach, so look for alternate paths. Sprint and dash are useful for short escapes but can create noise; use them deliberately. Secure the required loot before heading to the green escape point.'
 };
 Object.keys(guideData).forEach(function(id){
  if(catalogue[id]) catalogue[id].guide=guideData[id];
 });
 // Keep the homepage preview separate from the two full guide indexes.
 root.ONLINE_GAMES_HOME_GUIDE_LIST_LIMIT=6;
 root.ONLINE_GAMES_GUIDE_LIST_LIMIT=16;
 root.ONLINE_GAMES_CATALOGUE=catalogue;
 /* MIDNIGHT_MISCHIEF_SITE_LAUNCHER */
(function(){
 'use strict';
 if(typeof document==='undefined')return;
 const grid=document.querySelector('#gameGrid');
 if(!grid||grid.querySelector('.game-card[data-id="midnightmischief"]'))return;
 const card=document.createElement('article');
 card.className='game-card';
 card.dataset.id='midnightmischief';
 card.dataset.category='Stealth';
 card.dataset.name='Midnight Mischief';
 card.setAttribute('role','button');
 card.setAttribute('tabindex','0');
 card.setAttribute('aria-label','Play Midnight Mischief');
 card.innerHTML='<div class="game-art" style="background:#101725;position:relative"><span class="art-badge" style="z-index:2;padding:5px 7px;background:rgba(8,12,22,.78);color:#f8fafc">09 / STEALTH</span><img src="https://cdn.creativeclaw.co/u/9335d228/images/b583c658-6ca8-4f48-9a22-06079c8f9f3e.jpg" alt="Midnight Mischief game artwork" style="display:block;width:100%;height:100%;object-fit:cover"><span class="art-play" style="z-index:2;padding:5px 7px;background:rgba(8,12,22,.78);color:#f8fafc">OPEN ↗</span></div><div class="game-info"><div class="game-title-row"><span class="game-title">Midnight Mischief</span><span class="game-type">STEALTH / HEIST</span></div><p class="game-desc">Sneak through five districts and complete 50 heist missions as Milo.</p><div class="game-meta"><span class="difficulty">50 MISSIONS / 5 DISTRICTS</span><span class="launch">PLAY ↗</span></div></div>';
 const rift=grid.querySelector('.game-card[data-id="rift"]');
 if(rift)rift.insertAdjacentElement('afterend',card);else grid.appendChild(card);
 Array.from(grid.querySelectorAll('.game-card[data-id] .art-badge')).forEach(function(badge,index){
  badge.textContent=badge.textContent.replace(/^\s*\d+/,String(index+1).padStart(2,'0'));
 });
 let activeLayer=null;
 function isTouchMobileDevice(){
  const coarse=window.matchMedia?window.matchMedia('(pointer: coarse)').matches:('ontouchstart' in window);
  const width=Number(screen.width)||window.innerWidth||0;
  const height=Number(screen.height)||window.innerHeight||0;
  return coarse&&Math.min(width,height)<=1000;
 }
 function deviceOrientation(){
  const type=screen.orientation&&screen.orientation.type;
  if(type)return type.indexOf('landscape')===0?'landscape':'portrait';
  const width=Number(screen.width)||0;
  const height=Number(screen.height)||0;
  if(width&&height&&width!==height)return width>height?'landscape':'portrait';
  if(window.matchMedia){
   if(window.matchMedia('(orientation: landscape)').matches)return 'landscape';
   if(window.matchMedia('(orientation: portrait)').matches)return 'portrait';
  }
  return 'unknown';
 }
 function installLandscapeStyles(){
  if(document.getElementById('midnightMischiefLandscapeOnlyStyles'))return;
  const style=document.createElement('style');
  style.id='midnightMischiefLandscapeOnlyStyles';
  style.textContent=
   '#midnightMischiefOverlay.immersive-mobile{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;height:100dvh!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;background:#000!important;touch-action:none!important}' +
   '#midnightMischiefOverlay.immersive-mobile.orientation-pending .mm-stage{visibility:hidden!important}' +
   '#midnightMischiefOverlay.immersive-mobile.portrait-blocked .mm-stage{visibility:hidden!important}' +
   '@media screen and (orientation:portrait){#midnightMischiefOverlay.immersive-mobile .mm-stage{visibility:hidden!important}}' +
   '#midnightMischiefOverlay.immersive-mobile .mm-stage{display:grid!important;place-items:center!important;position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;min-width:0!important;min-height:0!important;overflow:hidden!important}' +
   '#midnightMischiefOverlay.immersive-mobile .mm-game-frame[src]{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;min-width:0!important;min-height:0!important;border:0!important}';
  document.head.appendChild(style);
 }
 function requestLandscapeLock(){
  try{
   if(!screen.orientation||typeof screen.orientation.lock!=='function')return Promise.resolve(false);
   return Promise.resolve(screen.orientation.lock('landscape')).then(function(){return true},function(){return false});
  }catch(error){return Promise.resolve(false)}
 }
 function enterMobileLandscape(layer,closeGame,isClosed){
  installLandscapeStyles();
  let fullscreenRequest;
  try{
   if(document.fullscreenElement===layer)fullscreenRequest=Promise.resolve();
   else if(typeof layer.requestFullscreen==='function'){
    try{fullscreenRequest=layer.requestFullscreen({navigationUI:'hide'})}
    catch(optionError){fullscreenRequest=layer.requestFullscreen()}
   }else if(typeof layer.webkitRequestFullscreen==='function'){
    layer.webkitRequestFullscreen();fullscreenRequest=Promise.resolve();
   }else fullscreenRequest=Promise.reject(new Error('Fullscreen is unavailable'));
  }catch(error){fullscreenRequest=Promise.reject(error)}
  // Request landscape from the card tap, then retry after fullscreen if required.
  const firstLockRequest=requestLandscapeLock();
  Promise.resolve(fullscreenRequest).then(function(){
   const fullscreenActive=document.fullscreenElement===layer||document.webkitFullscreenElement===layer;
   if(!fullscreenActive){
    closeGame();
    return false;
   }
   return Promise.resolve(firstLockRequest).then(function(locked){
    return locked?true:requestLandscapeLock();
   });
  },function(){
   closeGame();
   return false;
  }).then(function(){
   if(isClosed()||!layer.isConnected)return;
   // The game must not appear unless the device is in landscape fullscreen.
   const current=deviceOrientation();
   if(current!=='landscape'){
    closeGame();
    return;
   }
   layer.classList.remove('orientation-pending');
   function handleOrientationChange(){
    if(isClosed()||!layer.isConnected)return;
    const next=deviceOrientation();
    // Never render the game in portrait. Hide the stage immediately and
    // reassert the native landscape lock until the device returns to landscape.
    if(next==='portrait'){
     layer.classList.add('portrait-blocked');
     requestLandscapeLock();
     return;
    }
    if(next==='landscape')layer.classList.remove('portrait-blocked');
   }
   window.addEventListener('orientationchange',handleOrientationChange,{passive:true});
   if(screen.orientation&&typeof screen.orientation.addEventListener==='function'){
    screen.orientation.addEventListener('change',handleOrientationChange);
   }
   layer.__midnightLandscapeOrientationCleanup=function(){
    window.removeEventListener('orientationchange',handleOrientationChange);
    if(screen.orientation&&typeof screen.orientation.removeEventListener==='function'){
     screen.orientation.removeEventListener('change',handleOrientationChange);
    }
   };
  });
  return function(){
   try{if(layer.__midnightLandscapeOrientationCleanup)layer.__midnightLandscapeOrientationCleanup()}catch(error){}
   try{if(screen.orientation&&typeof screen.orientation.unlock==='function')screen.orientation.unlock()}catch(error){}
   if(document.fullscreenElement===layer&&typeof document.exitFullscreen==='function'){
    try{const exit=document.exitFullscreen();if(exit&&typeof exit.catch==='function')exit.catch(function(){})}catch(error){}
   }else if(document.webkitFullscreenElement===layer&&typeof document.webkitExitFullscreen==='function'){
    try{document.webkitExitFullscreen()}catch(error){}
   }
  };
 }
 function openLayer(){
  if(activeLayer)return;
  const mobileImmersive=isTouchMobileDevice();
  const priorOverflow=document.body.style.overflow;
  const layer=document.createElement('section');
  layer.id='midnightMischiefOverlay';
  layer.className=mobileImmersive?'immersive-mobile orientation-pending':'';
  layer.setAttribute('role','dialog');
  layer.setAttribute('aria-modal','true');
  layer.setAttribute('aria-label','Midnight Mischief game');
  const viewportWidth=document.documentElement.clientWidth||window.innerWidth;
  const viewportHeight=document.documentElement.clientHeight||window.innerHeight;
  layer.style.cssText=mobileImmersive
   ?'position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;z-index:2147482000;background:#000;color:#f8fafc;display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,sans-serif'
   :'position:fixed;left:0;top:0;right:auto;bottom:auto;width:'+viewportWidth+'px;height:'+viewportHeight+'px;max-width:'+viewportWidth+'px;z-index:2147482000;background:#0c1020;color:#f8fafc;display:flex;flex-direction:column;overflow:hidden;font-family:system-ui,sans-serif';
  const header=document.createElement('header');
  header.style.cssText='min-height:54px;display:flex;align-items:center;gap:12px;padding:8px 14px;background:#111a2e;border-bottom:1px solid rgba(148,163,184,.25);flex:none';
  const title=document.createElement('strong');title.textContent='MIDNIGHT MISCHIEF';title.style.cssText='font-size:13px;letter-spacing:.09em';
  const status=document.createElement('span');status.textContent='SELECT DIFFICULTY';status.style.cssText='font-size:10px;color:#94a3b8;letter-spacing:.05em';
  const spacer=document.createElement('span');spacer.style.cssText='flex:1';
  const close=document.createElement('button');close.type='button';close.textContent='CLOSE ×';close.style.cssText='border:1px solid #64748b;background:#1e293b;color:#fff;border-radius:6px;padding:8px 12px;font:700 11px system-ui;cursor:pointer';
  header.append(title,status,spacer,close);
  const stage=document.createElement('div');stage.className='mm-stage';stage.style.cssText='position:relative;flex:1;min-height:0;min-width:0;max-width:100%;display:grid;place-items:center;overflow:hidden';
  const picker=document.createElement('div');
  picker.style.cssText=mobileImmersive
   ?'width:min(430px,calc(100% - 32px));display:flex;flex-direction:column;align-items:center;gap:0;padding:12px;background:#0c1020;text-align:center'
   :'width:min(560px,calc(100% - 32px));display:flex;flex-direction:column;align-items:center;gap:16px;padding:28px 20px;background:#121c31;border:1px solid rgba(251,191,36,.25);border-radius:14px;text-align:center';
  const heading=document.createElement('h2');heading.textContent='Choose your difficulty';heading.style.cssText=mobileImmersive?'display:none;margin:0;font-size:24px':'margin:0;font-size:24px';
  const detail=document.createElement('p');detail.textContent='The original game menu and its 50 missions remain unchanged.';detail.style.cssText=mobileImmersive?'display:none;margin:0;color:#aebbd0;font-size:13px;line-height:1.5':'margin:0;color:#aebbd0;font-size:13px;line-height:1.5';
  const choices=document.createElement('div');choices.style.cssText=mobileImmersive?'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:min(560px,100%)':'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:100%';
  const gameFrame=document.createElement('iframe');gameFrame.className='mm-game-frame';gameFrame.title='Midnight Mischief — original game';gameFrame.allow='autoplay; fullscreen; gamepad; orientation-lock';gameFrame.allowFullscreen=true;gameFrame.style.cssText='display:none;width:100%;max-width:100%;min-width:0;height:100%;min-height:0;border:0;background:#000';
  const options=[['easy','EASY'],['medium','MEDIUM'],['hard','HARD']];
  options.forEach(function(option){
   const button=document.createElement('button');button.type='button';button.textContent=option[1];button.style.cssText='min-height:54px;border:1px solid #52617a;background:#1b2a43;color:#fff;border-radius:8px;font:700 13px system-ui;cursor:pointer';
   button.addEventListener('click',function(){
    if(layer.classList.contains('orientation-pending'))return;
    if(status)status.textContent=option[1]+' / LOADING';
    picker.style.display='none';gameFrame.style.display='block';
    gameFrame.src='/midnight-mischief/index.html?difficulty='+option[0];
   });
   choices.appendChild(button);
  });
  picker.append(heading,detail,choices);stage.append(picker,gameFrame);
  if(mobileImmersive)layer.append(stage);else layer.append(header,stage);
  document.body.appendChild(layer);document.body.style.overflow='hidden';
  let lastScreen='';let closed=false;let resultStatusUntil=0;
  let orientationCleanup=function(){};
  if(mobileImmersive)orientationCleanup=enterMobileLandscape(layer,function(){closeLayer(false)},function(){return closed});
  const poll=mobileImmersive?0:window.setInterval(function(){
   if(Date.now()<resultStatusUntil)return;
   try{
    const state=gameFrame.contentWindow&&gameFrame.contentWindow.game&&gameFrame.contentWindow.game.state;
    if(!state)return;
    const mission=Math.max(1,Math.floor(Number(state.missionId)||1));
    if(state.screen==='playing')status.textContent='MISSION '+mission+' / PLAYING';
    else if(state.screen==='gameover')status.textContent='MISSION '+mission+' / CAPTURED';
    else if(lastScreen==='playing'&&state.screen==='title')status.textContent='MISSION '+mission+' / COMPLETE';
    else status.textContent='READY / MISSION '+mission;
    lastScreen=String(state.screen||'');
   }catch(error){}
  },700);
  const onMessage=function(event){
   if(event.origin!==window.location.origin||event.source!==gameFrame.contentWindow||!event.data||event.data.game!=='midnight-mischief'||event.data.type!=='MIDNIGHT_MISCHIEF_RESULT')return;
   const stats=event.data.stats||{};
   const mission=Math.max(1,Math.floor(Number(stats.missionId)||1));
   const loot=Math.max(0,Math.floor(Number(stats.lootCash)||0));
   if(status)status.textContent=(event.data.won?'MISSION '+mission+' COMPLETE / LOOT ':'MISSION '+mission+' FAILED / LOOT ')+loot;
   resultStatusUntil=Date.now()+5000;
  };
  window.addEventListener('message',onMessage);
  let historyPushed=false;
  try{window.history.pushState(Object.assign({},history.state||{},{__midnightMischiefOverlay:true}),'',location.href);historyPushed=true}catch(error){}
  let exitPromptOpen=false;
  let ignorePopstateUntil=0;
  function ensureHistoryGuard(){
   try{
    if(!window.history.state||window.history.state.__midnightMischiefOverlay!==true){
     window.history.pushState(Object.assign({},window.history.state||{},{__midnightMischiefOverlay:true}),'',location.href);
     historyPushed=true;
    }
   }catch(error){}
  }
  function restoreLandscapeFullscreen(){
   if(!mobileImmersive||closed)return;
   let fullscreenRequest=Promise.resolve();
   const fullscreenActive=document.fullscreenElement===layer||document.webkitFullscreenElement===layer;
   if(!fullscreenActive){
    try{
     if(typeof layer.requestFullscreen==='function')fullscreenRequest=layer.requestFullscreen({navigationUI:'hide'});
     else if(typeof layer.webkitRequestFullscreen==='function'){layer.webkitRequestFullscreen();fullscreenRequest=Promise.resolve()}
    }catch(error){fullscreenRequest=Promise.reject(error)}
   }
   Promise.resolve(fullscreenRequest).then(function(){
    if(!closed)requestLandscapeLock();
   },function(){
    // Keep the game surface hidden if fullscreen cannot be restored.
   });
  }
  function askToExit(source){
   if(closed||exitPromptOpen)return;
   if(source==='popstate'&&Date.now()<ignorePopstateUntil){
    ignorePopstateUntil=0;
    ensureHistoryGuard();
    restoreLandscapeFullscreen();
    return;
   }
   exitPromptOpen=true;
   let accepted=false;
   try{accepted=window.confirm('Do you want to exit Midnight Mischief?')}catch(error){}
   exitPromptOpen=false;
   if(accepted){
    const historyEntryStillActive=!!(window.history.state&&window.history.state.__midnightMischiefOverlay===true);
    closeLayer(!historyEntryStillActive);
   }else{
    if(source==='fullscreen')ignorePopstateUntil=Date.now()+900;
    ensureHistoryGuard();
    restoreLandscapeFullscreen();
   }
  }
  function closeLayer(fromHistory){
   if(closed)return;closed=true;window.clearInterval(poll);window.removeEventListener('message',onMessage);
   orientationCleanup();
   try{gameFrame.contentWindow.postMessage({type:'pause'},location.origin)}catch(error){}
   gameFrame.src='about:blank';layer.remove();document.body.style.overflow=priorOverflow;activeLayer=null;
   window.removeEventListener('popstate',onPopState);
   document.removeEventListener('fullscreenchange',onFullscreenChange);
   document.removeEventListener('webkitfullscreenchange',onFullscreenChange);
   layer.removeEventListener('keydown',onLayerKeyDown);
   if(historyPushed&&!fromHistory)try{window.history.back()}catch(error){}
  }
  function onPopState(){askToExit('popstate')}
  function onFullscreenChange(){
   if(closed||exitPromptOpen)return;
   const fullscreenActive=document.fullscreenElement===layer||document.webkitFullscreenElement===layer;
   if(mobileImmersive&&!fullscreenActive)askToExit('fullscreen');
  }
  function onLayerKeyDown(event){
   if(event.key==='Escape'||event.key==='Backspace'){
    event.preventDefault();
    askToExit('keyboard');
   }
  }
  window.addEventListener('popstate',onPopState);
  document.addEventListener('fullscreenchange',onFullscreenChange);
  document.addEventListener('webkitfullscreenchange',onFullscreenChange);
  close.addEventListener('click',function(){askToExit('button')});
  layer.addEventListener('keydown',onLayerKeyDown);
  activeLayer={close:closeLayer};if(!mobileImmersive)close.focus();
 }
 function intercept(event){
  const target=event.target&&event.target.closest?event.target.closest('.game-card[data-id="midnightmischief"]'):null;
  if(!target)return;
  event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();openLayer();
 }
 document.addEventListener('click',intercept,true);
 document.addEventListener('keydown',function(event){
  if((event.key==='Enter'||event.key===' ')&&event.target&&event.target.closest&&event.target.closest('.game-card[data-id="midnightmischief"]')){
   event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();openLayer();
  }
 },true);
})();
 /* end Midnight Mischief site launcher */
 if(typeof module!=='undefined'&&module.exports) module.exports=catalogue;
})(typeof window!=='undefined'?window:globalThis);
