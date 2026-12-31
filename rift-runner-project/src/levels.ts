import type { Difficulty, EnemyDef, HazardDef, LevelDef, PlatformDef } from './types';

/**
 * All 15 distinct levels across 3 Worlds:
 *  - World 1: The Forgotten Wilds (Levels 1-5, Boss on Level 5)
 *  - World 2: The Fractured Abyss (Levels 6-10, Boss on Level 10)
 *  - World 3: Himal World (Levels 11-15, ALWAYS final world, Boss on Level 15)
 *
 * Physics invariants (verified against player jump physics):
 *  - Max horizontal jump distance: ~247 px (275 px with coyote time)
 *  - Max vertical jump height: ~125 px
 *  - Standing player height: 54 px | Crouch/Slide height: 28 px
 *  - Every gap <= 170 px (scaled slightly by difficulty, max <= 195 px on Hard)
 *  - Every upward step <= 92 px
 *  - Every spike cluster leaves generous safe landing zones (>= 90 px)
 *  - Himal low-ceilings sit 38 px above floor so standing (54 px) cannot pass,
 *    while crouching/sliding (28 px) glides cleanly underneath.
 */

const FLOOR_Y = 540;
const LEVEL_H = 680;

const BASE_LEVELS: LevelDef[] = [
  // =========================================================================
  // WORLD 1 — THE FORGOTTEN WILDS (Levels 1–5)
  // =========================================================================
  {
    id: 1,
    world: 1,
    name: 'Mossy Threshold',
    subtitle: 'The Forgotten Wilds',
    width: 2400,
    height: LEVEL_H,
    spawn: { x: 90, y: FLOOR_Y - 64 },
    portal: { x: 2240, y: FLOOR_Y },
    requiredShards: 3,
    tip: 'Collect Rift Shards to unlock the Rift Portal! Space / W to Jump, Left Click / Enter to Fire.',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 480, h: 140, kind: 'solid' },
      { x: 570, y: FLOOR_Y - 30, w: 320, h: 170, kind: 'solid' },
      { x: 980, y: FLOOR_Y - 70, w: 220, h: 30, kind: 'bridge' },
      { x: 1290, y: FLOOR_Y - 20, w: 410, h: 160, kind: 'solid' },
      // Optional high alcove for bonus shard
      { x: 1420, y: FLOOR_Y - 125, w: 170, h: 24, kind: 'solid' },
      { x: 1800, y: FLOOR_Y - 40, w: 210, h: 28, kind: 'bridge' },
      { x: 2090, y: FLOOR_Y, w: 310, h: 140, kind: 'solid' },
    ],
    hazards: [
      { x: 700, y: FLOOR_Y - 50, w: 64, h: 20, kind: 'spikes' },
      { x: 1460, y: FLOOR_Y - 40, w: 64, h: 20, kind: 'spikes' },
    ],
    enemies: [
      { x: 780, y: FLOOR_Y - 30, type: 'patrol', patrolMinX: 600, patrolMaxX: 860 },
      { x: 1580, y: FLOOR_Y - 20, type: 'patrol', patrolMinX: 1340, patrolMaxX: 1660 },
      { x: 1880, y: FLOOR_Y - 135, type: 'flyer', patrolMinX: 1780, patrolMaxX: 2020, minDifficulty: 'medium' },
    ],
    shards: [
      { x: 350, y: FLOOR_Y - 55 },
      { x: 730, y: FLOOR_Y - 115 },
      { x: 1090, y: FLOOR_Y - 120 },
      { x: 1505, y: FLOOR_Y - 175, optional: true },
      { x: 1900, y: FLOOR_Y - 95 },
    ],
  },
  {
    id: 2,
    world: 1,
    name: 'Broken Bridges',
    subtitle: 'The Forgotten Wilds',
    width: 2650,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2490, y: FLOOR_Y - 20 },
    requiredShards: 4,
    tip: 'Watch for crumbling ancient bridges — keep moving before they collapse!',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 380, h: 140, kind: 'solid' },
      { x: 480, y: FLOOR_Y - 40, w: 170, h: 26, kind: 'collapsing' },
      { x: 745, y: FLOOR_Y - 70, w: 280, h: 210, kind: 'solid' },
      { x: 1125, y: FLOOR_Y - 70, w: 165, h: 26, kind: 'collapsing' },
      { x: 1385, y: FLOOR_Y - 30, w: 350, h: 170, kind: 'solid' },
      { x: 1520, y: FLOOR_Y - 135, w: 160, h: 24, kind: 'bridge' },
      { x: 1840, y: FLOOR_Y - 60, w: 180, h: 26, kind: 'moving', moveAxis: 'x', moveRange: 110, moveSpeed: 1.4 },
      { x: 2170, y: FLOOR_Y - 20, w: 480, h: 160, kind: 'solid' },
    ],
    hazards: [
      { x: 855, y: FLOOR_Y - 90, w: 56, h: 20, kind: 'spikes' },
      { x: 1525, y: FLOOR_Y - 50, w: 64, h: 20, kind: 'spikes' },
    ],
    enemies: [
      { x: 880, y: FLOOR_Y - 70, type: 'jumper', patrolMinX: 770, patrolMaxX: 990 },
      { x: 1200, y: FLOOR_Y - 170, type: 'flyer', patrolMinX: 1080, patrolMaxX: 1340 },
      { x: 1630, y: FLOOR_Y - 30, type: 'patrol', patrolMinX: 1420, patrolMaxX: 1700 },
      { x: 2300, y: FLOOR_Y - 20, type: 'armored', patrolMinX: 2200, patrolMaxX: 2410 },
    ],
    shards: [
      { x: 565, y: FLOOR_Y - 95 },
      { x: 880, y: FLOOR_Y - 145 },
      { x: 1205, y: FLOOR_Y - 125 },
      { x: 1600, y: FLOOR_Y - 185, optional: true },
      { x: 1930, y: FLOOR_Y - 115 },
      { x: 2310, y: FLOOR_Y - 80 },
    ],
  },
  {
    id: 3,
    world: 1,
    name: 'Canopy Ruins',
    subtitle: 'The Forgotten Wilds',
    width: 2800,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2630, y: FLOOR_Y - 110 },
    requiredShards: 4,
    tip: 'Left Click, Enter, J, or F to fire your Energy Blaster and clear enemies!',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 360, h: 140, kind: 'solid' },
      { x: 455, y: FLOOR_Y - 70, w: 220, h: 28, kind: 'bridge' },
      { x: 770, y: FLOOR_Y - 140, w: 260, h: 28, kind: 'solid' },
      { x: 1130, y: FLOOR_Y - 80, w: 280, h: 220, kind: 'solid' },
      { x: 1510, y: FLOOR_Y - 120, w: 170, h: 26, kind: 'moving', moveAxis: 'y', moveRange: 65, moveSpeed: 1.5 },
      { x: 1785, y: FLOOR_Y - 160, w: 270, h: 28, kind: 'solid' },
      { x: 2150, y: FLOOR_Y - 90, w: 180, h: 26, kind: 'collapsing' },
      { x: 2425, y: FLOOR_Y - 110, w: 375, h: 250, kind: 'solid' },
    ],
    hazards: [
      { x: 865, y: FLOOR_Y - 160, w: 56, h: 20, kind: 'spikes' },
      { x: 1235, y: FLOOR_Y - 100, w: 64, h: 20, kind: 'spikes' },
      { x: 1890, y: FLOOR_Y - 180, w: 56, h: 20, kind: 'spikes' },
    ],
    enemies: [
      { x: 560, y: FLOOR_Y - 70, type: 'patrol', patrolMinX: 475, patrolMaxX: 650 },
      { x: 1260, y: FLOOR_Y - 80, type: 'jumper', patrolMinX: 1150, patrolMaxX: 1380 },
      { x: 1640, y: FLOOR_Y - 270, type: 'flyer', patrolMinX: 1525, patrolMaxX: 1790 },
      { x: 1960, y: FLOOR_Y - 160, type: 'armored', patrolMinX: 1810, patrolMaxX: 2030 },
      { x: 2510, y: FLOOR_Y - 110, type: 'patrol', patrolMinX: 2445, patrolMaxX: 2590, minDifficulty: 'medium' },
    ],
    shards: [
      { x: 565, y: FLOOR_Y - 125 },
      { x: 900, y: FLOOR_Y - 210 },
      { x: 1265, y: FLOOR_Y - 160 },
      { x: 1595, y: FLOOR_Y - 225, optional: true },
      { x: 1920, y: FLOOR_Y - 230 },
      { x: 2240, y: FLOOR_Y - 145 },
    ],
  },
  {
    id: 4,
    world: 1,
    name: 'Sunken Temple',
    subtitle: 'The Forgotten Wilds',
    width: 2950,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2780, y: FLOOR_Y - 40 },
    requiredShards: 5,
    tip: 'Time your leaps past flying guardians and collapsing temple slabs.',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 340, h: 140, kind: 'solid' },
      { x: 440, y: FLOOR_Y - 50, w: 260, h: 190, kind: 'solid' },
      { x: 805, y: FLOOR_Y - 90, w: 160, h: 26, kind: 'collapsing' },
      { x: 1065, y: FLOOR_Y - 120, w: 160, h: 26, kind: 'collapsing' },
      { x: 1325, y: FLOOR_Y - 60, w: 370, h: 200, kind: 'solid' },
      { x: 1460, y: FLOOR_Y - 165, w: 180, h: 24, kind: 'bridge' },
      { x: 1805, y: FLOOR_Y - 80, w: 180, h: 26, kind: 'moving', moveAxis: 'x', moveRange: 120, moveSpeed: 1.6 },
      { x: 2145, y: FLOOR_Y - 110, w: 280, h: 250, kind: 'solid' },
      { x: 2530, y: FLOOR_Y - 40, w: 420, h: 180, kind: 'solid' },
    ],
    hazards: [
      { x: 540, y: FLOOR_Y - 70, w: 60, h: 20, kind: 'spikes' },
      { x: 1490, y: FLOOR_Y - 80, w: 64, h: 20, kind: 'spikes' },
      { x: 2255, y: FLOOR_Y - 130, w: 60, h: 20, kind: 'spikes' },
    ],
    enemies: [
      { x: 600, y: FLOOR_Y - 50, type: 'jumper', patrolMinX: 465, patrolMaxX: 675 },
      { x: 960, y: FLOOR_Y - 190, type: 'flyer', patrolMinX: 820, patrolMaxX: 1180 },
      { x: 1580, y: FLOOR_Y - 60, type: 'armored', patrolMinX: 1360, patrolMaxX: 1665 },
      { x: 1960, y: FLOOR_Y - 180, type: 'flyer', patrolMinX: 1800, patrolMaxX: 2110 },
      { x: 2330, y: FLOOR_Y - 110, type: 'jumper', patrolMinX: 2170, patrolMaxX: 2400 },
      { x: 2640, y: FLOOR_Y - 40, type: 'patrol', patrolMinX: 2555, patrolMaxX: 2720 },
    ],
    shards: [
      { x: 570, y: FLOOR_Y - 130 },
      { x: 885, y: FLOOR_Y - 145 },
      { x: 1145, y: FLOOR_Y - 175 },
      { x: 1550, y: FLOOR_Y - 215, optional: true },
      { x: 1895, y: FLOOR_Y - 135 },
      { x: 2285, y: FLOOR_Y - 190 },
      { x: 2650, y: FLOOR_Y - 105 },
    ],
  },
  {
    id: 5,
    world: 1,
    name: 'Sanctum of the Guardian',
    subtitle: 'World 1 Boss',
    width: 2100,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 1940, y: FLOOR_Y },
    requiredShards: 3,
    tip: 'WORLD 1 BOSS: Strike the Thornback Guardian after its leap slam!',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 480, h: 140, kind: 'solid' },
      { x: 575, y: FLOOR_Y - 45, w: 220, h: 28, kind: 'bridge' },
      // Boss Arena
      { x: 890, y: FLOOR_Y, w: 1210, h: 140, kind: 'solid' },
      { x: 1080, y: FLOOR_Y - 105, w: 180, h: 24, kind: 'bridge' },
      { x: 1470, y: FLOOR_Y - 105, w: 180, h: 24, kind: 'bridge' },
    ],
    hazards: [
      { x: 310, y: FLOOR_Y - 20, w: 56, h: 20, kind: 'spikes' },
    ],
    enemies: [
      { x: 680, y: FLOOR_Y - 45, type: 'patrol', patrolMinX: 595, patrolMaxX: 775 },
    ],
    shards: [
      { x: 685, y: FLOOR_Y - 105 },
      { x: 1170, y: FLOOR_Y - 160 },
      { x: 1560, y: FLOOR_Y - 160 },
      { x: 1365, y: FLOOR_Y - 60, optional: true },
    ],
    boss: {
      id: 'wilds_guardian',
      name: 'THORNBACK GUARDIAN',
      x: 1650,
      y: FLOOR_Y,
      arenaMinX: 920,
      arenaMaxX: 1860,
      maxHp: 8,
    },
  },

  // =========================================================================
  // WORLD 2 — THE FRACTURED ABYSS (Levels 6–10)
  // =========================================================================
  {
    id: 6,
    world: 2,
    name: 'Magma Foundry',
    subtitle: 'The Fractured Abyss',
    width: 2700,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2540, y: FLOOR_Y - 40 },
    requiredShards: 4,
    tip: 'Welcome to the Fractured Abyss! Watch for lava pits and mechanical sentinels.',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 380, h: 140, kind: 'solid' },
      { x: 480, y: FLOOR_Y - 40, w: 260, h: 180, kind: 'solid' },
      { x: 845, y: FLOOR_Y - 80, w: 190, h: 26, kind: 'moving', moveAxis: 'x', moveRange: 105, moveSpeed: 1.5 },
      { x: 1190, y: FLOOR_Y - 50, w: 360, h: 190, kind: 'solid' },
      { x: 1655, y: FLOOR_Y - 95, w: 170, h: 26, kind: 'collapsing' },
      { x: 1930, y: FLOOR_Y - 70, w: 280, h: 210, kind: 'solid' },
      { x: 2315, y: FLOOR_Y - 40, w: 385, h: 180, kind: 'solid' },
    ],
    hazards: [
      { x: 380, y: FLOOR_Y + 45, w: 100, h: 95, kind: 'lava' },
      { x: 740, y: FLOOR_Y + 45, w: 450, h: 95, kind: 'lava' },
      { x: 1330, y: FLOOR_Y - 70, w: 60, h: 20, kind: 'spikes' },
      { x: 1550, y: FLOOR_Y + 45, w: 380, h: 95, kind: 'lava' },
    ],
    enemies: [
      { x: 610, y: FLOOR_Y - 40, type: 'patrol', patrolMinX: 500, patrolMaxX: 715 },
      { x: 1420, y: FLOOR_Y - 50, type: 'armored', patrolMinX: 1220, patrolMaxX: 1520 },
      { x: 1740, y: FLOOR_Y - 190, type: 'flyer', patrolMinX: 1580, patrolMaxX: 1900 },
      { x: 2080, y: FLOOR_Y - 70, type: 'shooter', fireAxis: 'horizontal', facing: -1 },
    ],
    shards: [
      { x: 610, y: FLOOR_Y - 105 },
      { x: 940, y: FLOOR_Y - 140 },
      { x: 1360, y: FLOOR_Y - 135 },
      { x: 1740, y: FLOOR_Y - 150 },
      { x: 2070, y: FLOOR_Y - 135, optional: true },
    ],
  },
  {
    id: 7,
    world: 2,
    name: 'Rift Conduits',
    subtitle: 'The Fractured Abyss',
    width: 2850,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2690, y: FLOOR_Y - 80 },
    requiredShards: 4,
    tip: 'Energy barriers pulse on a rhythm, and falling rocks show a warning icon first!',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 360, h: 140, kind: 'solid' },
      { x: 465, y: FLOOR_Y - 60, w: 310, h: 200, kind: 'solid' },
      { x: 880, y: FLOOR_Y - 110, w: 190, h: 26, kind: 'bridge' },
      { x: 1175, y: FLOOR_Y - 60, w: 370, h: 200, kind: 'solid' },
      { x: 1650, y: FLOOR_Y - 100, w: 175, h: 26, kind: 'moving', moveAxis: 'y', moveRange: 70, moveSpeed: 1.6 },
      { x: 1935, y: FLOOR_Y - 120, w: 340, h: 260, kind: 'solid' },
      { x: 2380, y: FLOOR_Y - 80, w: 470, h: 220, kind: 'solid' },
    ],
    hazards: [
      { x: 615, y: FLOOR_Y - 155, w: 22, h: 95, kind: 'barrier', interval: 2.8 },
      { x: 1320, y: 120, w: 44, h: 44, kind: 'falling_rock', interval: 3.4 },
      { x: 2090, y: FLOOR_Y - 215, w: 22, h: 95, kind: 'barrier', interval: 2.6 },
      { x: 2510, y: 120, w: 44, h: 44, kind: 'falling_rock', interval: 3.2 },
    ],
    enemies: [
      { x: 700, y: FLOOR_Y - 60, type: 'patrol', patrolMinX: 650, patrolMaxX: 755 },
      { x: 970, y: FLOOR_Y - 205, type: 'flyer', patrolMinX: 840, patrolMaxX: 1120 },
      { x: 1450, y: FLOOR_Y - 60, type: 'shooter', fireAxis: 'horizontal', facing: -1 },
      { x: 2170, y: FLOOR_Y - 120, type: 'armored', patrolMinX: 2125, patrolMaxX: 2255 },
      { x: 2590, y: FLOOR_Y - 80, type: 'jumper', patrolMinX: 2410, patrolMaxX: 2640, minDifficulty: 'medium' },
    ],
    shards: [
      { x: 540, y: FLOOR_Y - 120 },
      { x: 975, y: FLOOR_Y - 165 },
      { x: 1340, y: FLOOR_Y - 120 },
      { x: 1735, y: FLOOR_Y - 195, optional: true },
      { x: 2030, y: FLOOR_Y - 180 },
      { x: 2520, y: FLOOR_Y - 145 },
    ],
  },
  {
    id: 8,
    world: 2,
    name: 'Obsidian Viaduct',
    subtitle: 'The Fractured Abyss',
    width: 3000,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2830, y: FLOOR_Y - 60 },
    requiredShards: 5,
    tip: 'Use moving cranes and elevated catwalks to outmaneuver Abyss drones.',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 340, h: 140, kind: 'solid' },
      { x: 445, y: FLOOR_Y - 45, w: 170, h: 26, kind: 'collapsing' },
      { x: 720, y: FLOOR_Y - 80, w: 300, h: 220, kind: 'solid' },
      { x: 1125, y: FLOOR_Y - 100, w: 180, h: 26, kind: 'moving', moveAxis: 'x', moveRange: 115, moveSpeed: 1.7 },
      { x: 1465, y: FLOOR_Y - 70, w: 360, h: 210, kind: 'solid' },
      { x: 1580, y: FLOOR_Y - 175, w: 190, h: 24, kind: 'bridge' },
      { x: 1935, y: FLOOR_Y - 110, w: 165, h: 26, kind: 'collapsing' },
      { x: 2205, y: FLOOR_Y - 90, w: 310, h: 230, kind: 'solid' },
      { x: 2620, y: FLOOR_Y - 60, w: 380, h: 200, kind: 'solid' },
    ],
    hazards: [
      { x: 340, y: FLOOR_Y + 45, w: 380, h: 95, kind: 'lava' },
      { x: 840, y: FLOOR_Y - 100, w: 60, h: 20, kind: 'spikes' },
      { x: 1615, y: FLOOR_Y - 90, w: 64, h: 20, kind: 'spikes' },
      { x: 2340, y: 110, w: 44, h: 44, kind: 'falling_rock', interval: 3.1 },
    ],
    enemies: [
      { x: 920, y: FLOOR_Y - 80, type: 'patrol', patrolMinX: 745, patrolMaxX: 995 },
      { x: 1280, y: FLOOR_Y - 210, type: 'flyer', patrolMinX: 1120, patrolMaxX: 1430 },
      { x: 1740, y: FLOOR_Y - 70, type: 'shooter', fireAxis: 'horizontal', facing: -1 },
      { x: 2030, y: FLOOR_Y - 210, type: 'flyer', patrolMinX: 1890, patrolMaxX: 2180 },
      { x: 2430, y: FLOOR_Y - 90, type: 'armored', patrolMinX: 2230, patrolMaxX: 2490 },
      { x: 2730, y: FLOOR_Y - 60, type: 'jumper', patrolMinX: 2640, patrolMaxX: 2790, minDifficulty: 'hard' },
    ],
    shards: [
      { x: 530, y: FLOOR_Y - 100 },
      { x: 870, y: FLOOR_Y - 160 },
      { x: 1220, y: FLOOR_Y - 160 },
      { x: 1675, y: FLOOR_Y - 230, optional: true },
      { x: 2015, y: FLOOR_Y - 165 },
      { x: 2360, y: FLOOR_Y - 150 },
      { x: 2710, y: FLOOR_Y - 120 },
    ],
  },
  {
    id: 9,
    world: 2,
    name: 'Core Reactor',
    subtitle: 'The Fractured Abyss',
    width: 3100,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2930, y: FLOOR_Y - 90 },
    requiredShards: 5,
    tip: 'Jump or crouch beneath horizontal plasma bolts from Abyss turrets.',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 340, h: 140, kind: 'solid' },
      { x: 445, y: FLOOR_Y - 55, w: 330, h: 195, kind: 'solid' },
      { x: 880, y: FLOOR_Y - 95, w: 180, h: 26, kind: 'moving', moveAxis: 'y', moveRange: 75, moveSpeed: 1.7 },
      { x: 1170, y: FLOOR_Y - 125, w: 330, h: 265, kind: 'solid' },
      { x: 1605, y: FLOOR_Y - 85, w: 165, h: 26, kind: 'collapsing' },
      { x: 1875, y: FLOOR_Y - 60, w: 380, h: 200, kind: 'solid' },
      { x: 2365, y: FLOOR_Y - 90, w: 180, h: 26, kind: 'moving', moveAxis: 'x', moveRange: 110, moveSpeed: 1.8 },
      { x: 2700, y: FLOOR_Y - 90, w: 400, h: 230, kind: 'solid' },
    ],
    hazards: [
      { x: 600, y: FLOOR_Y - 150, w: 22, h: 95, kind: 'barrier', interval: 2.5 },
      { x: 1320, y: FLOOR_Y - 145, w: 60, h: 20, kind: 'spikes' },
      { x: 2040, y: 110, w: 44, h: 44, kind: 'falling_rock', interval: 2.9 },
      { x: 2150, y: FLOOR_Y - 155, w: 22, h: 95, kind: 'barrier', interval: 2.7 },
    ],
    enemies: [
      { x: 710, y: FLOOR_Y - 55, type: 'shooter', fireAxis: 'horizontal', facing: -1 },
      { x: 1410, y: FLOOR_Y - 125, type: 'armored', patrolMinX: 1200, patrolMaxX: 1475 },
      { x: 1690, y: FLOOR_Y - 190, type: 'flyer', patrolMinX: 1560, patrolMaxX: 1830 },
      { x: 2200, y: FLOOR_Y - 60, type: 'shooter', fireAxis: 'horizontal', facing: -1 },
      { x: 2470, y: FLOOR_Y - 205, type: 'flyer', patrolMinX: 2320, patrolMaxX: 2640 },
      { x: 2810, y: FLOOR_Y - 90, type: 'armored', patrolMinX: 2720, patrolMaxX: 2890 },
    ],
    shards: [
      { x: 525, y: FLOOR_Y - 120 },
      { x: 970, y: FLOOR_Y - 195 },
      { x: 1350, y: FLOOR_Y - 205 },
      { x: 1685, y: FLOOR_Y - 140 },
      { x: 2050, y: FLOOR_Y - 125 },
      { x: 2455, y: FLOOR_Y - 155, optional: true },
      { x: 2815, y: FLOOR_Y - 155 },
    ],
  },
  {
    id: 10,
    world: 2,
    name: 'Crucible of the Dreadnought',
    subtitle: 'World 2 Boss',
    width: 2150,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 1990, y: FLOOR_Y },
    requiredShards: 3,
    tip: 'WORLD 2 BOSS: Dodge the Magma Dreadnought plasma blasts and falling rocks!',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 460, h: 140, kind: 'solid' },
      { x: 560, y: FLOOR_Y - 45, w: 230, h: 28, kind: 'bridge' },
      // Boss Arena
      { x: 890, y: FLOOR_Y, w: 1260, h: 140, kind: 'solid' },
      { x: 1070, y: FLOOR_Y - 105, w: 185, h: 24, kind: 'bridge' },
      { x: 1510, y: FLOOR_Y - 105, w: 185, h: 24, kind: 'bridge' },
    ],
    hazards: [
      { x: 460, y: FLOOR_Y + 45, w: 430, h: 95, kind: 'lava' },
    ],
    enemies: [
      { x: 675, y: FLOOR_Y - 150, type: 'flyer', patrolMinX: 560, patrolMaxX: 790 },
    ],
    shards: [
      { x: 675, y: FLOOR_Y - 105 },
      { x: 1160, y: FLOOR_Y - 160 },
      { x: 1600, y: FLOOR_Y - 160 },
      { x: 1380, y: FLOOR_Y - 60, optional: true },
    ],
    boss: {
      id: 'abyss_dreadnought',
      name: 'MAGMA DREADNOUGHT',
      x: 1700,
      y: FLOOR_Y,
      arenaMinX: 920,
      arenaMaxX: 1910,
      maxHp: 11,
    },
  },

  // =========================================================================
  // WORLD 3 — HIMAL WORLD (Levels 11–15, ALWAYS FINAL WORLD)
  // =========================================================================
  {
    id: 11,
    world: 3,
    name: 'Glacier Pass',
    subtitle: 'Himal World',
    width: 2850,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2680, y: FLOOR_Y - 40 },
    requiredShards: 4,
    tip: 'HIMAL WORLD: Hold S or Down Arrow to Crouch/Slide beneath icy cave overhangs!',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 540, h: 140, kind: 'ice' },
      // Low-ceiling teaching tunnel #1: bottom sits 38px above FLOOR_Y
      { x: 260, y: FLOOR_Y - 118, w: 170, h: 80, kind: 'low_ceiling' },
      { x: 645, y: FLOOR_Y - 45, w: 380, h: 185, kind: 'solid' },
      { x: 1130, y: FLOOR_Y - 80, w: 230, h: 28, kind: 'bridge' },
      { x: 1465, y: FLOOR_Y - 40, w: 520, h: 180, kind: 'ice' },
      // Low-ceiling tunnel #2
      { x: 1650, y: FLOOR_Y - 158, w: 185, h: 80, kind: 'low_ceiling' },
      { x: 2090, y: FLOOR_Y - 75, w: 220, h: 26, kind: 'bridge' },
      { x: 2410, y: FLOOR_Y - 40, w: 440, h: 180, kind: 'solid' },
    ],
    hazards: [
      { x: 785, y: FLOOR_Y - 65, w: 58, h: 20, kind: 'spikes' },
      { x: 2200, y: 110, w: 44, h: 44, kind: 'falling_rock', interval: 3.4 },
    ],
    enemies: [
      { x: 920, y: FLOOR_Y - 45, type: 'patrol', patrolMinX: 855, patrolMaxX: 1005 },
      { x: 1245, y: FLOOR_Y - 180, type: 'flyer', patrolMinX: 1110, patrolMaxX: 1380 },
      { x: 1900, y: FLOOR_Y - 40, type: 'gunner', fireAxis: 'horizontal', facing: -1 },
      { x: 2560, y: FLOOR_Y - 40, type: 'patrol', patrolMinX: 2435, patrolMaxX: 2635 },
    ],
    shards: [
      { x: 345, y: FLOOR_Y - 22 }, // Under low ceiling!
      { x: 815, y: FLOOR_Y - 125 },
      { x: 1245, y: FLOOR_Y - 135 },
      { x: 1740, y: FLOOR_Y - 62 }, // Under second low ceiling!
      { x: 2200, y: FLOOR_Y - 135, optional: true },
      { x: 2560, y: FLOOR_Y - 105 },
    ],
  },
  {
    id: 12,
    world: 3,
    name: 'Avalanche Ridge',
    subtitle: 'Himal World',
    width: 3000,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2830, y: FLOOR_Y - 60 },
    requiredShards: 5,
    tip: 'Watch Snow Slide warnings: JUMP over low slides, SLIDE under high snow surges!',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 480, h: 140, kind: 'solid' },
      { x: 585, y: FLOOR_Y - 40, w: 460, h: 180, kind: 'ice' },
      { x: 1150, y: FLOOR_Y - 85, w: 185, h: 26, kind: 'collapsing' },
      { x: 1440, y: FLOOR_Y - 50, w: 500, h: 190, kind: 'solid' },
      { x: 1620, y: FLOOR_Y - 168, w: 170, h: 80, kind: 'low_ceiling' },
      { x: 2045, y: FLOOR_Y - 90, w: 180, h: 26, kind: 'moving', moveAxis: 'x', moveRange: 105, moveSpeed: 1.5 },
      { x: 2380, y: FLOOR_Y - 60, w: 620, h: 200, kind: 'ice' },
    ],
    hazards: [
      // Low snow slide across platform 2 -> JUMP over it
      { x: 1020, y: FLOOR_Y - 66, w: 72, h: 26, kind: 'snow_slide', slideHeight: 'low', interval: 4.0, speed: 270, direction: -1 },
      // High snow surge across final ridge -> CROUCH/SLIDE under it
      { x: 2940, y: FLOOR_Y - 130, w: 88, h: 36, kind: 'snow_slide', slideHeight: 'high', interval: 4.2, speed: 280, direction: -1 },
      { x: 1520, y: 110, w: 44, h: 44, kind: 'falling_rock', interval: 3.3 },
    ],
    enemies: [
      { x: 760, y: FLOOR_Y - 40, type: 'jumper', patrolMinX: 615, patrolMaxX: 990 },
      { x: 1245, y: FLOOR_Y - 190, type: 'flyer', patrolMinX: 1110, patrolMaxX: 1380 },
      { x: 1860, y: FLOOR_Y - 50, type: 'gunner', fireAxis: 'horizontal', facing: -1 },
      { x: 2620, y: FLOOR_Y - 60, type: 'armored', patrolMinX: 2430, patrolMaxX: 2760 },
    ],
    shards: [
      { x: 720, y: FLOOR_Y - 110 },
      { x: 1240, y: FLOOR_Y - 140 },
      { x: 1705, y: FLOOR_Y - 72 },
      { x: 2135, y: FLOOR_Y - 150, optional: true },
      { x: 2560, y: FLOOR_Y - 90 },
      { x: 2730, y: FLOOR_Y - 135 },
    ],
  },
  {
    id: 13,
    world: 3,
    name: 'Frozen Caverns',
    subtitle: 'Himal World',
    width: 3100,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2930, y: FLOOR_Y - 70 },
    requiredShards: 5,
    tip: 'Himal Marksmen telegraph their aim with a laser before firing horizontally or vertically.',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 380, h: 140, kind: 'solid' },
      { x: 485, y: FLOOR_Y - 40, w: 460, h: 180, kind: 'ice' },
      { x: 650, y: FLOOR_Y - 158, w: 165, h: 80, kind: 'low_ceiling' },
      { x: 1050, y: FLOOR_Y - 95, w: 260, h: 28, kind: 'bridge' },
      { x: 1415, y: FLOOR_Y - 50, w: 440, h: 190, kind: 'solid' },
      { x: 1960, y: FLOOR_Y - 90, w: 175, h: 26, kind: 'collapsing' },
      { x: 2240, y: FLOOR_Y - 110, w: 310, h: 250, kind: 'ice' },
      { x: 2655, y: FLOOR_Y - 70, w: 445, h: 210, kind: 'solid' },
    ],
    hazards: [
      { x: 1560, y: FLOOR_Y - 70, w: 60, h: 20, kind: 'spikes' },
      { x: 1710, y: 110, w: 44, h: 44, kind: 'falling_rock', interval: 3.1 },
      { x: 2520, y: FLOOR_Y - 180, w: 80, h: 36, kind: 'snow_slide', slideHeight: 'high', interval: 4.1, speed: 270, direction: -1 },
    ],
    enemies: [
      { x: 870, y: FLOOR_Y - 40, type: 'gunner', fireAxis: 'horizontal', facing: -1 },
      { x: 1180, y: FLOOR_Y - 245, type: 'gunner', fireAxis: 'vertical', facing: -1 },
      { x: 1760, y: FLOOR_Y - 50, type: 'armored', patrolMinX: 1640, patrolMaxX: 1830 },
      { x: 2045, y: FLOOR_Y - 195, type: 'flyer', patrolMinX: 1900, patrolMaxX: 2200 },
      { x: 2470, y: FLOOR_Y - 110, type: 'gunner', fireAxis: 'horizontal', facing: -1 },
      { x: 2780, y: FLOOR_Y - 70, type: 'jumper', patrolMinX: 2680, patrolMaxX: 2880 },
    ],
    shards: [
      { x: 730, y: FLOOR_Y - 62 },
      { x: 1180, y: FLOOR_Y - 150 },
      { x: 1590, y: FLOOR_Y - 135 },
      { x: 2045, y: FLOOR_Y - 150 },
      { x: 2375, y: FLOOR_Y - 170 },
      { x: 2790, y: FLOOR_Y - 135, optional: true },
    ],
  },
  {
    id: 14,
    world: 3,
    name: 'Summit Ascent',
    subtitle: 'Himal World',
    width: 3250,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 3080, y: FLOOR_Y - 100 },
    requiredShards: 6,
    tip: 'The peak lies ahead! Combine jumping, sliding, and blaster fire through the blizzard.',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 360, h: 140, kind: 'solid' },
      { x: 465, y: FLOOR_Y - 50, w: 450, h: 190, kind: 'ice' },
      { x: 605, y: FLOOR_Y - 168, w: 170, h: 80, kind: 'low_ceiling' },
      { x: 1020, y: FLOOR_Y - 95, w: 175, h: 26, kind: 'moving', moveAxis: 'y', moveRange: 70, moveSpeed: 1.65 },
      { x: 1305, y: FLOOR_Y - 120, w: 380, h: 260, kind: 'solid' },
      { x: 1790, y: FLOOR_Y - 85, w: 165, h: 26, kind: 'collapsing' },
      { x: 2060, y: FLOOR_Y - 60, w: 480, h: 200, kind: 'ice' },
      { x: 2225, y: FLOOR_Y - 178, w: 165, h: 80, kind: 'low_ceiling' },
      { x: 2645, y: FLOOR_Y - 100, w: 605, h: 240, kind: 'solid' },
    ],
    hazards: [
      { x: 840, y: FLOOR_Y - 76, w: 72, h: 26, kind: 'snow_slide', slideHeight: 'low', interval: 3.9, speed: 280, direction: -1 },
      { x: 1475, y: 110, w: 44, h: 44, kind: 'falling_rock', interval: 2.9 },
      { x: 1550, y: FLOOR_Y - 140, w: 58, h: 20, kind: 'spikes' },
      { x: 2980, y: FLOOR_Y - 170, w: 84, h: 36, kind: 'snow_slide', slideHeight: 'high', interval: 3.8, speed: 295, direction: -1 },
    ],
    enemies: [
      { x: 850, y: FLOOR_Y - 50, type: 'gunner', fireAxis: 'horizontal', facing: -1 },
      { x: 1120, y: FLOOR_Y - 255, type: 'flyer', patrolMinX: 1020, patrolMaxX: 1270 },
      { x: 1615, y: FLOOR_Y - 120, type: 'armored', patrolMinX: 1340, patrolMaxX: 1660 },
      { x: 1875, y: FLOOR_Y - 195, type: 'flyer', patrolMinX: 1750, patrolMaxX: 2020 },
      { x: 2470, y: FLOOR_Y - 60, type: 'gunner', fireAxis: 'horizontal', facing: -1 },
      { x: 2830, y: FLOOR_Y - 100, type: 'armored', patrolMinX: 2675, patrolMaxX: 2960 },
    ],
    shards: [
      { x: 690, y: FLOOR_Y - 72 },
      { x: 1105, y: FLOOR_Y - 190 },
      { x: 1490, y: FLOOR_Y - 185 },
      { x: 1875, y: FLOOR_Y - 145 },
      { x: 2305, y: FLOOR_Y - 82 },
      { x: 2800, y: FLOOR_Y - 165 },
      { x: 2950, y: FLOOR_Y - 165, optional: true },
    ],
  },
  {
    id: 15,
    world: 3,
    name: 'Crown of Himal',
    subtitle: 'Final Boss · Himal World',
    width: 2250,
    height: LEVEL_H,
    spawn: { x: 80, y: FLOOR_Y - 64 },
    portal: { x: 2090, y: FLOOR_Y },
    requiredShards: 3,
    tip: 'FINAL BOSS — HIMAL RIFT TITAN: Dodge falling boulders, slide under frost surges, and strike!',
    platforms: [
      { x: 0, y: FLOOR_Y, w: 450, h: 140, kind: 'ice' },
      { x: 555, y: FLOOR_Y - 45, w: 230, h: 28, kind: 'bridge' },
      // Grand Himalayan Summit Boss Arena
      { x: 890, y: FLOOR_Y, w: 1360, h: 140, kind: 'solid' },
      { x: 1080, y: FLOOR_Y - 110, w: 190, h: 24, kind: 'bridge' },
      { x: 1540, y: FLOOR_Y - 110, w: 190, h: 24, kind: 'bridge' },
    ],
    hazards: [
      { x: 260, y: FLOOR_Y - 118, w: 135, h: 80, kind: 'low_ceiling' } as unknown as HazardDef,
    ].filter((h) => h.kind !== ('low_ceiling' as unknown as HazardDef['kind'])),
    enemies: [
      { x: 670, y: FLOOR_Y - 45, type: 'patrol', patrolMinX: 575, patrolMaxX: 765 },
    ],
    shards: [
      { x: 670, y: FLOOR_Y - 105 },
      { x: 1175, y: FLOOR_Y - 165 },
      { x: 1635, y: FLOOR_Y - 165 },
      { x: 1400, y: FLOOR_Y - 60, optional: true },
    ],
    boss: {
      id: 'himal_titan',
      name: 'HIMAL RIFT TITAN',
      x: 1760,
      y: FLOOR_Y,
      arenaMinX: 920,
      arenaMaxX: 1990,
      maxHp: 14,
    },
  },
];

