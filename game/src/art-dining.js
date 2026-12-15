// Carriage 2 — The Dining Car.
// The changed picture carries all twelve differences in `changed`.
import { W, H, rr, fillRR, circle, ellipse, line, poly, text, vgrad, glow, starField, sparkle, drawCat, drawLantern, drawClock, drawPlant } from "./draw-helpers.js";

function drawRoom(ctx) {
  // Cream-and-teal panelled walls over a chequered floor.
  ctx.fillStyle = vgrad(ctx, 0, 392, [[0, "#e9dcc0"], [0.7, "#dcc9a4"], [1, "#cbb489"]]);
  ctx.fillRect(0, 0, W, 392);
  fillRR(ctx, 0, 0, W, 26, 0, "#5a3d1e");
  fillRR(ctx, 0, 26, W, 6, 0, "#c9a45c");
  fillRR(ctx, 0, 330, W, 62, 0, "#33503e");
  fillRR(ctx, 0, 330, W, 7, 0, "#c9a45c");
  for (let x = 26; x < W; x += 64) {
    ctx.strokeStyle = "rgba(90,61,30,.35)"; ctx.lineWidth = 2.4;
    rr(ctx, x, 342, 48, 40, 5); ctx.stroke();
  }
  // Chequered floor in perspective.
  ctx.fillStyle = "#4c3e34";
  ctx.fillRect(0, 392, W, 148);
  for (let row = 0; row < 4; row++) {
    const y = 392 + row * 37;
    for (let col = 0; col < 10; col++) {
      if ((row + col) % 2 === 0) {
        ctx.fillStyle = row % 2 ? "#e4d3ae" : "#d8c49a";
        const skew = (col - 5) * row * 3;
        poly(ctx, [[col * 62 + skew, y], [(col + 1) * 62 + skew, y],
          [(col + 1) * 62 + (col - 4) * (row + 1) * 3, y + 37], [col * 62 + (col - 5) * (row + 1) * 3, y + 37]], ctx.fillStyle);
      }
    }
  }
  // A long runner rug between the tables.
  poly(ctx, [[238, 540], [382, 540], [356, 404], [264, 404]], "#8e3b34");
  poly(ctx, [[254, 540], [366, 540], [346, 416], [274, 416]], "#a34a3c");
  for (let y = 432; y < 536; y += 26) {
    const t = (y - 404) / 136;
    line(ctx, 264 - 26 * t + 16, y, 356 + 26 * t - 16, y, "#c9a45c", 2.4);
  }
}

