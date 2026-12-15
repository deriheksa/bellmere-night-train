// Small canvas drawing helpers shared by the three carriage scenes.
// Every scene is drawn from code (no images), so the left and right
// pictures are the same drawing with a handful of fair changes.

export const W = 620;
export const H = 540;

export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width || 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function text(ctx, str, x, y, size, colour, align, weight) {
  ctx.fillStyle = colour;
  ctx.font = (weight || "bold") + " " + size + "px Georgia, serif";
  ctx.textAlign = align || "center";
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

export function vgrad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}

export function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, "rgba(255,210,120,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// Deterministic pseudo-random from a seed, so stars and speckles sit
// in exactly the same place in both pictures.
export function seeded(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function starField(ctx, seed, count, x0, y0, x1, y1, colour) {
  const rnd = seeded(seed);
  ctx.fillStyle = colour || "#fff6d8";
  for (let i = 0; i < count; i++) {
    const x = x0 + rnd() * (x1 - x0);
    const y = y0 + rnd() * (y1 - y0);
    const r = 1 + rnd() * 1.9;
    ctx.globalAlpha = 0.45 + rnd() * 0.55;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function sparkle(ctx, x, y, r, colour) {
  ctx.strokeStyle = colour || "#fff6d8";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - r, y); ctx.lineTo(x + r, y);
  ctx.moveTo(x, y - r); ctx.lineTo(x, y + r);
  ctx.stroke();
  circle(ctx, x, y, 2, colour || "#fff6d8");
}

// A sitting cat, drawn once and reused wherever the railway cat naps.
export function drawCat(ctx, x, y, s, colour, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale((flip ? -1 : 1) * s, s);
  ctx.fillStyle = colour;
  ctx.beginPath(); // body
  ctx.ellipse(0, 0, 20, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath(); // head
  ctx.arc(15, -14, 11, 0, Math.PI * 2);
  ctx.fill();
  poly(ctx, [[7, -22], [10, -33], [15, -23]], colour); // ears
  poly(ctx, [[16, -23], [22, -32], [24, -21]], colour);
  ctx.strokeStyle = colour; // tail curling round
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-18, 4);
  ctx.quadraticCurveTo(-34, 2, -30, -14);
  ctx.stroke();
  ctx.strokeStyle = "rgba(90,45,15,.55)"; // tabby stripes
  ctx.lineWidth = 3;
  for (const dx of [-10, -2, 6]) {
    ctx.beginPath();
    ctx.moveTo(dx, -13);
    ctx.quadraticCurveTo(dx + 3, -4, dx, 5);
    ctx.stroke();
  }
  circle(ctx, 19, -15, 2.1, "#241a0f"); // eye
  poly(ctx, [[24, -11], [29, -9], [24, -7]], "#c96f7a"); // nose
  ctx.restore();
}

// A hanging railway lantern with a warm glass.
export function drawLantern(ctx, x, y, s, glass, lit) {
  if (lit) glow(ctx, x, y + 16 * s, 52 * s, "rgba(255,205,110,.55)");
  line(ctx, x, y - 34 * s, x, y - 8 * s, "#241a0f", 3 * s);
  poly(ctx, [[x - 15 * s, y - 6 * s], [x + 15 * s, y - 6 * s], [x + 9 * s, y - 18 * s], [x - 9 * s, y - 18 * s]], "#2c2114");
  fillRR(ctx, x - 12 * s, y - 6 * s, 24 * s, 34 * s, 5 * s, glass);
  ctx.strokeStyle = "#2c2114";
  ctx.lineWidth = 3 * s;
  rr(ctx, x - 12 * s, y - 6 * s, 24 * s, 34 * s, 5 * s);
  ctx.stroke();
  line(ctx, x, y - 6 * s, x, y + 28 * s, "#2c2114", 2.4 * s);
  fillRR(ctx, x - 14 * s, y + 28 * s, 28 * s, 6 * s, 3 * s, "#2c2114");
  if (lit) ellipse(ctx, x, y + 12 * s, 5 * s, 9 * s, "#fff3cf");
}

// A round station clock; the hands are the tell.
export function drawClock(ctx, x, y, r, hourAngle, minuteAngle) {
  circle(ctx, x, y, r + 5, "#2c2114");
  circle(ctx, x, y, r, "#f7ecd2");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(ctx, x + Math.sin(a) * (r - 7), y - Math.cos(a) * (r - 7),
      x + Math.sin(a) * (r - 2), y - Math.cos(a) * (r - 2), "#5a4322", i % 3 === 0 ? 3.4 : 2);
  }
  line(ctx, x, y, x + Math.sin(hourAngle) * r * 0.52, y - Math.cos(hourAngle) * r * 0.52, "#2c2114", 5);
  line(ctx, x, y, x + Math.sin(minuteAngle) * r * 0.8, y - Math.cos(minuteAngle) * r * 0.8, "#2c2114", 3.4);
  circle(ctx, x, y, 4, "#b3392e");
}

// A potted plant with round leaves and (optionally) flowers.
export function drawPlant(ctx, x, y, s, flowerColour, flowers) {
  poly(ctx, [[x - 16 * s, y], [x + 16 * s, y], [x + 12 * s, y + 26 * s], [x - 12 * s, y + 26 * s]], "#a34a2e");
  fillRR(ctx, x - 18 * s, y - 6 * s, 36 * s, 9 * s, 3 * s, "#b95a36");
  const leaves = [[-15, -16], [0, -26], [15, -16], [-8, -30], [9, -32], [0, -14]];
  for (const [dx, dy] of leaves) ellipse(ctx, x + dx * s, y + dy * s, 10 * s, 7 * s, "#3e7d46");
  if (flowers) {
    for (const [dx, dy] of [[-14, -24], [4, -36], [16, -22], [-3, -18]]) {
      circle(ctx, x + dx * s, y + dy * s, 5 * s, flowerColour);
      circle(ctx, x + dx * s, y + dy * s, 2 * s, "#fff3cf");
    }
  }
}

// A leather suitcase with straps and a travel label.
export function drawSuitcase(ctx, x, y, w, h, body, strap) {
  fillRR(ctx, x, y, w, h, 8, body);
  ctx.strokeStyle = "rgba(36,26,15,.55)";
  ctx.lineWidth = 3;
  rr(ctx, x, y, w, h, 8);
  ctx.stroke();
  fillRR(ctx, x + w * 0.2, y, 9, h, 2, strap);
  fillRR(ctx, x + w * 0.72, y, 9, h, 2, strap);
  ctx.strokeStyle = "#2c2114";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x + w / 2, y + 2, w * 0.16, Math.PI, 0);
  ctx.stroke();
  fillRR(ctx, x + w * 0.42, y + h * 0.34, w * 0.2, h * 0.3, 3, "#f7ecd2");
  circle(ctx, x + w * 0.52, y + h * 0.49, 4, "#b3392e");
}
