// The Night Train to Bellmere — game state, input and rendering.
// Two pictures side by side; click a difference in either one to ring it
// in both. Three carriages, 36 differences, a ticking departure clock.
import { LEVELS, TOTAL_DIFFERENCES } from "./levels.js";
import { W, H } from "./draw-helpers.js";
import { soundFound, soundWrong, soundHint, soundWhistle, soundWin, toggleMute } from "./audio.js";

const canvasA = document.getElementById("canvasA");
const canvasB = document.getElementById("canvasB");
const ctxA = canvasA.getContext("2d");
const ctxB = canvasB.getContext("2d");
const baseA = document.createElement("canvas");
const baseB = document.createElement("canvas");
baseA.width = baseB.width = W;
baseA.height = baseB.height = H;

const el = (id) => document.getElementById(id);
const ui = {
  sub: el("levelSub"), left: el("leftBig"), clock: el("clock"), fill: el("timerFill"),
  score: el("score"), streakPill: el("streakPill"), streak: el("streak"),
  hint: el("hintBtn"), pause: el("pauseBtn"), restart: el("restartBtn"),
  panelB: el("panelBTitle"), found: el("foundLine"), nav: el("levelNav"),
  overlay: el("overlay"), ovKicker: el("ovKicker"), ovTitle: el("ovTitle"),
  ovBody: el("ovBody"), ovGold: el("ovGold"),
  ovPrimary: el("ovPrimary"), ovSecondary: el("ovSecondary"),
  status: el("status"),
};

const state = {
  level: 0,
  found: new Set(),
  doneLevels: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  hints: 3,
  secondsLeft: LEVELS[0].seconds,
  playing: false,
  paused: false,
  over: false,
  hintId: null,
  hintUntil: 0,
  wrongMarks: [], // {x, y, side, until}
  lens: { x: W / 2, y: H / 2, show: false },
  hover: null, // {x, y, side}
  magnifier: false,
  shotMode: false,
};

function level() { return LEVELS[state.level]; }
function remaining() { return level().diffs.length - state.found.size; }

function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

function announce(message) { ui.status.textContent = message; }

// ---------- rendering ----------

function paintBases() {
  level().draw(baseA.getContext("2d"), new Set());
  level().draw(baseB.getContext("2d"), new Set(level().diffs.map((d) => d.id)));
}

function drawRing(ctx, x, y, r, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.85)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, r + width / 2 + 1.5, 0, Math.PI * 2);
  ctx.stroke();
}

function drawCheckBadge(ctx, x, y, r) {
  const bx = x + r * 0.72;
  const by = y - r * 0.72;
  ctx.fillStyle = "#3e9d4e";
  ctx.beginPath();
  ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(bx - 6, by);
  ctx.lineTo(bx - 1.5, by + 5);
  ctx.lineTo(bx + 7, by - 5);
  ctx.stroke();
}

function drawPanel(ctx, base, side, now) {
  ctx.drawImage(base, 0, 0);
  // Rings on every difference found, in both pictures.
  for (const diff of level().diffs) {
    if (!state.found.has(diff.id)) continue;
    drawRing(ctx, diff.x, diff.y, diff.r, "#ffd23c", 5.5);
    drawCheckBadge(ctx, diff.x, diff.y, diff.r);
  }
  // A hint pulses a dashed ring around one unfound difference.
  if (state.hintId && now < state.hintUntil) {
    const diff = level().diffs.find((d) => d.id === state.hintId);
    if (diff && !state.found.has(diff.id)) {
      const pulse = diff.r + 10 + Math.sin(now / 160) * 6;
      ctx.strokeStyle = "#7fd0ff";
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]);
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // Wrong clicks leave a brief red cross where they landed.
  for (const mark of state.wrongMarks) {
    if (mark.side !== side || now > mark.until) continue;
    ctx.strokeStyle = "#e2574c";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(mark.x - 15, mark.y - 15); ctx.lineTo(mark.x + 15, mark.y + 15);
    ctx.moveTo(mark.x + 15, mark.y - 15); ctx.lineTo(mark.x - 15, mark.y + 15);
    ctx.stroke();
    drawRing(ctx, mark.x, mark.y, 24, "rgba(226,87,76,.8)", 3.5);
  }
  // The brass keyboard lens, mirrored in both pictures.
  if (state.lens.show && state.playing && !state.paused) {
    const { x, y } = state.lens;
    drawRing(ctx, x, y, 30, "#ffd98a", 3.5);
    ctx.strokeStyle = "rgba(255,217,138,.9)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x - 42, y); ctx.lineTo(x - 14, y);
    ctx.moveTo(x + 14, y); ctx.lineTo(x + 42, y);
    ctx.moveTo(x, y - 42); ctx.lineTo(x, y - 14);
    ctx.moveTo(x, y + 14); ctx.lineTo(x, y + 42);
    ctx.stroke();
    ctx.fillStyle = "#ffd98a";
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Magnifier: a 2x lens following the pointer on its own picture.
  if (state.magnifier && state.hover && state.hover.side === side && state.playing) {
    const { x, y } = state.hover;
    const r = 86;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(base, x - r / 2, y - r / 2, r, r, x - r, y - r, r * 2, r * 2);
    for (const diff of level().diffs) {
      if (!state.found.has(diff.id)) continue;
      drawRing(ctx, x + (diff.x - x) * 2, y + (diff.y - y) * 2, diff.r * 2, "#ffd23c", 6);
    }
    ctx.restore();
    drawRing(ctx, x, y, r, "#c9a45c", 6);
    ctx.strokeStyle = "#5a3d1e";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x + r * 0.72, y + r * 0.72);
    ctx.lineTo(x + r * 1.12, y + r * 1.12);
    ctx.stroke();
  }
}

