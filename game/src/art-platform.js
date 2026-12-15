// Carriage 1 — The Platform at Dusk.
// `changed` holds the ids of the differences present in this picture:
// the original is drawn with an empty set, the changed picture with all ten.
import { W, H, rr, fillRR, circle, ellipse, line, poly, text, vgrad, glow, starField, sparkle, drawCat, drawLantern, drawClock, drawPlant, drawSuitcase } from "./draw-helpers.js";

function drawSky(ctx, changed) {
  ctx.fillStyle = vgrad(ctx, 0, 320, [[0, "#232a52"], [0.55, "#5a4470"], [0.85, "#c96f4a"], [1, "#e89a5a"]]);
  ctx.fillRect(0, 0, W, 330);
  starField(ctx, 41, 70, 8, 8, 612, 170);
  // The moon: a crescent in the original, full in the changed picture.
  glow(ctx, 88, 74, 78, "rgba(255,236,180,.5)");
  circle(ctx, 88, 74, 34, "#f7e3ac");
  if (!changed.has("moon")) circle(ctx, 108, 62, 30, "#3a3560");
  sparkle(ctx, 150, 46, 8);
  sparkle(ctx, 44, 140, 6);
  // Distant hills and a far-off signal gantry.
  poly(ctx, [[0, 300], [90, 238], [190, 282], [300, 232], [420, 286], [520, 244], [620, 292], [620, 340], [0, 340]], "#33305a");
  poly(ctx, [[0, 330], [140, 286], [300, 322], [470, 282], [620, 326], [620, 360], [0, 360]], "#2a2748");
}

