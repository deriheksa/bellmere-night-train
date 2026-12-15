// Carriage 3 — The Observatory Car, deep in the night.
// The changed picture carries all fourteen differences in `changed`.
import { W, H, rr, fillRR, circle, ellipse, line, poly, text, vgrad, glow, starField, sparkle, drawLantern, drawPlant } from "./draw-helpers.js";

function drawRoom(ctx) {
  ctx.fillStyle = vgrad(ctx, 0, 400, [[0, "#24384a"], [0.75, "#2c4654"], [1, "#33503e"]]);
  ctx.fillRect(0, 0, W, 404);
  // Panel mouldings and brass picture rail.
  fillRR(ctx, 0, 0, W, 22, 0, "#1a2a38");
  fillRR(ctx, 0, 22, W, 5, 0, "#c9a45c");
  ctx.strokeStyle = "rgba(201,164,92,.4)"; ctx.lineWidth = 2.2;
  for (const [x, y, w, h] of [[316, 226, 104, 118], [436, 36, 160, 58], [36, 352, 120, 44]]) {
    rr(ctx, x, y, w, h, 8); ctx.stroke();
  }
  fillRR(ctx, 0, 372, W, 32, 0, "#1e3327");
  fillRR(ctx, 0, 372, W, 6, 0, "#c9a45c");
  // Plank floor.
  ctx.fillStyle = vgrad(ctx, 404, 540, [[0, "#6b4a2e"], [1, "#4c3315"]]);
  ctx.fillRect(0, 404, W, 136);
  for (let x = 8; x < W; x += 62) line(ctx, x, 406, x - 18, 538, "rgba(36,26,15,.45)", 2.4);
  line(ctx, 0, 452, W, 452, "rgba(36,26,15,.35)", 2);
  line(ctx, 0, 498, W, 498, "rgba(36,26,15,.35)", 2);
}

function drawWindow(ctx, changed) {
  const x = 44, y = 52, w = 252, h = 292;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + 96);
  ctx.arc(x + w / 2, y + 96, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = vgrad(ctx, y, y + h, [[0, "#131a3e"], [0.6, "#232a52"], [1, "#3a3560"]]);
  ctx.fillRect(x, y, w, h);
  starField(ctx, 97, 130, x + 6, y + 6, x + w - 6, y + h - 40);
  // The moon and, in the changed picture, a ringed planet.
  glow(ctx, x + 52, y + 66, 58, "rgba(255,236,180,.5)");
  circle(ctx, x + 52, y + 66, 26, "#f7e3ac");
  circle(ctx, x + 66, y + 56, 23, "#232a52");
  if (changed.has("planet")) {
    glow(ctx, x + 188, y + 62, 52, "rgba(160,200,255,.45)");
    circle(ctx, x + 188, y + 62, 21, "#7fb2d9");
    ellipse(ctx, x + 188, y + 56, 21, 8, "#a8cdea");
    ctx.strokeStyle = "#ffd98a"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(x + 188, y + 64, 38, 11, -0.28, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, x + 180, y + 70, 5, "#5a8ab0");
  }
  // A constellation picked out in brass lines; one star goes missing.
  const stars = [[70, 190], [104, 162], [140, 182], [172, 150], [206, 176], [232, 146]];
  ctx.strokeStyle = "rgba(255,217,138,.75)"; ctx.lineWidth = 2.2;
  ctx.beginPath();
  stars.forEach(([sx, sy], i) => { if (i === 0) ctx.moveTo(x + sx, y + sy); else ctx.lineTo(x + sx, y + sy); });
  ctx.stroke();
  stars.forEach(([sx, sy], i) => {
    if (i === 3 && changed.has("constellation")) {
      circle(ctx, x + sx, y + sy, 2.4, "rgba(255,246,216,.5)");
    } else {
      sparkle(ctx, x + sx, y + sy, 9);
    }
  });
  // Rolling hills and a distant lighthouse beam.
  poly(ctx, [[x, y + 262], [x + 70, y + 224], [x + 150, y + 254], [x + w, y + 230], [x + w, y + h], [x, y + h]], "#1c2740");
  poly(ctx, [[x + 216, y + 252], [x + 228, y + 252], [x + 225, y + 216], [x + 219, y + 216]], "#f3e9d2");
  fillRR(ctx, x + 216, y + 228, 12, 7, 1, "#b3392e");
  glow(ctx, x + 222, y + 212, 26, "rgba(255,230,160,.7)");
  circle(ctx, x + 222, y + 212, 5, "#fff3cf");
  ctx.restore();
  // Frame, mullions and sill.
  ctx.strokeStyle = "#5a3d1e"; ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, y + 96);
  ctx.arc(x + w / 2, y + 96, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.stroke();
  line(ctx, x + w / 2, y + 6, x + w / 2, y + h, "#5a3d1e", 6);
  line(ctx, x + 4, y + 196, x + w - 4, y + 196, "#5a3d1e", 6);
  fillRR(ctx, x - 10, y + h + 2, w + 20, 12, 5, "#5a3d1e");
  // Velvet curtains tied back.
  for (const side of [0, 1]) {
    const cx = side ? x + w + 2 : x - 2;
    const dir = side ? -1 : 1;
    poly(ctx, [[cx, y + 30], [cx + dir * 34, y + 44], [cx + dir * 20, y + 170], [cx + dir * 30, y + h - 4], [cx, y + h - 4]], "#5a2e4a");
    line(ctx, cx + dir * 14, y + 52, cx + dir * 12, y + h - 16, "rgba(0,0,0,.3)", 3.4);
    circle(ctx, cx + dir * 17, y + 178, 6, "#c9a45c");
  }
}

