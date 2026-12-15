// The three carriages of the night train, and every difference hiding in
// them. Coordinates are in the 620x540 picture space; `r` is the fair
// click radius. Each difference is removed, recoloured, moved, resized,
// flipped or added — never a single sneaky pixel.
import { drawPlatformScene } from "./art-platform.js";
import { drawDiningScene } from "./art-dining.js";
import { drawObservatoryScene } from "./art-observatory.js";

export const LEVELS = [
  {
    name: "The Platform at Dusk",
    sub: "Carriage 1 of 3 · The Platform at Dusk — the easy boarding",
    seconds: 180,
    draw: drawPlatformScene,
    diffs: [
      { id: "moon", x: 88, y: 74, r: 42, found: "the crescent moon filled itself in" },
      { id: "clock", x: 210, y: 252, r: 40, found: "the station clock jumped twenty-five minutes" },
      { id: "poster", x: 157, y: 331, r: 36, found: "the seaside poster's sun set into a moon" },
      { id: "lantern", x: 326, y: 338, r: 38, found: "the platform lantern turned teal" },
      { id: "driver", x: 523, y: 285, r: 42, found: "the driver appeared in his cab window" },
      { id: "headlamp", x: 597, y: 320, r: 34, found: "the headlamp went dark" },
      { id: "cat", x: 150, y: 424, r: 42, found: "the station cat slipped off the bench" },
      { id: "suitcase", x: 284, y: 473, r: 46, found: "a suitcase changed from red to blue" },
      { id: "flowers", x: 368, y: 434, r: 40, found: "the doorstep flowers turned yellow" },
      { id: "pigeon", x: 482, y: 478, r: 38, found: "a third pigeon joined the pecking" },
    ],
  },
  {
    name: "The Dining Car",
    sub: "Carriage 2 of 3 · The Dining Car — soup, trout and small changes",
    seconds: 210,
    draw: drawDiningScene,
    diffs: [
      { id: "hat", x: 486, y: 44, r: 34, found: "the bowler hat turned red" },
      { id: "clock", x: 310, y: 40, r: 32, found: "the dining-car clock crept to ten to seven" },
      { id: "lamp", x: 212, y: 112, r: 38, found: "a hanging lamp blushed rose" },
      { id: "windowMoon", x: 104, y: 126, r: 40, found: "the moon outside became a low sun" },
      { id: "curtain", x: 310, y: 150, r: 76, found: "the centre curtains changed to green" },
      { id: "cottage", x: 541, y: 205, r: 44, found: "a lit cottage rolled past the window" },
      { id: "plant", x: 212, y: 240, r: 38, found: "the sill plant lost its blossoms" },
      { id: "menu", x: 108, y: 330, r: 36, found: "the menu swapped soup for stew" },
      { id: "teapot", x: 144, y: 392, r: 40, found: "the teapot turned teal" },
      { id: "bottle", x: 402, y: 388, r: 42, found: "the wine bottle was taken away" },
      { id: "cake", x: 510, y: 384, r: 46, found: "a slice of cake quietly vanished" },
      { id: "cat", x: 310, y: 496, r: 42, found: "the railway cat left the runner" },
    ],
  },
  {
    name: "The Observatory Car",
    sub: "Carriage 3 of 3 · The Observatory Car — the last, sneakiest watch",
    seconds: 240,
    draw: drawObservatoryScene,
    diffs: [
      { id: "planet", x: 232, y: 114, r: 46, found: "a ringed planet sailed into view" },
      { id: "constellation", x: 216, y: 202, r: 38, found: "one constellation star went out" },
      { id: "comet", x: 374, y: 110, r: 44, found: "a comet streaked across the star chart" },
      { id: "lantern", x: 452, y: 108, r: 38, found: "the observatory lantern turned teal" },
      { id: "owl", x: 548, y: 84, r: 42, found: "the carriage owl fell asleep" },
      { id: "blanket", x: 512, y: 222, r: 52, found: "the top bunk blanket turned blue" },
      { id: "books", x: 362, y: 282, r: 40, found: "one atlas spine changed colour" },
      { id: "telescope", x: 300, y: 408, r: 48, found: "the telescope tube turned violet" },
      { id: "globe", x: 92, y: 420, r: 44, found: "the globe's continents turned amber" },
      { id: "hourglass", x: 168, y: 442, r: 36, found: "the hourglass sand ran back up" },
      { id: "mug", x: 270, y: 452, r: 34, found: "the cocoa mug turned blue" },
      { id: "rug", x: 316, y: 510, r: 40, found: "the rug medallion turned teal" },
      { id: "slipper", x: 452, y: 524, r: 38, found: "one slipper wandered off" },
      { id: "trunk", x: 574, y: 486, r: 34, found: "a star sticker appeared on the trunk" },
    ],
  },
];

export const TOTAL_DIFFERENCES = LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);
