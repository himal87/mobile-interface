(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-YWNGgq/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-YWNGgq/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/levels.ts
  var FLOOR_Y = 540;
  var LEVEL_H = 680;
  var BASE_LEVELS = [
    // =========================================================================
    // WORLD 1 — THE FORGOTTEN WILDS (Levels 1–5)
    // =========================================================================
    {
      id: 1,
      world: 1,
      name: "Mossy Threshold",
      subtitle: "The Forgotten Wilds",
      width: 2400,
      height: LEVEL_H,
      spawn: { x: 90, y: FLOOR_Y - 64 },
      portal: { x: 2240, y: FLOOR_Y },
      requiredShards: 3,
      tip: "Collect Rift Shards to unlock the Rift Portal! Space / W to Jump, Left Click / Enter to Fire.",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 480, h: 140, kind: "solid" },
        { x: 570, y: FLOOR_Y - 30, w: 320, h: 170, kind: "solid" },
        { x: 980, y: FLOOR_Y - 70, w: 220, h: 30, kind: "bridge" },
        { x: 1290, y: FLOOR_Y - 20, w: 410, h: 160, kind: "solid" },
        // Optional high alcove for bonus shard
        { x: 1420, y: FLOOR_Y - 125, w: 170, h: 24, kind: "solid" },
        { x: 1800, y: FLOOR_Y - 40, w: 210, h: 28, kind: "bridge" },
        { x: 2090, y: FLOOR_Y, w: 310, h: 140, kind: "solid" }
      ],
      hazards: [
        { x: 700, y: FLOOR_Y - 50, w: 64, h: 20, kind: "spikes" },
        { x: 1460, y: FLOOR_Y - 40, w: 64, h: 20, kind: "spikes" }
      ],
      enemies: [
        { x: 780, y: FLOOR_Y - 30, type: "patrol", patrolMinX: 600, patrolMaxX: 860 },
        { x: 1580, y: FLOOR_Y - 20, type: "patrol", patrolMinX: 1340, patrolMaxX: 1660 },
        { x: 1880, y: FLOOR_Y - 135, type: "flyer", patrolMinX: 1780, patrolMaxX: 2020, minDifficulty: "medium" }
      ],
      shards: [
        { x: 350, y: FLOOR_Y - 55 },
        { x: 730, y: FLOOR_Y - 115 },
        { x: 1090, y: FLOOR_Y - 120 },
        { x: 1505, y: FLOOR_Y - 175, optional: true },
        { x: 1900, y: FLOOR_Y - 95 }
      ]
    },
    {
      id: 2,
      world: 1,
      name: "Broken Bridges",
      subtitle: "The Forgotten Wilds",
      width: 2650,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2490, y: FLOOR_Y - 20 },
      requiredShards: 4,
      tip: "Watch for crumbling ancient bridges \u2014 keep moving before they collapse!",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 380, h: 140, kind: "solid" },
        { x: 480, y: FLOOR_Y - 40, w: 170, h: 26, kind: "collapsing" },
        { x: 745, y: FLOOR_Y - 70, w: 280, h: 210, kind: "solid" },
        { x: 1125, y: FLOOR_Y - 70, w: 165, h: 26, kind: "collapsing" },
        { x: 1385, y: FLOOR_Y - 30, w: 350, h: 170, kind: "solid" },
        { x: 1520, y: FLOOR_Y - 135, w: 160, h: 24, kind: "bridge" },
        { x: 1840, y: FLOOR_Y - 60, w: 180, h: 26, kind: "moving", moveAxis: "x", moveRange: 110, moveSpeed: 1.4 },
        { x: 2170, y: FLOOR_Y - 20, w: 480, h: 160, kind: "solid" }
      ],
      hazards: [
        { x: 855, y: FLOOR_Y - 90, w: 56, h: 20, kind: "spikes" },
        { x: 1525, y: FLOOR_Y - 50, w: 64, h: 20, kind: "spikes" }
      ],
      enemies: [
        { x: 880, y: FLOOR_Y - 70, type: "jumper", patrolMinX: 770, patrolMaxX: 990 },
        { x: 1200, y: FLOOR_Y - 170, type: "flyer", patrolMinX: 1080, patrolMaxX: 1340 },
        { x: 1630, y: FLOOR_Y - 30, type: "patrol", patrolMinX: 1420, patrolMaxX: 1700 },
        { x: 2300, y: FLOOR_Y - 20, type: "armored", patrolMinX: 2200, patrolMaxX: 2410 }
      ],
      shards: [
        { x: 565, y: FLOOR_Y - 95 },
        { x: 880, y: FLOOR_Y - 145 },
        { x: 1205, y: FLOOR_Y - 125 },
        { x: 1600, y: FLOOR_Y - 185, optional: true },
        { x: 1930, y: FLOOR_Y - 115 },
        { x: 2310, y: FLOOR_Y - 80 }
      ]
    },
    {
      id: 3,
      world: 1,
      name: "Canopy Ruins",
      subtitle: "The Forgotten Wilds",
      width: 2800,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2630, y: FLOOR_Y - 110 },
      requiredShards: 4,
      tip: "Left Click, Enter, J, or F to fire your Energy Blaster and clear enemies!",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 360, h: 140, kind: "solid" },
        { x: 455, y: FLOOR_Y - 70, w: 220, h: 28, kind: "bridge" },
        { x: 770, y: FLOOR_Y - 140, w: 260, h: 28, kind: "solid" },
        { x: 1130, y: FLOOR_Y - 80, w: 280, h: 220, kind: "solid" },
        { x: 1510, y: FLOOR_Y - 120, w: 170, h: 26, kind: "moving", moveAxis: "y", moveRange: 65, moveSpeed: 1.5 },
        { x: 1785, y: FLOOR_Y - 160, w: 270, h: 28, kind: "solid" },
        { x: 2150, y: FLOOR_Y - 90, w: 180, h: 26, kind: "collapsing" },
        { x: 2425, y: FLOOR_Y - 110, w: 375, h: 250, kind: "solid" }
      ],
      hazards: [
        { x: 865, y: FLOOR_Y - 160, w: 56, h: 20, kind: "spikes" },
        { x: 1235, y: FLOOR_Y - 100, w: 64, h: 20, kind: "spikes" },
        { x: 1890, y: FLOOR_Y - 180, w: 56, h: 20, kind: "spikes" }
      ],
      enemies: [
        { x: 560, y: FLOOR_Y - 70, type: "patrol", patrolMinX: 475, patrolMaxX: 650 },
        { x: 1260, y: FLOOR_Y - 80, type: "jumper", patrolMinX: 1150, patrolMaxX: 1380 },
        { x: 1640, y: FLOOR_Y - 270, type: "flyer", patrolMinX: 1525, patrolMaxX: 1790 },
        { x: 1960, y: FLOOR_Y - 160, type: "armored", patrolMinX: 1810, patrolMaxX: 2030 },
        { x: 2510, y: FLOOR_Y - 110, type: "patrol", patrolMinX: 2445, patrolMaxX: 2590, minDifficulty: "medium" }
      ],
      shards: [
        { x: 565, y: FLOOR_Y - 125 },
        { x: 900, y: FLOOR_Y - 210 },
        { x: 1265, y: FLOOR_Y - 160 },
        { x: 1595, y: FLOOR_Y - 225, optional: true },
        { x: 1920, y: FLOOR_Y - 230 },
        { x: 2240, y: FLOOR_Y - 145 }
      ]
    },
    {
      id: 4,
      world: 1,
      name: "Sunken Temple",
      subtitle: "The Forgotten Wilds",
      width: 2950,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2780, y: FLOOR_Y - 40 },
      requiredShards: 5,
      tip: "Time your leaps past flying guardians and collapsing temple slabs.",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 340, h: 140, kind: "solid" },
        { x: 440, y: FLOOR_Y - 50, w: 260, h: 190, kind: "solid" },
        { x: 805, y: FLOOR_Y - 90, w: 160, h: 26, kind: "collapsing" },
        { x: 1065, y: FLOOR_Y - 120, w: 160, h: 26, kind: "collapsing" },
        { x: 1325, y: FLOOR_Y - 60, w: 370, h: 200, kind: "solid" },
        { x: 1460, y: FLOOR_Y - 165, w: 180, h: 24, kind: "bridge" },
        { x: 1805, y: FLOOR_Y - 80, w: 180, h: 26, kind: "moving", moveAxis: "x", moveRange: 120, moveSpeed: 1.6 },
        { x: 2145, y: FLOOR_Y - 110, w: 280, h: 250, kind: "solid" },
        { x: 2530, y: FLOOR_Y - 40, w: 420, h: 180, kind: "solid" }
      ],
      hazards: [
        { x: 540, y: FLOOR_Y - 70, w: 60, h: 20, kind: "spikes" },
        { x: 1490, y: FLOOR_Y - 80, w: 64, h: 20, kind: "spikes" },
        { x: 2255, y: FLOOR_Y - 130, w: 60, h: 20, kind: "spikes" }
      ],
      enemies: [
        { x: 600, y: FLOOR_Y - 50, type: "jumper", patrolMinX: 465, patrolMaxX: 675 },
        { x: 960, y: FLOOR_Y - 190, type: "flyer", patrolMinX: 820, patrolMaxX: 1180 },
        { x: 1580, y: FLOOR_Y - 60, type: "armored", patrolMinX: 1360, patrolMaxX: 1665 },
        { x: 1960, y: FLOOR_Y - 180, type: "flyer", patrolMinX: 1800, patrolMaxX: 2110 },
        { x: 2330, y: FLOOR_Y - 110, type: "jumper", patrolMinX: 2170, patrolMaxX: 2400 },
        { x: 2640, y: FLOOR_Y - 40, type: "patrol", patrolMinX: 2555, patrolMaxX: 2720 }
      ],
      shards: [
        { x: 570, y: FLOOR_Y - 130 },
        { x: 885, y: FLOOR_Y - 145 },
        { x: 1145, y: FLOOR_Y - 175 },
        { x: 1550, y: FLOOR_Y - 215, optional: true },
        { x: 1895, y: FLOOR_Y - 135 },
        { x: 2285, y: FLOOR_Y - 190 },
        { x: 2650, y: FLOOR_Y - 105 }
      ]
    },
    {
      id: 5,
      world: 1,
      name: "Sanctum of the Guardian",
      subtitle: "World 1 Boss",
      width: 2100,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 1940, y: FLOOR_Y },
      requiredShards: 3,
      tip: "WORLD 1 BOSS: Strike the Thornback Guardian after its leap slam!",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 480, h: 140, kind: "solid" },
        { x: 575, y: FLOOR_Y - 45, w: 220, h: 28, kind: "bridge" },
        // Boss Arena
        { x: 890, y: FLOOR_Y, w: 1210, h: 140, kind: "solid" },
        { x: 1080, y: FLOOR_Y - 105, w: 180, h: 24, kind: "bridge" },
        { x: 1470, y: FLOOR_Y - 105, w: 180, h: 24, kind: "bridge" }
      ],
      hazards: [
        { x: 310, y: FLOOR_Y - 20, w: 56, h: 20, kind: "spikes" }
      ],
      enemies: [
        { x: 680, y: FLOOR_Y - 45, type: "patrol", patrolMinX: 595, patrolMaxX: 775 }
      ],
      shards: [
        { x: 685, y: FLOOR_Y - 105 },
        { x: 1170, y: FLOOR_Y - 160 },
        { x: 1560, y: FLOOR_Y - 160 },
        { x: 1365, y: FLOOR_Y - 60, optional: true }
      ],
      boss: {
        id: "wilds_guardian",
        name: "THORNBACK GUARDIAN",
        x: 1650,
        y: FLOOR_Y,
        arenaMinX: 920,
        arenaMaxX: 1860,
        maxHp: 8
      }
    },
    // =========================================================================
    // WORLD 2 — THE FRACTURED ABYSS (Levels 6–10)
    // =========================================================================
    {
      id: 6,
      world: 2,
      name: "Magma Foundry",
      subtitle: "The Fractured Abyss",
      width: 2700,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2540, y: FLOOR_Y - 40 },
      requiredShards: 4,
      tip: "Welcome to the Fractured Abyss! Watch for lava pits and mechanical sentinels.",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 380, h: 140, kind: "solid" },
        { x: 480, y: FLOOR_Y - 40, w: 260, h: 180, kind: "solid" },
        { x: 845, y: FLOOR_Y - 80, w: 190, h: 26, kind: "moving", moveAxis: "x", moveRange: 105, moveSpeed: 1.5 },
        { x: 1190, y: FLOOR_Y - 50, w: 360, h: 190, kind: "solid" },
        { x: 1655, y: FLOOR_Y - 95, w: 170, h: 26, kind: "collapsing" },
        { x: 1930, y: FLOOR_Y - 70, w: 280, h: 210, kind: "solid" },
        { x: 2315, y: FLOOR_Y - 40, w: 385, h: 180, kind: "solid" }
      ],
      hazards: [
        { x: 380, y: FLOOR_Y + 45, w: 100, h: 95, kind: "lava" },
        { x: 740, y: FLOOR_Y + 45, w: 450, h: 95, kind: "lava" },
        { x: 1330, y: FLOOR_Y - 70, w: 60, h: 20, kind: "spikes" },
        { x: 1550, y: FLOOR_Y + 45, w: 380, h: 95, kind: "lava" }
      ],
      enemies: [
        { x: 610, y: FLOOR_Y - 40, type: "patrol", patrolMinX: 500, patrolMaxX: 715 },
        { x: 1420, y: FLOOR_Y - 50, type: "armored", patrolMinX: 1220, patrolMaxX: 1520 },
        { x: 1740, y: FLOOR_Y - 190, type: "flyer", patrolMinX: 1580, patrolMaxX: 1900 },
        { x: 2080, y: FLOOR_Y - 70, type: "shooter", fireAxis: "horizontal", facing: -1 }
      ],
      shards: [
        { x: 610, y: FLOOR_Y - 105 },
        { x: 940, y: FLOOR_Y - 140 },
        { x: 1360, y: FLOOR_Y - 135 },
        { x: 1740, y: FLOOR_Y - 150 },
        { x: 2070, y: FLOOR_Y - 135, optional: true }
      ]
    },
    {
      id: 7,
      world: 2,
      name: "Rift Conduits",
      subtitle: "The Fractured Abyss",
      width: 2850,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2690, y: FLOOR_Y - 80 },
      requiredShards: 4,
      tip: "Energy barriers pulse on a rhythm, and falling rocks show a warning icon first!",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 360, h: 140, kind: "solid" },
        { x: 465, y: FLOOR_Y - 60, w: 310, h: 200, kind: "solid" },
        { x: 880, y: FLOOR_Y - 110, w: 190, h: 26, kind: "bridge" },
        { x: 1175, y: FLOOR_Y - 60, w: 370, h: 200, kind: "solid" },
        { x: 1650, y: FLOOR_Y - 100, w: 175, h: 26, kind: "moving", moveAxis: "y", moveRange: 70, moveSpeed: 1.6 },
        { x: 1935, y: FLOOR_Y - 120, w: 340, h: 260, kind: "solid" },
        { x: 2380, y: FLOOR_Y - 80, w: 470, h: 220, kind: "solid" }
      ],
      hazards: [
        { x: 615, y: FLOOR_Y - 155, w: 22, h: 95, kind: "barrier", interval: 2.8 },
        { x: 1320, y: 120, w: 44, h: 44, kind: "falling_rock", interval: 3.4 },
        { x: 2090, y: FLOOR_Y - 215, w: 22, h: 95, kind: "barrier", interval: 2.6 },
        { x: 2510, y: 120, w: 44, h: 44, kind: "falling_rock", interval: 3.2 }
      ],
      enemies: [
        { x: 700, y: FLOOR_Y - 60, type: "patrol", patrolMinX: 650, patrolMaxX: 755 },
        { x: 970, y: FLOOR_Y - 205, type: "flyer", patrolMinX: 840, patrolMaxX: 1120 },
        { x: 1450, y: FLOOR_Y - 60, type: "shooter", fireAxis: "horizontal", facing: -1 },
        { x: 2170, y: FLOOR_Y - 120, type: "armored", patrolMinX: 2125, patrolMaxX: 2255 },
        { x: 2590, y: FLOOR_Y - 80, type: "jumper", patrolMinX: 2410, patrolMaxX: 2640, minDifficulty: "medium" }
      ],
      shards: [
        { x: 540, y: FLOOR_Y - 120 },
        { x: 975, y: FLOOR_Y - 165 },
        { x: 1340, y: FLOOR_Y - 120 },
        { x: 1735, y: FLOOR_Y - 195, optional: true },
        { x: 2030, y: FLOOR_Y - 180 },
        { x: 2520, y: FLOOR_Y - 145 }
      ]
    },
    {
      id: 8,
      world: 2,
      name: "Obsidian Viaduct",
      subtitle: "The Fractured Abyss",
      width: 3e3,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2830, y: FLOOR_Y - 60 },
      requiredShards: 5,
      tip: "Use moving cranes and elevated catwalks to outmaneuver Abyss drones.",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 340, h: 140, kind: "solid" },
        { x: 445, y: FLOOR_Y - 45, w: 170, h: 26, kind: "collapsing" },
        { x: 720, y: FLOOR_Y - 80, w: 300, h: 220, kind: "solid" },
        { x: 1125, y: FLOOR_Y - 100, w: 180, h: 26, kind: "moving", moveAxis: "x", moveRange: 115, moveSpeed: 1.7 },
        { x: 1465, y: FLOOR_Y - 70, w: 360, h: 210, kind: "solid" },
        { x: 1580, y: FLOOR_Y - 175, w: 190, h: 24, kind: "bridge" },
        { x: 1935, y: FLOOR_Y - 110, w: 165, h: 26, kind: "collapsing" },
        { x: 2205, y: FLOOR_Y - 90, w: 310, h: 230, kind: "solid" },
        { x: 2620, y: FLOOR_Y - 60, w: 380, h: 200, kind: "solid" }
      ],
      hazards: [
        { x: 340, y: FLOOR_Y + 45, w: 380, h: 95, kind: "lava" },
        { x: 840, y: FLOOR_Y - 100, w: 60, h: 20, kind: "spikes" },
        { x: 1615, y: FLOOR_Y - 90, w: 64, h: 20, kind: "spikes" },
        { x: 2340, y: 110, w: 44, h: 44, kind: "falling_rock", interval: 3.1 }
      ],
      enemies: [
        { x: 920, y: FLOOR_Y - 80, type: "patrol", patrolMinX: 745, patrolMaxX: 995 },
        { x: 1280, y: FLOOR_Y - 210, type: "flyer", patrolMinX: 1120, patrolMaxX: 1430 },
        { x: 1740, y: FLOOR_Y - 70, type: "shooter", fireAxis: "horizontal", facing: -1 },
        { x: 2030, y: FLOOR_Y - 210, type: "flyer", patrolMinX: 1890, patrolMaxX: 2180 },
        { x: 2430, y: FLOOR_Y - 90, type: "armored", patrolMinX: 2230, patrolMaxX: 2490 },
        { x: 2730, y: FLOOR_Y - 60, type: "jumper", patrolMinX: 2640, patrolMaxX: 2790, minDifficulty: "hard" }
      ],
      shards: [
        { x: 530, y: FLOOR_Y - 100 },
        { x: 870, y: FLOOR_Y - 160 },
        { x: 1220, y: FLOOR_Y - 160 },
        { x: 1675, y: FLOOR_Y - 230, optional: true },
        { x: 2015, y: FLOOR_Y - 165 },
        { x: 2360, y: FLOOR_Y - 150 },
        { x: 2710, y: FLOOR_Y - 120 }
      ]
    },
    {
      id: 9,
      world: 2,
      name: "Core Reactor",
      subtitle: "The Fractured Abyss",
      width: 3100,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2930, y: FLOOR_Y - 90 },
      requiredShards: 5,
      tip: "Jump or crouch beneath horizontal plasma bolts from Abyss turrets.",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 340, h: 140, kind: "solid" },
        { x: 445, y: FLOOR_Y - 55, w: 330, h: 195, kind: "solid" },
        { x: 880, y: FLOOR_Y - 95, w: 180, h: 26, kind: "moving", moveAxis: "y", moveRange: 75, moveSpeed: 1.7 },
        { x: 1170, y: FLOOR_Y - 125, w: 330, h: 265, kind: "solid" },
        { x: 1605, y: FLOOR_Y - 85, w: 165, h: 26, kind: "collapsing" },
        { x: 1875, y: FLOOR_Y - 60, w: 380, h: 200, kind: "solid" },
        { x: 2365, y: FLOOR_Y - 90, w: 180, h: 26, kind: "moving", moveAxis: "x", moveRange: 110, moveSpeed: 1.8 },
        { x: 2700, y: FLOOR_Y - 90, w: 400, h: 230, kind: "solid" }
      ],
      hazards: [
        { x: 600, y: FLOOR_Y - 150, w: 22, h: 95, kind: "barrier", interval: 2.5 },
        { x: 1320, y: FLOOR_Y - 145, w: 60, h: 20, kind: "spikes" },
        { x: 2040, y: 110, w: 44, h: 44, kind: "falling_rock", interval: 2.9 },
        { x: 2150, y: FLOOR_Y - 155, w: 22, h: 95, kind: "barrier", interval: 2.7 }
      ],
      enemies: [
        { x: 710, y: FLOOR_Y - 55, type: "shooter", fireAxis: "horizontal", facing: -1 },
        { x: 1410, y: FLOOR_Y - 125, type: "armored", patrolMinX: 1200, patrolMaxX: 1475 },
        { x: 1690, y: FLOOR_Y - 190, type: "flyer", patrolMinX: 1560, patrolMaxX: 1830 },
        { x: 2200, y: FLOOR_Y - 60, type: "shooter", fireAxis: "horizontal", facing: -1 },
        { x: 2470, y: FLOOR_Y - 205, type: "flyer", patrolMinX: 2320, patrolMaxX: 2640 },
        { x: 2810, y: FLOOR_Y - 90, type: "armored", patrolMinX: 2720, patrolMaxX: 2890 }
      ],
      shards: [
        { x: 525, y: FLOOR_Y - 120 },
        { x: 970, y: FLOOR_Y - 195 },
        { x: 1350, y: FLOOR_Y - 205 },
        { x: 1685, y: FLOOR_Y - 140 },
        { x: 2050, y: FLOOR_Y - 125 },
        { x: 2455, y: FLOOR_Y - 155, optional: true },
        { x: 2815, y: FLOOR_Y - 155 }
      ]
    },
    {
      id: 10,
      world: 2,
      name: "Crucible of the Dreadnought",
      subtitle: "World 2 Boss",
      width: 2150,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 1990, y: FLOOR_Y },
      requiredShards: 3,
      tip: "WORLD 2 BOSS: Dodge the Magma Dreadnought plasma blasts and falling rocks!",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 460, h: 140, kind: "solid" },
        { x: 560, y: FLOOR_Y - 45, w: 230, h: 28, kind: "bridge" },
        // Boss Arena
        { x: 890, y: FLOOR_Y, w: 1260, h: 140, kind: "solid" },
        { x: 1070, y: FLOOR_Y - 105, w: 185, h: 24, kind: "bridge" },
        { x: 1510, y: FLOOR_Y - 105, w: 185, h: 24, kind: "bridge" }
      ],
      hazards: [
        { x: 460, y: FLOOR_Y + 45, w: 430, h: 95, kind: "lava" }
      ],
      enemies: [
        { x: 675, y: FLOOR_Y - 150, type: "flyer", patrolMinX: 560, patrolMaxX: 790 }
      ],
      shards: [
        { x: 675, y: FLOOR_Y - 105 },
        { x: 1160, y: FLOOR_Y - 160 },
        { x: 1600, y: FLOOR_Y - 160 },
        { x: 1380, y: FLOOR_Y - 60, optional: true }
      ],
      boss: {
        id: "abyss_dreadnought",
        name: "MAGMA DREADNOUGHT",
        x: 1700,
        y: FLOOR_Y,
        arenaMinX: 920,
        arenaMaxX: 1910,
        maxHp: 11
      }
    },
    // =========================================================================
    // WORLD 3 — HIMAL WORLD (Levels 11–15, ALWAYS FINAL WORLD)
    // =========================================================================
    {
      id: 11,
      world: 3,
      name: "Glacier Pass",
      subtitle: "Himal World",
      width: 2850,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2680, y: FLOOR_Y - 40 },
      requiredShards: 4,
      tip: "HIMAL WORLD: Hold S or Down Arrow to Crouch/Slide beneath icy cave overhangs!",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 540, h: 140, kind: "ice" },
        // Low-ceiling teaching tunnel #1: bottom sits 38px above FLOOR_Y
        { x: 260, y: FLOOR_Y - 118, w: 170, h: 80, kind: "low_ceiling" },
        { x: 645, y: FLOOR_Y - 45, w: 380, h: 185, kind: "solid" },
        { x: 1130, y: FLOOR_Y - 80, w: 230, h: 28, kind: "bridge" },
        { x: 1465, y: FLOOR_Y - 40, w: 520, h: 180, kind: "ice" },
        // Low-ceiling tunnel #2
        { x: 1650, y: FLOOR_Y - 158, w: 185, h: 80, kind: "low_ceiling" },
        { x: 2090, y: FLOOR_Y - 75, w: 220, h: 26, kind: "bridge" },
        { x: 2410, y: FLOOR_Y - 40, w: 440, h: 180, kind: "solid" }
      ],
      hazards: [
        { x: 785, y: FLOOR_Y - 65, w: 58, h: 20, kind: "spikes" },
        { x: 2200, y: 110, w: 44, h: 44, kind: "falling_rock", interval: 3.4 }
      ],
      enemies: [
        { x: 920, y: FLOOR_Y - 45, type: "patrol", patrolMinX: 855, patrolMaxX: 1005 },
        { x: 1245, y: FLOOR_Y - 180, type: "flyer", patrolMinX: 1110, patrolMaxX: 1380 },
        { x: 1900, y: FLOOR_Y - 40, type: "gunner", fireAxis: "horizontal", facing: -1 },
        { x: 2560, y: FLOOR_Y - 40, type: "patrol", patrolMinX: 2435, patrolMaxX: 2635 }
      ],
      shards: [
        { x: 345, y: FLOOR_Y - 22 },
        // Under low ceiling!
        { x: 815, y: FLOOR_Y - 125 },
        { x: 1245, y: FLOOR_Y - 135 },
        { x: 1740, y: FLOOR_Y - 62 },
        // Under second low ceiling!
        { x: 2200, y: FLOOR_Y - 135, optional: true },
        { x: 2560, y: FLOOR_Y - 105 }
      ]
    },
    {
      id: 12,
      world: 3,
      name: "Avalanche Ridge",
      subtitle: "Himal World",
      width: 3e3,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2830, y: FLOOR_Y - 60 },
      requiredShards: 5,
      tip: "Watch Snow Slide warnings: JUMP over low slides, SLIDE under high snow surges!",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 480, h: 140, kind: "solid" },
        { x: 585, y: FLOOR_Y - 40, w: 460, h: 180, kind: "ice" },
        { x: 1150, y: FLOOR_Y - 85, w: 185, h: 26, kind: "collapsing" },
        { x: 1440, y: FLOOR_Y - 50, w: 500, h: 190, kind: "solid" },
        { x: 1620, y: FLOOR_Y - 168, w: 170, h: 80, kind: "low_ceiling" },
        { x: 2045, y: FLOOR_Y - 90, w: 180, h: 26, kind: "moving", moveAxis: "x", moveRange: 105, moveSpeed: 1.5 },
        { x: 2380, y: FLOOR_Y - 60, w: 620, h: 200, kind: "ice" }
      ],
      hazards: [
        // Low snow slide across platform 2 -> JUMP over it
        { x: 1020, y: FLOOR_Y - 66, w: 72, h: 26, kind: "snow_slide", slideHeight: "low", interval: 4, speed: 270, direction: -1 },
        // High snow surge across final ridge -> CROUCH/SLIDE under it
        { x: 2940, y: FLOOR_Y - 130, w: 88, h: 36, kind: "snow_slide", slideHeight: "high", interval: 4.2, speed: 280, direction: -1 },
        { x: 1520, y: 110, w: 44, h: 44, kind: "falling_rock", interval: 3.3 }
      ],
      enemies: [
        { x: 760, y: FLOOR_Y - 40, type: "jumper", patrolMinX: 615, patrolMaxX: 990 },
        { x: 1245, y: FLOOR_Y - 190, type: "flyer", patrolMinX: 1110, patrolMaxX: 1380 },
        { x: 1860, y: FLOOR_Y - 50, type: "gunner", fireAxis: "horizontal", facing: -1 },
        { x: 2620, y: FLOOR_Y - 60, type: "armored", patrolMinX: 2430, patrolMaxX: 2760 }
      ],
      shards: [
        { x: 720, y: FLOOR_Y - 110 },
        { x: 1240, y: FLOOR_Y - 140 },
        { x: 1705, y: FLOOR_Y - 72 },
        { x: 2135, y: FLOOR_Y - 150, optional: true },
        { x: 2560, y: FLOOR_Y - 90 },
        { x: 2730, y: FLOOR_Y - 135 }
      ]
    },
    {
      id: 13,
      world: 3,
      name: "Frozen Caverns",
      subtitle: "Himal World",
      width: 3100,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2930, y: FLOOR_Y - 70 },
      requiredShards: 5,
      tip: "Himal Marksmen telegraph their aim with a laser before firing horizontally or vertically.",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 380, h: 140, kind: "solid" },
        { x: 485, y: FLOOR_Y - 40, w: 460, h: 180, kind: "ice" },
        { x: 650, y: FLOOR_Y - 158, w: 165, h: 80, kind: "low_ceiling" },
        { x: 1050, y: FLOOR_Y - 95, w: 260, h: 28, kind: "bridge" },
        { x: 1415, y: FLOOR_Y - 50, w: 440, h: 190, kind: "solid" },
        { x: 1960, y: FLOOR_Y - 90, w: 175, h: 26, kind: "collapsing" },
        { x: 2240, y: FLOOR_Y - 110, w: 310, h: 250, kind: "ice" },
        { x: 2655, y: FLOOR_Y - 70, w: 445, h: 210, kind: "solid" }
      ],
      hazards: [
        { x: 1560, y: FLOOR_Y - 70, w: 60, h: 20, kind: "spikes" },
        { x: 1710, y: 110, w: 44, h: 44, kind: "falling_rock", interval: 3.1 },
        { x: 2520, y: FLOOR_Y - 180, w: 80, h: 36, kind: "snow_slide", slideHeight: "high", interval: 4.1, speed: 270, direction: -1 }
      ],
      enemies: [
        { x: 870, y: FLOOR_Y - 40, type: "gunner", fireAxis: "horizontal", facing: -1 },
        { x: 1180, y: FLOOR_Y - 245, type: "gunner", fireAxis: "vertical", facing: -1 },
        { x: 1760, y: FLOOR_Y - 50, type: "armored", patrolMinX: 1640, patrolMaxX: 1830 },
        { x: 2045, y: FLOOR_Y - 195, type: "flyer", patrolMinX: 1900, patrolMaxX: 2200 },
        { x: 2470, y: FLOOR_Y - 110, type: "gunner", fireAxis: "horizontal", facing: -1 },
        { x: 2780, y: FLOOR_Y - 70, type: "jumper", patrolMinX: 2680, patrolMaxX: 2880 }
      ],
      shards: [
        { x: 730, y: FLOOR_Y - 62 },
        { x: 1180, y: FLOOR_Y - 150 },
        { x: 1590, y: FLOOR_Y - 135 },
        { x: 2045, y: FLOOR_Y - 150 },
        { x: 2375, y: FLOOR_Y - 170 },
        { x: 2790, y: FLOOR_Y - 135, optional: true }
      ]
    },
    {
      id: 14,
      world: 3,
      name: "Summit Ascent",
      subtitle: "Himal World",
      width: 3250,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 3080, y: FLOOR_Y - 100 },
      requiredShards: 6,
      tip: "The peak lies ahead! Combine jumping, sliding, and blaster fire through the blizzard.",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 360, h: 140, kind: "solid" },
        { x: 465, y: FLOOR_Y - 50, w: 450, h: 190, kind: "ice" },
        { x: 605, y: FLOOR_Y - 168, w: 170, h: 80, kind: "low_ceiling" },
        { x: 1020, y: FLOOR_Y - 95, w: 175, h: 26, kind: "moving", moveAxis: "y", moveRange: 70, moveSpeed: 1.65 },
        { x: 1305, y: FLOOR_Y - 120, w: 380, h: 260, kind: "solid" },
        { x: 1790, y: FLOOR_Y - 85, w: 165, h: 26, kind: "collapsing" },
        { x: 2060, y: FLOOR_Y - 60, w: 480, h: 200, kind: "ice" },
        { x: 2225, y: FLOOR_Y - 178, w: 165, h: 80, kind: "low_ceiling" },
        { x: 2645, y: FLOOR_Y - 100, w: 605, h: 240, kind: "solid" }
      ],
      hazards: [
        { x: 840, y: FLOOR_Y - 76, w: 72, h: 26, kind: "snow_slide", slideHeight: "low", interval: 3.9, speed: 280, direction: -1 },
        { x: 1475, y: 110, w: 44, h: 44, kind: "falling_rock", interval: 2.9 },
        { x: 1550, y: FLOOR_Y - 140, w: 58, h: 20, kind: "spikes" },
        { x: 2980, y: FLOOR_Y - 170, w: 84, h: 36, kind: "snow_slide", slideHeight: "high", interval: 3.8, speed: 295, direction: -1 }
      ],
      enemies: [
        { x: 850, y: FLOOR_Y - 50, type: "gunner", fireAxis: "horizontal", facing: -1 },
        { x: 1120, y: FLOOR_Y - 255, type: "flyer", patrolMinX: 1020, patrolMaxX: 1270 },
        { x: 1615, y: FLOOR_Y - 120, type: "armored", patrolMinX: 1340, patrolMaxX: 1660 },
        { x: 1875, y: FLOOR_Y - 195, type: "flyer", patrolMinX: 1750, patrolMaxX: 2020 },
        { x: 2470, y: FLOOR_Y - 60, type: "gunner", fireAxis: "horizontal", facing: -1 },
        { x: 2830, y: FLOOR_Y - 100, type: "armored", patrolMinX: 2675, patrolMaxX: 2960 }
      ],
      shards: [
        { x: 690, y: FLOOR_Y - 72 },
        { x: 1105, y: FLOOR_Y - 190 },
        { x: 1490, y: FLOOR_Y - 185 },
        { x: 1875, y: FLOOR_Y - 145 },
        { x: 2305, y: FLOOR_Y - 82 },
        { x: 2800, y: FLOOR_Y - 165 },
        { x: 2950, y: FLOOR_Y - 165, optional: true }
      ]
    },
    {
      id: 15,
      world: 3,
      name: "Crown of Himal",
      subtitle: "Final Boss \xB7 Himal World",
      width: 2250,
      height: LEVEL_H,
      spawn: { x: 80, y: FLOOR_Y - 64 },
      portal: { x: 2090, y: FLOOR_Y },
      requiredShards: 3,
      tip: "FINAL BOSS \u2014 HIMAL RIFT TITAN: Dodge falling boulders, slide under frost surges, and strike!",
      platforms: [
        { x: 0, y: FLOOR_Y, w: 450, h: 140, kind: "ice" },
        { x: 555, y: FLOOR_Y - 45, w: 230, h: 28, kind: "bridge" },
        // Grand Himalayan Summit Boss Arena
        { x: 890, y: FLOOR_Y, w: 1360, h: 140, kind: "solid" },
        { x: 1080, y: FLOOR_Y - 110, w: 190, h: 24, kind: "bridge" },
        { x: 1540, y: FLOOR_Y - 110, w: 190, h: 24, kind: "bridge" }
      ],
      hazards: [
        { x: 260, y: FLOOR_Y - 118, w: 135, h: 80, kind: "low_ceiling" }
      ].filter((h) => h.kind !== "low_ceiling"),
      enemies: [
        { x: 670, y: FLOOR_Y - 45, type: "patrol", patrolMinX: 575, patrolMaxX: 765 }
      ],
      shards: [
        { x: 670, y: FLOOR_Y - 105 },
        { x: 1175, y: FLOOR_Y - 165 },
        { x: 1635, y: FLOOR_Y - 165 },
        { x: 1400, y: FLOOR_Y - 60, optional: true }
      ],
      boss: {
        id: "himal_titan",
        name: "HIMAL RIFT TITAN",
        x: 1760,
        y: FLOOR_Y,
        arenaMinX: 920,
        arenaMaxX: 1990,
        maxHp: 14
      }
    }
  ];
  var DIFF_RANK = {
    easy: 0,
    medium: 1,
    hard: 2
  };
  function getAllLevels() {
    return BASE_LEVELS;
  }
  function getLevelForDifficulty(levelId, difficulty) {
    const base = BASE_LEVELS.find((l) => l.id === levelId) || BASE_LEVELS[0];
    const rank = DIFF_RANK[difficulty];
    const platforms = base.platforms.map((p) => {
      const copy = { ...p };
      if (difficulty === "easy" && (copy.kind === "bridge" || copy.kind === "collapsing" || copy.kind === "moving")) {
        copy.w = Math.round(copy.w * 1.12);
      }
      if (copy.moveSpeed) {
        copy.moveSpeed = difficulty === "easy" ? copy.moveSpeed * 0.82 : difficulty === "hard" ? copy.moveSpeed * 1.18 : copy.moveSpeed;
      }
      return copy;
    });
    const hazards = base.hazards.map((h) => {
      const copy = { ...h };
      if (copy.interval) {
        copy.interval = difficulty === "easy" ? copy.interval * 1.28 : difficulty === "hard" ? Math.max(2, copy.interval * 0.82) : copy.interval;
      }
      if (copy.speed) {
        copy.speed = difficulty === "easy" ? copy.speed * 0.84 : difficulty === "hard" ? copy.speed * 1.14 : copy.speed;
      }
      return copy;
    });
    const enemies = base.enemies.filter((e) => !e.minDifficulty || rank >= DIFF_RANK[e.minDifficulty]).map((e) => ({ ...e }));
    const requiredShards = difficulty === "easy" ? Math.max(2, base.requiredShards - 1) : difficulty === "hard" ? Math.min(base.shards.length, base.requiredShards + 1) : base.requiredShards;
    const boss = base.boss ? {
      ...base.boss,
      maxHp: difficulty === "easy" ? Math.max(6, Math.round(base.boss.maxHp * 0.8)) : difficulty === "hard" ? Math.round(base.boss.maxHp * 1.25) : base.boss.maxHp
    } : void 0;
    return {
      ...base,
      requiredShards,
      platforms,
      hazards,
      enemies,
      shards: base.shards.map((s) => ({ ...s })),
      boss
    };
  }

  // src/worlds.ts
  var WORLD_THEMES = {
    1: {
      id: 1,
      name: "THE FORGOTTEN WILDS",
      shortName: "WORLD 1",
      bgKey: "bg_world1",
      skyTop: 795689,
      skyBottom: 1719868,
      platformFill: 2503986,
      platformTop: 5023330,
      platformOutline: 725520,
      bridgeFill: 7030571,
      movingFill: 3500410,
      collapsingFill: 7230528,
      spikeFill: 14239061,
      spikeOutline: 1181192,
      accentColor: 4974847,
      weatherKind: "spores",
      particleColor: 10417586,
      ambientTint: 16777215
    },
    2: {
      id: 2,
      name: "THE FRACTURED ABYSS",
      shortName: "WORLD 2",
      bgKey: "bg_world2",
      skyTop: 1706776,
      skyBottom: 3871260,
      platformFill: 2301225,
      platformTop: 14246187,
      platformOutline: 591373,
      bridgeFill: 4999001,
      movingFill: 8274626,
      collapsingFill: 7681325,
      spikeFill: 16736809,
      spikeOutline: 1705218,
      accentColor: 11955199,
      weatherKind: "embers",
      particleColor: 16747069,
      ambientTint: 16771292
    },
    3: {
      id: 3,
      name: "HIMAL WORLD",
      shortName: "WORLD 3",
      bgKey: "bg_world3",
      skyTop: 924987,
      skyBottom: 2574197,
      // High-contrast dark slate rock with bright ice-rim and heavy dark outline
      platformFill: 1845309,
      platformTop: 12577279,
      platformOutline: 330002,
      bridgeFill: 6045230,
      movingFill: 2580357,
      collapsingFill: 4479091,
      spikeFill: 16726876,
      spikeOutline: 787208,
      accentColor: 5763327,
      weatherKind: "blizzard",
      particleColor: 15136767,
      ambientTint: 16054783
    }
  };

  // src/entities/player.ts
  var PLAYER_STAND_W = 28;
  var PLAYER_STAND_H = 54;
  var PLAYER_CROUCH_H = 28;
  var STRICT_MAX_LIVES = 3;
  var PHYSICS = {
    GRAVITY: 1580,
    MAX_FALL: 760,
    WALK_SPEED: 125,
    RUN_SPEED: 310,
    RUN_HOLD_THRESHOLD: 0.16,
    CROUCH_SPEED: 115,
    SLIDE_SPEED: 420,
    ACCEL_GROUND: 2400,
    DECEL_GROUND: 2600,
    ACCEL_ICE: 1100,
    DECEL_ICE: 700,
    ACCEL_AIR: 1650,
    DECEL_AIR: 900,
    JUMP_VEL: -630,
    JUMP_CUT_MULT: 0.48,
    COYOTE_TIME: 0.11,
    JUMP_BUFFER: 0.12,
    SLIDE_DURATION: 0.38,
    SLIDE_COOLDOWN: 0.45,
    ATTACK_DURATION: 0.18,
    ATTACK_COOLDOWN: 0.24,
    HURT_INVULN: 1.35,
    HURT_LOCK: 0.28,
    LAND_ANIM_TIME: 0.09
  };
  var PlayerController = class {
    // Position represents bottom-center of the player's physics hitbox
    x = 90;
    y = 476;
    vx = 0;
    vy = 0;
    facing = 1;
    lives = STRICT_MAX_LIVES;
    grounded = false;
    onIce = false;
    crouching = false;
    sliding = false;
    state = "idle";
    coyoteTimer = 0;
    jumpBufferTimer = 0;
    slideTimer = 0;
    slideCooldown = 0;
    attackTimer = 0;
    attackCooldown = 0;
    hurtTimer = 0;
    invulnTimer = 0;
    landTimer = 0;
    dead = false;
    victorious = false;
    // Track safe respawn point on ground
    lastSafeX = 90;
    lastSafeY = 476;
    wasGrounded = false;
    runAnimClock = 0;
    moveHoldTime = 0;
    moveHoldDir = 0;
    reset(spawnX, spawnY, preserveLives = false) {
      this.x = spawnX;
      this.y = spawnY + PLAYER_STAND_H;
      this.lastSafeX = this.x;
      this.lastSafeY = this.y;
      this.vx = 0;
      this.vy = 0;
      this.facing = 1;
      if (!preserveLives) {
        this.lives = STRICT_MAX_LIVES;
      }
      this.grounded = false;
      this.wasGrounded = false;
      this.onIce = false;
      this.crouching = false;
      this.sliding = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.slideTimer = 0;
      this.slideCooldown = 0;
      this.attackTimer = 0;
      this.attackCooldown = 0;
      this.hurtTimer = 0;
      this.invulnTimer = 0.6;
      this.landTimer = 0;
      this.dead = false;
      this.victorious = false;
      this.state = "idle";
      this.runAnimClock = 0;
      this.moveHoldTime = 0;
      this.moveHoldDir = 0;
    }
    getHitbox() {
      const h = this.crouching || this.sliding ? PLAYER_CROUCH_H : PLAYER_STAND_H;
      return {
        x: this.x - PLAYER_STAND_W / 2,
        y: this.y - h,
        w: PLAYER_STAND_W,
        h
      };
    }
    getMuzzlePosition() {
      const low = this.crouching || this.sliding;
      return {
        x: this.x + this.facing * 28,
        y: this.y - (low ? 20 : 34)
      };
    }
    update(dt, input, canStandUp) {
      const events = {
        jumped: false,
        landed: false,
        slid: false,
        attacked: false
      };
      if (this.dead) {
        this.vx *= 0.85;
        this.vy = Math.min(PHYSICS.MAX_FALL, this.vy + PHYSICS.GRAVITY * dt);
        this.state = "death";
        return events;
      }
      if (this.victorious) {
        this.vx *= 0.8;
        this.vy = Math.min(PHYSICS.MAX_FALL, this.vy + PHYSICS.GRAVITY * dt);
        this.state = "victory";
        return events;
      }
      this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);
      this.slideCooldown = Math.max(0, this.slideCooldown - dt);
      this.attackTimer = Math.max(0, this.attackTimer - dt);
      this.attackCooldown = Math.max(0, this.attackCooldown - dt);
      this.hurtTimer = Math.max(0, this.hurtTimer - dt);
      this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      this.landTimer = Math.max(0, this.landTimer - dt);
      if (this.grounded) {
        this.coyoteTimer = PHYSICS.COYOTE_TIME;
        if (!this.wasGrounded) {
          this.landTimer = PHYSICS.LAND_ANIM_TIME;
          events.landed = true;
        }
      }
      this.wasGrounded = this.grounded;
      if (input.jumpPressed) {
        this.jumpBufferTimer = PHYSICS.JUMP_BUFFER;
      }
      const moveDir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
      if (input.attackPressed && this.attackCooldown <= 0 && this.hurtTimer <= 0) {
        this.attackTimer = PHYSICS.ATTACK_DURATION;
        this.attackCooldown = PHYSICS.ATTACK_COOLDOWN;
        events.attacked = true;
      }
      if (this.hurtTimer <= 0) {
        if (this.sliding) {
          this.slideTimer -= dt;
          if (this.slideTimer <= 0) {
            this.sliding = false;
            if (!input.crouchHeld && canStandUp()) {
              this.crouching = false;
            } else {
              this.crouching = true;
            }
            if (moveDir === 0) {
              this.vx = 0;
            }
          }
        } else if (this.grounded && input.crouchPressed && Math.abs(this.vx) > 130 && this.slideCooldown <= 0) {
          this.sliding = true;
          this.crouching = true;
          this.slideTimer = PHYSICS.SLIDE_DURATION;
          this.slideCooldown = PHYSICS.SLIDE_COOLDOWN;
          this.facing = moveDir !== 0 ? moveDir : this.facing;
          this.vx = this.facing * PHYSICS.SLIDE_SPEED;
          events.slid = true;
        } else if (this.grounded && input.crouchHeld) {
          this.crouching = true;
        } else if (this.crouching && canStandUp()) {
          this.crouching = false;
        }
      }
      if (this.hurtTimer > 0) {
        this.moveHoldTime = 0;
        this.moveHoldDir = 0;
      } else if (this.sliding) {
        this.vx *= Math.pow(0.28, dt);
      } else {
        const accel = this.grounded ? this.onIce ? PHYSICS.ACCEL_ICE : PHYSICS.ACCEL_GROUND : PHYSICS.ACCEL_AIR;
        if (moveDir !== 0) {
          const dir = moveDir;
          if (dir !== this.moveHoldDir) {
            this.moveHoldDir = dir;
            this.moveHoldTime = 0;
            if (dir > 0 && this.vx < 0 || dir < 0 && this.vx > 0) {
              this.vx = 0;
            }
          }
          this.facing = dir;
          this.moveHoldTime += dt;
          if (this.crouching) {
            const targetVx = dir * PHYSICS.CROUCH_SPEED;
            if (this.vx < targetVx) {
              this.vx = Math.min(targetVx, this.vx + accel * dt);
            } else {
              this.vx = Math.max(targetVx, this.vx - accel * dt);
            }
          } else if (this.moveHoldTime < PHYSICS.RUN_HOLD_THRESHOLD) {
            this.vx = dir * PHYSICS.WALK_SPEED;
          } else {
            const targetVx = dir * PHYSICS.RUN_SPEED;
            if (this.vx < targetVx) {
              this.vx = Math.min(targetVx, this.vx + accel * dt);
            } else {
              this.vx = Math.max(targetVx, this.vx - accel * dt);
            }
          }
        } else {
          this.moveHoldDir = 0;
          this.moveHoldTime = 0;
          this.vx = 0;
        }
      }
      if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0 && this.hurtTimer <= 0 && canStandUp()) {
        this.vy = PHYSICS.JUMP_VEL;
        this.grounded = false;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        this.crouching = false;
        this.sliding = false;
        events.jumped = true;
      }
      if (!input.jumpHeld && this.vy < -180) {
        this.vy *= Math.pow(PHYSICS.JUMP_CUT_MULT, dt * 10);
      }
      this.vy = Math.min(PHYSICS.MAX_FALL, this.vy + PHYSICS.GRAVITY * dt);
      this.runAnimClock += dt;
      if (this.hurtTimer > 0) {
        this.state = "hurt";
      } else if (this.attackTimer > 0) {
        this.state = "attack";
      } else if (this.sliding) {
        this.state = "slide";
      } else if (this.crouching && this.grounded) {
        this.state = "crouch";
      } else if (!this.grounded) {
        this.state = this.vy < 0 ? "jump" : "fall";
      } else if (this.landTimer > 0 && Math.abs(this.vx) < 40) {
        this.state = "land";
      } else if (Math.abs(this.vx) > 190) {
        this.state = "run";
      } else if (Math.abs(this.vx) > 22) {
        this.state = "walk";
      } else {
        this.state = "idle";
      }
      return events;
    }
    getSpriteFrameIndex() {
      switch (this.state) {
        case "run":
          return Math.floor(this.runAnimClock * 11) % 4;
        case "walk":
          return Math.floor(this.runAnimClock * 6.5) % 4;
        case "idle":
          return 4;
        case "jump":
          return 5;
        case "fall":
          return 6;
        case "crouch":
        case "slide":
        case "land":
          return 7;
        case "attack":
          return 8;
        case "hurt":
          return 9;
        case "death":
          return 10;
        case "victory":
          return 11;
      }
    }
    applyDamage(knockDir) {
      if (this.invulnTimer > 0 || this.dead || this.victorious) return "ignored";
      this.lives = Math.max(0, this.lives - 1);
      this.invulnTimer = PHYSICS.HURT_INVULN;
      this.hurtTimer = PHYSICS.HURT_LOCK;
      this.sliding = false;
      this.crouching = false;
      this.vx = knockDir * 210;
      this.vy = -310;
      this.grounded = false;
      if (this.lives <= 0) {
        this.dead = true;
        this.state = "death";
        return "dead";
      }
      this.state = "hurt";
      return "hurt";
    }
  };

  // src/entities/enemies.ts
  var nextEntityId = 1;
  function createEnemyEntity(def, world, difficulty) {
    const isFlyer = def.type === "flyer";
    const isArmored = def.type === "armored";
    const isGunner = def.type === "gunner" || def.type === "shooter";
    const aimDuration = difficulty === "easy" ? 2.1 : difficulty === "hard" ? 1.25 : 1.65;
    const hp = isArmored ? difficulty === "hard" ? 4 : 3 : isGunner ? 2 : 2;
    const w = isArmored ? 44 : isFlyer ? 40 : 34;
    const h = isArmored ? 54 : isFlyer ? 36 : 48;
    return {
      id: nextEntityId++,
      type: def.type,
      world,
      x: def.x,
      y: def.y,
      vx: def.type === "patrol" || isArmored || isFlyer ? 85 : 0,
      vy: 0,
      w,
      h,
      facing: def.facing ?? -1,
      hp,
      maxHp: hp,
      patrolMinX: def.patrolMinX ?? def.x - 110,
      patrolMaxX: def.patrolMaxX ?? def.x + 110,
      baseY: def.y,
      fireAxis: def.fireAxis ?? "horizontal",
      state: "patrol",
      timer: 0,
      aimDuration,
      aimDirX: def.facing ?? -1,
      aimDirY: 0,
      hurtFlash: 0,
      jumpTimer: 1.4,
      phaseClock: Math.random() * Math.PI * 2,
      chasing: false
    };
  }
  function getEnemyHitbox(e) {
    if (e.type === "flyer") {
      return { x: e.x - e.w / 2, y: e.y - e.h / 2, w: e.w, h: e.h };
    }
    return { x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h };
  }
  function createBossEntity(def) {
    return {
      def,
      x: def.x,
      y: def.y,
      vx: 0,
      vy: 0,
      w: 76,
      h: 102,
      facing: -1,
      hp: def.maxHp,
      maxHp: def.maxHp,
      phase: 1,
      active: false,
      state: "idle",
      stateTimer: 1.2,
      attackIndex: 0,
      hurtFlash: 0,
      defeatTimer: 0
    };
  }
  function getBossHitbox(b) {
    return { x: b.x - b.w / 2, y: b.y - b.h, w: b.w, h: b.h };
  }
  function updateEnemy(e, dt, playerX, playerY, cameraLeft, cameraRight, difficulty, cb) {
    if (e.state === "dead") return;
    e.phaseClock += dt;
    e.hurtFlash = Math.max(0, e.hurtFlash - dt);
    const speedMult = difficulty === "easy" ? 0.88 : difficulty === "hard" ? 1.15 : 1;
    const nearVisible = e.x >= cameraLeft - 120 && e.x <= cameraRight + 120;
    const dxToPlayer = playerX - e.x;
    const dyToPlayer = playerY - e.y;
    if (e.type === "patrol" || e.type === "armored") {
      const canChase = nearVisible && Math.abs(dxToPlayer) < 460 && Math.abs(dyToPlayer) < 160;
      e.chasing = canChase;
      if (canChase && Math.abs(dxToPlayer) > 10) {
        const chaseSpd = (e.type === "armored" ? 160 : 220) * speedMult;
        const dir = dxToPlayer >= 0 ? 1 : -1;
        e.vx = dir * chaseSpd;
        e.facing = dir;
      } else {
        const patrolSpd = (e.type === "armored" ? 78 : 115) * speedMult;
        if (e.vx === 0) e.vx = patrolSpd;
        else e.vx = Math.sign(e.vx) * patrolSpd;
      }
      e.x += e.vx * dt;
      if (e.x <= e.patrolMinX) {
        e.x = e.patrolMinX;
        if (!canChase) e.vx = Math.abs(e.vx);
      } else if (e.x >= e.patrolMaxX) {
        e.x = e.patrolMaxX;
        if (!canChase) e.vx = -Math.abs(e.vx);
      }
      if (!canChase) {
        e.facing = e.vx >= 0 ? 1 : -1;
      }
      return;
    }
    if (e.type === "jumper") {
      const canChase = nearVisible && Math.abs(dxToPlayer) < 450 && Math.abs(dyToPlayer) < 190;
      e.chasing = canChase;
      if (canChase && Math.abs(dxToPlayer) > 10) {
        const chaseSpd = 195 * speedMult;
        const dir = dxToPlayer >= 0 ? 1 : -1;
        e.vx = dir * chaseSpd;
        e.facing = dir;
      } else {
        const patrolSpd = 105 * speedMult;
        if (e.vx === 0) e.vx = patrolSpd;
        else e.vx = Math.sign(e.vx) * patrolSpd;
      }
      e.x += e.vx * dt;
      if (e.x <= e.patrolMinX) {
        e.x = e.patrolMinX;
        if (!canChase) e.vx = Math.abs(e.vx);
      } else if (e.x >= e.patrolMaxX) {
        e.x = e.patrolMaxX;
        if (!canChase) e.vx = -Math.abs(e.vx);
      }
      if (!canChase) {
        e.facing = e.vx >= 0 ? 1 : -1;
      }
      e.jumpTimer -= dt;
      if (e.y >= e.baseY && e.jumpTimer <= 0 && Math.abs(dxToPlayer) < 420) {
        e.vy = -430;
        e.jumpTimer = difficulty === "hard" ? 1.1 : 1.45;
      }
      e.vy += 1250 * dt;
      e.y += e.vy * dt;
      if (e.y > e.baseY) {
        e.y = e.baseY;
        e.vy = 0;
      }
      return;
    }
    if (e.type === "flyer") {
      const canChase = nearVisible && Math.abs(dxToPlayer) < 470 && Math.abs(dyToPlayer) < 230;
      e.chasing = canChase;
      if (canChase && Math.abs(dxToPlayer) > 12) {
        const chaseSpd = 210 * speedMult;
        const dir = dxToPlayer >= 0 ? 1 : -1;
        e.vx = dir * chaseSpd;
        e.facing = dir;
      } else {
        const patrolSpd = 125 * speedMult;
        if (e.vx === 0) e.vx = patrolSpd;
        else e.vx = Math.sign(e.vx) * patrolSpd;
      }
      e.x += e.vx * dt;
      if (e.x <= e.patrolMinX) {
        e.x = e.patrolMinX;
        if (!canChase) e.vx = Math.abs(e.vx);
      } else if (e.x >= e.patrolMaxX) {
        e.x = e.patrolMaxX;
        if (!canChase) e.vx = -Math.abs(e.vx);
      }
      if (!canChase) {
        e.facing = e.vx >= 0 ? 1 : -1;
      }
      const hoverY = e.baseY + Math.sin(e.phaseClock * 3.4) * 26;
      if (canChase) {
        const targetY = Math.max(e.baseY - 45, Math.min(e.baseY + 55, playerY - 34));
        e.y += (targetY - e.y) * Math.min(1, dt * 3.2);
      } else {
        e.y += (hoverY - e.y) * Math.min(1, dt * 5);
      }
      return;
    }
    if (e.type === "gunner" || e.type === "shooter") {
      const nearVisible2 = e.x >= cameraLeft - 40 && e.x <= cameraRight + 40;
      const dx = playerX - e.x;
      const dy = playerY - 26 - (e.y - 32);
      const inRange = e.fireAxis === "horizontal" ? Math.abs(dx) < 510 && Math.abs(dy) < 165 : Math.abs(dx) < 140 && Math.abs(dy) < 380;
      if (e.fireAxis === "horizontal" && Math.abs(dx) > 12) {
        e.facing = dx >= 0 ? 1 : -1;
      }
      if (e.state === "cooldown") {
        e.timer -= dt;
        if (e.timer <= 0) {
          e.state = "patrol";
        }
        return;
      }
      if (e.state === "patrol") {
        if (nearVisible2 && inRange) {
          const muzzleX = e.x + (e.fireAxis === "horizontal" ? e.facing * 20 : 0);
          const muzzleY = e.y - 34;
          if (cb.hasLineOfSight(muzzleX, muzzleY, playerX, playerY - 26)) {
            e.state = "aiming";
            e.timer = e.aimDuration;
            if (e.fireAxis === "horizontal") {
              e.aimDirX = dx >= 0 ? 1 : -1;
              e.aimDirY = 0;
            } else {
              e.aimDirX = 0;
              e.aimDirY = dy >= 0 ? 1 : -1;
            }
            cb.onGunWarn();
          }
        }
        return;
      }
      if (e.state === "aiming") {
        if (!nearVisible2) {
          e.state = "patrol";
          return;
        }
        e.timer -= dt;
        if (e.timer <= 0) {
          const projSpeed = difficulty === "easy" ? 320 : difficulty === "hard" ? 430 : 375;
          const vx = e.fireAxis === "horizontal" ? e.aimDirX * projSpeed : 0;
          const vy = e.fireAxis === "vertical" ? e.aimDirY * projSpeed : 0;
          const muzzleX = e.x + (e.fireAxis === "horizontal" ? e.aimDirX * 24 : 0);
          const muzzleY = e.fireAxis === "horizontal" ? e.y - 36 : e.y - 16;
          cb.onGunFire({
            id: nextEntityId++,
            x: muzzleX,
            y: muzzleY,
            vx,
            vy,
            w: e.fireAxis === "horizontal" ? 20 : 12,
            h: e.fireAxis === "horizontal" ? 10 : 20,
            life: 2.2,
            color: e.world === 3 ? 16723541 : 16747563
          });
          e.state = "cooldown";
          e.timer = difficulty === "easy" ? 1.8 : difficulty === "hard" ? 1.05 : 1.4;
        }
      }
    }
  }
  function updateBoss(b, dt, playerX, difficulty, cb) {
    if (b.state === "defeated") {
      b.defeatTimer += dt;
      return;
    }
    b.hurtFlash = Math.max(0, b.hurtFlash - dt);
    if (!b.active) {
      if (playerX >= b.def.arenaMinX - 80) {
        b.active = true;
        b.state = "idle";
        b.stateTimer = 1;
        cb.onBossRoar();
      }
      return;
    }
    const hpRatio = b.hp / b.maxHp;
    b.phase = hpRatio <= 0.34 ? 3 : hpRatio <= 0.67 ? 2 : 1;
    const speedMult = (difficulty === "easy" ? 0.85 : difficulty === "hard" ? 1.18 : 1) * (b.phase === 3 ? 1.2 : b.phase === 2 ? 1.08 : 1);
    b.stateTimer -= dt;
    if (b.y < b.def.y || b.vy < 0) {
      b.vy += 1350 * dt;
      b.y += b.vy * dt;
      if (b.y >= b.def.y) {
        b.y = b.def.y;
        b.vy = 0;
      }
    }
    if (b.state === "idle") {
      b.facing = playerX < b.x ? -1 : 1;
      b.vx *= 0.85;
      if (b.stateTimer <= 0) {
        b.state = "telegraph";
        b.stateTimer = difficulty === "easy" ? 1.05 : difficulty === "hard" ? 0.72 : 0.88;
        cb.onBossRoar();
      }
      return;
    }
    if (b.state === "telegraph") {
      b.facing = playerX < b.x ? -1 : 1;
      if (b.stateTimer <= 0) {
        const pattern = b.attackIndex % 3;
        b.attackIndex++;
        if (pattern === 0) {
          b.state = "charge";
          b.vx = b.facing * 335 * speedMult;
          b.stateTimer = 1.1;
        } else if (pattern === 1) {
          b.state = "slam";
          b.vy = -520;
          b.vx = b.facing * 210 * speedMult;
          b.stateTimer = 1.1;
          if (b.def.id === "abyss_dreadnought" || b.def.id === "himal_titan") {
            const rockCount = b.phase === 3 ? 3 : 2;
            for (let i = 0; i < rockCount; i++) {
              const rx = b.def.arenaMinX + 140 + (i + 0.5) / rockCount * (b.def.arenaMaxX - b.def.arenaMinX - 280);
              cb.onBossRockSpawn(rx);
            }
          }
        } else {
          b.state = "volley";
          b.vx = 0;
          b.stateTimer = 0.9;
          const dir = playerX < b.x ? -1 : 1;
          cb.onGunFire({
            id: nextEntityId++,
            x: b.x + dir * 42,
            y: b.y - 38,
            vx: dir * 355 * speedMult,
            vy: 0,
            w: 28,
            h: 14,
            life: 2.6,
            color: b.def.id === "himal_titan" ? 4974847 : 16734763,
            fromBoss: true
          });
          if (b.def.id === "himal_titan") {
            cb.onBossSnowSlide(b.attackIndex % 2 === 0 ? "high" : "low", b.x > (b.def.arenaMinX + b.def.arenaMaxX) / 2);
          }
        }
      }
      return;
    }
    if (b.state === "charge") {
      b.x += b.vx * dt;
      if (b.x < b.def.arenaMinX + 40) {
        b.x = b.def.arenaMinX + 40;
        b.vx = 0;
        b.stateTimer = Math.min(b.stateTimer, 0.1);
      } else if (b.x > b.def.arenaMaxX - 40) {
        b.x = b.def.arenaMaxX - 40;
        b.vx = 0;
        b.stateTimer = Math.min(b.stateTimer, 0.1);
      }
      if (b.stateTimer <= 0) {
        b.vx = 0;
        b.state = "vulnerable";
        b.stateTimer = difficulty === "easy" ? 1.55 : difficulty === "hard" ? 1.05 : 1.3;
      }
      return;
    }
    if (b.state === "slam") {
      b.x = Math.max(b.def.arenaMinX + 40, Math.min(b.def.arenaMaxX - 40, b.x + b.vx * dt));
      if (b.y >= b.def.y && b.stateTimer <= 0.35) {
        b.vx = 0;
        b.state = "vulnerable";
        b.stateTimer = difficulty === "easy" ? 1.5 : difficulty === "hard" ? 1 : 1.25;
      }
      return;
    }
    if (b.state === "volley") {
      if (b.stateTimer <= 0) {
        b.state = "vulnerable";
        b.stateTimer = difficulty === "easy" ? 1.35 : difficulty === "hard" ? 0.9 : 1.15;
      }
      return;
    }
    if (b.state === "vulnerable") {
      b.vx = 0;
      if (b.stateTimer <= 0) {
        b.state = "idle";
        b.stateTimer = difficulty === "easy" ? 0.85 : difficulty === "hard" ? 0.45 : 0.65;
      }
    }
  }

  // src/scenes/GameScene.ts
  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }
  var GameScene = class extends import_phaser.default.Scene {
    hooks;
    screen = "title";
    difficulty = "medium";
    currentLevelId = 1;
    levelDef;
    score = 0;
    levelStartScore = 0;
    shardsCollected = 0;
    portalUnlocked = false;
    worldClock = 0;
    player = new PlayerController();
    platforms = [];
    ridingPlatform = null;
    hazards = [];
    enemies = [];
    projectiles = [];
    shards = [];
    boss = null;
    particles = [];
    weather = [];
    // Visual objects
    bgTile;
    worldGfx;
    fxGfx;
    weatherGfx;
    playerSprite;
    portalSprite;
    enemySprites = /* @__PURE__ */ new Map();
    bossSprite = null;
    // Input state
    keys;
    prevJumpKey = false;
    prevCrouchKey = false;
    prevAttackKey = false;
    pointerFireQueued = false;
    muzzleFlashTimer = 0;
    nextPlayerProjId = -1;
    resizeHandler = null;
    blurHandler = null;
    visibilityHandler = null;
    deathSequenceTimer = 0;
    victorySequenceTimer = 0;
    shakeTimer = 0;
    shakeIntensity = 0;
    lastHudSync = 0;
    constructor() {
      super({ key: "GameScene" });
    }
    bindHooks(hooks) {
      this.hooks = hooks;
    }
    preload() {
      this.load.on("progress", (progress) => {
        const percent = Math.max(0, Math.min(100, Math.round(progress * 100)));
        window.dispatchEvent(new CustomEvent("rift-runner-load-progress", { detail: percent }));
      });
      this.load.on("loaderror", (file) => {
        const key = typeof file?.key === "string" ? file.key : "unknown asset";
        const url = typeof file?.url === "string" ? file.url : typeof file?.src === "string" ? file.src : "";
        const detail = `Unable to load Rift Runner asset "${key}"${url ? ` (${url})` : ""}. Check the connection and reload the game.`;
        window.dispatchEvent(new CustomEvent("rift-runner-asset-error", { detail }));
      });
      this.load.image("bg_world1", "assets/backgrounds/bg_world1.png");
      this.load.image("bg_world2", "assets/backgrounds/bg_world2.png");
      this.load.image("bg_world3", "assets/backgrounds/bg_world3.png");
      this.load.spritesheet("player_sheet", "assets/sprites/player_sheet_4x4.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("enemy_patrol", "assets/sprites/enemy_patrol.png");
      this.load.image("enemy_flyer", "assets/sprites/enemy_flyer.png");
      this.load.image("enemy_mech", "assets/sprites/enemy_mech.png");
      this.load.image("enemy_gunner", "assets/sprites/enemy_gunner.png");
      this.load.image("enemy_boss", "assets/sprites/enemy_boss.png");
      this.load.image("rift_shard", "assets/sprites/rift_shard.png");
      this.load.image("rift_portal", "assets/sprites/rift_portal.png");
    }
    create() {
      this.bgTile = this.add.tileSprite(0, 0, this.scale.width, this.scale.height, "bg_world1");
      this.bgTile.setOrigin(0, 0).setScrollFactor(0).setDepth(0);
      this.worldGfx = this.add.graphics().setDepth(10);
      this.portalSprite = this.add.image(0, 0, "rift_portal").setOrigin(0.5, 1).setDepth(14);
      this.playerSprite = this.add.sprite(0, 0, "player_sheet", 4).setOrigin(0.5, 0.92).setDepth(22);
      this.playerSprite.setScale(0.21);
      this.fxGfx = this.add.graphics().setDepth(30);
      this.weatherGfx = this.add.graphics().setDepth(35).setScrollFactor(0);
      const kb = this.input.keyboard;
      this.keys = {
        left: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.LEFT),
        right: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.RIGHT),
        a: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
        d: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
        up: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.UP),
        w: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
        space: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE),
        down: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.DOWN),
        s: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
        j: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.J),
        f: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.F),
        enter: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.ENTER),
        esc: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.ESC)
      };
      kb.on("keydown-ESC", () => {
        if (this.screen === "playing") {
          this.pauseGame();
        } else if (this.screen === "paused") {
          this.resumeGame();
        }
      });
      this.input.on("pointerdown", (pointer) => {
        this.hooks?.audio.unlock();
        if (this.screen === "playing" && !pointer.wasTouch && pointer.button === 0 && (!pointer.event || pointer.event.target === this.game.canvas)) {
          this.pointerFireQueued = true;
        }
      });
      this.blurHandler = () => this.resetAllInputs();
      this.visibilityHandler = () => {
        if (document.hidden) {
          this.resetAllInputs();
        }
      };
      window.addEventListener("blur", this.blurHandler);
      document.addEventListener("visibilitychange", this.visibilityHandler);
      this.game.events.on(import_phaser.default.Core.Events.BLUR, this.blurHandler);
      this.resizeHandler = () => this.applyViewportLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = null;
        }
        if (this.blurHandler) {
          window.removeEventListener("blur", this.blurHandler);
          this.game.events.off(import_phaser.default.Core.Events.BLUR, this.blurHandler);
          this.blurHandler = null;
        }
        if (this.visibilityHandler) {
          document.removeEventListener("visibilitychange", this.visibilityHandler);
          this.visibilityHandler = null;
        }
      });
      this.loadLevel(1, this.difficulty, true);
      this.applyViewportLayout();
      this.hooks?.onReady();
    }
    resetAllInputs() {
      this.input?.keyboard?.resetKeys();
      this.pointerFireQueued = false;
      this.prevJumpKey = false;
      this.prevCrouchKey = false;
      this.prevAttackKey = false;
      this.hooks?.ui.clearTouchState();
    }
    setDifficulty(diff) {
      this.difficulty = diff;
    }
    startCampaign(difficulty) {
      this.difficulty = difficulty;
      this.score = 0;
      this.startLevel(1, difficulty);
    }
    startLevel(levelId, difficulty) {
      if (difficulty) this.difficulty = difficulty;
      this.levelStartScore = levelId === 1 ? 0 : this.score;
      this.loadLevel(levelId, this.difficulty, false);
      this.screen = "playing";
      this.hooks.audio.playWorldBgm(this.levelDef.world);
      if (this.levelDef.tip) {
        this.hooks.ui.showBanner(this.levelDef.tip, false, 4e3);
      }
      this.syncUI(true);
      this.hooks.onStateChange(this.getRuntimeState());
    }
    restartCurrentLevel() {
      this.score = this.levelStartScore;
      this.startLevel(this.currentLevelId, this.difficulty);
    }
    nextLevel() {
      if (this.currentLevelId < 15) {
        this.startLevel(this.currentLevelId + 1, this.difficulty);
      } else {
        this.returnToMenu();
      }
    }
    pauseGame() {
      if (this.screen !== "playing") return;
      this.screen = "paused";
      this.resetAllInputs();
      this.syncUI(true);
      this.hooks.onStateChange(this.getRuntimeState());
    }
    resumeGame() {
      if (this.screen !== "paused") return;
      this.screen = "playing";
      this.syncUI(true);
      this.hooks.onStateChange(this.getRuntimeState());
    }
    returnToMenu() {
      this.screen = "title";
      this.resetAllInputs();
      this.hooks.audio.stopBgm();
      this.loadLevel(this.currentLevelId, this.difficulty, true);
      this.syncUI(true);
      this.hooks.onStateChange(this.getRuntimeState());
    }
    getRuntimeState() {
      return {
        screen: this.screen,
        score: this.score,
        lives: this.player.lives,
        maxLives: STRICT_MAX_LIVES,
        level: this.currentLevelId,
        world: this.levelDef ? this.levelDef.world : 1,
        difficulty: this.difficulty,
        shardsCollected: this.shardsCollected,
        shardsRequired: this.levelDef ? this.levelDef.requiredShards : 3,
        portalUnlocked: this.portalUnlocked,
        bossActive: Boolean(this.boss && this.boss.active && this.boss.state !== "defeated"),
        bossHp: this.boss ? Math.max(0, this.boss.hp) : 0,
        bossMaxHp: this.boss ? this.boss.maxHp : 0,
        player: {
          x: Math.round(this.player.x),
          y: Math.round(this.player.y),
          vx: Math.round(this.player.vx),
          vy: Math.round(this.player.vy),
          state: this.player.state,
          grounded: this.player.grounded,
          crouching: this.player.crouching,
          sliding: this.player.sliding
        }
      };
    }
    loadLevel(levelId, difficulty, isTitlePreview) {
      this.resetAllInputs();
      this.currentLevelId = Math.max(1, Math.min(15, levelId));
      this.levelDef = getLevelForDifficulty(this.currentLevelId, difficulty);
      const theme = WORLD_THEMES[this.levelDef.world];
      this.shards.forEach((s) => s.sprite.destroy());
      this.shards = [];
      this.enemySprites.forEach((sp) => sp.destroy());
      this.enemySprites.clear();
      if (this.bossSprite) {
        this.bossSprite.destroy();
        this.bossSprite = null;
      }
      this.bgTile.setTexture(theme.bgKey);
      this.cameras.main.setBackgroundColor(theme.skyTop);
      this.cameras.main.setBounds(0, 0, this.levelDef.width, this.levelDef.height);
      this.platforms = this.levelDef.platforms.map((def, idx) => ({
        def,
        x: def.x,
        y: def.y,
        prevX: def.x,
        prevY: def.y,
        w: def.w,
        h: def.h,
        phase: idx * 0.9,
        collapseState: "solid",
        collapseTimer: 0
      }));
      this.hazards = this.levelDef.hazards.map((def, idx) => ({
        def,
        x: def.x,
        y: def.y,
        w: def.w,
        h: def.h,
        timer: (def.interval ?? 3) * (0.4 + idx % 3 * 0.2),
        active: def.kind === "spikes" || def.kind === "lava" || def.kind === "barrier",
        warning: false,
        vx: 0,
        vy: 0,
        originX: def.x,
        originY: def.y
      }));
      this.shardsCollected = 0;
      this.portalUnlocked = false;
      this.shards = this.levelDef.shards.map((s) => {
        const sprite = this.add.image(s.x, s.y, "rift_shard").setDepth(16).setScale(0.17);
        return {
          x: s.x,
          y: s.y,
          baseY: s.y,
          collected: false,
          optional: Boolean(s.optional),
          sprite
        };
      });
      this.portalSprite.setPosition(this.levelDef.portal.x, this.levelDef.portal.y + 4);
      this.portalSprite.setScale(0.42);
      this.portalSprite.setAlpha(0.48);
      this.enemies = this.levelDef.enemies.map((ed) => {
        const ent = createEnemyEntity(ed, this.levelDef.world, difficulty);
        const texKey = this.getEnemyTextureKey(ent);
        const sp = this.add.image(ent.x, ent.y, texKey).setDepth(20);
        if (ent.type === "flyer") {
          sp.setOrigin(0.5, 0.5).setScale(0.21);
        } else if (ent.type === "armored") {
          sp.setOrigin(0.5, 0.94).setScale(0.26);
        } else {
          sp.setOrigin(0.5, 0.95).setScale(0.23);
        }
        this.enemySprites.set(ent.id, sp);
        return ent;
      });
      if (this.levelDef.boss) {
        this.boss = createBossEntity(this.levelDef.boss);
        this.bossSprite = this.add.image(this.boss.x, this.boss.y, "enemy_boss").setOrigin(0.5, 0.94).setDepth(21).setScale(0.42);
        if (this.boss.def.id === "wilds_guardian") {
          this.bossSprite.setTint(10414246);
        } else if (this.boss.def.id === "abyss_dreadnought") {
          this.bossSprite.setTint(16752762);
        } else {
          this.bossSprite.clearTint();
        }
      } else {
        this.boss = null;
      }
      this.projectiles = [];
      this.particles = [];
      this.deathSequenceTimer = 0;
      this.victorySequenceTimer = 0;
      this.worldClock = 0;
      this.ridingPlatform = null;
      this.player.reset(this.levelDef.spawn.x, this.levelDef.spawn.y, false);
      this.playerSprite.setPosition(this.player.x, this.player.y);
      this.playerSprite.setFrame(4);
      this.playerSprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
      this.initWeather(this.levelDef.world);
      this.cameras.main.scrollX = Math.max(0, this.player.x - this.scale.width * 0.3);
      this.cameras.main.scrollY = 0;
      if (isTitlePreview) {
        this.screen = "title";
      }
      this.applyViewportLayout();
    }
    getEnemyTextureKey(e) {
      if (e.type === "flyer") return "enemy_flyer";
      if (e.type === "gunner") return "enemy_gunner";
      if (e.type === "shooter") return "enemy_mech";
      if (e.type === "armored") return "enemy_mech";
      if (e.world === 2) return "enemy_mech";
      return "enemy_patrol";
    }
    initWeather(world) {
      const count = world === 3 ? 65 : 30;
      const w = Math.max(800, this.scale.width);
      const h = Math.max(450, this.scale.height);
      this.weather = [];
      for (let i = 0; i < count; i++) {
        this.weather.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: world === 3 ? -(90 + Math.random() * 120) : (Math.random() - 0.5) * 28,
          vy: world === 3 ? 75 + Math.random() * 95 : world === 2 ? -(35 + Math.random() * 45) : 14 + Math.random() * 22,
          size: world === 3 ? 2 + Math.random() * 2.5 : 2 + Math.random() * 2,
          alpha: 0.35 + Math.random() * 0.5
        });
      }
    }
    applyViewportLayout() {
      if (!this.bgTile || !this.cameras?.main) return;
      const vw = Math.max(320, this.scale.width);
      const vh = Math.max(240, this.scale.height);
      const targetZoom = Math.max(0.62, Math.min(1.25, vh / 620));
      this.cameras.main.setZoom(targetZoom);
      const coverW = Math.ceil(vw / targetZoom) + 12;
      const coverH = Math.ceil(vh / targetZoom) + 12;
      this.bgTile.setOrigin(0.5, 0.5);
      this.bgTile.setPosition(vw / 2, vh / 2);
      this.bgTile.setSize(coverW, coverH);
      const bgScale = coverH / 1024;
      this.bgTile.setTileScale(bgScale, bgScale);
    }
    update(_time, deltaMs) {
      const dt = Math.min(0.05, Math.max(1e-3, deltaMs / 1e3));
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.worldClock += dt;
      if (this.screen === "title") {
        this.bgTile.tilePositionX += dt * 18;
        this.updateWeather(dt);
        this.renderWorld();
        return;
      }
      if (this.screen !== "playing") {
        this.renderWorld();
        return;
      }
      if (this.victorySequenceTimer > 0) {
        this.victorySequenceTimer -= dt;
        this.updateParticles(dt);
        this.updateWeather(dt);
        this.renderWorld();
        if (this.victorySequenceTimer <= 0) {
          if (this.currentLevelId >= 15) {
            this.screen = "campaign_victory";
            this.hooks.audio.playSfx("victory");
            this.syncUI(true);
            this.hooks.onCampaignVictory(this.score, this.getRuntimeState());
          } else {
            this.screen = "level_complete";
            this.hooks.audio.playSfx("victory");
            this.syncUI(true);
            this.hooks.onLevelComplete(this.currentLevelId, this.score, this.getRuntimeState());
          }
        }
        return;
      }
      if (this.deathSequenceTimer > 0) {
        this.deathSequenceTimer -= dt;
        this.updateParticles(dt);
        this.updateWeather(dt);
        this.renderWorld();
        if (this.deathSequenceTimer <= 0) {
          this.screen = "gameover";
          this.syncUI(true);
          this.hooks.onGameOver(this.getRuntimeState());
        }
        return;
      }
      this.updatePlatforms(dt);
      const input = this.readInput();
      this.muzzleFlashTimer = Math.max(0, this.muzzleFlashTimer - dt);
      const pEvents = this.player.update(dt, input, () => this.canPlayerStandUp());
      if (pEvents.jumped) {
        this.hooks.audio.playSfx("jump");
        this.spawnBurst(this.player.x, this.player.y, 14218239, 7);
      }
      if (pEvents.landed) {
        this.hooks.audio.playSfx("land");
        this.spawnBurst(this.player.x, this.player.y, 12637924, 5);
      }
      if (pEvents.slid) {
        this.hooks.audio.playSfx("slide");
        this.spawnBurst(this.player.x, this.player.y, 10416383, 8);
      }
      if (pEvents.attacked) {
        this.hooks.audio.playSfx("attack");
        this.muzzleFlashTimer = 0.065;
        const muzzle = this.player.getMuzzlePosition();
        this.projectiles.push({
          id: this.nextPlayerProjId--,
          x: muzzle.x + this.player.facing * 6,
          y: muzzle.y,
          vx: this.player.facing * 780,
          vy: 0,
          w: 22,
          h: 8,
          life: 0.95,
          color: 4974847,
          fromPlayer: true
        });
        this.spawnBurst(muzzle.x, muzzle.y, 10418175, 5);
      }
      this.moveAndCollidePlayer(dt);
      if (this.player.y > this.levelDef.height + 90) {
        this.handlePlayerFallInPit();
      }
      this.updateHazards(dt);
      this.updateEnemiesAndBoss(dt);
      this.updateProjectiles(dt);
      this.updateShardsAndPortal();
      this.updateParticles(dt);
      this.updateWeather(dt);
      this.updateCamera(dt);
      this.renderWorld();
      this.syncUI(false);
    }
    readInput() {
      const touch = this.hooks.ui.touch;
      let gpLeft = false;
      let gpRight = false;
      let gpJump = false;
      let gpCrouch = false;
      let gpAttack = false;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads[0];
      if (pad) {
        if ((pad.axes[0] ?? 0) < -0.35 || pad.buttons[14]?.pressed) gpLeft = true;
        if ((pad.axes[0] ?? 0) > 0.35 || pad.buttons[15]?.pressed) gpRight = true;
        if (pad.buttons[0]?.pressed) gpJump = true;
        if ((pad.axes[1] ?? 0) > 0.45 || pad.buttons[13]?.pressed || pad.buttons[1]?.pressed) gpCrouch = true;
        if (pad.buttons[2]?.pressed || pad.buttons[3]?.pressed) gpAttack = true;
      }
      const left = this.keys.left.isDown || this.keys.a.isDown || touch.left || gpLeft;
      const right = this.keys.right.isDown || this.keys.d.isDown || touch.right || gpRight;
      const jumpDown = this.keys.space.isDown || this.keys.up.isDown || this.keys.w.isDown || touch.jumpHeld || gpJump;
      const crouchDown = this.keys.down.isDown || this.keys.s.isDown || touch.crouchHeld || gpCrouch;
      const attackDown = this.keys.j.isDown || this.keys.f.isDown || this.keys.enter.isDown || gpAttack;
      const jumpPressed = jumpDown && !this.prevJumpKey || touch.jumpPressed;
      const crouchPressed = crouchDown && !this.prevCrouchKey || touch.crouchPressed;
      const attackPressed = attackDown && !this.prevAttackKey || this.pointerFireQueued || touch.attackPressed;
      this.prevJumpKey = jumpDown;
      this.prevCrouchKey = crouchDown;
      this.prevAttackKey = attackDown;
      this.pointerFireQueued = false;
      this.hooks.ui.consumeTouchEdges();
      return {
        left,
        right,
        jumpHeld: jumpDown,
        jumpPressed,
        crouchHeld: crouchDown,
        crouchPressed,
        attackPressed
      };
    }
    canPlayerStandUp() {
      const standBox = {
        x: this.player.x - PLAYER_STAND_W / 2,
        y: this.player.y - PLAYER_STAND_H,
        w: PLAYER_STAND_W,
        h: PLAYER_STAND_H
      };
      for (const p of this.platforms) {
        if (p.collapseState === "fallen") continue;
        if (rectsOverlap(standBox, { x: p.x, y: p.y, w: p.w, h: p.h })) {
          return false;
        }
      }
      return true;
    }
    updatePlatforms(dt) {
      for (const p of this.platforms) {
        p.prevX = p.x;
        p.prevY = p.y;
        if (p.def.kind === "moving" && p.def.moveRange && p.def.moveSpeed) {
          p.phase += dt * p.def.moveSpeed;
          const offset = Math.sin(p.phase) * p.def.moveRange;
          if (p.def.moveAxis === "x") {
            p.x = p.def.x + offset;
          } else {
            p.y = p.def.y + offset;
          }
          if (this.ridingPlatform === p && this.player.grounded && p.collapseState !== "fallen") {
            this.player.x = Math.max(16, Math.min(this.levelDef.width - 16, this.player.x + (p.x - p.prevX)));
            this.player.y = p.y;
          }
        }
        if (p.def.kind === "collapsing") {
          if (p.collapseState === "shaking") {
            p.collapseTimer -= dt;
            if (p.collapseTimer <= 0) {
              p.collapseState = "fallen";
              p.collapseTimer = 3.2;
              if (this.ridingPlatform === p) {
                this.ridingPlatform = null;
              }
              this.hooks.audio.playSfx("rockFall");
              this.spawnBurst(p.x + p.w / 2, p.y + 10, 9404016, 10);
            }
          } else if (p.collapseState === "fallen") {
            p.collapseTimer -= dt;
            if (p.collapseTimer <= 0) {
              p.collapseState = "solid";
            }
          }
        }
      }
    }
    moveAndCollidePlayer(dt) {
      const h = this.player.crouching || this.player.sliding ? PLAYER_CROUCH_H : PLAYER_STAND_H;
      const prevRidingPlatform = this.player.grounded ? this.ridingPlatform : null;
      this.player.x += this.player.vx * dt;
      this.player.x = Math.max(16, Math.min(this.levelDef.width - 16, this.player.x));
      let box = {
        x: this.player.x - PLAYER_STAND_W / 2,
        y: this.player.y - h,
        w: PLAYER_STAND_W,
        h
      };
      for (const p of this.platforms) {
        if (p.collapseState === "fallen") continue;
        if (p === prevRidingPlatform) continue;
        if (this.player.vy >= 0 && this.player.y <= Math.max(p.y, p.prevY) + 8) continue;
        if (rectsOverlap(box, { x: p.x, y: p.y, w: p.w, h: p.h })) {
          if (this.player.vx > 0) {
            this.player.x = p.x - PLAYER_STAND_W / 2;
          } else if (this.player.vx < 0) {
            this.player.x = p.x + p.w + PLAYER_STAND_W / 2;
          }
          this.player.vx = 0;
          box.x = this.player.x - PLAYER_STAND_W / 2;
        }
      }
      const prevY = this.player.y;
      this.player.y += this.player.vy * dt;
      this.player.grounded = false;
      this.player.onIce = false;
      this.ridingPlatform = null;
      box = {
        x: this.player.x - PLAYER_STAND_W / 2,
        y: this.player.y - h,
        w: PLAYER_STAND_W,
        h
      };
      for (const p of this.platforms) {
        if (p.collapseState === "fallen") continue;
        if (rectsOverlap(box, { x: p.x, y: p.y, w: p.w, h: p.h })) {
          const topRef = Math.max(p.y, p.prevY);
          if (this.player.vy >= 0 && prevY <= topRef + 16) {
            this.player.y = p.y;
            this.player.vy = 0;
            this.player.grounded = true;
            this.player.onIce = p.def.kind === "ice";
            this.ridingPlatform = p;
            if (p.def.kind === "collapsing" && p.collapseState === "solid") {
              p.collapseState = "shaking";
              p.collapseTimer = this.difficulty === "easy" ? 0.9 : this.difficulty === "hard" ? 0.55 : 0.72;
            }
            if ((p.def.kind === "solid" || p.def.kind === "ice" || p.def.kind === "bridge") && this.player.x > p.x + 28 && this.player.x < p.x + p.w - 28) {
              this.player.lastSafeX = this.player.x;
              this.player.lastSafeY = p.y;
            }
          } else if (this.player.vy < 0) {
            this.player.y = p.y + p.h + h;
            this.player.vy = 0;
          }
          box.y = this.player.y - h;
        }
      }
    }
    handlePlayerFallInPit() {
      this.ridingPlatform = null;
      const res = this.player.applyDamage(-this.player.facing);
      if (res === "dead") {
        this.hooks.audio.playSfx("death");
        this.triggerShake(0.35, 8);
        this.deathSequenceTimer = 0.85;
        this.syncUI(true);
      } else if (res === "hurt") {
        this.hooks.audio.playSfx("hurt");
        this.triggerShake(0.22, 6);
        this.player.x = this.player.lastSafeX;
        this.player.y = this.player.lastSafeY - 8;
        this.player.vx = 0;
        this.player.vy = 0;
        this.syncUI(true);
      }
    }
    damagePlayer(fromX) {
      const dir = this.player.x < fromX ? -1 : 1;
      const res = this.player.applyDamage(dir);
      if (res === "ignored") return;
      if (res === "dead") {
        this.hooks.audio.playSfx("death");
        this.triggerShake(0.35, 8);
        this.spawnBurst(this.player.x, this.player.y - 26, 16729961, 18);
        this.deathSequenceTimer = 0.85;
      } else {
        this.hooks.audio.playSfx("hurt");
        this.triggerShake(0.2, 5);
        this.spawnBurst(this.player.x, this.player.y - 26, 16739208, 12);
      }
      this.syncUI(true);
    }
    updateHazards(dt) {
      const pBox = this.player.getHitbox();
      const hurtBox = {
        x: pBox.x + 4,
        y: pBox.y + 4,
        w: Math.max(8, pBox.w - 8),
        h: Math.max(8, pBox.h - 6)
      };
      for (let i = this.hazards.length - 1; i >= 0; i--) {
        const h = this.hazards[i];
        if (h.def.kind === "spikes" || h.def.kind === "lava") {
          if (rectsOverlap(hurtBox, { x: h.x + 4, y: h.y + 4, w: h.w - 8, h: h.h - 4 })) {
            this.damagePlayer(h.x + h.w / 2);
          }
          continue;
        }
        if (h.def.kind === "barrier") {
          const period = h.def.interval ?? 2.6;
          h.timer -= dt;
          if (h.timer <= 0) {
            h.active = !h.active;
            h.timer = period * 0.5;
          }
          h.warning = !h.active && h.timer < 0.45;
          if (h.active && rectsOverlap(hurtBox, { x: h.x, y: h.y, w: h.w, h: h.h })) {
            this.damagePlayer(h.x + h.w / 2);
          }
          continue;
        }
        if (h.def.kind === "falling_rock") {
          const period = h.def.interval ?? 3.2;
          if (!h.active && !h.warning) {
            h.timer -= dt;
            if (h.timer <= 0 && Math.abs(this.player.x - h.originX) < 620) {
              h.warning = true;
              h.timer = 1.05;
              h.x = h.originX;
              h.y = h.originY;
              h.vy = 0;
            }
          } else if (h.warning) {
            h.timer -= dt;
            if (h.timer <= 0) {
              h.warning = false;
              h.active = true;
              h.vy = 140;
              this.hooks.audio.playSfx("rockFall");
            }
          } else if (h.active) {
            h.vy += 1150 * dt;
            h.y += h.vy * dt;
            if (rectsOverlap(hurtBox, { x: h.x + 4, y: h.y + 4, w: h.w - 8, h: h.h - 8 })) {
              this.damagePlayer(h.x + h.w / 2);
            }
            if (h.y > this.levelDef.height + 40) {
              if (h.ephemeral) {
                this.hazards.splice(i, 1);
              } else {
                h.active = false;
                h.timer = period;
              }
            }
          }
          continue;
        }
        if (h.def.kind === "snow_slide") {
          const period = h.def.interval ?? 4;
          if (!h.active && !h.warning) {
            h.timer -= dt;
            if (h.timer <= 0 && Math.abs(this.player.x - h.originX) < 760) {
              h.warning = true;
              h.timer = 1.15;
              h.x = h.originX;
              h.y = h.originY;
              this.hooks.audio.playSfx("snowSlide");
            }
          } else if (h.warning) {
            h.timer -= dt;
            if (h.timer <= 0) {
              h.warning = false;
              h.active = true;
              const dir = h.def.direction ?? -1;
              h.vx = dir * (h.def.speed ?? 275);
            }
          } else if (h.active) {
            h.x += h.vx * dt;
            if (Math.random() < 0.45) {
              this.particles.push({
                x: h.x + h.w / 2,
                y: h.y + Math.random() * h.h,
                vx: -h.vx * 0.2,
                vy: -30 - Math.random() * 40,
                size: 4 + Math.random() * 4,
                color: 15136767,
                alpha: 0.85,
                life: 0.35,
                maxLife: 0.35
              });
            }
            if (rectsOverlap(hurtBox, { x: h.x + 6, y: h.y + 4, w: h.w - 12, h: h.h - 6 })) {
              this.damagePlayer(h.x + h.w / 2);
            }
            if (Math.abs(h.x - h.originX) > 760) {
              if (h.ephemeral) {
                this.hazards.splice(i, 1);
              } else {
                h.active = false;
                h.timer = period;
              }
            }
          }
        }
      }
    }
    hasLineOfSight(x1, y1, x2, y2) {
      const steps = 10;
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        for (const p of this.platforms) {
          if (p.collapseState === "fallen") continue;
          if (px >= p.x && px <= p.x + p.w && py >= p.y && py <= p.y + p.h) {
            return false;
          }
        }
      }
      return true;
    }
    updateEnemiesAndBoss(dt) {
      const cam = this.cameras.main;
      const camLeft = cam.worldView.x;
      const camRight = cam.worldView.x + cam.worldView.width;
      const pBox = this.player.getHitbox();
      const cb = {
        hasLineOfSight: (x1, y1, x2, y2) => this.hasLineOfSight(x1, y1, x2, y2),
        onGunWarn: () => this.hooks.audio.playSfx("gunWarn"),
        onGunFire: (proj) => {
          this.projectiles.push(proj);
          this.hooks.audio.playSfx("gunFire");
        },
        onBossRoar: () => {
          this.hooks.audio.playSfx("bossRoar");
          this.triggerShake(0.24, 5);
        },
        onBossRockSpawn: (rx) => {
          this.hazards.push({
            def: { x: rx, y: 95, w: 44, h: 44, kind: "falling_rock", interval: 99 },
            x: rx,
            y: 95,
            w: 44,
            h: 44,
            timer: 1,
            active: false,
            warning: true,
            vx: 0,
            vy: 0,
            originX: rx,
            originY: 95,
            ephemeral: true
          });
        },
        onBossSnowSlide: (slideHeight, fromRight) => {
          const y = slideHeight === "high" ? this.levelDef.portal.y - 70 : this.levelDef.portal.y - 26;
          const startX = fromRight ? this.boss.def.arenaMaxX - 30 : this.boss.def.arenaMinX + 30;
          const dir = fromRight ? -1 : 1;
          this.hazards.push({
            def: {
              x: startX,
              y,
              w: 84,
              h: slideHeight === "high" ? 36 : 26,
              kind: "snow_slide",
              slideHeight,
              speed: 295,
              direction: dir
            },
            x: startX,
            y,
            w: 84,
            h: slideHeight === "high" ? 36 : 26,
            timer: 1,
            active: false,
            warning: true,
            vx: 0,
            vy: 0,
            originX: startX,
            originY: y,
            ephemeral: true
          });
          this.hooks.audio.playSfx("snowSlide");
        }
      };
      for (const e of this.enemies) {
        if (e.state === "dead") continue;
        updateEnemy(e, dt, this.player.x, this.player.y, camLeft, camRight, this.difficulty, cb);
        const eBox = getEnemyHitbox(e);
        if (rectsOverlap(pBox, eBox)) {
          const isStomp = this.player.vy > 80 && this.player.y - this.player.vy * dt <= eBox.y + 18 && e.type !== "armored";
          if (isStomp) {
            this.player.vy = -440;
            e.hp -= 2;
            e.hurtFlash = 0.16;
            if (e.hp <= 0) {
              e.state = "dead";
              this.score += 150;
              this.hooks.audio.playSfx("defeat");
              this.spawnBurst(e.x, e.y - e.h / 2, 4974847, 14);
              const sp = this.enemySprites.get(e.id);
              if (sp) sp.setVisible(false);
            } else {
              this.hooks.audio.playSfx("hit");
            }
          } else {
            const contactHurtBox = {
              x: pBox.x + 4,
              y: pBox.y + 4,
              w: Math.max(8, pBox.w - 8),
              h: Math.max(8, pBox.h - 6)
            };
            if (rectsOverlap(contactHurtBox, eBox)) {
              this.damagePlayer(e.x);
            }
          }
        }
      }
      if (this.boss) {
        updateBoss(this.boss, dt, this.player.x, this.difficulty, cb);
        if (this.boss.state !== "defeated" && this.boss.active) {
          const bBox = getBossHitbox(this.boss);
          if (this.boss.state !== "vulnerable" && rectsOverlap(pBox, bBox)) {
            this.damagePlayer(this.boss.x);
          }
        }
      }
    }
    updateProjectiles(dt) {
      const pBox = this.player.getHitbox();
      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const pr = this.projectiles[i];
        pr.x += pr.vx * dt;
        pr.y += pr.vy * dt;
        pr.life -= dt;
        const prRect = { x: pr.x - pr.w / 2, y: pr.y - pr.h / 2, w: pr.w, h: pr.h };
        let hitWall = false;
        for (const p of this.platforms) {
          if (p.collapseState === "fallen") continue;
          if (rectsOverlap(prRect, { x: p.x, y: p.y, w: p.w, h: p.h })) {
            hitWall = true;
            break;
          }
        }
        if (hitWall || pr.life <= 0) {
          if (hitWall) this.spawnBurst(pr.x, pr.y, pr.color, 7);
          this.projectiles.splice(i, 1);
          continue;
        }
        if (pr.fromPlayer) {
          let hitTarget = false;
          for (const e of this.enemies) {
            if (e.state === "dead") continue;
            const eBox = getEnemyHitbox(e);
            if (rectsOverlap(prRect, eBox)) {
              hitTarget = true;
              e.hp -= 1;
              e.hurtFlash = 0.16;
              this.spawnBurst(pr.x, pr.y, 4974847, 10);
              if (e.hp <= 0) {
                e.state = "dead";
                this.score += e.type === "armored" ? 250 : 150;
                this.hooks.audio.playSfx("defeat");
                this.spawnBurst(e.x, e.y - e.h / 2, 16755268, 16);
                const sp = this.enemySprites.get(e.id);
                if (sp) sp.setVisible(false);
              } else {
                this.hooks.audio.playSfx("hit");
              }
              break;
            }
          }
          if (!hitTarget && this.boss && this.boss.active && this.boss.state !== "defeated") {
            const bBox = getBossHitbox(this.boss);
            if (rectsOverlap(prRect, bBox)) {
              hitTarget = true;
              this.boss.hp -= 1;
              this.boss.hurtFlash = 0.18;
              this.score += 100;
              this.spawnBurst(pr.x, pr.y, 4974847, 14);
              if (this.boss.hp <= 0) {
                this.boss.state = "defeated";
                this.score += 1e3;
                this.hooks.audio.playSfx("victory");
                this.triggerShake(0.45, 9);
                this.spawnBurst(this.boss.x, this.boss.y - 55, 5763327, 34);
                this.hooks.ui.showBanner(`${this.boss.def.name} DEFEATED! Enter the Rift Portal!`, false, 4e3);
                this.checkPortalUnlock();
              } else {
                this.hooks.audio.playSfx("hit");
              }
            }
          }
          if (hitTarget) {
            this.projectiles.splice(i, 1);
          }
          continue;
        }
        if (rectsOverlap(pBox, prRect)) {
          this.damagePlayer(pr.x);
          this.projectiles.splice(i, 1);
        }
      }
    }
    updateShardsAndPortal() {
      const pBox = this.player.getHitbox();
      for (const s of this.shards) {
        if (s.collected) continue;
        s.y = s.baseY + Math.sin(this.worldClock * 3.4 + s.x * 0.01) * 6;
        s.sprite.setPosition(s.x, s.y);
        const sBox = { x: s.x - 16, y: s.y - 20, w: 32, h: 40 };
        if (rectsOverlap(pBox, sBox)) {
          s.collected = true;
          s.sprite.setVisible(false);
          this.shardsCollected++;
          this.score += s.optional ? 250 : 125;
          this.hooks.audio.playSfx("shard");
          this.spawnBurst(s.x, s.y, 4974847, 12);
          this.checkPortalUnlock();
          this.syncUI(true);
        }
      }
      const portalBox = {
        x: this.levelDef.portal.x - 36,
        y: this.levelDef.portal.y - 96,
        w: 72,
        h: 96
      };
      if (rectsOverlap(pBox, portalBox)) {
        if (this.portalUnlocked) {
          this.player.victorious = true;
          this.player.state = "victory";
          this.score += this.player.lives * 200;
          this.hooks.audio.playSfx("portalEnter");
          this.spawnBurst(this.levelDef.portal.x, this.levelDef.portal.y - 48, 5763327, 26);
          this.victorySequenceTimer = 0.75;
        } else {
          const bossAlive = this.boss && this.boss.state !== "defeated";
          const msg = bossAlive ? `Defeat ${this.boss.def.name} & collect ${this.levelDef.requiredShards} Rift Shards!` : `Collect ${this.levelDef.requiredShards - this.shardsCollected} more Rift Shard(s) to unlock the Portal!`;
          this.hooks.ui.showBanner(msg, true, 2200);
        }
      }
    }
    checkPortalUnlock() {
      const bossCleared = !this.boss || this.boss.state === "defeated";
      if (!this.portalUnlocked && this.shardsCollected >= this.levelDef.requiredShards && bossCleared) {
        this.portalUnlocked = true;
        this.portalSprite.setAlpha(1);
        this.hooks.audio.playSfx("portalUnlock");
        this.hooks.ui.showBanner("RIFT PORTAL UNLOCKED! Proceed to the exit!", false, 3e3);
      }
    }
    spawnBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        if (this.particles.length > 140) break;
        const angle = Math.random() * Math.PI * 2;
        const spd = 45 + Math.random() * 170;
        const maxLife = 0.25 + Math.random() * 0.35;
        this.particles.push({
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 40,
          size: 2.5 + Math.random() * 3.5,
          color,
          alpha: 1,
          life: maxLife,
          maxLife
        });
      }
    }
    updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 320 * dt;
        p.alpha = p.life / p.maxLife;
      }
    }
    updateWeather(dt) {
      const w = Math.max(800, this.scale.width);
      const h = Math.max(450, this.scale.height);
      for (const f of this.weather) {
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        if (f.x < -10) f.x = w + 10;
        if (f.x > w + 10) f.x = -10;
        if (f.y < -10) f.y = h + 10;
        if (f.y > h + 10) f.y = -10;
      }
    }
    triggerShake(duration, intensity) {
      this.shakeTimer = Math.max(this.shakeTimer, duration);
      this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    }
    updateCamera(dt) {
      const cam = this.cameras.main;
      const targetX = this.player.x + this.player.facing * 65 - cam.width * 0.42;
      const targetY = this.player.y - cam.height * 0.62;
      cam.scrollX += (targetX - cam.scrollX) * Math.min(1, dt * 7.5);
      cam.scrollY += (targetY - cam.scrollY) * Math.min(1, dt * 5);
      if (this.shakeTimer > 0) {
        this.shakeTimer -= dt;
        cam.scrollX += (Math.random() - 0.5) * this.shakeIntensity;
        cam.scrollY += (Math.random() - 0.5) * this.shakeIntensity;
      } else {
        this.shakeIntensity = 0;
      }
      this.bgTile.tilePositionX = cam.scrollX * 0.28;
    }
    renderWorld() {
      const theme = WORLD_THEMES[this.levelDef.world];
      const g = this.worldGfx;
      const fx = this.fxGfx;
      g.clear();
      fx.clear();
      for (const p of this.platforms) {
        if (p.collapseState === "fallen") continue;
        const shakeX = p.collapseState === "shaking" ? (Math.random() - 0.5) * 5 : 0;
        const px = p.x + shakeX;
        const py = p.y;
        let fill = theme.platformFill;
        if (p.def.kind === "bridge") fill = theme.bridgeFill;
        else if (p.def.kind === "moving") fill = theme.movingFill;
        else if (p.def.kind === "collapsing") fill = theme.collapsingFill;
        g.fillStyle(theme.platformOutline, 1);
        g.fillRoundedRect(px - 3, py - 3, p.w + 6, p.h + 6, 5);
        g.fillStyle(fill, 1);
        g.fillRoundedRect(px, py, p.w, p.h, 4);
        if (p.h >= 40) {
          g.fillStyle(16777215, 0.05);
          g.fillRect(px + 4, py + 16, p.w - 8, 6);
          g.fillStyle(0, 0.16);
          for (let sy2 = py + 28; sy2 < py + p.h - 10; sy2 += 26) {
            g.fillRect(px + 4, sy2, p.w - 8, 3);
          }
          for (let sx2 = px + 36; sx2 < px + p.w - 20; sx2 += 58) {
            g.fillRect(sx2, py + 14, 3, Math.min(p.h - 20, 44));
          }
        }
        if (p.def.kind !== "low_ceiling") {
          g.fillStyle(p.def.kind === "ice" ? 14218751 : theme.platformTop, 1);
          g.fillRect(px + 2, py + 1, p.w - 4, 8);
          g.fillStyle(theme.platformOutline, 0.75);
          g.fillRect(px + 2, py + 9, p.w - 4, 2);
        } else {
          g.fillStyle(8119039, 0.85);
          for (let ix = px + 14; ix < px + p.w - 14; ix += 24) {
            g.fillTriangle(ix - 6, py + p.h, ix + 6, py + p.h, ix, py + p.h + 9);
          }
        }
        if (p.def.kind === "collapsing") {
          g.lineStyle(2, 1116680, 0.85);
          g.lineBetween(px + p.w * 0.3, py + 4, px + p.w * 0.38, py + p.h - 4);
          g.lineBetween(px + p.w * 0.68, py + 4, px + p.w * 0.6, py + p.h - 4);
        }
      }
      for (const h of this.hazards) {
        if (h.def.kind === "spikes") {
          const count = Math.max(2, Math.floor(h.w / 16));
          const sw = h.w / count;
          for (let i = 0; i < count; i++) {
            const sx2 = h.x + i * sw;
            g.fillStyle(theme.spikeOutline, 1);
            g.fillTriangle(sx2 - 1, h.y + h.h, sx2 + sw + 1, h.y + h.h, sx2 + sw / 2, h.y - 2);
            g.fillStyle(theme.spikeFill, 1);
            g.fillTriangle(sx2 + 2, h.y + h.h, sx2 + sw - 2, h.y + h.h, sx2 + sw / 2, h.y + 2);
          }
        } else if (h.def.kind === "lava") {
          g.fillStyle(14235668, 0.94);
          g.fillRect(h.x, h.y, h.w, h.h);
          g.fillStyle(16754470, 0.9);
          const wave = Math.sin(this.worldClock * 4.5) * 4;
          g.fillRect(h.x, h.y + wave * 0.3, h.w, 8);
        } else if (h.def.kind === "barrier") {
          g.fillStyle(1316900, 1);
          g.fillRect(h.x - 4, h.y - 6, h.w + 8, 10);
          g.fillRect(h.x - 4, h.y + h.h - 4, h.w + 8, 10);
          if (h.active) {
            fx.fillStyle(13129215, 0.45);
            fx.fillRect(h.x - 4, h.y, h.w + 8, h.h);
            fx.fillStyle(6615295, 0.95);
            fx.fillRect(h.x + 4, h.y, h.w - 8, h.h);
          } else if (h.warning) {
            fx.lineStyle(2, 16733559, 0.85);
            fx.lineBetween(h.x + h.w / 2, h.y, h.x + h.w / 2, h.y + h.h);
          }
        } else if (h.def.kind === "falling_rock") {
          if (h.warning) {
            const pulse = 0.55 + Math.sin(this.worldClock * 18) * 0.45;
            fx.lineStyle(2, 16729961, pulse * 0.65);
            fx.lineBetween(h.originX + h.w / 2, h.originY + 20, h.originX + h.w / 2, this.levelDef.height - 110);
            fx.fillStyle(16726876, pulse);
            fx.fillTriangle(
              h.originX + h.w / 2,
              h.originY - 12,
              h.originX + h.w / 2 - 14,
              h.originY + 14,
              h.originX + h.w / 2 + 14,
              h.originY + 14
            );
          } else if (h.active) {
            fx.fillStyle(593174, 1);
            fx.fillCircle(h.x + h.w / 2, h.y + h.h / 2, h.w * 0.54);
            fx.fillStyle(5596282, 1);
            fx.fillCircle(h.x + h.w / 2, h.y + h.h / 2, h.w * 0.45);
            fx.fillStyle(13165823, 0.7);
            fx.fillCircle(h.x + h.w * 0.38, h.y + h.h * 0.35, h.w * 0.16);
          }
        } else if (h.def.kind === "snow_slide") {
          if (h.warning) {
            const pulse = 0.5 + Math.sin(this.worldClock * 18) * 0.5;
            fx.fillStyle(16726876, pulse);
            fx.fillRoundedRect(h.originX - 24, h.originY - 10, 48, 28, 6);
            fx.lineStyle(3, 16764758, pulse);
            const dir = h.def.direction ?? -1;
            fx.lineBetween(h.originX, h.originY + 14, h.originX + dir * 95, h.originY + 14);
          } else if (h.active) {
            fx.fillStyle(661294, 0.95);
            fx.fillRoundedRect(h.x - 3, h.y - 3, h.w + 6, h.h + 6, 10);
            fx.fillStyle(10216191, 0.95);
            fx.fillRoundedRect(h.x, h.y, h.w, h.h, 8);
            fx.fillStyle(16777215, 0.9);
            fx.fillRoundedRect(h.x + 6, h.y + 4, h.w - 14, h.h * 0.42, 5);
          }
        }
      }
      if (this.portalUnlocked) {
        const pulse = 38 + Math.sin(this.worldClock * 5) * 6;
        fx.lineStyle(3, 5763327, 0.8);
        fx.strokeCircle(this.levelDef.portal.x, this.levelDef.portal.y - 52, pulse);
      }
      for (const e of this.enemies) {
        const sp = this.enemySprites.get(e.id);
        if (!sp) continue;
        if (e.state === "dead") {
          sp.setVisible(false);
          continue;
        }
        sp.setVisible(true);
        const bobRate = e.chasing ? 16 : 8;
        const bob = e.type === "patrol" || e.type === "armored" ? Math.abs(Math.sin(e.phaseClock * bobRate)) * (e.chasing ? 4.5 : 3) : 0;
        sp.setPosition(e.x, e.y - bob);
        sp.setFlipX(e.facing < 0);
        if (e.hurtFlash > 0) {
          sp.setTint(16777215).setTintMode(import_phaser.default.TintModes.FILL);
        } else {
          sp.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
        }
        if (e.state === "aiming") {
          const pulse = 0.5 + Math.sin(this.worldClock * 26) * 0.5;
          const mx = e.x + (e.fireAxis === "horizontal" ? e.aimDirX * 22 : 0);
          const my = e.fireAxis === "horizontal" ? e.y - 36 : e.y - 16;
          const ex = mx + e.aimDirX * 420;
          const ey = my + e.aimDirY * 320;
          fx.lineStyle(2.5, 16723541, 0.5 + pulse * 0.5);
          fx.lineBetween(mx, my, ex, ey);
          fx.fillStyle(16723541, 0.95);
          fx.fillCircle(e.x, e.y - e.h - 14, 7 + pulse * 2);
        }
      }
      if (this.boss && this.bossSprite) {
        if (this.boss.state === "defeated") {
          this.bossSprite.setAlpha(Math.max(0, 1 - this.boss.defeatTimer * 1.4));
        } else {
          this.bossSprite.setAlpha(1);
          this.bossSprite.setPosition(this.boss.x, this.boss.y);
          this.bossSprite.setFlipX(this.boss.facing > 0);
          if (this.boss.hurtFlash > 0) {
            this.bossSprite.setTint(16777215).setTintMode(import_phaser.default.TintModes.FILL);
          } else if (this.boss.state === "telegraph") {
            this.bossSprite.setTint(16733559).setTintMode(import_phaser.default.TintModes.MULTIPLY);
          } else if (this.boss.state === "vulnerable") {
            this.bossSprite.setTint(7532799).setTintMode(import_phaser.default.TintModes.MULTIPLY);
          } else if (this.boss.def.id === "wilds_guardian") {
            this.bossSprite.setTint(10414246).setTintMode(import_phaser.default.TintModes.MULTIPLY);
          } else if (this.boss.def.id === "abyss_dreadnought") {
            this.bossSprite.setTint(16752762).setTintMode(import_phaser.default.TintModes.MULTIPLY);
          } else {
            this.bossSprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
          }
        }
      }
      this.playerSprite.setPosition(this.player.x, this.player.y + 4);
      this.playerSprite.setFlipX(this.player.facing < 0);
      this.playerSprite.setFrame(this.player.getSpriteFrameIndex());
      const sy = this.player.crouching || this.player.sliding ? 0.185 : 0.24;
      const sx = this.player.sliding ? 0.265 : 0.24;
      this.playerSprite.setScale(sx, sy);
      if (this.player.invulnTimer > 0 && Math.floor(this.worldClock * 18) % 2 === 0 && !this.player.dead) {
        this.playerSprite.setAlpha(0.5);
      } else {
        this.playerSprite.setAlpha(1);
      }
      if (this.muzzleFlashTimer > 0 && !this.player.dead) {
        const muzzle = this.player.getMuzzlePosition();
        const dir = this.player.facing;
        const ratio = this.muzzleFlashTimer / 0.065;
        const r = 10 + ratio * 7;
        fx.fillStyle(4974847, 0.55 * ratio);
        fx.fillCircle(muzzle.x + dir * 4, muzzle.y, r * 1.15);
        fx.fillStyle(10418175, 0.9);
        fx.fillTriangle(
          muzzle.x,
          muzzle.y - 7 * ratio,
          muzzle.x,
          muzzle.y + 7 * ratio,
          muzzle.x + dir * (22 * ratio + 6),
          muzzle.y
        );
        fx.fillStyle(16777215, 0.95);
        fx.fillCircle(muzzle.x + dir * 3, muzzle.y, 5.5 * ratio + 2);
      }
      for (const pr of this.projectiles) {
        if (pr.fromPlayer) {
          const dir = pr.vx >= 0 ? 1 : -1;
          fx.fillStyle(4974847, 0.35);
          fx.fillRoundedRect(
            pr.x - pr.w / 2 - (dir > 0 ? 14 : 0),
            pr.y - pr.h / 2 - 1,
            pr.w + 14,
            pr.h + 2,
            5
          );
          fx.fillStyle(397342, 0.95);
          fx.fillRoundedRect(pr.x - pr.w / 2 - 2.5, pr.y - pr.h / 2 - 2.5, pr.w + 5, pr.h + 5, 5);
          fx.fillStyle(pr.color, 1);
          fx.fillRoundedRect(pr.x - pr.w / 2, pr.y - pr.h / 2, pr.w, pr.h, 4);
          fx.fillStyle(16777215, 0.95);
          fx.fillRoundedRect(pr.x - pr.w * 0.35, pr.y - pr.h * 0.25, pr.w * 0.7, pr.h * 0.5, 2);
        } else {
          fx.fillStyle(395538, 1);
          fx.fillRoundedRect(pr.x - pr.w / 2 - 3, pr.y - pr.h / 2 - 3, pr.w + 6, pr.h + 6, 5);
          fx.fillStyle(pr.color, 1);
          fx.fillRoundedRect(pr.x - pr.w / 2, pr.y - pr.h / 2, pr.w, pr.h, 4);
          fx.fillStyle(16777215, 0.9);
          fx.fillRoundedRect(pr.x - pr.w / 4, pr.y - pr.h / 4, pr.w / 2, pr.h / 2, 2);
        }
      }
      for (const pt of this.particles) {
        fx.fillStyle(pt.color, pt.alpha);
        fx.fillCircle(pt.x, pt.y, pt.size);
      }
      const wg = this.weatherGfx;
      wg.clear();
      for (const f of this.weather) {
        wg.fillStyle(theme.particleColor, f.alpha);
        wg.fillCircle(f.x, f.y, f.size);
      }
    }
    syncUI(force) {
      const now = performance.now();
      if (!force && now - this.lastHudSync < 80) return;
      this.lastHudSync = now;
      const progress = this.levelDef.width > 0 ? Math.min(100, Math.max(0, (this.player.x - this.levelDef.spawn.x) / (this.levelDef.portal.x - this.levelDef.spawn.x) * 100)) : 0;
      this.hooks.ui.syncScreen(
        this.getRuntimeState(),
        this.levelDef.name,
        progress,
        this.boss?.def.name,
        this.boss?.phase
      );
    }
  };

  // ../opt/pillowfort/web-kit/platform.ts
  var HOST_STORAGE_TIMEOUT_MS = 2e3;
  var timedOutStorages = /* @__PURE__ */ new WeakSet();
  function getPillowfort() {
    return globalThis.pillowfort;
  }
  function callHostStorage(storage, fn) {
    if (timedOutStorages.has(storage)) {
      return Promise.reject(new Error("Host storage timed out"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        timedOutStorages.add(storage);
        console.warn(
          "[web-kit] host storage timed out; falling back to localStorage for this session."
        );
        reject(new Error("Host storage timed out"));
      }, HOST_STORAGE_TIMEOUT_MS);
      Promise.resolve().then(fn).then(
        (value) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            resolve(value);
          }
        },
        (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        }
      );
    });
  }
  function readLocalStorage(key, defaultValue) {
    try {
      const raw = globalThis.localStorage?.getItem(key);
      if (raw === null || raw === void 0) return defaultValue;
      return JSON.parse(raw);
    } catch {
      return defaultValue;
    }
  }
  function writeLocalStorage(key, value) {
    try {
      if (value === void 0) {
        globalThis.localStorage?.removeItem(key);
        return;
      }
      const serialized = JSON.stringify(value);
      if (serialized !== void 0) {
        globalThis.localStorage?.setItem(key, serialized);
      }
    } catch {
    }
  }
  async function loadState(key, defaultValue) {
    const storage = getPillowfort()?.storage;
    if (storage?.get) {
      try {
        const value = await callHostStorage(
          storage,
          () => storage.get(key, defaultValue)
        );
        return value === null || value === void 0 ? defaultValue : value;
      } catch {
      }
    }
    return readLocalStorage(key, defaultValue);
  }
  async function saveState(key, value) {
    const storage = getPillowfort()?.storage;
    if (storage?.set) {
      try {
        return await callHostStorage(storage, () => storage.set(key, value));
      } catch {
      }
    }
    writeLocalStorage(key, value);
    return value;
  }
  function mirrorAutoSaveToLocalStorage(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      writeLocalStorage(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      for (const [k, v] of Object.entries(data)) {
        if (v !== void 0) writeLocalStorage(k, v);
      }
    }
  }
  async function persistAutoSaveResult(data, options) {
    if (data === void 0 || data === null) return;
    if (options.key) {
      await saveState(options.key, data);
    } else if (typeof data === "object" && !Array.isArray(data)) {
      await Promise.all(
        Object.entries(data).filter(([, v]) => v !== void 0).map(([k, v]) => saveState(k, v))
      );
    }
  }
  function registerAutoSave(callback, options = {}) {
    const storage = getPillowfort()?.storage;
    if (storage?.onAutoSave && !timedOutStorages.has(storage)) {
      return storage.onAutoSave(async (reason) => {
        const data = await callback(reason);
        if (timedOutStorages.has(storage)) {
          await persistAutoSaveResult(data, options);
          return void 0;
        }
        mirrorAutoSaveToLocalStorage(data, options);
        return data;
      }, options);
    }
    let disposed = false;
    const run = async (reason) => {
      if (disposed) return;
      try {
        const data = await callback(reason);
        await persistAutoSaveResult(data, options);
      } catch (error) {
        console.error("[web-kit] auto-save:", error);
      }
    };
    const abort = new AbortController();
    const listenerOpts = { signal: abort.signal };
    const doc = globalThis.document;
    const win = globalThis.window;
    doc?.addEventListener(
      "visibilitychange",
      () => {
        if (doc?.visibilityState === "hidden") void run("visibilitychange");
      },
      listenerOpts
    );
    win?.addEventListener("pagehide", () => void run("pagehide"), listenerOpts);
    const rawInterval = options.intervalMs ?? 1e4;
    let timer = null;
    if (Number.isFinite(rawInterval) && rawInterval > 0) {
      const clampedMs = Math.max(1e3, rawInterval);
      timer = setInterval(() => void run("interval"), clampedMs);
    }
    return () => {
      disposed = true;
      abort.abort();
      if (timer !== null) clearInterval(timer);
    };
  }

  // ../opt/pillowfort/web-kit/audio.ts
  function clamp01(v) {
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
  }
  async function readSavedMute(key) {
    const val = await loadState(key, null);
    return typeof val === "boolean" ? val : null;
  }
  function writeSavedMute(key, muted) {
    void saveState(key, muted);
  }
  function createAudio(options = {}) {
    let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
    let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
    let muted = Boolean(options.muted ?? false);
    const muteStorageKey = options.muteStorageKey;
    const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
    const now = options.now ?? (() => performance.now());
    let ctx = null;
    let masterGain = null;
    let bgmGain = null;
    let sfxGain = null;
    let disposed = false;
    let muteExplicitlySet = false;
    const rawBytes = /* @__PURE__ */ new Map();
    const decoded = /* @__PURE__ */ new Map();
    const pendingLoads = /* @__PURE__ */ new Map();
    const registeredKeys = /* @__PURE__ */ new Set();
    const pendingDecodes = /* @__PURE__ */ new Map();
    const lastSfxAt = /* @__PURE__ */ new Map();
    let currentBgm = null;
    let pendingBgm = null;
    let loadingBgmKey = null;
    let bgmGeneration = 0;
    if (muteStorageKey) {
      void readSavedMute(muteStorageKey).then((saved) => {
        if (!disposed && !muteExplicitlySet && saved !== null) {
          muted = saved;
          syncGains();
        }
      });
    }
    function syncGains() {
      if (masterGain) masterGain.gain.value = muted ? 0 : 1;
      if (bgmGain) bgmGain.gain.value = bgmVolume;
      if (sfxGain) sfxGain.gain.value = sfxVolume;
    }
    function ensureContext() {
      if (disposed) return null;
      if (ctx) return ctx;
      const ctor = options.createContext ?? (() => {
        const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
        if (!AudioCtx) throw new Error("AudioContext unavailable");
        return new AudioCtx();
      });
      try {
        ctx = ctor();
        masterGain = ctx.createGain();
        bgmGain = ctx.createGain();
        sfxGain = ctx.createGain();
        bgmGain.connect(masterGain);
        sfxGain.connect(masterGain);
        masterGain.connect(ctx.destination);
        syncGains();
        return ctx;
      } catch {
        ctx = null;
        return null;
      }
    }
    async function fetchBytes(url) {
      try {
        const res = await fetch(String(url));
        if (!res.ok) return null;
        return await res.arrayBuffer();
      } catch {
        return null;
      }
    }
    async function resolveBuffer(keyOrUrl) {
      if (disposed) return null;
      const cached = decoded.get(keyOrUrl);
      if (cached) return cached;
      const inflight = pendingDecodes.get(keyOrUrl);
      if (inflight) return inflight;
      const task = (async () => {
        try {
          const pendingLoad = pendingLoads.get(keyOrUrl);
          if (pendingLoad) {
            await pendingLoad;
            if (disposed) return null;
            const afterLoad = decoded.get(keyOrUrl);
            if (afterLoad) return afterLoad;
          }
          const audioCtx = ensureContext();
          if (!audioCtx) return null;
          let bytes = rawBytes.get(keyOrUrl);
          if (!bytes) {
            if (registeredKeys.has(keyOrUrl)) return null;
            const fetched = await fetchBytes(keyOrUrl);
            if (!fetched || disposed) return null;
            bytes = fetched;
          }
          const buf = await audioCtx.decodeAudioData(bytes.slice(0));
          if (disposed) return null;
          rawBytes.delete(keyOrUrl);
          decoded.set(keyOrUrl, buf);
          return buf;
        } catch {
          rawBytes.delete(keyOrUrl);
          return null;
        } finally {
          pendingDecodes.delete(keyOrUrl);
        }
      })();
      pendingDecodes.set(keyOrUrl, task);
      return task;
    }
    function stopBgm(fadeMs = 0) {
      bgmGeneration++;
      pendingBgm = null;
      loadingBgmKey = null;
      if (!currentBgm) return;
      const active = currentBgm;
      currentBgm = null;
      try {
        if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          active.gain.gain.cancelScheduledValues?.(t);
          active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
          active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
          active.source.stop(t + fadeMs / 1e3);
        } else {
          active.source.stop();
        }
      } catch {
      }
    }
    function startBgmNow(key, opts, gen) {
      loadingBgmKey = key;
      void resolveBuffer(key).then((buffer) => {
        if (gen === bgmGeneration && loadingBgmKey === key) {
          loadingBgmKey = null;
        }
        if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
          return;
        }
        if (ctx.state === "suspended") {
          pendingBgm = { key, opts };
          return;
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        const targetVol = clamp01(opts.volume ?? 1);
        source.buffer = buffer;
        source.loop = opts.loop ?? true;
        source.connect(gain);
        gain.connect(bgmGain);
        const fadeMs = Math.max(0, opts.fadeMs ?? 0);
        if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
          const t = ctx.currentTime;
          gain.gain.setValueAtTime?.(0, t);
          gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
        } else {
          gain.gain.value = targetVol;
        }
        source.onended = () => {
          if (currentBgm?.source === source) {
            currentBgm = null;
          }
        };
        source.start();
        currentBgm = { key, source, gain };
      });
    }
    function playBgm(keyOrUrl, opts = {}) {
      if (disposed) return;
      if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
      stopBgm(opts.fadeMs ?? 0);
      const gen = ++bgmGeneration;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended") {
        pendingBgm = { key: keyOrUrl, opts };
        return;
      }
      startBgmNow(keyOrUrl, opts, gen);
    }
    async function unlock() {
      if (disposed) return;
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      if (audioCtx.state === "suspended") {
        try {
          await audioCtx.resume();
        } catch {
          return;
        }
      }
      if (audioCtx.state === "running") {
        abort.abort();
        if (pendingBgm && !disposed) {
          const { key, opts } = pendingBgm;
          pendingBgm = null;
          startBgmNow(key, opts, bgmGeneration);
        }
      }
    }
    const abort = new AbortController();
    const win = globalThis.window;
    if (win?.addEventListener) {
      const onGesture = () => {
        void unlock();
      };
      win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
      win.addEventListener("keydown", onGesture, { signal: abort.signal });
    }
    return {
      get context() {
        return ctx;
      },
      get bgmGain() {
        return bgmGain;
      },
      get sfxGain() {
        return sfxGain;
      },
      unlock,
      async load(tracks) {
        if (disposed) return { loaded: [], failed: Object.keys(tracks) };
        const loaded = [];
        const failed = [];
        await Promise.all(
          Object.entries(tracks).map(([key, url]) => {
            registeredKeys.add(key);
            const task = (async () => {
              const bytes = await fetchBytes(url);
              if (!bytes || disposed) {
                failed.push(key);
                return;
              }
              if (ctx) {
                try {
                  const buf = await ctx.decodeAudioData(bytes.slice(0));
                  if (disposed) {
                    failed.push(key);
                    return;
                  }
                  decoded.set(key, buf);
                  loaded.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded.push(key);
            })();
            const tracked = task.finally(() => {
              if (pendingLoads.get(key) === tracked) {
                pendingLoads.delete(key);
              }
            });
            pendingLoads.set(key, tracked);
            return tracked;
          })
        );
        return { loaded, failed };
      },
      playBgm,
      stopBgm,
      playSfx(keyOrUrl, opts = {}) {
        if (disposed || muted) return;
        const audioCtx = ensureContext();
        if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
        const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
        const t = now();
        const prev = lastSfxAt.get(keyOrUrl);
        if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
        lastSfxAt.set(keyOrUrl, t);
        void resolveBuffer(keyOrUrl).then((buffer) => {
          if (disposed || muted || !buffer || !ctx || !sfxGain) return;
          const source = ctx.createBufferSource();
          const gain = ctx.createGain();
          source.buffer = buffer;
          const baseRate = opts.rate ?? 1;
          const jitter = opts.jitter ?? 0;
          if (source.playbackRate) {
            source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
          }
          gain.gain.value = clamp01(opts.volume ?? 1);
          source.connect(gain);
          gain.connect(sfxGain);
          source.start();
        });
      },
      setMuted(next) {
        muteExplicitlySet = true;
        muted = Boolean(next);
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      },
      toggleMute() {
        muteExplicitlySet = true;
        muted = !muted;
        syncGains();
        if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
        return muted;
      },
      isMuted: () => muted,
      setBgmVolume(volume) {
        bgmVolume = clamp01(volume);
        syncGains();
      },
      setSfxVolume(volume) {
        sfxVolume = clamp01(volume);
        syncGains();
      },
      dispose() {
        disposed = true;
        stopBgm();
        abort.abort();
        const toClose = ctx;
        ctx = null;
        masterGain = null;
        bgmGain = null;
        sfxGain = null;
        void toClose?.close?.().catch(() => {
        });
      }
    };
  }

  // src/audio.ts
  var RiftAudio = class {
    mgr;
    loaded = false;
    currentWorld = null;
    lastSfxTime = {};
    constructor(opts) {
      this.mgr = createAudio({
        bgmVolume: opts.bgmVolume,
        sfxVolume: opts.sfxVolume,
        muted: opts.muted,
        muteStorageKey: "rift_runner_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.mgr.load({
          bgm_1: "assets/audio/bgm_world1.mp3",
          bgm_2: "assets/audio/bgm_world2.mp3",
          bgm_3: "assets/audio/bgm_world3.mp3"
        });
      } catch {
      }
    }
    unlock() {
      try {
        this.mgr.unlock();
      } catch {
      }
    }
    playWorldBgm(world) {
      this.unlock();
      if (this.currentWorld === world) return;
      this.currentWorld = world;
      try {
        this.mgr.playBgm(`bgm_${world}`, { loop: true, volume: 0.85, fadeMs: 350 });
      } catch {
      }
    }
    stopBgm() {
      this.currentWorld = null;
      try {
        this.mgr.stopBgm();
      } catch {
      }
    }
    setMuted(muted) {
      this.mgr.setMuted(muted);
    }
    toggleMute() {
      return this.mgr.toggleMute();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    setBgmVolume(v) {
      this.mgr.setBgmVolume(Math.max(0, Math.min(1, v)));
    }
    setSfxVolume(v) {
      this.mgr.setSfxVolume(Math.max(0, Math.min(1, v)));
    }
    playSfx(name) {
      if (this.mgr.isMuted()) return;
      const nowMs = performance.now();
      const prev = this.lastSfxTime[name] || 0;
      if (nowMs - prev < 45) return;
      this.lastSfxTime[name] = nowMs;
      const ctx = this.mgr.context;
      const out = this.mgr.sfxGain;
      if (!ctx || !out || ctx.state === "suspended") return;
      const t = ctx.currentTime;
      switch (name) {
        case "jump":
          this.tone(ctx, out, "triangle", 240, 560, 0.13, 0.24, t);
          break;
        case "land":
          this.noise(ctx, out, 0.07, 420, 0.16, t);
          this.tone(ctx, out, "sine", 120, 62, 0.07, 0.18, t);
          break;
        case "slide":
          this.noise(ctx, out, 0.22, 1100, 0.18, t);
          this.tone(ctx, out, "sawtooth", 210, 115, 0.18, 0.08, t);
          break;
        case "attack":
          this.noise(ctx, out, 0.085, 3400, 0.3, t);
          this.tone(ctx, out, "sawtooth", 980, 145, 0.095, 0.22, t);
          this.tone(ctx, out, "triangle", 220, 65, 0.08, 0.2, t);
          break;
        case "hit":
          this.tone(ctx, out, "square", 280, 90, 0.11, 0.24, t);
          this.noise(ctx, out, 0.08, 900, 0.18, t);
          break;
        case "defeat":
          this.tone(ctx, out, "sawtooth", 320, 75, 0.24, 0.22, t);
          this.tone(ctx, out, "triangle", 520, 140, 0.2, 0.14, t + 0.05);
          break;
        case "shard":
          this.tone(ctx, out, "sine", 660, 990, 0.11, 0.22, t);
          this.tone(ctx, out, "triangle", 990, 1320, 0.16, 0.18, t + 0.07);
          break;
        case "hurt":
          this.tone(ctx, out, "sawtooth", 220, 85, 0.24, 0.28, t);
          this.noise(ctx, out, 0.14, 650, 0.2, t);
          break;
        case "death":
          this.tone(ctx, out, "sawtooth", 260, 70, 0.42, 0.28, t);
          this.tone(ctx, out, "triangle", 180, 55, 0.48, 0.22, t + 0.12);
          break;
        case "portalUnlock":
          this.tone(ctx, out, "sine", 440, 660, 0.18, 0.2, t);
          this.tone(ctx, out, "sine", 660, 880, 0.22, 0.2, t + 0.12);
          this.tone(ctx, out, "triangle", 880, 1320, 0.34, 0.22, t + 0.24);
          break;
        case "portalEnter":
          this.tone(ctx, out, "sine", 380, 1180, 0.42, 0.24, t);
          this.tone(ctx, out, "triangle", 520, 1560, 0.36, 0.16, t + 0.06);
          break;
        case "bossRoar":
          this.tone(ctx, out, "sawtooth", 120, 52, 0.55, 0.32, t);
          this.noise(ctx, out, 0.45, 500, 0.24, t);
          break;
        case "rockFall":
          this.noise(ctx, out, 0.28, 360, 0.26, t);
          this.tone(ctx, out, "sine", 110, 48, 0.25, 0.24, t);
          break;
        case "snowSlide":
          this.noise(ctx, out, 0.48, 1300, 0.26, t);
          this.tone(ctx, out, "sine", 160, 80, 0.38, 0.16, t);
          break;
        case "gunWarn":
          this.tone(ctx, out, "square", 880, 1120, 0.09, 0.15, t);
          break;
        case "gunFire":
          this.noise(ctx, out, 0.12, 1800, 0.26, t);
          this.tone(ctx, out, "sawtooth", 540, 130, 0.14, 0.24, t);
          break;
        case "click":
          this.tone(ctx, out, "triangle", 520, 680, 0.06, 0.14, t);
          break;
        case "victory":
          this.tone(ctx, out, "triangle", 523.25, 523.25, 0.14, 0.22, t);
          this.tone(ctx, out, "triangle", 659.25, 659.25, 0.14, 0.22, t + 0.13);
          this.tone(ctx, out, "triangle", 783.99, 783.99, 0.16, 0.22, t + 0.26);
          this.tone(ctx, out, "triangle", 1046.5, 1046.5, 0.42, 0.26, t + 0.4);
          break;
      }
    }
    tone(ctx, out, type, f0, f1, dur, vol, t0) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f0, t0);
      if (f0 !== f1) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
      }
      g.gain.setValueAtTime(1e-4, t0);
      g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
      osc.connect(g);
      g.connect(out);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    }
    noise(ctx, out, dur, cutoffHz, vol, t0) {
      const length = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(cutoffHz, t0);
      const g = ctx.createGain();
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(1e-4, t0 + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(out);
      src.start(t0);
      src.stop(t0 + dur + 0.02);
    }
    dispose() {
      this.mgr.dispose();
    }
  };

  // src/ui.ts
  var RiftUI = class {
    touch = {
      left: false,
      right: false,
      jumpHeld: false,
      jumpPressed: false,
      crouchHeld: false,
      crouchPressed: false,
      attackPressed: false
    };
    cb;
    isCoarsePointer = false;
    touchMode = "auto";
    bannerTimeout = null;
    settingsReturnTo = "menu";
    touchReleaseCallbacks = [];
    // DOM references
    elHud = document.getElementById("hud");
    elLives = document.getElementById("hud-lives");
    elShards = document.getElementById("hud-shards");
    elWorld = document.getElementById("hud-world");
    elLevel = document.getElementById("hud-level");
    elScore = document.getElementById("hud-score");
    elProgress = document.getElementById("hud-progress-fill");
    elBanner = document.getElementById("hud-banner");
    elBossBar = document.getElementById("boss-bar");
    elBossName = document.getElementById("boss-name");
    elBossPhase = document.getElementById("boss-phase");
    elBossFill = document.getElementById("boss-bar-fill");
    elTouchControls = document.getElementById("touch-controls");
    elMuteHud = document.getElementById("btn-mute-hud");
    elMenu = document.getElementById("screen-menu");
    elLevels = document.getElementById("screen-levels");
    elInstructions = document.getElementById("screen-instructions");
    elSettings = document.getElementById("screen-settings");
    elPause = document.getElementById("screen-pause");
    elVictory = document.getElementById("screen-victory");
    elGameOver = document.getElementById("screen-gameover");
    elCampaign = document.getElementById("screen-campaign");
    constructor(cb) {
      this.cb = cb;
      this.isCoarsePointer = window.matchMedia?.("(pointer: coarse)").matches || "ontouchstart" in window;
      this.bindButtons();
      this.bindTouchControls();
      this.updateControlCopy();
    }
    initFromSave(save, hostLockedDifficulty) {
      this.touchMode = save.touchMode;
      this.setDifficultyVisual(save.difficulty);
      const diffRow = document.getElementById("difficulty-row");
      const hostBadge = document.getElementById("host-diff-badge");
      if (hostLockedDifficulty) {
        diffRow.classList.add("hidden");
        hostBadge.classList.remove("hidden");
        hostBadge.textContent = `HOST DIFFICULTY: ${hostLockedDifficulty.toUpperCase()} (3 LIVES)`;
      } else {
        diffRow.classList.remove("hidden");
        hostBadge.classList.add("hidden");
      }
      document.getElementById("opt-mute").checked = save.muted;
      document.getElementById("opt-bgm").value = String(Math.round(save.bgmVolume * 100));
      document.getElementById("opt-sfx").value = String(Math.round(save.sfxVolume * 100));
      document.getElementById("opt-touch").value = save.touchMode;
      this.updateMuteIcon(save.muted);
      this.rebuildLevelGrid(save.unlockedLevel);
    }
    setDifficultyVisual(diff) {
      document.querySelectorAll(".diff-btn").forEach((btn) => {
        const b = btn;
        b.classList.toggle("active", b.dataset.diff === diff);
      });
    }
    updateMuteIcon(muted) {
      this.elMuteHud.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      document.getElementById("opt-mute").checked = muted;
    }
    rebuildLevelGrid(unlockedLevel) {
      const container = document.getElementById("level-grid-container");
      container.innerHTML = "";
      const all = getAllLevels();
      [1, 2, 3].forEach((wId) => {
        const theme = WORLD_THEMES[wId];
        const sec = document.createElement("div");
        sec.className = "world-section";
        const heading = document.createElement("h3");
        heading.className = "world-section-title";
        heading.textContent = `${theme.shortName} \u2014 ${theme.name}`;
        sec.appendChild(heading);
        const row = document.createElement("div");
        row.className = "level-buttons-row";
        all.filter((l) => l.world === wId).forEach((lvl) => {
          const unlocked = lvl.id <= unlockedLevel;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = `lvl-btn${lvl.boss ? " boss-lvl" : ""}${unlocked ? "" : " locked"}`;
          btn.disabled = !unlocked;
          btn.innerHTML = `<span class="lvl-num">L${lvl.id}${lvl.boss ? " \u2605" : ""}</span><span class="lvl-sub">${unlocked ? lvl.name.split(" ")[0] : "LOCKED"}</span>`;
          if (unlocked) {
            btn.addEventListener("click", () => {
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
    showBanner(text, warn = false, durationMs = 3400) {
      this.elBanner.textContent = text;
      this.elBanner.classList.toggle("warn", warn);
      this.elBanner.classList.remove("hidden");
      if (this.bannerTimeout !== null) {
        window.clearTimeout(this.bannerTimeout);
      }
      this.bannerTimeout = window.setTimeout(() => {
        this.elBanner.classList.add("hidden");
        this.bannerTimeout = null;
      }, durationMs);
    }
    hideAllModals() {
      this.elMenu.classList.add("hidden");
      this.elLevels.classList.add("hidden");
      this.elInstructions.classList.add("hidden");
      this.elSettings.classList.add("hidden");
      this.elPause.classList.add("hidden");
      this.elVictory.classList.add("hidden");
      this.elGameOver.classList.add("hidden");
      this.elCampaign.classList.add("hidden");
    }
    syncScreen(state, levelName, progressPct, bossName, bossPhase) {
      const showHud = state.screen === "playing" || state.screen === "paused" || state.screen === "level_complete";
      this.elHud.classList.toggle("hidden", !showHud);
      const showTouch = state.screen === "playing" && (this.touchMode === "on" || this.touchMode === "auto" && this.isCoarsePointer);
      this.elTouchControls.classList.toggle("hidden", !showTouch);
      if (!showTouch) {
        this.clearTouchState();
      }
      if (showHud) {
        let heartsHtml = "";
        for (let i = 0; i < 3; i++) {
          heartsHtml += `<span class="${i < state.lives ? "heart-full" : "heart-empty"}">\u2665</span>`;
        }
        this.elLives.innerHTML = heartsHtml;
        this.elShards.textContent = `${state.shardsCollected} / ${state.shardsRequired}`;
        const theme = WORLD_THEMES[state.world];
        this.elWorld.textContent = theme.shortName;
        this.elLevel.textContent = `LVL ${state.level} \xB7 ${levelName.toUpperCase()}`;
        this.elScore.textContent = String(state.score);
        this.elProgress.style.width = `${Math.max(0, Math.min(100, progressPct))}%`;
        if (state.bossActive && state.bossMaxHp > 0) {
          this.elBossBar.classList.remove("hidden");
          this.elBossName.textContent = bossName || "BOSS";
          this.elBossPhase.textContent = `PHASE ${bossPhase || 1}`;
          this.elBossFill.style.width = `${Math.max(0, state.bossHp / state.bossMaxHp * 100)}%`;
        } else {
          this.elBossBar.classList.add("hidden");
        }
      }
      if (state.screen === "title") {
        this.hideAllModals();
        this.elMenu.classList.remove("hidden");
      } else if (state.screen === "playing") {
        this.hideAllModals();
      } else if (state.screen === "paused") {
        this.hideAllModals();
        document.getElementById("pause-subtitle").textContent = `World ${state.world} \xB7 Level ${state.level} (${levelName})`;
        this.elPause.classList.remove("hidden");
      } else if (state.screen === "level_complete") {
        this.hideAllModals();
        document.getElementById("victory-title").textContent = `LEVEL ${state.level} COMPLETE`;
        document.getElementById("victory-score").textContent = String(state.score);
        document.getElementById("victory-shards").textContent = `${state.shardsCollected} / ${state.shardsRequired}`;
        document.getElementById("victory-lives").textContent = `${state.lives} / 3`;
        this.elVictory.classList.remove("hidden");
      } else if (state.screen === "gameover") {
        this.hideAllModals();
        document.getElementById("gameover-score").textContent = String(state.score);
        document.getElementById("gameover-shards").textContent = `${state.shardsCollected} / ${state.shardsRequired}`;
        this.elGameOver.classList.remove("hidden");
      } else if (state.screen === "campaign_victory") {
        this.hideAllModals();
        document.getElementById("campaign-score").textContent = String(state.score);
        document.getElementById("campaign-diff").textContent = state.difficulty.toUpperCase();
        this.elCampaign.classList.remove("hidden");
      }
    }
    consumeTouchEdges() {
      this.touch.jumpPressed = false;
      this.touch.crouchPressed = false;
      this.touch.attackPressed = false;
    }
    clearTouchState() {
      this.touchReleaseCallbacks.forEach((release) => release());
      this.touch.left = false;
      this.touch.right = false;
      this.touch.jumpHeld = false;
      this.touch.jumpPressed = false;
      this.touch.crouchHeld = false;
      this.touch.crouchPressed = false;
      this.touch.attackPressed = false;
    }
    updateControlCopy() {
      const list = document.getElementById("controls-list");
      if (!list || !this.isCoarsePointer) return;
      list.innerHTML = `
      <li><strong>Move:</strong> Tap Left / Right for a step, hold to run</li>
      <li><strong>Jump:</strong> Tap or hold the large JUMP button</li>
      <li><strong>Crouch / Slide:</strong> Hold SLIDE to pass under Himal hazards &amp; gunfire</li>
      <li><strong>Fire Gun:</strong> Tap FIRE to shoot enemies and bosses</li>
      <li><strong>Pause:</strong> Tap the top-right Pause button</li>
    `;
    }
    bindButtons() {
      document.getElementById("btn-play").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onPlayCampaign();
      });
      document.querySelectorAll(".diff-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.cb.onUiClick();
          const diff = btn.dataset.diff;
          this.setDifficultyVisual(diff);
          this.cb.onSelectDifficulty(diff);
        });
      });
      document.getElementById("btn-levels").addEventListener("click", () => {
        this.cb.onUiClick();
        this.elMenu.classList.add("hidden");
        this.elLevels.classList.remove("hidden");
      });
      document.getElementById("btn-levels-close").addEventListener("click", () => {
        this.cb.onUiClick();
        this.elLevels.classList.add("hidden");
        this.elMenu.classList.remove("hidden");
      });
      document.getElementById("btn-instructions").addEventListener("click", () => {
        this.cb.onUiClick();
        this.elMenu.classList.add("hidden");
        this.elInstructions.classList.remove("hidden");
      });
      const closeInst = () => {
        this.cb.onUiClick();
        this.elInstructions.classList.add("hidden");
        this.elMenu.classList.remove("hidden");
      };
      document.getElementById("btn-instructions-close").addEventListener("click", closeInst);
      document.getElementById("btn-instructions-ok").addEventListener("click", closeInst);
      const openSettings = (from) => {
        this.cb.onUiClick();
        this.settingsReturnTo = from;
        this.elMenu.classList.add("hidden");
        this.elPause.classList.add("hidden");
        this.elSettings.classList.remove("hidden");
      };
      const closeSettings = () => {
        this.cb.onUiClick();
        this.elSettings.classList.add("hidden");
        if (this.settingsReturnTo === "pause") {
          this.elPause.classList.remove("hidden");
        } else {
          this.elMenu.classList.remove("hidden");
        }
      };
      document.getElementById("btn-settings").addEventListener("click", () => openSettings("menu"));
      document.getElementById("btn-pause-sound").addEventListener("click", () => openSettings("pause"));
      document.getElementById("btn-settings-close").addEventListener("click", closeSettings);
      document.getElementById("btn-settings-ok").addEventListener("click", closeSettings);
      document.getElementById("opt-mute").addEventListener("change", () => {
        this.cb.onToggleMute();
      });
      document.getElementById("opt-bgm").addEventListener("input", (e) => {
        const val = Number(e.target.value) / 100;
        this.cb.onBgmVolumeChange(val);
      });
      document.getElementById("opt-sfx").addEventListener("input", (e) => {
        const val = Number(e.target.value) / 100;
        this.cb.onSfxVolumeChange(val);
      });
      document.getElementById("opt-touch").addEventListener("change", (e) => {
        const mode = e.target.value;
        this.touchMode = mode;
        this.cb.onTouchModeChange(mode);
      });
      this.elMuteHud.addEventListener("click", (e) => {
        e.currentTarget?.blur();
        this.cb.onToggleMute();
      });
      document.getElementById("btn-pause-hud").addEventListener("click", (e) => {
        e.currentTarget?.blur();
        this.cb.onUiClick();
        this.cb.onPause();
      });
      document.getElementById("btn-resume").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onResume();
      });
      document.getElementById("btn-restart").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onRestart();
      });
      document.getElementById("btn-pause-menu").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onReturnMenu();
      });
      document.getElementById("btn-next-level").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onNextLevel();
      });
      document.getElementById("btn-replay-level").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onRestart();
      });
      document.getElementById("btn-victory-menu").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onReturnMenu();
      });
      document.getElementById("btn-retry").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onRestart();
      });
      document.getElementById("btn-gameover-menu").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onReturnMenu();
      });
      document.getElementById("btn-campaign-replay").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onStartLevel(1);
      });
      document.getElementById("btn-campaign-menu").addEventListener("click", () => {
        this.cb.onUiClick();
        this.cb.onReturnMenu();
      });
    }
    bindTouchControls() {
      const bindHold = (id, onDown, onUp) => {
        const el = document.getElementById(id);
        const activePointers = /* @__PURE__ */ new Set();
        const release = (pointerId) => {
          if (pointerId !== void 0) {
            if (!activePointers.has(pointerId)) return;
            activePointers.delete(pointerId);
            if (activePointers.size > 0) return;
          } else {
            if (activePointers.size === 0 && !el.classList.contains("pressed")) return;
            activePointers.clear();
          }
          el.classList.remove("pressed");
          onUp();
        };
        const down = (e) => {
          e.preventDefault();
          activePointers.add(e.pointerId);
          el.classList.add("pressed");
          onDown();
        };
        const move = (e) => {
          if (!activePointers.has(e.pointerId)) return;
          const rect = el.getBoundingClientRect();
          const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
          if (!inside) {
            release(e.pointerId);
          }
        };
        const up = (e) => {
          e.preventDefault();
          release(e.pointerId);
        };
        const leave = (e) => {
          release(e.pointerId);
        };
        const touchCancel = () => {
          release();
        };
        el.addEventListener("pointerdown", down);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
        el.addEventListener("pointerleave", leave);
        el.addEventListener("lostpointercapture", leave);
        el.addEventListener("touchcancel", touchCancel);
        el.addEventListener("contextmenu", (e) => e.preventDefault());
        window.addEventListener("pointerup", (e) => release(e.pointerId));
        window.addEventListener("pointercancel", (e) => release(e.pointerId));
        this.touchReleaseCallbacks.push(() => release());
      };
      window.addEventListener("blur", () => this.clearTouchState());
      window.addEventListener("touchcancel", () => this.clearTouchState());
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          this.clearTouchState();
        }
      });
      bindHold(
        "tc-left",
        () => {
          this.touch.left = true;
        },
        () => {
          this.touch.left = false;
        }
      );
      bindHold(
        "tc-right",
        () => {
          this.touch.right = true;
        },
        () => {
          this.touch.right = false;
        }
      );
      bindHold(
        "tc-jump",
        () => {
          this.touch.jumpHeld = true;
          this.touch.jumpPressed = true;
        },
        () => {
          this.touch.jumpHeld = false;
        }
      );
      bindHold(
        "tc-crouch",
        () => {
          this.touch.crouchHeld = true;
          this.touch.crouchPressed = true;
        },
        () => {
          this.touch.crouchHeld = false;
        }
      );
      bindHold(
        "tc-attack",
        () => {
          this.touch.attackPressed = true;
        },
        () => {
        }
      );
    }
  };

  // src/integration.ts
  function parseDifficultyParam(raw) {
    if (!raw) return null;
    const normalized = raw.trim().toLowerCase();
    if (normalized === "easy" || normalized === "medium" || normalized === "hard") {
      return normalized;
    }
    return null;
  }
  var WebsiteIntegration = class {
    config;
    callbacks = {};
    messageHandler = null;
    constructor() {
      let embedded = false;
      try {
        embedded = window.self !== window.top;
      } catch {
        embedded = true;
      }
      const params = new URLSearchParams(window.location.search);
      const hostDifficulty = parseDifficultyParam(params.get("difficulty") || params.get("diff"));
      this.config = {
        embedded,
        hostDifficulty
      };
    }
    init(callbacks) {
      this.callbacks = callbacks;
      if (this.messageHandler) {
        window.removeEventListener("message", this.messageHandler);
      }
      this.messageHandler = (event) => {
        const data = event.data;
        if (!data || typeof data !== "object") return;
        const type = String(data.type || data.action || "").toLowerCase();
        if (type === "setdifficulty" || type === "set_difficulty" || type === "difficulty") {
          const diff = parseDifficultyParam(String(data.difficulty || data.value || ""));
          if (diff && this.callbacks.onDifficultyChange) {
            this.callbacks.onDifficultyChange(diff);
          }
        } else if (type === "start") {
          this.callbacks.onStart?.();
        } else if (type === "pause") {
          this.callbacks.onPause?.();
        } else if (type === "resume") {
          this.callbacks.onResume?.();
        } else if (type === "restart") {
          this.callbacks.onRestart?.();
        } else if (type === "fullscreen" || type === "enter_fullscreen") {
          this.requestFullscreen();
        }
      };
      window.addEventListener("message", this.messageHandler);
      this.postToParent("RIFT_RUNNER_READY", {
        game: "rift-runner",
        difficulty: this.config.hostDifficulty || "medium",
        livesPerLevel: 3,
        totalLevels: 15
      });
    }
    postState(state) {
      this.postToParent("RIFT_RUNNER_STATE", {
        game: "rift-runner",
        screen: state.screen,
        score: state.score,
        lives: state.lives,
        level: state.level,
        world: state.world,
        difficulty: state.difficulty,
        shardsCollected: state.shardsCollected,
        shardsRequired: state.shardsRequired
      });
    }
    postResult(outcome, state) {
      this.postToParent("RIFT_RUNNER_RESULT", {
        game: "rift-runner",
        outcome,
        won: outcome !== "game_over",
        score: state.score,
        level: state.level,
        world: state.world,
        difficulty: state.difficulty,
        livesRemaining: state.lives,
        shardsCollected: state.shardsCollected,
        shardsRequired: state.shardsRequired
      });
    }
    requestFullscreen() {
      try {
        const el = document.documentElement;
        if (el.requestFullscreen && !document.fullscreenElement) {
          el.requestFullscreen().catch(() => {
          });
        }
        this.postToParent("RIFT_RUNNER_FULLSCREEN", { requested: true });
      } catch {
      }
    }
    postToParent(type, payload) {
      if (!this.config.embedded) return;
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type, ...payload }, "*");
        }
      } catch {
      }
    }
    dispose() {
      if (this.messageHandler) {
        window.removeEventListener("message", this.messageHandler);
        this.messageHandler = null;
      }
    }
  };

  // src/storage.ts
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    unlockedLevel: 1,
    highScore: 0,
    bestLevelScores: {},
    difficulty: "medium",
    touchMode: "auto",
    bgmVolume: 0.45,
    sfxVolume: 0.75,
    muted: false
  };
  var SAVE_KEY = "rift_runner_save_v1";
  async function hydrateSave(hostDifficulty) {
    const raw = await loadState(SAVE_KEY, DEFAULT_SAVE);
    const safe = raw && typeof raw === "object" ? raw : {};
    const unlocked = Number.isFinite(safe.unlockedLevel) ? Math.max(1, Math.min(15, Math.floor(safe.unlockedLevel))) : 1;
    const diff = hostDifficulty || (safe.difficulty === "easy" || safe.difficulty === "medium" || safe.difficulty === "hard" ? safe.difficulty : "medium");
    return {
      schemaVersion: 1,
      unlockedLevel: unlocked,
      highScore: Number.isFinite(safe.highScore) ? Math.max(0, safe.highScore) : 0,
      bestLevelScores: safe.bestLevelScores && typeof safe.bestLevelScores === "object" ? { ...safe.bestLevelScores } : {},
      difficulty: diff,
      touchMode: safe.touchMode === "on" || safe.touchMode === "off" || safe.touchMode === "auto" ? safe.touchMode : "auto",
      bgmVolume: Number.isFinite(safe.bgmVolume) ? Math.max(0, Math.min(1, safe.bgmVolume)) : DEFAULT_SAVE.bgmVolume,
      sfxVolume: Number.isFinite(safe.sfxVolume) ? Math.max(0, Math.min(1, safe.sfxVolume)) : DEFAULT_SAVE.sfxVolume,
      muted: Boolean(safe.muted)
    };
  }
  async function persistSave(data) {
    try {
      await saveState(SAVE_KEY, data);
    } catch {
    }
  }
  function bindAutoSave(getSnapshot) {
    return registerAutoSave(() => ({ [SAVE_KEY]: getSnapshot() }), { intervalMs: 12e3 });
  }

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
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
  async function bootstrap() {
    const integration = new WebsiteIntegration();
    const preloadOnly = new URLSearchParams(window.location.search).get("preload") === "1";
    const save = await hydrateSave(integration.config.hostDifficulty);
    const audio = new RiftAudio({
      bgmVolume: save.bgmVolume,
      sfxVolume: save.sfxVolume,
      muted: save.muted
    });
    void audio.preload();
    const unlockGameAudio = () => {
      audio.unlock();
      window.removeEventListener("pointerdown", unlockGameAudio);
      window.removeEventListener("keydown", unlockGameAudio);
    };
    window.addEventListener("pointerdown", unlockGameAudio, { once: true, passive: true });
    window.addEventListener("keydown", unlockGameAudio, { once: true });
    let phaserGame = null;
    const gameScene = new GameScene();
    let sceneReady = false;
    let levelAdvanceTimer = null;
    const ui = new RiftUI({
      onPlayCampaign: () => {
        if (!sceneReady) return;
        audio.unlock();
        gameScene.startCampaign(save.difficulty);
      },
      onStartLevel: (levelId) => {
        if (!sceneReady) return;
        audio.unlock();
        gameScene.startLevel(levelId, save.difficulty);
      },
      onSelectDifficulty: (diff) => {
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
      onBgmVolumeChange: (v) => {
        save.bgmVolume = v;
        audio.setBgmVolume(v);
        void persistSave(save);
      },
      onSfxVolumeChange: (v) => {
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
        audio.playSfx("click");
      }
    });
    ui.initFromSave(save, integration.config.hostDifficulty);
    gameScene.bindHooks({
      audio,
      ui,
      onReady: () => {
        sceneReady = true;
        gameScene.setDifficulty(save.difficulty);
        if (preloadOnly) {
          window.dispatchEvent(new Event("rift-runner-assets-ready"));
          return;
        }
        phaserGame?.resume();
        gameScene.startCampaign(save.difficulty);
        window.dispatchEvent(new Event("rift-runner-scene-ready"));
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
        integration.postResult("level_complete", state);
        if (levelAdvanceTimer !== null) window.clearTimeout(levelAdvanceTimer);
        levelAdvanceTimer = window.setTimeout(() => {
          levelAdvanceTimer = null;
          const current = gameScene.getRuntimeState();
          if (current.screen === "level_complete" && current.level === levelId) {
            gameScene.nextLevel();
          }
        }, 1500);
      },
      onGameOver: (state) => {
        save.highScore = Math.max(save.highScore, state.score);
        void persistSave(save);
        integration.postResult("game_over", state);
      },
      onCampaignVictory: (score, state) => {
        save.unlockedLevel = 15;
        save.highScore = Math.max(save.highScore, score);
        ui.rebuildLevelGrid(save.unlockedLevel);
        void persistSave(save);
        integration.postResult("campaign_victory", state);
      }
    });
    integration.init({
      onDifficultyChange: (diff) => {
        save.difficulty = diff;
        gameScene.setDifficulty(diff);
        ui.setDifficultyVisual(diff);
      },
      onStart: () => {
        if (!sceneReady) {
          window.dispatchEvent(new CustomEvent("rift-runner-start-failed", {
            detail: "The Phaser scene was not ready when the website requested Level 1."
          }));
          return;
        }
        try {
          if (!phaserGame) throw new Error("The Phaser game loop is not available yet.");
          phaserGame.resume();
          audio.unlock();
          gameScene.startCampaign(save.difficulty);
          const state = gameScene.getRuntimeState();
          if (state.screen !== "playing" || state.level !== 1) {
            throw new Error("Level 1 did not enter the playing state after Phaser resumed.");
          }
          window.dispatchEvent(new Event("rift-runner-scene-ready"));
        } catch (error) {
          const detail = error instanceof Error ? error.message : "Level 1 could not be started.";
          window.dispatchEvent(new CustomEvent("rift-runner-start-failed", { detail }));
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
      onRestart: () => gameScene.restartCurrentLevel()
    });
    bindAutoSave(() => ({ ...save }));
    const mount = document.getElementById("canvas-mount");
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: mount,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#090d16",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: "100%",
        height: "100%"
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [gameScene]
    });
    phaserGame = game;
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        return gameScene.getRuntimeState();
      },
      sim(seconds) {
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
      startLevel(levelId, difficulty) {
        if (!sceneReady) return;
        gameScene.startLevel(levelId, difficulty ?? save.difficulty);
      },
      getLevelCount() {
        return 15;
      }
    };
  }
  void bootstrap();
})();