function render(now) {
  drawPanel(ctxA, baseA, "A", now || performance.now());
  drawPanel(ctxB, baseB, "B", now || performance.now());
}

function refreshHud() {
  ui.sub.textContent = level().sub;
  ui.left.textContent = String(remaining());
  ui.panelB.textContent = "WITH " + level().diffs.length + " DIFFERENCES";
  ui.clock.textContent = formatClock(state.secondsLeft);
  ui.fill.style.width = Math.max(0, Math.min(100, (state.secondsLeft / level().seconds) * 100)) + "%";
  ui.score.textContent = String(state.score);
  ui.streakPill.hidden = state.streak < 2;
  ui.streak.textContent = "×" + state.streak;
  ui.hint.textContent = "Hint (" + state.hints + ")";
  ui.hint.disabled = state.hints <= 0 || !state.playing || state.paused || state.over;
  ui.pause.textContent = state.paused ? "Resume" : "Pause";
  const foundTexts = level().diffs.filter((d) => state.found.has(d.id)).map((d) => d.found);
  ui.found.innerHTML = foundTexts.length
    ? "Found so far: <b>" + foundTexts.join(" · ") + "</b>"
    : "Found so far: <b>nothing yet — the conductor is still whistling.</b>";
  [...ui.nav.children].forEach((btn, i) => {
    btn.classList.toggle("active", i === state.level);
    btn.classList.toggle("done", state.doneLevels.has(i));
    btn.textContent = (i + 1) + ". " + LEVELS[i].name + (state.doneLevels.has(i) ? " ✓" : "");
  });
}

// ---------- flow ----------

function showOverlay(kicker, title, body, gold, primary, secondary) {
  ui.ovKicker.textContent = kicker;
  ui.ovTitle.textContent = title;
  ui.ovBody.innerHTML = body;
  ui.ovGold.textContent = gold || "";
  ui.ovPrimary.textContent = primary;
  ui.ovSecondary.hidden = !secondary;
  if (secondary) ui.ovSecondary.textContent = secondary;
  ui.overlay.classList.add("show");
}

function hideOverlay() { ui.overlay.classList.remove("show"); }

function startLevel(index, keepScore) {
  state.level = index;
  state.found = new Set();
  state.hints = 3;
  state.streak = 0;
  state.secondsLeft = level().seconds;
  state.playing = true;
  state.paused = false;
  state.over = false;
  state.hintId = null;
  state.wrongMarks = [];
  if (!keepScore) state.score = 0;
  paintBases();
  hideOverlay();
  refreshHud();
  render();
  announce(level().name + ": find " + level().diffs.length + " differences.");
}