function drawWindow(ctx, x, kind, changed) {
  const w = 142, y = 74, h = 196;
  // Night landscape rushing past.
  ctx.save();
  rr(ctx, x, y, w, h, 16); ctx.clip();
  ctx.fillStyle = vgrad(ctx, y, y + h, [[0, "#232a52"], [0.6, "#4a4470"], [1, "#7a5a6e"]]);
  ctx.fillRect(x, y, w, h);
  starField(ctx, x, 26, x + 6, y + 6, x + w - 6, y + 110);
  if (kind === "left") {
    // Moon, then a low sun.
    if (changed.has("windowMoon")) {
      glow(ctx, x + 66, y + 52, 56, "rgba(255,190,90,.6)");
      circle(ctx, x + 66, y + 52, 24, "#f6b73c");
    } else {
      glow(ctx, x + 66, y + 52, 52, "rgba(255,236,180,.5)");
      circle(ctx, x + 66, y + 52, 23, "#f7e3ac");
      circle(ctx, x + 80, y + 43, 20, "#3a3560");
    }
  }
  if (kind === "centre") sparkle(ctx, x + 40, y + 44, 9);
  if (kind === "right") sparkle(ctx, x + 104, y + 40, 8);
  poly(ctx, [[x, y + 150], [x + 44, y + 108], [x + 92, y + 140], [x + w, y + 112], [x + w, y + h], [x, y + h]], "#2e3a5c");
  poly(ctx, [[x, y + 176], [x + 60, y + 142], [x + w, y + 170], [x + w, y + h], [x, y + h]], "#24304a");
  // Pine trees silhouetted on the hill.
  for (const [tx, ts] of [[26, 1], [58, 0.75], [112, 0.9]]) {
    poly(ctx, [[x + tx - 11 * ts, y + 168], [x + tx + 11 * ts, y + 168], [x + tx, y + 168 - 42 * ts]], "#1c2740");
    poly(ctx, [[x + tx - 8 * ts, y + 146], [x + tx + 8 * ts, y + 146], [x + tx, y + 146 - 34 * ts]], "#22304e");
  }
  if (kind === "right" && changed.has("cottage")) {
    // A lit cottage appears in the right-hand window.
    fillRR(ctx, x + 78, y + 118, 46, 36, 3, "#3c2f4a");
    poly(ctx, [[x + 72, y + 120], [x + 101, y + 96], [x + 130, y + 120]], "#241a2e");
    fillRR(ctx, x + 88, y + 130, 12, 13, 2, "#ffd98a");
    fillRR(ctx, x + 108, y + 130, 12, 13, 2, "#ffd98a");
    glow(ctx, x + 101, y + 134, 34, "rgba(255,210,120,.45)");
  }
  // Telegraph poles streaking past.
  line(ctx, x + 18, y + 196, x + 18, y + 118, "rgba(20,16,34,.8)", 5);
  line(ctx, x + 4, y + 128, x + 32, y + 128, "rgba(20,16,34,.8)", 4);
  ctx.restore();
  // Brass frame, sill and curtains.
  ctx.strokeStyle = "#5a3d1e"; ctx.lineWidth = 8;
  rr(ctx, x, y, w, h, 16); ctx.stroke();
  ctx.strokeStyle = "#c9a45c"; ctx.lineWidth = 2.4;
  rr(ctx, x + 5, y + 5, w - 10, h - 10, 12); ctx.stroke();
  line(ctx, x + w / 2, y + 4, x + w / 2, y + h - 4, "#5a3d1e", 5);
  fillRR(ctx, x - 8, y + h + 2, w + 16, 10, 4, "#5a3d1e");
  const curtain = kind === "centre" && changed.has("curtain") ? "#3e7d46" : "#8e3b34";
  for (const side of [0, 1]) {
    const cx = side ? x + w - 4 : x + 4;
    const dir = side ? -1 : 1;
    poly(ctx, [[cx, y + 2], [cx + dir * 30, y + 2], [cx + dir * 16, y + 96], [cx + dir * 26, y + h - 6], [cx, y + h - 6]], curtain);
    line(ctx, cx + dir * 12, y + 8, cx + dir * 10, y + h - 14, "rgba(0,0,0,.28)", 3);
    circle(ctx, cx + dir * 15, y + 104, 5, "#c9a45c"); // tie-back
  }
  fillRR(ctx, x - 6, y - 12, w + 12, 13, 6, "#5a3d1e");
  for (let bx = x + 4; bx < x + w; bx += 18) circle(ctx, bx, y - 5, 3.4, "#c9a45c");
}

function drawTopShelf(ctx, changed) {
  // Luggage rack along the ceiling with hats and a hatbox.
  line(ctx, 24, 58, 596, 58, "#5a3d1e", 6);
  for (let x = 36; x < 596; x += 34) line(ctx, x, 58, x, 44, "#8a6a3a", 3);
  // Clock above the centre window: half past six, then ten to seven.
  if (changed.has("clock")) drawClock(ctx, 310, 40, 21, (6.83 / 12) * Math.PI * 2, (50 / 60) * Math.PI * 2);
  else drawClock(ctx, 310, 40, 21, (6.5 / 12) * Math.PI * 2, (30 / 60) * Math.PI * 2);
  // Hats: the bowler changes colour.
  ellipse(ctx, 96, 50, 34, 8, "#3c2a4a");
  ctx.fillStyle = "#4a3560";
  ctx.beginPath(); ctx.arc(96, 50, 20, Math.PI, 0); ctx.fill();
  fillRR(ctx, 76, 42, 40, 8, 3, "#c9a45c");
  const bowler = changed.has("hat") ? "#b3392e" : "#2e4a6b";
  ellipse(ctx, 486, 50, 36, 8, bowler);
  ctx.fillStyle = bowler;
  ctx.beginPath(); ctx.arc(486, 50, 21, Math.PI, 0); ctx.fill();
  fillRR(ctx, 465, 42, 42, 8, 3, "#241a2e");
  // Hatbox and a small case.
  fillRR(ctx, 150, 22, 52, 36, 8, "#a34a6e");
  fillRR(ctx, 150, 36, 52, 7, 3, "#f3e9d2");
  fillRR(ctx, 408, 28, 56, 30, 6, "#7a5a34");
  fillRR(ctx, 430, 28, 9, 30, 2, "#3c2a16");
  // Hanging lamps between the windows; one glass turns rose.
  drawLantern(ctx, 212, 96, 0.95, changed.has("lamp") ? "#f28bb4" : "#f6b73c", true);
  drawLantern(ctx, 408, 96, 0.95, "#f6b73c", true);
}