function drawStation(ctx, changed) {
  // Brick station building, left of the train.
  fillRR(ctx, 36, 196, 348, 212, 6, "#7a4a3a");
  ctx.strokeStyle = "rgba(60,32,24,.5)";
  ctx.lineWidth = 2;
  for (let y = 216; y < 404; y += 20) line(ctx, 40, y, 380, y, "rgba(60,32,24,.45)", 2);
  for (let row = 0; row < 10; row++) {
    for (let x = 56 + (row % 2) * 26; x < 378; x += 52) {
      line(ctx, x, 198 + row * 20, x, 216 + row * 20, "rgba(60,32,24,.35)", 2);
    }
  }
  // Roof and canopy valance.
  poly(ctx, [[22, 202], [210, 138], [398, 202]], "#3c2a3e");
  poly(ctx, [[22, 202], [210, 138], [398, 202], [384, 202], [210, 152], [36, 202]], "#54384a");
  fillRR(ctx, 28, 196, 364, 14, 4, "#2c2114");
  for (let x = 40; x < 388; x += 24) poly(ctx, [[x, 210], [x + 12, 210], [x + 6, 222]], "#c9a45c");
  // Name board.
  fillRR(ctx, 118, 160, 184, 34, 6, "#241a2e");
  ctx.strokeStyle = "#c9a45c"; ctx.lineWidth = 2.5;
  rr(ctx, 118, 160, 184, 34, 6); ctx.stroke();
  text(ctx, "BELLMERE", 210, 178, 25, "#ffd98a");
  // The station clock: five to seven, then twenty past.
  if (changed.has("clock")) drawClock(ctx, 210, 252, 31, (7.33 / 12) * Math.PI * 2, (20 / 60) * Math.PI * 2);
  else drawClock(ctx, 210, 252, 31, (6.92 / 12) * Math.PI * 2, (55 / 60) * Math.PI * 2);
  // Arched windows with warm glass and curtains.
  for (const wx of [66, 286]) {
    ctx.fillStyle = "#f2b25c";
    ctx.beginPath();
    ctx.moveTo(wx, 372); ctx.lineTo(wx, 292);
    ctx.arc(wx + 34, 292, 34, Math.PI, 0);
    ctx.lineTo(wx + 68, 372); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#2c2114"; ctx.lineWidth = 5; ctx.stroke();
    line(ctx, wx + 34, 258, wx + 34, 372, "#2c2114", 4);
    line(ctx, wx, 318, wx + 68, 318, "#2c2114", 4);
    poly(ctx, [[wx + 3, 266], [wx + 24, 262], [wx + 18, 330], [wx + 3, 338]], "#8e3b34");
    poly(ctx, [[wx + 65, 266], [wx + 44, 262], [wx + 50, 330], [wx + 65, 338]], "#8e3b34");
    glow(ctx, wx + 34, 318, 52, "rgba(255,190,100,.35)");
  }
  // Door between the windows, under the clock.
  fillRR(ctx, 182, 308, 56, 100, 5, "#33503e");
  ctx.strokeStyle = "#1e3327"; ctx.lineWidth = 4;
  rr(ctx, 182, 308, 56, 100, 5); ctx.stroke();
  fillRR(ctx, 192, 320, 36, 40, 4, "#f2b25c");
  circle(ctx, 228, 368, 4.5, "#ffd98a");
  // Travel poster: a sun over the sea, then a moon.
  fillRR(ctx, 140, 300, 34, 62, 3, "#f7ecd2");
  ctx.strokeStyle = "#2c2114"; ctx.lineWidth = 3;
  rr(ctx, 140, 300, 34, 62, 3); ctx.stroke();
  ctx.save();
  rr(ctx, 143, 303, 28, 56, 2); ctx.clip();
  ctx.fillStyle = vgrad(ctx, 303, 359, [[0, "#7fb2d9"], [0.6, "#cfe6ef"], [1, "#2e6f8e"]]);
  ctx.fillRect(143, 303, 28, 56);
  if (changed.has("poster")) {
    circle(ctx, 157, 322, 9, "#f7e3ac");
    circle(ctx, 163, 318, 8, "#9fc6dd");
    sparkle(ctx, 150, 338, 5, "#ffffff");
  } else {
    circle(ctx, 157, 322, 10, "#f6b73c");
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(ctx, 157 + Math.cos(a) * 13, 322 + Math.sin(a) * 13, 157 + Math.cos(a) * 17, 322 + Math.sin(a) * 17, "#f6b73c", 2.6);
    }
  }
  poly(ctx, [[143, 348], [157, 338], [171, 348], [171, 359], [143, 359]], "#2e6f8e");
  ctx.restore();
  text(ctx, "SEASIDE", 157, 368, 8.5, "#5a4322");
  // Hanging platform sign.
  line(ctx, 330, 222, 330, 244, "#241a0f", 3);
  fillRR(ctx, 292, 244, 76, 26, 5, "#241a2e");
  ctx.strokeStyle = "#c9a45c"; ctx.lineWidth = 2;
  rr(ctx, 292, 244, 76, 26, 5); ctx.stroke();
  text(ctx, "PLATFORM 2", 330, 258, 12.5, "#ffd98a");
}