function winLevel() {
  state.over = true;
  state.playing = false;
  state.doneLevels.add(state.level);
  const bonus = Math.ceil(state.secondsLeft) * 5;
  state.score += bonus;
  soundWin();
  const last = state.level === LEVELS.length - 1;
  const totalFound = LEVELS.reduce((sum, l, i) => sum + (state.doneLevels.has(i) ? l.diffs.length : 0), 0);
  if (last) {
    showOverlay("BELLMERE · END OF THE LINE", "You found every one!",
      "All three carriages searched, " + TOTAL_DIFFERENCES + " differences rung, and the train rolls into Bellmere right on time. Time bonus <b>+" + bonus + "</b>.",
      "Final score " + state.score + " · best streak ×" + state.bestStreak,
      "Ride again from the platform", "Replay this carriage");
  } else {
    showOverlay("CARRIAGE CLEARED", level().name + " — solved!",
      "Every difference rung with " + formatClock(state.secondsLeft) + " to spare. Time bonus <b>+" + bonus + "</b>. The conductor punches your ticket and waves you through.",
      "Score " + state.score + " · " + totalFound + " of " + TOTAL_DIFFERENCES + " differences so far",
      "Next carriage: " + LEVELS[state.level + 1].name, "Replay this carriage");
  }
  refreshHud();
  render();
}

function loseLevel() {
  state.over = true;
  state.playing = false;
  soundWrong();
  showOverlay("THE WHISTLE BLOWS", "The train is leaving!",
    "Time ran out with <b>" + remaining() + " difference" + (remaining() === 1 ? "" : "s") + "</b> still hiding in " + level().name + ". The conductor holds the door — one more try?",
    "Score " + state.score,
    "Try this carriage again", null);
  refreshHud();
  render();
}

function togglePause() {
  if (!state.playing || state.over) return;
  state.paused = !state.paused;
  if (state.paused) {
    showOverlay("HELD AT THE SIGNAL", "Paused",
      "The train waits, steam curling, while you stretch your eyes. <b>" + remaining() + "</b> differences still hide in " + level().name + ".",
      "", "Resume the search", "Restart carriage");
  } else {
    hideOverlay();
  }
  refreshHud();
  render();
}

// ---------- guessing ----------

function guess(x, y, side) {
  if (!state.playing || state.paused || state.over) return;
  // Nearest unfound difference within its fair radius wins the click.
  let best = null;
  let bestDist = Infinity;
  for (const diff of level().diffs) {
    if (state.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
  }
  if (best) {
    state.found.add(best.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 20;
    state.score += gained;
    if (state.hintId === best.id) state.hintId = null;
    soundFound(state.streak);
    announce("Found: " + best.found + ". " + remaining() + " left.");
    refreshHud();
    render();
    if (remaining() === 0) winLevel();
  } else {
    state.streak = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.wrongMarks.push({ x, y, side, until: performance.now() + 1100 });
    soundWrong();
    announce("Not there — five seconds gone. " + remaining() + " differences left.");
    refreshHud();
    render();
    if (state.secondsLeft <= 0) loseLevel();
  }
}

function useHint() {
  if (!state.playing || state.paused || state.over || state.hints <= 0) return;
  const unfound = level().diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  state.hints -= 1;
  state.secondsLeft = Math.max(0, state.secondsLeft - 10);
  state.score = Math.max(0, state.score - 50);
  state.hintId = unfound[Math.floor(Math.random() * unfound.length)].id;
  state.hintUntil = performance.now() + 3200;
  soundHint();
  announce("Hint: watch the blue dashed ring. Ten seconds spent, " + state.hints + " hints left.");
  refreshHud();
  render();
  if (state.secondsLeft <= 0) loseLevel();
}

// ---------- input ----------

function picturePoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

for (const [canvas, side] of [[canvasA, "A"], [canvasB, "B"]]) {
  canvas.addEventListener("pointerdown", (event) => {
    const p = picturePoint(event, canvas);
    state.lens = { x: p.x, y: p.y, show: false };
    guess(p.x, p.y, side);
  });
  canvas.addEventListener("pointermove", (event) => {
    const p = picturePoint(event, canvas);
    state.hover = { x: p.x, y: p.y, side };
    if (state.magnifier) render();
  });
  canvas.addEventListener("pointerleave", () => {
    state.hover = null;
    if (state.magnifier) render();
  });
}

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 16;
  if (key.startsWith("arrow")) {
    event.preventDefault();
    state.lens.show = true;
    if (key === "arrowleft") state.lens.x = Math.max(0, state.lens.x - step);
    if (key === "arrowright") state.lens.x = Math.min(W, state.lens.x + step);
    if (key === "arrowup") state.lens.y = Math.max(0, state.lens.y - step);
    if (key === "arrowdown") state.lens.y = Math.min(H, state.lens.y + step);
    render();
  } else if (key === "enter" || key === " ") {
    if (document.activeElement === canvasA || document.activeElement === canvasB || state.lens.show) {
      event.preventDefault();
      state.lens.show = true;
      guess(state.lens.x, state.lens.y, "A");
    }
  } else if (key === "h") useHint();
  else if (key === "p") togglePause();
  else if (key === "r") startLevel(state.level, true);
  else if (key === "l") { state.magnifier = !state.magnifier; render(); }
  else if (key === "m") announce(toggleMute() ? "Sound off." : "Sound on.");
  else if (key >= "1" && key <= String(LEVELS.length)) startLevel(Number(key) - 1, true);
});