function drawMenuAndShelf(ctx, changed) {
  // Menu board under the left window: soup becomes stew.
  fillRR(ctx, 52, 288, 112, 88, 6, "#24352b");
  ctx.strokeStyle = "#5a3d1e"; ctx.lineWidth = 5;
  rr(ctx, 52, 288, 112, 88, 6); ctx.stroke();
  text(ctx, "MENU", 108, 304, 16, "#ffd98a");
  line(ctx, 66, 316, 150, 316, "#c9a45c", 2);
  text(ctx, changed.has("menu") ? "STEW  4d" : "SOUP  4d", 108, 330, 14.5, "#f3e9d2");
  text(ctx, "TROUT  9d", 108, 350, 14.5, "#f3e9d2");
  text(ctx, "PUDDING  6d", 108, 368, 14.5, "#f3e9d2");
  // Bottle shelf under the centre window.
  fillRR(ctx, 238, 352, 144, 9, 4, "#5a3d1e");
  const bottles = ["#3e7d46", "#8e3b34", "#c98a2e", "#3e6fb0", "#6b4a8a", "#3fb8a6"];
  bottles.forEach((colour, i) => {
    const x = 252 + i * 23;
    fillRR(ctx, x, 318, 15, 34, 4, colour);
    fillRR(ctx, x + 4, 306, 7, 14, 2, colour);
    fillRR(ctx, x + 2, 330, 11, 12, 2, "#f7ecd2");
  });
  // Framed picture under the right window.
  fillRR(ctx, 470, 290, 96, 72, 5, "#7fb2d9");
  ctx.strokeStyle = "#c9a45c"; ctx.lineWidth = 5;
  rr(ctx, 470, 290, 96, 72, 5); ctx.stroke();
  circle(ctx, 496, 314, 13, "#f6b73c");
  poly(ctx, [[470, 362], [508, 326], [538, 348], [566, 330], [566, 362]], "#33503e");
  poly(ctx, [[500, 334], [508, 326], [516, 334]], "#ffffff");
  // Windowsill plant between left and centre windows; blooms vanish.
  drawPlant(ctx, 212, 262, 0.95, "#f28bb4", !changed.has("plant"));
}