function drawChartAndShelf(ctx, changed) {
  // Star chart pinned to the wall; a comet streaks across the copy.
  fillRR(ctx, 322, 62, 104, 128, 5, "#efe3c2");
  ctx.strokeStyle = "#5a3d1e"; ctx.lineWidth = 4;
  rr(ctx, 322, 62, 104, 128, 5); ctx.stroke();
  circle(ctx, 374, 66, 5, "#b3392e");
  text(ctx, "SKY TONIGHT", 374, 84, 12, "#5a4322");
  ctx.strokeStyle = "#8a93a8"; ctx.lineWidth = 1.8;
  for (const r of [18, 32, 46]) { ctx.beginPath(); ctx.arc(374, 138, r, 0, Math.PI * 2); ctx.stroke(); }
  line(ctx, 328, 138, 420, 138, "#8a93a8", 1.6);
  line(ctx, 374, 92, 374, 184, "#8a93a8", 1.6);
  const pts = [[348, 112], [366, 126], [388, 116], [402, 140], [384, 160], [356, 156]];
  ctx.strokeStyle = "#3e6fb0"; ctx.lineWidth = 2;
  ctx.beginPath();
  pts.forEach(([px, py], i) => { if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); });
  ctx.stroke();
  for (const [px, py] of pts) circle(ctx, px, py, 3.4, "#3e6fb0");
  circle(ctx, 374, 138, 5, "#f6b73c");
  if (changed.has("comet")) {
    line(ctx, 398, 92, 344, 128, "#e2574c", 4);
    line(ctx, 402, 100, 356, 130, "rgba(226,87,76,.55)", 3);
    glow(ctx, 402, 94, 22, "rgba(255,160,120,.6)");
    circle(ctx, 402, 94, 7, "#ffb84d");
    sparkle(ctx, 402, 94, 11, "#ffd98a");
  }
  // Bookshelf under the chart; one spine changes colour.
  fillRR(ctx, 318, 316, 112, 10, 4, "#5a3d1e");
  const spines = ["#8e3b34", "#3e6fb0", "#3e7d46", "#c98a2e", "#6b4a8a", "#33503e"];
  spines.forEach((colour, i) => {
    const c = i === 2 && changed.has("books") ? "#e2574c" : colour;
    const h = 52 + (i % 3) * 7;
    fillRR(ctx, 326 + i * 15, 316 - h, 13, h, 2, c);
    fillRR(ctx, 328 + i * 15, 316 - h + 8, 9, 4, 1, "#ffd98a");
    fillRR(ctx, 328 + i * 15, 308, 9, 4, 1, "#ffd98a");
  });
  drawPlant(ctx, 414, 292, 0.8, "#f28bb4", true);
  // Hanging lantern between chart and bunks; its glass turns teal.
  drawLantern(ctx, 452, 92, 1.05, changed.has("lantern") ? "#3fb8a6" : "#f6b73c", true);
}