ui.hint.addEventListener("click", useHint);
ui.pause.addEventListener("click", togglePause);
ui.restart.addEventListener("click", () => startLevel(state.level, true));
ui.ovPrimary.addEventListener("click", () => {
  if (state.paused) { togglePause(); return; }
  if (state.over && remaining() === 0) {
    if (state.level === LEVELS.length - 1) { state.doneLevels.clear(); startLevel(0, false); }
    else startLevel(state.level + 1, true);
    soundWhistle();
    return;
  }
  if (state.over) { startLevel(state.level, true); return; }
  // The opening card.
  state.playing = true;
  hideOverlay();
  soundWhistle();
  refreshHud();
  render();
});
ui.ovSecondary.addEventListener("click", () => startLevel(state.level, true));

LEVELS.forEach((lvl, i) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = (i + 1) + ". " + lvl.name;
  btn.addEventListener("click", () => startLevel(i, true));
  ui.nav.appendChild(btn);
});

// The departure clock.
setInterval(() => {
  if (state.shotMode) return;
  const now = performance.now();
  const animating = (state.hintId && now < state.hintUntil) ||
    state.wrongMarks.some((m) => now < m.until);
  if (state.playing && !state.paused && !state.over) {
    state.secondsLeft -= 0.25;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      refreshHud();
      loseLevel();
      return;
    }
    ui.clock.textContent = formatClock(state.secondsLeft);
    ui.fill.style.width = Math.max(0, (state.secondsLeft / level().seconds) * 100) + "%";
  }
  if (animating) render(now);
}, 250);

// ---------- opening card and screenshot poses ----------

function openingCard() {
  state.playing = false;
  paintBases();
  showOverlay("A THREE-CARRIAGE MYSTERY · 36 DIFFERENCES", "All aboard!",
    "Two pictures hang side by side in every carriage of the night train. They look identical — they never are. Find every difference before the departure clock runs out. A wrong click costs <b>5 seconds</b>; quick finds build a <b>streak</b>.",
    "10 + 12 + 14 differences · the Platform, the Dining Car, the Observatory Car",
    "Begin the journey", null);
  refreshHud();
  render();
}

// Deterministic mid-game poses for the entry screenshots (?shot=1..4):
// real gameplay states, several rings already on, several still hiding.
function shotPose(n) {
  state.shotMode = true;
  const poses = {
    1: { level: 0, found: ["moon", "clock", "cat", "driver"], seconds: 161, score: 460, streak: 3 },
    2: { level: 1, found: ["windowMoon", "menu", "teapot", "cake", "hat"], seconds: 138, score: 1240, streak: 4, hint: "cottage" },
    3: { level: 2, found: ["planet", "owl", "globe", "telescope", "comet", "rug"], seconds: 172, score: 2380, streak: 5 },
    4: { level: 2, found: "all", seconds: 96, score: 3410, streak: 9, win: true },
  };
  const pose = poses[n] || poses[1];
  state.level = pose.level;
  state.found = new Set(pose.found === "all" ? level().diffs.map((d) => d.id) : pose.found);
  state.secondsLeft = pose.seconds;
  state.score = pose.score;
  state.streak = pose.streak;
  state.bestStreak = pose.streak;
  state.hints = pose.hint ? 2 : 3;
  state.playing = true;
  state.paused = false;
  state.over = false;
  if (pose.hint) {
    state.hintId = pose.hint;
    state.hintUntil = performance.now() + 60 * 60 * 1000;
  }
  for (let i = 0; i < pose.level; i++) state.doneLevels.add(i);
  paintBases();
  hideOverlay();
  refreshHud();
  render();
  if (pose.win) {
    state.doneLevels.add(2);
    winLevel();
    state.shotMode = true;
  }
}

const shotParam = new URLSearchParams(location.search).get("shot");
if (shotParam) shotPose(Number(shotParam));
else openingCard();

// A small handle for automated checks: state and the real guess path.
window.__bellmere = { state, LEVELS, guess, startLevel, useHint, remaining };