const DIFF_RANK: Record<Difficulty, number> = {
  easy: 0,
  medium: 1,
  hard: 2,
};

export function getAllLevels(): LevelDef[] {
  return BASE_LEVELS;
}

export function getLevelForDifficulty(levelId: number, difficulty: Difficulty): LevelDef {
  const base = BASE_LEVELS.find((l) => l.id === levelId) || BASE_LEVELS[0];
  const rank = DIFF_RANK[difficulty];

  // Clone and apply fair difficulty scaling (NEVER altering the strict 3-lives rule)
  const platforms: PlatformDef[] = base.platforms.map((p) => {
    const copy = { ...p };
    if (difficulty === 'easy' && (copy.kind === 'bridge' || copy.kind === 'collapsing' || copy.kind === 'moving')) {
      // Slightly wider safe landing areas on Easy
      copy.w = Math.round(copy.w * 1.12);
    }
    if (copy.moveSpeed) {
      copy.moveSpeed =
        difficulty === 'easy'
          ? copy.moveSpeed * 0.82
          : difficulty === 'hard'
            ? copy.moveSpeed * 1.18
            : copy.moveSpeed;
    }
    return copy;
  });

  const hazards: HazardDef[] = base.hazards.map((h) => {
    const copy = { ...h };
    if (copy.interval) {
      copy.interval =
        difficulty === 'easy'
          ? copy.interval * 1.28
          : difficulty === 'hard'
            ? Math.max(2.0, copy.interval * 0.82)
            : copy.interval;
    }
    if (copy.speed) {
      copy.speed =
        difficulty === 'easy'
          ? copy.speed * 0.84
          : difficulty === 'hard'
            ? copy.speed * 1.14
            : copy.speed;
    }
    return copy;
  });

  const enemies: EnemyDef[] = base.enemies
    .filter((e) => !e.minDifficulty || rank >= DIFF_RANK[e.minDifficulty])
    .map((e) => ({ ...e }));

  const requiredShards =
    difficulty === 'easy'
      ? Math.max(2, base.requiredShards - 1)
      : difficulty === 'hard'
        ? Math.min(base.shards.length, base.requiredShards + 1)
        : base.requiredShards;

  const boss = base.boss
    ? {
        ...base.boss,
        maxHp:
          difficulty === 'easy'
            ? Math.max(6, Math.round(base.boss.maxHp * 0.8))
            : difficulty === 'hard'
              ? Math.round(base.boss.maxHp * 1.25)
              : base.boss.maxHp,
      }
    : undefined;

  return {
    ...base,
    requiredShards,
    platforms,
    hazards,
    enemies,
    shards: base.shards.map((s) => ({ ...s })),
    boss,
  };
}
