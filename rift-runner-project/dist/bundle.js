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
      this.playerGlowSprite = this.add.sprite(0, 0, "player_sheet", 4).setOrigin(0.5, 0.92).setDepth(21).setTintFill(4382719).setAlpha(0.48);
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
      this.playerGlowSprite.setPosition(this.player.x, this.player.y);
      this.playerGlowSprite.setFrame(4);
      this.playerGlowSprite.setFlipX(false).setScale(0.27).setAlpha(0.48);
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
      this.playerGlowSprite.setPosition(this.player.x, this.player.y + 4);
      this.playerGlowSprite.setFlipX(this.player.facing < 0);
      this.playerGlowSprite.setFrame(this.player.getSpriteFrameIndex());
      this.playerSprite.setPosition(this.player.x, this.player.y + 4);
      this.playerSprite.setFlipX(this.player.facing < 0);
      this.playerSprite.setFrame(this.player.getSpriteFrameIndex());
      const sy = this.player.crouching || this.player.sliding ? 0.185 : 0.24;
      const sx = this.player.sliding ? 0.265 : 0.24;
      this.playerSprite.setScale(sx, sy);
      this.playerGlowSprite.setScale(sx * 1.13, sy * 1.13);
      const invulnerabilityPulse = this.player.invulnTimer > 0 && Math.floor(this.worldClock * 18) % 2 === 0 && !this.player.dead;
      this.playerSprite.setAlpha(1);
      this.playerGlowSprite.setAlpha(this.player.dead ? 0.18 : invulnerabilityPulse ? 0.88 : 0.48);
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
      const showHud = state.screen === "playing" || state.screen === "paused";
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
    const save = await hydrateSave(integration.config.hostDifficulty);
    const audio = new RiftAudio({
      bgmVolume: save.bgmVolume,
      sfxVolume: save.sfxVolume,
      muted: save.muted
    });
    void audio.preload();
    const gameScene = new GameScene();
    let sceneReady = false;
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
      onPause: () => gameScene.pauseGame(),
      onResume: () => gameScene.resumeGame(),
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
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVlXTkdncS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvR2FtZVNjZW5lLnRzIiwgIi4uL3NyYy9sZXZlbHMudHMiLCAiLi4vc3JjL3dvcmxkcy50cyIsICIuLi9zcmMvZW50aXRpZXMvcGxheWVyLnRzIiwgIi4uL3NyYy9lbnRpdGllcy9lbmVtaWVzLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3VpLnRzIiwgIi4uL3NyYy9pbnRlZ3JhdGlvbi50cyIsICIuLi9zcmMvc3RvcmFnZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBHYW1lU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9HYW1lU2NlbmUnO1xuaW1wb3J0IHsgUmlmdEF1ZGlvIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBSaWZ0VUkgfSBmcm9tICcuL3VpJztcbmltcG9ydCB7IFdlYnNpdGVJbnRlZ3JhdGlvbiB9IGZyb20gJy4vaW50ZWdyYXRpb24nO1xuaW1wb3J0IHsgYmluZEF1dG9TYXZlLCBoeWRyYXRlU2F2ZSwgcGVyc2lzdFNhdmUgfSBmcm9tICcuL3N0b3JhZ2UnO1xuaW1wb3J0IHR5cGUgeyBEaWZmaWN1bHR5LCBTYXZlRGF0YSB9IGZyb20gJy4vdHlwZXMnO1xuXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyBhbnkpPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKHRoaXM6IGFueSwgY3R4OiBhbnksIGdvOiBhbnksIGVsOiBhbnkpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IGludGVncmF0aW9uID0gbmV3IFdlYnNpdGVJbnRlZ3JhdGlvbigpO1xuICBjb25zdCBzYXZlOiBTYXZlRGF0YSA9IGF3YWl0IGh5ZHJhdGVTYXZlKGludGVncmF0aW9uLmNvbmZpZy5ob3N0RGlmZmljdWx0eSk7XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgUmlmdEF1ZGlvKHtcbiAgICBiZ21Wb2x1bWU6IHNhdmUuYmdtVm9sdW1lLFxuICAgIHNmeFZvbHVtZTogc2F2ZS5zZnhWb2x1bWUsXG4gICAgbXV0ZWQ6IHNhdmUubXV0ZWQsXG4gIH0pO1xuICB2b2lkIGF1ZGlvLnByZWxvYWQoKTtcblxuICBjb25zdCBnYW1lU2NlbmUgPSBuZXcgR2FtZVNjZW5lKCk7XG4gIGxldCBzY2VuZVJlYWR5ID0gZmFsc2U7XG5cbiAgY29uc3QgdWkgPSBuZXcgUmlmdFVJKHtcbiAgICBvblBsYXlDYW1wYWlnbjogKCkgPT4ge1xuICAgICAgaWYgKCFzY2VuZVJlYWR5KSByZXR1cm47XG4gICAgICBhdWRpby51bmxvY2soKTtcbiAgICAgIGdhbWVTY2VuZS5zdGFydENhbXBhaWduKHNhdmUuZGlmZmljdWx0eSk7XG4gICAgfSxcbiAgICBvblN0YXJ0TGV2ZWw6IChsZXZlbElkOiBudW1iZXIpID0+IHtcbiAgICAgIGlmICghc2NlbmVSZWFkeSkgcmV0dXJuO1xuICAgICAgYXVkaW8udW5sb2NrKCk7XG4gICAgICBnYW1lU2NlbmUuc3RhcnRMZXZlbChsZXZlbElkLCBzYXZlLmRpZmZpY3VsdHkpO1xuICAgIH0sXG4gICAgb25TZWxlY3REaWZmaWN1bHR5OiAoZGlmZjogRGlmZmljdWx0eSkgPT4ge1xuICAgICAgc2F2ZS5kaWZmaWN1bHR5ID0gZGlmZjtcbiAgICAgIGdhbWVTY2VuZS5zZXREaWZmaWN1bHR5KGRpZmYpO1xuICAgICAgdm9pZCBwZXJzaXN0U2F2ZShzYXZlKTtcbiAgICB9LFxuICAgIG9uUGF1c2U6ICgpID0+IGdhbWVTY2VuZS5wYXVzZUdhbWUoKSxcbiAgICBvblJlc3VtZTogKCkgPT4gZ2FtZVNjZW5lLnJlc3VtZUdhbWUoKSxcbiAgICBvblJlc3RhcnQ6ICgpID0+IGdhbWVTY2VuZS5yZXN0YXJ0Q3VycmVudExldmVsKCksXG4gICAgb25OZXh0TGV2ZWw6ICgpID0+IGdhbWVTY2VuZS5uZXh0TGV2ZWwoKSxcbiAgICBvblJldHVybk1lbnU6ICgpID0+IGdhbWVTY2VuZS5yZXR1cm5Ub01lbnUoKSxcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgc2F2ZS5tdXRlZCA9IG11dGVkO1xuICAgICAgdWkudXBkYXRlTXV0ZUljb24obXV0ZWQpO1xuICAgICAgdm9pZCBwZXJzaXN0U2F2ZShzYXZlKTtcbiAgICB9LFxuICAgIG9uQmdtVm9sdW1lQ2hhbmdlOiAodjogbnVtYmVyKSA9PiB7XG4gICAgICBzYXZlLmJnbVZvbHVtZSA9IHY7XG4gICAgICBhdWRpby5zZXRCZ21Wb2x1bWUodik7XG4gICAgICB2b2lkIHBlcnNpc3RTYXZlKHNhdmUpO1xuICAgIH0sXG4gICAgb25TZnhWb2x1bWVDaGFuZ2U6ICh2OiBudW1iZXIpID0+IHtcbiAgICAgIHNhdmUuc2Z4Vm9sdW1lID0gdjtcbiAgICAgIGF1ZGlvLnNldFNmeFZvbHVtZSh2KTtcbiAgICAgIHZvaWQgcGVyc2lzdFNhdmUoc2F2ZSk7XG4gICAgfSxcbiAgICBvblRvdWNoTW9kZUNoYW5nZTogKG1vZGUpID0+IHtcbiAgICAgIHNhdmUudG91Y2hNb2RlID0gbW9kZTtcbiAgICAgIHZvaWQgcGVyc2lzdFNhdmUoc2F2ZSk7XG4gICAgfSxcbiAgICBvblVpQ2xpY2s6ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9jaygpO1xuICAgICAgYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICB9LFxuICB9KTtcblxuICB1aS5pbml0RnJvbVNhdmUoc2F2ZSwgaW50ZWdyYXRpb24uY29uZmlnLmhvc3REaWZmaWN1bHR5KTtcblxuICBnYW1lU2NlbmUuYmluZEhvb2tzKHtcbiAgICBhdWRpbyxcbiAgICB1aSxcbiAgICBvblJlYWR5OiAoKSA9PiB7XG4gICAgICBzY2VuZVJlYWR5ID0gdHJ1ZTtcbiAgICAgIGdhbWVTY2VuZS5zZXREaWZmaWN1bHR5KHNhdmUuZGlmZmljdWx0eSk7XG4gICAgfSxcbiAgICBvblN0YXRlQ2hhbmdlOiAoc3RhdGUpID0+IHtcbiAgICAgIGludGVncmF0aW9uLnBvc3RTdGF0ZShzdGF0ZSk7XG4gICAgfSxcbiAgICBvbkxldmVsQ29tcGxldGU6IChsZXZlbElkLCBzY29yZSwgc3RhdGUpID0+IHtcbiAgICAgIGlmIChsZXZlbElkICsgMSA+IHNhdmUudW5sb2NrZWRMZXZlbCkge1xuICAgICAgICBzYXZlLnVubG9ja2VkTGV2ZWwgPSBNYXRoLm1pbigxNSwgbGV2ZWxJZCArIDEpO1xuICAgICAgICB1aS5yZWJ1aWxkTGV2ZWxHcmlkKHNhdmUudW5sb2NrZWRMZXZlbCk7XG4gICAgICB9XG4gICAgICBzYXZlLmhpZ2hTY29yZSA9IE1hdGgubWF4KHNhdmUuaGlnaFNjb3JlLCBzY29yZSk7XG4gICAgICBzYXZlLmJlc3RMZXZlbFNjb3Jlc1tsZXZlbElkXSA9IE1hdGgubWF4KHNhdmUuYmVzdExldmVsU2NvcmVzW2xldmVsSWRdIHx8IDAsIHNjb3JlKTtcbiAgICAgIHZvaWQgcGVyc2lzdFNhdmUoc2F2ZSk7XG4gICAgICBpbnRlZ3JhdGlvbi5wb3N0UmVzdWx0KCdsZXZlbF9jb21wbGV0ZScsIHN0YXRlKTtcbiAgICB9LFxuICAgIG9uR2FtZU92ZXI6IChzdGF0ZSkgPT4ge1xuICAgICAgc2F2ZS5oaWdoU2NvcmUgPSBNYXRoLm1heChzYXZlLmhpZ2hTY29yZSwgc3RhdGUuc2NvcmUpO1xuICAgICAgdm9pZCBwZXJzaXN0U2F2ZShzYXZlKTtcbiAgICAgIGludGVncmF0aW9uLnBvc3RSZXN1bHQoJ2dhbWVfb3ZlcicsIHN0YXRlKTtcbiAgICB9LFxuICAgIG9uQ2FtcGFpZ25WaWN0b3J5OiAoc2NvcmUsIHN0YXRlKSA9PiB7XG4gICAgICBzYXZlLnVubG9ja2VkTGV2ZWwgPSAxNTtcbiAgICAgIHNhdmUuaGlnaFNjb3JlID0gTWF0aC5tYXgoc2F2ZS5oaWdoU2NvcmUsIHNjb3JlKTtcbiAgICAgIHVpLnJlYnVpbGRMZXZlbEdyaWQoc2F2ZS51bmxvY2tlZExldmVsKTtcbiAgICAgIHZvaWQgcGVyc2lzdFNhdmUoc2F2ZSk7XG4gICAgICBpbnRlZ3JhdGlvbi5wb3N0UmVzdWx0KCdjYW1wYWlnbl92aWN0b3J5Jywgc3RhdGUpO1xuICAgIH0sXG4gIH0pO1xuXG4gIGludGVncmF0aW9uLmluaXQoe1xuICAgIG9uRGlmZmljdWx0eUNoYW5nZTogKGRpZmYpID0+IHtcbiAgICAgIHNhdmUuZGlmZmljdWx0eSA9IGRpZmY7XG4gICAgICBnYW1lU2NlbmUuc2V0RGlmZmljdWx0eShkaWZmKTtcbiAgICAgIHVpLnNldERpZmZpY3VsdHlWaXN1YWwoZGlmZik7XG4gICAgfSxcbiAgICBvblBhdXNlOiAoKSA9PiBnYW1lU2NlbmUucGF1c2VHYW1lKCksXG4gICAgb25SZXN1bWU6ICgpID0+IGdhbWVTY2VuZS5yZXN1bWVHYW1lKCksXG4gICAgb25SZXN0YXJ0OiAoKSA9PiBnYW1lU2NlbmUucmVzdGFydEN1cnJlbnRMZXZlbCgpLFxuICB9KTtcblxuICBiaW5kQXV0b1NhdmUoKCkgPT4gKHsgLi4uc2F2ZSB9KSk7XG5cbiAgY29uc3QgbW91bnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FudmFzLW1vdW50JykhO1xuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6IG1vdW50LFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMDkwZDE2JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiAnMTAwJScsXG4gICAgICBoZWlnaHQ6ICcxMDAlJyxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0LFxuICAgIH0sXG4gICAgc2NlbmU6IFtnYW1lU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gUmVnaXN0ZXIgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHRlc3RpbmcgYW5kIGRlYnVnZ2luZ1xuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gZ2FtZVNjZW5lLmdldFJ1bnRpbWVTdGF0ZSgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBnYW1lU2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lU2NlbmUucGF1c2VHYW1lKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBnYW1lU2NlbmUucmVzdW1lR2FtZSgpO1xuICAgIH0sXG4gICAgc3RhcnRMZXZlbChsZXZlbElkOiBudW1iZXIsIGRpZmZpY3VsdHk/OiBEaWZmaWN1bHR5KSB7XG4gICAgICBpZiAoIXNjZW5lUmVhZHkpIHJldHVybjtcbiAgICAgIGdhbWVTY2VuZS5zdGFydExldmVsKGxldmVsSWQsIGRpZmZpY3VsdHkgPz8gc2F2ZS5kaWZmaWN1bHR5KTtcbiAgICB9LFxuICAgIGdldExldmVsQ291bnQoKSB7XG4gICAgICByZXR1cm4gMTU7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgdHlwZSB7XG4gIERpZmZpY3VsdHksXG4gIEdhbWVSdW50aW1lU3RhdGUsXG4gIEdhbWVTY3JlZW4sXG4gIEhhemFyZERlZixcbiAgTGV2ZWxEZWYsXG4gIFBsYXRmb3JtRGVmLFxuICBXb3JsZElkLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBnZXRMZXZlbEZvckRpZmZpY3VsdHkgfSBmcm9tICcuLi9sZXZlbHMnO1xuaW1wb3J0IHsgV09STERfVEhFTUVTIH0gZnJvbSAnLi4vd29ybGRzJztcbmltcG9ydCB7XG4gIFBMQVlFUl9DUk9VQ0hfSCxcbiAgUExBWUVSX1NUQU5EX0gsXG4gIFBMQVlFUl9TVEFORF9XLFxuICBQbGF5ZXJDb250cm9sbGVyLFxuICBTVFJJQ1RfTUFYX0xJVkVTLFxuICB0eXBlIFBsYXllcklucHV0LFxuICB0eXBlIFJlY3QsXG59IGZyb20gJy4uL2VudGl0aWVzL3BsYXllcic7XG5pbXBvcnQge1xuICBjcmVhdGVCb3NzRW50aXR5LFxuICBjcmVhdGVFbmVteUVudGl0eSxcbiAgZ2V0Qm9zc0hpdGJveCxcbiAgZ2V0RW5lbXlIaXRib3gsXG4gIHVwZGF0ZUJvc3MsXG4gIHVwZGF0ZUVuZW15LFxuICB0eXBlIEJvc3NFbnRpdHksXG4gIHR5cGUgRW5lbXlFbnRpdHksXG4gIHR5cGUgUHJvamVjdGlsZSxcbn0gZnJvbSAnLi4vZW50aXRpZXMvZW5lbWllcyc7XG5pbXBvcnQgdHlwZSB7IFJpZnRBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgUmlmdFVJIH0gZnJvbSAnLi4vdWknO1xuXG5pbnRlcmZhY2UgUnVudGltZVBsYXRmb3JtIHtcbiAgZGVmOiBQbGF0Zm9ybURlZjtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHByZXZYOiBudW1iZXI7XG4gIHByZXZZOiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xuICBjb2xsYXBzZVN0YXRlOiAnc29saWQnIHwgJ3NoYWtpbmcnIHwgJ2ZhbGxlbic7XG4gIGNvbGxhcHNlVGltZXI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFJ1bnRpbWVIYXphcmQge1xuICBkZWY6IEhhemFyZERlZjtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xuICB0aW1lcjogbnVtYmVyO1xuICBhY3RpdmU6IGJvb2xlYW47XG4gIHdhcm5pbmc6IGJvb2xlYW47XG4gIHZ5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIG9yaWdpblg6IG51bWJlcjtcbiAgb3JpZ2luWTogbnVtYmVyO1xuICBlcGhlbWVyYWw/OiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgUnVudGltZVNoYXJkIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGJhc2VZOiBudW1iZXI7XG4gIGNvbGxlY3RlZDogYm9vbGVhbjtcbiAgb3B0aW9uYWw6IGJvb2xlYW47XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xufVxuXG5pbnRlcmZhY2UgUGFydGljbGUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgc2l6ZTogbnVtYmVyO1xuICBjb2xvcjogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFdlYXRoZXJGbGFrZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBzaXplOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2NlbmVIb29rcyB7XG4gIGF1ZGlvOiBSaWZ0QXVkaW87XG4gIHVpOiBSaWZ0VUk7XG4gIG9uU3RhdGVDaGFuZ2U6IChzdGF0ZTogR2FtZVJ1bnRpbWVTdGF0ZSkgPT4gdm9pZDtcbiAgb25MZXZlbENvbXBsZXRlOiAobGV2ZWxJZDogbnVtYmVyLCBzY29yZTogbnVtYmVyLCBzdGF0ZTogR2FtZVJ1bnRpbWVTdGF0ZSkgPT4gdm9pZDtcbiAgb25HYW1lT3ZlcjogKHN0YXRlOiBHYW1lUnVudGltZVN0YXRlKSA9PiB2b2lkO1xuICBvbkNhbXBhaWduVmljdG9yeTogKHNjb3JlOiBudW1iZXIsIHN0YXRlOiBHYW1lUnVudGltZVN0YXRlKSA9PiB2b2lkO1xuICBvblJlYWR5OiAoKSA9PiB2b2lkO1xufVxuXG5mdW5jdGlvbiByZWN0c092ZXJsYXAoYTogUmVjdCwgYjogUmVjdCk6IGJvb2xlYW4ge1xuICByZXR1cm4gYS54IDwgYi54ICsgYi53ICYmIGEueCArIGEudyA+IGIueCAmJiBhLnkgPCBiLnkgKyBiLmggJiYgYS55ICsgYS5oID4gYi55O1xufVxuXG5leHBvcnQgY2xhc3MgR2FtZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBob29rcyE6IFNjZW5lSG9va3M7XG4gIHByaXZhdGUgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBkaWZmaWN1bHR5OiBEaWZmaWN1bHR5ID0gJ21lZGl1bSc7XG4gIHByaXZhdGUgY3VycmVudExldmVsSWQgPSAxO1xuICBwcml2YXRlIGxldmVsRGVmITogTGV2ZWxEZWY7XG4gIHByaXZhdGUgc2NvcmUgPSAwO1xuICBwcml2YXRlIGxldmVsU3RhcnRTY29yZSA9IDA7XG4gIHByaXZhdGUgc2hhcmRzQ29sbGVjdGVkID0gMDtcbiAgcHJpdmF0ZSBwb3J0YWxVbmxvY2tlZCA9IGZhbHNlO1xuICBwcml2YXRlIHdvcmxkQ2xvY2sgPSAwO1xuXG4gIHByaXZhdGUgcGxheWVyID0gbmV3IFBsYXllckNvbnRyb2xsZXIoKTtcbiAgcHJpdmF0ZSBwbGF0Zm9ybXM6IFJ1bnRpbWVQbGF0Zm9ybVtdID0gW107XG4gIHByaXZhdGUgcmlkaW5nUGxhdGZvcm06IFJ1bnRpbWVQbGF0Zm9ybSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGhhemFyZHM6IFJ1bnRpbWVIYXphcmRbXSA9IFtdO1xuICBwcml2YXRlIGVuZW1pZXM6IEVuZW15RW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBwcm9qZWN0aWxlczogUHJvamVjdGlsZVtdID0gW107XG4gIHByaXZhdGUgc2hhcmRzOiBSdW50aW1lU2hhcmRbXSA9IFtdO1xuICBwcml2YXRlIGJvc3M6IEJvc3NFbnRpdHkgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBwYXJ0aWNsZXM6IFBhcnRpY2xlW10gPSBbXTtcbiAgcHJpdmF0ZSB3ZWF0aGVyOiBXZWF0aGVyRmxha2VbXSA9IFtdO1xuXG4gIC8vIFZpc3VhbCBvYmplY3RzXG4gIHByaXZhdGUgYmdUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgd29ybGRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZnhHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2VhdGhlckdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwbGF5ZXJTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIHBvcnRhbFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBlbmVteVNwcml0ZXMgPSBuZXcgTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPigpO1xuICBwcml2YXRlIGJvc3NTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IG51bGwgPSBudWxsO1xuXG4gIC8vIElucHV0IHN0YXRlXG4gIHByaXZhdGUga2V5cyE6IHtcbiAgICBsZWZ0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHJpZ2h0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICB1cDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICB3OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNwYWNlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGRvd246IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgczogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBqOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGY6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZW50ZXI6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZXNjOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuICBwcml2YXRlIHByZXZKdW1wS2V5ID0gZmFsc2U7XG4gIHByaXZhdGUgcHJldkNyb3VjaEtleSA9IGZhbHNlO1xuICBwcml2YXRlIHByZXZBdHRhY2tLZXkgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwb2ludGVyRmlyZVF1ZXVlZCA9IGZhbHNlO1xuICBwcml2YXRlIG11enpsZUZsYXNoVGltZXIgPSAwO1xuICBwcml2YXRlIG5leHRQbGF5ZXJQcm9qSWQgPSAtMTtcbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBibHVySGFuZGxlcjogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdmlzaWJpbGl0eUhhbmRsZXI6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRlYXRoU2VxdWVuY2VUaW1lciA9IDA7XG4gIHByaXZhdGUgdmljdG9yeVNlcXVlbmNlVGltZXIgPSAwO1xuICBwcml2YXRlIHNoYWtlVGltZXIgPSAwO1xuICBwcml2YXRlIHNoYWtlSW50ZW5zaXR5ID0gMDtcbiAgcHJpdmF0ZSBsYXN0SHVkU3luYyA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdHYW1lU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRIb29rcyhob29rczogU2NlbmVIb29rcyk6IHZvaWQge1xuICAgIHRoaXMuaG9va3MgPSBob29rcztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYmdfd29ybGQxJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9iZ193b3JsZDEucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ193b3JsZDInLCAnYXNzZXRzL2JhY2tncm91bmRzL2JnX3dvcmxkMi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX3dvcmxkMycsICdhc3NldHMvYmFja2dyb3VuZHMvYmdfd29ybGQzLnBuZycpO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgncGxheWVyX3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL3BsYXllcl9zaGVldF80eDQucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VuZW15X3BhdHJvbCcsICdhc3NldHMvc3ByaXRlcy9lbmVteV9wYXRyb2wucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdlbmVteV9mbHllcicsICdhc3NldHMvc3ByaXRlcy9lbmVteV9mbHllci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VuZW15X21lY2gnLCAnYXNzZXRzL3Nwcml0ZXMvZW5lbXlfbWVjaC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VuZW15X2d1bm5lcicsICdhc3NldHMvc3ByaXRlcy9lbmVteV9ndW5uZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdlbmVteV9ib3NzJywgJ2Fzc2V0cy9zcHJpdGVzL2VuZW15X2Jvc3MucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyaWZ0X3NoYXJkJywgJ2Fzc2V0cy9zcHJpdGVzL3JpZnRfc2hhcmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyaWZ0X3BvcnRhbCcsICdhc3NldHMvc3ByaXRlcy9yaWZ0X3BvcnRhbC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gQmFja2dyb3VuZCBwYXJhbGxheCB0aWxlIHNwcml0ZVxuICAgIHRoaXMuYmdUaWxlID0gdGhpcy5hZGQudGlsZVNwcml0ZSgwLCAwLCB0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCwgJ2JnX3dvcmxkMScpO1xuICAgIHRoaXMuYmdUaWxlLnNldE9yaWdpbigwLCAwKS5zZXRTY3JvbGxGYWN0b3IoMCkuc2V0RGVwdGgoMCk7XG5cbiAgICB0aGlzLndvcmxkR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxMCk7XG4gICAgdGhpcy5wb3J0YWxTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncmlmdF9wb3J0YWwnKS5zZXRPcmlnaW4oMC41LCAxKS5zZXREZXB0aCgxNCk7XG4gICAgdGhpcy5wbGF5ZXJTcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUoMCwgMCwgJ3BsYXllcl9zaGVldCcsIDQpLnNldE9yaWdpbigwLjUsIDAuOTIpLnNldERlcHRoKDIyKTtcbiAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRTY2FsZSgwLjIxKTtcblxuICAgIHRoaXMuZnhHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMwKTtcbiAgICB0aGlzLndlYXRoZXJHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDM1KS5zZXRTY3JvbGxGYWN0b3IoMCk7XG5cbiAgICAvLyBLZXlib2FyZCBiaW5kaW5nc1xuICAgIGNvbnN0IGtiID0gdGhpcy5pbnB1dC5rZXlib2FyZCE7XG4gICAgdGhpcy5rZXlzID0ge1xuICAgICAgbGVmdDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5MRUZUKSxcbiAgICAgIHJpZ2h0OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlJJR0hUKSxcbiAgICAgIGE6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQSksXG4gICAgICBkOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkQpLFxuICAgICAgdXA6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVVApLFxuICAgICAgdzoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5XKSxcbiAgICAgIHNwYWNlOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFKSxcbiAgICAgIGRvd246IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRE9XTiksXG4gICAgICBzOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlMpLFxuICAgICAgajoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5KKSxcbiAgICAgIGY6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRiksXG4gICAgICBlbnRlcjoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5FTlRFUiksXG4gICAgICBlc2M6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRVNDKSxcbiAgICB9O1xuXG4gICAga2Iub24oJ2tleWRvd24tRVNDJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5wYXVzZUdhbWUoKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdwYXVzZWQnKSB7XG4gICAgICAgIHRoaXMucmVzdW1lR2FtZSgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gTGVmdCBtb3VzZSBjbGljayBvbiBnYW1lIGNhbnZhcyBmaXJlcyB0aGUgZW5lcmd5IGJsYXN0ZXIgd2hlbiBwbGF5aW5nXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMuaG9va3M/LmF1ZGlvLnVubG9jaygpO1xuICAgICAgaWYgKFxuICAgICAgICB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICAgICFwb2ludGVyLndhc1RvdWNoICYmXG4gICAgICAgIHBvaW50ZXIuYnV0dG9uID09PSAwICYmXG4gICAgICAgICghcG9pbnRlci5ldmVudCB8fCBwb2ludGVyLmV2ZW50LnRhcmdldCA9PT0gdGhpcy5nYW1lLmNhbnZhcylcbiAgICAgICkge1xuICAgICAgICB0aGlzLnBvaW50ZXJGaXJlUXVldWVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIENsZWFyIGFsbCBoZWxkIGlucHV0cyBpZiB0aGUgd2luZG93L3RhYiBsb3NlcyBmb2N1cyBzbyBrZXlzIG5ldmVyIHN0aWNrXG4gICAgdGhpcy5ibHVySGFuZGxlciA9ICgpID0+IHRoaXMucmVzZXRBbGxJbnB1dHMoKTtcbiAgICB0aGlzLnZpc2liaWxpdHlIYW5kbGVyID0gKCkgPT4ge1xuICAgICAgaWYgKGRvY3VtZW50LmhpZGRlbikge1xuICAgICAgICB0aGlzLnJlc2V0QWxsSW5wdXRzKCk7XG4gICAgICB9XG4gICAgfTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignYmx1cicsIHRoaXMuYmx1ckhhbmRsZXIpO1xuICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3Zpc2liaWxpdHljaGFuZ2UnLCB0aGlzLnZpc2liaWxpdHlIYW5kbGVyKTtcbiAgICB0aGlzLmdhbWUuZXZlbnRzLm9uKFBoYXNlci5Db3JlLkV2ZW50cy5CTFVSLCB0aGlzLmJsdXJIYW5kbGVyKTtcblxuICAgIC8vIFJlc3BvbnNpdmUgY2FtZXJhICYgdmlld3BvcnQgbGF5b3V0XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy5hcHBseVZpZXdwb3J0TGF5b3V0KCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICAgIHRoaXMucmVzaXplSGFuZGxlciA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5ibHVySGFuZGxlcikge1xuICAgICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignYmx1cicsIHRoaXMuYmx1ckhhbmRsZXIpO1xuICAgICAgICB0aGlzLmdhbWUuZXZlbnRzLm9mZihQaGFzZXIuQ29yZS5FdmVudHMuQkxVUiwgdGhpcy5ibHVySGFuZGxlcik7XG4gICAgICAgIHRoaXMuYmx1ckhhbmRsZXIgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMudmlzaWJpbGl0eUhhbmRsZXIpIHtcbiAgICAgICAgZG9jdW1lbnQucmVtb3ZlRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsIHRoaXMudmlzaWJpbGl0eUhhbmRsZXIpO1xuICAgICAgICB0aGlzLnZpc2liaWxpdHlIYW5kbGVyID0gbnVsbDtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIExvYWQgTGV2ZWwgMSBhcyBsaXZlIGFuaW1hdGVkIGJhY2tkcm9wIGJlaGluZCBUaXRsZSBTY3JlZW5cbiAgICB0aGlzLmxvYWRMZXZlbCgxLCB0aGlzLmRpZmZpY3VsdHksIHRydWUpO1xuICAgIHRoaXMuYXBwbHlWaWV3cG9ydExheW91dCgpO1xuICAgIHRoaXMuaG9va3M/Lm9uUmVhZHkoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVzZXRBbGxJbnB1dHMoKTogdm9pZCB7XG4gICAgdGhpcy5pbnB1dD8ua2V5Ym9hcmQ/LnJlc2V0S2V5cygpO1xuICAgIHRoaXMucG9pbnRlckZpcmVRdWV1ZWQgPSBmYWxzZTtcbiAgICB0aGlzLnByZXZKdW1wS2V5ID0gZmFsc2U7XG4gICAgdGhpcy5wcmV2Q3JvdWNoS2V5ID0gZmFsc2U7XG4gICAgdGhpcy5wcmV2QXR0YWNrS2V5ID0gZmFsc2U7XG4gICAgdGhpcy5ob29rcz8udWkuY2xlYXJUb3VjaFN0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0RGlmZmljdWx0eShkaWZmOiBEaWZmaWN1bHR5KTogdm9pZCB7XG4gICAgdGhpcy5kaWZmaWN1bHR5ID0gZGlmZjtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydENhbXBhaWduKGRpZmZpY3VsdHk6IERpZmZpY3VsdHkpOiB2b2lkIHtcbiAgICB0aGlzLmRpZmZpY3VsdHkgPSBkaWZmaWN1bHR5O1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuc3RhcnRMZXZlbCgxLCBkaWZmaWN1bHR5KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydExldmVsKGxldmVsSWQ6IG51bWJlciwgZGlmZmljdWx0eT86IERpZmZpY3VsdHkpOiB2b2lkIHtcbiAgICBpZiAoZGlmZmljdWx0eSkgdGhpcy5kaWZmaWN1bHR5ID0gZGlmZmljdWx0eTtcbiAgICB0aGlzLmxldmVsU3RhcnRTY29yZSA9IGxldmVsSWQgPT09IDEgPyAwIDogdGhpcy5zY29yZTtcbiAgICB0aGlzLmxvYWRMZXZlbChsZXZlbElkLCB0aGlzLmRpZmZpY3VsdHksIGZhbHNlKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlXb3JsZEJnbSh0aGlzLmxldmVsRGVmLndvcmxkKTtcbiAgICBpZiAodGhpcy5sZXZlbERlZi50aXApIHtcbiAgICAgIHRoaXMuaG9va3MudWkuc2hvd0Jhbm5lcih0aGlzLmxldmVsRGVmLnRpcCwgZmFsc2UsIDQwMDApO1xuICAgIH1cbiAgICB0aGlzLnN5bmNVSSh0cnVlKTtcbiAgICB0aGlzLmhvb2tzLm9uU3RhdGVDaGFuZ2UodGhpcy5nZXRSdW50aW1lU3RhdGUoKSk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEN1cnJlbnRMZXZlbCgpOiB2b2lkIHtcbiAgICB0aGlzLnNjb3JlID0gdGhpcy5sZXZlbFN0YXJ0U2NvcmU7XG4gICAgdGhpcy5zdGFydExldmVsKHRoaXMuY3VycmVudExldmVsSWQsIHRoaXMuZGlmZmljdWx0eSk7XG4gIH1cblxuICBwdWJsaWMgbmV4dExldmVsKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmN1cnJlbnRMZXZlbElkIDwgMTUpIHtcbiAgICAgIHRoaXMuc3RhcnRMZXZlbCh0aGlzLmN1cnJlbnRMZXZlbElkICsgMSwgdGhpcy5kaWZmaWN1bHR5KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5yZXR1cm5Ub01lbnUoKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGF1c2VHYW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zY3JlZW4gPSAncGF1c2VkJztcbiAgICB0aGlzLnJlc2V0QWxsSW5wdXRzKCk7XG4gICAgdGhpcy5zeW5jVUkodHJ1ZSk7XG4gICAgdGhpcy5ob29rcy5vblN0YXRlQ2hhbmdlKHRoaXMuZ2V0UnVudGltZVN0YXRlKCkpO1xuICB9XG5cbiAgcHVibGljIHJlc3VtZUdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGF1c2VkJykgcmV0dXJuO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc3luY1VJKHRydWUpO1xuICAgIHRoaXMuaG9va3Mub25TdGF0ZUNoYW5nZSh0aGlzLmdldFJ1bnRpbWVTdGF0ZSgpKTtcbiAgfVxuXG4gIHB1YmxpYyByZXR1cm5Ub01lbnUoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAndGl0bGUnO1xuICAgIHRoaXMucmVzZXRBbGxJbnB1dHMoKTtcbiAgICB0aGlzLmhvb2tzLmF1ZGlvLnN0b3BCZ20oKTtcbiAgICB0aGlzLmxvYWRMZXZlbCh0aGlzLmN1cnJlbnRMZXZlbElkLCB0aGlzLmRpZmZpY3VsdHksIHRydWUpO1xuICAgIHRoaXMuc3luY1VJKHRydWUpO1xuICAgIHRoaXMuaG9va3Mub25TdGF0ZUNoYW5nZSh0aGlzLmdldFJ1bnRpbWVTdGF0ZSgpKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSdW50aW1lU3RhdGUoKTogR2FtZVJ1bnRpbWVTdGF0ZSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIGxpdmVzOiB0aGlzLnBsYXllci5saXZlcyxcbiAgICAgIG1heExpdmVzOiBTVFJJQ1RfTUFYX0xJVkVTLFxuICAgICAgbGV2ZWw6IHRoaXMuY3VycmVudExldmVsSWQsXG4gICAgICB3b3JsZDogdGhpcy5sZXZlbERlZiA/IHRoaXMubGV2ZWxEZWYud29ybGQgOiAxLFxuICAgICAgZGlmZmljdWx0eTogdGhpcy5kaWZmaWN1bHR5LFxuICAgICAgc2hhcmRzQ29sbGVjdGVkOiB0aGlzLnNoYXJkc0NvbGxlY3RlZCxcbiAgICAgIHNoYXJkc1JlcXVpcmVkOiB0aGlzLmxldmVsRGVmID8gdGhpcy5sZXZlbERlZi5yZXF1aXJlZFNoYXJkcyA6IDMsXG4gICAgICBwb3J0YWxVbmxvY2tlZDogdGhpcy5wb3J0YWxVbmxvY2tlZCxcbiAgICAgIGJvc3NBY3RpdmU6IEJvb2xlYW4odGhpcy5ib3NzICYmIHRoaXMuYm9zcy5hY3RpdmUgJiYgdGhpcy5ib3NzLnN0YXRlICE9PSAnZGVmZWF0ZWQnKSxcbiAgICAgIGJvc3NIcDogdGhpcy5ib3NzID8gTWF0aC5tYXgoMCwgdGhpcy5ib3NzLmhwKSA6IDAsXG4gICAgICBib3NzTWF4SHA6IHRoaXMuYm9zcyA/IHRoaXMuYm9zcy5tYXhIcCA6IDAsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgeDogTWF0aC5yb3VuZCh0aGlzLnBsYXllci54KSxcbiAgICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLnBsYXllci55KSxcbiAgICAgICAgdng6IE1hdGgucm91bmQodGhpcy5wbGF5ZXIudngpLFxuICAgICAgICB2eTogTWF0aC5yb3VuZCh0aGlzLnBsYXllci52eSksXG4gICAgICAgIHN0YXRlOiB0aGlzLnBsYXllci5zdGF0ZSxcbiAgICAgICAgZ3JvdW5kZWQ6IHRoaXMucGxheWVyLmdyb3VuZGVkLFxuICAgICAgICBjcm91Y2hpbmc6IHRoaXMucGxheWVyLmNyb3VjaGluZyxcbiAgICAgICAgc2xpZGluZzogdGhpcy5wbGF5ZXIuc2xpZGluZyxcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgbG9hZExldmVsKGxldmVsSWQ6IG51bWJlciwgZGlmZmljdWx0eTogRGlmZmljdWx0eSwgaXNUaXRsZVByZXZpZXc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0QWxsSW5wdXRzKCk7XG4gICAgdGhpcy5jdXJyZW50TGV2ZWxJZCA9IE1hdGgubWF4KDEsIE1hdGgubWluKDE1LCBsZXZlbElkKSk7XG4gICAgdGhpcy5sZXZlbERlZiA9IGdldExldmVsRm9yRGlmZmljdWx0eSh0aGlzLmN1cnJlbnRMZXZlbElkLCBkaWZmaWN1bHR5KTtcbiAgICBjb25zdCB0aGVtZSA9IFdPUkxEX1RIRU1FU1t0aGlzLmxldmVsRGVmLndvcmxkXTtcblxuICAgIC8vIENsZWFudXAgcHJldmlvdXMgc3ByaXRlc1xuICAgIHRoaXMuc2hhcmRzLmZvckVhY2goKHMpID0+IHMuc3ByaXRlLmRlc3Ryb3koKSk7XG4gICAgdGhpcy5zaGFyZHMgPSBbXTtcbiAgICB0aGlzLmVuZW15U3ByaXRlcy5mb3JFYWNoKChzcCkgPT4gc3AuZGVzdHJveSgpKTtcbiAgICB0aGlzLmVuZW15U3ByaXRlcy5jbGVhcigpO1xuICAgIGlmICh0aGlzLmJvc3NTcHJpdGUpIHtcbiAgICAgIHRoaXMuYm9zc1Nwcml0ZS5kZXN0cm95KCk7XG4gICAgICB0aGlzLmJvc3NTcHJpdGUgPSBudWxsO1xuICAgIH1cblxuICAgIHRoaXMuYmdUaWxlLnNldFRleHR1cmUodGhlbWUuYmdLZXkpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcih0aGVtZS5za3lUb3ApO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCB0aGlzLmxldmVsRGVmLndpZHRoLCB0aGlzLmxldmVsRGVmLmhlaWdodCk7XG5cbiAgICAvLyBCdWlsZCBydW50aW1lIHBsYXRmb3Jtc1xuICAgIHRoaXMucGxhdGZvcm1zID0gdGhpcy5sZXZlbERlZi5wbGF0Zm9ybXMubWFwKChkZWYsIGlkeCkgPT4gKHtcbiAgICAgIGRlZixcbiAgICAgIHg6IGRlZi54LFxuICAgICAgeTogZGVmLnksXG4gICAgICBwcmV2WDogZGVmLngsXG4gICAgICBwcmV2WTogZGVmLnksXG4gICAgICB3OiBkZWYudyxcbiAgICAgIGg6IGRlZi5oLFxuICAgICAgcGhhc2U6IGlkeCAqIDAuOSxcbiAgICAgIGNvbGxhcHNlU3RhdGU6ICdzb2xpZCcsXG4gICAgICBjb2xsYXBzZVRpbWVyOiAwLFxuICAgIH0pKTtcblxuICAgIC8vIEJ1aWxkIHJ1bnRpbWUgaGF6YXJkc1xuICAgIHRoaXMuaGF6YXJkcyA9IHRoaXMubGV2ZWxEZWYuaGF6YXJkcy5tYXAoKGRlZiwgaWR4KSA9PiAoe1xuICAgICAgZGVmLFxuICAgICAgeDogZGVmLngsXG4gICAgICB5OiBkZWYueSxcbiAgICAgIHc6IGRlZi53LFxuICAgICAgaDogZGVmLmgsXG4gICAgICB0aW1lcjogKGRlZi5pbnRlcnZhbCA/PyAzLjApICogKDAuNCArIChpZHggJSAzKSAqIDAuMiksXG4gICAgICBhY3RpdmU6IGRlZi5raW5kID09PSAnc3Bpa2VzJyB8fCBkZWYua2luZCA9PT0gJ2xhdmEnIHx8IGRlZi5raW5kID09PSAnYmFycmllcicsXG4gICAgICB3YXJuaW5nOiBmYWxzZSxcbiAgICAgIHZ4OiAwLFxuICAgICAgdnk6IDAsXG4gICAgICBvcmlnaW5YOiBkZWYueCxcbiAgICAgIG9yaWdpblk6IGRlZi55LFxuICAgIH0pKTtcblxuICAgIC8vIEJ1aWxkIHNoYXJkc1xuICAgIHRoaXMuc2hhcmRzQ29sbGVjdGVkID0gMDtcbiAgICB0aGlzLnBvcnRhbFVubG9ja2VkID0gZmFsc2U7XG4gICAgdGhpcy5zaGFyZHMgPSB0aGlzLmxldmVsRGVmLnNoYXJkcy5tYXAoKHMpID0+IHtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKHMueCwgcy55LCAncmlmdF9zaGFyZCcpLnNldERlcHRoKDE2KS5zZXRTY2FsZSgwLjE3KTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHg6IHMueCxcbiAgICAgICAgeTogcy55LFxuICAgICAgICBiYXNlWTogcy55LFxuICAgICAgICBjb2xsZWN0ZWQ6IGZhbHNlLFxuICAgICAgICBvcHRpb25hbDogQm9vbGVhbihzLm9wdGlvbmFsKSxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgfTtcbiAgICB9KTtcblxuICAgIC8vIFBvcnRhbFxuICAgIHRoaXMucG9ydGFsU3ByaXRlLnNldFBvc2l0aW9uKHRoaXMubGV2ZWxEZWYucG9ydGFsLngsIHRoaXMubGV2ZWxEZWYucG9ydGFsLnkgKyA0KTtcbiAgICB0aGlzLnBvcnRhbFNwcml0ZS5zZXRTY2FsZSgwLjQyKTtcbiAgICB0aGlzLnBvcnRhbFNwcml0ZS5zZXRBbHBoYSgwLjQ4KTtcblxuICAgIC8vIEJ1aWxkIGVuZW1pZXNcbiAgICB0aGlzLmVuZW1pZXMgPSB0aGlzLmxldmVsRGVmLmVuZW1pZXMubWFwKChlZCkgPT4ge1xuICAgICAgY29uc3QgZW50ID0gY3JlYXRlRW5lbXlFbnRpdHkoZWQsIHRoaXMubGV2ZWxEZWYud29ybGQsIGRpZmZpY3VsdHkpO1xuICAgICAgY29uc3QgdGV4S2V5ID0gdGhpcy5nZXRFbmVteVRleHR1cmVLZXkoZW50KTtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGQuaW1hZ2UoZW50LngsIGVudC55LCB0ZXhLZXkpLnNldERlcHRoKDIwKTtcbiAgICAgIGlmIChlbnQudHlwZSA9PT0gJ2ZseWVyJykge1xuICAgICAgICBzcC5zZXRPcmlnaW4oMC41LCAwLjUpLnNldFNjYWxlKDAuMjEpO1xuICAgICAgfSBlbHNlIGlmIChlbnQudHlwZSA9PT0gJ2FybW9yZWQnKSB7XG4gICAgICAgIHNwLnNldE9yaWdpbigwLjUsIDAuOTQpLnNldFNjYWxlKDAuMjYpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc3Auc2V0T3JpZ2luKDAuNSwgMC45NSkuc2V0U2NhbGUoMC4yMyk7XG4gICAgICB9XG4gICAgICB0aGlzLmVuZW15U3ByaXRlcy5zZXQoZW50LmlkLCBzcCk7XG4gICAgICByZXR1cm4gZW50O1xuICAgIH0pO1xuXG4gICAgLy8gQnVpbGQgQm9zcyBpZiBwcmVzZW50XG4gICAgaWYgKHRoaXMubGV2ZWxEZWYuYm9zcykge1xuICAgICAgdGhpcy5ib3NzID0gY3JlYXRlQm9zc0VudGl0eSh0aGlzLmxldmVsRGVmLmJvc3MpO1xuICAgICAgdGhpcy5ib3NzU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHRoaXMuYm9zcy54LCB0aGlzLmJvc3MueSwgJ2VuZW15X2Jvc3MnKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC45NClcbiAgICAgICAgLnNldERlcHRoKDIxKVxuICAgICAgICAuc2V0U2NhbGUoMC40Mik7XG4gICAgICBpZiAodGhpcy5ib3NzLmRlZi5pZCA9PT0gJ3dpbGRzX2d1YXJkaWFuJykge1xuICAgICAgICB0aGlzLmJvc3NTcHJpdGUuc2V0VGludCgweDllZThhNik7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuYm9zcy5kZWYuaWQgPT09ICdhYnlzc19kcmVhZG5vdWdodCcpIHtcbiAgICAgICAgdGhpcy5ib3NzU3ByaXRlLnNldFRpbnQoMHhmZmEwN2EpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5ib3NzU3ByaXRlLmNsZWFyVGludCgpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJvc3MgPSBudWxsO1xuICAgIH1cblxuICAgIHRoaXMucHJvamVjdGlsZXMgPSBbXTtcbiAgICB0aGlzLnBhcnRpY2xlcyA9IFtdO1xuICAgIHRoaXMuZGVhdGhTZXF1ZW5jZVRpbWVyID0gMDtcbiAgICB0aGlzLnZpY3RvcnlTZXF1ZW5jZVRpbWVyID0gMDtcbiAgICB0aGlzLndvcmxkQ2xvY2sgPSAwO1xuXG4gICAgLy8gUmVzZXQgcGxheWVyIHdpdGggc3RyaWN0IDMgbGl2ZXNcbiAgICB0aGlzLnJpZGluZ1BsYXRmb3JtID0gbnVsbDtcbiAgICB0aGlzLnBsYXllci5yZXNldCh0aGlzLmxldmVsRGVmLnNwYXduLngsIHRoaXMubGV2ZWxEZWYuc3Bhd24ueSwgZmFsc2UpO1xuICAgIHRoaXMucGxheWVyU3ByaXRlLnNldFBvc2l0aW9uKHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnkpO1xuICAgIHRoaXMucGxheWVyU3ByaXRlLnNldEZyYW1lKDQpO1xuICAgIHRoaXMucGxheWVyU3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuXG4gICAgLy8gSW5pdCB3ZWF0aGVyIHBhcnRpY2xlc1xuICAgIHRoaXMuaW5pdFdlYXRoZXIodGhpcy5sZXZlbERlZi53b3JsZCk7XG5cbiAgICAvLyBDZW50ZXIgY2FtZXJhXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWCA9IE1hdGgubWF4KDAsIHRoaXMucGxheWVyLnggLSB0aGlzLnNjYWxlLndpZHRoICogMC4zKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZID0gMDtcblxuICAgIGlmIChpc1RpdGxlUHJldmlldykge1xuICAgICAgdGhpcy5zY3JlZW4gPSAndGl0bGUnO1xuICAgIH1cbiAgICB0aGlzLmFwcGx5Vmlld3BvcnRMYXlvdXQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0RW5lbXlUZXh0dXJlS2V5KGU6IEVuZW15RW50aXR5KTogc3RyaW5nIHtcbiAgICBpZiAoZS50eXBlID09PSAnZmx5ZXInKSByZXR1cm4gJ2VuZW15X2ZseWVyJztcbiAgICBpZiAoZS50eXBlID09PSAnZ3VubmVyJykgcmV0dXJuICdlbmVteV9ndW5uZXInO1xuICAgIGlmIChlLnR5cGUgPT09ICdzaG9vdGVyJykgcmV0dXJuICdlbmVteV9tZWNoJztcbiAgICBpZiAoZS50eXBlID09PSAnYXJtb3JlZCcpIHJldHVybiAnZW5lbXlfbWVjaCc7XG4gICAgaWYgKGUud29ybGQgPT09IDIpIHJldHVybiAnZW5lbXlfbWVjaCc7XG4gICAgcmV0dXJuICdlbmVteV9wYXRyb2wnO1xuICB9XG5cbiAgcHJpdmF0ZSBpbml0V2VhdGhlcih3b3JsZDogV29ybGRJZCk6IHZvaWQge1xuICAgIGNvbnN0IGNvdW50ID0gd29ybGQgPT09IDMgPyA2NSA6IDMwO1xuICAgIGNvbnN0IHcgPSBNYXRoLm1heCg4MDAsIHRoaXMuc2NhbGUud2lkdGgpO1xuICAgIGNvbnN0IGggPSBNYXRoLm1heCg0NTAsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLndlYXRoZXIgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIHRoaXMud2VhdGhlci5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIHcsXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiBoLFxuICAgICAgICB2eDogd29ybGQgPT09IDMgPyAtKDkwICsgTWF0aC5yYW5kb20oKSAqIDEyMCkgOiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyOCxcbiAgICAgICAgdnk6IHdvcmxkID09PSAzID8gNzUgKyBNYXRoLnJhbmRvbSgpICogOTUgOiB3b3JsZCA9PT0gMiA/IC0oMzUgKyBNYXRoLnJhbmRvbSgpICogNDUpIDogMTQgKyBNYXRoLnJhbmRvbSgpICogMjIsXG4gICAgICAgIHNpemU6IHdvcmxkID09PSAzID8gMiArIE1hdGgucmFuZG9tKCkgKiAyLjUgOiAyICsgTWF0aC5yYW5kb20oKSAqIDIsXG4gICAgICAgIGFscGhhOiAwLjM1ICsgTWF0aC5yYW5kb20oKSAqIDAuNSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlWaWV3cG9ydExheW91dCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmdUaWxlIHx8ICF0aGlzLmNhbWVyYXM/Lm1haW4pIHJldHVybjtcbiAgICBjb25zdCB2dyA9IE1hdGgubWF4KDMyMCwgdGhpcy5zY2FsZS53aWR0aCk7XG4gICAgY29uc3QgdmggPSBNYXRoLm1heCgyNDAsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcblxuICAgIC8vIENvbXB1dGUgY2FtZXJhIHpvb20gc28gdmVydGljYWwgd29ybGQgaGVpZ2h0ICh+NjgwcHgpIGZyYW1lcyBuaWNlbHkgb24gYm90aCBkZXNrdG9wICYgbGFuZHNjYXBlIHBob25lc1xuICAgIGNvbnN0IHRhcmdldFpvb20gPSBNYXRoLm1heCgwLjYyLCBNYXRoLm1pbigxLjI1LCB2aCAvIDYyMCkpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFpvb20odGFyZ2V0Wm9vbSk7XG5cbiAgICAvLyBDb21wZW5zYXRlIHNjcm9sbEZhY3RvcigwKSBUaWxlU3ByaXRlIGZvciBjYW1lcmEgem9vbSBzbyBiYWNrZ3JvdW5kIGFsd2F5cyBmaWxscyAxMDAlIGVkZ2UtdG8tZWRnZVxuICAgIGNvbnN0IGNvdmVyVyA9IE1hdGguY2VpbCh2dyAvIHRhcmdldFpvb20pICsgMTI7XG4gICAgY29uc3QgY292ZXJIID0gTWF0aC5jZWlsKHZoIC8gdGFyZ2V0Wm9vbSkgKyAxMjtcbiAgICB0aGlzLmJnVGlsZS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIHRoaXMuYmdUaWxlLnNldFBvc2l0aW9uKHZ3IC8gMiwgdmggLyAyKTtcbiAgICB0aGlzLmJnVGlsZS5zZXRTaXplKGNvdmVyVywgY292ZXJIKTtcbiAgICBjb25zdCBiZ1NjYWxlID0gY292ZXJIIC8gMTAyNDtcbiAgICB0aGlzLmJnVGlsZS5zZXRUaWxlU2NhbGUoYmdTY2FsZSwgYmdTY2FsZSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhTXM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgTWF0aC5tYXgoMC4wMDEsIGRlbHRhTXMgLyAxMDAwKSk7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMud29ybGRDbG9jayArPSBkdDtcblxuICAgIC8vIEdlbnRsZSBhbmltYXRlZCB0aXRsZSBiYWNrZ3JvdW5kXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLmJnVGlsZS50aWxlUG9zaXRpb25YICs9IGR0ICogMTg7XG4gICAgICB0aGlzLnVwZGF0ZVdlYXRoZXIoZHQpO1xuICAgICAgdGhpcy5yZW5kZXJXb3JsZCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnJlbmRlcldvcmxkKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gSGFuZGxlIHZpY3Rvcnkgb3IgZGVhdGggc2hvcnQgY2luZW1hdGljIHNlcXVlbmNlXG4gICAgaWYgKHRoaXMudmljdG9yeVNlcXVlbmNlVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnZpY3RvcnlTZXF1ZW5jZVRpbWVyIC09IGR0O1xuICAgICAgdGhpcy51cGRhdGVQYXJ0aWNsZXMoZHQpO1xuICAgICAgdGhpcy51cGRhdGVXZWF0aGVyKGR0KTtcbiAgICAgIHRoaXMucmVuZGVyV29ybGQoKTtcbiAgICAgIGlmICh0aGlzLnZpY3RvcnlTZXF1ZW5jZVRpbWVyIDw9IDApIHtcbiAgICAgICAgaWYgKHRoaXMuY3VycmVudExldmVsSWQgPj0gMTUpIHtcbiAgICAgICAgICB0aGlzLnNjcmVlbiA9ICdjYW1wYWlnbl92aWN0b3J5JztcbiAgICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3ZpY3RvcnknKTtcbiAgICAgICAgICB0aGlzLnN5bmNVSSh0cnVlKTtcbiAgICAgICAgICB0aGlzLmhvb2tzLm9uQ2FtcGFpZ25WaWN0b3J5KHRoaXMuc2NvcmUsIHRoaXMuZ2V0UnVudGltZVN0YXRlKCkpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc2NyZWVuID0gJ2xldmVsX2NvbXBsZXRlJztcbiAgICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3ZpY3RvcnknKTtcbiAgICAgICAgICB0aGlzLnN5bmNVSSh0cnVlKTtcbiAgICAgICAgICB0aGlzLmhvb2tzLm9uTGV2ZWxDb21wbGV0ZSh0aGlzLmN1cnJlbnRMZXZlbElkLCB0aGlzLnNjb3JlLCB0aGlzLmdldFJ1bnRpbWVTdGF0ZSgpKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmRlYXRoU2VxdWVuY2VUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuZGVhdGhTZXF1ZW5jZVRpbWVyIC09IGR0O1xuICAgICAgdGhpcy51cGRhdGVQYXJ0aWNsZXMoZHQpO1xuICAgICAgdGhpcy51cGRhdGVXZWF0aGVyKGR0KTtcbiAgICAgIHRoaXMucmVuZGVyV29ybGQoKTtcbiAgICAgIGlmICh0aGlzLmRlYXRoU2VxdWVuY2VUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdGhpcy5zeW5jVUkodHJ1ZSk7XG4gICAgICAgIHRoaXMuaG9va3Mub25HYW1lT3Zlcih0aGlzLmdldFJ1bnRpbWVTdGF0ZSgpKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAxLiBVcGRhdGUgcGxhdGZvcm1zIChtb3ZpbmcgKyBjb2xsYXBzaW5nKVxuICAgIHRoaXMudXBkYXRlUGxhdGZvcm1zKGR0KTtcblxuICAgIC8vIDIuIEdhdGhlciBpbnB1dCAoS2V5Ym9hcmQgKyBUb3VjaCArIEdhbWVwYWQgKyBMZWZ0IENsaWNrIGZpcmUpXG4gICAgY29uc3QgaW5wdXQgPSB0aGlzLnJlYWRJbnB1dCgpO1xuICAgIHRoaXMubXV6emxlRmxhc2hUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMubXV6emxlRmxhc2hUaW1lciAtIGR0KTtcblxuICAgIC8vIDMuIFVwZGF0ZSBwbGF5ZXIgcGh5c2ljcyAmIHN0YXRlXG4gICAgY29uc3QgcEV2ZW50cyA9IHRoaXMucGxheWVyLnVwZGF0ZShkdCwgaW5wdXQsICgpID0+IHRoaXMuY2FuUGxheWVyU3RhbmRVcCgpKTtcbiAgICBpZiAocEV2ZW50cy5qdW1wZWQpIHtcbiAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnanVtcCcpO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0KHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnksIDB4ZDhmM2ZmLCA3KTtcbiAgICB9XG4gICAgaWYgKHBFdmVudHMubGFuZGVkKSB7XG4gICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2xhbmQnKTtcbiAgICAgIHRoaXMuc3Bhd25CdXJzdCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55LCAweGMwZDZlNCwgNSk7XG4gICAgfVxuICAgIGlmIChwRXZlbnRzLnNsaWQpIHtcbiAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnc2xpZGUnKTtcbiAgICAgIHRoaXMuc3Bhd25CdXJzdCh0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55LCAweDllZjBmZiwgOCk7XG4gICAgfVxuICAgIGlmIChwRXZlbnRzLmF0dGFja2VkKSB7XG4gICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2F0dGFjaycpO1xuICAgICAgdGhpcy5tdXp6bGVGbGFzaFRpbWVyID0gMC4wNjU7XG4gICAgICBjb25zdCBtdXp6bGUgPSB0aGlzLnBsYXllci5nZXRNdXp6bGVQb3NpdGlvbigpO1xuICAgICAgdGhpcy5wcm9qZWN0aWxlcy5wdXNoKHtcbiAgICAgICAgaWQ6IHRoaXMubmV4dFBsYXllclByb2pJZC0tLFxuICAgICAgICB4OiBtdXp6bGUueCArIHRoaXMucGxheWVyLmZhY2luZyAqIDYsXG4gICAgICAgIHk6IG11enpsZS55LFxuICAgICAgICB2eDogdGhpcy5wbGF5ZXIuZmFjaW5nICogNzgwLFxuICAgICAgICB2eTogMCxcbiAgICAgICAgdzogMjIsXG4gICAgICAgIGg6IDgsXG4gICAgICAgIGxpZmU6IDAuOTUsXG4gICAgICAgIGNvbG9yOiAweDRiZThmZixcbiAgICAgICAgZnJvbVBsYXllcjogdHJ1ZSxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0KG11enpsZS54LCBtdXp6bGUueSwgMHg5ZWY3ZmYsIDUpO1xuICAgIH1cblxuICAgIC8vIDQuIE1vdmUgJiBjb2xsaWRlIHBsYXllciBhZ2FpbnN0IHBsYXRmb3Jtc1xuICAgIHRoaXMubW92ZUFuZENvbGxpZGVQbGF5ZXIoZHQpO1xuXG4gICAgLy8gNS4gUGl0ZmFsbCBjaGVja1xuICAgIGlmICh0aGlzLnBsYXllci55ID4gdGhpcy5sZXZlbERlZi5oZWlnaHQgKyA5MCkge1xuICAgICAgdGhpcy5oYW5kbGVQbGF5ZXJGYWxsSW5QaXQoKTtcbiAgICB9XG5cbiAgICAvLyA2LiBVcGRhdGUgaGF6YXJkcyAoc3Bpa2VzLCBsYXZhLCBiYXJyaWVycywgZmFsbGluZyByb2NrcywgSGltYWwgc25vdyBzbGlkZXMpXG4gICAgdGhpcy51cGRhdGVIYXphcmRzKGR0KTtcblxuICAgIC8vIDcuIFVwZGF0ZSBlbmVtaWVzLCBib3NzICYgcHJvamVjdGlsZXNcbiAgICB0aGlzLnVwZGF0ZUVuZW1pZXNBbmRCb3NzKGR0KTtcbiAgICB0aGlzLnVwZGF0ZVByb2plY3RpbGVzKGR0KTtcblxuICAgIC8vIDguIENoZWNrIFJpZnQgU2hhcmRzICYgUG9ydGFsXG4gICAgdGhpcy51cGRhdGVTaGFyZHNBbmRQb3J0YWwoKTtcblxuICAgIC8vIDkuIFVwZGF0ZSBwYXJ0aWNsZXMsIHdlYXRoZXIgJiBjYW1lcmFcbiAgICB0aGlzLnVwZGF0ZVBhcnRpY2xlcyhkdCk7XG4gICAgdGhpcy51cGRhdGVXZWF0aGVyKGR0KTtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYShkdCk7XG5cbiAgICAvLyAxMC4gUmVuZGVyICYgc3luYyBIVURcbiAgICB0aGlzLnJlbmRlcldvcmxkKCk7XG4gICAgdGhpcy5zeW5jVUkoZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWFkSW5wdXQoKTogUGxheWVySW5wdXQge1xuICAgIGNvbnN0IHRvdWNoID0gdGhpcy5ob29rcy51aS50b3VjaDtcbiAgICBsZXQgZ3BMZWZ0ID0gZmFsc2U7XG4gICAgbGV0IGdwUmlnaHQgPSBmYWxzZTtcbiAgICBsZXQgZ3BKdW1wID0gZmFsc2U7XG4gICAgbGV0IGdwQ3JvdWNoID0gZmFsc2U7XG4gICAgbGV0IGdwQXR0YWNrID0gZmFsc2U7XG5cbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICBjb25zdCBwYWQgPSBwYWRzWzBdO1xuICAgIGlmIChwYWQpIHtcbiAgICAgIGlmICgocGFkLmF4ZXNbMF0gPz8gMCkgPCAtMC4zNSB8fCBwYWQuYnV0dG9uc1sxNF0/LnByZXNzZWQpIGdwTGVmdCA9IHRydWU7XG4gICAgICBpZiAoKHBhZC5heGVzWzBdID8/IDApID4gMC4zNSB8fCBwYWQuYnV0dG9uc1sxNV0/LnByZXNzZWQpIGdwUmlnaHQgPSB0cnVlO1xuICAgICAgaWYgKHBhZC5idXR0b25zWzBdPy5wcmVzc2VkKSBncEp1bXAgPSB0cnVlO1xuICAgICAgaWYgKChwYWQuYXhlc1sxXSA/PyAwKSA+IDAuNDUgfHwgcGFkLmJ1dHRvbnNbMTNdPy5wcmVzc2VkIHx8IHBhZC5idXR0b25zWzFdPy5wcmVzc2VkKSBncENyb3VjaCA9IHRydWU7XG4gICAgICBpZiAocGFkLmJ1dHRvbnNbMl0/LnByZXNzZWQgfHwgcGFkLmJ1dHRvbnNbM10/LnByZXNzZWQpIGdwQXR0YWNrID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBjb25zdCBsZWZ0ID0gdGhpcy5rZXlzLmxlZnQuaXNEb3duIHx8IHRoaXMua2V5cy5hLmlzRG93biB8fCB0b3VjaC5sZWZ0IHx8IGdwTGVmdDtcbiAgICBjb25zdCByaWdodCA9IHRoaXMua2V5cy5yaWdodC5pc0Rvd24gfHwgdGhpcy5rZXlzLmQuaXNEb3duIHx8IHRvdWNoLnJpZ2h0IHx8IGdwUmlnaHQ7XG4gICAgY29uc3QganVtcERvd24gPVxuICAgICAgdGhpcy5rZXlzLnNwYWNlLmlzRG93biB8fFxuICAgICAgdGhpcy5rZXlzLnVwLmlzRG93biB8fFxuICAgICAgdGhpcy5rZXlzLncuaXNEb3duIHx8XG4gICAgICB0b3VjaC5qdW1wSGVsZCB8fFxuICAgICAgZ3BKdW1wO1xuICAgIGNvbnN0IGNyb3VjaERvd24gPSB0aGlzLmtleXMuZG93bi5pc0Rvd24gfHwgdGhpcy5rZXlzLnMuaXNEb3duIHx8IHRvdWNoLmNyb3VjaEhlbGQgfHwgZ3BDcm91Y2g7XG4gICAgY29uc3QgYXR0YWNrRG93biA9XG4gICAgICB0aGlzLmtleXMuai5pc0Rvd24gfHwgdGhpcy5rZXlzLmYuaXNEb3duIHx8IHRoaXMua2V5cy5lbnRlci5pc0Rvd24gfHwgZ3BBdHRhY2s7XG5cbiAgICBjb25zdCBqdW1wUHJlc3NlZCA9IChqdW1wRG93biAmJiAhdGhpcy5wcmV2SnVtcEtleSkgfHwgdG91Y2guanVtcFByZXNzZWQ7XG4gICAgY29uc3QgY3JvdWNoUHJlc3NlZCA9IChjcm91Y2hEb3duICYmICF0aGlzLnByZXZDcm91Y2hLZXkpIHx8IHRvdWNoLmNyb3VjaFByZXNzZWQ7XG4gICAgY29uc3QgYXR0YWNrUHJlc3NlZCA9XG4gICAgICAoYXR0YWNrRG93biAmJiAhdGhpcy5wcmV2QXR0YWNrS2V5KSB8fCB0aGlzLnBvaW50ZXJGaXJlUXVldWVkIHx8IHRvdWNoLmF0dGFja1ByZXNzZWQ7XG5cbiAgICB0aGlzLnByZXZKdW1wS2V5ID0ganVtcERvd247XG4gICAgdGhpcy5wcmV2Q3JvdWNoS2V5ID0gY3JvdWNoRG93bjtcbiAgICB0aGlzLnByZXZBdHRhY2tLZXkgPSBhdHRhY2tEb3duO1xuICAgIHRoaXMucG9pbnRlckZpcmVRdWV1ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmhvb2tzLnVpLmNvbnN1bWVUb3VjaEVkZ2VzKCk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgbGVmdCxcbiAgICAgIHJpZ2h0LFxuICAgICAganVtcEhlbGQ6IGp1bXBEb3duLFxuICAgICAganVtcFByZXNzZWQsXG4gICAgICBjcm91Y2hIZWxkOiBjcm91Y2hEb3duLFxuICAgICAgY3JvdWNoUHJlc3NlZCxcbiAgICAgIGF0dGFja1ByZXNzZWQsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgY2FuUGxheWVyU3RhbmRVcCgpOiBib29sZWFuIHtcbiAgICBjb25zdCBzdGFuZEJveDogUmVjdCA9IHtcbiAgICAgIHg6IHRoaXMucGxheWVyLnggLSBQTEFZRVJfU1RBTkRfVyAvIDIsXG4gICAgICB5OiB0aGlzLnBsYXllci55IC0gUExBWUVSX1NUQU5EX0gsXG4gICAgICB3OiBQTEFZRVJfU1RBTkRfVyxcbiAgICAgIGg6IFBMQVlFUl9TVEFORF9ILFxuICAgIH07XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGxhdGZvcm1zKSB7XG4gICAgICBpZiAocC5jb2xsYXBzZVN0YXRlID09PSAnZmFsbGVuJykgY29udGludWU7XG4gICAgICBpZiAocmVjdHNPdmVybGFwKHN0YW5kQm94LCB7IHg6IHAueCwgeTogcC55LCB3OiBwLncsIGg6IHAuaCB9KSkge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQbGF0Zm9ybXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBsYXRmb3Jtcykge1xuICAgICAgcC5wcmV2WCA9IHAueDtcbiAgICAgIHAucHJldlkgPSBwLnk7XG5cbiAgICAgIGlmIChwLmRlZi5raW5kID09PSAnbW92aW5nJyAmJiBwLmRlZi5tb3ZlUmFuZ2UgJiYgcC5kZWYubW92ZVNwZWVkKSB7XG4gICAgICAgIHAucGhhc2UgKz0gZHQgKiBwLmRlZi5tb3ZlU3BlZWQ7XG4gICAgICAgIGNvbnN0IG9mZnNldCA9IE1hdGguc2luKHAucGhhc2UpICogcC5kZWYubW92ZVJhbmdlO1xuICAgICAgICBpZiAocC5kZWYubW92ZUF4aXMgPT09ICd4Jykge1xuICAgICAgICAgIHAueCA9IHAuZGVmLnggKyBvZmZzZXQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgcC55ID0gcC5kZWYueSArIG9mZnNldDtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENhcnJ5IHBsYXllciBzbW9vdGhseSB3aXRoIHRoZSBtb3ZpbmcgcGxhdGZvcm0gYmVmb3JlIHBsYXllciBpbnB1dCAmIGNvbGxpc2lvblxuICAgICAgICBpZiAodGhpcy5yaWRpbmdQbGF0Zm9ybSA9PT0gcCAmJiB0aGlzLnBsYXllci5ncm91bmRlZCAmJiBwLmNvbGxhcHNlU3RhdGUgIT09ICdmYWxsZW4nKSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXIueCA9IE1hdGgubWF4KDE2LCBNYXRoLm1pbih0aGlzLmxldmVsRGVmLndpZHRoIC0gMTYsIHRoaXMucGxheWVyLnggKyAocC54IC0gcC5wcmV2WCkpKTtcbiAgICAgICAgICB0aGlzLnBsYXllci55ID0gcC55O1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChwLmRlZi5raW5kID09PSAnY29sbGFwc2luZycpIHtcbiAgICAgICAgaWYgKHAuY29sbGFwc2VTdGF0ZSA9PT0gJ3NoYWtpbmcnKSB7XG4gICAgICAgICAgcC5jb2xsYXBzZVRpbWVyIC09IGR0O1xuICAgICAgICAgIGlmIChwLmNvbGxhcHNlVGltZXIgPD0gMCkge1xuICAgICAgICAgICAgcC5jb2xsYXBzZVN0YXRlID0gJ2ZhbGxlbic7XG4gICAgICAgICAgICBwLmNvbGxhcHNlVGltZXIgPSAzLjI7IC8vIFJlc3Bhd24gYWZ0ZXIgMy4yc1xuICAgICAgICAgICAgaWYgKHRoaXMucmlkaW5nUGxhdGZvcm0gPT09IHApIHtcbiAgICAgICAgICAgICAgdGhpcy5yaWRpbmdQbGF0Zm9ybSA9IG51bGw7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3JvY2tGYWxsJyk7XG4gICAgICAgICAgICB0aGlzLnNwYXduQnVyc3QocC54ICsgcC53IC8gMiwgcC55ICsgMTAsIDB4OGY3ZTcwLCAxMCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHAuY29sbGFwc2VTdGF0ZSA9PT0gJ2ZhbGxlbicpIHtcbiAgICAgICAgICBwLmNvbGxhcHNlVGltZXIgLT0gZHQ7XG4gICAgICAgICAgaWYgKHAuY29sbGFwc2VUaW1lciA8PSAwKSB7XG4gICAgICAgICAgICBwLmNvbGxhcHNlU3RhdGUgPSAnc29saWQnO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbW92ZUFuZENvbGxpZGVQbGF5ZXIoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGggPSB0aGlzLnBsYXllci5jcm91Y2hpbmcgfHwgdGhpcy5wbGF5ZXIuc2xpZGluZyA/IFBMQVlFUl9DUk9VQ0hfSCA6IFBMQVlFUl9TVEFORF9IO1xuICAgIGNvbnN0IHByZXZSaWRpbmdQbGF0Zm9ybSA9IHRoaXMucGxheWVyLmdyb3VuZGVkID8gdGhpcy5yaWRpbmdQbGF0Zm9ybSA6IG51bGw7XG5cbiAgICAvLyBIb3Jpem9udGFsIG1vdmVcbiAgICB0aGlzLnBsYXllci54ICs9IHRoaXMucGxheWVyLnZ4ICogZHQ7XG4gICAgdGhpcy5wbGF5ZXIueCA9IE1hdGgubWF4KDE2LCBNYXRoLm1pbih0aGlzLmxldmVsRGVmLndpZHRoIC0gMTYsIHRoaXMucGxheWVyLngpKTtcblxuICAgIGxldCBib3g6IFJlY3QgPSB7XG4gICAgICB4OiB0aGlzLnBsYXllci54IC0gUExBWUVSX1NUQU5EX1cgLyAyLFxuICAgICAgeTogdGhpcy5wbGF5ZXIueSAtIGgsXG4gICAgICB3OiBQTEFZRVJfU1RBTkRfVyxcbiAgICAgIGgsXG4gICAgfTtcblxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBsYXRmb3Jtcykge1xuICAgICAgaWYgKHAuY29sbGFwc2VTdGF0ZSA9PT0gJ2ZhbGxlbicpIGNvbnRpbnVlO1xuICAgICAgaWYgKHAgPT09IHByZXZSaWRpbmdQbGF0Zm9ybSkgY29udGludWU7XG4gICAgICAvLyBBdm9pZCB0cmVhdGluZyB0b3Atc3VyZmFjZSBvdmVybGFwIChlLmcuLCBhbiB1cHdhcmQtbW92aW5nIHBsYXRmb3JtIHJpc2luZyBpbnRvIHRoZSBwbGF5ZXIncyBmZWV0KSBhcyBhIHNpZGUgd2FsbFxuICAgICAgaWYgKHRoaXMucGxheWVyLnZ5ID49IDAgJiYgdGhpcy5wbGF5ZXIueSA8PSBNYXRoLm1heChwLnksIHAucHJldlkpICsgOCkgY29udGludWU7XG4gICAgICBpZiAocmVjdHNPdmVybGFwKGJveCwgeyB4OiBwLngsIHk6IHAueSwgdzogcC53LCBoOiBwLmggfSkpIHtcbiAgICAgICAgaWYgKHRoaXMucGxheWVyLnZ4ID4gMCkge1xuICAgICAgICAgIHRoaXMucGxheWVyLnggPSBwLnggLSBQTEFZRVJfU1RBTkRfVyAvIDI7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5wbGF5ZXIudnggPCAwKSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXIueCA9IHAueCArIHAudyArIFBMQVlFUl9TVEFORF9XIC8gMjtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnBsYXllci52eCA9IDA7XG4gICAgICAgIGJveC54ID0gdGhpcy5wbGF5ZXIueCAtIFBMQVlFUl9TVEFORF9XIC8gMjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWZXJ0aWNhbCBtb3ZlXG4gICAgY29uc3QgcHJldlkgPSB0aGlzLnBsYXllci55O1xuICAgIHRoaXMucGxheWVyLnkgKz0gdGhpcy5wbGF5ZXIudnkgKiBkdDtcbiAgICB0aGlzLnBsYXllci5ncm91bmRlZCA9IGZhbHNlO1xuICAgIHRoaXMucGxheWVyLm9uSWNlID0gZmFsc2U7XG4gICAgdGhpcy5yaWRpbmdQbGF0Zm9ybSA9IG51bGw7XG5cbiAgICBib3ggPSB7XG4gICAgICB4OiB0aGlzLnBsYXllci54IC0gUExBWUVSX1NUQU5EX1cgLyAyLFxuICAgICAgeTogdGhpcy5wbGF5ZXIueSAtIGgsXG4gICAgICB3OiBQTEFZRVJfU1RBTkRfVyxcbiAgICAgIGgsXG4gICAgfTtcblxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBsYXRmb3Jtcykge1xuICAgICAgaWYgKHAuY29sbGFwc2VTdGF0ZSA9PT0gJ2ZhbGxlbicpIGNvbnRpbnVlO1xuICAgICAgaWYgKHJlY3RzT3ZlcmxhcChib3gsIHsgeDogcC54LCB5OiBwLnksIHc6IHAudywgaDogcC5oIH0pKSB7XG4gICAgICAgIGNvbnN0IHRvcFJlZiA9IE1hdGgubWF4KHAueSwgcC5wcmV2WSk7XG4gICAgICAgIGlmICh0aGlzLnBsYXllci52eSA+PSAwICYmIHByZXZZIDw9IHRvcFJlZiArIDE2KSB7XG4gICAgICAgICAgLy8gTGFuZGVkIG9uIHRvcCAobW92aW5nIHBsYXRmb3JtIGNhcnJ5IGlzIGFwcGxpZWQgY2xlYW5seSBpbiB1cGRhdGVQbGF0Zm9ybXMpXG4gICAgICAgICAgdGhpcy5wbGF5ZXIueSA9IHAueTtcbiAgICAgICAgICB0aGlzLnBsYXllci52eSA9IDA7XG4gICAgICAgICAgdGhpcy5wbGF5ZXIuZ3JvdW5kZWQgPSB0cnVlO1xuICAgICAgICAgIHRoaXMucGxheWVyLm9uSWNlID0gcC5kZWYua2luZCA9PT0gJ2ljZSc7XG4gICAgICAgICAgdGhpcy5yaWRpbmdQbGF0Zm9ybSA9IHA7XG5cbiAgICAgICAgICAvLyBUcmlnZ2VyIGNvbGxhcHNpbmcgcGxhdGZvcm1cbiAgICAgICAgICBpZiAocC5kZWYua2luZCA9PT0gJ2NvbGxhcHNpbmcnICYmIHAuY29sbGFwc2VTdGF0ZSA9PT0gJ3NvbGlkJykge1xuICAgICAgICAgICAgcC5jb2xsYXBzZVN0YXRlID0gJ3NoYWtpbmcnO1xuICAgICAgICAgICAgcC5jb2xsYXBzZVRpbWVyID0gdGhpcy5kaWZmaWN1bHR5ID09PSAnZWFzeScgPyAwLjkgOiB0aGlzLmRpZmZpY3VsdHkgPT09ICdoYXJkJyA/IDAuNTUgOiAwLjcyO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIFJlY29yZCBzYWZlIHJlc3Bhd24gc3BvdCBvbiBzb2xpZCBncm91bmQgYXdheSBmcm9tIGVkZ2VzXG4gICAgICAgICAgaWYgKFxuICAgICAgICAgICAgKHAuZGVmLmtpbmQgPT09ICdzb2xpZCcgfHwgcC5kZWYua2luZCA9PT0gJ2ljZScgfHwgcC5kZWYua2luZCA9PT0gJ2JyaWRnZScpICYmXG4gICAgICAgICAgICB0aGlzLnBsYXllci54ID4gcC54ICsgMjggJiZcbiAgICAgICAgICAgIHRoaXMucGxheWVyLnggPCBwLnggKyBwLncgLSAyOFxuICAgICAgICAgICkge1xuICAgICAgICAgICAgdGhpcy5wbGF5ZXIubGFzdFNhZmVYID0gdGhpcy5wbGF5ZXIueDtcbiAgICAgICAgICAgIHRoaXMucGxheWVyLmxhc3RTYWZlWSA9IHAueTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5wbGF5ZXIudnkgPCAwKSB7XG4gICAgICAgICAgLy8gSGl0IGNlaWxpbmdcbiAgICAgICAgICB0aGlzLnBsYXllci55ID0gcC55ICsgcC5oICsgaDtcbiAgICAgICAgICB0aGlzLnBsYXllci52eSA9IDA7XG4gICAgICAgIH1cbiAgICAgICAgYm94LnkgPSB0aGlzLnBsYXllci55IC0gaDtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVBsYXllckZhbGxJblBpdCgpOiB2b2lkIHtcbiAgICB0aGlzLnJpZGluZ1BsYXRmb3JtID0gbnVsbDtcbiAgICBjb25zdCByZXMgPSB0aGlzLnBsYXllci5hcHBseURhbWFnZSgtdGhpcy5wbGF5ZXIuZmFjaW5nIGFzIC0xIHwgMSk7XG4gICAgaWYgKHJlcyA9PT0gJ2RlYWQnKSB7XG4gICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2RlYXRoJyk7XG4gICAgICB0aGlzLnRyaWdnZXJTaGFrZSgwLjM1LCA4KTtcbiAgICAgIHRoaXMuZGVhdGhTZXF1ZW5jZVRpbWVyID0gMC44NTtcbiAgICAgIHRoaXMuc3luY1VJKHRydWUpO1xuICAgIH0gZWxzZSBpZiAocmVzID09PSAnaHVydCcpIHtcbiAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnaHVydCcpO1xuICAgICAgdGhpcy50cmlnZ2VyU2hha2UoMC4yMiwgNik7XG4gICAgICB0aGlzLnBsYXllci54ID0gdGhpcy5wbGF5ZXIubGFzdFNhZmVYO1xuICAgICAgdGhpcy5wbGF5ZXIueSA9IHRoaXMucGxheWVyLmxhc3RTYWZlWSAtIDg7XG4gICAgICB0aGlzLnBsYXllci52eCA9IDA7XG4gICAgICB0aGlzLnBsYXllci52eSA9IDA7XG4gICAgICB0aGlzLnN5bmNVSSh0cnVlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRhbWFnZVBsYXllcihmcm9tWDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZGlyOiAtMSB8IDEgPSB0aGlzLnBsYXllci54IDwgZnJvbVggPyAtMSA6IDE7XG4gICAgY29uc3QgcmVzID0gdGhpcy5wbGF5ZXIuYXBwbHlEYW1hZ2UoZGlyKTtcbiAgICBpZiAocmVzID09PSAnaWdub3JlZCcpIHJldHVybjtcbiAgICBpZiAocmVzID09PSAnZGVhZCcpIHtcbiAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnZGVhdGgnKTtcbiAgICAgIHRoaXMudHJpZ2dlclNoYWtlKDAuMzUsIDgpO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0KHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnkgLSAyNiwgMHhmZjQ3NjksIDE4KTtcbiAgICAgIHRoaXMuZGVhdGhTZXF1ZW5jZVRpbWVyID0gMC44NTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdodXJ0Jyk7XG4gICAgICB0aGlzLnRyaWdnZXJTaGFrZSgwLjIsIDUpO1xuICAgICAgdGhpcy5zcGF3bkJ1cnN0KHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnkgLSAyNiwgMHhmZjZiODgsIDEyKTtcbiAgICB9XG4gICAgdGhpcy5zeW5jVUkodHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUhhemFyZHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHBCb3ggPSB0aGlzLnBsYXllci5nZXRIaXRib3goKTtcbiAgICAvLyBTbGlnaHQgZm9yZ2l2aW5nIGluc2V0IG9uIHBsYXllciBodXJ0Ym94ICg0cHgpIGZvciBmYWlyIHBsYXRmb3JtaW5nIGZlZWxcbiAgICBjb25zdCBodXJ0Qm94OiBSZWN0ID0ge1xuICAgICAgeDogcEJveC54ICsgNCxcbiAgICAgIHk6IHBCb3gueSArIDQsXG4gICAgICB3OiBNYXRoLm1heCg4LCBwQm94LncgLSA4KSxcbiAgICAgIGg6IE1hdGgubWF4KDgsIHBCb3guaCAtIDYpLFxuICAgIH07XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5oYXphcmRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBoID0gdGhpcy5oYXphcmRzW2ldO1xuXG4gICAgICBpZiAoaC5kZWYua2luZCA9PT0gJ3NwaWtlcycgfHwgaC5kZWYua2luZCA9PT0gJ2xhdmEnKSB7XG4gICAgICAgIGlmIChyZWN0c092ZXJsYXAoaHVydEJveCwgeyB4OiBoLnggKyA0LCB5OiBoLnkgKyA0LCB3OiBoLncgLSA4LCBoOiBoLmggLSA0IH0pKSB7XG4gICAgICAgICAgdGhpcy5kYW1hZ2VQbGF5ZXIoaC54ICsgaC53IC8gMik7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGlmIChoLmRlZi5raW5kID09PSAnYmFycmllcicpIHtcbiAgICAgICAgY29uc3QgcGVyaW9kID0gaC5kZWYuaW50ZXJ2YWwgPz8gMi42O1xuICAgICAgICBoLnRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoaC50aW1lciA8PSAwKSB7XG4gICAgICAgICAgaC5hY3RpdmUgPSAhaC5hY3RpdmU7XG4gICAgICAgICAgaC50aW1lciA9IHBlcmlvZCAqIDAuNTtcbiAgICAgICAgfVxuICAgICAgICBoLndhcm5pbmcgPSAhaC5hY3RpdmUgJiYgaC50aW1lciA8IDAuNDU7XG4gICAgICAgIGlmIChoLmFjdGl2ZSAmJiByZWN0c092ZXJsYXAoaHVydEJveCwgeyB4OiBoLngsIHk6IGgueSwgdzogaC53LCBoOiBoLmggfSkpIHtcbiAgICAgICAgICB0aGlzLmRhbWFnZVBsYXllcihoLnggKyBoLncgLyAyKTtcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgaWYgKGguZGVmLmtpbmQgPT09ICdmYWxsaW5nX3JvY2snKSB7XG4gICAgICAgIGNvbnN0IHBlcmlvZCA9IGguZGVmLmludGVydmFsID8/IDMuMjtcbiAgICAgICAgaWYgKCFoLmFjdGl2ZSAmJiAhaC53YXJuaW5nKSB7XG4gICAgICAgICAgaC50aW1lciAtPSBkdDtcbiAgICAgICAgICBpZiAoaC50aW1lciA8PSAwICYmIE1hdGguYWJzKHRoaXMucGxheWVyLnggLSBoLm9yaWdpblgpIDwgNjIwKSB7XG4gICAgICAgICAgICBoLndhcm5pbmcgPSB0cnVlO1xuICAgICAgICAgICAgaC50aW1lciA9IDEuMDU7IC8vIENsZWFyIDEuMDVzIHdhcm5pbmcgYmVmb3JlIGRyb3AhXG4gICAgICAgICAgICBoLnggPSBoLm9yaWdpblg7XG4gICAgICAgICAgICBoLnkgPSBoLm9yaWdpblk7XG4gICAgICAgICAgICBoLnZ5ID0gMDtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoaC53YXJuaW5nKSB7XG4gICAgICAgICAgaC50aW1lciAtPSBkdDtcbiAgICAgICAgICBpZiAoaC50aW1lciA8PSAwKSB7XG4gICAgICAgICAgICBoLndhcm5pbmcgPSBmYWxzZTtcbiAgICAgICAgICAgIGguYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgICAgIGgudnkgPSAxNDA7XG4gICAgICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3JvY2tGYWxsJyk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKGguYWN0aXZlKSB7XG4gICAgICAgICAgaC52eSArPSAxMTUwICogZHQ7XG4gICAgICAgICAgaC55ICs9IGgudnkgKiBkdDtcbiAgICAgICAgICBpZiAocmVjdHNPdmVybGFwKGh1cnRCb3gsIHsgeDogaC54ICsgNCwgeTogaC55ICsgNCwgdzogaC53IC0gOCwgaDogaC5oIC0gOCB9KSkge1xuICAgICAgICAgICAgdGhpcy5kYW1hZ2VQbGF5ZXIoaC54ICsgaC53IC8gMik7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChoLnkgPiB0aGlzLmxldmVsRGVmLmhlaWdodCArIDQwKSB7XG4gICAgICAgICAgICBpZiAoaC5lcGhlbWVyYWwpIHtcbiAgICAgICAgICAgICAgdGhpcy5oYXphcmRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIGguYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICAgIGgudGltZXIgPSBwZXJpb2Q7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAoaC5kZWYua2luZCA9PT0gJ3Nub3dfc2xpZGUnKSB7XG4gICAgICAgIGNvbnN0IHBlcmlvZCA9IGguZGVmLmludGVydmFsID8/IDQuMDtcbiAgICAgICAgaWYgKCFoLmFjdGl2ZSAmJiAhaC53YXJuaW5nKSB7XG4gICAgICAgICAgaC50aW1lciAtPSBkdDtcbiAgICAgICAgICBpZiAoaC50aW1lciA8PSAwICYmIE1hdGguYWJzKHRoaXMucGxheWVyLnggLSBoLm9yaWdpblgpIDwgNzYwKSB7XG4gICAgICAgICAgICBoLndhcm5pbmcgPSB0cnVlO1xuICAgICAgICAgICAgaC50aW1lciA9IDEuMTU7IC8vIENsZWFyIDEuMTVzIGRpcmVjdGlvbmFsIHdhcm5pbmchXG4gICAgICAgICAgICBoLnggPSBoLm9yaWdpblg7XG4gICAgICAgICAgICBoLnkgPSBoLm9yaWdpblk7XG4gICAgICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3Nub3dTbGlkZScpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChoLndhcm5pbmcpIHtcbiAgICAgICAgICBoLnRpbWVyIC09IGR0O1xuICAgICAgICAgIGlmIChoLnRpbWVyIDw9IDApIHtcbiAgICAgICAgICAgIGgud2FybmluZyA9IGZhbHNlO1xuICAgICAgICAgICAgaC5hY3RpdmUgPSB0cnVlO1xuICAgICAgICAgICAgY29uc3QgZGlyID0gaC5kZWYuZGlyZWN0aW9uID8/IC0xO1xuICAgICAgICAgICAgaC52eCA9IGRpciAqIChoLmRlZi5zcGVlZCA/PyAyNzUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChoLmFjdGl2ZSkge1xuICAgICAgICAgIGgueCArPSBoLnZ4ICogZHQ7XG4gICAgICAgICAgaWYgKE1hdGgucmFuZG9tKCkgPCAwLjQ1KSB7XG4gICAgICAgICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgICAgICAgeDogaC54ICsgaC53IC8gMixcbiAgICAgICAgICAgICAgeTogaC55ICsgTWF0aC5yYW5kb20oKSAqIGguaCxcbiAgICAgICAgICAgICAgdng6IC1oLnZ4ICogMC4yLFxuICAgICAgICAgICAgICB2eTogLTMwIC0gTWF0aC5yYW5kb20oKSAqIDQwLFxuICAgICAgICAgICAgICBzaXplOiA0ICsgTWF0aC5yYW5kb20oKSAqIDQsXG4gICAgICAgICAgICAgIGNvbG9yOiAweGU2ZjdmZixcbiAgICAgICAgICAgICAgYWxwaGE6IDAuODUsXG4gICAgICAgICAgICAgIGxpZmU6IDAuMzUsXG4gICAgICAgICAgICAgIG1heExpZmU6IDAuMzUsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKHJlY3RzT3ZlcmxhcChodXJ0Qm94LCB7IHg6IGgueCArIDYsIHk6IGgueSArIDQsIHc6IGgudyAtIDEyLCBoOiBoLmggLSA2IH0pKSB7XG4gICAgICAgICAgICB0aGlzLmRhbWFnZVBsYXllcihoLnggKyBoLncgLyAyKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKE1hdGguYWJzKGgueCAtIGgub3JpZ2luWCkgPiA3NjApIHtcbiAgICAgICAgICAgIGlmIChoLmVwaGVtZXJhbCkge1xuICAgICAgICAgICAgICB0aGlzLmhhemFyZHMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgaC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgaC50aW1lciA9IHBlcmlvZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhc0xpbmVPZlNpZ2h0KHgxOiBudW1iZXIsIHkxOiBudW1iZXIsIHgyOiBudW1iZXIsIHkyOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBjb25zdCBzdGVwcyA9IDEwO1xuICAgIGZvciAobGV0IHMgPSAxOyBzIDwgc3RlcHM7IHMrKykge1xuICAgICAgY29uc3QgdCA9IHMgLyBzdGVwcztcbiAgICAgIGNvbnN0IHB4ID0geDEgKyAoeDIgLSB4MSkgKiB0O1xuICAgICAgY29uc3QgcHkgPSB5MSArICh5MiAtIHkxKSAqIHQ7XG4gICAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wbGF0Zm9ybXMpIHtcbiAgICAgICAgaWYgKHAuY29sbGFwc2VTdGF0ZSA9PT0gJ2ZhbGxlbicpIGNvbnRpbnVlO1xuICAgICAgICBpZiAocHggPj0gcC54ICYmIHB4IDw9IHAueCArIHAudyAmJiBweSA+PSBwLnkgJiYgcHkgPD0gcC55ICsgcC5oKSB7XG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVFbmVtaWVzQW5kQm9zcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgY29uc3QgY2FtTGVmdCA9IGNhbS53b3JsZFZpZXcueDtcbiAgICBjb25zdCBjYW1SaWdodCA9IGNhbS53b3JsZFZpZXcueCArIGNhbS53b3JsZFZpZXcud2lkdGg7XG4gICAgY29uc3QgcEJveCA9IHRoaXMucGxheWVyLmdldEhpdGJveCgpO1xuXG4gICAgY29uc3QgY2IgPSB7XG4gICAgICBoYXNMaW5lT2ZTaWdodDogKHgxOiBudW1iZXIsIHkxOiBudW1iZXIsIHgyOiBudW1iZXIsIHkyOiBudW1iZXIpID0+XG4gICAgICAgIHRoaXMuaGFzTGluZU9mU2lnaHQoeDEsIHkxLCB4MiwgeTIpLFxuICAgICAgb25HdW5XYXJuOiAoKSA9PiB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2d1bldhcm4nKSxcbiAgICAgIG9uR3VuRmlyZTogKHByb2o6IFByb2plY3RpbGUpID0+IHtcbiAgICAgICAgdGhpcy5wcm9qZWN0aWxlcy5wdXNoKHByb2opO1xuICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2d1bkZpcmUnKTtcbiAgICAgIH0sXG4gICAgICBvbkJvc3NSb2FyOiAoKSA9PiB7XG4gICAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnYm9zc1JvYXInKTtcbiAgICAgICAgdGhpcy50cmlnZ2VyU2hha2UoMC4yNCwgNSk7XG4gICAgICB9LFxuICAgICAgb25Cb3NzUm9ja1NwYXduOiAocng6IG51bWJlcikgPT4ge1xuICAgICAgICB0aGlzLmhhemFyZHMucHVzaCh7XG4gICAgICAgICAgZGVmOiB7IHg6IHJ4LCB5OiA5NSwgdzogNDQsIGg6IDQ0LCBraW5kOiAnZmFsbGluZ19yb2NrJywgaW50ZXJ2YWw6IDk5IH0sXG4gICAgICAgICAgeDogcngsXG4gICAgICAgICAgeTogOTUsXG4gICAgICAgICAgdzogNDQsXG4gICAgICAgICAgaDogNDQsXG4gICAgICAgICAgdGltZXI6IDEuMCxcbiAgICAgICAgICBhY3RpdmU6IGZhbHNlLFxuICAgICAgICAgIHdhcm5pbmc6IHRydWUsXG4gICAgICAgICAgdng6IDAsXG4gICAgICAgICAgdnk6IDAsXG4gICAgICAgICAgb3JpZ2luWDogcngsXG4gICAgICAgICAgb3JpZ2luWTogOTUsXG4gICAgICAgICAgZXBoZW1lcmFsOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgICBvbkJvc3NTbm93U2xpZGU6IChzbGlkZUhlaWdodDogJ2hpZ2gnIHwgJ2xvdycsIGZyb21SaWdodDogYm9vbGVhbikgPT4ge1xuICAgICAgICBjb25zdCB5ID0gc2xpZGVIZWlnaHQgPT09ICdoaWdoJyA/IHRoaXMubGV2ZWxEZWYucG9ydGFsLnkgLSA3MCA6IHRoaXMubGV2ZWxEZWYucG9ydGFsLnkgLSAyNjtcbiAgICAgICAgY29uc3Qgc3RhcnRYID0gZnJvbVJpZ2h0ID8gdGhpcy5ib3NzIS5kZWYuYXJlbmFNYXhYIC0gMzAgOiB0aGlzLmJvc3MhLmRlZi5hcmVuYU1pblggKyAzMDtcbiAgICAgICAgY29uc3QgZGlyOiAtMSB8IDEgPSBmcm9tUmlnaHQgPyAtMSA6IDE7XG4gICAgICAgIHRoaXMuaGF6YXJkcy5wdXNoKHtcbiAgICAgICAgICBkZWY6IHtcbiAgICAgICAgICAgIHg6IHN0YXJ0WCxcbiAgICAgICAgICAgIHksXG4gICAgICAgICAgICB3OiA4NCxcbiAgICAgICAgICAgIGg6IHNsaWRlSGVpZ2h0ID09PSAnaGlnaCcgPyAzNiA6IDI2LFxuICAgICAgICAgICAga2luZDogJ3Nub3dfc2xpZGUnLFxuICAgICAgICAgICAgc2xpZGVIZWlnaHQsXG4gICAgICAgICAgICBzcGVlZDogMjk1LFxuICAgICAgICAgICAgZGlyZWN0aW9uOiBkaXIsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB4OiBzdGFydFgsXG4gICAgICAgICAgeSxcbiAgICAgICAgICB3OiA4NCxcbiAgICAgICAgICBoOiBzbGlkZUhlaWdodCA9PT0gJ2hpZ2gnID8gMzYgOiAyNixcbiAgICAgICAgICB0aW1lcjogMS4wLFxuICAgICAgICAgIGFjdGl2ZTogZmFsc2UsXG4gICAgICAgICAgd2FybmluZzogdHJ1ZSxcbiAgICAgICAgICB2eDogMCxcbiAgICAgICAgICB2eTogMCxcbiAgICAgICAgICBvcmlnaW5YOiBzdGFydFgsXG4gICAgICAgICAgb3JpZ2luWTogeSxcbiAgICAgICAgICBlcGhlbWVyYWw6IHRydWUsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ3Nub3dTbGlkZScpO1xuICAgICAgfSxcbiAgICB9O1xuXG4gICAgLy8gVXBkYXRlIHJlZ3VsYXIgZW5lbWllc1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGlmIChlLnN0YXRlID09PSAnZGVhZCcpIGNvbnRpbnVlO1xuICAgICAgdXBkYXRlRW5lbXkoZSwgZHQsIHRoaXMucGxheWVyLngsIHRoaXMucGxheWVyLnksIGNhbUxlZnQsIGNhbVJpZ2h0LCB0aGlzLmRpZmZpY3VsdHksIGNiKTtcblxuICAgICAgY29uc3QgZUJveCA9IGdldEVuZW15SGl0Ym94KGUpO1xuXG4gICAgICAvLyBDb250YWN0IGRhbWFnZSAod2l0aCBzdG9tcCBjaGVjayBvbiBub24tYXJtb3JlZCBlbmVtaWVzISlcbiAgICAgIGlmIChyZWN0c092ZXJsYXAocEJveCwgZUJveCkpIHtcbiAgICAgICAgY29uc3QgaXNTdG9tcCA9XG4gICAgICAgICAgdGhpcy5wbGF5ZXIudnkgPiA4MCAmJlxuICAgICAgICAgIHRoaXMucGxheWVyLnkgLSB0aGlzLnBsYXllci52eSAqIGR0IDw9IGVCb3gueSArIDE4ICYmXG4gICAgICAgICAgZS50eXBlICE9PSAnYXJtb3JlZCc7XG4gICAgICAgIGlmIChpc1N0b21wKSB7XG4gICAgICAgICAgdGhpcy5wbGF5ZXIudnkgPSAtNDQwO1xuICAgICAgICAgIGUuaHAgLT0gMjtcbiAgICAgICAgICBlLmh1cnRGbGFzaCA9IDAuMTY7XG4gICAgICAgICAgaWYgKGUuaHAgPD0gMCkge1xuICAgICAgICAgICAgZS5zdGF0ZSA9ICdkZWFkJztcbiAgICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMTUwO1xuICAgICAgICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdkZWZlYXQnKTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChlLngsIGUueSAtIGUuaCAvIDIsIDB4NGJlOGZmLCAxNCk7XG4gICAgICAgICAgICBjb25zdCBzcCA9IHRoaXMuZW5lbXlTcHJpdGVzLmdldChlLmlkKTtcbiAgICAgICAgICAgIGlmIChzcCkgc3Auc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnaGl0Jyk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbnN0IGNvbnRhY3RIdXJ0Qm94OiBSZWN0ID0ge1xuICAgICAgICAgICAgeDogcEJveC54ICsgNCxcbiAgICAgICAgICAgIHk6IHBCb3gueSArIDQsXG4gICAgICAgICAgICB3OiBNYXRoLm1heCg4LCBwQm94LncgLSA4KSxcbiAgICAgICAgICAgIGg6IE1hdGgubWF4KDgsIHBCb3guaCAtIDYpLFxuICAgICAgICAgIH07XG4gICAgICAgICAgaWYgKHJlY3RzT3ZlcmxhcChjb250YWN0SHVydEJveCwgZUJveCkpIHtcbiAgICAgICAgICAgIHRoaXMuZGFtYWdlUGxheWVyKGUueCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIGJvc3NcbiAgICBpZiAodGhpcy5ib3NzKSB7XG4gICAgICB1cGRhdGVCb3NzKHRoaXMuYm9zcywgZHQsIHRoaXMucGxheWVyLngsIHRoaXMuZGlmZmljdWx0eSwgY2IpO1xuICAgICAgaWYgKHRoaXMuYm9zcy5zdGF0ZSAhPT0gJ2RlZmVhdGVkJyAmJiB0aGlzLmJvc3MuYWN0aXZlKSB7XG4gICAgICAgIGNvbnN0IGJCb3ggPSBnZXRCb3NzSGl0Ym94KHRoaXMuYm9zcyk7XG4gICAgICAgIGlmICh0aGlzLmJvc3Muc3RhdGUgIT09ICd2dWxuZXJhYmxlJyAmJiByZWN0c092ZXJsYXAocEJveCwgYkJveCkpIHtcbiAgICAgICAgICB0aGlzLmRhbWFnZVBsYXllcih0aGlzLmJvc3MueCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVByb2plY3RpbGVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwQm94ID0gdGhpcy5wbGF5ZXIuZ2V0SGl0Ym94KCk7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucHJvamVjdGlsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHByID0gdGhpcy5wcm9qZWN0aWxlc1tpXTtcbiAgICAgIHByLnggKz0gcHIudnggKiBkdDtcbiAgICAgIHByLnkgKz0gcHIudnkgKiBkdDtcbiAgICAgIHByLmxpZmUgLT0gZHQ7XG5cbiAgICAgIGNvbnN0IHByUmVjdDogUmVjdCA9IHsgeDogcHIueCAtIHByLncgLyAyLCB5OiBwci55IC0gcHIuaCAvIDIsIHc6IHByLncsIGg6IHByLmggfTtcblxuICAgICAgLy8gU3RvcCBwcm9qZWN0aWxlcyBvbiBzb2xpZCBwbGF0Zm9ybXMgKG5ldmVyIHNob290IHRocm91Z2ggd2FsbHMhKVxuICAgICAgbGV0IGhpdFdhbGwgPSBmYWxzZTtcbiAgICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBsYXRmb3Jtcykge1xuICAgICAgICBpZiAocC5jb2xsYXBzZVN0YXRlID09PSAnZmFsbGVuJykgY29udGludWU7XG4gICAgICAgIGlmIChyZWN0c092ZXJsYXAocHJSZWN0LCB7IHg6IHAueCwgeTogcC55LCB3OiBwLncsIGg6IHAuaCB9KSkge1xuICAgICAgICAgIGhpdFdhbGwgPSB0cnVlO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChoaXRXYWxsIHx8IHByLmxpZmUgPD0gMCkge1xuICAgICAgICBpZiAoaGl0V2FsbCkgdGhpcy5zcGF3bkJ1cnN0KHByLngsIHByLnksIHByLmNvbG9yLCA3KTtcbiAgICAgICAgdGhpcy5wcm9qZWN0aWxlcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAocHIuZnJvbVBsYXllcikge1xuICAgICAgICAvLyBDaGVjayBoaXQgYWdhaW5zdCByZWd1bGFyIGVuZW1pZXNcbiAgICAgICAgbGV0IGhpdFRhcmdldCA9IGZhbHNlO1xuICAgICAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICAgICAgaWYgKGUuc3RhdGUgPT09ICdkZWFkJykgY29udGludWU7XG4gICAgICAgICAgY29uc3QgZUJveCA9IGdldEVuZW15SGl0Ym94KGUpO1xuICAgICAgICAgIGlmIChyZWN0c092ZXJsYXAocHJSZWN0LCBlQm94KSkge1xuICAgICAgICAgICAgaGl0VGFyZ2V0ID0gdHJ1ZTtcbiAgICAgICAgICAgIGUuaHAgLT0gMTtcbiAgICAgICAgICAgIGUuaHVydEZsYXNoID0gMC4xNjtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChwci54LCBwci55LCAweDRiZThmZiwgMTApO1xuICAgICAgICAgICAgaWYgKGUuaHAgPD0gMCkge1xuICAgICAgICAgICAgICBlLnN0YXRlID0gJ2RlYWQnO1xuICAgICAgICAgICAgICB0aGlzLnNjb3JlICs9IGUudHlwZSA9PT0gJ2FybW9yZWQnID8gMjUwIDogMTUwO1xuICAgICAgICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2RlZmVhdCcpO1xuICAgICAgICAgICAgICB0aGlzLnNwYXduQnVyc3QoZS54LCBlLnkgLSBlLmggLyAyLCAweGZmYWE0NCwgMTYpO1xuICAgICAgICAgICAgICBjb25zdCBzcCA9IHRoaXMuZW5lbXlTcHJpdGVzLmdldChlLmlkKTtcbiAgICAgICAgICAgICAgaWYgKHNwKSBzcC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnaGl0Jyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBDaGVjayBoaXQgYWdhaW5zdCBhY3RpdmUgQm9zc1xuICAgICAgICBpZiAoIWhpdFRhcmdldCAmJiB0aGlzLmJvc3MgJiYgdGhpcy5ib3NzLmFjdGl2ZSAmJiB0aGlzLmJvc3Muc3RhdGUgIT09ICdkZWZlYXRlZCcpIHtcbiAgICAgICAgICBjb25zdCBiQm94ID0gZ2V0Qm9zc0hpdGJveCh0aGlzLmJvc3MpO1xuICAgICAgICAgIGlmIChyZWN0c092ZXJsYXAocHJSZWN0LCBiQm94KSkge1xuICAgICAgICAgICAgaGl0VGFyZ2V0ID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuYm9zcy5ocCAtPSAxO1xuICAgICAgICAgICAgdGhpcy5ib3NzLmh1cnRGbGFzaCA9IDAuMTg7XG4gICAgICAgICAgICB0aGlzLnNjb3JlICs9IDEwMDtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChwci54LCBwci55LCAweDRiZThmZiwgMTQpO1xuICAgICAgICAgICAgaWYgKHRoaXMuYm9zcy5ocCA8PSAwKSB7XG4gICAgICAgICAgICAgIHRoaXMuYm9zcy5zdGF0ZSA9ICdkZWZlYXRlZCc7XG4gICAgICAgICAgICAgIHRoaXMuc2NvcmUgKz0gMTAwMDtcbiAgICAgICAgICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCd2aWN0b3J5Jyk7XG4gICAgICAgICAgICAgIHRoaXMudHJpZ2dlclNoYWtlKDAuNDUsIDkpO1xuICAgICAgICAgICAgICB0aGlzLnNwYXduQnVyc3QodGhpcy5ib3NzLngsIHRoaXMuYm9zcy55IC0gNTUsIDB4NTdmMGZmLCAzNCk7XG4gICAgICAgICAgICAgIHRoaXMuaG9va3MudWkuc2hvd0Jhbm5lcihgJHt0aGlzLmJvc3MuZGVmLm5hbWV9IERFRkVBVEVEISBFbnRlciB0aGUgUmlmdCBQb3J0YWwhYCwgZmFsc2UsIDQwMDApO1xuICAgICAgICAgICAgICB0aGlzLmNoZWNrUG9ydGFsVW5sb2NrKCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICB0aGlzLmhvb2tzLmF1ZGlvLnBsYXlTZngoJ2hpdCcpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChoaXRUYXJnZXQpIHtcbiAgICAgICAgICB0aGlzLnByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgaWYgKHJlY3RzT3ZlcmxhcChwQm94LCBwclJlY3QpKSB7XG4gICAgICAgIHRoaXMuZGFtYWdlUGxheWVyKHByLngpO1xuICAgICAgICB0aGlzLnByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVNoYXJkc0FuZFBvcnRhbCgpOiB2b2lkIHtcbiAgICBjb25zdCBwQm94ID0gdGhpcy5wbGF5ZXIuZ2V0SGl0Ym94KCk7XG5cbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy5zaGFyZHMpIHtcbiAgICAgIGlmIChzLmNvbGxlY3RlZCkgY29udGludWU7XG4gICAgICBzLnkgPSBzLmJhc2VZICsgTWF0aC5zaW4odGhpcy53b3JsZENsb2NrICogMy40ICsgcy54ICogMC4wMSkgKiA2O1xuICAgICAgcy5zcHJpdGUuc2V0UG9zaXRpb24ocy54LCBzLnkpO1xuXG4gICAgICBjb25zdCBzQm94OiBSZWN0ID0geyB4OiBzLnggLSAxNiwgeTogcy55IC0gMjAsIHc6IDMyLCBoOiA0MCB9O1xuICAgICAgaWYgKHJlY3RzT3ZlcmxhcChwQm94LCBzQm94KSkge1xuICAgICAgICBzLmNvbGxlY3RlZCA9IHRydWU7XG4gICAgICAgIHMuc3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB0aGlzLnNoYXJkc0NvbGxlY3RlZCsrO1xuICAgICAgICB0aGlzLnNjb3JlICs9IHMub3B0aW9uYWwgPyAyNTAgOiAxMjU7XG4gICAgICAgIHRoaXMuaG9va3MuYXVkaW8ucGxheVNmeCgnc2hhcmQnKTtcbiAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KHMueCwgcy55LCAweDRiZThmZiwgMTIpO1xuICAgICAgICB0aGlzLmNoZWNrUG9ydGFsVW5sb2NrKCk7XG4gICAgICAgIHRoaXMuc3luY1VJKHRydWUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENoZWNrIHBvcnRhbCBlbnRyeVxuICAgIGNvbnN0IHBvcnRhbEJveDogUmVjdCA9IHtcbiAgICAgIHg6IHRoaXMubGV2ZWxEZWYucG9ydGFsLnggLSAzNixcbiAgICAgIHk6IHRoaXMubGV2ZWxEZWYucG9ydGFsLnkgLSA5NixcbiAgICAgIHc6IDcyLFxuICAgICAgaDogOTYsXG4gICAgfTtcbiAgICBpZiAocmVjdHNPdmVybGFwKHBCb3gsIHBvcnRhbEJveCkpIHtcbiAgICAgIGlmICh0aGlzLnBvcnRhbFVubG9ja2VkKSB7XG4gICAgICAgIHRoaXMucGxheWVyLnZpY3RvcmlvdXMgPSB0cnVlO1xuICAgICAgICB0aGlzLnBsYXllci5zdGF0ZSA9ICd2aWN0b3J5JztcbiAgICAgICAgdGhpcy5zY29yZSArPSB0aGlzLnBsYXllci5saXZlcyAqIDIwMDtcbiAgICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdwb3J0YWxFbnRlcicpO1xuICAgICAgICB0aGlzLnNwYXduQnVyc3QodGhpcy5sZXZlbERlZi5wb3J0YWwueCwgdGhpcy5sZXZlbERlZi5wb3J0YWwueSAtIDQ4LCAweDU3ZjBmZiwgMjYpO1xuICAgICAgICB0aGlzLnZpY3RvcnlTZXF1ZW5jZVRpbWVyID0gMC43NTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGJvc3NBbGl2ZSA9IHRoaXMuYm9zcyAmJiB0aGlzLmJvc3Muc3RhdGUgIT09ICdkZWZlYXRlZCc7XG4gICAgICAgIGNvbnN0IG1zZyA9IGJvc3NBbGl2ZVxuICAgICAgICAgID8gYERlZmVhdCAke3RoaXMuYm9zcyEuZGVmLm5hbWV9ICYgY29sbGVjdCAke3RoaXMubGV2ZWxEZWYucmVxdWlyZWRTaGFyZHN9IFJpZnQgU2hhcmRzIWBcbiAgICAgICAgICA6IGBDb2xsZWN0ICR7dGhpcy5sZXZlbERlZi5yZXF1aXJlZFNoYXJkcyAtIHRoaXMuc2hhcmRzQ29sbGVjdGVkfSBtb3JlIFJpZnQgU2hhcmQocykgdG8gdW5sb2NrIHRoZSBQb3J0YWwhYDtcbiAgICAgICAgdGhpcy5ob29rcy51aS5zaG93QmFubmVyKG1zZywgdHJ1ZSwgMjIwMCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja1BvcnRhbFVubG9jaygpOiB2b2lkIHtcbiAgICBjb25zdCBib3NzQ2xlYXJlZCA9ICF0aGlzLmJvc3MgfHwgdGhpcy5ib3NzLnN0YXRlID09PSAnZGVmZWF0ZWQnO1xuICAgIGlmICghdGhpcy5wb3J0YWxVbmxvY2tlZCAmJiB0aGlzLnNoYXJkc0NvbGxlY3RlZCA+PSB0aGlzLmxldmVsRGVmLnJlcXVpcmVkU2hhcmRzICYmIGJvc3NDbGVhcmVkKSB7XG4gICAgICB0aGlzLnBvcnRhbFVubG9ja2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMucG9ydGFsU3ByaXRlLnNldEFscGhhKDEpO1xuICAgICAgdGhpcy5ob29rcy5hdWRpby5wbGF5U2Z4KCdwb3J0YWxVbmxvY2snKTtcbiAgICAgIHRoaXMuaG9va3MudWkuc2hvd0Jhbm5lcignUklGVCBQT1JUQUwgVU5MT0NLRUQhIFByb2NlZWQgdG8gdGhlIGV4aXQhJywgZmFsc2UsIDMwMDApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25CdXJzdCh4OiBudW1iZXIsIHk6IG51bWJlciwgY29sb3I6IG51bWJlciwgY291bnQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgaWYgKHRoaXMucGFydGljbGVzLmxlbmd0aCA+IDE0MCkgYnJlYWs7XG4gICAgICBjb25zdCBhbmdsZSA9IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMjtcbiAgICAgIGNvbnN0IHNwZCA9IDQ1ICsgTWF0aC5yYW5kb20oKSAqIDE3MDtcbiAgICAgIGNvbnN0IG1heExpZmUgPSAwLjI1ICsgTWF0aC5yYW5kb20oKSAqIDAuMzU7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgeCxcbiAgICAgICAgeSxcbiAgICAgICAgdng6IE1hdGguY29zKGFuZ2xlKSAqIHNwZCxcbiAgICAgICAgdnk6IE1hdGguc2luKGFuZ2xlKSAqIHNwZCAtIDQwLFxuICAgICAgICBzaXplOiAyLjUgKyBNYXRoLnJhbmRvbSgpICogMy41LFxuICAgICAgICBjb2xvcixcbiAgICAgICAgYWxwaGE6IDEsXG4gICAgICAgIGxpZmU6IG1heExpZmUsXG4gICAgICAgIG1heExpZmUsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBhcnRpY2xlcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucGFydGljbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wYXJ0aWNsZXNbaV07XG4gICAgICBwLmxpZmUgLT0gZHQ7XG4gICAgICBpZiAocC5saWZlIDw9IDApIHtcbiAgICAgICAgdGhpcy5wYXJ0aWNsZXMuc3BsaWNlKGksIDEpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIHAueCArPSBwLnZ4ICogZHQ7XG4gICAgICBwLnkgKz0gcC52eSAqIGR0O1xuICAgICAgcC52eSArPSAzMjAgKiBkdDtcbiAgICAgIHAuYWxwaGEgPSBwLmxpZmUgLyBwLm1heExpZmU7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVXZWF0aGVyKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gTWF0aC5tYXgoODAwLCB0aGlzLnNjYWxlLndpZHRoKTtcbiAgICBjb25zdCBoID0gTWF0aC5tYXgoNDUwLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgZm9yIChjb25zdCBmIG9mIHRoaXMud2VhdGhlcikge1xuICAgICAgZi54ICs9IGYudnggKiBkdDtcbiAgICAgIGYueSArPSBmLnZ5ICogZHQ7XG4gICAgICBpZiAoZi54IDwgLTEwKSBmLnggPSB3ICsgMTA7XG4gICAgICBpZiAoZi54ID4gdyArIDEwKSBmLnggPSAtMTA7XG4gICAgICBpZiAoZi55IDwgLTEwKSBmLnkgPSBoICsgMTA7XG4gICAgICBpZiAoZi55ID4gaCArIDEwKSBmLnkgPSAtMTA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyU2hha2UoZHVyYXRpb246IG51bWJlciwgaW50ZW5zaXR5OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNoYWtlVGltZXIgPSBNYXRoLm1heCh0aGlzLnNoYWtlVGltZXIsIGR1cmF0aW9uKTtcbiAgICB0aGlzLnNoYWtlSW50ZW5zaXR5ID0gTWF0aC5tYXgodGhpcy5zaGFrZUludGVuc2l0eSwgaW50ZW5zaXR5KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FtZXJhKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjb25zdCB0YXJnZXRYID0gdGhpcy5wbGF5ZXIueCArIHRoaXMucGxheWVyLmZhY2luZyAqIDY1IC0gY2FtLndpZHRoICogMC40MjtcbiAgICBjb25zdCB0YXJnZXRZID0gdGhpcy5wbGF5ZXIueSAtIGNhbS5oZWlnaHQgKiAwLjYyO1xuICAgIGNhbS5zY3JvbGxYICs9ICh0YXJnZXRYIC0gY2FtLnNjcm9sbFgpICogTWF0aC5taW4oMSwgZHQgKiA3LjUpO1xuICAgIGNhbS5zY3JvbGxZICs9ICh0YXJnZXRZIC0gY2FtLnNjcm9sbFkpICogTWF0aC5taW4oMSwgZHQgKiA1LjApO1xuXG4gICAgaWYgKHRoaXMuc2hha2VUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuc2hha2VUaW1lciAtPSBkdDtcbiAgICAgIGNhbS5zY3JvbGxYICs9IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIHRoaXMuc2hha2VJbnRlbnNpdHk7XG4gICAgICBjYW0uc2Nyb2xsWSArPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiB0aGlzLnNoYWtlSW50ZW5zaXR5O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNoYWtlSW50ZW5zaXR5ID0gMDtcbiAgICB9XG5cbiAgICAvLyBQYXJhbGxheCBzY3JvbGxpbmcgb24gYmFja2dyb3VuZCBUaWxlU3ByaXRlXG4gICAgdGhpcy5iZ1RpbGUudGlsZVBvc2l0aW9uWCA9IGNhbS5zY3JvbGxYICogMC4yODtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyV29ybGQoKTogdm9pZCB7XG4gICAgY29uc3QgdGhlbWUgPSBXT1JMRF9USEVNRVNbdGhpcy5sZXZlbERlZi53b3JsZF07XG4gICAgY29uc3QgZyA9IHRoaXMud29ybGRHZng7XG4gICAgY29uc3QgZnggPSB0aGlzLmZ4R2Z4O1xuICAgIGcuY2xlYXIoKTtcbiAgICBmeC5jbGVhcigpO1xuXG4gICAgLy8gMS4gRHJhdyBwbGF0Zm9ybXMgd2l0aCBzdHJvbmcgaGlnaC1jb250cmFzdCBvdXRsaW5lcyAoY3JpdGljYWwgZm9yIEhpbWFsIFdvcmxkIHNub3cgdmlzaWJpbGl0eSEpXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGxhdGZvcm1zKSB7XG4gICAgICBpZiAocC5jb2xsYXBzZVN0YXRlID09PSAnZmFsbGVuJykgY29udGludWU7XG4gICAgICBjb25zdCBzaGFrZVggPSBwLmNvbGxhcHNlU3RhdGUgPT09ICdzaGFraW5nJyA/IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDUgOiAwO1xuICAgICAgY29uc3QgcHggPSBwLnggKyBzaGFrZVg7XG4gICAgICBjb25zdCBweSA9IHAueTtcblxuICAgICAgbGV0IGZpbGwgPSB0aGVtZS5wbGF0Zm9ybUZpbGw7XG4gICAgICBpZiAocC5kZWYua2luZCA9PT0gJ2JyaWRnZScpIGZpbGwgPSB0aGVtZS5icmlkZ2VGaWxsO1xuICAgICAgZWxzZSBpZiAocC5kZWYua2luZCA9PT0gJ21vdmluZycpIGZpbGwgPSB0aGVtZS5tb3ZpbmdGaWxsO1xuICAgICAgZWxzZSBpZiAocC5kZWYua2luZCA9PT0gJ2NvbGxhcHNpbmcnKSBmaWxsID0gdGhlbWUuY29sbGFwc2luZ0ZpbGw7XG5cbiAgICAgIC8vIERhcmsgb3V0ZXIgYm9yZGVyIGZvciBzdHJvbmcgY29udHJhc3RcbiAgICAgIGcuZmlsbFN0eWxlKHRoZW1lLnBsYXRmb3JtT3V0bGluZSwgMSk7XG4gICAgICBnLmZpbGxSb3VuZGVkUmVjdChweCAtIDMsIHB5IC0gMywgcC53ICsgNiwgcC5oICsgNiwgNSk7XG5cbiAgICAgIC8vIE1haW4gYm9keVxuICAgICAgZy5maWxsU3R5bGUoZmlsbCwgMSk7XG4gICAgICBnLmZpbGxSb3VuZGVkUmVjdChweCwgcHksIHAudywgcC5oLCA0KTtcblxuICAgICAgLy8gU2N1bHB0ZWQgc3RvbmUvcm9jayBzdHJhdGEgdGV4dHVyZSBsaW5lcyBmb3IgcmljaCBkZXB0aFxuICAgICAgaWYgKHAuaCA+PSA0MCkge1xuICAgICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMC4wNSk7XG4gICAgICAgIGcuZmlsbFJlY3QocHggKyA0LCBweSArIDE2LCBwLncgLSA4LCA2KTtcbiAgICAgICAgZy5maWxsU3R5bGUoMHgwMDAwMDAsIDAuMTYpO1xuICAgICAgICBmb3IgKGxldCBzeSA9IHB5ICsgMjg7IHN5IDwgcHkgKyBwLmggLSAxMDsgc3kgKz0gMjYpIHtcbiAgICAgICAgICBnLmZpbGxSZWN0KHB4ICsgNCwgc3ksIHAudyAtIDgsIDMpO1xuICAgICAgICB9XG4gICAgICAgIGZvciAobGV0IHN4ID0gcHggKyAzNjsgc3ggPCBweCArIHAudyAtIDIwOyBzeCArPSA1OCkge1xuICAgICAgICAgIGcuZmlsbFJlY3Qoc3gsIHB5ICsgMTQsIDMsIE1hdGgubWluKHAuaCAtIDIwLCA0NCkpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIFRvcCBjYXAgKG1vc3MgLyB2b2xjYW5pYyBjcnVzdCAvIHNub3ctaWNlIGNhcClcbiAgICAgIGlmIChwLmRlZi5raW5kICE9PSAnbG93X2NlaWxpbmcnKSB7XG4gICAgICAgIGcuZmlsbFN0eWxlKHAuZGVmLmtpbmQgPT09ICdpY2UnID8gMHhkOGY1ZmYgOiB0aGVtZS5wbGF0Zm9ybVRvcCwgMSk7XG4gICAgICAgIGcuZmlsbFJlY3QocHggKyAyLCBweSArIDEsIHAudyAtIDQsIDgpO1xuICAgICAgICAvLyBEYXJrIHNlcGFyYXRpb24gbGluZSBiZW5lYXRoIHNub3cgY2FwIGZvciBjcmlzcCBzaWxob3VldHRlXG4gICAgICAgIGcuZmlsbFN0eWxlKHRoZW1lLnBsYXRmb3JtT3V0bGluZSwgMC43NSk7XG4gICAgICAgIGcuZmlsbFJlY3QocHggKyAyLCBweSArIDksIHAudyAtIDQsIDIpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gTG93LWNlaWxpbmcgcm9jay9pY2ljbGUgb3Zlcmhhbmcgd2l0aCBjbGVhciBkb3dud2FyZCBjaGV2cm9uIGN1ZVxuICAgICAgICBnLmZpbGxTdHlsZSgweDdiZTJmZiwgMC44NSk7XG4gICAgICAgIGZvciAobGV0IGl4ID0gcHggKyAxNDsgaXggPCBweCArIHAudyAtIDE0OyBpeCArPSAyNCkge1xuICAgICAgICAgIGcuZmlsbFRyaWFuZ2xlKGl4IC0gNiwgcHkgKyBwLmgsIGl4ICsgNiwgcHkgKyBwLmgsIGl4LCBweSArIHAuaCArIDkpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIENyYWNrcyBvbiBjb2xsYXBzaW5nIHBsYXRmb3Jtc1xuICAgICAgaWYgKHAuZGVmLmtpbmQgPT09ICdjb2xsYXBzaW5nJykge1xuICAgICAgICBnLmxpbmVTdHlsZSgyLCAweDExMGEwOCwgMC44NSk7XG4gICAgICAgIGcubGluZUJldHdlZW4ocHggKyBwLncgKiAwLjMsIHB5ICsgNCwgcHggKyBwLncgKiAwLjM4LCBweSArIHAuaCAtIDQpO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKHB4ICsgcC53ICogMC42OCwgcHkgKyA0LCBweCArIHAudyAqIDAuNiwgcHkgKyBwLmggLSA0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBEcmF3IGhhemFyZHNcbiAgICBmb3IgKGNvbnN0IGggb2YgdGhpcy5oYXphcmRzKSB7XG4gICAgICBpZiAoaC5kZWYua2luZCA9PT0gJ3NwaWtlcycpIHtcbiAgICAgICAgY29uc3QgY291bnQgPSBNYXRoLm1heCgyLCBNYXRoLmZsb29yKGgudyAvIDE2KSk7XG4gICAgICAgIGNvbnN0IHN3ID0gaC53IC8gY291bnQ7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgICAgIGNvbnN0IHN4ID0gaC54ICsgaSAqIHN3O1xuICAgICAgICAgIGcuZmlsbFN0eWxlKHRoZW1lLnNwaWtlT3V0bGluZSwgMSk7XG4gICAgICAgICAgZy5maWxsVHJpYW5nbGUoc3ggLSAxLCBoLnkgKyBoLmgsIHN4ICsgc3cgKyAxLCBoLnkgKyBoLmgsIHN4ICsgc3cgLyAyLCBoLnkgLSAyKTtcbiAgICAgICAgICBnLmZpbGxTdHlsZSh0aGVtZS5zcGlrZUZpbGwsIDEpO1xuICAgICAgICAgIGcuZmlsbFRyaWFuZ2xlKHN4ICsgMiwgaC55ICsgaC5oLCBzeCArIHN3IC0gMiwgaC55ICsgaC5oLCBzeCArIHN3IC8gMiwgaC55ICsgMik7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoaC5kZWYua2luZCA9PT0gJ2xhdmEnKSB7XG4gICAgICAgIGcuZmlsbFN0eWxlKDB4ZDkzODE0LCAwLjk0KTtcbiAgICAgICAgZy5maWxsUmVjdChoLngsIGgueSwgaC53LCBoLmgpO1xuICAgICAgICBnLmZpbGxTdHlsZSgweGZmYTcyNiwgMC45KTtcbiAgICAgICAgY29uc3Qgd2F2ZSA9IE1hdGguc2luKHRoaXMud29ybGRDbG9jayAqIDQuNSkgKiA0O1xuICAgICAgICBnLmZpbGxSZWN0KGgueCwgaC55ICsgd2F2ZSAqIDAuMywgaC53LCA4KTtcbiAgICAgIH0gZWxzZSBpZiAoaC5kZWYua2luZCA9PT0gJ2JhcnJpZXInKSB7XG4gICAgICAgIC8vIEVtaXR0ZXJzIHRvcCAmIGJvdHRvbVxuICAgICAgICBnLmZpbGxTdHlsZSgweDE0MTgyNCwgMSk7XG4gICAgICAgIGcuZmlsbFJlY3QoaC54IC0gNCwgaC55IC0gNiwgaC53ICsgOCwgMTApO1xuICAgICAgICBnLmZpbGxSZWN0KGgueCAtIDQsIGgueSArIGguaCAtIDQsIGgudyArIDgsIDEwKTtcbiAgICAgICAgaWYgKGguYWN0aXZlKSB7XG4gICAgICAgICAgZnguZmlsbFN0eWxlKDB4Yzg1NWZmLCAwLjQ1KTtcbiAgICAgICAgICBmeC5maWxsUmVjdChoLnggLSA0LCBoLnksIGgudyArIDgsIGguaCk7XG4gICAgICAgICAgZnguZmlsbFN0eWxlKDB4NjRmMGZmLCAwLjk1KTtcbiAgICAgICAgICBmeC5maWxsUmVjdChoLnggKyA0LCBoLnksIGgudyAtIDgsIGguaCk7XG4gICAgICAgIH0gZWxzZSBpZiAoaC53YXJuaW5nKSB7XG4gICAgICAgICAgZngubGluZVN0eWxlKDIsIDB4ZmY1NTc3LCAwLjg1KTtcbiAgICAgICAgICBmeC5saW5lQmV0d2VlbihoLnggKyBoLncgLyAyLCBoLnksIGgueCArIGgudyAvIDIsIGgueSArIGguaCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoaC5kZWYua2luZCA9PT0gJ2ZhbGxpbmdfcm9jaycpIHtcbiAgICAgICAgaWYgKGgud2FybmluZykge1xuICAgICAgICAgIGNvbnN0IHB1bHNlID0gMC41NSArIE1hdGguc2luKHRoaXMud29ybGRDbG9jayAqIDE4KSAqIDAuNDU7XG4gICAgICAgICAgZngubGluZVN0eWxlKDIsIDB4ZmY0NzY5LCBwdWxzZSAqIDAuNjUpO1xuICAgICAgICAgIGZ4LmxpbmVCZXR3ZWVuKGgub3JpZ2luWCArIGgudyAvIDIsIGgub3JpZ2luWSArIDIwLCBoLm9yaWdpblggKyBoLncgLyAyLCB0aGlzLmxldmVsRGVmLmhlaWdodCAtIDExMCk7XG4gICAgICAgICAgZnguZmlsbFN0eWxlKDB4ZmYzYjVjLCBwdWxzZSk7XG4gICAgICAgICAgZnguZmlsbFRyaWFuZ2xlKFxuICAgICAgICAgICAgaC5vcmlnaW5YICsgaC53IC8gMixcbiAgICAgICAgICAgIGgub3JpZ2luWSAtIDEyLFxuICAgICAgICAgICAgaC5vcmlnaW5YICsgaC53IC8gMiAtIDE0LFxuICAgICAgICAgICAgaC5vcmlnaW5ZICsgMTQsXG4gICAgICAgICAgICBoLm9yaWdpblggKyBoLncgLyAyICsgMTQsXG4gICAgICAgICAgICBoLm9yaWdpblkgKyAxNFxuICAgICAgICAgICk7XG4gICAgICAgIH0gZWxzZSBpZiAoaC5hY3RpdmUpIHtcbiAgICAgICAgICBmeC5maWxsU3R5bGUoMHgwOTBkMTYsIDEpO1xuICAgICAgICAgIGZ4LmZpbGxDaXJjbGUoaC54ICsgaC53IC8gMiwgaC55ICsgaC5oIC8gMiwgaC53ICogMC41NCk7XG4gICAgICAgICAgZnguZmlsbFN0eWxlKDB4NTU2NDdhLCAxKTtcbiAgICAgICAgICBmeC5maWxsQ2lyY2xlKGgueCArIGgudyAvIDIsIGgueSArIGguaCAvIDIsIGgudyAqIDAuNDUpO1xuICAgICAgICAgIGZ4LmZpbGxTdHlsZSgweGM4ZTRmZiwgMC43KTtcbiAgICAgICAgICBmeC5maWxsQ2lyY2xlKGgueCArIGgudyAqIDAuMzgsIGgueSArIGguaCAqIDAuMzUsIGgudyAqIDAuMTYpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGguZGVmLmtpbmQgPT09ICdzbm93X3NsaWRlJykge1xuICAgICAgICBpZiAoaC53YXJuaW5nKSB7XG4gICAgICAgICAgY29uc3QgcHVsc2UgPSAwLjUgKyBNYXRoLnNpbih0aGlzLndvcmxkQ2xvY2sgKiAxOCkgKiAwLjU7XG4gICAgICAgICAgZnguZmlsbFN0eWxlKDB4ZmYzYjVjLCBwdWxzZSk7XG4gICAgICAgICAgZnguZmlsbFJvdW5kZWRSZWN0KGgub3JpZ2luWCAtIDI0LCBoLm9yaWdpblkgLSAxMCwgNDgsIDI4LCA2KTtcbiAgICAgICAgICBmeC5saW5lU3R5bGUoMywgMHhmZmNmNTYsIHB1bHNlKTtcbiAgICAgICAgICBjb25zdCBkaXIgPSBoLmRlZi5kaXJlY3Rpb24gPz8gLTE7XG4gICAgICAgICAgZngubGluZUJldHdlZW4oaC5vcmlnaW5YLCBoLm9yaWdpblkgKyAxNCwgaC5vcmlnaW5YICsgZGlyICogOTUsIGgub3JpZ2luWSArIDE0KTtcbiAgICAgICAgfSBlbHNlIGlmIChoLmFjdGl2ZSkge1xuICAgICAgICAgIC8vIERhcmstb3V0bGluZWQgcm9sbGluZyBzbm93IHdhdmUgc28gaXQgc3RhbmRzIG91dCBzaGFycGx5IGFnYWluc3QgSGltYWwgc25vdyFcbiAgICAgICAgICBmeC5maWxsU3R5bGUoMHgwYTE3MmUsIDAuOTUpO1xuICAgICAgICAgIGZ4LmZpbGxSb3VuZGVkUmVjdChoLnggLSAzLCBoLnkgLSAzLCBoLncgKyA2LCBoLmggKyA2LCAxMCk7XG4gICAgICAgICAgZnguZmlsbFN0eWxlKDB4OWJlMmZmLCAwLjk1KTtcbiAgICAgICAgICBmeC5maWxsUm91bmRlZFJlY3QoaC54LCBoLnksIGgudywgaC5oLCA4KTtcbiAgICAgICAgICBmeC5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOSk7XG4gICAgICAgICAgZnguZmlsbFJvdW5kZWRSZWN0KGgueCArIDYsIGgueSArIDQsIGgudyAtIDE0LCBoLmggKiAwLjQyLCA1KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFBvcnRhbCBhdXJhIHdoZW4gdW5sb2NrZWRcbiAgICBpZiAodGhpcy5wb3J0YWxVbmxvY2tlZCkge1xuICAgICAgY29uc3QgcHVsc2UgPSAzOCArIE1hdGguc2luKHRoaXMud29ybGRDbG9jayAqIDUpICogNjtcbiAgICAgIGZ4LmxpbmVTdHlsZSgzLCAweDU3ZjBmZiwgMC44KTtcbiAgICAgIGZ4LnN0cm9rZUNpcmNsZSh0aGlzLmxldmVsRGVmLnBvcnRhbC54LCB0aGlzLmxldmVsRGVmLnBvcnRhbC55IC0gNTIsIHB1bHNlKTtcbiAgICB9XG5cbiAgICAvLyA0LiBTeW5jIGVuZW15IHNwcml0ZXMgJiBkcmF3IGFpbWluZyBsYXNlcnNcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuZW5lbXlTcHJpdGVzLmdldChlLmlkKTtcbiAgICAgIGlmICghc3ApIGNvbnRpbnVlO1xuICAgICAgaWYgKGUuc3RhdGUgPT09ICdkZWFkJykge1xuICAgICAgICBzcC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBzcC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgY29uc3QgYm9iUmF0ZSA9IGUuY2hhc2luZyA/IDE2IDogODtcbiAgICAgIGNvbnN0IGJvYiA9IGUudHlwZSA9PT0gJ3BhdHJvbCcgfHwgZS50eXBlID09PSAnYXJtb3JlZCcgPyBNYXRoLmFicyhNYXRoLnNpbihlLnBoYXNlQ2xvY2sgKiBib2JSYXRlKSkgKiAoZS5jaGFzaW5nID8gNC41IDogMykgOiAwO1xuICAgICAgc3Auc2V0UG9zaXRpb24oZS54LCBlLnkgLSBib2IpO1xuICAgICAgc3Auc2V0RmxpcFgoZS5mYWNpbmcgPCAwKTtcbiAgICAgIGlmIChlLmh1cnRGbGFzaCA+IDApIHtcbiAgICAgICAgc3Auc2V0VGludCgweGZmZmZmZikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNwLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgfVxuXG4gICAgICAvLyBEcmF3IGNsZWFyIGFpbWluZyB3YXJuaW5nIGxhc2VyIGZvciBIaW1hbCBndW5uZXJzICYgQWJ5c3Mgc2hvb3RlcnNcbiAgICAgIGlmIChlLnN0YXRlID09PSAnYWltaW5nJykge1xuICAgICAgICBjb25zdCBwdWxzZSA9IDAuNSArIE1hdGguc2luKHRoaXMud29ybGRDbG9jayAqIDI2KSAqIDAuNTtcbiAgICAgICAgY29uc3QgbXggPSBlLnggKyAoZS5maXJlQXhpcyA9PT0gJ2hvcml6b250YWwnID8gZS5haW1EaXJYICogMjIgOiAwKTtcbiAgICAgICAgY29uc3QgbXkgPSBlLmZpcmVBeGlzID09PSAnaG9yaXpvbnRhbCcgPyBlLnkgLSAzNiA6IGUueSAtIDE2O1xuICAgICAgICBjb25zdCBleCA9IG14ICsgZS5haW1EaXJYICogNDIwO1xuICAgICAgICBjb25zdCBleSA9IG15ICsgZS5haW1EaXJZICogMzIwO1xuICAgICAgICBmeC5saW5lU3R5bGUoMi41LCAweGZmMmU1NSwgMC41ICsgcHVsc2UgKiAwLjUpO1xuICAgICAgICBmeC5saW5lQmV0d2VlbihteCwgbXksIGV4LCBleSk7XG4gICAgICAgIC8vIEJyaWdodCB3YXJuaW5nIGV4Y2xhbWF0aW9uIHJpbmcgYWJvdmUgZW5lbXkgaGVhZFxuICAgICAgICBmeC5maWxsU3R5bGUoMHhmZjJlNTUsIDAuOTUpO1xuICAgICAgICBmeC5maWxsQ2lyY2xlKGUueCwgZS55IC0gZS5oIC0gMTQsIDcgKyBwdWxzZSAqIDIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIFN5bmMgQm9zcyBzcHJpdGVcbiAgICBpZiAodGhpcy5ib3NzICYmIHRoaXMuYm9zc1Nwcml0ZSkge1xuICAgICAgaWYgKHRoaXMuYm9zcy5zdGF0ZSA9PT0gJ2RlZmVhdGVkJykge1xuICAgICAgICB0aGlzLmJvc3NTcHJpdGUuc2V0QWxwaGEoTWF0aC5tYXgoMCwgMSAtIHRoaXMuYm9zcy5kZWZlYXRUaW1lciAqIDEuNCkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5ib3NzU3ByaXRlLnNldEFscGhhKDEpO1xuICAgICAgICB0aGlzLmJvc3NTcHJpdGUuc2V0UG9zaXRpb24odGhpcy5ib3NzLngsIHRoaXMuYm9zcy55KTtcbiAgICAgICAgLy8gZW5lbXlfYm9zcyBzcHJpdGUgbmF0aXZlbHkgZmFjZXMgTEVGVCwgc28gZmxpcCB3aGVuIGZhY2luZyBSSUdIVFxuICAgICAgICB0aGlzLmJvc3NTcHJpdGUuc2V0RmxpcFgodGhpcy5ib3NzLmZhY2luZyA+IDApO1xuICAgICAgICBpZiAodGhpcy5ib3NzLmh1cnRGbGFzaCA+IDApIHtcbiAgICAgICAgICB0aGlzLmJvc3NTcHJpdGUuc2V0VGludCgweGZmZmZmZikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLmJvc3Muc3RhdGUgPT09ICd0ZWxlZ3JhcGgnKSB7XG4gICAgICAgICAgdGhpcy5ib3NzU3ByaXRlLnNldFRpbnQoMHhmZjU1NzcpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuYm9zcy5zdGF0ZSA9PT0gJ3Z1bG5lcmFibGUnKSB7XG4gICAgICAgICAgdGhpcy5ib3NzU3ByaXRlLnNldFRpbnQoMHg3MmYwZmYpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuYm9zcy5kZWYuaWQgPT09ICd3aWxkc19ndWFyZGlhbicpIHtcbiAgICAgICAgICB0aGlzLmJvc3NTcHJpdGUuc2V0VGludCgweDllZThhNikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5ib3NzLmRlZi5pZCA9PT0gJ2FieXNzX2RyZWFkbm91Z2h0Jykge1xuICAgICAgICAgIHRoaXMuYm9zc1Nwcml0ZS5zZXRUaW50KDB4ZmZhMDdhKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmJvc3NTcHJpdGUuY2xlYXJUaW50KCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA2LiBTeW5jIFBsYXllciBzcHJpdGUgKyBFbmVyZ3kgQmxhc3RlciBNdXp6bGUgRmxhc2hcbiAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRQb3NpdGlvbih0aGlzLnBsYXllci54LCB0aGlzLnBsYXllci55ICsgNCk7XG4gICAgdGhpcy5wbGF5ZXJTcHJpdGUuc2V0RmxpcFgodGhpcy5wbGF5ZXIuZmFjaW5nIDwgMCk7XG4gICAgdGhpcy5wbGF5ZXJTcHJpdGUuc2V0RnJhbWUodGhpcy5wbGF5ZXIuZ2V0U3ByaXRlRnJhbWVJbmRleCgpKTtcblxuICAgIC8vIFN1YnRsZSBzcXVhc2ggd2hlbiBzbGlkaW5nL2Nyb3VjaGluZyBzbyBsb3cgcHJvZmlsZSByZWFkcyB1bm1pc3Rha2FibHlcbiAgICBjb25zdCBzeSA9IHRoaXMucGxheWVyLmNyb3VjaGluZyB8fCB0aGlzLnBsYXllci5zbGlkaW5nID8gMC4xODUgOiAwLjI0O1xuICAgIGNvbnN0IHN4ID0gdGhpcy5wbGF5ZXIuc2xpZGluZyA/IDAuMjY1IDogMC4yNDtcbiAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRTY2FsZShzeCwgc3kpO1xuXG4gICAgaWYgKHRoaXMucGxheWVyLmludnVsblRpbWVyID4gMCAmJiBNYXRoLmZsb29yKHRoaXMud29ybGRDbG9jayAqIDE4KSAlIDIgPT09IDAgJiYgIXRoaXMucGxheWVyLmRlYWQpIHtcbiAgICAgIHRoaXMucGxheWVyU3ByaXRlLnNldEFscGhhKDAuNSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGxheWVyU3ByaXRlLnNldEFscGhhKDEpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLm11enpsZUZsYXNoVGltZXIgPiAwICYmICF0aGlzLnBsYXllci5kZWFkKSB7XG4gICAgICBjb25zdCBtdXp6bGUgPSB0aGlzLnBsYXllci5nZXRNdXp6bGVQb3NpdGlvbigpO1xuICAgICAgY29uc3QgZGlyID0gdGhpcy5wbGF5ZXIuZmFjaW5nO1xuICAgICAgY29uc3QgcmF0aW8gPSB0aGlzLm11enpsZUZsYXNoVGltZXIgLyAwLjA2NTtcbiAgICAgIGNvbnN0IHIgPSAxMCArIHJhdGlvICogNztcbiAgICAgIC8vIE91dGVyIGN5YW4gYmxvb21cbiAgICAgIGZ4LmZpbGxTdHlsZSgweDRiZThmZiwgMC41NSAqIHJhdGlvKTtcbiAgICAgIGZ4LmZpbGxDaXJjbGUobXV6emxlLnggKyBkaXIgKiA0LCBtdXp6bGUueSwgciAqIDEuMTUpO1xuICAgICAgLy8gRGlyZWN0aW9uYWwgbXV6emxlIGNvbmUgZmxhcmVcbiAgICAgIGZ4LmZpbGxTdHlsZSgweDllZjdmZiwgMC45KTtcbiAgICAgIGZ4LmZpbGxUcmlhbmdsZShcbiAgICAgICAgbXV6emxlLngsXG4gICAgICAgIG11enpsZS55IC0gNyAqIHJhdGlvLFxuICAgICAgICBtdXp6bGUueCxcbiAgICAgICAgbXV6emxlLnkgKyA3ICogcmF0aW8sXG4gICAgICAgIG11enpsZS54ICsgZGlyICogKDIyICogcmF0aW8gKyA2KSxcbiAgICAgICAgbXV6emxlLnlcbiAgICAgICk7XG4gICAgICAvLyBCcmlnaHQgd2hpdGUgaG90IGNvcmVcbiAgICAgIGZ4LmZpbGxTdHlsZSgweGZmZmZmZiwgMC45NSk7XG4gICAgICBmeC5maWxsQ2lyY2xlKG11enpsZS54ICsgZGlyICogMywgbXV6emxlLnksIDUuNSAqIHJhdGlvICsgMik7XG4gICAgfVxuXG4gICAgLy8gNy4gRHJhdyBwcm9qZWN0aWxlcyAoaGlnaC1jb250cmFzdCBkYXJrIG91dGVyIHJpbmcgKyBicmlnaHQgY29yZSArIHBsYXNtYSB0cmFpbCBmb3IgcGxheWVyIHNob3RzKVxuICAgIGZvciAoY29uc3QgcHIgb2YgdGhpcy5wcm9qZWN0aWxlcykge1xuICAgICAgaWYgKHByLmZyb21QbGF5ZXIpIHtcbiAgICAgICAgY29uc3QgZGlyID0gcHIudnggPj0gMCA/IDEgOiAtMTtcbiAgICAgICAgLy8gU29mdCB0cmFpbGluZyBlbmVyZ3kgd2FrZVxuICAgICAgICBmeC5maWxsU3R5bGUoMHg0YmU4ZmYsIDAuMzUpO1xuICAgICAgICBmeC5maWxsUm91bmRlZFJlY3QoXG4gICAgICAgICAgcHIueCAtIHByLncgLyAyIC0gKGRpciA+IDAgPyAxNCA6IDApLFxuICAgICAgICAgIHByLnkgLSBwci5oIC8gMiAtIDEsXG4gICAgICAgICAgcHIudyArIDE0LFxuICAgICAgICAgIHByLmggKyAyLFxuICAgICAgICAgIDVcbiAgICAgICAgKTtcbiAgICAgICAgLy8gRGFyayBjcmlzcCBvdXRsaW5lIGZvciByZWFkYWJpbGl0eSBhZ2FpbnN0IHNub3cgJiBicmlnaHQgc2tpZXNcbiAgICAgICAgZnguZmlsbFN0eWxlKDB4MDYxMDFlLCAwLjk1KTtcbiAgICAgICAgZnguZmlsbFJvdW5kZWRSZWN0KHByLnggLSBwci53IC8gMiAtIDIuNSwgcHIueSAtIHByLmggLyAyIC0gMi41LCBwci53ICsgNSwgcHIuaCArIDUsIDUpO1xuICAgICAgICAvLyBHbG93aW5nIGN5YW4gZW5lcmd5IGJvbHRcbiAgICAgICAgZnguZmlsbFN0eWxlKHByLmNvbG9yLCAxKTtcbiAgICAgICAgZnguZmlsbFJvdW5kZWRSZWN0KHByLnggLSBwci53IC8gMiwgcHIueSAtIHByLmggLyAyLCBwci53LCBwci5oLCA0KTtcbiAgICAgICAgLy8gV2hpdGUtaG90IHBsYXNtYSBjb3JlXG4gICAgICAgIGZ4LmZpbGxTdHlsZSgweGZmZmZmZiwgMC45NSk7XG4gICAgICAgIGZ4LmZpbGxSb3VuZGVkUmVjdChwci54IC0gcHIudyAqIDAuMzUsIHByLnkgLSBwci5oICogMC4yNSwgcHIudyAqIDAuNywgcHIuaCAqIDAuNSwgMik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBmeC5maWxsU3R5bGUoMHgwNjA5MTIsIDEpO1xuICAgICAgICBmeC5maWxsUm91bmRlZFJlY3QocHIueCAtIHByLncgLyAyIC0gMywgcHIueSAtIHByLmggLyAyIC0gMywgcHIudyArIDYsIHByLmggKyA2LCA1KTtcbiAgICAgICAgZnguZmlsbFN0eWxlKHByLmNvbG9yLCAxKTtcbiAgICAgICAgZnguZmlsbFJvdW5kZWRSZWN0KHByLnggLSBwci53IC8gMiwgcHIueSAtIHByLmggLyAyLCBwci53LCBwci5oLCA0KTtcbiAgICAgICAgZnguZmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjkpO1xuICAgICAgICBmeC5maWxsUm91bmRlZFJlY3QocHIueCAtIHByLncgLyA0LCBwci55IC0gcHIuaCAvIDQsIHByLncgLyAyLCBwci5oIC8gMiwgMik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gOC4gRHJhdyBwYXJ0aWNsZXNcbiAgICBmb3IgKGNvbnN0IHB0IG9mIHRoaXMucGFydGljbGVzKSB7XG4gICAgICBmeC5maWxsU3R5bGUocHQuY29sb3IsIHB0LmFscGhhKTtcbiAgICAgIGZ4LmZpbGxDaXJjbGUocHQueCwgcHQueSwgcHQuc2l6ZSk7XG4gICAgfVxuXG4gICAgLy8gOS4gRHJhdyBzY3JlZW4tc3BhY2Ugd2VhdGhlciAoc3BvcmVzIC8gZW1iZXJzIC8gSGltYWwgYmxpenphcmQgc25vdylcbiAgICBjb25zdCB3ZyA9IHRoaXMud2VhdGhlckdmeDtcbiAgICB3Zy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgZiBvZiB0aGlzLndlYXRoZXIpIHtcbiAgICAgIHdnLmZpbGxTdHlsZSh0aGVtZS5wYXJ0aWNsZUNvbG9yLCBmLmFscGhhKTtcbiAgICAgIHdnLmZpbGxDaXJjbGUoZi54LCBmLnksIGYuc2l6ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVUkoZm9yY2U6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBub3cgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBpZiAoIWZvcmNlICYmIG5vdyAtIHRoaXMubGFzdEh1ZFN5bmMgPCA4MCkgcmV0dXJuO1xuICAgIHRoaXMubGFzdEh1ZFN5bmMgPSBub3c7XG5cbiAgICBjb25zdCBwcm9ncmVzcyA9XG4gICAgICB0aGlzLmxldmVsRGVmLndpZHRoID4gMFxuICAgICAgICA/IE1hdGgubWluKDEwMCwgTWF0aC5tYXgoMCwgKCh0aGlzLnBsYXllci54IC0gdGhpcy5sZXZlbERlZi5zcGF3bi54KSAvICh0aGlzLmxldmVsRGVmLnBvcnRhbC54IC0gdGhpcy5sZXZlbERlZi5zcGF3bi54KSkgKiAxMDApKVxuICAgICAgICA6IDA7XG5cbiAgICB0aGlzLmhvb2tzLnVpLnN5bmNTY3JlZW4oXG4gICAgICB0aGlzLmdldFJ1bnRpbWVTdGF0ZSgpLFxuICAgICAgdGhpcy5sZXZlbERlZi5uYW1lLFxuICAgICAgcHJvZ3Jlc3MsXG4gICAgICB0aGlzLmJvc3M/LmRlZi5uYW1lLFxuICAgICAgdGhpcy5ib3NzPy5waGFzZVxuICAgICk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IERpZmZpY3VsdHksIEVuZW15RGVmLCBIYXphcmREZWYsIExldmVsRGVmLCBQbGF0Zm9ybURlZiB9IGZyb20gJy4vdHlwZXMnO1xuXG4vKipcbiAqIEFsbCAxNSBkaXN0aW5jdCBsZXZlbHMgYWNyb3NzIDMgV29ybGRzOlxuICogIC0gV29ybGQgMTogVGhlIEZvcmdvdHRlbiBXaWxkcyAoTGV2ZWxzIDEtNSwgQm9zcyBvbiBMZXZlbCA1KVxuICogIC0gV29ybGQgMjogVGhlIEZyYWN0dXJlZCBBYnlzcyAoTGV2ZWxzIDYtMTAsIEJvc3Mgb24gTGV2ZWwgMTApXG4gKiAgLSBXb3JsZCAzOiBIaW1hbCBXb3JsZCAoTGV2ZWxzIDExLTE1LCBBTFdBWVMgZmluYWwgd29ybGQsIEJvc3Mgb24gTGV2ZWwgMTUpXG4gKlxuICogUGh5c2ljcyBpbnZhcmlhbnRzICh2ZXJpZmllZCBhZ2FpbnN0IHBsYXllciBqdW1wIHBoeXNpY3MpOlxuICogIC0gTWF4IGhvcml6b250YWwganVtcCBkaXN0YW5jZTogfjI0NyBweCAoMjc1IHB4IHdpdGggY295b3RlIHRpbWUpXG4gKiAgLSBNYXggdmVydGljYWwganVtcCBoZWlnaHQ6IH4xMjUgcHhcbiAqICAtIFN0YW5kaW5nIHBsYXllciBoZWlnaHQ6IDU0IHB4IHwgQ3JvdWNoL1NsaWRlIGhlaWdodDogMjggcHhcbiAqICAtIEV2ZXJ5IGdhcCA8PSAxNzAgcHggKHNjYWxlZCBzbGlnaHRseSBieSBkaWZmaWN1bHR5LCBtYXggPD0gMTk1IHB4IG9uIEhhcmQpXG4gKiAgLSBFdmVyeSB1cHdhcmQgc3RlcCA8PSA5MiBweFxuICogIC0gRXZlcnkgc3Bpa2UgY2x1c3RlciBsZWF2ZXMgZ2VuZXJvdXMgc2FmZSBsYW5kaW5nIHpvbmVzICg+PSA5MCBweClcbiAqICAtIEhpbWFsIGxvdy1jZWlsaW5ncyBzaXQgMzggcHggYWJvdmUgZmxvb3Igc28gc3RhbmRpbmcgKDU0IHB4KSBjYW5ub3QgcGFzcyxcbiAqICAgIHdoaWxlIGNyb3VjaGluZy9zbGlkaW5nICgyOCBweCkgZ2xpZGVzIGNsZWFubHkgdW5kZXJuZWF0aC5cbiAqL1xuXG5jb25zdCBGTE9PUl9ZID0gNTQwO1xuY29uc3QgTEVWRUxfSCA9IDY4MDtcblxuY29uc3QgQkFTRV9MRVZFTFM6IExldmVsRGVmW10gPSBbXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAgLy8gV09STEQgMSBcdTIwMTQgVEhFIEZPUkdPVFRFTiBXSUxEUyAoTGV2ZWxzIDFcdTIwMTM1KVxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpZDogMSxcbiAgICB3b3JsZDogMSxcbiAgICBuYW1lOiAnTW9zc3kgVGhyZXNob2xkJyxcbiAgICBzdWJ0aXRsZTogJ1RoZSBGb3Jnb3R0ZW4gV2lsZHMnLFxuICAgIHdpZHRoOiAyNDAwLFxuICAgIGhlaWdodDogTEVWRUxfSCxcbiAgICBzcGF3bjogeyB4OiA5MCwgeTogRkxPT1JfWSAtIDY0IH0sXG4gICAgcG9ydGFsOiB7IHg6IDIyNDAsIHk6IEZMT09SX1kgfSxcbiAgICByZXF1aXJlZFNoYXJkczogMyxcbiAgICB0aXA6ICdDb2xsZWN0IFJpZnQgU2hhcmRzIHRvIHVubG9jayB0aGUgUmlmdCBQb3J0YWwhIFNwYWNlIC8gVyB0byBKdW1wLCBMZWZ0IENsaWNrIC8gRW50ZXIgdG8gRmlyZS4nLFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyB4OiAwLCB5OiBGTE9PUl9ZLCB3OiA0ODAsIGg6IDE0MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiA1NzAsIHk6IEZMT09SX1kgLSAzMCwgdzogMzIwLCBoOiAxNzAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogOTgwLCB5OiBGTE9PUl9ZIC0gNzAsIHc6IDIyMCwgaDogMzAsIGtpbmQ6ICdicmlkZ2UnIH0sXG4gICAgICB7IHg6IDEyOTAsIHk6IEZMT09SX1kgLSAyMCwgdzogNDEwLCBoOiAxNjAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIE9wdGlvbmFsIGhpZ2ggYWxjb3ZlIGZvciBib251cyBzaGFyZFxuICAgICAgeyB4OiAxNDIwLCB5OiBGTE9PUl9ZIC0gMTI1LCB3OiAxNzAsIGg6IDI0LCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDE4MDAsIHk6IEZMT09SX1kgLSA0MCwgdzogMjEwLCBoOiAyOCwga2luZDogJ2JyaWRnZScgfSxcbiAgICAgIHsgeDogMjA5MCwgeTogRkxPT1JfWSwgdzogMzEwLCBoOiAxNDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICBdLFxuICAgIGhhemFyZHM6IFtcbiAgICAgIHsgeDogNzAwLCB5OiBGTE9PUl9ZIC0gNTAsIHc6IDY0LCBoOiAyMCwga2luZDogJ3NwaWtlcycgfSxcbiAgICAgIHsgeDogMTQ2MCwgeTogRkxPT1JfWSAtIDQwLCB3OiA2NCwgaDogMjAsIGtpbmQ6ICdzcGlrZXMnIH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IHg6IDc4MCwgeTogRkxPT1JfWSAtIDMwLCB0eXBlOiAncGF0cm9sJywgcGF0cm9sTWluWDogNjAwLCBwYXRyb2xNYXhYOiA4NjAgfSxcbiAgICAgIHsgeDogMTU4MCwgeTogRkxPT1JfWSAtIDIwLCB0eXBlOiAncGF0cm9sJywgcGF0cm9sTWluWDogMTM0MCwgcGF0cm9sTWF4WDogMTY2MCB9LFxuICAgICAgeyB4OiAxODgwLCB5OiBGTE9PUl9ZIC0gMTM1LCB0eXBlOiAnZmx5ZXInLCBwYXRyb2xNaW5YOiAxNzgwLCBwYXRyb2xNYXhYOiAyMDIwLCBtaW5EaWZmaWN1bHR5OiAnbWVkaXVtJyB9LFxuICAgIF0sXG4gICAgc2hhcmRzOiBbXG4gICAgICB7IHg6IDM1MCwgeTogRkxPT1JfWSAtIDU1IH0sXG4gICAgICB7IHg6IDczMCwgeTogRkxPT1JfWSAtIDExNSB9LFxuICAgICAgeyB4OiAxMDkwLCB5OiBGTE9PUl9ZIC0gMTIwIH0sXG4gICAgICB7IHg6IDE1MDUsIHk6IEZMT09SX1kgLSAxNzUsIG9wdGlvbmFsOiB0cnVlIH0sXG4gICAgICB7IHg6IDE5MDAsIHk6IEZMT09SX1kgLSA5NSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogMixcbiAgICB3b3JsZDogMSxcbiAgICBuYW1lOiAnQnJva2VuIEJyaWRnZXMnLFxuICAgIHN1YnRpdGxlOiAnVGhlIEZvcmdvdHRlbiBXaWxkcycsXG4gICAgd2lkdGg6IDI2NTAsXG4gICAgaGVpZ2h0OiBMRVZFTF9ILFxuICAgIHNwYXduOiB7IHg6IDgwLCB5OiBGTE9PUl9ZIC0gNjQgfSxcbiAgICBwb3J0YWw6IHsgeDogMjQ5MCwgeTogRkxPT1JfWSAtIDIwIH0sXG4gICAgcmVxdWlyZWRTaGFyZHM6IDQsXG4gICAgdGlwOiAnV2F0Y2ggZm9yIGNydW1ibGluZyBhbmNpZW50IGJyaWRnZXMgXHUyMDE0IGtlZXAgbW92aW5nIGJlZm9yZSB0aGV5IGNvbGxhcHNlIScsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IHg6IDAsIHk6IEZMT09SX1ksIHc6IDM4MCwgaDogMTQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDQ4MCwgeTogRkxPT1JfWSAtIDQwLCB3OiAxNzAsIGg6IDI2LCBraW5kOiAnY29sbGFwc2luZycgfSxcbiAgICAgIHsgeDogNzQ1LCB5OiBGTE9PUl9ZIC0gNzAsIHc6IDI4MCwgaDogMjEwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDExMjUsIHk6IEZMT09SX1kgLSA3MCwgdzogMTY1LCBoOiAyNiwga2luZDogJ2NvbGxhcHNpbmcnIH0sXG4gICAgICB7IHg6IDEzODUsIHk6IEZMT09SX1kgLSAzMCwgdzogMzUwLCBoOiAxNzAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogMTUyMCwgeTogRkxPT1JfWSAtIDEzNSwgdzogMTYwLCBoOiAyNCwga2luZDogJ2JyaWRnZScgfSxcbiAgICAgIHsgeDogMTg0MCwgeTogRkxPT1JfWSAtIDYwLCB3OiAxODAsIGg6IDI2LCBraW5kOiAnbW92aW5nJywgbW92ZUF4aXM6ICd4JywgbW92ZVJhbmdlOiAxMTAsIG1vdmVTcGVlZDogMS40IH0sXG4gICAgICB7IHg6IDIxNzAsIHk6IEZMT09SX1kgLSAyMCwgdzogNDgwLCBoOiAxNjAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICBdLFxuICAgIGhhemFyZHM6IFtcbiAgICAgIHsgeDogODU1LCB5OiBGTE9PUl9ZIC0gOTAsIHc6IDU2LCBoOiAyMCwga2luZDogJ3NwaWtlcycgfSxcbiAgICAgIHsgeDogMTUyNSwgeTogRkxPT1JfWSAtIDUwLCB3OiA2NCwgaDogMjAsIGtpbmQ6ICdzcGlrZXMnIH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IHg6IDg4MCwgeTogRkxPT1JfWSAtIDcwLCB0eXBlOiAnanVtcGVyJywgcGF0cm9sTWluWDogNzcwLCBwYXRyb2xNYXhYOiA5OTAgfSxcbiAgICAgIHsgeDogMTIwMCwgeTogRkxPT1JfWSAtIDE3MCwgdHlwZTogJ2ZseWVyJywgcGF0cm9sTWluWDogMTA4MCwgcGF0cm9sTWF4WDogMTM0MCB9LFxuICAgICAgeyB4OiAxNjMwLCB5OiBGTE9PUl9ZIC0gMzAsIHR5cGU6ICdwYXRyb2wnLCBwYXRyb2xNaW5YOiAxNDIwLCBwYXRyb2xNYXhYOiAxNzAwIH0sXG4gICAgICB7IHg6IDIzMDAsIHk6IEZMT09SX1kgLSAyMCwgdHlwZTogJ2FybW9yZWQnLCBwYXRyb2xNaW5YOiAyMjAwLCBwYXRyb2xNYXhYOiAyNDEwIH0sXG4gICAgXSxcbiAgICBzaGFyZHM6IFtcbiAgICAgIHsgeDogNTY1LCB5OiBGTE9PUl9ZIC0gOTUgfSxcbiAgICAgIHsgeDogODgwLCB5OiBGTE9PUl9ZIC0gMTQ1IH0sXG4gICAgICB7IHg6IDEyMDUsIHk6IEZMT09SX1kgLSAxMjUgfSxcbiAgICAgIHsgeDogMTYwMCwgeTogRkxPT1JfWSAtIDE4NSwgb3B0aW9uYWw6IHRydWUgfSxcbiAgICAgIHsgeDogMTkzMCwgeTogRkxPT1JfWSAtIDExNSB9LFxuICAgICAgeyB4OiAyMzEwLCB5OiBGTE9PUl9ZIC0gODAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgd29ybGQ6IDEsXG4gICAgbmFtZTogJ0Nhbm9weSBSdWlucycsXG4gICAgc3VidGl0bGU6ICdUaGUgRm9yZ290dGVuIFdpbGRzJyxcbiAgICB3aWR0aDogMjgwMCxcbiAgICBoZWlnaHQ6IExFVkVMX0gsXG4gICAgc3Bhd246IHsgeDogODAsIHk6IEZMT09SX1kgLSA2NCB9LFxuICAgIHBvcnRhbDogeyB4OiAyNjMwLCB5OiBGTE9PUl9ZIC0gMTEwIH0sXG4gICAgcmVxdWlyZWRTaGFyZHM6IDQsXG4gICAgdGlwOiAnTGVmdCBDbGljaywgRW50ZXIsIEosIG9yIEYgdG8gZmlyZSB5b3VyIEVuZXJneSBCbGFzdGVyIGFuZCBjbGVhciBlbmVtaWVzIScsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IHg6IDAsIHk6IEZMT09SX1ksIHc6IDM2MCwgaDogMTQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDQ1NSwgeTogRkxPT1JfWSAtIDcwLCB3OiAyMjAsIGg6IDI4LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgeyB4OiA3NzAsIHk6IEZMT09SX1kgLSAxNDAsIHc6IDI2MCwgaDogMjgsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogMTEzMCwgeTogRkxPT1JfWSAtIDgwLCB3OiAyODAsIGg6IDIyMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAxNTEwLCB5OiBGTE9PUl9ZIC0gMTIwLCB3OiAxNzAsIGg6IDI2LCBraW5kOiAnbW92aW5nJywgbW92ZUF4aXM6ICd5JywgbW92ZVJhbmdlOiA2NSwgbW92ZVNwZWVkOiAxLjUgfSxcbiAgICAgIHsgeDogMTc4NSwgeTogRkxPT1JfWSAtIDE2MCwgdzogMjcwLCBoOiAyOCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAyMTUwLCB5OiBGTE9PUl9ZIC0gOTAsIHc6IDE4MCwgaDogMjYsIGtpbmQ6ICdjb2xsYXBzaW5nJyB9LFxuICAgICAgeyB4OiAyNDI1LCB5OiBGTE9PUl9ZIC0gMTEwLCB3OiAzNzUsIGg6IDI1MCwga2luZDogJ3NvbGlkJyB9LFxuICAgIF0sXG4gICAgaGF6YXJkczogW1xuICAgICAgeyB4OiA4NjUsIHk6IEZMT09SX1kgLSAxNjAsIHc6IDU2LCBoOiAyMCwga2luZDogJ3NwaWtlcycgfSxcbiAgICAgIHsgeDogMTIzNSwgeTogRkxPT1JfWSAtIDEwMCwgdzogNjQsIGg6IDIwLCBraW5kOiAnc3Bpa2VzJyB9LFxuICAgICAgeyB4OiAxODkwLCB5OiBGTE9PUl9ZIC0gMTgwLCB3OiA1NiwgaDogMjAsIGtpbmQ6ICdzcGlrZXMnIH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IHg6IDU2MCwgeTogRkxPT1JfWSAtIDcwLCB0eXBlOiAncGF0cm9sJywgcGF0cm9sTWluWDogNDc1LCBwYXRyb2xNYXhYOiA2NTAgfSxcbiAgICAgIHsgeDogMTI2MCwgeTogRkxPT1JfWSAtIDgwLCB0eXBlOiAnanVtcGVyJywgcGF0cm9sTWluWDogMTE1MCwgcGF0cm9sTWF4WDogMTM4MCB9LFxuICAgICAgeyB4OiAxNjQwLCB5OiBGTE9PUl9ZIC0gMjcwLCB0eXBlOiAnZmx5ZXInLCBwYXRyb2xNaW5YOiAxNTI1LCBwYXRyb2xNYXhYOiAxNzkwIH0sXG4gICAgICB7IHg6IDE5NjAsIHk6IEZMT09SX1kgLSAxNjAsIHR5cGU6ICdhcm1vcmVkJywgcGF0cm9sTWluWDogMTgxMCwgcGF0cm9sTWF4WDogMjAzMCB9LFxuICAgICAgeyB4OiAyNTEwLCB5OiBGTE9PUl9ZIC0gMTEwLCB0eXBlOiAncGF0cm9sJywgcGF0cm9sTWluWDogMjQ0NSwgcGF0cm9sTWF4WDogMjU5MCwgbWluRGlmZmljdWx0eTogJ21lZGl1bScgfSxcbiAgICBdLFxuICAgIHNoYXJkczogW1xuICAgICAgeyB4OiA1NjUsIHk6IEZMT09SX1kgLSAxMjUgfSxcbiAgICAgIHsgeDogOTAwLCB5OiBGTE9PUl9ZIC0gMjEwIH0sXG4gICAgICB7IHg6IDEyNjUsIHk6IEZMT09SX1kgLSAxNjAgfSxcbiAgICAgIHsgeDogMTU5NSwgeTogRkxPT1JfWSAtIDIyNSwgb3B0aW9uYWw6IHRydWUgfSxcbiAgICAgIHsgeDogMTkyMCwgeTogRkxPT1JfWSAtIDIzMCB9LFxuICAgICAgeyB4OiAyMjQwLCB5OiBGTE9PUl9ZIC0gMTQ1IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiA0LFxuICAgIHdvcmxkOiAxLFxuICAgIG5hbWU6ICdTdW5rZW4gVGVtcGxlJyxcbiAgICBzdWJ0aXRsZTogJ1RoZSBGb3Jnb3R0ZW4gV2lsZHMnLFxuICAgIHdpZHRoOiAyOTUwLFxuICAgIGhlaWdodDogTEVWRUxfSCxcbiAgICBzcGF3bjogeyB4OiA4MCwgeTogRkxPT1JfWSAtIDY0IH0sXG4gICAgcG9ydGFsOiB7IHg6IDI3ODAsIHk6IEZMT09SX1kgLSA0MCB9LFxuICAgIHJlcXVpcmVkU2hhcmRzOiA1LFxuICAgIHRpcDogJ1RpbWUgeW91ciBsZWFwcyBwYXN0IGZseWluZyBndWFyZGlhbnMgYW5kIGNvbGxhcHNpbmcgdGVtcGxlIHNsYWJzLicsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IHg6IDAsIHk6IEZMT09SX1ksIHc6IDM0MCwgaDogMTQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDQ0MCwgeTogRkxPT1JfWSAtIDUwLCB3OiAyNjAsIGg6IDE5MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiA4MDUsIHk6IEZMT09SX1kgLSA5MCwgdzogMTYwLCBoOiAyNiwga2luZDogJ2NvbGxhcHNpbmcnIH0sXG4gICAgICB7IHg6IDEwNjUsIHk6IEZMT09SX1kgLSAxMjAsIHc6IDE2MCwgaDogMjYsIGtpbmQ6ICdjb2xsYXBzaW5nJyB9LFxuICAgICAgeyB4OiAxMzI1LCB5OiBGTE9PUl9ZIC0gNjAsIHc6IDM3MCwgaDogMjAwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDE0NjAsIHk6IEZMT09SX1kgLSAxNjUsIHc6IDE4MCwgaDogMjQsIGtpbmQ6ICdicmlkZ2UnIH0sXG4gICAgICB7IHg6IDE4MDUsIHk6IEZMT09SX1kgLSA4MCwgdzogMTgwLCBoOiAyNiwga2luZDogJ21vdmluZycsIG1vdmVBeGlzOiAneCcsIG1vdmVSYW5nZTogMTIwLCBtb3ZlU3BlZWQ6IDEuNiB9LFxuICAgICAgeyB4OiAyMTQ1LCB5OiBGTE9PUl9ZIC0gMTEwLCB3OiAyODAsIGg6IDI1MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAyNTMwLCB5OiBGTE9PUl9ZIC0gNDAsIHc6IDQyMCwgaDogMTgwLCBraW5kOiAnc29saWQnIH0sXG4gICAgXSxcbiAgICBoYXphcmRzOiBbXG4gICAgICB7IHg6IDU0MCwgeTogRkxPT1JfWSAtIDcwLCB3OiA2MCwgaDogMjAsIGtpbmQ6ICdzcGlrZXMnIH0sXG4gICAgICB7IHg6IDE0OTAsIHk6IEZMT09SX1kgLSA4MCwgdzogNjQsIGg6IDIwLCBraW5kOiAnc3Bpa2VzJyB9LFxuICAgICAgeyB4OiAyMjU1LCB5OiBGTE9PUl9ZIC0gMTMwLCB3OiA2MCwgaDogMjAsIGtpbmQ6ICdzcGlrZXMnIH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IHg6IDYwMCwgeTogRkxPT1JfWSAtIDUwLCB0eXBlOiAnanVtcGVyJywgcGF0cm9sTWluWDogNDY1LCBwYXRyb2xNYXhYOiA2NzUgfSxcbiAgICAgIHsgeDogOTYwLCB5OiBGTE9PUl9ZIC0gMTkwLCB0eXBlOiAnZmx5ZXInLCBwYXRyb2xNaW5YOiA4MjAsIHBhdHJvbE1heFg6IDExODAgfSxcbiAgICAgIHsgeDogMTU4MCwgeTogRkxPT1JfWSAtIDYwLCB0eXBlOiAnYXJtb3JlZCcsIHBhdHJvbE1pblg6IDEzNjAsIHBhdHJvbE1heFg6IDE2NjUgfSxcbiAgICAgIHsgeDogMTk2MCwgeTogRkxPT1JfWSAtIDE4MCwgdHlwZTogJ2ZseWVyJywgcGF0cm9sTWluWDogMTgwMCwgcGF0cm9sTWF4WDogMjExMCB9LFxuICAgICAgeyB4OiAyMzMwLCB5OiBGTE9PUl9ZIC0gMTEwLCB0eXBlOiAnanVtcGVyJywgcGF0cm9sTWluWDogMjE3MCwgcGF0cm9sTWF4WDogMjQwMCB9LFxuICAgICAgeyB4OiAyNjQwLCB5OiBGTE9PUl9ZIC0gNDAsIHR5cGU6ICdwYXRyb2wnLCBwYXRyb2xNaW5YOiAyNTU1LCBwYXRyb2xNYXhYOiAyNzIwIH0sXG4gICAgXSxcbiAgICBzaGFyZHM6IFtcbiAgICAgIHsgeDogNTcwLCB5OiBGTE9PUl9ZIC0gMTMwIH0sXG4gICAgICB7IHg6IDg4NSwgeTogRkxPT1JfWSAtIDE0NSB9LFxuICAgICAgeyB4OiAxMTQ1LCB5OiBGTE9PUl9ZIC0gMTc1IH0sXG4gICAgICB7IHg6IDE1NTAsIHk6IEZMT09SX1kgLSAyMTUsIG9wdGlvbmFsOiB0cnVlIH0sXG4gICAgICB7IHg6IDE4OTUsIHk6IEZMT09SX1kgLSAxMzUgfSxcbiAgICAgIHsgeDogMjI4NSwgeTogRkxPT1JfWSAtIDE5MCB9LFxuICAgICAgeyB4OiAyNjUwLCB5OiBGTE9PUl9ZIC0gMTA1IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiA1LFxuICAgIHdvcmxkOiAxLFxuICAgIG5hbWU6ICdTYW5jdHVtIG9mIHRoZSBHdWFyZGlhbicsXG4gICAgc3VidGl0bGU6ICdXb3JsZCAxIEJvc3MnLFxuICAgIHdpZHRoOiAyMTAwLFxuICAgIGhlaWdodDogTEVWRUxfSCxcbiAgICBzcGF3bjogeyB4OiA4MCwgeTogRkxPT1JfWSAtIDY0IH0sXG4gICAgcG9ydGFsOiB7IHg6IDE5NDAsIHk6IEZMT09SX1kgfSxcbiAgICByZXF1aXJlZFNoYXJkczogMyxcbiAgICB0aXA6ICdXT1JMRCAxIEJPU1M6IFN0cmlrZSB0aGUgVGhvcm5iYWNrIEd1YXJkaWFuIGFmdGVyIGl0cyBsZWFwIHNsYW0hJyxcbiAgICBwbGF0Zm9ybXM6IFtcbiAgICAgIHsgeDogMCwgeTogRkxPT1JfWSwgdzogNDgwLCBoOiAxNDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogNTc1LCB5OiBGTE9PUl9ZIC0gNDUsIHc6IDIyMCwgaDogMjgsIGtpbmQ6ICdicmlkZ2UnIH0sXG4gICAgICAvLyBCb3NzIEFyZW5hXG4gICAgICB7IHg6IDg5MCwgeTogRkxPT1JfWSwgdzogMTIxMCwgaDogMTQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDEwODAsIHk6IEZMT09SX1kgLSAxMDUsIHc6IDE4MCwgaDogMjQsIGtpbmQ6ICdicmlkZ2UnIH0sXG4gICAgICB7IHg6IDE0NzAsIHk6IEZMT09SX1kgLSAxMDUsIHc6IDE4MCwgaDogMjQsIGtpbmQ6ICdicmlkZ2UnIH0sXG4gICAgXSxcbiAgICBoYXphcmRzOiBbXG4gICAgICB7IHg6IDMxMCwgeTogRkxPT1JfWSAtIDIwLCB3OiA1NiwgaDogMjAsIGtpbmQ6ICdzcGlrZXMnIH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IHg6IDY4MCwgeTogRkxPT1JfWSAtIDQ1LCB0eXBlOiAncGF0cm9sJywgcGF0cm9sTWluWDogNTk1LCBwYXRyb2xNYXhYOiA3NzUgfSxcbiAgICBdLFxuICAgIHNoYXJkczogW1xuICAgICAgeyB4OiA2ODUsIHk6IEZMT09SX1kgLSAxMDUgfSxcbiAgICAgIHsgeDogMTE3MCwgeTogRkxPT1JfWSAtIDE2MCB9LFxuICAgICAgeyB4OiAxNTYwLCB5OiBGTE9PUl9ZIC0gMTYwIH0sXG4gICAgICB7IHg6IDEzNjUsIHk6IEZMT09SX1kgLSA2MCwgb3B0aW9uYWw6IHRydWUgfSxcbiAgICBdLFxuICAgIGJvc3M6IHtcbiAgICAgIGlkOiAnd2lsZHNfZ3VhcmRpYW4nLFxuICAgICAgbmFtZTogJ1RIT1JOQkFDSyBHVUFSRElBTicsXG4gICAgICB4OiAxNjUwLFxuICAgICAgeTogRkxPT1JfWSxcbiAgICAgIGFyZW5hTWluWDogOTIwLFxuICAgICAgYXJlbmFNYXhYOiAxODYwLFxuICAgICAgbWF4SHA6IDgsXG4gICAgfSxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIFdPUkxEIDIgXHUyMDE0IFRIRSBGUkFDVFVSRUQgQUJZU1MgKExldmVscyA2XHUyMDEzMTApXG4gIC8vID09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAge1xuICAgIGlkOiA2LFxuICAgIHdvcmxkOiAyLFxuICAgIG5hbWU6ICdNYWdtYSBGb3VuZHJ5JyxcbiAgICBzdWJ0aXRsZTogJ1RoZSBGcmFjdHVyZWQgQWJ5c3MnLFxuICAgIHdpZHRoOiAyNzAwLFxuICAgIGhlaWdodDogTEVWRUxfSCxcbiAgICBzcGF3bjogeyB4OiA4MCwgeTogRkxPT1JfWSAtIDY0IH0sXG4gICAgcG9ydGFsOiB7IHg6IDI1NDAsIHk6IEZMT09SX1kgLSA0MCB9LFxuICAgIHJlcXVpcmVkU2hhcmRzOiA0LFxuICAgIHRpcDogJ1dlbGNvbWUgdG8gdGhlIEZyYWN0dXJlZCBBYnlzcyEgV2F0Y2ggZm9yIGxhdmEgcGl0cyBhbmQgbWVjaGFuaWNhbCBzZW50aW5lbHMuJyxcbiAgICBwbGF0Zm9ybXM6IFtcbiAgICAgIHsgeDogMCwgeTogRkxPT1JfWSwgdzogMzgwLCBoOiAxNDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogNDgwLCB5OiBGTE9PUl9ZIC0gNDAsIHc6IDI2MCwgaDogMTgwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDg0NSwgeTogRkxPT1JfWSAtIDgwLCB3OiAxOTAsIGg6IDI2LCBraW5kOiAnbW92aW5nJywgbW92ZUF4aXM6ICd4JywgbW92ZVJhbmdlOiAxMDUsIG1vdmVTcGVlZDogMS41IH0sXG4gICAgICB7IHg6IDExOTAsIHk6IEZMT09SX1kgLSA1MCwgdzogMzYwLCBoOiAxOTAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogMTY1NSwgeTogRkxPT1JfWSAtIDk1LCB3OiAxNzAsIGg6IDI2LCBraW5kOiAnY29sbGFwc2luZycgfSxcbiAgICAgIHsgeDogMTkzMCwgeTogRkxPT1JfWSAtIDcwLCB3OiAyODAsIGg6IDIxMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAyMzE1LCB5OiBGTE9PUl9ZIC0gNDAsIHc6IDM4NSwgaDogMTgwLCBraW5kOiAnc29saWQnIH0sXG4gICAgXSxcbiAgICBoYXphcmRzOiBbXG4gICAgICB7IHg6IDM4MCwgeTogRkxPT1JfWSArIDQ1LCB3OiAxMDAsIGg6IDk1LCBraW5kOiAnbGF2YScgfSxcbiAgICAgIHsgeDogNzQwLCB5OiBGTE9PUl9ZICsgNDUsIHc6IDQ1MCwgaDogOTUsIGtpbmQ6ICdsYXZhJyB9LFxuICAgICAgeyB4OiAxMzMwLCB5OiBGTE9PUl9ZIC0gNzAsIHc6IDYwLCBoOiAyMCwga2luZDogJ3NwaWtlcycgfSxcbiAgICAgIHsgeDogMTU1MCwgeTogRkxPT1JfWSArIDQ1LCB3OiAzODAsIGg6IDk1LCBraW5kOiAnbGF2YScgfSxcbiAgICBdLFxuICAgIGVuZW1pZXM6IFtcbiAgICAgIHsgeDogNjEwLCB5OiBGTE9PUl9ZIC0gNDAsIHR5cGU6ICdwYXRyb2wnLCBwYXRyb2xNaW5YOiA1MDAsIHBhdHJvbE1heFg6IDcxNSB9LFxuICAgICAgeyB4OiAxNDIwLCB5OiBGTE9PUl9ZIC0gNTAsIHR5cGU6ICdhcm1vcmVkJywgcGF0cm9sTWluWDogMTIyMCwgcGF0cm9sTWF4WDogMTUyMCB9LFxuICAgICAgeyB4OiAxNzQwLCB5OiBGTE9PUl9ZIC0gMTkwLCB0eXBlOiAnZmx5ZXInLCBwYXRyb2xNaW5YOiAxNTgwLCBwYXRyb2xNYXhYOiAxOTAwIH0sXG4gICAgICB7IHg6IDIwODAsIHk6IEZMT09SX1kgLSA3MCwgdHlwZTogJ3Nob290ZXInLCBmaXJlQXhpczogJ2hvcml6b250YWwnLCBmYWNpbmc6IC0xIH0sXG4gICAgXSxcbiAgICBzaGFyZHM6IFtcbiAgICAgIHsgeDogNjEwLCB5OiBGTE9PUl9ZIC0gMTA1IH0sXG4gICAgICB7IHg6IDk0MCwgeTogRkxPT1JfWSAtIDE0MCB9LFxuICAgICAgeyB4OiAxMzYwLCB5OiBGTE9PUl9ZIC0gMTM1IH0sXG4gICAgICB7IHg6IDE3NDAsIHk6IEZMT09SX1kgLSAxNTAgfSxcbiAgICAgIHsgeDogMjA3MCwgeTogRkxPT1JfWSAtIDEzNSwgb3B0aW9uYWw6IHRydWUgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6IDcsXG4gICAgd29ybGQ6IDIsXG4gICAgbmFtZTogJ1JpZnQgQ29uZHVpdHMnLFxuICAgIHN1YnRpdGxlOiAnVGhlIEZyYWN0dXJlZCBBYnlzcycsXG4gICAgd2lkdGg6IDI4NTAsXG4gICAgaGVpZ2h0OiBMRVZFTF9ILFxuICAgIHNwYXduOiB7IHg6IDgwLCB5OiBGTE9PUl9ZIC0gNjQgfSxcbiAgICBwb3J0YWw6IHsgeDogMjY5MCwgeTogRkxPT1JfWSAtIDgwIH0sXG4gICAgcmVxdWlyZWRTaGFyZHM6IDQsXG4gICAgdGlwOiAnRW5lcmd5IGJhcnJpZXJzIHB1bHNlIG9uIGEgcmh5dGhtLCBhbmQgZmFsbGluZyByb2NrcyBzaG93IGEgd2FybmluZyBpY29uIGZpcnN0IScsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IHg6IDAsIHk6IEZMT09SX1ksIHc6IDM2MCwgaDogMTQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDQ2NSwgeTogRkxPT1JfWSAtIDYwLCB3OiAzMTAsIGg6IDIwMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiA4ODAsIHk6IEZMT09SX1kgLSAxMTAsIHc6IDE5MCwgaDogMjYsIGtpbmQ6ICdicmlkZ2UnIH0sXG4gICAgICB7IHg6IDExNzUsIHk6IEZMT09SX1kgLSA2MCwgdzogMzcwLCBoOiAyMDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogMTY1MCwgeTogRkxPT1JfWSAtIDEwMCwgdzogMTc1LCBoOiAyNiwga2luZDogJ21vdmluZycsIG1vdmVBeGlzOiAneScsIG1vdmVSYW5nZTogNzAsIG1vdmVTcGVlZDogMS42IH0sXG4gICAgICB7IHg6IDE5MzUsIHk6IEZMT09SX1kgLSAxMjAsIHc6IDM0MCwgaDogMjYwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDIzODAsIHk6IEZMT09SX1kgLSA4MCwgdzogNDcwLCBoOiAyMjAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICBdLFxuICAgIGhhemFyZHM6IFtcbiAgICAgIHsgeDogNjE1LCB5OiBGTE9PUl9ZIC0gMTU1LCB3OiAyMiwgaDogOTUsIGtpbmQ6ICdiYXJyaWVyJywgaW50ZXJ2YWw6IDIuOCB9LFxuICAgICAgeyB4OiAxMzIwLCB5OiAxMjAsIHc6IDQ0LCBoOiA0NCwga2luZDogJ2ZhbGxpbmdfcm9jaycsIGludGVydmFsOiAzLjQgfSxcbiAgICAgIHsgeDogMjA5MCwgeTogRkxPT1JfWSAtIDIxNSwgdzogMjIsIGg6IDk1LCBraW5kOiAnYmFycmllcicsIGludGVydmFsOiAyLjYgfSxcbiAgICAgIHsgeDogMjUxMCwgeTogMTIwLCB3OiA0NCwgaDogNDQsIGtpbmQ6ICdmYWxsaW5nX3JvY2snLCBpbnRlcnZhbDogMy4yIH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IHg6IDcwMCwgeTogRkxPT1JfWSAtIDYwLCB0eXBlOiAncGF0cm9sJywgcGF0cm9sTWluWDogNjUwLCBwYXRyb2xNYXhYOiA3NTUgfSxcbiAgICAgIHsgeDogOTcwLCB5OiBGTE9PUl9ZIC0gMjA1LCB0eXBlOiAnZmx5ZXInLCBwYXRyb2xNaW5YOiA4NDAsIHBhdHJvbE1heFg6IDExMjAgfSxcbiAgICAgIHsgeDogMTQ1MCwgeTogRkxPT1JfWSAtIDYwLCB0eXBlOiAnc2hvb3RlcicsIGZpcmVBeGlzOiAnaG9yaXpvbnRhbCcsIGZhY2luZzogLTEgfSxcbiAgICAgIHsgeDogMjE3MCwgeTogRkxPT1JfWSAtIDEyMCwgdHlwZTogJ2FybW9yZWQnLCBwYXRyb2xNaW5YOiAyMTI1LCBwYXRyb2xNYXhYOiAyMjU1IH0sXG4gICAgICB7IHg6IDI1OTAsIHk6IEZMT09SX1kgLSA4MCwgdHlwZTogJ2p1bXBlcicsIHBhdHJvbE1pblg6IDI0MTAsIHBhdHJvbE1heFg6IDI2NDAsIG1pbkRpZmZpY3VsdHk6ICdtZWRpdW0nIH0sXG4gICAgXSxcbiAgICBzaGFyZHM6IFtcbiAgICAgIHsgeDogNTQwLCB5OiBGTE9PUl9ZIC0gMTIwIH0sXG4gICAgICB7IHg6IDk3NSwgeTogRkxPT1JfWSAtIDE2NSB9LFxuICAgICAgeyB4OiAxMzQwLCB5OiBGTE9PUl9ZIC0gMTIwIH0sXG4gICAgICB7IHg6IDE3MzUsIHk6IEZMT09SX1kgLSAxOTUsIG9wdGlvbmFsOiB0cnVlIH0sXG4gICAgICB7IHg6IDIwMzAsIHk6IEZMT09SX1kgLSAxODAgfSxcbiAgICAgIHsgeDogMjUyMCwgeTogRkxPT1JfWSAtIDE0NSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogOCxcbiAgICB3b3JsZDogMixcbiAgICBuYW1lOiAnT2JzaWRpYW4gVmlhZHVjdCcsXG4gICAgc3VidGl0bGU6ICdUaGUgRnJhY3R1cmVkIEFieXNzJyxcbiAgICB3aWR0aDogMzAwMCxcbiAgICBoZWlnaHQ6IExFVkVMX0gsXG4gICAgc3Bhd246IHsgeDogODAsIHk6IEZMT09SX1kgLSA2NCB9LFxuICAgIHBvcnRhbDogeyB4OiAyODMwLCB5OiBGTE9PUl9ZIC0gNjAgfSxcbiAgICByZXF1aXJlZFNoYXJkczogNSxcbiAgICB0aXA6ICdVc2UgbW92aW5nIGNyYW5lcyBhbmQgZWxldmF0ZWQgY2F0d2Fsa3MgdG8gb3V0bWFuZXV2ZXIgQWJ5c3MgZHJvbmVzLicsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IHg6IDAsIHk6IEZMT09SX1ksIHc6IDM0MCwgaDogMTQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDQ0NSwgeTogRkxPT1JfWSAtIDQ1LCB3OiAxNzAsIGg6IDI2LCBraW5kOiAnY29sbGFwc2luZycgfSxcbiAgICAgIHsgeDogNzIwLCB5OiBGTE9PUl9ZIC0gODAsIHc6IDMwMCwgaDogMjIwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDExMjUsIHk6IEZMT09SX1kgLSAxMDAsIHc6IDE4MCwgaDogMjYsIGtpbmQ6ICdtb3ZpbmcnLCBtb3ZlQXhpczogJ3gnLCBtb3ZlUmFuZ2U6IDExNSwgbW92ZVNwZWVkOiAxLjcgfSxcbiAgICAgIHsgeDogMTQ2NSwgeTogRkxPT1JfWSAtIDcwLCB3OiAzNjAsIGg6IDIxMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAxNTgwLCB5OiBGTE9PUl9ZIC0gMTc1LCB3OiAxOTAsIGg6IDI0LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgeyB4OiAxOTM1LCB5OiBGTE9PUl9ZIC0gMTEwLCB3OiAxNjUsIGg6IDI2LCBraW5kOiAnY29sbGFwc2luZycgfSxcbiAgICAgIHsgeDogMjIwNSwgeTogRkxPT1JfWSAtIDkwLCB3OiAzMTAsIGg6IDIzMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAyNjIwLCB5OiBGTE9PUl9ZIC0gNjAsIHc6IDM4MCwgaDogMjAwLCBraW5kOiAnc29saWQnIH0sXG4gICAgXSxcbiAgICBoYXphcmRzOiBbXG4gICAgICB7IHg6IDM0MCwgeTogRkxPT1JfWSArIDQ1LCB3OiAzODAsIGg6IDk1LCBraW5kOiAnbGF2YScgfSxcbiAgICAgIHsgeDogODQwLCB5OiBGTE9PUl9ZIC0gMTAwLCB3OiA2MCwgaDogMjAsIGtpbmQ6ICdzcGlrZXMnIH0sXG4gICAgICB7IHg6IDE2MTUsIHk6IEZMT09SX1kgLSA5MCwgdzogNjQsIGg6IDIwLCBraW5kOiAnc3Bpa2VzJyB9LFxuICAgICAgeyB4OiAyMzQwLCB5OiAxMTAsIHc6IDQ0LCBoOiA0NCwga2luZDogJ2ZhbGxpbmdfcm9jaycsIGludGVydmFsOiAzLjEgfSxcbiAgICBdLFxuICAgIGVuZW1pZXM6IFtcbiAgICAgIHsgeDogOTIwLCB5OiBGTE9PUl9ZIC0gODAsIHR5cGU6ICdwYXRyb2wnLCBwYXRyb2xNaW5YOiA3NDUsIHBhdHJvbE1heFg6IDk5NSB9LFxuICAgICAgeyB4OiAxMjgwLCB5OiBGTE9PUl9ZIC0gMjEwLCB0eXBlOiAnZmx5ZXInLCBwYXRyb2xNaW5YOiAxMTIwLCBwYXRyb2xNYXhYOiAxNDMwIH0sXG4gICAgICB7IHg6IDE3NDAsIHk6IEZMT09SX1kgLSA3MCwgdHlwZTogJ3Nob290ZXInLCBmaXJlQXhpczogJ2hvcml6b250YWwnLCBmYWNpbmc6IC0xIH0sXG4gICAgICB7IHg6IDIwMzAsIHk6IEZMT09SX1kgLSAyMTAsIHR5cGU6ICdmbHllcicsIHBhdHJvbE1pblg6IDE4OTAsIHBhdHJvbE1heFg6IDIxODAgfSxcbiAgICAgIHsgeDogMjQzMCwgeTogRkxPT1JfWSAtIDkwLCB0eXBlOiAnYXJtb3JlZCcsIHBhdHJvbE1pblg6IDIyMzAsIHBhdHJvbE1heFg6IDI0OTAgfSxcbiAgICAgIHsgeDogMjczMCwgeTogRkxPT1JfWSAtIDYwLCB0eXBlOiAnanVtcGVyJywgcGF0cm9sTWluWDogMjY0MCwgcGF0cm9sTWF4WDogMjc5MCwgbWluRGlmZmljdWx0eTogJ2hhcmQnIH0sXG4gICAgXSxcbiAgICBzaGFyZHM6IFtcbiAgICAgIHsgeDogNTMwLCB5OiBGTE9PUl9ZIC0gMTAwIH0sXG4gICAgICB7IHg6IDg3MCwgeTogRkxPT1JfWSAtIDE2MCB9LFxuICAgICAgeyB4OiAxMjIwLCB5OiBGTE9PUl9ZIC0gMTYwIH0sXG4gICAgICB7IHg6IDE2NzUsIHk6IEZMT09SX1kgLSAyMzAsIG9wdGlvbmFsOiB0cnVlIH0sXG4gICAgICB7IHg6IDIwMTUsIHk6IEZMT09SX1kgLSAxNjUgfSxcbiAgICAgIHsgeDogMjM2MCwgeTogRkxPT1JfWSAtIDE1MCB9LFxuICAgICAgeyB4OiAyNzEwLCB5OiBGTE9PUl9ZIC0gMTIwIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiA5LFxuICAgIHdvcmxkOiAyLFxuICAgIG5hbWU6ICdDb3JlIFJlYWN0b3InLFxuICAgIHN1YnRpdGxlOiAnVGhlIEZyYWN0dXJlZCBBYnlzcycsXG4gICAgd2lkdGg6IDMxMDAsXG4gICAgaGVpZ2h0OiBMRVZFTF9ILFxuICAgIHNwYXduOiB7IHg6IDgwLCB5OiBGTE9PUl9ZIC0gNjQgfSxcbiAgICBwb3J0YWw6IHsgeDogMjkzMCwgeTogRkxPT1JfWSAtIDkwIH0sXG4gICAgcmVxdWlyZWRTaGFyZHM6IDUsXG4gICAgdGlwOiAnSnVtcCBvciBjcm91Y2ggYmVuZWF0aCBob3Jpem9udGFsIHBsYXNtYSBib2x0cyBmcm9tIEFieXNzIHR1cnJldHMuJyxcbiAgICBwbGF0Zm9ybXM6IFtcbiAgICAgIHsgeDogMCwgeTogRkxPT1JfWSwgdzogMzQwLCBoOiAxNDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogNDQ1LCB5OiBGTE9PUl9ZIC0gNTUsIHc6IDMzMCwgaDogMTk1LCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDg4MCwgeTogRkxPT1JfWSAtIDk1LCB3OiAxODAsIGg6IDI2LCBraW5kOiAnbW92aW5nJywgbW92ZUF4aXM6ICd5JywgbW92ZVJhbmdlOiA3NSwgbW92ZVNwZWVkOiAxLjcgfSxcbiAgICAgIHsgeDogMTE3MCwgeTogRkxPT1JfWSAtIDEyNSwgdzogMzMwLCBoOiAyNjUsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogMTYwNSwgeTogRkxPT1JfWSAtIDg1LCB3OiAxNjUsIGg6IDI2LCBraW5kOiAnY29sbGFwc2luZycgfSxcbiAgICAgIHsgeDogMTg3NSwgeTogRkxPT1JfWSAtIDYwLCB3OiAzODAsIGg6IDIwMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAyMzY1LCB5OiBGTE9PUl9ZIC0gOTAsIHc6IDE4MCwgaDogMjYsIGtpbmQ6ICdtb3ZpbmcnLCBtb3ZlQXhpczogJ3gnLCBtb3ZlUmFuZ2U6IDExMCwgbW92ZVNwZWVkOiAxLjggfSxcbiAgICAgIHsgeDogMjcwMCwgeTogRkxPT1JfWSAtIDkwLCB3OiA0MDAsIGg6IDIzMCwga2luZDogJ3NvbGlkJyB9LFxuICAgIF0sXG4gICAgaGF6YXJkczogW1xuICAgICAgeyB4OiA2MDAsIHk6IEZMT09SX1kgLSAxNTAsIHc6IDIyLCBoOiA5NSwga2luZDogJ2JhcnJpZXInLCBpbnRlcnZhbDogMi41IH0sXG4gICAgICB7IHg6IDEzMjAsIHk6IEZMT09SX1kgLSAxNDUsIHc6IDYwLCBoOiAyMCwga2luZDogJ3NwaWtlcycgfSxcbiAgICAgIHsgeDogMjA0MCwgeTogMTEwLCB3OiA0NCwgaDogNDQsIGtpbmQ6ICdmYWxsaW5nX3JvY2snLCBpbnRlcnZhbDogMi45IH0sXG4gICAgICB7IHg6IDIxNTAsIHk6IEZMT09SX1kgLSAxNTUsIHc6IDIyLCBoOiA5NSwga2luZDogJ2JhcnJpZXInLCBpbnRlcnZhbDogMi43IH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IHg6IDcxMCwgeTogRkxPT1JfWSAtIDU1LCB0eXBlOiAnc2hvb3RlcicsIGZpcmVBeGlzOiAnaG9yaXpvbnRhbCcsIGZhY2luZzogLTEgfSxcbiAgICAgIHsgeDogMTQxMCwgeTogRkxPT1JfWSAtIDEyNSwgdHlwZTogJ2FybW9yZWQnLCBwYXRyb2xNaW5YOiAxMjAwLCBwYXRyb2xNYXhYOiAxNDc1IH0sXG4gICAgICB7IHg6IDE2OTAsIHk6IEZMT09SX1kgLSAxOTAsIHR5cGU6ICdmbHllcicsIHBhdHJvbE1pblg6IDE1NjAsIHBhdHJvbE1heFg6IDE4MzAgfSxcbiAgICAgIHsgeDogMjIwMCwgeTogRkxPT1JfWSAtIDYwLCB0eXBlOiAnc2hvb3RlcicsIGZpcmVBeGlzOiAnaG9yaXpvbnRhbCcsIGZhY2luZzogLTEgfSxcbiAgICAgIHsgeDogMjQ3MCwgeTogRkxPT1JfWSAtIDIwNSwgdHlwZTogJ2ZseWVyJywgcGF0cm9sTWluWDogMjMyMCwgcGF0cm9sTWF4WDogMjY0MCB9LFxuICAgICAgeyB4OiAyODEwLCB5OiBGTE9PUl9ZIC0gOTAsIHR5cGU6ICdhcm1vcmVkJywgcGF0cm9sTWluWDogMjcyMCwgcGF0cm9sTWF4WDogMjg5MCB9LFxuICAgIF0sXG4gICAgc2hhcmRzOiBbXG4gICAgICB7IHg6IDUyNSwgeTogRkxPT1JfWSAtIDEyMCB9LFxuICAgICAgeyB4OiA5NzAsIHk6IEZMT09SX1kgLSAxOTUgfSxcbiAgICAgIHsgeDogMTM1MCwgeTogRkxPT1JfWSAtIDIwNSB9LFxuICAgICAgeyB4OiAxNjg1LCB5OiBGTE9PUl9ZIC0gMTQwIH0sXG4gICAgICB7IHg6IDIwNTAsIHk6IEZMT09SX1kgLSAxMjUgfSxcbiAgICAgIHsgeDogMjQ1NSwgeTogRkxPT1JfWSAtIDE1NSwgb3B0aW9uYWw6IHRydWUgfSxcbiAgICAgIHsgeDogMjgxNSwgeTogRkxPT1JfWSAtIDE1NSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogMTAsXG4gICAgd29ybGQ6IDIsXG4gICAgbmFtZTogJ0NydWNpYmxlIG9mIHRoZSBEcmVhZG5vdWdodCcsXG4gICAgc3VidGl0bGU6ICdXb3JsZCAyIEJvc3MnLFxuICAgIHdpZHRoOiAyMTUwLFxuICAgIGhlaWdodDogTEVWRUxfSCxcbiAgICBzcGF3bjogeyB4OiA4MCwgeTogRkxPT1JfWSAtIDY0IH0sXG4gICAgcG9ydGFsOiB7IHg6IDE5OTAsIHk6IEZMT09SX1kgfSxcbiAgICByZXF1aXJlZFNoYXJkczogMyxcbiAgICB0aXA6ICdXT1JMRCAyIEJPU1M6IERvZGdlIHRoZSBNYWdtYSBEcmVhZG5vdWdodCBwbGFzbWEgYmxhc3RzIGFuZCBmYWxsaW5nIHJvY2tzIScsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IHg6IDAsIHk6IEZMT09SX1ksIHc6IDQ2MCwgaDogMTQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDU2MCwgeTogRkxPT1JfWSAtIDQ1LCB3OiAyMzAsIGg6IDI4LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgLy8gQm9zcyBBcmVuYVxuICAgICAgeyB4OiA4OTAsIHk6IEZMT09SX1ksIHc6IDEyNjAsIGg6IDE0MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAxMDcwLCB5OiBGTE9PUl9ZIC0gMTA1LCB3OiAxODUsIGg6IDI0LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgeyB4OiAxNTEwLCB5OiBGTE9PUl9ZIC0gMTA1LCB3OiAxODUsIGg6IDI0LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgIF0sXG4gICAgaGF6YXJkczogW1xuICAgICAgeyB4OiA0NjAsIHk6IEZMT09SX1kgKyA0NSwgdzogNDMwLCBoOiA5NSwga2luZDogJ2xhdmEnIH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IHg6IDY3NSwgeTogRkxPT1JfWSAtIDE1MCwgdHlwZTogJ2ZseWVyJywgcGF0cm9sTWluWDogNTYwLCBwYXRyb2xNYXhYOiA3OTAgfSxcbiAgICBdLFxuICAgIHNoYXJkczogW1xuICAgICAgeyB4OiA2NzUsIHk6IEZMT09SX1kgLSAxMDUgfSxcbiAgICAgIHsgeDogMTE2MCwgeTogRkxPT1JfWSAtIDE2MCB9LFxuICAgICAgeyB4OiAxNjAwLCB5OiBGTE9PUl9ZIC0gMTYwIH0sXG4gICAgICB7IHg6IDEzODAsIHk6IEZMT09SX1kgLSA2MCwgb3B0aW9uYWw6IHRydWUgfSxcbiAgICBdLFxuICAgIGJvc3M6IHtcbiAgICAgIGlkOiAnYWJ5c3NfZHJlYWRub3VnaHQnLFxuICAgICAgbmFtZTogJ01BR01BIERSRUFETk9VR0hUJyxcbiAgICAgIHg6IDE3MDAsXG4gICAgICB5OiBGTE9PUl9ZLFxuICAgICAgYXJlbmFNaW5YOiA5MjAsXG4gICAgICBhcmVuYU1heFg6IDE5MTAsXG4gICAgICBtYXhIcDogMTEsXG4gICAgfSxcbiAgfSxcblxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIC8vIFdPUkxEIDMgXHUyMDE0IEhJTUFMIFdPUkxEIChMZXZlbHMgMTFcdTIwMTMxNSwgQUxXQVlTIEZJTkFMIFdPUkxEKVxuICAvLyA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gIHtcbiAgICBpZDogMTEsXG4gICAgd29ybGQ6IDMsXG4gICAgbmFtZTogJ0dsYWNpZXIgUGFzcycsXG4gICAgc3VidGl0bGU6ICdIaW1hbCBXb3JsZCcsXG4gICAgd2lkdGg6IDI4NTAsXG4gICAgaGVpZ2h0OiBMRVZFTF9ILFxuICAgIHNwYXduOiB7IHg6IDgwLCB5OiBGTE9PUl9ZIC0gNjQgfSxcbiAgICBwb3J0YWw6IHsgeDogMjY4MCwgeTogRkxPT1JfWSAtIDQwIH0sXG4gICAgcmVxdWlyZWRTaGFyZHM6IDQsXG4gICAgdGlwOiAnSElNQUwgV09STEQ6IEhvbGQgUyBvciBEb3duIEFycm93IHRvIENyb3VjaC9TbGlkZSBiZW5lYXRoIGljeSBjYXZlIG92ZXJoYW5ncyEnLFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyB4OiAwLCB5OiBGTE9PUl9ZLCB3OiA1NDAsIGg6IDE0MCwga2luZDogJ2ljZScgfSxcbiAgICAgIC8vIExvdy1jZWlsaW5nIHRlYWNoaW5nIHR1bm5lbCAjMTogYm90dG9tIHNpdHMgMzhweCBhYm92ZSBGTE9PUl9ZXG4gICAgICB7IHg6IDI2MCwgeTogRkxPT1JfWSAtIDExOCwgdzogMTcwLCBoOiA4MCwga2luZDogJ2xvd19jZWlsaW5nJyB9LFxuICAgICAgeyB4OiA2NDUsIHk6IEZMT09SX1kgLSA0NSwgdzogMzgwLCBoOiAxODUsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogMTEzMCwgeTogRkxPT1JfWSAtIDgwLCB3OiAyMzAsIGg6IDI4LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgeyB4OiAxNDY1LCB5OiBGTE9PUl9ZIC0gNDAsIHc6IDUyMCwgaDogMTgwLCBraW5kOiAnaWNlJyB9LFxuICAgICAgLy8gTG93LWNlaWxpbmcgdHVubmVsICMyXG4gICAgICB7IHg6IDE2NTAsIHk6IEZMT09SX1kgLSAxNTgsIHc6IDE4NSwgaDogODAsIGtpbmQ6ICdsb3dfY2VpbGluZycgfSxcbiAgICAgIHsgeDogMjA5MCwgeTogRkxPT1JfWSAtIDc1LCB3OiAyMjAsIGg6IDI2LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgeyB4OiAyNDEwLCB5OiBGTE9PUl9ZIC0gNDAsIHc6IDQ0MCwgaDogMTgwLCBraW5kOiAnc29saWQnIH0sXG4gICAgXSxcbiAgICBoYXphcmRzOiBbXG4gICAgICB7IHg6IDc4NSwgeTogRkxPT1JfWSAtIDY1LCB3OiA1OCwgaDogMjAsIGtpbmQ6ICdzcGlrZXMnIH0sXG4gICAgICB7IHg6IDIyMDAsIHk6IDExMCwgdzogNDQsIGg6IDQ0LCBraW5kOiAnZmFsbGluZ19yb2NrJywgaW50ZXJ2YWw6IDMuNCB9LFxuICAgIF0sXG4gICAgZW5lbWllczogW1xuICAgICAgeyB4OiA5MjAsIHk6IEZMT09SX1kgLSA0NSwgdHlwZTogJ3BhdHJvbCcsIHBhdHJvbE1pblg6IDg1NSwgcGF0cm9sTWF4WDogMTAwNSB9LFxuICAgICAgeyB4OiAxMjQ1LCB5OiBGTE9PUl9ZIC0gMTgwLCB0eXBlOiAnZmx5ZXInLCBwYXRyb2xNaW5YOiAxMTEwLCBwYXRyb2xNYXhYOiAxMzgwIH0sXG4gICAgICB7IHg6IDE5MDAsIHk6IEZMT09SX1kgLSA0MCwgdHlwZTogJ2d1bm5lcicsIGZpcmVBeGlzOiAnaG9yaXpvbnRhbCcsIGZhY2luZzogLTEgfSxcbiAgICAgIHsgeDogMjU2MCwgeTogRkxPT1JfWSAtIDQwLCB0eXBlOiAncGF0cm9sJywgcGF0cm9sTWluWDogMjQzNSwgcGF0cm9sTWF4WDogMjYzNSB9LFxuICAgIF0sXG4gICAgc2hhcmRzOiBbXG4gICAgICB7IHg6IDM0NSwgeTogRkxPT1JfWSAtIDIyIH0sIC8vIFVuZGVyIGxvdyBjZWlsaW5nIVxuICAgICAgeyB4OiA4MTUsIHk6IEZMT09SX1kgLSAxMjUgfSxcbiAgICAgIHsgeDogMTI0NSwgeTogRkxPT1JfWSAtIDEzNSB9LFxuICAgICAgeyB4OiAxNzQwLCB5OiBGTE9PUl9ZIC0gNjIgfSwgLy8gVW5kZXIgc2Vjb25kIGxvdyBjZWlsaW5nIVxuICAgICAgeyB4OiAyMjAwLCB5OiBGTE9PUl9ZIC0gMTM1LCBvcHRpb25hbDogdHJ1ZSB9LFxuICAgICAgeyB4OiAyNTYwLCB5OiBGTE9PUl9ZIC0gMTA1IH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAxMixcbiAgICB3b3JsZDogMyxcbiAgICBuYW1lOiAnQXZhbGFuY2hlIFJpZGdlJyxcbiAgICBzdWJ0aXRsZTogJ0hpbWFsIFdvcmxkJyxcbiAgICB3aWR0aDogMzAwMCxcbiAgICBoZWlnaHQ6IExFVkVMX0gsXG4gICAgc3Bhd246IHsgeDogODAsIHk6IEZMT09SX1kgLSA2NCB9LFxuICAgIHBvcnRhbDogeyB4OiAyODMwLCB5OiBGTE9PUl9ZIC0gNjAgfSxcbiAgICByZXF1aXJlZFNoYXJkczogNSxcbiAgICB0aXA6ICdXYXRjaCBTbm93IFNsaWRlIHdhcm5pbmdzOiBKVU1QIG92ZXIgbG93IHNsaWRlcywgU0xJREUgdW5kZXIgaGlnaCBzbm93IHN1cmdlcyEnLFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyB4OiAwLCB5OiBGTE9PUl9ZLCB3OiA0ODAsIGg6IDE0MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiA1ODUsIHk6IEZMT09SX1kgLSA0MCwgdzogNDYwLCBoOiAxODAsIGtpbmQ6ICdpY2UnIH0sXG4gICAgICB7IHg6IDExNTAsIHk6IEZMT09SX1kgLSA4NSwgdzogMTg1LCBoOiAyNiwga2luZDogJ2NvbGxhcHNpbmcnIH0sXG4gICAgICB7IHg6IDE0NDAsIHk6IEZMT09SX1kgLSA1MCwgdzogNTAwLCBoOiAxOTAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogMTYyMCwgeTogRkxPT1JfWSAtIDE2OCwgdzogMTcwLCBoOiA4MCwga2luZDogJ2xvd19jZWlsaW5nJyB9LFxuICAgICAgeyB4OiAyMDQ1LCB5OiBGTE9PUl9ZIC0gOTAsIHc6IDE4MCwgaDogMjYsIGtpbmQ6ICdtb3ZpbmcnLCBtb3ZlQXhpczogJ3gnLCBtb3ZlUmFuZ2U6IDEwNSwgbW92ZVNwZWVkOiAxLjUgfSxcbiAgICAgIHsgeDogMjM4MCwgeTogRkxPT1JfWSAtIDYwLCB3OiA2MjAsIGg6IDIwMCwga2luZDogJ2ljZScgfSxcbiAgICBdLFxuICAgIGhhemFyZHM6IFtcbiAgICAgIC8vIExvdyBzbm93IHNsaWRlIGFjcm9zcyBwbGF0Zm9ybSAyIC0+IEpVTVAgb3ZlciBpdFxuICAgICAgeyB4OiAxMDIwLCB5OiBGTE9PUl9ZIC0gNjYsIHc6IDcyLCBoOiAyNiwga2luZDogJ3Nub3dfc2xpZGUnLCBzbGlkZUhlaWdodDogJ2xvdycsIGludGVydmFsOiA0LjAsIHNwZWVkOiAyNzAsIGRpcmVjdGlvbjogLTEgfSxcbiAgICAgIC8vIEhpZ2ggc25vdyBzdXJnZSBhY3Jvc3MgZmluYWwgcmlkZ2UgLT4gQ1JPVUNIL1NMSURFIHVuZGVyIGl0XG4gICAgICB7IHg6IDI5NDAsIHk6IEZMT09SX1kgLSAxMzAsIHc6IDg4LCBoOiAzNiwga2luZDogJ3Nub3dfc2xpZGUnLCBzbGlkZUhlaWdodDogJ2hpZ2gnLCBpbnRlcnZhbDogNC4yLCBzcGVlZDogMjgwLCBkaXJlY3Rpb246IC0xIH0sXG4gICAgICB7IHg6IDE1MjAsIHk6IDExMCwgdzogNDQsIGg6IDQ0LCBraW5kOiAnZmFsbGluZ19yb2NrJywgaW50ZXJ2YWw6IDMuMyB9LFxuICAgIF0sXG4gICAgZW5lbWllczogW1xuICAgICAgeyB4OiA3NjAsIHk6IEZMT09SX1kgLSA0MCwgdHlwZTogJ2p1bXBlcicsIHBhdHJvbE1pblg6IDYxNSwgcGF0cm9sTWF4WDogOTkwIH0sXG4gICAgICB7IHg6IDEyNDUsIHk6IEZMT09SX1kgLSAxOTAsIHR5cGU6ICdmbHllcicsIHBhdHJvbE1pblg6IDExMTAsIHBhdHJvbE1heFg6IDEzODAgfSxcbiAgICAgIHsgeDogMTg2MCwgeTogRkxPT1JfWSAtIDUwLCB0eXBlOiAnZ3VubmVyJywgZmlyZUF4aXM6ICdob3Jpem9udGFsJywgZmFjaW5nOiAtMSB9LFxuICAgICAgeyB4OiAyNjIwLCB5OiBGTE9PUl9ZIC0gNjAsIHR5cGU6ICdhcm1vcmVkJywgcGF0cm9sTWluWDogMjQzMCwgcGF0cm9sTWF4WDogMjc2MCB9LFxuICAgIF0sXG4gICAgc2hhcmRzOiBbXG4gICAgICB7IHg6IDcyMCwgeTogRkxPT1JfWSAtIDExMCB9LFxuICAgICAgeyB4OiAxMjQwLCB5OiBGTE9PUl9ZIC0gMTQwIH0sXG4gICAgICB7IHg6IDE3MDUsIHk6IEZMT09SX1kgLSA3MiB9LFxuICAgICAgeyB4OiAyMTM1LCB5OiBGTE9PUl9ZIC0gMTUwLCBvcHRpb25hbDogdHJ1ZSB9LFxuICAgICAgeyB4OiAyNTYwLCB5OiBGTE9PUl9ZIC0gOTAgfSxcbiAgICAgIHsgeDogMjczMCwgeTogRkxPT1JfWSAtIDEzNSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogMTMsXG4gICAgd29ybGQ6IDMsXG4gICAgbmFtZTogJ0Zyb3plbiBDYXZlcm5zJyxcbiAgICBzdWJ0aXRsZTogJ0hpbWFsIFdvcmxkJyxcbiAgICB3aWR0aDogMzEwMCxcbiAgICBoZWlnaHQ6IExFVkVMX0gsXG4gICAgc3Bhd246IHsgeDogODAsIHk6IEZMT09SX1kgLSA2NCB9LFxuICAgIHBvcnRhbDogeyB4OiAyOTMwLCB5OiBGTE9PUl9ZIC0gNzAgfSxcbiAgICByZXF1aXJlZFNoYXJkczogNSxcbiAgICB0aXA6ICdIaW1hbCBNYXJrc21lbiB0ZWxlZ3JhcGggdGhlaXIgYWltIHdpdGggYSBsYXNlciBiZWZvcmUgZmlyaW5nIGhvcml6b250YWxseSBvciB2ZXJ0aWNhbGx5LicsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IHg6IDAsIHk6IEZMT09SX1ksIHc6IDM4MCwgaDogMTQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDQ4NSwgeTogRkxPT1JfWSAtIDQwLCB3OiA0NjAsIGg6IDE4MCwga2luZDogJ2ljZScgfSxcbiAgICAgIHsgeDogNjUwLCB5OiBGTE9PUl9ZIC0gMTU4LCB3OiAxNjUsIGg6IDgwLCBraW5kOiAnbG93X2NlaWxpbmcnIH0sXG4gICAgICB7IHg6IDEwNTAsIHk6IEZMT09SX1kgLSA5NSwgdzogMjYwLCBoOiAyOCwga2luZDogJ2JyaWRnZScgfSxcbiAgICAgIHsgeDogMTQxNSwgeTogRkxPT1JfWSAtIDUwLCB3OiA0NDAsIGg6IDE5MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAxOTYwLCB5OiBGTE9PUl9ZIC0gOTAsIHc6IDE3NSwgaDogMjYsIGtpbmQ6ICdjb2xsYXBzaW5nJyB9LFxuICAgICAgeyB4OiAyMjQwLCB5OiBGTE9PUl9ZIC0gMTEwLCB3OiAzMTAsIGg6IDI1MCwga2luZDogJ2ljZScgfSxcbiAgICAgIHsgeDogMjY1NSwgeTogRkxPT1JfWSAtIDcwLCB3OiA0NDUsIGg6IDIxMCwga2luZDogJ3NvbGlkJyB9LFxuICAgIF0sXG4gICAgaGF6YXJkczogW1xuICAgICAgeyB4OiAxNTYwLCB5OiBGTE9PUl9ZIC0gNzAsIHc6IDYwLCBoOiAyMCwga2luZDogJ3NwaWtlcycgfSxcbiAgICAgIHsgeDogMTcxMCwgeTogMTEwLCB3OiA0NCwgaDogNDQsIGtpbmQ6ICdmYWxsaW5nX3JvY2snLCBpbnRlcnZhbDogMy4xIH0sXG4gICAgICB7IHg6IDI1MjAsIHk6IEZMT09SX1kgLSAxODAsIHc6IDgwLCBoOiAzNiwga2luZDogJ3Nub3dfc2xpZGUnLCBzbGlkZUhlaWdodDogJ2hpZ2gnLCBpbnRlcnZhbDogNC4xLCBzcGVlZDogMjcwLCBkaXJlY3Rpb246IC0xIH0sXG4gICAgXSxcbiAgICBlbmVtaWVzOiBbXG4gICAgICB7IHg6IDg3MCwgeTogRkxPT1JfWSAtIDQwLCB0eXBlOiAnZ3VubmVyJywgZmlyZUF4aXM6ICdob3Jpem9udGFsJywgZmFjaW5nOiAtMSB9LFxuICAgICAgeyB4OiAxMTgwLCB5OiBGTE9PUl9ZIC0gMjQ1LCB0eXBlOiAnZ3VubmVyJywgZmlyZUF4aXM6ICd2ZXJ0aWNhbCcsIGZhY2luZzogLTEgfSxcbiAgICAgIHsgeDogMTc2MCwgeTogRkxPT1JfWSAtIDUwLCB0eXBlOiAnYXJtb3JlZCcsIHBhdHJvbE1pblg6IDE2NDAsIHBhdHJvbE1heFg6IDE4MzAgfSxcbiAgICAgIHsgeDogMjA0NSwgeTogRkxPT1JfWSAtIDE5NSwgdHlwZTogJ2ZseWVyJywgcGF0cm9sTWluWDogMTkwMCwgcGF0cm9sTWF4WDogMjIwMCB9LFxuICAgICAgeyB4OiAyNDcwLCB5OiBGTE9PUl9ZIC0gMTEwLCB0eXBlOiAnZ3VubmVyJywgZmlyZUF4aXM6ICdob3Jpem9udGFsJywgZmFjaW5nOiAtMSB9LFxuICAgICAgeyB4OiAyNzgwLCB5OiBGTE9PUl9ZIC0gNzAsIHR5cGU6ICdqdW1wZXInLCBwYXRyb2xNaW5YOiAyNjgwLCBwYXRyb2xNYXhYOiAyODgwIH0sXG4gICAgXSxcbiAgICBzaGFyZHM6IFtcbiAgICAgIHsgeDogNzMwLCB5OiBGTE9PUl9ZIC0gNjIgfSxcbiAgICAgIHsgeDogMTE4MCwgeTogRkxPT1JfWSAtIDE1MCB9LFxuICAgICAgeyB4OiAxNTkwLCB5OiBGTE9PUl9ZIC0gMTM1IH0sXG4gICAgICB7IHg6IDIwNDUsIHk6IEZMT09SX1kgLSAxNTAgfSxcbiAgICAgIHsgeDogMjM3NSwgeTogRkxPT1JfWSAtIDE3MCB9LFxuICAgICAgeyB4OiAyNzkwLCB5OiBGTE9PUl9ZIC0gMTM1LCBvcHRpb25hbDogdHJ1ZSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogMTQsXG4gICAgd29ybGQ6IDMsXG4gICAgbmFtZTogJ1N1bW1pdCBBc2NlbnQnLFxuICAgIHN1YnRpdGxlOiAnSGltYWwgV29ybGQnLFxuICAgIHdpZHRoOiAzMjUwLFxuICAgIGhlaWdodDogTEVWRUxfSCxcbiAgICBzcGF3bjogeyB4OiA4MCwgeTogRkxPT1JfWSAtIDY0IH0sXG4gICAgcG9ydGFsOiB7IHg6IDMwODAsIHk6IEZMT09SX1kgLSAxMDAgfSxcbiAgICByZXF1aXJlZFNoYXJkczogNixcbiAgICB0aXA6ICdUaGUgcGVhayBsaWVzIGFoZWFkISBDb21iaW5lIGp1bXBpbmcsIHNsaWRpbmcsIGFuZCBibGFzdGVyIGZpcmUgdGhyb3VnaCB0aGUgYmxpenphcmQuJyxcbiAgICBwbGF0Zm9ybXM6IFtcbiAgICAgIHsgeDogMCwgeTogRkxPT1JfWSwgdzogMzYwLCBoOiAxNDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogNDY1LCB5OiBGTE9PUl9ZIC0gNTAsIHc6IDQ1MCwgaDogMTkwLCBraW5kOiAnaWNlJyB9LFxuICAgICAgeyB4OiA2MDUsIHk6IEZMT09SX1kgLSAxNjgsIHc6IDE3MCwgaDogODAsIGtpbmQ6ICdsb3dfY2VpbGluZycgfSxcbiAgICAgIHsgeDogMTAyMCwgeTogRkxPT1JfWSAtIDk1LCB3OiAxNzUsIGg6IDI2LCBraW5kOiAnbW92aW5nJywgbW92ZUF4aXM6ICd5JywgbW92ZVJhbmdlOiA3MCwgbW92ZVNwZWVkOiAxLjY1IH0sXG4gICAgICB7IHg6IDEzMDUsIHk6IEZMT09SX1kgLSAxMjAsIHc6IDM4MCwgaDogMjYwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDE3OTAsIHk6IEZMT09SX1kgLSA4NSwgdzogMTY1LCBoOiAyNiwga2luZDogJ2NvbGxhcHNpbmcnIH0sXG4gICAgICB7IHg6IDIwNjAsIHk6IEZMT09SX1kgLSA2MCwgdzogNDgwLCBoOiAyMDAsIGtpbmQ6ICdpY2UnIH0sXG4gICAgICB7IHg6IDIyMjUsIHk6IEZMT09SX1kgLSAxNzgsIHc6IDE2NSwgaDogODAsIGtpbmQ6ICdsb3dfY2VpbGluZycgfSxcbiAgICAgIHsgeDogMjY0NSwgeTogRkxPT1JfWSAtIDEwMCwgdzogNjA1LCBoOiAyNDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICBdLFxuICAgIGhhemFyZHM6IFtcbiAgICAgIHsgeDogODQwLCB5OiBGTE9PUl9ZIC0gNzYsIHc6IDcyLCBoOiAyNiwga2luZDogJ3Nub3dfc2xpZGUnLCBzbGlkZUhlaWdodDogJ2xvdycsIGludGVydmFsOiAzLjksIHNwZWVkOiAyODAsIGRpcmVjdGlvbjogLTEgfSxcbiAgICAgIHsgeDogMTQ3NSwgeTogMTEwLCB3OiA0NCwgaDogNDQsIGtpbmQ6ICdmYWxsaW5nX3JvY2snLCBpbnRlcnZhbDogMi45IH0sXG4gICAgICB7IHg6IDE1NTAsIHk6IEZMT09SX1kgLSAxNDAsIHc6IDU4LCBoOiAyMCwga2luZDogJ3NwaWtlcycgfSxcbiAgICAgIHsgeDogMjk4MCwgeTogRkxPT1JfWSAtIDE3MCwgdzogODQsIGg6IDM2LCBraW5kOiAnc25vd19zbGlkZScsIHNsaWRlSGVpZ2h0OiAnaGlnaCcsIGludGVydmFsOiAzLjgsIHNwZWVkOiAyOTUsIGRpcmVjdGlvbjogLTEgfSxcbiAgICBdLFxuICAgIGVuZW1pZXM6IFtcbiAgICAgIHsgeDogODUwLCB5OiBGTE9PUl9ZIC0gNTAsIHR5cGU6ICdndW5uZXInLCBmaXJlQXhpczogJ2hvcml6b250YWwnLCBmYWNpbmc6IC0xIH0sXG4gICAgICB7IHg6IDExMjAsIHk6IEZMT09SX1kgLSAyNTUsIHR5cGU6ICdmbHllcicsIHBhdHJvbE1pblg6IDEwMjAsIHBhdHJvbE1heFg6IDEyNzAgfSxcbiAgICAgIHsgeDogMTYxNSwgeTogRkxPT1JfWSAtIDEyMCwgdHlwZTogJ2FybW9yZWQnLCBwYXRyb2xNaW5YOiAxMzQwLCBwYXRyb2xNYXhYOiAxNjYwIH0sXG4gICAgICB7IHg6IDE4NzUsIHk6IEZMT09SX1kgLSAxOTUsIHR5cGU6ICdmbHllcicsIHBhdHJvbE1pblg6IDE3NTAsIHBhdHJvbE1heFg6IDIwMjAgfSxcbiAgICAgIHsgeDogMjQ3MCwgeTogRkxPT1JfWSAtIDYwLCB0eXBlOiAnZ3VubmVyJywgZmlyZUF4aXM6ICdob3Jpem9udGFsJywgZmFjaW5nOiAtMSB9LFxuICAgICAgeyB4OiAyODMwLCB5OiBGTE9PUl9ZIC0gMTAwLCB0eXBlOiAnYXJtb3JlZCcsIHBhdHJvbE1pblg6IDI2NzUsIHBhdHJvbE1heFg6IDI5NjAgfSxcbiAgICBdLFxuICAgIHNoYXJkczogW1xuICAgICAgeyB4OiA2OTAsIHk6IEZMT09SX1kgLSA3MiB9LFxuICAgICAgeyB4OiAxMTA1LCB5OiBGTE9PUl9ZIC0gMTkwIH0sXG4gICAgICB7IHg6IDE0OTAsIHk6IEZMT09SX1kgLSAxODUgfSxcbiAgICAgIHsgeDogMTg3NSwgeTogRkxPT1JfWSAtIDE0NSB9LFxuICAgICAgeyB4OiAyMzA1LCB5OiBGTE9PUl9ZIC0gODIgfSxcbiAgICAgIHsgeDogMjgwMCwgeTogRkxPT1JfWSAtIDE2NSB9LFxuICAgICAgeyB4OiAyOTUwLCB5OiBGTE9PUl9ZIC0gMTY1LCBvcHRpb25hbDogdHJ1ZSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogMTUsXG4gICAgd29ybGQ6IDMsXG4gICAgbmFtZTogJ0Nyb3duIG9mIEhpbWFsJyxcbiAgICBzdWJ0aXRsZTogJ0ZpbmFsIEJvc3MgXHUwMEI3IEhpbWFsIFdvcmxkJyxcbiAgICB3aWR0aDogMjI1MCxcbiAgICBoZWlnaHQ6IExFVkVMX0gsXG4gICAgc3Bhd246IHsgeDogODAsIHk6IEZMT09SX1kgLSA2NCB9LFxuICAgIHBvcnRhbDogeyB4OiAyMDkwLCB5OiBGTE9PUl9ZIH0sXG4gICAgcmVxdWlyZWRTaGFyZHM6IDMsXG4gICAgdGlwOiAnRklOQUwgQk9TUyBcdTIwMTQgSElNQUwgUklGVCBUSVRBTjogRG9kZ2UgZmFsbGluZyBib3VsZGVycywgc2xpZGUgdW5kZXIgZnJvc3Qgc3VyZ2VzLCBhbmQgc3RyaWtlIScsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IHg6IDAsIHk6IEZMT09SX1ksIHc6IDQ1MCwgaDogMTQwLCBraW5kOiAnaWNlJyB9LFxuICAgICAgeyB4OiA1NTUsIHk6IEZMT09SX1kgLSA0NSwgdzogMjMwLCBoOiAyOCwga2luZDogJ2JyaWRnZScgfSxcbiAgICAgIC8vIEdyYW5kIEhpbWFsYXlhbiBTdW1taXQgQm9zcyBBcmVuYVxuICAgICAgeyB4OiA4OTAsIHk6IEZMT09SX1ksIHc6IDEzNjAsIGg6IDE0MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAxMDgwLCB5OiBGTE9PUl9ZIC0gMTEwLCB3OiAxOTAsIGg6IDI0LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgICAgeyB4OiAxNTQwLCB5OiBGTE9PUl9ZIC0gMTEwLCB3OiAxOTAsIGg6IDI0LCBraW5kOiAnYnJpZGdlJyB9LFxuICAgIF0sXG4gICAgaGF6YXJkczogW1xuICAgICAgeyB4OiAyNjAsIHk6IEZMT09SX1kgLSAxMTgsIHc6IDEzNSwgaDogODAsIGtpbmQ6ICdsb3dfY2VpbGluZycgfSBhcyB1bmtub3duIGFzIEhhemFyZERlZixcbiAgICBdLmZpbHRlcigoaCkgPT4gaC5raW5kICE9PSAoJ2xvd19jZWlsaW5nJyBhcyB1bmtub3duIGFzIEhhemFyZERlZlsna2luZCddKSksXG4gICAgZW5lbWllczogW1xuICAgICAgeyB4OiA2NzAsIHk6IEZMT09SX1kgLSA0NSwgdHlwZTogJ3BhdHJvbCcsIHBhdHJvbE1pblg6IDU3NSwgcGF0cm9sTWF4WDogNzY1IH0sXG4gICAgXSxcbiAgICBzaGFyZHM6IFtcbiAgICAgIHsgeDogNjcwLCB5OiBGTE9PUl9ZIC0gMTA1IH0sXG4gICAgICB7IHg6IDExNzUsIHk6IEZMT09SX1kgLSAxNjUgfSxcbiAgICAgIHsgeDogMTYzNSwgeTogRkxPT1JfWSAtIDE2NSB9LFxuICAgICAgeyB4OiAxNDAwLCB5OiBGTE9PUl9ZIC0gNjAsIG9wdGlvbmFsOiB0cnVlIH0sXG4gICAgXSxcbiAgICBib3NzOiB7XG4gICAgICBpZDogJ2hpbWFsX3RpdGFuJyxcbiAgICAgIG5hbWU6ICdISU1BTCBSSUZUIFRJVEFOJyxcbiAgICAgIHg6IDE3NjAsXG4gICAgICB5OiBGTE9PUl9ZLFxuICAgICAgYXJlbmFNaW5YOiA5MjAsXG4gICAgICBhcmVuYU1heFg6IDE5OTAsXG4gICAgICBtYXhIcDogMTQsXG4gICAgfSxcbiAgfSxcbl07XG5cbmNvbnN0IERJRkZfUkFOSzogUmVjb3JkPERpZmZpY3VsdHksIG51bWJlcj4gPSB7XG4gIGVhc3k6IDAsXG4gIG1lZGl1bTogMSxcbiAgaGFyZDogMixcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRBbGxMZXZlbHMoKTogTGV2ZWxEZWZbXSB7XG4gIHJldHVybiBCQVNFX0xFVkVMUztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldExldmVsRm9yRGlmZmljdWx0eShsZXZlbElkOiBudW1iZXIsIGRpZmZpY3VsdHk6IERpZmZpY3VsdHkpOiBMZXZlbERlZiB7XG4gIGNvbnN0IGJhc2UgPSBCQVNFX0xFVkVMUy5maW5kKChsKSA9PiBsLmlkID09PSBsZXZlbElkKSB8fCBCQVNFX0xFVkVMU1swXTtcbiAgY29uc3QgcmFuayA9IERJRkZfUkFOS1tkaWZmaWN1bHR5XTtcblxuICAvLyBDbG9uZSBhbmQgYXBwbHkgZmFpciBkaWZmaWN1bHR5IHNjYWxpbmcgKE5FVkVSIGFsdGVyaW5nIHRoZSBzdHJpY3QgMy1saXZlcyBydWxlKVxuICBjb25zdCBwbGF0Zm9ybXM6IFBsYXRmb3JtRGVmW10gPSBiYXNlLnBsYXRmb3Jtcy5tYXAoKHApID0+IHtcbiAgICBjb25zdCBjb3B5ID0geyAuLi5wIH07XG4gICAgaWYgKGRpZmZpY3VsdHkgPT09ICdlYXN5JyAmJiAoY29weS5raW5kID09PSAnYnJpZGdlJyB8fCBjb3B5LmtpbmQgPT09ICdjb2xsYXBzaW5nJyB8fCBjb3B5LmtpbmQgPT09ICdtb3ZpbmcnKSkge1xuICAgICAgLy8gU2xpZ2h0bHkgd2lkZXIgc2FmZSBsYW5kaW5nIGFyZWFzIG9uIEVhc3lcbiAgICAgIGNvcHkudyA9IE1hdGgucm91bmQoY29weS53ICogMS4xMik7XG4gICAgfVxuICAgIGlmIChjb3B5Lm1vdmVTcGVlZCkge1xuICAgICAgY29weS5tb3ZlU3BlZWQgPVxuICAgICAgICBkaWZmaWN1bHR5ID09PSAnZWFzeSdcbiAgICAgICAgICA/IGNvcHkubW92ZVNwZWVkICogMC44MlxuICAgICAgICAgIDogZGlmZmljdWx0eSA9PT0gJ2hhcmQnXG4gICAgICAgICAgICA/IGNvcHkubW92ZVNwZWVkICogMS4xOFxuICAgICAgICAgICAgOiBjb3B5Lm1vdmVTcGVlZDtcbiAgICB9XG4gICAgcmV0dXJuIGNvcHk7XG4gIH0pO1xuXG4gIGNvbnN0IGhhemFyZHM6IEhhemFyZERlZltdID0gYmFzZS5oYXphcmRzLm1hcCgoaCkgPT4ge1xuICAgIGNvbnN0IGNvcHkgPSB7IC4uLmggfTtcbiAgICBpZiAoY29weS5pbnRlcnZhbCkge1xuICAgICAgY29weS5pbnRlcnZhbCA9XG4gICAgICAgIGRpZmZpY3VsdHkgPT09ICdlYXN5J1xuICAgICAgICAgID8gY29weS5pbnRlcnZhbCAqIDEuMjhcbiAgICAgICAgICA6IGRpZmZpY3VsdHkgPT09ICdoYXJkJ1xuICAgICAgICAgICAgPyBNYXRoLm1heCgyLjAsIGNvcHkuaW50ZXJ2YWwgKiAwLjgyKVxuICAgICAgICAgICAgOiBjb3B5LmludGVydmFsO1xuICAgIH1cbiAgICBpZiAoY29weS5zcGVlZCkge1xuICAgICAgY29weS5zcGVlZCA9XG4gICAgICAgIGRpZmZpY3VsdHkgPT09ICdlYXN5J1xuICAgICAgICAgID8gY29weS5zcGVlZCAqIDAuODRcbiAgICAgICAgICA6IGRpZmZpY3VsdHkgPT09ICdoYXJkJ1xuICAgICAgICAgICAgPyBjb3B5LnNwZWVkICogMS4xNFxuICAgICAgICAgICAgOiBjb3B5LnNwZWVkO1xuICAgIH1cbiAgICByZXR1cm4gY29weTtcbiAgfSk7XG5cbiAgY29uc3QgZW5lbWllczogRW5lbXlEZWZbXSA9IGJhc2UuZW5lbWllc1xuICAgIC5maWx0ZXIoKGUpID0+ICFlLm1pbkRpZmZpY3VsdHkgfHwgcmFuayA+PSBESUZGX1JBTktbZS5taW5EaWZmaWN1bHR5XSlcbiAgICAubWFwKChlKSA9PiAoeyAuLi5lIH0pKTtcblxuICBjb25zdCByZXF1aXJlZFNoYXJkcyA9XG4gICAgZGlmZmljdWx0eSA9PT0gJ2Vhc3knXG4gICAgICA/IE1hdGgubWF4KDIsIGJhc2UucmVxdWlyZWRTaGFyZHMgLSAxKVxuICAgICAgOiBkaWZmaWN1bHR5ID09PSAnaGFyZCdcbiAgICAgICAgPyBNYXRoLm1pbihiYXNlLnNoYXJkcy5sZW5ndGgsIGJhc2UucmVxdWlyZWRTaGFyZHMgKyAxKVxuICAgICAgICA6IGJhc2UucmVxdWlyZWRTaGFyZHM7XG5cbiAgY29uc3QgYm9zcyA9IGJhc2UuYm9zc1xuICAgID8ge1xuICAgICAgICAuLi5iYXNlLmJvc3MsXG4gICAgICAgIG1heEhwOlxuICAgICAgICAgIGRpZmZpY3VsdHkgPT09ICdlYXN5J1xuICAgICAgICAgICAgPyBNYXRoLm1heCg2LCBNYXRoLnJvdW5kKGJhc2UuYm9zcy5tYXhIcCAqIDAuOCkpXG4gICAgICAgICAgICA6IGRpZmZpY3VsdHkgPT09ICdoYXJkJ1xuICAgICAgICAgICAgICA/IE1hdGgucm91bmQoYmFzZS5ib3NzLm1heEhwICogMS4yNSlcbiAgICAgICAgICAgICAgOiBiYXNlLmJvc3MubWF4SHAsXG4gICAgICB9XG4gICAgOiB1bmRlZmluZWQ7XG5cbiAgcmV0dXJuIHtcbiAgICAuLi5iYXNlLFxuICAgIHJlcXVpcmVkU2hhcmRzLFxuICAgIHBsYXRmb3JtcyxcbiAgICBoYXphcmRzLFxuICAgIGVuZW1pZXMsXG4gICAgc2hhcmRzOiBiYXNlLnNoYXJkcy5tYXAoKHMpID0+ICh7IC4uLnMgfSkpLFxuICAgIGJvc3MsXG4gIH07XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBXb3JsZElkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgV29ybGRUaGVtZSB7XG4gIGlkOiBXb3JsZElkO1xuICBuYW1lOiBzdHJpbmc7XG4gIHNob3J0TmFtZTogc3RyaW5nO1xuICBiZ0tleTogc3RyaW5nO1xuICBza3lUb3A6IG51bWJlcjtcbiAgc2t5Qm90dG9tOiBudW1iZXI7XG4gIHBsYXRmb3JtRmlsbDogbnVtYmVyO1xuICBwbGF0Zm9ybVRvcDogbnVtYmVyO1xuICBwbGF0Zm9ybU91dGxpbmU6IG51bWJlcjtcbiAgYnJpZGdlRmlsbDogbnVtYmVyO1xuICBtb3ZpbmdGaWxsOiBudW1iZXI7XG4gIGNvbGxhcHNpbmdGaWxsOiBudW1iZXI7XG4gIHNwaWtlRmlsbDogbnVtYmVyO1xuICBzcGlrZU91dGxpbmU6IG51bWJlcjtcbiAgYWNjZW50Q29sb3I6IG51bWJlcjtcbiAgd2VhdGhlcktpbmQ6ICdzcG9yZXMnIHwgJ2VtYmVycycgfCAnYmxpenphcmQnO1xuICBwYXJ0aWNsZUNvbG9yOiBudW1iZXI7XG4gIGFtYmllbnRUaW50OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBXT1JMRF9USEVNRVM6IFJlY29yZDxXb3JsZElkLCBXb3JsZFRoZW1lPiA9IHtcbiAgMToge1xuICAgIGlkOiAxLFxuICAgIG5hbWU6ICdUSEUgRk9SR09UVEVOIFdJTERTJyxcbiAgICBzaG9ydE5hbWU6ICdXT1JMRCAxJyxcbiAgICBiZ0tleTogJ2JnX3dvcmxkMScsXG4gICAgc2t5VG9wOiAweDBjMjQyOSxcbiAgICBza3lCb3R0b206IDB4MWEzZTNjLFxuICAgIHBsYXRmb3JtRmlsbDogMHgyNjM1MzIsXG4gICAgcGxhdGZvcm1Ub3A6IDB4NGNhNjYyLFxuICAgIHBsYXRmb3JtT3V0bGluZTogMHgwYjEyMTAsXG4gICAgYnJpZGdlRmlsbDogMHg2YjQ3MmIsXG4gICAgbW92aW5nRmlsbDogMHgzNTY5N2EsXG4gICAgY29sbGFwc2luZ0ZpbGw6IDB4NmU1NDQwLFxuICAgIHNwaWtlRmlsbDogMHhkOTQ1NTUsXG4gICAgc3Bpa2VPdXRsaW5lOiAweDEyMDYwOCxcbiAgICBhY2NlbnRDb2xvcjogMHg0YmU4ZmYsXG4gICAgd2VhdGhlcktpbmQ6ICdzcG9yZXMnLFxuICAgIHBhcnRpY2xlQ29sb3I6IDB4OWVmNWIyLFxuICAgIGFtYmllbnRUaW50OiAweGZmZmZmZixcbiAgfSxcbiAgMjoge1xuICAgIGlkOiAyLFxuICAgIG5hbWU6ICdUSEUgRlJBQ1RVUkVEIEFCWVNTJyxcbiAgICBzaG9ydE5hbWU6ICdXT1JMRCAyJyxcbiAgICBiZ0tleTogJ2JnX3dvcmxkMicsXG4gICAgc2t5VG9wOiAweDFhMGIxOCxcbiAgICBza3lCb3R0b206IDB4M2IxMjFjLFxuICAgIHBsYXRmb3JtRmlsbDogMHgyMzFkMjksXG4gICAgcGxhdGZvcm1Ub3A6IDB4ZDk2MTJiLFxuICAgIHBsYXRmb3JtT3V0bGluZTogMHgwOTA2MGQsXG4gICAgYnJpZGdlRmlsbDogMHg0YzQ3NTksXG4gICAgbW92aW5nRmlsbDogMHg3ZTQyYzIsXG4gICAgY29sbGFwc2luZ0ZpbGw6IDB4NzUzNTJkLFxuICAgIHNwaWtlRmlsbDogMHhmZjYyMjksXG4gICAgc3Bpa2VPdXRsaW5lOiAweDFhMDUwMixcbiAgICBhY2NlbnRDb2xvcjogMHhiNjZiZmYsXG4gICAgd2VhdGhlcktpbmQ6ICdlbWJlcnMnLFxuICAgIHBhcnRpY2xlQ29sb3I6IDB4ZmY4YTNkLFxuICAgIGFtYmllbnRUaW50OiAweGZmZThkYyxcbiAgfSxcbiAgMzoge1xuICAgIGlkOiAzLFxuICAgIG5hbWU6ICdISU1BTCBXT1JMRCcsXG4gICAgc2hvcnROYW1lOiAnV09STEQgMycsXG4gICAgYmdLZXk6ICdiZ193b3JsZDMnLFxuICAgIHNreVRvcDogMHgwZTFkM2IsXG4gICAgc2t5Qm90dG9tOiAweDI3NDc3NSxcbiAgICAvLyBIaWdoLWNvbnRyYXN0IGRhcmsgc2xhdGUgcm9jayB3aXRoIGJyaWdodCBpY2UtcmltIGFuZCBoZWF2eSBkYXJrIG91dGxpbmVcbiAgICBwbGF0Zm9ybUZpbGw6IDB4MWMyODNkLFxuICAgIHBsYXRmb3JtVG9wOiAweGJmZTlmZixcbiAgICBwbGF0Zm9ybU91dGxpbmU6IDB4MDUwOTEyLFxuICAgIGJyaWRnZUZpbGw6IDB4NWMzZTJlLFxuICAgIG1vdmluZ0ZpbGw6IDB4Mjc1Zjg1LFxuICAgIGNvbGxhcHNpbmdGaWxsOiAweDQ0NTg3MyxcbiAgICBzcGlrZUZpbGw6IDB4ZmYzYjVjLFxuICAgIHNwaWtlT3V0bGluZTogMHgwYzAzMDgsXG4gICAgYWNjZW50Q29sb3I6IDB4NTdmMGZmLFxuICAgIHdlYXRoZXJLaW5kOiAnYmxpenphcmQnLFxuICAgIHBhcnRpY2xlQ29sb3I6IDB4ZTZmN2ZmLFxuICAgIGFtYmllbnRUaW50OiAweGY0ZjlmZixcbiAgfSxcbn07XG4iLCAiaW1wb3J0IHR5cGUgeyBQbGF5ZXJBbmltU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUGxheWVySW5wdXQge1xuICBsZWZ0OiBib29sZWFuO1xuICByaWdodDogYm9vbGVhbjtcbiAganVtcEhlbGQ6IGJvb2xlYW47XG4gIGp1bXBQcmVzc2VkOiBib29sZWFuO1xuICBjcm91Y2hIZWxkOiBib29sZWFuO1xuICBjcm91Y2hQcmVzc2VkOiBib29sZWFuO1xuICBhdHRhY2tQcmVzc2VkOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFJlY3Qge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBQTEFZRVJfU1RBTkRfVyA9IDI4O1xuZXhwb3J0IGNvbnN0IFBMQVlFUl9TVEFORF9IID0gNTQ7XG5leHBvcnQgY29uc3QgUExBWUVSX0NST1VDSF9IID0gMjg7XG5leHBvcnQgY29uc3QgU1RSSUNUX01BWF9MSVZFUyA9IDM7XG5cbmV4cG9ydCBjb25zdCBQSFlTSUNTID0ge1xuICBHUkFWSVRZOiAxNTgwLFxuICBNQVhfRkFMTDogNzYwLFxuICBXQUxLX1NQRUVEOiAxMjUsXG4gIFJVTl9TUEVFRDogMzEwLFxuICBSVU5fSE9MRF9USFJFU0hPTEQ6IDAuMTYsXG4gIENST1VDSF9TUEVFRDogMTE1LFxuICBTTElERV9TUEVFRDogNDIwLFxuICBBQ0NFTF9HUk9VTkQ6IDI0MDAsXG4gIERFQ0VMX0dST1VORDogMjYwMCxcbiAgQUNDRUxfSUNFOiAxMTAwLFxuICBERUNFTF9JQ0U6IDcwMCxcbiAgQUNDRUxfQUlSOiAxNjUwLFxuICBERUNFTF9BSVI6IDkwMCxcbiAgSlVNUF9WRUw6IC02MzAsXG4gIEpVTVBfQ1VUX01VTFQ6IDAuNDgsXG4gIENPWU9URV9USU1FOiAwLjExLFxuICBKVU1QX0JVRkZFUjogMC4xMixcbiAgU0xJREVfRFVSQVRJT046IDAuMzgsXG4gIFNMSURFX0NPT0xET1dOOiAwLjQ1LFxuICBBVFRBQ0tfRFVSQVRJT046IDAuMTgsXG4gIEFUVEFDS19DT09MRE9XTjogMC4yNCxcbiAgSFVSVF9JTlZVTE46IDEuMzUsXG4gIEhVUlRfTE9DSzogMC4yOCxcbiAgTEFORF9BTklNX1RJTUU6IDAuMDksXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIFBsYXllclN0ZXBFdmVudHMge1xuICBqdW1wZWQ6IGJvb2xlYW47XG4gIGxhbmRlZDogYm9vbGVhbjtcbiAgc2xpZDogYm9vbGVhbjtcbiAgYXR0YWNrZWQ6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBjbGFzcyBQbGF5ZXJDb250cm9sbGVyIHtcbiAgLy8gUG9zaXRpb24gcmVwcmVzZW50cyBib3R0b20tY2VudGVyIG9mIHRoZSBwbGF5ZXIncyBwaHlzaWNzIGhpdGJveFxuICBwdWJsaWMgeCA9IDkwO1xuICBwdWJsaWMgeSA9IDQ3NjtcbiAgcHVibGljIHZ4ID0gMDtcbiAgcHVibGljIHZ5ID0gMDtcbiAgcHVibGljIGZhY2luZzogLTEgfCAxID0gMTtcbiAgcHVibGljIGxpdmVzID0gU1RSSUNUX01BWF9MSVZFUztcbiAgcHVibGljIGdyb3VuZGVkID0gZmFsc2U7XG4gIHB1YmxpYyBvbkljZSA9IGZhbHNlO1xuICBwdWJsaWMgY3JvdWNoaW5nID0gZmFsc2U7XG4gIHB1YmxpYyBzbGlkaW5nID0gZmFsc2U7XG4gIHB1YmxpYyBzdGF0ZTogUGxheWVyQW5pbVN0YXRlID0gJ2lkbGUnO1xuXG4gIHB1YmxpYyBjb3lvdGVUaW1lciA9IDA7XG4gIHB1YmxpYyBqdW1wQnVmZmVyVGltZXIgPSAwO1xuICBwdWJsaWMgc2xpZGVUaW1lciA9IDA7XG4gIHB1YmxpYyBzbGlkZUNvb2xkb3duID0gMDtcbiAgcHVibGljIGF0dGFja1RpbWVyID0gMDtcbiAgcHVibGljIGF0dGFja0Nvb2xkb3duID0gMDtcbiAgcHVibGljIGh1cnRUaW1lciA9IDA7XG4gIHB1YmxpYyBpbnZ1bG5UaW1lciA9IDA7XG4gIHB1YmxpYyBsYW5kVGltZXIgPSAwO1xuICBwdWJsaWMgZGVhZCA9IGZhbHNlO1xuICBwdWJsaWMgdmljdG9yaW91cyA9IGZhbHNlO1xuXG4gIC8vIFRyYWNrIHNhZmUgcmVzcGF3biBwb2ludCBvbiBncm91bmRcbiAgcHVibGljIGxhc3RTYWZlWCA9IDkwO1xuICBwdWJsaWMgbGFzdFNhZmVZID0gNDc2O1xuXG4gIHByaXZhdGUgd2FzR3JvdW5kZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBydW5BbmltQ2xvY2sgPSAwO1xuICBwcml2YXRlIG1vdmVIb2xkVGltZSA9IDA7XG4gIHByaXZhdGUgbW92ZUhvbGREaXI6IC0xIHwgMCB8IDEgPSAwO1xuXG4gIHB1YmxpYyByZXNldChzcGF3blg6IG51bWJlciwgc3Bhd25ZOiBudW1iZXIsIHByZXNlcnZlTGl2ZXMgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMueCA9IHNwYXduWDtcbiAgICB0aGlzLnkgPSBzcGF3blkgKyBQTEFZRVJfU1RBTkRfSDtcbiAgICB0aGlzLmxhc3RTYWZlWCA9IHRoaXMueDtcbiAgICB0aGlzLmxhc3RTYWZlWSA9IHRoaXMueTtcbiAgICB0aGlzLnZ4ID0gMDtcbiAgICB0aGlzLnZ5ID0gMDtcbiAgICB0aGlzLmZhY2luZyA9IDE7XG4gICAgaWYgKCFwcmVzZXJ2ZUxpdmVzKSB7XG4gICAgICB0aGlzLmxpdmVzID0gU1RSSUNUX01BWF9MSVZFUztcbiAgICB9XG4gICAgdGhpcy5ncm91bmRlZCA9IGZhbHNlO1xuICAgIHRoaXMud2FzR3JvdW5kZWQgPSBmYWxzZTtcbiAgICB0aGlzLm9uSWNlID0gZmFsc2U7XG4gICAgdGhpcy5jcm91Y2hpbmcgPSBmYWxzZTtcbiAgICB0aGlzLnNsaWRpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmNveW90ZVRpbWVyID0gMDtcbiAgICB0aGlzLmp1bXBCdWZmZXJUaW1lciA9IDA7XG4gICAgdGhpcy5zbGlkZVRpbWVyID0gMDtcbiAgICB0aGlzLnNsaWRlQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuYXR0YWNrVGltZXIgPSAwO1xuICAgIHRoaXMuYXR0YWNrQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuaHVydFRpbWVyID0gMDtcbiAgICB0aGlzLmludnVsblRpbWVyID0gMC42O1xuICAgIHRoaXMubGFuZFRpbWVyID0gMDtcbiAgICB0aGlzLmRlYWQgPSBmYWxzZTtcbiAgICB0aGlzLnZpY3RvcmlvdXMgPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlID0gJ2lkbGUnO1xuICAgIHRoaXMucnVuQW5pbUNsb2NrID0gMDtcbiAgICB0aGlzLm1vdmVIb2xkVGltZSA9IDA7XG4gICAgdGhpcy5tb3ZlSG9sZERpciA9IDA7XG4gIH1cblxuICBwdWJsaWMgZ2V0SGl0Ym94KCk6IFJlY3Qge1xuICAgIGNvbnN0IGggPSB0aGlzLmNyb3VjaGluZyB8fCB0aGlzLnNsaWRpbmcgPyBQTEFZRVJfQ1JPVUNIX0ggOiBQTEFZRVJfU1RBTkRfSDtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy54IC0gUExBWUVSX1NUQU5EX1cgLyAyLFxuICAgICAgeTogdGhpcy55IC0gaCxcbiAgICAgIHc6IFBMQVlFUl9TVEFORF9XLFxuICAgICAgaCxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGdldE11enpsZVBvc2l0aW9uKCk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgbG93ID0gdGhpcy5jcm91Y2hpbmcgfHwgdGhpcy5zbGlkaW5nO1xuICAgIHJldHVybiB7XG4gICAgICB4OiB0aGlzLnggKyB0aGlzLmZhY2luZyAqIDI4LFxuICAgICAgeTogdGhpcy55IC0gKGxvdyA/IDIwIDogMzQpLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKFxuICAgIGR0OiBudW1iZXIsXG4gICAgaW5wdXQ6IFBsYXllcklucHV0LFxuICAgIGNhblN0YW5kVXA6ICgpID0+IGJvb2xlYW5cbiAgKTogUGxheWVyU3RlcEV2ZW50cyB7XG4gICAgY29uc3QgZXZlbnRzOiBQbGF5ZXJTdGVwRXZlbnRzID0ge1xuICAgICAganVtcGVkOiBmYWxzZSxcbiAgICAgIGxhbmRlZDogZmFsc2UsXG4gICAgICBzbGlkOiBmYWxzZSxcbiAgICAgIGF0dGFja2VkOiBmYWxzZSxcbiAgICB9O1xuXG4gICAgaWYgKHRoaXMuZGVhZCkge1xuICAgICAgdGhpcy52eCAqPSAwLjg1O1xuICAgICAgdGhpcy52eSA9IE1hdGgubWluKFBIWVNJQ1MuTUFYX0ZBTEwsIHRoaXMudnkgKyBQSFlTSUNTLkdSQVZJVFkgKiBkdCk7XG4gICAgICB0aGlzLnN0YXRlID0gJ2RlYXRoJztcbiAgICAgIHJldHVybiBldmVudHM7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMudmljdG9yaW91cykge1xuICAgICAgdGhpcy52eCAqPSAwLjg7XG4gICAgICB0aGlzLnZ5ID0gTWF0aC5taW4oUEhZU0lDUy5NQVhfRkFMTCwgdGhpcy52eSArIFBIWVNJQ1MuR1JBVklUWSAqIGR0KTtcbiAgICAgIHRoaXMuc3RhdGUgPSAndmljdG9yeSc7XG4gICAgICByZXR1cm4gZXZlbnRzO1xuICAgIH1cblxuICAgIHRoaXMuY295b3RlVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmNveW90ZVRpbWVyIC0gZHQpO1xuICAgIHRoaXMuanVtcEJ1ZmZlclRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5qdW1wQnVmZmVyVGltZXIgLSBkdCk7XG4gICAgdGhpcy5zbGlkZUNvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5zbGlkZUNvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMuYXR0YWNrVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmF0dGFja1RpbWVyIC0gZHQpO1xuICAgIHRoaXMuYXR0YWNrQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmF0dGFja0Nvb2xkb3duIC0gZHQpO1xuICAgIHRoaXMuaHVydFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5odXJ0VGltZXIgLSBkdCk7XG4gICAgdGhpcy5pbnZ1bG5UaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuaW52dWxuVGltZXIgLSBkdCk7XG4gICAgdGhpcy5sYW5kVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmxhbmRUaW1lciAtIGR0KTtcblxuICAgIGlmICh0aGlzLmdyb3VuZGVkKSB7XG4gICAgICB0aGlzLmNveW90ZVRpbWVyID0gUEhZU0lDUy5DT1lPVEVfVElNRTtcbiAgICAgIGlmICghdGhpcy53YXNHcm91bmRlZCkge1xuICAgICAgICB0aGlzLmxhbmRUaW1lciA9IFBIWVNJQ1MuTEFORF9BTklNX1RJTUU7XG4gICAgICAgIGV2ZW50cy5sYW5kZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLndhc0dyb3VuZGVkID0gdGhpcy5ncm91bmRlZDtcblxuICAgIGlmIChpbnB1dC5qdW1wUHJlc3NlZCkge1xuICAgICAgdGhpcy5qdW1wQnVmZmVyVGltZXIgPSBQSFlTSUNTLkpVTVBfQlVGRkVSO1xuICAgIH1cblxuICAgIGNvbnN0IG1vdmVEaXIgPSAoaW5wdXQucmlnaHQgPyAxIDogMCkgLSAoaW5wdXQubGVmdCA/IDEgOiAwKTtcblxuICAgIC8vIEF0dGFja1xuICAgIGlmIChpbnB1dC5hdHRhY2tQcmVzc2VkICYmIHRoaXMuYXR0YWNrQ29vbGRvd24gPD0gMCAmJiB0aGlzLmh1cnRUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmF0dGFja1RpbWVyID0gUEhZU0lDUy5BVFRBQ0tfRFVSQVRJT047XG4gICAgICB0aGlzLmF0dGFja0Nvb2xkb3duID0gUEhZU0lDUy5BVFRBQ0tfQ09PTERPV047XG4gICAgICBldmVudHMuYXR0YWNrZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIC8vIENyb3VjaCAmIFNsaWRlIGxvZ2ljXG4gICAgaWYgKHRoaXMuaHVydFRpbWVyIDw9IDApIHtcbiAgICAgIGlmICh0aGlzLnNsaWRpbmcpIHtcbiAgICAgICAgdGhpcy5zbGlkZVRpbWVyIC09IGR0O1xuICAgICAgICBpZiAodGhpcy5zbGlkZVRpbWVyIDw9IDApIHtcbiAgICAgICAgICB0aGlzLnNsaWRpbmcgPSBmYWxzZTtcbiAgICAgICAgICBpZiAoIWlucHV0LmNyb3VjaEhlbGQgJiYgY2FuU3RhbmRVcCgpKSB7XG4gICAgICAgICAgICB0aGlzLmNyb3VjaGluZyA9IGZhbHNlO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmNyb3VjaGluZyA9IHRydWU7XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChtb3ZlRGlyID09PSAwKSB7XG4gICAgICAgICAgICB0aGlzLnZ4ID0gMDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAodGhpcy5ncm91bmRlZCAmJiBpbnB1dC5jcm91Y2hQcmVzc2VkICYmIE1hdGguYWJzKHRoaXMudngpID4gMTMwICYmIHRoaXMuc2xpZGVDb29sZG93biA8PSAwKSB7XG4gICAgICAgIHRoaXMuc2xpZGluZyA9IHRydWU7XG4gICAgICAgIHRoaXMuY3JvdWNoaW5nID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5zbGlkZVRpbWVyID0gUEhZU0lDUy5TTElERV9EVVJBVElPTjtcbiAgICAgICAgdGhpcy5zbGlkZUNvb2xkb3duID0gUEhZU0lDUy5TTElERV9DT09MRE9XTjtcbiAgICAgICAgdGhpcy5mYWNpbmcgPSBtb3ZlRGlyICE9PSAwID8gKG1vdmVEaXIgYXMgLTEgfCAxKSA6IHRoaXMuZmFjaW5nO1xuICAgICAgICB0aGlzLnZ4ID0gdGhpcy5mYWNpbmcgKiBQSFlTSUNTLlNMSURFX1NQRUVEO1xuICAgICAgICBldmVudHMuc2xpZCA9IHRydWU7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuZ3JvdW5kZWQgJiYgaW5wdXQuY3JvdWNoSGVsZCkge1xuICAgICAgICB0aGlzLmNyb3VjaGluZyA9IHRydWU7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuY3JvdWNoaW5nICYmIGNhblN0YW5kVXAoKSkge1xuICAgICAgICB0aGlzLmNyb3VjaGluZyA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEhvcml6b250YWwgbW92ZW1lbnRcbiAgICBpZiAodGhpcy5odXJ0VGltZXIgPiAwKSB7XG4gICAgICB0aGlzLm1vdmVIb2xkVGltZSA9IDA7XG4gICAgICB0aGlzLm1vdmVIb2xkRGlyID0gMDtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc2xpZGluZykge1xuICAgICAgdGhpcy52eCAqPSBNYXRoLnBvdygwLjI4LCBkdCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGFjY2VsID0gdGhpcy5ncm91bmRlZFxuICAgICAgICA/IHRoaXMub25JY2VcbiAgICAgICAgICA/IFBIWVNJQ1MuQUNDRUxfSUNFXG4gICAgICAgICAgOiBQSFlTSUNTLkFDQ0VMX0dST1VORFxuICAgICAgICA6IFBIWVNJQ1MuQUNDRUxfQUlSO1xuXG4gICAgICBpZiAobW92ZURpciAhPT0gMCkge1xuICAgICAgICBjb25zdCBkaXIgPSBtb3ZlRGlyIGFzIC0xIHwgMTtcbiAgICAgICAgaWYgKGRpciAhPT0gdGhpcy5tb3ZlSG9sZERpcikge1xuICAgICAgICAgIHRoaXMubW92ZUhvbGREaXIgPSBkaXI7XG4gICAgICAgICAgdGhpcy5tb3ZlSG9sZFRpbWUgPSAwO1xuICAgICAgICAgIC8vIENsZWFyIG9wcG9zaXRlIG1vbWVudHVtIGZvciBjcmlzcCBkaXJlY3Rpb25hbCByZXZlcnNhbFxuICAgICAgICAgIGlmICgoZGlyID4gMCAmJiB0aGlzLnZ4IDwgMCkgfHwgKGRpciA8IDAgJiYgdGhpcy52eCA+IDApKSB7XG4gICAgICAgICAgICB0aGlzLnZ4ID0gMDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5mYWNpbmcgPSBkaXI7XG4gICAgICAgIHRoaXMubW92ZUhvbGRUaW1lICs9IGR0O1xuXG4gICAgICAgIGlmICh0aGlzLmNyb3VjaGluZykge1xuICAgICAgICAgIGNvbnN0IHRhcmdldFZ4ID0gZGlyICogUEhZU0lDUy5DUk9VQ0hfU1BFRUQ7XG4gICAgICAgICAgaWYgKHRoaXMudnggPCB0YXJnZXRWeCkge1xuICAgICAgICAgICAgdGhpcy52eCA9IE1hdGgubWluKHRhcmdldFZ4LCB0aGlzLnZ4ICsgYWNjZWwgKiBkdCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudnggPSBNYXRoLm1heCh0YXJnZXRWeCwgdGhpcy52eCAtIGFjY2VsICogZHQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLm1vdmVIb2xkVGltZSA8IFBIWVNJQ1MuUlVOX0hPTERfVEhSRVNIT0xEKSB7XG4gICAgICAgICAgLy8gUXVpY2sgcHJlc3MgLyB0YXA6IGNyaXNwIHNpbmdsZS1zdGVwIHdhbGtpbmcgcGFjZVxuICAgICAgICAgIHRoaXMudnggPSBkaXIgKiBQSFlTSUNTLldBTEtfU1BFRUQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gSGVsZCBwYXN0IHRocmVzaG9sZDogc21vb3RobHkgdHJhbnNpdGlvbiBpbnRvIGZ1bGwgcnVubmluZyBzcGVlZFxuICAgICAgICAgIGNvbnN0IHRhcmdldFZ4ID0gZGlyICogUEhZU0lDUy5SVU5fU1BFRUQ7XG4gICAgICAgICAgaWYgKHRoaXMudnggPCB0YXJnZXRWeCkge1xuICAgICAgICAgICAgdGhpcy52eCA9IE1hdGgubWluKHRhcmdldFZ4LCB0aGlzLnZ4ICsgYWNjZWwgKiBkdCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudnggPSBNYXRoLm1heCh0YXJnZXRWeCwgdGhpcy52eCAtIGFjY2VsICogZHQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gU3RvcCBpbW1lZGlhdGVseSB3aGVuIG5vIGhvcml6b250YWwgbW92ZW1lbnQgaW5wdXQgaXMgaGVsZFxuICAgICAgICB0aGlzLm1vdmVIb2xkRGlyID0gMDtcbiAgICAgICAgdGhpcy5tb3ZlSG9sZFRpbWUgPSAwO1xuICAgICAgICB0aGlzLnZ4ID0gMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBKdW1wICh3aXRoIGNveW90ZSB0aW1lICsganVtcCBidWZmZXIpXG4gICAgaWYgKHRoaXMuanVtcEJ1ZmZlclRpbWVyID4gMCAmJiB0aGlzLmNveW90ZVRpbWVyID4gMCAmJiB0aGlzLmh1cnRUaW1lciA8PSAwICYmIGNhblN0YW5kVXAoKSkge1xuICAgICAgdGhpcy52eSA9IFBIWVNJQ1MuSlVNUF9WRUw7XG4gICAgICB0aGlzLmdyb3VuZGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmNveW90ZVRpbWVyID0gMDtcbiAgICAgIHRoaXMuanVtcEJ1ZmZlclRpbWVyID0gMDtcbiAgICAgIHRoaXMuY3JvdWNoaW5nID0gZmFsc2U7XG4gICAgICB0aGlzLnNsaWRpbmcgPSBmYWxzZTtcbiAgICAgIGV2ZW50cy5qdW1wZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIC8vIFZhcmlhYmxlIGp1bXAgaGVpZ2h0IHdoZW4gYnV0dG9uIHJlbGVhc2VkIGVhcmx5XG4gICAgaWYgKCFpbnB1dC5qdW1wSGVsZCAmJiB0aGlzLnZ5IDwgLTE4MCkge1xuICAgICAgdGhpcy52eSAqPSBNYXRoLnBvdyhQSFlTSUNTLkpVTVBfQ1VUX01VTFQsIGR0ICogMTApO1xuICAgIH1cblxuICAgIC8vIEdyYXZpdHlcbiAgICB0aGlzLnZ5ID0gTWF0aC5taW4oUEhZU0lDUy5NQVhfRkFMTCwgdGhpcy52eSArIFBIWVNJQ1MuR1JBVklUWSAqIGR0KTtcblxuICAgIC8vIFVwZGF0ZSBhbmltYXRpb24gc3RhdGVcbiAgICB0aGlzLnJ1bkFuaW1DbG9jayArPSBkdDtcbiAgICBpZiAodGhpcy5odXJ0VGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnN0YXRlID0gJ2h1cnQnO1xuICAgIH0gZWxzZSBpZiAodGhpcy5hdHRhY2tUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuc3RhdGUgPSAnYXR0YWNrJztcbiAgICB9IGVsc2UgaWYgKHRoaXMuc2xpZGluZykge1xuICAgICAgdGhpcy5zdGF0ZSA9ICdzbGlkZSc7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNyb3VjaGluZyAmJiB0aGlzLmdyb3VuZGVkKSB7XG4gICAgICB0aGlzLnN0YXRlID0gJ2Nyb3VjaCc7XG4gICAgfSBlbHNlIGlmICghdGhpcy5ncm91bmRlZCkge1xuICAgICAgdGhpcy5zdGF0ZSA9IHRoaXMudnkgPCAwID8gJ2p1bXAnIDogJ2ZhbGwnO1xuICAgIH0gZWxzZSBpZiAodGhpcy5sYW5kVGltZXIgPiAwICYmIE1hdGguYWJzKHRoaXMudngpIDwgNDApIHtcbiAgICAgIHRoaXMuc3RhdGUgPSAnbGFuZCc7XG4gICAgfSBlbHNlIGlmIChNYXRoLmFicyh0aGlzLnZ4KSA+IDE5MCkge1xuICAgICAgdGhpcy5zdGF0ZSA9ICdydW4nO1xuICAgIH0gZWxzZSBpZiAoTWF0aC5hYnModGhpcy52eCkgPiAyMikge1xuICAgICAgdGhpcy5zdGF0ZSA9ICd3YWxrJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zdGF0ZSA9ICdpZGxlJztcbiAgICB9XG5cbiAgICByZXR1cm4gZXZlbnRzO1xuICB9XG5cbiAgcHVibGljIGdldFNwcml0ZUZyYW1lSW5kZXgoKTogbnVtYmVyIHtcbiAgICAvLyBGcmFtZSBtYXAgZm9yIGFzc2V0cy9zcHJpdGVzL3BsYXllcl9zaGVldF80eDQucG5nICgxMiBmcmFtZXMsIDR4NCBncmlkKTpcbiAgICAvLyAwLTM6IHJ1biBjeWNsZSwgNDogaWRsZSwgNToganVtcCwgNjogZmFsbCwgNzogY3JvdWNoL3NsaWRlL2xhbmQsXG4gICAgLy8gODogYXR0YWNrLCA5OiBodXJ0LCAxMDogZGVhdGgsIDExOiB2aWN0b3J5XG4gICAgc3dpdGNoICh0aGlzLnN0YXRlKSB7XG4gICAgICBjYXNlICdydW4nOlxuICAgICAgICByZXR1cm4gTWF0aC5mbG9vcih0aGlzLnJ1bkFuaW1DbG9jayAqIDExKSAlIDQ7XG4gICAgICBjYXNlICd3YWxrJzpcbiAgICAgICAgcmV0dXJuIE1hdGguZmxvb3IodGhpcy5ydW5BbmltQ2xvY2sgKiA2LjUpICUgNDtcbiAgICAgIGNhc2UgJ2lkbGUnOlxuICAgICAgICByZXR1cm4gNDtcbiAgICAgIGNhc2UgJ2p1bXAnOlxuICAgICAgICByZXR1cm4gNTtcbiAgICAgIGNhc2UgJ2ZhbGwnOlxuICAgICAgICByZXR1cm4gNjtcbiAgICAgIGNhc2UgJ2Nyb3VjaCc6XG4gICAgICBjYXNlICdzbGlkZSc6XG4gICAgICBjYXNlICdsYW5kJzpcbiAgICAgICAgcmV0dXJuIDc7XG4gICAgICBjYXNlICdhdHRhY2snOlxuICAgICAgICByZXR1cm4gODtcbiAgICAgIGNhc2UgJ2h1cnQnOlxuICAgICAgICByZXR1cm4gOTtcbiAgICAgIGNhc2UgJ2RlYXRoJzpcbiAgICAgICAgcmV0dXJuIDEwO1xuICAgICAgY2FzZSAndmljdG9yeSc6XG4gICAgICAgIHJldHVybiAxMTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYXBwbHlEYW1hZ2Uoa25vY2tEaXI6IC0xIHwgMSk6ICdpZ25vcmVkJyB8ICdodXJ0JyB8ICdkZWFkJyB7XG4gICAgaWYgKHRoaXMuaW52dWxuVGltZXIgPiAwIHx8IHRoaXMuZGVhZCB8fCB0aGlzLnZpY3RvcmlvdXMpIHJldHVybiAnaWdub3JlZCc7XG4gICAgdGhpcy5saXZlcyA9IE1hdGgubWF4KDAsIHRoaXMubGl2ZXMgLSAxKTtcbiAgICB0aGlzLmludnVsblRpbWVyID0gUEhZU0lDUy5IVVJUX0lOVlVMTjtcbiAgICB0aGlzLmh1cnRUaW1lciA9IFBIWVNJQ1MuSFVSVF9MT0NLO1xuICAgIHRoaXMuc2xpZGluZyA9IGZhbHNlO1xuICAgIHRoaXMuY3JvdWNoaW5nID0gZmFsc2U7XG4gICAgdGhpcy52eCA9IGtub2NrRGlyICogMjEwO1xuICAgIHRoaXMudnkgPSAtMzEwO1xuICAgIHRoaXMuZ3JvdW5kZWQgPSBmYWxzZTtcbiAgICBpZiAodGhpcy5saXZlcyA8PSAwKSB7XG4gICAgICB0aGlzLmRlYWQgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0ZSA9ICdkZWF0aCc7XG4gICAgICByZXR1cm4gJ2RlYWQnO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlID0gJ2h1cnQnO1xuICAgIHJldHVybiAnaHVydCc7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEJvc3NEZWYsIERpZmZpY3VsdHksIEVuZW15QXJjaGV0eXBlLCBFbmVteURlZiwgV29ybGRJZCB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB0eXBlIHsgUmVjdCB9IGZyb20gJy4vcGxheWVyJztcblxuZXhwb3J0IGludGVyZmFjZSBQcm9qZWN0aWxlIHtcbiAgaWQ6IG51bWJlcjtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7IC8vIFN0cmljdGx5IGhvcml6b250YWwgKHZ5ID09PSAwKSBPUiBzdHJpY3RseSB2ZXJ0aWNhbCAodnggPT09IDApXG4gIHZ5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG4gIGZyb21Cb3NzPzogYm9vbGVhbjtcbiAgZnJvbVBsYXllcj86IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgRW5lbXlFbnRpdHkge1xuICBpZDogbnVtYmVyO1xuICB0eXBlOiBFbmVteUFyY2hldHlwZTtcbiAgd29ybGQ6IFdvcmxkSWQ7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyOyAvLyBib3R0b20tY2VudGVyIGZvciBncm91bmQgZW5lbWllcywgY2VudGVyIGZvciBmbHllcnNcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIGZhY2luZzogLTEgfCAxO1xuICBocDogbnVtYmVyO1xuICBtYXhIcDogbnVtYmVyO1xuICBwYXRyb2xNaW5YOiBudW1iZXI7XG4gIHBhdHJvbE1heFg6IG51bWJlcjtcbiAgYmFzZVk6IG51bWJlcjtcbiAgZmlyZUF4aXM6ICdob3Jpem9udGFsJyB8ICd2ZXJ0aWNhbCc7XG4gIHN0YXRlOiAncGF0cm9sJyB8ICdhaW1pbmcnIHwgJ2Nvb2xkb3duJyB8ICdodXJ0JyB8ICdkZWFkJztcbiAgdGltZXI6IG51bWJlcjtcbiAgYWltRHVyYXRpb246IG51bWJlcjtcbiAgYWltRGlyWDogbnVtYmVyOyAvLyAtMSwgMCwgb3IgMVxuICBhaW1EaXJZOiBudW1iZXI7IC8vIC0xLCAwLCBvciAxIChuZXZlciBib3RoIG5vbi16ZXJvISlcbiAgaHVydEZsYXNoOiBudW1iZXI7XG4gIGp1bXBUaW1lcjogbnVtYmVyO1xuICBwaGFzZUNsb2NrOiBudW1iZXI7XG4gIGNoYXNpbmc6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQm9zc0VudGl0eSB7XG4gIGRlZjogQm9zc0RlZjtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7IC8vIGJvdHRvbS1jZW50ZXJcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIGZhY2luZzogLTEgfCAxO1xuICBocDogbnVtYmVyO1xuICBtYXhIcDogbnVtYmVyO1xuICBwaGFzZTogMSB8IDIgfCAzO1xuICBhY3RpdmU6IGJvb2xlYW47XG4gIHN0YXRlOiAnaWRsZScgfCAndGVsZWdyYXBoJyB8ICdjaGFyZ2UnIHwgJ3NsYW0nIHwgJ3ZvbGxleScgfCAndnVsbmVyYWJsZScgfCAnZGVmZWF0ZWQnO1xuICBzdGF0ZVRpbWVyOiBudW1iZXI7XG4gIGF0dGFja0luZGV4OiBudW1iZXI7XG4gIGh1cnRGbGFzaDogbnVtYmVyO1xuICBkZWZlYXRUaW1lcjogbnVtYmVyO1xufVxuXG5sZXQgbmV4dEVudGl0eUlkID0gMTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUVuZW15RW50aXR5KFxuICBkZWY6IEVuZW15RGVmLFxuICB3b3JsZDogV29ybGRJZCxcbiAgZGlmZmljdWx0eTogRGlmZmljdWx0eVxuKTogRW5lbXlFbnRpdHkge1xuICBjb25zdCBpc0ZseWVyID0gZGVmLnR5cGUgPT09ICdmbHllcic7XG4gIGNvbnN0IGlzQXJtb3JlZCA9IGRlZi50eXBlID09PSAnYXJtb3JlZCc7XG4gIGNvbnN0IGlzR3VubmVyID0gZGVmLnR5cGUgPT09ICdndW5uZXInIHx8IGRlZi50eXBlID09PSAnc2hvb3Rlcic7XG5cbiAgLy8gRmFpciBhaW1pbmcgd2FybmluZyBkZWxheSAoMS4yc1x1MjAxMzIuMXMpIGZvciBndW5uZXJzL3Nob290ZXJzXG4gIGNvbnN0IGFpbUR1cmF0aW9uID1cbiAgICBkaWZmaWN1bHR5ID09PSAnZWFzeScgPyAyLjEgOiBkaWZmaWN1bHR5ID09PSAnaGFyZCcgPyAxLjI1IDogMS42NTtcblxuICBjb25zdCBocCA9IGlzQXJtb3JlZCA/IChkaWZmaWN1bHR5ID09PSAnaGFyZCcgPyA0IDogMykgOiBpc0d1bm5lciA/IDIgOiAyO1xuICBjb25zdCB3ID0gaXNBcm1vcmVkID8gNDQgOiBpc0ZseWVyID8gNDAgOiAzNDtcbiAgY29uc3QgaCA9IGlzQXJtb3JlZCA/IDU0IDogaXNGbHllciA/IDM2IDogNDg7XG5cbiAgcmV0dXJuIHtcbiAgICBpZDogbmV4dEVudGl0eUlkKyssXG4gICAgdHlwZTogZGVmLnR5cGUsXG4gICAgd29ybGQsXG4gICAgeDogZGVmLngsXG4gICAgeTogZGVmLnksXG4gICAgdng6IGRlZi50eXBlID09PSAncGF0cm9sJyB8fCBpc0FybW9yZWQgfHwgaXNGbHllciA/IDg1IDogMCxcbiAgICB2eTogMCxcbiAgICB3LFxuICAgIGgsXG4gICAgZmFjaW5nOiBkZWYuZmFjaW5nID8/IC0xLFxuICAgIGhwLFxuICAgIG1heEhwOiBocCxcbiAgICBwYXRyb2xNaW5YOiBkZWYucGF0cm9sTWluWCA/PyBkZWYueCAtIDExMCxcbiAgICBwYXRyb2xNYXhYOiBkZWYucGF0cm9sTWF4WCA/PyBkZWYueCArIDExMCxcbiAgICBiYXNlWTogZGVmLnksXG4gICAgZmlyZUF4aXM6IGRlZi5maXJlQXhpcyA/PyAnaG9yaXpvbnRhbCcsXG4gICAgc3RhdGU6ICdwYXRyb2wnLFxuICAgIHRpbWVyOiAwLFxuICAgIGFpbUR1cmF0aW9uLFxuICAgIGFpbURpclg6IGRlZi5mYWNpbmcgPz8gLTEsXG4gICAgYWltRGlyWTogMCxcbiAgICBodXJ0Rmxhc2g6IDAsXG4gICAganVtcFRpbWVyOiAxLjQsXG4gICAgcGhhc2VDbG9jazogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgIGNoYXNpbmc6IGZhbHNlLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0RW5lbXlIaXRib3goZTogRW5lbXlFbnRpdHkpOiBSZWN0IHtcbiAgaWYgKGUudHlwZSA9PT0gJ2ZseWVyJykge1xuICAgIHJldHVybiB7IHg6IGUueCAtIGUudyAvIDIsIHk6IGUueSAtIGUuaCAvIDIsIHc6IGUudywgaDogZS5oIH07XG4gIH1cbiAgcmV0dXJuIHsgeDogZS54IC0gZS53IC8gMiwgeTogZS55IC0gZS5oLCB3OiBlLncsIGg6IGUuaCB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQm9zc0VudGl0eShkZWY6IEJvc3NEZWYpOiBCb3NzRW50aXR5IHtcbiAgcmV0dXJuIHtcbiAgICBkZWYsXG4gICAgeDogZGVmLngsXG4gICAgeTogZGVmLnksXG4gICAgdng6IDAsXG4gICAgdnk6IDAsXG4gICAgdzogNzYsXG4gICAgaDogMTAyLFxuICAgIGZhY2luZzogLTEsXG4gICAgaHA6IGRlZi5tYXhIcCxcbiAgICBtYXhIcDogZGVmLm1heEhwLFxuICAgIHBoYXNlOiAxLFxuICAgIGFjdGl2ZTogZmFsc2UsXG4gICAgc3RhdGU6ICdpZGxlJyxcbiAgICBzdGF0ZVRpbWVyOiAxLjIsXG4gICAgYXR0YWNrSW5kZXg6IDAsXG4gICAgaHVydEZsYXNoOiAwLFxuICAgIGRlZmVhdFRpbWVyOiAwLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0Qm9zc0hpdGJveChiOiBCb3NzRW50aXR5KTogUmVjdCB7XG4gIHJldHVybiB7IHg6IGIueCAtIGIudyAvIDIsIHk6IGIueSAtIGIuaCwgdzogYi53LCBoOiBiLmggfTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBFbmVteVN0ZXBDYWxsYmFja3Mge1xuICBoYXNMaW5lT2ZTaWdodDogKHgxOiBudW1iZXIsIHkxOiBudW1iZXIsIHgyOiBudW1iZXIsIHkyOiBudW1iZXIpID0+IGJvb2xlYW47XG4gIG9uR3VuV2FybjogKCkgPT4gdm9pZDtcbiAgb25HdW5GaXJlOiAocHJvajogUHJvamVjdGlsZSkgPT4gdm9pZDtcbiAgb25Cb3NzUm9hcjogKCkgPT4gdm9pZDtcbiAgb25Cb3NzUm9ja1NwYXduOiAoeDogbnVtYmVyKSA9PiB2b2lkO1xuICBvbkJvc3NTbm93U2xpZGU6IChzbGlkZUhlaWdodDogJ2hpZ2gnIHwgJ2xvdycsIGZyb21SaWdodDogYm9vbGVhbikgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVwZGF0ZUVuZW15KFxuICBlOiBFbmVteUVudGl0eSxcbiAgZHQ6IG51bWJlcixcbiAgcGxheWVyWDogbnVtYmVyLFxuICBwbGF5ZXJZOiBudW1iZXIsXG4gIGNhbWVyYUxlZnQ6IG51bWJlcixcbiAgY2FtZXJhUmlnaHQ6IG51bWJlcixcbiAgZGlmZmljdWx0eTogRGlmZmljdWx0eSxcbiAgY2I6IEVuZW15U3RlcENhbGxiYWNrc1xuKTogdm9pZCB7XG4gIGlmIChlLnN0YXRlID09PSAnZGVhZCcpIHJldHVybjtcbiAgZS5waGFzZUNsb2NrICs9IGR0O1xuICBlLmh1cnRGbGFzaCA9IE1hdGgubWF4KDAsIGUuaHVydEZsYXNoIC0gZHQpO1xuXG4gIGNvbnN0IHNwZWVkTXVsdCA9IGRpZmZpY3VsdHkgPT09ICdlYXN5JyA/IDAuODggOiBkaWZmaWN1bHR5ID09PSAnaGFyZCcgPyAxLjE1IDogMS4wO1xuICBjb25zdCBuZWFyVmlzaWJsZSA9IGUueCA+PSBjYW1lcmFMZWZ0IC0gMTIwICYmIGUueCA8PSBjYW1lcmFSaWdodCArIDEyMDtcbiAgY29uc3QgZHhUb1BsYXllciA9IHBsYXllclggLSBlLng7XG4gIGNvbnN0IGR5VG9QbGF5ZXIgPSBwbGF5ZXJZIC0gZS55O1xuXG4gIGlmIChlLnR5cGUgPT09ICdwYXRyb2wnIHx8IGUudHlwZSA9PT0gJ2FybW9yZWQnKSB7XG4gICAgY29uc3QgY2FuQ2hhc2UgPSBuZWFyVmlzaWJsZSAmJiBNYXRoLmFicyhkeFRvUGxheWVyKSA8IDQ2MCAmJiBNYXRoLmFicyhkeVRvUGxheWVyKSA8IDE2MDtcbiAgICBlLmNoYXNpbmcgPSBjYW5DaGFzZTtcblxuICAgIGlmIChjYW5DaGFzZSAmJiBNYXRoLmFicyhkeFRvUGxheWVyKSA+IDEwKSB7XG4gICAgICBjb25zdCBjaGFzZVNwZCA9IChlLnR5cGUgPT09ICdhcm1vcmVkJyA/IDE2MCA6IDIyMCkgKiBzcGVlZE11bHQ7XG4gICAgICBjb25zdCBkaXI6IC0xIHwgMSA9IGR4VG9QbGF5ZXIgPj0gMCA/IDEgOiAtMTtcbiAgICAgIGUudnggPSBkaXIgKiBjaGFzZVNwZDtcbiAgICAgIGUuZmFjaW5nID0gZGlyO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBwYXRyb2xTcGQgPSAoZS50eXBlID09PSAnYXJtb3JlZCcgPyA3OCA6IDExNSkgKiBzcGVlZE11bHQ7XG4gICAgICBpZiAoZS52eCA9PT0gMCkgZS52eCA9IHBhdHJvbFNwZDtcbiAgICAgIGVsc2UgZS52eCA9IE1hdGguc2lnbihlLnZ4KSAqIHBhdHJvbFNwZDtcbiAgICB9XG5cbiAgICBlLnggKz0gZS52eCAqIGR0O1xuICAgIGlmIChlLnggPD0gZS5wYXRyb2xNaW5YKSB7XG4gICAgICBlLnggPSBlLnBhdHJvbE1pblg7XG4gICAgICBpZiAoIWNhbkNoYXNlKSBlLnZ4ID0gTWF0aC5hYnMoZS52eCk7XG4gICAgfSBlbHNlIGlmIChlLnggPj0gZS5wYXRyb2xNYXhYKSB7XG4gICAgICBlLnggPSBlLnBhdHJvbE1heFg7XG4gICAgICBpZiAoIWNhbkNoYXNlKSBlLnZ4ID0gLU1hdGguYWJzKGUudngpO1xuICAgIH1cbiAgICBpZiAoIWNhbkNoYXNlKSB7XG4gICAgICBlLmZhY2luZyA9IGUudnggPj0gMCA/IDEgOiAtMTtcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgaWYgKGUudHlwZSA9PT0gJ2p1bXBlcicpIHtcbiAgICBjb25zdCBjYW5DaGFzZSA9IG5lYXJWaXNpYmxlICYmIE1hdGguYWJzKGR4VG9QbGF5ZXIpIDwgNDUwICYmIE1hdGguYWJzKGR5VG9QbGF5ZXIpIDwgMTkwO1xuICAgIGUuY2hhc2luZyA9IGNhbkNoYXNlO1xuXG4gICAgaWYgKGNhbkNoYXNlICYmIE1hdGguYWJzKGR4VG9QbGF5ZXIpID4gMTApIHtcbiAgICAgIGNvbnN0IGNoYXNlU3BkID0gMTk1ICogc3BlZWRNdWx0O1xuICAgICAgY29uc3QgZGlyOiAtMSB8IDEgPSBkeFRvUGxheWVyID49IDAgPyAxIDogLTE7XG4gICAgICBlLnZ4ID0gZGlyICogY2hhc2VTcGQ7XG4gICAgICBlLmZhY2luZyA9IGRpcjtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgcGF0cm9sU3BkID0gMTA1ICogc3BlZWRNdWx0O1xuICAgICAgaWYgKGUudnggPT09IDApIGUudnggPSBwYXRyb2xTcGQ7XG4gICAgICBlbHNlIGUudnggPSBNYXRoLnNpZ24oZS52eCkgKiBwYXRyb2xTcGQ7XG4gICAgfVxuXG4gICAgZS54ICs9IGUudnggKiBkdDtcbiAgICBpZiAoZS54IDw9IGUucGF0cm9sTWluWCkge1xuICAgICAgZS54ID0gZS5wYXRyb2xNaW5YO1xuICAgICAgaWYgKCFjYW5DaGFzZSkgZS52eCA9IE1hdGguYWJzKGUudngpO1xuICAgIH0gZWxzZSBpZiAoZS54ID49IGUucGF0cm9sTWF4WCkge1xuICAgICAgZS54ID0gZS5wYXRyb2xNYXhYO1xuICAgICAgaWYgKCFjYW5DaGFzZSkgZS52eCA9IC1NYXRoLmFicyhlLnZ4KTtcbiAgICB9XG4gICAgaWYgKCFjYW5DaGFzZSkge1xuICAgICAgZS5mYWNpbmcgPSBlLnZ4ID49IDAgPyAxIDogLTE7XG4gICAgfVxuXG4gICAgZS5qdW1wVGltZXIgLT0gZHQ7XG4gICAgaWYgKGUueSA+PSBlLmJhc2VZICYmIGUuanVtcFRpbWVyIDw9IDAgJiYgTWF0aC5hYnMoZHhUb1BsYXllcikgPCA0MjApIHtcbiAgICAgIGUudnkgPSAtNDMwO1xuICAgICAgZS5qdW1wVGltZXIgPSBkaWZmaWN1bHR5ID09PSAnaGFyZCcgPyAxLjEgOiAxLjQ1O1xuICAgIH1cbiAgICBlLnZ5ICs9IDEyNTAgKiBkdDtcbiAgICBlLnkgKz0gZS52eSAqIGR0O1xuICAgIGlmIChlLnkgPiBlLmJhc2VZKSB7XG4gICAgICBlLnkgPSBlLmJhc2VZO1xuICAgICAgZS52eSA9IDA7XG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuXG4gIGlmIChlLnR5cGUgPT09ICdmbHllcicpIHtcbiAgICBjb25zdCBjYW5DaGFzZSA9IG5lYXJWaXNpYmxlICYmIE1hdGguYWJzKGR4VG9QbGF5ZXIpIDwgNDcwICYmIE1hdGguYWJzKGR5VG9QbGF5ZXIpIDwgMjMwO1xuICAgIGUuY2hhc2luZyA9IGNhbkNoYXNlO1xuXG4gICAgaWYgKGNhbkNoYXNlICYmIE1hdGguYWJzKGR4VG9QbGF5ZXIpID4gMTIpIHtcbiAgICAgIGNvbnN0IGNoYXNlU3BkID0gMjEwICogc3BlZWRNdWx0O1xuICAgICAgY29uc3QgZGlyOiAtMSB8IDEgPSBkeFRvUGxheWVyID49IDAgPyAxIDogLTE7XG4gICAgICBlLnZ4ID0gZGlyICogY2hhc2VTcGQ7XG4gICAgICBlLmZhY2luZyA9IGRpcjtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgcGF0cm9sU3BkID0gMTI1ICogc3BlZWRNdWx0O1xuICAgICAgaWYgKGUudnggPT09IDApIGUudnggPSBwYXRyb2xTcGQ7XG4gICAgICBlbHNlIGUudnggPSBNYXRoLnNpZ24oZS52eCkgKiBwYXRyb2xTcGQ7XG4gICAgfVxuXG4gICAgZS54ICs9IGUudnggKiBkdDtcbiAgICBpZiAoZS54IDw9IGUucGF0cm9sTWluWCkge1xuICAgICAgZS54ID0gZS5wYXRyb2xNaW5YO1xuICAgICAgaWYgKCFjYW5DaGFzZSkgZS52eCA9IE1hdGguYWJzKGUudngpO1xuICAgIH0gZWxzZSBpZiAoZS54ID49IGUucGF0cm9sTWF4WCkge1xuICAgICAgZS54ID0gZS5wYXRyb2xNYXhYO1xuICAgICAgaWYgKCFjYW5DaGFzZSkgZS52eCA9IC1NYXRoLmFicyhlLnZ4KTtcbiAgICB9XG4gICAgaWYgKCFjYW5DaGFzZSkge1xuICAgICAgZS5mYWNpbmcgPSBlLnZ4ID49IDAgPyAxIDogLTE7XG4gICAgfVxuXG4gICAgY29uc3QgaG92ZXJZID0gZS5iYXNlWSArIE1hdGguc2luKGUucGhhc2VDbG9jayAqIDMuNCkgKiAyNjtcbiAgICBpZiAoY2FuQ2hhc2UpIHtcbiAgICAgIGNvbnN0IHRhcmdldFkgPSBNYXRoLm1heChlLmJhc2VZIC0gNDUsIE1hdGgubWluKGUuYmFzZVkgKyA1NSwgcGxheWVyWSAtIDM0KSk7XG4gICAgICBlLnkgKz0gKHRhcmdldFkgLSBlLnkpICogTWF0aC5taW4oMSwgZHQgKiAzLjIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBlLnkgKz0gKGhvdmVyWSAtIGUueSkgKiBNYXRoLm1pbigxLCBkdCAqIDUuMCk7XG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuXG4gIC8vIEd1bm5lciAoSGltYWwgV29ybGQpICYgU2hvb3RlciAoQWJ5c3MpIFx1MjAxNCBTVFJJQ1QgRkFJUiBGSVJJTkcgUlVMRVM6XG4gIC8vIDEuIE9ubHkgYWN0aXZlIHdoZW4gdmlzaWJsZSBvciBuZWFyLXZpc2libGUgb24gc2NyZWVuIChubyBvZmYtc2NyZWVuIHNuaXBpbmcpXG4gIC8vIDIuIFJlcXVpcmVzIHVub2JzdHJ1Y3RlZCBsaW5lLW9mLXNpZ2h0IChubyBzaG9vdGluZyB0aHJvdWdoIHdhbGxzKVxuICAvLyAzLiAxLjJzXHUyMDEzMi4xcyBhaW1pbmcgd2FybmluZyBkZWxheSBiZWZvcmUgZmlyaW5nXG4gIC8vIDQuIFN0cmljdGx5IGhvcml6b250YWwgT1Igc3RyaWN0bHkgdmVydGljYWwgcHJvamVjdGlsZXMgT05MWSAobmV2ZXIgZGlhZ29uYWwhKVxuICBpZiAoZS50eXBlID09PSAnZ3VubmVyJyB8fCBlLnR5cGUgPT09ICdzaG9vdGVyJykge1xuICAgIGNvbnN0IG5lYXJWaXNpYmxlID0gZS54ID49IGNhbWVyYUxlZnQgLSA0MCAmJiBlLnggPD0gY2FtZXJhUmlnaHQgKyA0MDtcbiAgICBjb25zdCBkeCA9IHBsYXllclggLSBlLng7XG4gICAgY29uc3QgZHkgPSAocGxheWVyWSAtIDI2KSAtIChlLnkgLSAzMik7XG4gICAgY29uc3QgaW5SYW5nZSA9XG4gICAgICBlLmZpcmVBeGlzID09PSAnaG9yaXpvbnRhbCdcbiAgICAgICAgPyBNYXRoLmFicyhkeCkgPCA1MTAgJiYgTWF0aC5hYnMoZHkpIDwgMTY1XG4gICAgICAgIDogTWF0aC5hYnMoZHgpIDwgMTQwICYmIE1hdGguYWJzKGR5KSA8IDM4MDtcblxuICAgIGlmIChlLmZpcmVBeGlzID09PSAnaG9yaXpvbnRhbCcgJiYgTWF0aC5hYnMoZHgpID4gMTIpIHtcbiAgICAgIGUuZmFjaW5nID0gZHggPj0gMCA/IDEgOiAtMTtcbiAgICB9XG5cbiAgICBpZiAoZS5zdGF0ZSA9PT0gJ2Nvb2xkb3duJykge1xuICAgICAgZS50aW1lciAtPSBkdDtcbiAgICAgIGlmIChlLnRpbWVyIDw9IDApIHtcbiAgICAgICAgZS5zdGF0ZSA9ICdwYXRyb2wnO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChlLnN0YXRlID09PSAncGF0cm9sJykge1xuICAgICAgaWYgKG5lYXJWaXNpYmxlICYmIGluUmFuZ2UpIHtcbiAgICAgICAgY29uc3QgbXV6emxlWCA9IGUueCArIChlLmZpcmVBeGlzID09PSAnaG9yaXpvbnRhbCcgPyBlLmZhY2luZyAqIDIwIDogMCk7XG4gICAgICAgIGNvbnN0IG11enpsZVkgPSBlLnkgLSAzNDtcbiAgICAgICAgaWYgKGNiLmhhc0xpbmVPZlNpZ2h0KG11enpsZVgsIG11enpsZVksIHBsYXllclgsIHBsYXllclkgLSAyNikpIHtcbiAgICAgICAgICBlLnN0YXRlID0gJ2FpbWluZyc7XG4gICAgICAgICAgZS50aW1lciA9IGUuYWltRHVyYXRpb247XG4gICAgICAgICAgaWYgKGUuZmlyZUF4aXMgPT09ICdob3Jpem9udGFsJykge1xuICAgICAgICAgICAgZS5haW1EaXJYID0gZHggPj0gMCA/IDEgOiAtMTtcbiAgICAgICAgICAgIGUuYWltRGlyWSA9IDA7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGUuYWltRGlyWCA9IDA7XG4gICAgICAgICAgICBlLmFpbURpclkgPSBkeSA+PSAwID8gMSA6IC0xO1xuICAgICAgICAgIH1cbiAgICAgICAgICBjYi5vbkd1bldhcm4oKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChlLnN0YXRlID09PSAnYWltaW5nJykge1xuICAgICAgaWYgKCFuZWFyVmlzaWJsZSkge1xuICAgICAgICBlLnN0YXRlID0gJ3BhdHJvbCc7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGUudGltZXIgLT0gZHQ7XG4gICAgICBpZiAoZS50aW1lciA8PSAwKSB7XG4gICAgICAgIGNvbnN0IHByb2pTcGVlZCA9IGRpZmZpY3VsdHkgPT09ICdlYXN5JyA/IDMyMCA6IGRpZmZpY3VsdHkgPT09ICdoYXJkJyA/IDQzMCA6IDM3NTtcbiAgICAgICAgLy8gU3RyaWN0bHkgaG9yaXpvbnRhbCBPUiB2ZXJ0aWNhbDogbmV2ZXIgYm90aCBub24temVyb1xuICAgICAgICBjb25zdCB2eCA9IGUuZmlyZUF4aXMgPT09ICdob3Jpem9udGFsJyA/IGUuYWltRGlyWCAqIHByb2pTcGVlZCA6IDA7XG4gICAgICAgIGNvbnN0IHZ5ID0gZS5maXJlQXhpcyA9PT0gJ3ZlcnRpY2FsJyA/IGUuYWltRGlyWSAqIHByb2pTcGVlZCA6IDA7XG4gICAgICAgIC8vIFBvc2l0aW9uIGhvcml6b250YWwgc2hvdHMgYXQgdG9yc28vaGVhZCBoZWlnaHQgKHkgLSAzNikgc28gY3JvdWNoaW5nL3NsaWRpbmcgKDI4cHggdGFsbCkgZHVja3MgY2xlYW5seSBiZW5lYXRoIVxuICAgICAgICBjb25zdCBtdXp6bGVYID0gZS54ICsgKGUuZmlyZUF4aXMgPT09ICdob3Jpem9udGFsJyA/IGUuYWltRGlyWCAqIDI0IDogMCk7XG4gICAgICAgIGNvbnN0IG11enpsZVkgPSBlLmZpcmVBeGlzID09PSAnaG9yaXpvbnRhbCcgPyBlLnkgLSAzNiA6IGUueSAtIDE2O1xuXG4gICAgICAgIGNiLm9uR3VuRmlyZSh7XG4gICAgICAgICAgaWQ6IG5leHRFbnRpdHlJZCsrLFxuICAgICAgICAgIHg6IG11enpsZVgsXG4gICAgICAgICAgeTogbXV6emxlWSxcbiAgICAgICAgICB2eCxcbiAgICAgICAgICB2eSxcbiAgICAgICAgICB3OiBlLmZpcmVBeGlzID09PSAnaG9yaXpvbnRhbCcgPyAyMCA6IDEyLFxuICAgICAgICAgIGg6IGUuZmlyZUF4aXMgPT09ICdob3Jpem9udGFsJyA/IDEwIDogMjAsXG4gICAgICAgICAgbGlmZTogMi4yLFxuICAgICAgICAgIGNvbG9yOiBlLndvcmxkID09PSAzID8gMHhmZjJlNTUgOiAweGZmOGMyYixcbiAgICAgICAgfSk7XG5cbiAgICAgICAgZS5zdGF0ZSA9ICdjb29sZG93bic7XG4gICAgICAgIGUudGltZXIgPSBkaWZmaWN1bHR5ID09PSAnZWFzeScgPyAxLjggOiBkaWZmaWN1bHR5ID09PSAnaGFyZCcgPyAxLjA1IDogMS40O1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdXBkYXRlQm9zcyhcbiAgYjogQm9zc0VudGl0eSxcbiAgZHQ6IG51bWJlcixcbiAgcGxheWVyWDogbnVtYmVyLFxuICBkaWZmaWN1bHR5OiBEaWZmaWN1bHR5LFxuICBjYjogRW5lbXlTdGVwQ2FsbGJhY2tzXG4pOiB2b2lkIHtcbiAgaWYgKGIuc3RhdGUgPT09ICdkZWZlYXRlZCcpIHtcbiAgICBiLmRlZmVhdFRpbWVyICs9IGR0O1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGIuaHVydEZsYXNoID0gTWF0aC5tYXgoMCwgYi5odXJ0Rmxhc2ggLSBkdCk7XG5cbiAgaWYgKCFiLmFjdGl2ZSkge1xuICAgIGlmIChwbGF5ZXJYID49IGIuZGVmLmFyZW5hTWluWCAtIDgwKSB7XG4gICAgICBiLmFjdGl2ZSA9IHRydWU7XG4gICAgICBiLnN0YXRlID0gJ2lkbGUnO1xuICAgICAgYi5zdGF0ZVRpbWVyID0gMS4wO1xuICAgICAgY2Iub25Cb3NzUm9hcigpO1xuICAgIH1cbiAgICByZXR1cm47XG4gIH1cblxuICAvLyBVcGRhdGUgcGhhc2UgYmFzZWQgb24gSFBcbiAgY29uc3QgaHBSYXRpbyA9IGIuaHAgLyBiLm1heEhwO1xuICBiLnBoYXNlID0gaHBSYXRpbyA8PSAwLjM0ID8gMyA6IGhwUmF0aW8gPD0gMC42NyA/IDIgOiAxO1xuICBjb25zdCBzcGVlZE11bHQgPVxuICAgIChkaWZmaWN1bHR5ID09PSAnZWFzeScgPyAwLjg1IDogZGlmZmljdWx0eSA9PT0gJ2hhcmQnID8gMS4xOCA6IDEuMCkgKlxuICAgIChiLnBoYXNlID09PSAzID8gMS4yIDogYi5waGFzZSA9PT0gMiA/IDEuMDggOiAxLjApO1xuXG4gIGIuc3RhdGVUaW1lciAtPSBkdDtcblxuICAvLyBBcHBseSBncmF2aXR5IHdoZW4gbGVhcGluZ1xuICBpZiAoYi55IDwgYi5kZWYueSB8fCBiLnZ5IDwgMCkge1xuICAgIGIudnkgKz0gMTM1MCAqIGR0O1xuICAgIGIueSArPSBiLnZ5ICogZHQ7XG4gICAgaWYgKGIueSA+PSBiLmRlZi55KSB7XG4gICAgICBiLnkgPSBiLmRlZi55O1xuICAgICAgYi52eSA9IDA7XG4gICAgfVxuICB9XG5cbiAgaWYgKGIuc3RhdGUgPT09ICdpZGxlJykge1xuICAgIGIuZmFjaW5nID0gcGxheWVyWCA8IGIueCA/IC0xIDogMTtcbiAgICBiLnZ4ICo9IDAuODU7XG4gICAgaWYgKGIuc3RhdGVUaW1lciA8PSAwKSB7XG4gICAgICBiLnN0YXRlID0gJ3RlbGVncmFwaCc7XG4gICAgICBiLnN0YXRlVGltZXIgPSBkaWZmaWN1bHR5ID09PSAnZWFzeScgPyAxLjA1IDogZGlmZmljdWx0eSA9PT0gJ2hhcmQnID8gMC43MiA6IDAuODg7XG4gICAgICBjYi5vbkJvc3NSb2FyKCk7XG4gICAgfVxuICAgIHJldHVybjtcbiAgfVxuXG4gIGlmIChiLnN0YXRlID09PSAndGVsZWdyYXBoJykge1xuICAgIGIuZmFjaW5nID0gcGxheWVyWCA8IGIueCA/IC0xIDogMTtcbiAgICBpZiAoYi5zdGF0ZVRpbWVyIDw9IDApIHtcbiAgICAgIGNvbnN0IHBhdHRlcm4gPSBiLmF0dGFja0luZGV4ICUgMztcbiAgICAgIGIuYXR0YWNrSW5kZXgrKztcblxuICAgICAgaWYgKHBhdHRlcm4gPT09IDApIHtcbiAgICAgICAgLy8gQ2hhcmdlIGRhc2ggYWNyb3NzIGFyZW5hXG4gICAgICAgIGIuc3RhdGUgPSAnY2hhcmdlJztcbiAgICAgICAgYi52eCA9IGIuZmFjaW5nICogMzM1ICogc3BlZWRNdWx0O1xuICAgICAgICBiLnN0YXRlVGltZXIgPSAxLjE7XG4gICAgICB9IGVsc2UgaWYgKHBhdHRlcm4gPT09IDEpIHtcbiAgICAgICAgLy8gTGVhcCBTbGFtICsgTW91bnRhaW4vVm9sY2FuaWMgZmFsbGluZyBib3VsZGVyc1xuICAgICAgICBiLnN0YXRlID0gJ3NsYW0nO1xuICAgICAgICBiLnZ5ID0gLTUyMDtcbiAgICAgICAgYi52eCA9IGIuZmFjaW5nICogMjEwICogc3BlZWRNdWx0O1xuICAgICAgICBiLnN0YXRlVGltZXIgPSAxLjE7XG4gICAgICAgIGlmIChiLmRlZi5pZCA9PT0gJ2FieXNzX2RyZWFkbm91Z2h0JyB8fCBiLmRlZi5pZCA9PT0gJ2hpbWFsX3RpdGFuJykge1xuICAgICAgICAgIGNvbnN0IHJvY2tDb3VudCA9IGIucGhhc2UgPT09IDMgPyAzIDogMjtcbiAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHJvY2tDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCByeCA9IGIuZGVmLmFyZW5hTWluWCArIDE0MCArICgoaSArIDAuNSkgLyByb2NrQ291bnQpICogKGIuZGVmLmFyZW5hTWF4WCAtIGIuZGVmLmFyZW5hTWluWCAtIDI4MCk7XG4gICAgICAgICAgICBjYi5vbkJvc3NSb2NrU3Bhd24ocngpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gU2lnbmF0dXJlIFZvbGxleSAvIEhpbWFsIFNub3cgU2xpZGVcbiAgICAgICAgYi5zdGF0ZSA9ICd2b2xsZXknO1xuICAgICAgICBiLnZ4ID0gMDtcbiAgICAgICAgYi5zdGF0ZVRpbWVyID0gMC45O1xuICAgICAgICAvLyBTdHJpY3RseSBob3Jpem9udGFsIGJvc3MgYmxhc3QgYXQgY3JvdWNoLWRvZGdhYmxlIGhlaWdodFxuICAgICAgICBjb25zdCBkaXIgPSBwbGF5ZXJYIDwgYi54ID8gLTEgOiAxO1xuICAgICAgICBjYi5vbkd1bkZpcmUoe1xuICAgICAgICAgIGlkOiBuZXh0RW50aXR5SWQrKyxcbiAgICAgICAgICB4OiBiLnggKyBkaXIgKiA0MixcbiAgICAgICAgICB5OiBiLnkgLSAzOCxcbiAgICAgICAgICB2eDogZGlyICogMzU1ICogc3BlZWRNdWx0LFxuICAgICAgICAgIHZ5OiAwLFxuICAgICAgICAgIHc6IDI4LFxuICAgICAgICAgIGg6IDE0LFxuICAgICAgICAgIGxpZmU6IDIuNixcbiAgICAgICAgICBjb2xvcjogYi5kZWYuaWQgPT09ICdoaW1hbF90aXRhbicgPyAweDRiZThmZiA6IDB4ZmY1YTJiLFxuICAgICAgICAgIGZyb21Cb3NzOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgICAgaWYgKGIuZGVmLmlkID09PSAnaGltYWxfdGl0YW4nKSB7XG4gICAgICAgICAgLy8gQWx0ZXJuYXRlIGhpZ2ggc25vdyBzdXJnZSAoc2xpZGUgdW5kZXIhKSBhbmQgbG93IHNub3cgc2xpZGUgKGp1bXAgb3ZlciEpXG4gICAgICAgICAgY2Iub25Cb3NzU25vd1NsaWRlKGIuYXR0YWNrSW5kZXggJSAyID09PSAwID8gJ2hpZ2gnIDogJ2xvdycsIGIueCA+IChiLmRlZi5hcmVuYU1pblggKyBiLmRlZi5hcmVuYU1heFgpIC8gMik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgaWYgKGIuc3RhdGUgPT09ICdjaGFyZ2UnKSB7XG4gICAgYi54ICs9IGIudnggKiBkdDtcbiAgICBpZiAoYi54IDwgYi5kZWYuYXJlbmFNaW5YICsgNDApIHtcbiAgICAgIGIueCA9IGIuZGVmLmFyZW5hTWluWCArIDQwO1xuICAgICAgYi52eCA9IDA7XG4gICAgICBiLnN0YXRlVGltZXIgPSBNYXRoLm1pbihiLnN0YXRlVGltZXIsIDAuMSk7XG4gICAgfSBlbHNlIGlmIChiLnggPiBiLmRlZi5hcmVuYU1heFggLSA0MCkge1xuICAgICAgYi54ID0gYi5kZWYuYXJlbmFNYXhYIC0gNDA7XG4gICAgICBiLnZ4ID0gMDtcbiAgICAgIGIuc3RhdGVUaW1lciA9IE1hdGgubWluKGIuc3RhdGVUaW1lciwgMC4xKTtcbiAgICB9XG4gICAgaWYgKGIuc3RhdGVUaW1lciA8PSAwKSB7XG4gICAgICBiLnZ4ID0gMDtcbiAgICAgIGIuc3RhdGUgPSAndnVsbmVyYWJsZSc7XG4gICAgICBiLnN0YXRlVGltZXIgPSBkaWZmaWN1bHR5ID09PSAnZWFzeScgPyAxLjU1IDogZGlmZmljdWx0eSA9PT0gJ2hhcmQnID8gMS4wNSA6IDEuMztcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgaWYgKGIuc3RhdGUgPT09ICdzbGFtJykge1xuICAgIGIueCA9IE1hdGgubWF4KGIuZGVmLmFyZW5hTWluWCArIDQwLCBNYXRoLm1pbihiLmRlZi5hcmVuYU1heFggLSA0MCwgYi54ICsgYi52eCAqIGR0KSk7XG4gICAgaWYgKGIueSA+PSBiLmRlZi55ICYmIGIuc3RhdGVUaW1lciA8PSAwLjM1KSB7XG4gICAgICBiLnZ4ID0gMDtcbiAgICAgIGIuc3RhdGUgPSAndnVsbmVyYWJsZSc7XG4gICAgICBiLnN0YXRlVGltZXIgPSBkaWZmaWN1bHR5ID09PSAnZWFzeScgPyAxLjUgOiBkaWZmaWN1bHR5ID09PSAnaGFyZCcgPyAxLjAgOiAxLjI1O1xuICAgIH1cbiAgICByZXR1cm47XG4gIH1cblxuICBpZiAoYi5zdGF0ZSA9PT0gJ3ZvbGxleScpIHtcbiAgICBpZiAoYi5zdGF0ZVRpbWVyIDw9IDApIHtcbiAgICAgIGIuc3RhdGUgPSAndnVsbmVyYWJsZSc7XG4gICAgICBiLnN0YXRlVGltZXIgPSBkaWZmaWN1bHR5ID09PSAnZWFzeScgPyAxLjM1IDogZGlmZmljdWx0eSA9PT0gJ2hhcmQnID8gMC45IDogMS4xNTtcbiAgICB9XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgaWYgKGIuc3RhdGUgPT09ICd2dWxuZXJhYmxlJykge1xuICAgIGIudnggPSAwO1xuICAgIGlmIChiLnN0YXRlVGltZXIgPD0gMCkge1xuICAgICAgYi5zdGF0ZSA9ICdpZGxlJztcbiAgICAgIGIuc3RhdGVUaW1lciA9IGRpZmZpY3VsdHkgPT09ICdlYXN5JyA/IDAuODUgOiBkaWZmaWN1bHR5ID09PSAnaGFyZCcgPyAwLjQ1IDogMC42NTtcbiAgICB9XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5pbXBvcnQgdHlwZSB7IFdvcmxkSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IHR5cGUgU2Z4TmFtZSA9XG4gIHwgJ2p1bXAnXG4gIHwgJ2xhbmQnXG4gIHwgJ3NsaWRlJ1xuICB8ICdhdHRhY2snXG4gIHwgJ2hpdCdcbiAgfCAnZGVmZWF0J1xuICB8ICdzaGFyZCdcbiAgfCAnaHVydCdcbiAgfCAnZGVhdGgnXG4gIHwgJ3BvcnRhbFVubG9jaydcbiAgfCAncG9ydGFsRW50ZXInXG4gIHwgJ2Jvc3NSb2FyJ1xuICB8ICdyb2NrRmFsbCdcbiAgfCAnc25vd1NsaWRlJ1xuICB8ICdndW5XYXJuJ1xuICB8ICdndW5GaXJlJ1xuICB8ICdjbGljaydcbiAgfCAndmljdG9yeSc7XG5cbmV4cG9ydCBjbGFzcyBSaWZ0QXVkaW8ge1xuICBwcml2YXRlIG1ncjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGN1cnJlbnRXb3JsZDogV29ybGRJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RTZnhUaW1lOiBSZWNvcmQ8c3RyaW5nLCBudW1iZXI+ID0ge307XG5cbiAgY29uc3RydWN0b3Iob3B0czogeyBiZ21Wb2x1bWU6IG51bWJlcjsgc2Z4Vm9sdW1lOiBudW1iZXI7IG11dGVkOiBib29sZWFuIH0pIHtcbiAgICB0aGlzLm1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogb3B0cy5iZ21Wb2x1bWUsXG4gICAgICBzZnhWb2x1bWU6IG9wdHMuc2Z4Vm9sdW1lLFxuICAgICAgbXV0ZWQ6IG9wdHMubXV0ZWQsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3JpZnRfcnVubmVyX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMubWdyLmxvYWQoe1xuICAgICAgICBiZ21fMTogJ2Fzc2V0cy9hdWRpby9iZ21fd29ybGQxLm1wMycsXG4gICAgICAgIGJnbV8yOiAnYXNzZXRzL2F1ZGlvL2JnbV93b3JsZDIubXAzJyxcbiAgICAgICAgYmdtXzM6ICdhc3NldHMvYXVkaW8vYmdtX3dvcmxkMy5tcDMnLFxuICAgICAgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBOb24tZmF0YWwgaWYgYXVkaW8gZmFpbHMgaW4gaGVhZGxlc3MgYnJvd3NlclxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2soKTogdm9pZCB7XG4gICAgdHJ5IHtcbiAgICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU2FmZSBuby1vcFxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5V29ybGRCZ20od29ybGQ6IFdvcmxkSWQpOiB2b2lkIHtcbiAgICB0aGlzLnVubG9jaygpO1xuICAgIGlmICh0aGlzLmN1cnJlbnRXb3JsZCA9PT0gd29ybGQpIHJldHVybjtcbiAgICB0aGlzLmN1cnJlbnRXb3JsZCA9IHdvcmxkO1xuICAgIHRyeSB7XG4gICAgICB0aGlzLm1nci5wbGF5QmdtKGBiZ21fJHt3b3JsZH1gLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC44NSwgZmFkZU1zOiAzNTAgfSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTYWZlIG5vLW9wXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0b3BCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50V29ybGQgPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICB0aGlzLm1nci5zdG9wQmdtKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTYWZlIG5vLW9wXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5tZ3Iuc2V0TXV0ZWQobXV0ZWQpO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0QmdtVm9sdW1lKHY6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMubWdyLnNldEJnbVZvbHVtZShNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB2KSkpO1xuICB9XG5cbiAgcHVibGljIHNldFNmeFZvbHVtZSh2OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLm1nci5zZXRTZnhWb2x1bWUoTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgdikpKTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KG5hbWU6IFNmeE5hbWUpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tZ3IuaXNNdXRlZCgpKSByZXR1cm47XG4gICAgY29uc3Qgbm93TXMgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBjb25zdCBwcmV2ID0gdGhpcy5sYXN0U2Z4VGltZVtuYW1lXSB8fCAwO1xuICAgIGlmIChub3dNcyAtIHByZXYgPCA0NSkgcmV0dXJuO1xuICAgIHRoaXMubGFzdFNmeFRpbWVbbmFtZV0gPSBub3dNcztcblxuICAgIGNvbnN0IGN0eCA9IHRoaXMubWdyLmNvbnRleHQ7XG4gICAgY29uc3Qgb3V0ID0gdGhpcy5tZ3Iuc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhb3V0IHx8IGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHJldHVybjtcblxuICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgc3dpdGNoIChuYW1lKSB7XG4gICAgICBjYXNlICdqdW1wJzpcbiAgICAgICAgdGhpcy50b25lKGN0eCwgb3V0LCAndHJpYW5nbGUnLCAyNDAsIDU2MCwgMC4xMywgMC4yNCwgdCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnbGFuZCc6XG4gICAgICAgIHRoaXMubm9pc2UoY3R4LCBvdXQsIDAuMDcsIDQyMCwgMC4xNiwgdCk7XG4gICAgICAgIHRoaXMudG9uZShjdHgsIG91dCwgJ3NpbmUnLCAxMjAsIDYyLCAwLjA3LCAwLjE4LCB0KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdzbGlkZSc6XG4gICAgICAgIHRoaXMubm9pc2UoY3R4LCBvdXQsIDAuMjIsIDExMDAsIDAuMTgsIHQpO1xuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICdzYXd0b290aCcsIDIxMCwgMTE1LCAwLjE4LCAwLjA4LCB0KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdhdHRhY2snOlxuICAgICAgICB0aGlzLm5vaXNlKGN0eCwgb3V0LCAwLjA4NSwgMzQwMCwgMC4zLCB0KTtcbiAgICAgICAgdGhpcy50b25lKGN0eCwgb3V0LCAnc2F3dG9vdGgnLCA5ODAsIDE0NSwgMC4wOTUsIDAuMjIsIHQpO1xuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICd0cmlhbmdsZScsIDIyMCwgNjUsIDAuMDgsIDAuMiwgdCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnaGl0JzpcbiAgICAgICAgdGhpcy50b25lKGN0eCwgb3V0LCAnc3F1YXJlJywgMjgwLCA5MCwgMC4xMSwgMC4yNCwgdCk7XG4gICAgICAgIHRoaXMubm9pc2UoY3R4LCBvdXQsIDAuMDgsIDkwMCwgMC4xOCwgdCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZGVmZWF0JzpcbiAgICAgICAgdGhpcy50b25lKGN0eCwgb3V0LCAnc2F3dG9vdGgnLCAzMjAsIDc1LCAwLjI0LCAwLjIyLCB0KTtcbiAgICAgICAgdGhpcy50b25lKGN0eCwgb3V0LCAndHJpYW5nbGUnLCA1MjAsIDE0MCwgMC4yLCAwLjE0LCB0ICsgMC4wNSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc2hhcmQnOlxuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICdzaW5lJywgNjYwLCA5OTAsIDAuMTEsIDAuMjIsIHQpO1xuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICd0cmlhbmdsZScsIDk5MCwgMTMyMCwgMC4xNiwgMC4xOCwgdCArIDAuMDcpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2h1cnQnOlxuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICdzYXd0b290aCcsIDIyMCwgODUsIDAuMjQsIDAuMjgsIHQpO1xuICAgICAgICB0aGlzLm5vaXNlKGN0eCwgb3V0LCAwLjE0LCA2NTAsIDAuMiwgdCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZGVhdGgnOlxuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICdzYXd0b290aCcsIDI2MCwgNzAsIDAuNDIsIDAuMjgsIHQpO1xuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICd0cmlhbmdsZScsIDE4MCwgNTUsIDAuNDgsIDAuMjIsIHQgKyAwLjEyKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdwb3J0YWxVbmxvY2snOlxuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICdzaW5lJywgNDQwLCA2NjAsIDAuMTgsIDAuMiwgdCk7XG4gICAgICAgIHRoaXMudG9uZShjdHgsIG91dCwgJ3NpbmUnLCA2NjAsIDg4MCwgMC4yMiwgMC4yLCB0ICsgMC4xMik7XG4gICAgICAgIHRoaXMudG9uZShjdHgsIG91dCwgJ3RyaWFuZ2xlJywgODgwLCAxMzIwLCAwLjM0LCAwLjIyLCB0ICsgMC4yNCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAncG9ydGFsRW50ZXInOlxuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICdzaW5lJywgMzgwLCAxMTgwLCAwLjQyLCAwLjI0LCB0KTtcbiAgICAgICAgdGhpcy50b25lKGN0eCwgb3V0LCAndHJpYW5nbGUnLCA1MjAsIDE1NjAsIDAuMzYsIDAuMTYsIHQgKyAwLjA2KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdib3NzUm9hcic6XG4gICAgICAgIHRoaXMudG9uZShjdHgsIG91dCwgJ3Nhd3Rvb3RoJywgMTIwLCA1MiwgMC41NSwgMC4zMiwgdCk7XG4gICAgICAgIHRoaXMubm9pc2UoY3R4LCBvdXQsIDAuNDUsIDUwMCwgMC4yNCwgdCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAncm9ja0ZhbGwnOlxuICAgICAgICB0aGlzLm5vaXNlKGN0eCwgb3V0LCAwLjI4LCAzNjAsIDAuMjYsIHQpO1xuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICdzaW5lJywgMTEwLCA0OCwgMC4yNSwgMC4yNCwgdCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc25vd1NsaWRlJzpcbiAgICAgICAgdGhpcy5ub2lzZShjdHgsIG91dCwgMC40OCwgMTMwMCwgMC4yNiwgdCk7XG4gICAgICAgIHRoaXMudG9uZShjdHgsIG91dCwgJ3NpbmUnLCAxNjAsIDgwLCAwLjM4LCAwLjE2LCB0KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdndW5XYXJuJzpcbiAgICAgICAgdGhpcy50b25lKGN0eCwgb3V0LCAnc3F1YXJlJywgODgwLCAxMTIwLCAwLjA5LCAwLjE1LCB0KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdndW5GaXJlJzpcbiAgICAgICAgdGhpcy5ub2lzZShjdHgsIG91dCwgMC4xMiwgMTgwMCwgMC4yNiwgdCk7XG4gICAgICAgIHRoaXMudG9uZShjdHgsIG91dCwgJ3Nhd3Rvb3RoJywgNTQwLCAxMzAsIDAuMTQsIDAuMjQsIHQpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2NsaWNrJzpcbiAgICAgICAgdGhpcy50b25lKGN0eCwgb3V0LCAndHJpYW5nbGUnLCA1MjAsIDY4MCwgMC4wNiwgMC4xNCwgdCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAndmljdG9yeSc6XG4gICAgICAgIHRoaXMudG9uZShjdHgsIG91dCwgJ3RyaWFuZ2xlJywgNTIzLjI1LCA1MjMuMjUsIDAuMTQsIDAuMjIsIHQpO1xuICAgICAgICB0aGlzLnRvbmUoY3R4LCBvdXQsICd0cmlhbmdsZScsIDY1OS4yNSwgNjU5LjI1LCAwLjE0LCAwLjIyLCB0ICsgMC4xMyk7XG4gICAgICAgIHRoaXMudG9uZShjdHgsIG91dCwgJ3RyaWFuZ2xlJywgNzgzLjk5LCA3ODMuOTksIDAuMTYsIDAuMjIsIHQgKyAwLjI2KTtcbiAgICAgICAgdGhpcy50b25lKGN0eCwgb3V0LCAndHJpYW5nbGUnLCAxMDQ2LjUsIDEwNDYuNSwgMC40MiwgMC4yNiwgdCArIDAuNCk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdG9uZShcbiAgICBjdHg6IEF1ZGlvQ29udGV4dCxcbiAgICBvdXQ6IEdhaW5Ob2RlLFxuICAgIHR5cGU6IE9zY2lsbGF0b3JUeXBlLFxuICAgIGYwOiBudW1iZXIsXG4gICAgZjE6IG51bWJlcixcbiAgICBkdXI6IG51bWJlcixcbiAgICB2b2w6IG51bWJlcixcbiAgICB0MDogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSB0eXBlO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZjAsIHQwKTtcbiAgICBpZiAoZjAgIT09IGYxKSB7XG4gICAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoTWF0aC5tYXgoMjAsIGYxKSwgdDAgKyBkdXIpO1xuICAgIH1cbiAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDAxLCB0MCk7XG4gICAgZy5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHZvbCwgdDAgKyAwLjAxMik7XG4gICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDAxLCB0MCArIGR1cik7XG4gICAgb3NjLmNvbm5lY3QoZyk7XG4gICAgZy5jb25uZWN0KG91dCk7XG4gICAgb3NjLnN0YXJ0KHQwKTtcbiAgICBvc2Muc3RvcCh0MCArIGR1ciArIDAuMDIpO1xuICB9XG5cbiAgcHJpdmF0ZSBub2lzZShcbiAgICBjdHg6IEF1ZGlvQ29udGV4dCxcbiAgICBvdXQ6IEdhaW5Ob2RlLFxuICAgIGR1cjogbnVtYmVyLFxuICAgIGN1dG9mZkh6OiBudW1iZXIsXG4gICAgdm9sOiBudW1iZXIsXG4gICAgdDA6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBsZW5ndGggPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogZHVyKSk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBsZW5ndGgsIGN0eC5zYW1wbGVSYXRlKTtcbiAgICBjb25zdCBkYXRhID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGRhdGFbaV0gPSBNYXRoLnJhbmRvbSgpICogMiAtIDE7XG4gICAgfVxuICAgIGNvbnN0IHNyYyA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBzcmMuYnVmZmVyID0gYnVmO1xuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGN1dG9mZkh6LCB0MCk7XG4gICAgY29uc3QgZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKHZvbCwgdDApO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAwMSwgdDAgKyBkdXIpO1xuICAgIHNyYy5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QoZyk7XG4gICAgZy5jb25uZWN0KG91dCk7XG4gICAgc3JjLnN0YXJ0KHQwKTtcbiAgICBzcmMuc3RvcCh0MCArIGR1ciArIDAuMDIpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5tZ3IuZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBEaWZmaWN1bHR5LCBHYW1lUnVudGltZVN0YXRlLCBTYXZlRGF0YSB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgZ2V0QWxsTGV2ZWxzIH0gZnJvbSAnLi9sZXZlbHMnO1xuaW1wb3J0IHsgV09STERfVEhFTUVTIH0gZnJvbSAnLi93b3JsZHMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFRvdWNoSW5wdXRTdGF0ZSB7XG4gIGxlZnQ6IGJvb2xlYW47XG4gIHJpZ2h0OiBib29sZWFuO1xuICBqdW1wSGVsZDogYm9vbGVhbjtcbiAganVtcFByZXNzZWQ6IGJvb2xlYW47XG4gIGNyb3VjaEhlbGQ6IGJvb2xlYW47XG4gIGNyb3VjaFByZXNzZWQ6IGJvb2xlYW47XG4gIGF0dGFja1ByZXNzZWQ6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgVUlDYWxsYmFja3Mge1xuICBvblBsYXlDYW1wYWlnbjogKCkgPT4gdm9pZDtcbiAgb25TdGFydExldmVsOiAobGV2ZWxJZDogbnVtYmVyKSA9PiB2b2lkO1xuICBvblNlbGVjdERpZmZpY3VsdHk6IChkaWZmOiBEaWZmaWN1bHR5KSA9PiB2b2lkO1xuICBvblBhdXNlOiAoKSA9PiB2b2lkO1xuICBvblJlc3VtZTogKCkgPT4gdm9pZDtcbiAgb25SZXN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvbk5leHRMZXZlbDogKCkgPT4gdm9pZDtcbiAgb25SZXR1cm5NZW51OiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZU11dGU6ICgpID0+IHZvaWQ7XG4gIG9uQmdtVm9sdW1lQ2hhbmdlOiAodjogbnVtYmVyKSA9PiB2b2lkO1xuICBvblNmeFZvbHVtZUNoYW5nZTogKHY6IG51bWJlcikgPT4gdm9pZDtcbiAgb25Ub3VjaE1vZGVDaGFuZ2U6IChtb2RlOiAnYXV0bycgfCAnb24nIHwgJ29mZicpID0+IHZvaWQ7XG4gIG9uVWlDbGljazogKCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIFJpZnRVSSB7XG4gIHB1YmxpYyByZWFkb25seSB0b3VjaDogVG91Y2hJbnB1dFN0YXRlID0ge1xuICAgIGxlZnQ6IGZhbHNlLFxuICAgIHJpZ2h0OiBmYWxzZSxcbiAgICBqdW1wSGVsZDogZmFsc2UsXG4gICAganVtcFByZXNzZWQ6IGZhbHNlLFxuICAgIGNyb3VjaEhlbGQ6IGZhbHNlLFxuICAgIGNyb3VjaFByZXNzZWQ6IGZhbHNlLFxuICAgIGF0dGFja1ByZXNzZWQ6IGZhbHNlLFxuICB9O1xuXG4gIHByaXZhdGUgY2I6IFVJQ2FsbGJhY2tzO1xuICBwcml2YXRlIGlzQ29hcnNlUG9pbnRlciA9IGZhbHNlO1xuICBwcml2YXRlIHRvdWNoTW9kZTogJ2F1dG8nIHwgJ29uJyB8ICdvZmYnID0gJ2F1dG8nO1xuICBwcml2YXRlIGJhbm5lclRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNldHRpbmdzUmV0dXJuVG86ICdtZW51JyB8ICdwYXVzZScgPSAnbWVudSc7XG4gIHByaXZhdGUgdG91Y2hSZWxlYXNlQ2FsbGJhY2tzOiBBcnJheTwoKSA9PiB2b2lkPiA9IFtdO1xuXG4gIC8vIERPTSByZWZlcmVuY2VzXG4gIHByaXZhdGUgZWxIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkJykhO1xuICBwcml2YXRlIGVsTGl2ZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxpdmVzJykhO1xuICBwcml2YXRlIGVsU2hhcmRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zaGFyZHMnKSE7XG4gIHByaXZhdGUgZWxXb3JsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd29ybGQnKSE7XG4gIHByaXZhdGUgZWxMZXZlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbGV2ZWwnKSE7XG4gIHByaXZhdGUgZWxTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2NvcmUnKSE7XG4gIHByaXZhdGUgZWxQcm9ncmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcHJvZ3Jlc3MtZmlsbCcpITtcbiAgcHJpdmF0ZSBlbEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYmFubmVyJykhO1xuICBwcml2YXRlIGVsQm9zc0JhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3NzLWJhcicpITtcbiAgcHJpdmF0ZSBlbEJvc3NOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jvc3MtbmFtZScpITtcbiAgcHJpdmF0ZSBlbEJvc3NQaGFzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdib3NzLXBoYXNlJykhO1xuICBwcml2YXRlIGVsQm9zc0ZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm9zcy1iYXItZmlsbCcpITtcbiAgcHJpdmF0ZSBlbFRvdWNoQ29udHJvbHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG91Y2gtY29udHJvbHMnKSE7XG4gIHByaXZhdGUgZWxNdXRlSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlLWh1ZCcpITtcblxuICBwcml2YXRlIGVsTWVudSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzY3JlZW4tbWVudScpITtcbiAgcHJpdmF0ZSBlbExldmVscyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzY3JlZW4tbGV2ZWxzJykhO1xuICBwcml2YXRlIGVsSW5zdHJ1Y3Rpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NjcmVlbi1pbnN0cnVjdGlvbnMnKSE7XG4gIHByaXZhdGUgZWxTZXR0aW5ncyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzY3JlZW4tc2V0dGluZ3MnKSE7XG4gIHByaXZhdGUgZWxQYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzY3JlZW4tcGF1c2UnKSE7XG4gIHByaXZhdGUgZWxWaWN0b3J5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NjcmVlbi12aWN0b3J5JykhO1xuICBwcml2YXRlIGVsR2FtZU92ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NyZWVuLWdhbWVvdmVyJykhO1xuICBwcml2YXRlIGVsQ2FtcGFpZ24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2NyZWVuLWNhbXBhaWduJykhO1xuXG4gIGNvbnN0cnVjdG9yKGNiOiBVSUNhbGxiYWNrcykge1xuICAgIHRoaXMuY2IgPSBjYjtcbiAgICB0aGlzLmlzQ29hcnNlUG9pbnRlciA9XG4gICAgICB3aW5kb3cubWF0Y2hNZWRpYT8uKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXMgfHwgJ29udG91Y2hzdGFydCcgaW4gd2luZG93O1xuICAgIHRoaXMuYmluZEJ1dHRvbnMoKTtcbiAgICB0aGlzLmJpbmRUb3VjaENvbnRyb2xzKCk7XG4gICAgdGhpcy51cGRhdGVDb250cm9sQ29weSgpO1xuICB9XG5cbiAgcHVibGljIGluaXRGcm9tU2F2ZShzYXZlOiBTYXZlRGF0YSwgaG9zdExvY2tlZERpZmZpY3VsdHk6IERpZmZpY3VsdHkgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy50b3VjaE1vZGUgPSBzYXZlLnRvdWNoTW9kZTtcbiAgICB0aGlzLnNldERpZmZpY3VsdHlWaXN1YWwoc2F2ZS5kaWZmaWN1bHR5KTtcblxuICAgIGNvbnN0IGRpZmZSb3cgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlmZmljdWx0eS1yb3cnKSE7XG4gICAgY29uc3QgaG9zdEJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hvc3QtZGlmZi1iYWRnZScpITtcbiAgICBpZiAoaG9zdExvY2tlZERpZmZpY3VsdHkpIHtcbiAgICAgIGRpZmZSb3cuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICBob3N0QmFkZ2UuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICBob3N0QmFkZ2UudGV4dENvbnRlbnQgPSBgSE9TVCBESUZGSUNVTFRZOiAke2hvc3RMb2NrZWREaWZmaWN1bHR5LnRvVXBwZXJDYXNlKCl9ICgzIExJVkVTKWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGRpZmZSb3cuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICBob3N0QmFkZ2UuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvcHQtbXV0ZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQgPSBzYXZlLm11dGVkO1xuICAgIChkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3B0LWJnbScpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlID0gU3RyaW5nKE1hdGgucm91bmQoc2F2ZS5iZ21Wb2x1bWUgKiAxMDApKTtcbiAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29wdC1zZngnKSBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZSA9IFN0cmluZyhNYXRoLnJvdW5kKHNhdmUuc2Z4Vm9sdW1lICogMTAwKSk7XG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvcHQtdG91Y2gnKSBhcyBIVE1MU2VsZWN0RWxlbWVudCkudmFsdWUgPSBzYXZlLnRvdWNoTW9kZTtcbiAgICB0aGlzLnVwZGF0ZU11dGVJY29uKHNhdmUubXV0ZWQpO1xuICAgIHRoaXMucmVidWlsZExldmVsR3JpZChzYXZlLnVubG9ja2VkTGV2ZWwpO1xuICB9XG5cbiAgcHVibGljIHNldERpZmZpY3VsdHlWaXN1YWwoZGlmZjogRGlmZmljdWx0eSk6IHZvaWQge1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5kaWZmLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgY29uc3QgYiA9IGJ0biBhcyBIVE1MRWxlbWVudDtcbiAgICAgIGIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYi5kYXRhc2V0LmRpZmYgPT09IGRpZmYpO1xuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZU11dGVJY29uKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5lbE11dGVIdWQudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvcHQtbXV0ZScpIGFzIEhUTUxJbnB1dEVsZW1lbnQpLmNoZWNrZWQgPSBtdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyByZWJ1aWxkTGV2ZWxHcmlkKHVubG9ja2VkTGV2ZWw6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZXZlbC1ncmlkLWNvbnRhaW5lcicpITtcbiAgICBjb250YWluZXIuaW5uZXJIVE1MID0gJyc7XG4gICAgY29uc3QgYWxsID0gZ2V0QWxsTGV2ZWxzKCk7XG5cbiAgICAoWzEsIDIsIDNdIGFzIGNvbnN0KS5mb3JFYWNoKCh3SWQpID0+IHtcbiAgICAgIGNvbnN0IHRoZW1lID0gV09STERfVEhFTUVTW3dJZF07XG4gICAgICBjb25zdCBzZWMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIHNlYy5jbGFzc05hbWUgPSAnd29ybGQtc2VjdGlvbic7XG5cbiAgICAgIGNvbnN0IGhlYWRpbmcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdoMycpO1xuICAgICAgaGVhZGluZy5jbGFzc05hbWUgPSAnd29ybGQtc2VjdGlvbi10aXRsZSc7XG4gICAgICBoZWFkaW5nLnRleHRDb250ZW50ID0gYCR7dGhlbWUuc2hvcnROYW1lfSBcdTIwMTQgJHt0aGVtZS5uYW1lfWA7XG4gICAgICBzZWMuYXBwZW5kQ2hpbGQoaGVhZGluZyk7XG5cbiAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgcm93LmNsYXNzTmFtZSA9ICdsZXZlbC1idXR0b25zLXJvdyc7XG5cbiAgICAgIGFsbFxuICAgICAgICAuZmlsdGVyKChsKSA9PiBsLndvcmxkID09PSB3SWQpXG4gICAgICAgIC5mb3JFYWNoKChsdmwpID0+IHtcbiAgICAgICAgICBjb25zdCB1bmxvY2tlZCA9IGx2bC5pZCA8PSB1bmxvY2tlZExldmVsO1xuICAgICAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICAgICAgYnRuLmNsYXNzTmFtZSA9IGBsdmwtYnRuJHtsdmwuYm9zcyA/ICcgYm9zcy1sdmwnIDogJyd9JHt1bmxvY2tlZCA/ICcnIDogJyBsb2NrZWQnfWA7XG4gICAgICAgICAgYnRuLmRpc2FibGVkID0gIXVubG9ja2VkO1xuICAgICAgICAgIGJ0bi5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJsdmwtbnVtXCI+TCR7bHZsLmlkfSR7bHZsLmJvc3MgPyAnIFx1MjYwNScgOiAnJ308L3NwYW4+PHNwYW4gY2xhc3M9XCJsdmwtc3ViXCI+JHtcbiAgICAgICAgICAgIHVubG9ja2VkID8gbHZsLm5hbWUuc3BsaXQoJyAnKVswXSA6ICdMT0NLRUQnXG4gICAgICAgICAgfTwvc3Bhbj5gO1xuICAgICAgICAgIGlmICh1bmxvY2tlZCkge1xuICAgICAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgICAgICAgICB0aGlzLmhpZGVBbGxNb2RhbHMoKTtcbiAgICAgICAgICAgICAgdGhpcy5jYi5vblN0YXJ0TGV2ZWwobHZsLmlkKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICByb3cuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICAgICAgfSk7XG5cbiAgICAgIHNlYy5hcHBlbmRDaGlsZChyb3cpO1xuICAgICAgY29udGFpbmVyLmFwcGVuZENoaWxkKHNlYyk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc2hvd0Jhbm5lcih0ZXh0OiBzdHJpbmcsIHdhcm4gPSBmYWxzZSwgZHVyYXRpb25NcyA9IDM0MDApOiB2b2lkIHtcbiAgICB0aGlzLmVsQmFubmVyLnRleHRDb250ZW50ID0gdGV4dDtcbiAgICB0aGlzLmVsQmFubmVyLmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCB3YXJuKTtcbiAgICB0aGlzLmVsQmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLmJhbm5lclRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5iYW5uZXJUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy5iYW5uZXJUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5lbEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYmFubmVyVGltZW91dCA9IG51bGw7XG4gICAgfSwgZHVyYXRpb25Ncyk7XG4gIH1cblxuICBwdWJsaWMgaGlkZUFsbE1vZGFscygpOiB2b2lkIHtcbiAgICB0aGlzLmVsTWVudS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsTGV2ZWxzLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxJbnN0cnVjdGlvbnMuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5lbFNldHRpbmdzLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZWxQYXVzZS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsVmljdG9yeS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsR2FtZU92ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5lbENhbXBhaWduLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIHN5bmNTY3JlZW4oc3RhdGU6IEdhbWVSdW50aW1lU3RhdGUsIGxldmVsTmFtZTogc3RyaW5nLCBwcm9ncmVzc1BjdDogbnVtYmVyLCBib3NzTmFtZT86IHN0cmluZywgYm9zc1BoYXNlPzogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gSFVEIHZpc2liaWxpdHlcbiAgICBjb25zdCBzaG93SHVkID0gc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgfHwgc3RhdGUuc2NyZWVuID09PSAncGF1c2VkJztcbiAgICB0aGlzLmVsSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFzaG93SHVkKTtcblxuICAgIGNvbnN0IHNob3dUb3VjaCA9XG4gICAgICBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJlxuICAgICAgKHRoaXMudG91Y2hNb2RlID09PSAnb24nIHx8ICh0aGlzLnRvdWNoTW9kZSA9PT0gJ2F1dG8nICYmIHRoaXMuaXNDb2Fyc2VQb2ludGVyKSk7XG4gICAgdGhpcy5lbFRvdWNoQ29udHJvbHMuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXNob3dUb3VjaCk7XG4gICAgaWYgKCFzaG93VG91Y2gpIHtcbiAgICAgIHRoaXMuY2xlYXJUb3VjaFN0YXRlKCk7XG4gICAgfVxuXG4gICAgaWYgKHNob3dIdWQpIHtcbiAgICAgIC8vIFN0cmljdGx5IDMgbGl2ZXMgZGlzcGxheVxuICAgICAgbGV0IGhlYXJ0c0h0bWwgPSAnJztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICAgIGhlYXJ0c0h0bWwgKz0gYDxzcGFuIGNsYXNzPVwiJHtpIDwgc3RhdGUubGl2ZXMgPyAnaGVhcnQtZnVsbCcgOiAnaGVhcnQtZW1wdHknfVwiPlx1MjY2NTwvc3Bhbj5gO1xuICAgICAgfVxuICAgICAgdGhpcy5lbExpdmVzLmlubmVySFRNTCA9IGhlYXJ0c0h0bWw7XG4gICAgICB0aGlzLmVsU2hhcmRzLnRleHRDb250ZW50ID0gYCR7c3RhdGUuc2hhcmRzQ29sbGVjdGVkfSAvICR7c3RhdGUuc2hhcmRzUmVxdWlyZWR9YDtcbiAgICAgIGNvbnN0IHRoZW1lID0gV09STERfVEhFTUVTW3N0YXRlLndvcmxkXTtcbiAgICAgIHRoaXMuZWxXb3JsZC50ZXh0Q29udGVudCA9IHRoZW1lLnNob3J0TmFtZTtcbiAgICAgIHRoaXMuZWxMZXZlbC50ZXh0Q29udGVudCA9IGBMVkwgJHtzdGF0ZS5sZXZlbH0gXHUwMEI3ICR7bGV2ZWxOYW1lLnRvVXBwZXJDYXNlKCl9YDtcbiAgICAgIHRoaXMuZWxTY29yZS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5zY29yZSk7XG4gICAgICB0aGlzLmVsUHJvZ3Jlc3Muc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHByb2dyZXNzUGN0KSl9JWA7XG5cbiAgICAgIGlmIChzdGF0ZS5ib3NzQWN0aXZlICYmIHN0YXRlLmJvc3NNYXhIcCA+IDApIHtcbiAgICAgICAgdGhpcy5lbEJvc3NCYXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICAgIHRoaXMuZWxCb3NzTmFtZS50ZXh0Q29udGVudCA9IGJvc3NOYW1lIHx8ICdCT1NTJztcbiAgICAgICAgdGhpcy5lbEJvc3NQaGFzZS50ZXh0Q29udGVudCA9IGBQSEFTRSAke2Jvc3NQaGFzZSB8fCAxfWA7XG4gICAgICAgIHRoaXMuZWxCb3NzRmlsbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWF4KDAsIChzdGF0ZS5ib3NzSHAgLyBzdGF0ZS5ib3NzTWF4SHApICogMTAwKX0lYDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZWxCb3NzQmFyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNjcmVlbnNcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLmhpZGVBbGxNb2RhbHMoKTtcbiAgICAgIHRoaXMuZWxNZW51LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuaGlkZUFsbE1vZGFscygpO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuc2NyZWVuID09PSAncGF1c2VkJykge1xuICAgICAgdGhpcy5oaWRlQWxsTW9kYWxzKCk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGF1c2Utc3VidGl0bGUnKSEudGV4dENvbnRlbnQgPVxuICAgICAgICBgV29ybGQgJHtzdGF0ZS53b3JsZH0gXHUwMEI3IExldmVsICR7c3RhdGUubGV2ZWx9ICgke2xldmVsTmFtZX0pYDtcbiAgICAgIHRoaXMuZWxQYXVzZS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ2xldmVsX2NvbXBsZXRlJykge1xuICAgICAgdGhpcy5oaWRlQWxsTW9kYWxzKCk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljdG9yeS10aXRsZScpIS50ZXh0Q29udGVudCA9IGBMRVZFTCAke3N0YXRlLmxldmVsfSBDT01QTEVURWA7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljdG9yeS1zY29yZScpIS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5zY29yZSk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmljdG9yeS1zaGFyZHMnKSEudGV4dENvbnRlbnQgPVxuICAgICAgICBgJHtzdGF0ZS5zaGFyZHNDb2xsZWN0ZWR9IC8gJHtzdGF0ZS5zaGFyZHNSZXF1aXJlZH1gO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZpY3RvcnktbGl2ZXMnKSEudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5saXZlc30gLyAzYDtcbiAgICAgIHRoaXMuZWxWaWN0b3J5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLmhpZGVBbGxNb2RhbHMoKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1zY29yZScpIS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5zY29yZSk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItc2hhcmRzJykhLnRleHRDb250ZW50ID1cbiAgICAgICAgYCR7c3RhdGUuc2hhcmRzQ29sbGVjdGVkfSAvICR7c3RhdGUuc2hhcmRzUmVxdWlyZWR9YDtcbiAgICAgIHRoaXMuZWxHYW1lT3Zlci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2UgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ2NhbXBhaWduX3ZpY3RvcnknKSB7XG4gICAgICB0aGlzLmhpZGVBbGxNb2RhbHMoKTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYW1wYWlnbi1zY29yZScpIS50ZXh0Q29udGVudCA9IFN0cmluZyhzdGF0ZS5zY29yZSk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FtcGFpZ24tZGlmZicpIS50ZXh0Q29udGVudCA9IHN0YXRlLmRpZmZpY3VsdHkudG9VcHBlckNhc2UoKTtcbiAgICAgIHRoaXMuZWxDYW1wYWlnbi5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY29uc3VtZVRvdWNoRWRnZXMoKTogdm9pZCB7XG4gICAgdGhpcy50b3VjaC5qdW1wUHJlc3NlZCA9IGZhbHNlO1xuICAgIHRoaXMudG91Y2guY3JvdWNoUHJlc3NlZCA9IGZhbHNlO1xuICAgIHRoaXMudG91Y2guYXR0YWNrUHJlc3NlZCA9IGZhbHNlO1xuICB9XG5cbiAgcHVibGljIGNsZWFyVG91Y2hTdGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLnRvdWNoUmVsZWFzZUNhbGxiYWNrcy5mb3JFYWNoKChyZWxlYXNlKSA9PiByZWxlYXNlKCkpO1xuICAgIHRoaXMudG91Y2gubGVmdCA9IGZhbHNlO1xuICAgIHRoaXMudG91Y2gucmlnaHQgPSBmYWxzZTtcbiAgICB0aGlzLnRvdWNoLmp1bXBIZWxkID0gZmFsc2U7XG4gICAgdGhpcy50b3VjaC5qdW1wUHJlc3NlZCA9IGZhbHNlO1xuICAgIHRoaXMudG91Y2guY3JvdWNoSGVsZCA9IGZhbHNlO1xuICAgIHRoaXMudG91Y2guY3JvdWNoUHJlc3NlZCA9IGZhbHNlO1xuICAgIHRoaXMudG91Y2guYXR0YWNrUHJlc3NlZCA9IGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDb250cm9sQ29weSgpOiB2b2lkIHtcbiAgICBjb25zdCBsaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRyb2xzLWxpc3QnKTtcbiAgICBpZiAoIWxpc3QgfHwgIXRoaXMuaXNDb2Fyc2VQb2ludGVyKSByZXR1cm47XG4gICAgbGlzdC5pbm5lckhUTUwgPSBgXG4gICAgICA8bGk+PHN0cm9uZz5Nb3ZlOjwvc3Ryb25nPiBUYXAgTGVmdCAvIFJpZ2h0IGZvciBhIHN0ZXAsIGhvbGQgdG8gcnVuPC9saT5cbiAgICAgIDxsaT48c3Ryb25nPkp1bXA6PC9zdHJvbmc+IFRhcCBvciBob2xkIHRoZSBsYXJnZSBKVU1QIGJ1dHRvbjwvbGk+XG4gICAgICA8bGk+PHN0cm9uZz5Dcm91Y2ggLyBTbGlkZTo8L3N0cm9uZz4gSG9sZCBTTElERSB0byBwYXNzIHVuZGVyIEhpbWFsIGhhemFyZHMgJmFtcDsgZ3VuZmlyZTwvbGk+XG4gICAgICA8bGk+PHN0cm9uZz5GaXJlIEd1bjo8L3N0cm9uZz4gVGFwIEZJUkUgdG8gc2hvb3QgZW5lbWllcyBhbmQgYm9zc2VzPC9saT5cbiAgICAgIDxsaT48c3Ryb25nPlBhdXNlOjwvc3Ryb25nPiBUYXAgdGhlIHRvcC1yaWdodCBQYXVzZSBidXR0b248L2xpPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIGJpbmRCdXR0b25zKCk6IHZvaWQge1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGxheScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmNiLm9uUGxheUNhbXBhaWduKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuZGlmZi1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgICAgY29uc3QgZGlmZiA9IChidG4gYXMgSFRNTEVsZW1lbnQpLmRhdGFzZXQuZGlmZiBhcyBEaWZmaWN1bHR5O1xuICAgICAgICB0aGlzLnNldERpZmZpY3VsdHlWaXN1YWwoZGlmZik7XG4gICAgICAgIHRoaXMuY2Iub25TZWxlY3REaWZmaWN1bHR5KGRpZmYpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxldmVscycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmVsTWVudS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZWxMZXZlbHMuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sZXZlbHMtY2xvc2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgdGhpcy5lbExldmVscy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZWxNZW51LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1pbnN0cnVjdGlvbnMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgdGhpcy5lbE1lbnUuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmVsSW5zdHJ1Y3Rpb25zLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuICAgIGNvbnN0IGNsb3NlSW5zdCA9ICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmVsSW5zdHJ1Y3Rpb25zLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5lbE1lbnUuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWluc3RydWN0aW9ucy1jbG9zZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGNsb3NlSW5zdCk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1pbnN0cnVjdGlvbnMtb2snKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBjbG9zZUluc3QpO1xuXG4gICAgY29uc3Qgb3BlblNldHRpbmdzID0gKGZyb206ICdtZW51JyB8ICdwYXVzZScpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLnNldHRpbmdzUmV0dXJuVG8gPSBmcm9tO1xuICAgICAgdGhpcy5lbE1lbnUuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmVsUGF1c2UuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmVsU2V0dGluZ3MuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfTtcbiAgICBjb25zdCBjbG9zZVNldHRpbmdzID0gKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMuZWxTZXR0aW5ncy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIGlmICh0aGlzLnNldHRpbmdzUmV0dXJuVG8gPT09ICdwYXVzZScpIHtcbiAgICAgICAgdGhpcy5lbFBhdXNlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5lbE1lbnUuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB9XG4gICAgfTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNldHRpbmdzJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gb3BlblNldHRpbmdzKCdtZW51JykpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2Utc291bmQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiBvcGVuU2V0dGluZ3MoJ3BhdXNlJykpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2V0dGluZ3MtY2xvc2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBjbG9zZVNldHRpbmdzKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNldHRpbmdzLW9rJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgY2xvc2VTZXR0aW5ncyk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3B0LW11dGUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblRvZ2dsZU11dGUoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3B0LWJnbScpIS5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsIChlKSA9PiB7XG4gICAgICBjb25zdCB2YWwgPSBOdW1iZXIoKGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlKSAvIDEwMDtcbiAgICAgIHRoaXMuY2Iub25CZ21Wb2x1bWVDaGFuZ2UodmFsKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3B0LXNmeCcpIS5hZGRFdmVudExpc3RlbmVyKCdpbnB1dCcsIChlKSA9PiB7XG4gICAgICBjb25zdCB2YWwgPSBOdW1iZXIoKGUudGFyZ2V0IGFzIEhUTUxJbnB1dEVsZW1lbnQpLnZhbHVlKSAvIDEwMDtcbiAgICAgIHRoaXMuY2Iub25TZnhWb2x1bWVDaGFuZ2UodmFsKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3B0LXRvdWNoJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NoYW5nZScsIChlKSA9PiB7XG4gICAgICBjb25zdCBtb2RlID0gKGUudGFyZ2V0IGFzIEhUTUxTZWxlY3RFbGVtZW50KS52YWx1ZSBhcyAnYXV0bycgfCAnb24nIHwgJ29mZic7XG4gICAgICB0aGlzLnRvdWNoTW9kZSA9IG1vZGU7XG4gICAgICB0aGlzLmNiLm9uVG91Y2hNb2RlQ2hhbmdlKG1vZGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5lbE11dGVIdWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgKGUuY3VycmVudFRhcmdldCBhcyBIVE1MRWxlbWVudCk/LmJsdXIoKTtcbiAgICAgIHRoaXMuY2Iub25Ub2dnbGVNdXRlKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZS1odWQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgKGUuY3VycmVudFRhcmdldCBhcyBIVE1MRWxlbWVudCk/LmJsdXIoKTtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmNiLm9uUGF1c2UoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3VtZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmNiLm9uUmVzdW1lKCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMuY2Iub25SZXN0YXJ0KCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZS1tZW51JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMuY2Iub25SZXR1cm5NZW51KCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW5leHQtbGV2ZWwnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgdGhpcy5jYi5vbk5leHRMZXZlbCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVwbGF5LWxldmVsJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMuY2Iub25SZXN0YXJ0KCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi12aWN0b3J5LW1lbnUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgdGhpcy5jYi5vblJldHVybk1lbnUoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmV0cnknKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgdGhpcy5jYi5vblJlc3RhcnQoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWdhbWVvdmVyLW1lbnUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNiLm9uVWlDbGljaygpO1xuICAgICAgdGhpcy5jYi5vblJldHVybk1lbnUoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2FtcGFpZ24tcmVwbGF5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vblVpQ2xpY2soKTtcbiAgICAgIHRoaXMuY2Iub25TdGFydExldmVsKDEpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2FtcGFpZ24tbWVudScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2Iub25VaUNsaWNrKCk7XG4gICAgICB0aGlzLmNiLm9uUmV0dXJuTWVudSgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kVG91Y2hDb250cm9scygpOiB2b2lkIHtcbiAgICBjb25zdCBiaW5kSG9sZCA9IChcbiAgICAgIGlkOiBzdHJpbmcsXG4gICAgICBvbkRvd246ICgpID0+IHZvaWQsXG4gICAgICBvblVwOiAoKSA9PiB2b2lkXG4gICAgKSA9PiB7XG4gICAgICBjb25zdCBlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGlkKSE7XG4gICAgICBjb25zdCBhY3RpdmVQb2ludGVycyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuXG4gICAgICBjb25zdCByZWxlYXNlID0gKHBvaW50ZXJJZD86IG51bWJlcikgPT4ge1xuICAgICAgICBpZiAocG9pbnRlcklkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICBpZiAoIWFjdGl2ZVBvaW50ZXJzLmhhcyhwb2ludGVySWQpKSByZXR1cm47XG4gICAgICAgICAgYWN0aXZlUG9pbnRlcnMuZGVsZXRlKHBvaW50ZXJJZCk7XG4gICAgICAgICAgaWYgKGFjdGl2ZVBvaW50ZXJzLnNpemUgPiAwKSByZXR1cm47XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaWYgKGFjdGl2ZVBvaW50ZXJzLnNpemUgPT09IDAgJiYgIWVsLmNsYXNzTGlzdC5jb250YWlucygncHJlc3NlZCcpKSByZXR1cm47XG4gICAgICAgICAgYWN0aXZlUG9pbnRlcnMuY2xlYXIoKTtcbiAgICAgICAgfVxuICAgICAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdwcmVzc2VkJyk7XG4gICAgICAgIG9uVXAoKTtcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGRvd24gPSAoZTogUG9pbnRlckV2ZW50KSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgYWN0aXZlUG9pbnRlcnMuYWRkKGUucG9pbnRlcklkKTtcbiAgICAgICAgZWwuY2xhc3NMaXN0LmFkZCgncHJlc3NlZCcpO1xuICAgICAgICBvbkRvd24oKTtcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IG1vdmUgPSAoZTogUG9pbnRlckV2ZW50KSA9PiB7XG4gICAgICAgIGlmICghYWN0aXZlUG9pbnRlcnMuaGFzKGUucG9pbnRlcklkKSkgcmV0dXJuO1xuICAgICAgICBjb25zdCByZWN0ID0gZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICAgIGNvbnN0IGluc2lkZSA9XG4gICAgICAgICAgZS5jbGllbnRYID49IHJlY3QubGVmdCAmJlxuICAgICAgICAgIGUuY2xpZW50WCA8PSByZWN0LnJpZ2h0ICYmXG4gICAgICAgICAgZS5jbGllbnRZID49IHJlY3QudG9wICYmXG4gICAgICAgICAgZS5jbGllbnRZIDw9IHJlY3QuYm90dG9tO1xuICAgICAgICBpZiAoIWluc2lkZSkge1xuICAgICAgICAgIHJlbGVhc2UoZS5wb2ludGVySWQpO1xuICAgICAgICB9XG4gICAgICB9O1xuXG4gICAgICBjb25zdCB1cCA9IChlOiBQb2ludGVyRXZlbnQpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICByZWxlYXNlKGUucG9pbnRlcklkKTtcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGxlYXZlID0gKGU6IFBvaW50ZXJFdmVudCkgPT4ge1xuICAgICAgICByZWxlYXNlKGUucG9pbnRlcklkKTtcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IHRvdWNoQ2FuY2VsID0gKCkgPT4ge1xuICAgICAgICByZWxlYXNlKCk7XG4gICAgICB9O1xuXG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIGRvd24pO1xuICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLCBtb3ZlKTtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIHVwKTtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJjYW5jZWwnLCB1cCk7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybGVhdmUnLCBsZWF2ZSk7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCdsb3N0cG9pbnRlcmNhcHR1cmUnLCBsZWF2ZSk7XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKCd0b3VjaGNhbmNlbCcsIHRvdWNoQ2FuY2VsKTtcbiAgICAgIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ2NvbnRleHRtZW51JywgKGUpID0+IGUucHJldmVudERlZmF1bHQoKSk7XG5cbiAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCAoZSkgPT4gcmVsZWFzZShlLnBvaW50ZXJJZCkpO1xuICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJjYW5jZWwnLCAoZSkgPT4gcmVsZWFzZShlLnBvaW50ZXJJZCkpO1xuXG4gICAgICB0aGlzLnRvdWNoUmVsZWFzZUNhbGxiYWNrcy5wdXNoKCgpID0+IHJlbGVhc2UoKSk7XG4gICAgfTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdibHVyJywgKCkgPT4gdGhpcy5jbGVhclRvdWNoU3RhdGUoKSk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3RvdWNoY2FuY2VsJywgKCkgPT4gdGhpcy5jbGVhclRvdWNoU3RhdGUoKSk7XG4gICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsICgpID0+IHtcbiAgICAgIGlmIChkb2N1bWVudC5oaWRkZW4pIHtcbiAgICAgICAgdGhpcy5jbGVhclRvdWNoU3RhdGUoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGJpbmRIb2xkKFxuICAgICAgJ3RjLWxlZnQnLFxuICAgICAgKCkgPT4ge1xuICAgICAgICB0aGlzLnRvdWNoLmxlZnQgPSB0cnVlO1xuICAgICAgfSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy50b3VjaC5sZWZ0ID0gZmFsc2U7XG4gICAgICB9XG4gICAgKTtcbiAgICBiaW5kSG9sZChcbiAgICAgICd0Yy1yaWdodCcsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMudG91Y2gucmlnaHQgPSB0cnVlO1xuICAgICAgfSxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy50b3VjaC5yaWdodCA9IGZhbHNlO1xuICAgICAgfVxuICAgICk7XG4gICAgYmluZEhvbGQoXG4gICAgICAndGMtanVtcCcsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMudG91Y2guanVtcEhlbGQgPSB0cnVlO1xuICAgICAgICB0aGlzLnRvdWNoLmp1bXBQcmVzc2VkID0gdHJ1ZTtcbiAgICAgIH0sXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMudG91Y2guanVtcEhlbGQgPSBmYWxzZTtcbiAgICAgIH1cbiAgICApO1xuICAgIGJpbmRIb2xkKFxuICAgICAgJ3RjLWNyb3VjaCcsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMudG91Y2guY3JvdWNoSGVsZCA9IHRydWU7XG4gICAgICAgIHRoaXMudG91Y2guY3JvdWNoUHJlc3NlZCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgKCkgPT4ge1xuICAgICAgICB0aGlzLnRvdWNoLmNyb3VjaEhlbGQgPSBmYWxzZTtcbiAgICAgIH1cbiAgICApO1xuICAgIGJpbmRIb2xkKFxuICAgICAgJ3RjLWF0dGFjaycsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMudG91Y2guYXR0YWNrUHJlc3NlZCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgKCkgPT4ge31cbiAgICApO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBEaWZmaWN1bHR5LCBHYW1lUnVudGltZVN0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgSG9zdENvbmZpZyB7XG4gIGVtYmVkZGVkOiBib29sZWFuO1xuICBob3N0RGlmZmljdWx0eTogRGlmZmljdWx0eSB8IG51bGw7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSG9zdENhbGxiYWNrcyB7XG4gIG9uRGlmZmljdWx0eUNoYW5nZT86IChkaWZmOiBEaWZmaWN1bHR5KSA9PiB2b2lkO1xuICBvblBhdXNlPzogKCkgPT4gdm9pZDtcbiAgb25SZXN1bWU/OiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnQ/OiAoKSA9PiB2b2lkO1xufVxuXG5mdW5jdGlvbiBwYXJzZURpZmZpY3VsdHlQYXJhbShyYXc6IHN0cmluZyB8IG51bGwpOiBEaWZmaWN1bHR5IHwgbnVsbCB7XG4gIGlmICghcmF3KSByZXR1cm4gbnVsbDtcbiAgY29uc3Qgbm9ybWFsaXplZCA9IHJhdy50cmltKCkudG9Mb3dlckNhc2UoKTtcbiAgaWYgKG5vcm1hbGl6ZWQgPT09ICdlYXN5JyB8fCBub3JtYWxpemVkID09PSAnbWVkaXVtJyB8fCBub3JtYWxpemVkID09PSAnaGFyZCcpIHtcbiAgICByZXR1cm4gbm9ybWFsaXplZDtcbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cblxuZXhwb3J0IGNsYXNzIFdlYnNpdGVJbnRlZ3JhdGlvbiB7XG4gIHB1YmxpYyByZWFkb25seSBjb25maWc6IEhvc3RDb25maWc7XG4gIHByaXZhdGUgY2FsbGJhY2tzOiBIb3N0Q2FsbGJhY2tzID0ge307XG4gIHByaXZhdGUgbWVzc2FnZUhhbmRsZXI6ICgoZTogTWVzc2FnZUV2ZW50KSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIGxldCBlbWJlZGRlZCA9IGZhbHNlO1xuICAgIHRyeSB7XG4gICAgICBlbWJlZGRlZCA9IHdpbmRvdy5zZWxmICE9PSB3aW5kb3cudG9wO1xuICAgIH0gY2F0Y2gge1xuICAgICAgZW1iZWRkZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIGNvbnN0IHBhcmFtcyA9IG5ldyBVUkxTZWFyY2hQYXJhbXMod2luZG93LmxvY2F0aW9uLnNlYXJjaCk7XG4gICAgY29uc3QgaG9zdERpZmZpY3VsdHkgPSBwYXJzZURpZmZpY3VsdHlQYXJhbShwYXJhbXMuZ2V0KCdkaWZmaWN1bHR5JykgfHwgcGFyYW1zLmdldCgnZGlmZicpKTtcblxuICAgIHRoaXMuY29uZmlnID0ge1xuICAgICAgZW1iZWRkZWQsXG4gICAgICBob3N0RGlmZmljdWx0eSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGluaXQoY2FsbGJhY2tzOiBIb3N0Q2FsbGJhY2tzKTogdm9pZCB7XG4gICAgdGhpcy5jYWxsYmFja3MgPSBjYWxsYmFja3M7XG4gICAgaWYgKHRoaXMubWVzc2FnZUhhbmRsZXIpIHtcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdtZXNzYWdlJywgdGhpcy5tZXNzYWdlSGFuZGxlcik7XG4gICAgfVxuICAgIHRoaXMubWVzc2FnZUhhbmRsZXIgPSAoZXZlbnQ6IE1lc3NhZ2VFdmVudCkgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGV2ZW50LmRhdGE7XG4gICAgICBpZiAoIWRhdGEgfHwgdHlwZW9mIGRhdGEgIT09ICdvYmplY3QnKSByZXR1cm47XG5cbiAgICAgIGNvbnN0IHR5cGUgPSBTdHJpbmcoZGF0YS50eXBlIHx8IGRhdGEuYWN0aW9uIHx8ICcnKS50b0xvd2VyQ2FzZSgpO1xuICAgICAgaWYgKHR5cGUgPT09ICdzZXRkaWZmaWN1bHR5JyB8fCB0eXBlID09PSAnc2V0X2RpZmZpY3VsdHknIHx8IHR5cGUgPT09ICdkaWZmaWN1bHR5Jykge1xuICAgICAgICBjb25zdCBkaWZmID0gcGFyc2VEaWZmaWN1bHR5UGFyYW0oU3RyaW5nKGRhdGEuZGlmZmljdWx0eSB8fCBkYXRhLnZhbHVlIHx8ICcnKSk7XG4gICAgICAgIGlmIChkaWZmICYmIHRoaXMuY2FsbGJhY2tzLm9uRGlmZmljdWx0eUNoYW5nZSkge1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uRGlmZmljdWx0eUNoYW5nZShkaWZmKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0eXBlID09PSAncGF1c2UnKSB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uUGF1c2U/LigpO1xuICAgICAgfSBlbHNlIGlmICh0eXBlID09PSAncmVzdW1lJykge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc3VtZT8uKCk7XG4gICAgICB9IGVsc2UgaWYgKHR5cGUgPT09ICdyZXN0YXJ0Jykge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc3RhcnQ/LigpO1xuICAgICAgfSBlbHNlIGlmICh0eXBlID09PSAnZnVsbHNjcmVlbicgfHwgdHlwZSA9PT0gJ2VudGVyX2Z1bGxzY3JlZW4nKSB7XG4gICAgICAgIHRoaXMucmVxdWVzdEZ1bGxzY3JlZW4oKTtcbiAgICAgIH1cbiAgICB9O1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdtZXNzYWdlJywgdGhpcy5tZXNzYWdlSGFuZGxlcik7XG5cbiAgICB0aGlzLnBvc3RUb1BhcmVudCgnUklGVF9SVU5ORVJfUkVBRFknLCB7XG4gICAgICBnYW1lOiAncmlmdC1ydW5uZXInLFxuICAgICAgZGlmZmljdWx0eTogdGhpcy5jb25maWcuaG9zdERpZmZpY3VsdHkgfHwgJ21lZGl1bScsXG4gICAgICBsaXZlc1BlckxldmVsOiAzLFxuICAgICAgdG90YWxMZXZlbHM6IDE1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHBvc3RTdGF0ZShzdGF0ZTogR2FtZVJ1bnRpbWVTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMucG9zdFRvUGFyZW50KCdSSUZUX1JVTk5FUl9TVEFURScsIHtcbiAgICAgIGdhbWU6ICdyaWZ0LXJ1bm5lcicsXG4gICAgICBzY3JlZW46IHN0YXRlLnNjcmVlbixcbiAgICAgIHNjb3JlOiBzdGF0ZS5zY29yZSxcbiAgICAgIGxpdmVzOiBzdGF0ZS5saXZlcyxcbiAgICAgIGxldmVsOiBzdGF0ZS5sZXZlbCxcbiAgICAgIHdvcmxkOiBzdGF0ZS53b3JsZCxcbiAgICAgIGRpZmZpY3VsdHk6IHN0YXRlLmRpZmZpY3VsdHksXG4gICAgICBzaGFyZHNDb2xsZWN0ZWQ6IHN0YXRlLnNoYXJkc0NvbGxlY3RlZCxcbiAgICAgIHNoYXJkc1JlcXVpcmVkOiBzdGF0ZS5zaGFyZHNSZXF1aXJlZCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwb3N0UmVzdWx0KFxuICAgIG91dGNvbWU6ICdsZXZlbF9jb21wbGV0ZScgfCAnZ2FtZV9vdmVyJyB8ICdjYW1wYWlnbl92aWN0b3J5JyxcbiAgICBzdGF0ZTogR2FtZVJ1bnRpbWVTdGF0ZVxuICApOiB2b2lkIHtcbiAgICB0aGlzLnBvc3RUb1BhcmVudCgnUklGVF9SVU5ORVJfUkVTVUxUJywge1xuICAgICAgZ2FtZTogJ3JpZnQtcnVubmVyJyxcbiAgICAgIG91dGNvbWUsXG4gICAgICB3b246IG91dGNvbWUgIT09ICdnYW1lX292ZXInLFxuICAgICAgc2NvcmU6IHN0YXRlLnNjb3JlLFxuICAgICAgbGV2ZWw6IHN0YXRlLmxldmVsLFxuICAgICAgd29ybGQ6IHN0YXRlLndvcmxkLFxuICAgICAgZGlmZmljdWx0eTogc3RhdGUuZGlmZmljdWx0eSxcbiAgICAgIGxpdmVzUmVtYWluaW5nOiBzdGF0ZS5saXZlcyxcbiAgICAgIHNoYXJkc0NvbGxlY3RlZDogc3RhdGUuc2hhcmRzQ29sbGVjdGVkLFxuICAgICAgc2hhcmRzUmVxdWlyZWQ6IHN0YXRlLnNoYXJkc1JlcXVpcmVkLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHJlcXVlc3RGdWxsc2NyZWVuKCk6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBlbCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudDtcbiAgICAgIGlmIChlbC5yZXF1ZXN0RnVsbHNjcmVlbiAmJiAhZG9jdW1lbnQuZnVsbHNjcmVlbkVsZW1lbnQpIHtcbiAgICAgICAgZWwucmVxdWVzdEZ1bGxzY3JlZW4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB9XG4gICAgICB0aGlzLnBvc3RUb1BhcmVudCgnUklGVF9SVU5ORVJfRlVMTFNDUkVFTicsIHsgcmVxdWVzdGVkOiB0cnVlIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGZ1bGxzY3JlZW4gZGVuaWFsIGluIHJlc3RyaWN0ZWQgaWZyYW1lc1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcG9zdFRvUGFyZW50KHR5cGU6IHN0cmluZywgcGF5bG9hZDogUmVjb3JkPHN0cmluZywgdW5rbm93bj4pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY29uZmlnLmVtYmVkZGVkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGlmICh3aW5kb3cucGFyZW50ICYmIHdpbmRvdy5wYXJlbnQgIT09IHdpbmRvdykge1xuICAgICAgICB3aW5kb3cucGFyZW50LnBvc3RNZXNzYWdlKHsgdHlwZSwgLi4ucGF5bG9hZCB9LCAnKicpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU3RhbmRhbG9uZSBvciBjcm9zcy1vcmlnaW4gYmxvY2tlZDsgc2FmZSBuby1vcFxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLm1lc3NhZ2VIYW5kbGVyKSB7XG4gICAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcignbWVzc2FnZScsIHRoaXMubWVzc2FnZUhhbmRsZXIpO1xuICAgICAgdGhpcy5tZXNzYWdlSGFuZGxlciA9IG51bGw7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB0eXBlIHsgRGlmZmljdWx0eSwgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIHVubG9ja2VkTGV2ZWw6IDEsXG4gIGhpZ2hTY29yZTogMCxcbiAgYmVzdExldmVsU2NvcmVzOiB7fSxcbiAgZGlmZmljdWx0eTogJ21lZGl1bScsXG4gIHRvdWNoTW9kZTogJ2F1dG8nLFxuICBiZ21Wb2x1bWU6IDAuNDUsXG4gIHNmeFZvbHVtZTogMC43NSxcbiAgbXV0ZWQ6IGZhbHNlLFxufTtcblxuY29uc3QgU0FWRV9LRVkgPSAncmlmdF9ydW5uZXJfc2F2ZV92MSc7XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBoeWRyYXRlU2F2ZShob3N0RGlmZmljdWx0eTogRGlmZmljdWx0eSB8IG51bGwpOiBQcm9taXNlPFNhdmVEYXRhPiB7XG4gIGNvbnN0IHJhdyA9IGF3YWl0IGxvYWRTdGF0ZTxQYXJ0aWFsPFNhdmVEYXRhPj4oU0FWRV9LRVksIERFRkFVTFRfU0FWRSk7XG4gIGNvbnN0IHNhZmUgPSByYXcgJiYgdHlwZW9mIHJhdyA9PT0gJ29iamVjdCcgPyByYXcgOiB7fTtcbiAgY29uc3QgdW5sb2NrZWQgPSBOdW1iZXIuaXNGaW5pdGUoc2FmZS51bmxvY2tlZExldmVsKVxuICAgID8gTWF0aC5tYXgoMSwgTWF0aC5taW4oMTUsIE1hdGguZmxvb3Ioc2FmZS51bmxvY2tlZExldmVsIGFzIG51bWJlcikpKVxuICAgIDogMTtcbiAgY29uc3QgZGlmZjogRGlmZmljdWx0eSA9XG4gICAgaG9zdERpZmZpY3VsdHkgfHxcbiAgICAoc2FmZS5kaWZmaWN1bHR5ID09PSAnZWFzeScgfHwgc2FmZS5kaWZmaWN1bHR5ID09PSAnbWVkaXVtJyB8fCBzYWZlLmRpZmZpY3VsdHkgPT09ICdoYXJkJ1xuICAgICAgPyBzYWZlLmRpZmZpY3VsdHlcbiAgICAgIDogJ21lZGl1bScpO1xuXG4gIHJldHVybiB7XG4gICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICB1bmxvY2tlZExldmVsOiB1bmxvY2tlZCxcbiAgICBoaWdoU2NvcmU6IE51bWJlci5pc0Zpbml0ZShzYWZlLmhpZ2hTY29yZSkgPyBNYXRoLm1heCgwLCBzYWZlLmhpZ2hTY29yZSBhcyBudW1iZXIpIDogMCxcbiAgICBiZXN0TGV2ZWxTY29yZXM6XG4gICAgICBzYWZlLmJlc3RMZXZlbFNjb3JlcyAmJiB0eXBlb2Ygc2FmZS5iZXN0TGV2ZWxTY29yZXMgPT09ICdvYmplY3QnXG4gICAgICAgID8geyAuLi5zYWZlLmJlc3RMZXZlbFNjb3JlcyB9XG4gICAgICAgIDoge30sXG4gICAgZGlmZmljdWx0eTogZGlmZixcbiAgICB0b3VjaE1vZGU6XG4gICAgICBzYWZlLnRvdWNoTW9kZSA9PT0gJ29uJyB8fCBzYWZlLnRvdWNoTW9kZSA9PT0gJ29mZicgfHwgc2FmZS50b3VjaE1vZGUgPT09ICdhdXRvJ1xuICAgICAgICA/IHNhZmUudG91Y2hNb2RlXG4gICAgICAgIDogJ2F1dG8nLFxuICAgIGJnbVZvbHVtZTogTnVtYmVyLmlzRmluaXRlKHNhZmUuYmdtVm9sdW1lKVxuICAgICAgPyBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBzYWZlLmJnbVZvbHVtZSBhcyBudW1iZXIpKVxuICAgICAgOiBERUZBVUxUX1NBVkUuYmdtVm9sdW1lLFxuICAgIHNmeFZvbHVtZTogTnVtYmVyLmlzRmluaXRlKHNhZmUuc2Z4Vm9sdW1lKVxuICAgICAgPyBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBzYWZlLnNmeFZvbHVtZSBhcyBudW1iZXIpKVxuICAgICAgOiBERUZBVUxUX1NBVkUuc2Z4Vm9sdW1lLFxuICAgIG11dGVkOiBCb29sZWFuKHNhZmUubXV0ZWQpLFxuICB9O1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcGVyc2lzdFNhdmUoZGF0YTogU2F2ZURhdGEpOiBQcm9taXNlPHZvaWQ+IHtcbiAgdHJ5IHtcbiAgICBhd2FpdCBzYXZlU3RhdGUoU0FWRV9LRVksIGRhdGEpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBGYWxsYmFjayBoYW5kbGVkIGluc2lkZSB3ZWIta2l0XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJpbmRBdXRvU2F2ZShnZXRTbmFwc2hvdDogKCkgPT4gU2F2ZURhdGEpOiAoKSA9PiB2b2lkIHtcbiAgcmV0dXJuIHJlZ2lzdGVyQXV0b1NhdmUoKCkgPT4gKHsgW1NBVkVfS0VZXTogZ2V0U25hcHNob3QoKSB9KSwgeyBpbnRlcnZhbE1zOiAxMjAwMCB9KTtcbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDQW5CLHNCQUFtQjs7O0FDbUJuQixNQUFNLFVBQVU7QUFDaEIsTUFBTSxVQUFVO0FBRWhCLE1BQU0sY0FBMEI7QUFBQTtBQUFBO0FBQUE7QUFBQSxJQUk5QjtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsT0FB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QUcsVUFBVSxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxRQUFRO0FBQUEsUUFDekQsRUFBRSxHQUFHLEtBQUssR0FBRyxVQUFVLElBQUksR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLFVBQVUsVUFBVSxLQUFLLFdBQVcsS0FBSyxXQUFXLElBQUk7QUFBQSxRQUN4RyxFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsSUFBSSxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sUUFBUTtBQUFBLFFBQzFELEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxJQUFJLEdBQUcsS0FBSyxHQUFHLElBQUksTUFBTSxhQUFhO0FBQUEsUUFDOUQsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLElBQUksR0FBRyxLQUFLLEdBQUcsS0FBSyxNQUFNLFFBQVE7QUFBQSxRQUMxRCxFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsSUFBSSxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sUUFBUTtBQUFBLE1BQzVEO0FBQUEsTUFDQSxTQUFTO0FBQUEsUUFDUCxFQUFFLEdBQUcsS0FBSyxHQUFHLFVBQVUsSUFBSSxHQUFHLEtBQUssR0FBRyxJQUFJLE1BQU0sT0FBTztBQUFBLFFBQ3ZELEVBQUUsR0FBRyxLQUFLLEdBQUcsVUFBVSxJQUFJLEdBQUcsS0FBSyxHQUFHLElBQUksTUFBTSxPQUFPO0FBQUEsUUFDdkQsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLElBQUksR0FBRyxJQUFJLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxRQUN6RCxFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsSUFBSSxHQUFHLEtBQUssR0FBRyxJQUFJLE1BQU0sT0FBTztBQUFBLE1BQzFEO0FBQUEsTUFDQSxTQUFTO0FBQUEsUUFDUCxFQUFFLEdBQUcsS0FBSyxHQUFHLFVBQVUsSUFBSSxNQUFNLFVBQVUsWUFBWSxLQUFLLFlBQVksSUFBSTtBQUFBLFFBQzVFLEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxJQUFJLE1BQU0sV0FBVyxZQUFZLE1BQU0sWUFBWSxLQUFLO0FBQUEsUUFDaEYsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLEtBQUssTUFBTSxTQUFTLFlBQVksTUFBTSxZQUFZLEtBQUs7QUFBQSxRQUMvRSxFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsSUFBSSxNQUFNLFdBQVcsVUFBVSxjQUFjLFFBQVEsR0FBRztBQUFBLE1BQ2xGO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixFQUFFLEdBQUcsS0FBSyxHQUFHLFVBQVUsSUFBSTtBQUFBLFFBQzNCLEVBQUUsR0FBRyxLQUFLLEdBQUcsVUFBVSxJQUFJO0FBQUEsUUFDM0IsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLElBQUk7QUFBQSxRQUM1QixFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsSUFBSTtBQUFBLFFBQzVCLEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxLQUFLLFVBQVUsS0FBSztBQUFBLE1BQzlDO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLE9BQU87QUFBQSxNQUNQLFFBQVE7QUFBQSxNQUNSLE9BQU8sRUFBRSxHQUFHLElBQUksR0FBRyxVQUFVLEdBQUc7QUFBQSxNQUNoQyxRQUFRLEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxHQUFHO0FBQUEsTUFDbkMsZ0JBQWdCO0FBQUEsTUFDaEIsS0FBSztBQUFBLE1BQ0wsV0FBVztBQUFBLFFBQ1QsRUFBRSxHQUFHLEdBQUcsR0FBRyxTQUFTLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxRQUFRO0FBQUEsUUFDbEQsRUFBRSxHQUFHLEtBQUssR0FBRyxVQUFVLElBQUksR0FBRyxLQUFLLEdBQUcsS0FBSyxNQUFNLFFBQVE7QUFBQSxRQUN6RCxFQUFFLEdBQUcsS0FBSyxHQUFHLFVBQVUsS0FBSyxHQUFHLEtBQUssR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBLFFBQzFELEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxRQUFRO0FBQUEsUUFDMUQsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLEtBQUssR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLFVBQVUsVUFBVSxLQUFLLFdBQVcsSUFBSSxXQUFXLElBQUk7QUFBQSxRQUN6RyxFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sUUFBUTtBQUFBLFFBQzNELEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxRQUFRO0FBQUEsTUFDNUQ7QUFBQSxNQUNBLFNBQVM7QUFBQSxRQUNQLEVBQUUsR0FBRyxLQUFLLEdBQUcsVUFBVSxLQUFLLEdBQUcsSUFBSSxHQUFHLElBQUksTUFBTSxXQUFXLFVBQVUsSUFBSTtBQUFBLFFBQ3pFLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLElBQUksR0FBRyxJQUFJLE1BQU0sZ0JBQWdCLFVBQVUsSUFBSTtBQUFBLFFBQ3JFLEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxLQUFLLEdBQUcsSUFBSSxHQUFHLElBQUksTUFBTSxXQUFXLFVBQVUsSUFBSTtBQUFBLFFBQzFFLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLElBQUksR0FBRyxJQUFJLE1BQU0sZ0JBQWdCLFVBQVUsSUFBSTtBQUFBLE1BQ3ZFO0FBQUEsTUFDQSxTQUFTO0FBQUEsUUFDUCxFQUFFLEdBQUcsS0FBSyxHQUFHLFVBQVUsSUFBSSxNQUFNLFVBQVUsWUFBWSxLQUFLLFlBQVksSUFBSTtBQUFBLFFBQzVFLEVBQUUsR0FBRyxLQUFLLEdBQUcsVUFBVSxLQUFLLE1BQU0sU0FBUyxZQUFZLEtBQUssWUFBWSxLQUFLO0FBQUEsUUFDN0UsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLElBQUksTUFBTSxXQUFXLFVBQVUsY0FBYyxRQUFRLEdBQUc7QUFBQSxRQUNoRixFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsS0FBSyxNQUFNLFdBQVcsWUFBWSxNQUFNLFlBQVksS0FBSztBQUFBLFFBQ2pGLEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxJQUFJLE1BQU0sVUFBVSxZQUFZLE1BQU0sWUFBWSxNQUFNLGVBQWUsU0FBUztBQUFBLE1BQzFHO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixFQUFFLEdBQUcsS0FBSyxHQUFHLFVBQVUsSUFBSTtBQUFBLFFBQzNCLEVBQUUsR0FBRyxLQUFLLEdBQUcsVUFBVSxJQUFJO0FBQUEsUUFDM0IsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLElBQUk7QUFBQSxRQUM1QixFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsS0FBSyxVQUFVLEtBQUs7QUFBQSxRQUM1QyxFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsSUFBSTtBQUFBLFFBQzVCLEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxJQUFJO0FBQUEsTUFDOUI7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsT0FBTyxFQUFFLEdBQUcsSUFBSSxHQUFHLFVBQVUsR0FBRztBQUFBLE1BQ2hDLFFBQVEsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLEdBQUc7QUFBQSxNQUNuQyxnQkFBZ0I7QUFBQSxNQUNoQixLQUFLO0FBQUEsTUFDTCxXQUFXO0FBQUEsUUFDVCxFQUFFLEdBQUcsR0FBRyxHQUFHLFNBQVMsR0FBRyxLQUFLLEdBQUcsS0FBSyxNQUFNLFFBQVE7QUFBQSxRQUNsRCxFQUFFLEdBQUcsS0FBSyxHQUFHLFVBQVUsSUFBSSxHQUFHLEtBQUssR0FBRyxJQUFJLE1BQU0sYUFBYTtBQUFBLFFBQzdELEVBQUUsR0FBRyxLQUFLLEdBQUcsVUFBVSxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxRQUFRO0FBQUEsUUFDekQsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLEtBQUssR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLFVBQVUsVUFBVSxLQUFLLFdBQVcsS0FBSyxXQUFXLElBQUk7QUFBQSxRQUMxRyxFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsSUFBSSxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sUUFBUTtBQUFBLFFBQzFELEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxLQUFLLEdBQUcsS0FBSyxHQUFHLElBQUksTUFBTSxTQUFTO0FBQUEsUUFDM0QsRUFBRSxHQUFHLE1BQU0sR0FBRyxVQUFVLEtBQUssR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLGFBQWE7QUFBQSxRQUMvRCxFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsSUFBSSxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sUUFBUTtBQUFBLFFBQzFELEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxJQUFJLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxRQUFRO0FBQUEsTUFDNUQ7QUFBQSxNQUNBLFNBQVM7QUFBQSxRQUNQLEVBQUUsR0FBRyxLQUFLLEdBQUcsVUFBVSxJQUFJLEdBQUcsS0FBSyxHQUFHLElBQUksTUFBTSxPQUFPO0FBQUEsUUFDdkQsRUFBRSxHQUFHLEtBQUssR0FBRyxVQUFVLEtBQUssR0FBRyxJQUFJLEdBQUcsSUFBSSxNQUFNLFNBQVM7QUFBQSxRQUN6RCxFQUFFLEdBQUcsTUFBTSxHQUFHLFVBQVUsSUFBSSxHQUFHLElBQUksR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBLFFBQ3pELEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLElBQUksR0FBRyxJQUFJLE1BQU0sZ0JBQWdCLFVBQVUsSUFBSTtBQUFBLE1BQ3ZFO0FBQUEsTUFDQSxTQUFTO0FBQUEsUUFDUCxFQUFFLEdBQUcsS0FBSyxHQUFHLFVBQVUsSUFBSSxNQUFNLFVBQVUsWUFBWSxLQUFLLFlBQVksSUFBSTtBQUFBLFFBQzVFLEVBQUUsR0FBRyxNQUFNLEdBQUcsVUFBVSxLQUFLLE1BQU0sU0FBUyxZQUFZLE1BQU0sWUFBWSxLQUFLO0FBQUEsUUFDL0Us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b0I7QUFBQSxJQUNqRCxDQUFDO0FBRUQsaUJBQWEsT0FBTyxFQUFFLEdBQUcsS0FBSyxFQUFFO0FBRWhDLFVBQU0sUUFBUSxTQUFTLGVBQWUsY0FBYztBQUNwRCxVQUFNLE9BQU8sSUFBSSxlQUFBQSxRQUFPLEtBQUs7QUFBQSxNQUMzQixNQUFNLGVBQUFBLFFBQU87QUFBQSxNQUNiLFFBQVE7QUFBQSxNQUNSLE9BQU8sT0FBTztBQUFBLE1BQ2QsUUFBUSxPQUFPO0FBQUEsTUFDZixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLE9BQU87QUFBQSxRQUNQLFFBQVE7QUFBQSxNQUNWO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixXQUFXO0FBQUEsUUFDWCxjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLFdBQVc7QUFBQSxRQUNULFVBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxPQUFPLENBQUMsU0FBUztBQUFBLElBQ25CLENBQUM7QUFHRCxTQUFLLFFBQVEsaUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDdkQsUUFBRSxlQUFlO0FBQUEsSUFDbkIsQ0FBQztBQUdELFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxVQUFVLGdCQUFnQjtBQUFBLE1BQ25DO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxFQUFFLENBQUM7QUFDakQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLG9CQUFVLGVBQWUsRUFBRTtBQUFBLFFBQzdCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGtCQUFVLFVBQVU7QUFBQSxNQUN0QjtBQUFBLE1BQ0EsU0FBUztBQUNQLGtCQUFVLFdBQVc7QUFBQSxNQUN2QjtBQUFBLE1BQ0EsV0FBVyxTQUFpQixZQUF5QjtBQUNuRCxZQUFJLENBQUMsV0FBWTtBQUNqQixrQkFBVSxXQUFXLFNBQVMsY0FBYyxLQUFLLFVBQVU7QUFBQSxNQUM3RDtBQUFBLE1BQ0EsZ0JBQWdCO0FBQ2QsZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssVUFBVTsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJuZWFyVmlzaWJsZSIsICJQaGFzZXIiLCAic3kiLCAic3giLCAiUGhhc2VyIl0KfQo=
