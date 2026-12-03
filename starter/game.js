// Call & Rebound: timing core starter (written by Claude; counted in AI_USE_LOG.md).
// Everything is timed off the audio clock, never off frames or Date.now(), because
// frame timing drifts by tens of ms and the hit windows below are only 50-110 ms.

const canvas = document.getElementById('game');
const g = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;

const BPM = 100;
const BEAT = 60 / BPM;            // seconds per beat
const BAR = BEAT * 4;             // one call or one rebound
const PERFECT = 0.05, GOOD = 0.11; // hit windows in seconds
const LOOKAHEAD = 0.15;           // schedule sounds this far ahead of the clock

// Beat positions inside a bar (0 = first beat, 1.5 = the "and" after beat 2).
const TEST_PATTERNS = [[0], [0, 2], [0, 1, 2, 3], [0, 1.5, 2, 3], [0, 0.5, 1, 3]];

let ctx = null;            // AudioContext, created on the first click (browser autoplay rule)
let offset = 0;            // calibration: player's input lag in seconds
let phraseStart = 0;       // audio-clock time the current call bar starts
let patternIndex = 0;
let notes = [];            // { t, kind: 'call' | 'rebound', scheduled, judged }
let callerHitAt = -9, playerHitAt = -9, playerHeight = 0;
let lastJudgement = '', judgedAt = -9;
let counts = { perfect: 0, good: 0, miss: 0 };

// Placeholder sound: replace with your own recordings via loadSound().
function synthBounce(when, pitch) {
  const osc = ctx.createOscillator(), amp = ctx.createGain();
  osc.frequency.setValueAtTime(pitch, when);
  osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, when + 0.12);
  amp.gain.setValueAtTime(0.5, when);
  amp.gain.exponentialRampToValueAtTime(0.001, when + 0.15);
  osc.connect(amp).connect(ctx.destination);
  osc.start(when); osc.stop(when + 0.16);
}

async function loadSound(url) {
  const res = await fetch(url);
  return ctx.decodeAudioData(await res.arrayBuffer());
}

function playBuffer(buffer, when) {
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.connect(ctx.destination);
  src.start(when);
}

function startPhrase(at) {
  phraseStart = at;
  const pattern = TEST_PATTERNS[patternIndex % TEST_PATTERNS.length];
  notes = [];
  for (const b of pattern) {
    notes.push({ t: at + b * BEAT, kind: 'call', scheduled: false, judged: false });
    notes.push({ t: at + BAR + b * BEAT, kind: 'rebound', scheduled: true, judged: false });
  }
}

function judge(label, now) {
  lastJudgement = label;
  judgedAt = now;
  counts[label.toLowerCase()]++;
}

function onPress() {
  if (!ctx) return;
  const now = ctx.currentTime - offset;
  let best = null;
  for (const n of notes) {
    if (n.kind !== 'rebound' || n.judged) continue;
    if (!best || Math.abs(n.t - now) < Math.abs(best.t - now)) best = n;
  }
  if (!best || Math.abs(best.t - now) > GOOD) return; // stray press: ignored, not punished
  best.judged = true;
  const perfect = Math.abs(best.t - now) <= PERFECT;
  judge(perfect ? 'PERFECT' : 'GOOD', ctx.currentTime);
  playerHitAt = ctx.currentTime;
  playerHeight = perfect ? 1 : 0.55;
  synthBounce(ctx.currentTime, perfect ? 520 : 380);
}

function update() {
  const now = ctx.currentTime;
  for (const n of notes) {
    if (n.kind === 'call' && !n.scheduled && n.t - now < LOOKAHEAD) {
      n.scheduled = true;
      synthBounce(n.t, 440);
    }
    if (n.kind === 'call' && n.scheduled && !n.shown && now >= n.t) {
      n.shown = true;
      callerHitAt = n.t;
    }
    if (n.kind === 'rebound' && !n.judged && now - offset > n.t + GOOD) {
      n.judged = true;
      judge('MISS', now);
      playerHitAt = now;
      playerHeight = 0.12;
      synthBounce(now, 120);
    }
  }
  if (now >= phraseStart + BAR * 2) {
    patternIndex++;
    startPhrase(phraseStart + BAR * 2);
  }
}

// Height of a bounce that started at `hitAt`, as a 0..1 parabola lasting one beat.
function bounce(hitAt, height) {
  const p = (ctx.currentTime - hitAt) / BEAT;
  return p < 0 || p > 1 ? 0 : height * 4 * p * (1 - p);
}

function drawBall(x, hitAt, lift, colour, label) {
  const floor = H - 140, r = 34;
  const y = floor - r - lift * 260;
  const squash = ctx.currentTime - hitAt < 0.08 ? 1.25 : 1; // flatten on contact
  g.fillStyle = colour;
  g.beginPath();
  g.ellipse(x, y + (squash - 1) * r, r * squash, r / squash, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#f4efe6';
  g.font = '20px system-ui, sans-serif';
  g.textAlign = 'center';
  g.fillText(label, x, floor + 50);
}

function draw() {
  g.fillStyle = '#2b2733';
  g.fillRect(0, 0, W, H);
  g.fillStyle = '#4a4356';
  g.fillRect(0, H - 140, W, 4);

  if (!ctx) {
    g.fillStyle = '#f4efe6';
    g.font = '36px system-ui, sans-serif';
    g.textAlign = 'center';
    g.fillText('Click to start', W / 2, H / 2);
    return;
  }

  const inCall = ctx.currentTime < phraseStart + BAR;
  drawBall(W * 0.3, callerHitAt, bounce(callerHitAt, 0.8), '#e8a33d', inCall ? 'CALL' : 'caller');
  drawBall(W * 0.7, playerHitAt, bounce(playerHitAt, playerHeight), '#5fb3a8', inCall ? 'you' : 'REBOUND (Space)');

  g.fillStyle = '#f4efe6';
  g.textAlign = 'center';
  if (ctx.currentTime - judgedAt < 0.5) {
    g.font = 'bold 44px system-ui, sans-serif';
    g.fillText(lastJudgement, W * 0.7, 120);
  }
  g.font = '16px system-ui, sans-serif';
  g.textAlign = 'left';
  g.fillText(`perfect ${counts.perfect}  good ${counts.good}  miss ${counts.miss}`, 20, 30);
  g.fillText(`input offset ${Math.round(offset * 1000)} ms  ( [ and ] to adjust )`, 20, 54);
}

function frame() {
  if (ctx) update();
  draw();
  requestAnimationFrame(frame);
}

canvas.addEventListener('pointerdown', () => {
  canvas.focus();
  if (ctx) { onPress(); return; }
  ctx = new AudioContext();
  startPhrase(ctx.currentTime + 0.5);
});

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.code === 'Space') { e.preventDefault(); onPress(); }
  if (e.code === 'BracketLeft' || e.key === '[') offset -= 0.01;
  if (e.code === 'BracketRight' || e.key === ']') offset += 0.01;
});

requestAnimationFrame(frame);