function drawTable(ctx, cx, side, changed) {
  // Chair backs in the foreground.
  for (const dx of [-86, 62]) {
    fillRR(ctx, cx + dx, 452, 52, 74, 12, "#5a3d1e");
    fillRR(ctx, cx + dx + 8, 462, 36, 44, 9, "#8e3b34");
    circle(ctx, cx + dx + 26, 452, 7, "#c9a45c");
  }
  // Pedestal and white cloth.
  poly(ctx, [[cx - 12, 448], [cx + 12, 448], [cx + 30, 522], [cx - 30, 522]], "#3c2a16");
  ellipse(ctx, cx, 526, 52, 10, "#2c2114");
  poly(ctx, [[cx - 118, 420], [cx + 118, 420], [cx + 96, 478], [cx - 96, 478]], "#f7f1de");
  ellipse(ctx, cx, 420, 118, 30, "#fffaf0");
  ctx.strokeStyle = "#d8c49a"; ctx.lineWidth = 2.4;
  for (const dx of [-70, -35, 0, 35, 70]) line(ctx, cx + dx, 446, cx + dx * 0.82, 474, "#e2d2ac", 2.4);
  ellipse(ctx, cx, 420, 118, 30, "rgba(0,0,0,0)");
  ctx.strokeStyle = "#c9a45c"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(cx, 420, 118, 30, 0, 0, Math.PI * 2); ctx.stroke();
  // Place settings: plates, cups with steam, cutlery, napkins.
  for (const dx of [-64, 64]) {
    ellipse(ctx, cx + dx, 434, 27, 11, "#e8e2d2");
    ellipse(ctx, cx + dx, 432, 19, 8, "#ffffff");
    circle(ctx, cx + dx - 6, 431, 5, "#e8a13c");
    circle(ctx, cx + dx + 7, 433, 4.4, "#7fb069");
    fillRR(ctx, cx + dx + 30, 420, 17, 13, 3, "#ffffff");
    ellipse(ctx, cx + dx + 38, 420, 8.5, 3.4, "#6b3a1e");
    ctx.strokeStyle = "rgba(120,120,140,.65)"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx + dx + 36, 414);
    ctx.quadraticCurveTo(cx + dx + 32, 404, cx + dx + 37, 396);
    ctx.stroke();
    line(ctx, cx + dx - 34, 426, cx + dx - 34, 442, "#b8bcc8", 3);
    poly(ctx, [[cx + dx - 46, 442], [cx + dx - 30, 442], [cx + dx - 38, 424]], "#3e6fb0");
  }
  if (side === "left") {
    // The teapot changes colour.
    const pot = changed.has("teapot") ? "#3fb8a6" : "#b3392e";
    ellipse(ctx, cx - 8, 398, 30, 23, pot);
    poly(ctx, [[cx - 36, 392], [cx - 54, 380], [cx - 50, 398], [cx - 34, 404]], pot); // spout
    ctx.strokeStyle = pot; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(cx + 28, 398, 14, -1.2, 1.2); ctx.stroke(); // handle
    ellipse(ctx, cx - 8, 378, 14, 6, pot);
    circle(ctx, cx - 8, 372, 5, "#c9a45c");
    ellipse(ctx, cx - 8, 388, 30, 7, "rgba(255,255,255,.28)");
    // Sugar bowl and a small vase.
    ellipse(ctx, cx + 44, 408, 15, 11, "#f7ecd2");
    circle(ctx, cx + 44, 398, 5, "#c9a45c");
    poly(ctx, [[cx - 62, 414], [cx - 54, 414], [cx - 56, 392], [cx - 60, 392]], "#3e6fb0");
    circle(ctx, cx - 58, 386, 7, "#f28bb4");
    circle(ctx, cx - 58, 386, 2.6, "#fff3cf");
  } else {
    // Cake stand: three slices, then two.
    line(ctx, cx + 30, 420, cx + 30, 398, "#b8bcc8", 6);
    ellipse(ctx, cx + 30, 398, 44, 10, "#e8e2d2");
    ellipse(ctx, cx + 30, 422, 24, 6, "#b8bcc8");
    const slices = changed.has("cake") ? 2 : 3;
    for (let i = 0; i < slices; i++) {
      const x = cx + 2 + i * 27;
      poly(ctx, [[x, 396], [x + 24, 396], [x + 12, 372]], "#f2c14e");
      poly(ctx, [[x, 396], [x + 24, 396], [x + 20, 386], [x + 4, 386]], "#8a5a34");
      circle(ctx, x + 12, 374, 5, "#b3392e");
    }
    // The wine bottle is taken away.
    if (!changed.has("bottle")) {
      fillRR(ctx, cx - 66, 372, 20, 46, 6, "#2e5a3a");
      fillRR(ctx, cx - 61, 352, 10, 24, 3, "#2e5a3a");
      fillRR(ctx, cx - 62, 346, 12, 9, 2, "#c9a45c");
      fillRR(ctx, cx - 63, 388, 14, 18, 2, "#f7ecd2");
      text(ctx, "1897", cx - 56, 397, 8, "#5a4322");
    }
    // Two glasses.
    for (const dx of [-34, 78]) {
      poly(ctx, [[cx + dx - 9, 388], [cx + dx + 9, 388], [cx + dx + 4, 406], [cx + dx - 4, 406]], "rgba(190,220,235,.75)");
      ellipse(ctx, cx + dx, 394, 7, 4, "#8e2f3c");
      line(ctx, cx + dx, 406, cx + dx, 418, "#b8bcc8", 3);
      ellipse(ctx, cx + dx, 419, 9, 3, "#b8bcc8");
    }
  }
}

export function drawDiningScene(ctx, changed) {
  drawRoom(ctx);
  drawWindow(ctx, 38, "left", changed);
  drawWindow(ctx, 239, "centre", changed);
  drawWindow(ctx, 440, "right", changed);
  drawTopShelf(ctx, changed);
  drawMenuAndShelf(ctx, changed);
  drawTable(ctx, 152, "left", changed);
  drawTable(ctx, 468, "right", changed);
  // The railway cat under the runner's end — gone in the changed picture.
  if (!changed.has("cat")) drawCat(ctx, 310, 500, 1.05, "#4a4a5a", true);
}