function drawBunks(ctx, changed) {
  // Two sleeping berths with curtains, blankets and a ladder.
  fillRR(ctx, 446, 128, 158, 252, 10, "#3c2a16");
  for (const top of [140, 266]) {
    fillRR(ctx, 456, top, 138, 104, 8, "#f0e2c4"); // berth opening
    // Pillow and blanket.
    fillRR(ctx, 464, top + 14, 52, 30, 10, "#ffffff");
    ctx.strokeStyle = "#d8c49a"; ctx.lineWidth = 2.4;
    rr(ctx, 464, top + 14, 52, 30, 10); ctx.stroke();
    const blanket = top === 140 && changed.has("blanket") ? "#3e6fb0" : "#8e3b34";
    poly(ctx, [[456, top + 58], [594, top + 58], [594, top + 104], [456, top + 104]], blanket);
    for (let x = 470; x < 590; x += 26) circle(ctx, x, top + 80, 5, "rgba(255,217,138,.8)");
    line(ctx, 456, top + 58, 594, top + 58, "#ffd98a", 4);
    // Curtain drawn to one side.
    poly(ctx, [[594, top], [560, top], [570, top + 52], [560, top + 104], [594, top + 104]], "#33503e");
    line(ctx, 578, top + 6, 576, top + 98, "rgba(0,0,0,.3)", 3);
    // Reading lamp in each berth.
    glow(ctx, 478, top + 20, 30, "rgba(255,210,120,.5)");
    circle(ctx, 478, top + 20, 7, "#fff3cf");
    // A book left open on the lower berth, a teddy on the upper.
    if (top === 266) {
      poly(ctx, [[522, top + 52], [544, top + 46], [544, top + 62], [522, top + 66]], "#ffffff");
      poly(ctx, [[566, top + 52], [544, top + 46], [544, top + 62], [566, top + 66]], "#f7ecd2");
      line(ctx, 544, top + 46, 544, top + 62, "#c9a45c", 2.4);
    } else {
      circle(ctx, 536, top + 34, 13, "#a97a4a"); // teddy head
      circle(ctx, 525, top + 23, 6, "#a97a4a");
      circle(ctx, 547, top + 23, 6, "#a97a4a");
      ellipse(ctx, 536, top + 52, 13, 11, "#b98a56");
      circle(ctx, 531, top + 33, 2, "#241a0f");
      circle(ctx, 541, top + 33, 2, "#241a0f");
    }
  }
  // Ladder and brass rails.
  for (const x of [462, 492]) line(ctx, x, 244, x, 392, "#c9a45c", 5);
  for (let y = 262; y < 392; y += 26) line(ctx, 462, y, 492, y, "#c9a45c", 4.4);
  line(ctx, 446, 254, 604, 254, "#c9a45c", 5);
  // The carriage owl on the top post: awake, then fast asleep.
  line(ctx, 548, 128, 548, 112, "#5a3d1e", 6);
  ellipse(ctx, 548, 88, 21, 26, "#7a5a34");
  ellipse(ctx, 548, 96, 13, 17, "#e4d3ae");
  poly(ctx, [[530, 70], [536, 54], [544, 68]], "#7a5a34");
  poly(ctx, [[566, 70], [560, 54], [552, 68]], "#7a5a34");
  circle(ctx, 540, 80, 8.5, "#f7ecd2");
  circle(ctx, 556, 80, 8.5, "#f7ecd2");
  if (changed.has("owl")) {
    ctx.strokeStyle = "#241a0f"; ctx.lineWidth = 2.8; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(540, 78, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(556, 78, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    text(ctx, "z", 574, 62, 17, "#cfd8ff");
    text(ctx, "z", 586, 48, 13, "#cfd8ff");
  } else {
    circle(ctx, 540, 80, 4, "#241a0f");
    circle(ctx, 556, 80, 4, "#241a0f");
    circle(ctx, 541.5, 78.5, 1.4, "#ffffff");
    circle(ctx, 557.5, 78.5, 1.4, "#ffffff");
  }
  poly(ctx, [[543, 88], [553, 88], [548, 95]], "#f2a541");
  ellipse(ctx, 528, 90, 7, 16, "#6b4a24");
  ellipse(ctx, 568, 90, 7, 16, "#6b4a24");
}

function drawDeskAndTelescope(ctx, changed) {
  // Writing desk, bottom left.
  fillRR(ctx, 36, 466, 238, 14, 5, "#5a3d1e");
  fillRR(ctx, 42, 480, 226, 50, 5, "#4c3315");
  ctx.strokeStyle = "rgba(201,164,92,.45)"; ctx.lineWidth = 2.2;
  rr(ctx, 52, 488, 56, 34, 5); ctx.stroke();
  rr(ctx, 216, 488, 42, 34, 5); ctx.stroke();
  for (const x of [48, 248]) fillRR(ctx, x, 480, 13, 52, 4, "#3c2a16");
  fillRR(ctx, 120, 480, 84, 34, 5, "#6b4a24");
  circle(ctx, 162, 497, 5, "#ffd98a");
  // Globe on a stand; its continents change colour.
  line(ctx, 92, 466, 92, 452, "#c9a45c", 6);
  ellipse(ctx, 92, 468, 26, 6, "#5a3d1e");
  circle(ctx, 92, 420, 33, "#3e6fb0");
  const land = changed.has("globe") ? "#e8843c" : "#3e7d46";
  ellipse(ctx, 78, 406, 15, 10, land);
  ellipse(ctx, 104, 428, 13, 9, land);
  ellipse(ctx, 84, 440, 9, 6, land);
  ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.ellipse(92, 420, 33, 12, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(92, 420, 14, 33, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "#c9a45c"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(92, 420, 38, -0.4, 2.2); ctx.stroke();
  // Hourglass: the sand has run through in the changed picture.
  fillRR(ctx, 150, 416, 36, 8, 3, "#5a3d1e");
  fillRR(ctx, 150, 460, 36, 8, 3, "#5a3d1e");
  poly(ctx, [[154, 424], [182, 424], [170, 442], [166, 442]], "rgba(200,225,240,.5)");
  poly(ctx, [[166, 444], [170, 444], [182, 460], [154, 460]], "rgba(200,225,240,.5)");
  if (changed.has("hourglass")) {
    poly(ctx, [[158, 426], [178, 426], [170, 440], [166, 440]], "#f2c14e");
    poly(ctx, [[163, 456], [173, 456], [176, 460], [160, 460]], "#f2c14e");
  } else {
    poly(ctx, [[162, 434], [174, 434], [170, 442], [166, 442]], "#f2c14e");
    poly(ctx, [[160, 450], [176, 450], [182, 460], [154, 460]], "#f2c14e");
    line(ctx, 168, 442, 168, 452, "#f2c14e", 2.4);
  }
  // Stack of star atlases and a mug of cocoa that changes colour.
  fillRR(ctx, 196, 450, 54, 15, 3, "#33503e");
  fillRR(ctx, 200, 436, 48, 15, 3, "#8e3b34");
  fillRR(ctx, 204, 423, 42, 14, 3, "#3e6fb0");
  for (const y of [430, 443, 457]) fillRR(ctx, 202, y, 20, 4, 2, "#ffd98a");
  const mug = changed.has("mug") ? "#3e6fb0" : "#b3392e";
  fillRR(ctx, 258, 444, 24, 22, 4, mug);
  ctx.strokeStyle = mug; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(286, 455, 8, -1.2, 1.2); ctx.stroke();
  ellipse(ctx, 270, 445, 12, 4, "#6b3a1e");
  ctx.strokeStyle = "rgba(220,220,235,.7)"; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(266, 438); ctx.quadraticCurveTo(262, 428, 267, 420);
  ctx.stroke();
  // Brass telescope on a tripod, aimed at the window.
  const tube = changed.has("telescope") ? "#6b4a8a" : "#3e7d7a";
  line(ctx, 330, 428, 292, 522, "#5a3d1e", 8);
  line(ctx, 330, 428, 372, 522, "#5a3d1e", 8);
  line(ctx, 330, 428, 332, 524, "#4c3315", 7);
  circle(ctx, 330, 424, 11, "#c9a45c");
  ctx.save();
  ctx.translate(330, 424);
  ctx.rotate(-0.62);
  fillRR(ctx, -104, -17, 150, 34, 15, tube);
  fillRR(ctx, -104, -17, 34, 34, 15, "#c9a45c");
  fillRR(ctx, -46, -19, 14, 38, 5, "#c9a45c");
  fillRR(ctx, 8, -19, 14, 38, 5, "#c9a45c");
  fillRR(ctx, 42, -12, 34, 24, 9, "#2c2114");
  circle(ctx, -102, 0, 13, "#a8cdea");
  circle(ctx, -106, -4, 5, "#ffffff");
  ctx.restore();
  // A stool beside the telescope.
  ellipse(ctx, 398, 478, 30, 10, "#8e3b34");
  for (const dx of [-20, 0, 20]) line(ctx, 398 + dx, 484, 398 + dx * 1.25, 526, "#5a3d1e", 6);
}

function drawFloorThings(ctx, changed) {
  // Round rug; its medallion changes colour.
  ellipse(ctx, 316, 512, 118, 26, "#5a2e4a");
  ellipse(ctx, 316, 512, 96, 20, "#6b3a5a");
  ellipse(ctx, 316, 512, 52, 13, changed.has("rug") ? "#3fb8a6" : "#c9a45c");
  ellipse(ctx, 316, 512, 26, 7, "#5a2e4a");
  sparkle(ctx, 316, 512, 7, "#ffd98a");
  // Travelling trunk, bottom right; a new sticker appears on it.
  fillRR(ctx, 452, 442, 142, 76, 12, "#6b4a24");
  ctx.strokeStyle = "#3c2a16"; ctx.lineWidth = 4;
  rr(ctx, 452, 442, 142, 76, 12); ctx.stroke();
  fillRR(ctx, 452, 442, 142, 22, 11, "#7d5830");
  for (const x of [478, 552]) fillRR(ctx, x, 442, 13, 76, 3, "#3c2a16");
  fillRR(ctx, 510, 470, 26, 24, 5, "#c9a45c");
  circle(ctx, 523, 480, 5, "#241a2e");
  fillRR(ctx, 492, 492, 42, 20, 3, "#f7ecd2");
  text(ctx, "BELLMERE", 513, 502, 8, "#5a4322");
  if (changed.has("trunk")) {
    circle(ctx, 574, 486, 14, "#3fb8a6");
    sparkle(ctx, 574, 486, 8, "#ffffff");
    text(ctx, "★", 574, 487, 13, "#ffffff");
  }
  // Slippers by the berths: a pair, then just one.
  const slipper = (x, y, flip) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -1 : 1, 1);
    ellipse(ctx, 0, 0, 24, 9, "#8e3b34");
    ellipse(ctx, 12, -4, 13, 8, "#a34a3c");
    circle(ctx, 20, -8, 6, "#f3e9d2");
    ctx.restore();
  };
  slipper(404, 516, false);
  if (!changed.has("slipper")) slipper(452, 526, true);
}

export function drawObservatoryScene(ctx, changed) {
  drawRoom(ctx);
  drawWindow(ctx, changed);
  drawChartAndShelf(ctx, changed);
  drawBunks(ctx, changed);
  drawFloorThings(ctx, changed);
  drawDeskAndTelescope(ctx, changed);
}