function drawTrain(ctx, changed) {
  // The night train waiting at the platform, right-hand side.
  // Smoke curls from the chimney.
  for (const [x, y, r] of [[470, 150, 16], [492, 128, 21], [520, 104, 27], [554, 84, 33]]) {
    circle(ctx, x, y, r, "rgba(232,226,240,.82)");
  }
  fillRR(ctx, 452, 168, 26, 44, 4, "#241a2e"); // chimney
  fillRR(ctx, 444, 158, 42, 14, 5, "#241a2e");
  // Boiler and cab.
  fillRR(ctx, 404, 238, 200, 118, 26, "#33503e");
  fillRR(ctx, 404, 238, 200, 26, 13, "#3f6249");
  fillRR(ctx, 404, 322, 200, 16, 6, "#c9a45c");
  circle(ctx, 428, 297, 27, "#2a4433");
  circle(ctx, 428, 297, 19, "#c9a45c");
  text(ctx, "7", 428, 298, 24, "#241a2e");
  // Cab window, with (or without) the driver.
  fillRR(ctx, 492, 252, 62, 66, 8, "#f2b25c");
  ctx.strokeStyle = "#1e3327"; ctx.lineWidth = 5;
  rr(ctx, 492, 252, 62, 66, 8); ctx.stroke();
  if (changed.has("driver")) {
    circle(ctx, 523, 282, 15, "#e8b08a");
    poly(ctx, [[505, 272], [541, 272], [536, 258], [510, 258]], "#33503e"); // cap
    fillRR(ctx, 502, 268, 42, 7, 3, "#241a2e");
    poly(ctx, [[504, 318], [508, 296], [538, 296], [542, 318]], "#4a5a8a"); // shoulders
    circle(ctx, 518, 282, 2.2, "#241a0f");
    circle(ctx, 529, 282, 2.2, "#241a0f");
    ctx.strokeStyle = "#8a5a3a"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(523, 288, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else {
    poly(ctx, [[496, 256], [516, 256], [508, 314], [496, 314]], "#8e3b34");
    poly(ctx, [[550, 256], [530, 256], [538, 314], [550, 314]], "#8e3b34");
  }
  // Dome, pipe and handrail.
  ellipse(ctx, 472, 240, 20, 15, "#c9a45c");
  line(ctx, 410, 282, 598, 282, "#c9a45c", 4);
  for (const x of [440, 500, 560]) line(ctx, x, 282, x, 296, "#c9a45c", 3.4);
  // Headlamp at the front: lit, then dark.
  fillRR(ctx, 584, 300, 26, 40, 6, "#241a2e");
  if (changed.has("headlamp")) {
    circle(ctx, 597, 320, 10, "#4a4a5a");
  } else {
    glow(ctx, 597, 320, 46, "rgba(255,220,140,.65)");
    circle(ctx, 597, 320, 10, "#fff3cf");
  }
  ctx.strokeStyle = "#c9a45c"; ctx.lineWidth = 3;
  rr(ctx, 584, 300, 26, 40, 6); ctx.stroke();
  // Footplate, buffer beam and wheels.
  fillRR(ctx, 396, 356, 214, 18, 5, "#241a2e");
  fillRR(ctx, 396, 374, 214, 16, 4, "#b3392e");
  for (const [x, r] of [[448, 34], [528, 34], [588, 24]]) {
    circle(ctx, x, 424, r, "#241a2e");
    circle(ctx, x, 424, r - 9, "#8e3b34");
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      line(ctx, x, 424, x + Math.cos(a) * (r - 11), 424 + Math.sin(a) * (r - 11), "#f3e9d2", 4);
    }
    circle(ctx, x, 424, 7, "#c9a45c");
  }
  line(ctx, 448, 424, 528, 424, "#c9a45c", 6);
  // Steam wisps at the cylinders.
  for (const [x, y, r] of [[420, 452, 15], [448, 464, 19], [482, 456, 14]]) {
    circle(ctx, x, y, r, "rgba(240,238,248,.55)");
  }
}

function drawPigeon(ctx, x, y, s, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((flip ? -1 : 1) * s, s);
  ellipse(ctx, 0, 0, 17, 11, "#8a93a8");
  poly(ctx, [[-14, -2], [-30, -10], [-28, 4], [-14, 6]], "#6b748c"); // tail
  circle(ctx, 15, -10, 8, "#5f7d8c");
  poly(ctx, [[22, -11], [30, -8], [22, -6]], "#f2a541"); // beak
  circle(ctx, 17, -12, 1.8, "#14100a");
  ctx.strokeStyle = "#5a6480"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(-2, -1, 10, 0.2, 2.4); ctx.stroke(); // wing
  line(ctx, -3, 10, -3, 18, "#c96f4a", 2.6);
  line(ctx, 5, 10, 5, 18, "#c96f4a", 2.6);
  ctx.restore();
}

function drawPlatformFloor(ctx) {
  // Stone platform with a painted white edge line.
  ctx.fillStyle = vgrad(ctx, 404, 540, [[0, "#6b5a4e"], [1, "#4c3e34"]]);
  ctx.fillRect(0, 404, W, 136);
  ctx.strokeStyle = "rgba(36,26,15,.4)"; ctx.lineWidth = 2;
  for (let y = 428; y < 540; y += 26) line(ctx, 0, y, W, y, "rgba(36,26,15,.35)", 2);
  for (let x = 30; x < W; x += 74) line(ctx, x, 406, x - 14, 538, "rgba(36,26,15,.3)", 2);
  fillRR(ctx, 0, 404, W, 9, 0, "#f3e9d2");
  fillRR(ctx, 0, 413, W, 5, 0, "#c9a45c");
  // Rails the train stands on.
  line(ctx, 392, 462, 620, 462, "#8a93a8", 5);
  line(ctx, 392, 474, 620, 474, "#5a6480", 4);
  for (let x = 404; x < 620; x += 30) fillRR(ctx, x, 456, 16, 22, 2, "#3c2a16");
}

function drawPlatformForeground(ctx, changed) {
  // Bench with the station cat (who slips away in the changed picture).
  fillRR(ctx, 62, 446, 150, 12, 5, "#6b4a24");
  fillRR(ctx, 62, 424, 150, 10, 5, "#7d5830");
  fillRR(ctx, 62, 404, 150, 10, 5, "#6b4a24");
  for (const x of [74, 188]) {
    fillRR(ctx, x, 404, 9, 52, 3, "#3c2a16");
    fillRR(ctx, x - 4, 456, 20, 30, 3, "#3c2a16");
  }
  if (!changed.has("cat")) drawCat(ctx, 150, 428, 1.05, "#e08a3c", false);
  // A forgotten book on the bench.
  fillRR(ctx, 86, 434, 30, 10, 2, "#4a5a8a");
  fillRR(ctx, 88, 432, 26, 5, 2, "#f7ecd2");
  // Lamp post between station and train; its glass changes colour.
  line(ctx, 356, 478, 356, 330, "#241a2e", 8);
  poly(ctx, [[338, 482], [374, 482], [364, 458], [348, 458]], "#241a2e");
  line(ctx, 356, 336, 330, 318, "#241a2e", 6);
  drawLantern(ctx, 326, 322, 1.15, changed.has("lantern") ? "#3fb8a6" : "#f6b73c", true);
  // Luggage trolley with suitcases; one case changes colour.
  line(ctx, 238, 500, 330, 500, "#3c2a16", 7);
  circle(ctx, 252, 514, 13, "#241a2e"); circle(ctx, 252, 514, 5, "#c9a45c");
  circle(ctx, 318, 514, 13, "#241a2e"); circle(ctx, 318, 514, 5, "#c9a45c");
  line(ctx, 330, 500, 348, 462, "#3c2a16", 6);
  drawSuitcase(ctx, 240, 446, 88, 54, changed.has("suitcase") ? "#3e6fb0" : "#b3392e", "#5a2e1e");
  drawSuitcase(ctx, 252, 404, 66, 44, "#7a5a34", "#3c2a16");
  // A flower pot by the lamp post; its blooms change colour.
  drawPlant(ctx, 368, 452, 1.1, changed.has("flowers") ? "#ffd23c" : "#f28bb4", true);
  // Pigeons pecking by the train — two, then three.
  drawPigeon(ctx, 452, 500, 1, false);
  drawPigeon(ctx, 512, 516, 0.92, true);
  if (changed.has("pigeon")) drawPigeon(ctx, 482, 478, 0.95, false);
  // Scattered timetable leaves.
  for (const [x, y, a] of [[120, 512, 0.4], [566, 500, -0.3], [300, 528, 0.2]]) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    fillRR(ctx, -13, -8, 26, 16, 2, "#f7ecd2");
    line(ctx, -9, -3, 9, -3, "#8a93a8", 2);
    line(ctx, -9, 2, 6, 2, "#8a93a8", 2);
    ctx.restore();
  }
}

export function drawPlatformScene(ctx, changed) {
  drawSky(ctx, changed);
  drawStation(ctx, changed);
  drawPlatformFloor(ctx);
  drawTrain(ctx, changed);
  drawPlatformForeground(ctx, changed);
}
