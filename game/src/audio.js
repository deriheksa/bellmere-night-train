// Tiny WebAudio chimes, made on the first click so browsers allow them.
// No audio files: every sound is a few oscillators, like a station bell.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, length, type, gain) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain || 0.12, t + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function soundFound(streak) {
  const base = 660 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.22, "sine", 0.14);
  tone(base * 1.5, 0.09, 0.3, "sine", 0.12);
}

export function soundWrong() {
  tone(180, 0, 0.25, "triangle", 0.12);
  tone(140, 0.08, 0.3, "triangle", 0.1);
}

export function soundHint() {
  tone(880, 0, 0.18, "sine", 0.1);
  tone(1174, 0.12, 0.24, "sine", 0.1);
}

export function soundWhistle() {
  // The conductor's two-note departure whistle.
  tone(988, 0, 0.34, "sine", 0.13);
  tone(1318, 0, 0.34, "sine", 0.07);
  tone(988, 0.42, 0.55, "sine", 0.13);
  tone(1318, 0.42, 0.55, "sine", 0.07);
}

export function soundWin() {
  [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.13, 0.42, "sine", 0.13));
  tone(1318, 0.55, 0.7, "sine", 0.12);
}
