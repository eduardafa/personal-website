// A small tennis rally: return the ball for as long as you can. Starts only from the Play button.
import { save } from './storage';

const canvas = document.getElementById('tennis-canvas') as HTMLCanvasElement;
const g = canvas.getContext('2d')!;
const playButton = document.getElementById('tennis-play') as HTMLButtonElement;
const rallyOut = document.getElementById('rally')!;
const bestOut = document.getElementById('best')!;

// The game runs in court units, scaled to whatever size the window has.
const W = 160;
const H = 70;
const reach = 9;
const you = { x: 10, y: H / 2 };
const rival = { x: W - 10, y: H / 2 };
const ball = { x: 24, y: H / 2, vx: 0, vy: 0 };

let playing = false;
let rally = 0;
let best = 0;
let frame = 0;
let last = 0;
let direction = 0;
let onScreen = true;

try {
  best = Number(localStorage.getItem('best')) || 0;
} catch {
  // Storage is blocked; start from zero.
}
bestOut.textContent = String(best);

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function draw() {
  const { width, height } = canvas;
  g.setTransform(width / W, 0, 0, height / H, 0, 0);
  g.clearRect(0, 0, W, H);

  g.fillStyle = '#fff';
  const line = (x: number, y: number, w: number, h: number) => g.fillRect(x, y, w, h);
  for (const y of [5, 12, H - 12.6, H - 5.6]) line(6, y, W - 12, 0.6);
  for (const x of [6, W - 6.6]) line(x, 5, 0.6, H - 10);
  for (const x of [42, W - 42.6]) line(x, 12, 0.6, H - 24);
  line(42, H / 2 - 0.3, W - 84, 0.6);
  line(W / 2 - 0.5, 2, 1, H - 4);

  // Round shapes use one scale for both axes, so they stay round.
  const s = Math.min(width / W, height / H);
  g.setTransform(1, 0, 0, 1, 0, 0);
  const at = (x: number, y: number) => [(x * width) / W, (y * height) / H] as const;
  for (const [p, color] of [[you, '#dcf23f'], [rival, '#fff']] as const) {
    const [x, y] = at(p.x, p.y);
    g.lineCap = 'round';
    g.lineWidth = 2.6 * s;
    g.strokeStyle = color;
    g.beginPath();
    g.moveTo(x, y - (reach - 2) * (height / H));
    g.lineTo(x, y + (reach - 2) * (height / H));
    g.stroke();
  }
  const [bx, by] = at(ball.x, ball.y);
  g.fillStyle = 'rgb(0 0 0 / 0.35)';
  g.beginPath();
  g.arc(bx + 1.2 * s, by + 1.6 * s, 2 * s, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#dcf23f';
  g.beginPath();
  g.arc(bx, by, 2 * s, 0, Math.PI * 2);
  g.fill();
}

function stop() {
  playing = false;
  if (rally > best) {
    best = rally;
    bestOut.textContent = String(best);
    save('best', String(best));
  }
  playButton.textContent = playButton.dataset.again!;
  playButton.hidden = false;
}

function step(dt: number) {
  you.y = clamp(you.y + direction * 75 * dt, reach, H - reach);
  // The rival tracks the ball and never misses, so the rally is up to you.
  rival.y += clamp(ball.y - rival.y, -120 * dt, 120 * dt);

  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;
  if (ball.y < 4 || ball.y > H - 4) {
    ball.y = clamp(ball.y, 4, H - 4);
    ball.vy *= -1;
  }
  if (ball.vx > 0 && ball.x >= rival.x - 2) {
    ball.x = rival.x - 2;
    ball.vx *= -1;
    ball.vy = (Math.random() - 0.5) * 90;
  } else if (ball.vx < 0 && ball.x <= you.x + 2) {
    if (ball.x > you.x - 5 && Math.abs(ball.y - you.y) <= reach + 1) {
      rally++;
      rallyOut.textContent = String(rally);
      ball.x = you.x + 2;
      ball.vx = Math.min(-ball.vx * 1.05, 190);
      ball.vy = (ball.y - you.y) * 5;
    } else if (ball.x < -4) {
      stop();
    }
  }
}

function loop(now: number) {
  frame = 0;
  if (!playing || !onScreen || document.hidden) return;
  // The cap keeps the ball in place after a pause.
  step(Math.min((now - last) / 1000, 1 / 30));
  last = now;
  draw();
  frame = requestAnimationFrame(loop);
}

function resume() {
  if (!playing || frame) return;
  last = performance.now();
  frame = requestAnimationFrame(loop);
}

playButton.addEventListener('click', () => {
  rally = 0;
  rallyOut.textContent = '0';
  Object.assign(ball, { x: 24, y: you.y, vx: 80, vy: 20 });
  playing = true;
  playButton.hidden = true;
  canvas.focus({ preventScroll: true });
  resume();
});

canvas.addEventListener('pointermove', (e) => {
  const box = canvas.getBoundingClientRect();
  you.y = clamp(((e.clientY - box.top) / box.height) * H, reach, H - reach);
  if (!playing) draw();
});
canvas.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
  direction = e.key === 'ArrowUp' ? -1 : 1;
  e.preventDefault();
});
canvas.addEventListener('keyup', () => (direction = 0));
canvas.addEventListener('blur', () => (direction = 0));

document.addEventListener('visibilitychange', resume);
new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  resume();
}).observe(canvas);
new ResizeObserver(() => {
  canvas.width = Math.round(canvas.clientWidth * devicePixelRatio);
  canvas.height = Math.round(canvas.clientHeight * devicePixelRatio);
  draw();
}).observe(canvas);

// Picking a court repaints the whole desktop.
for (const input of document.querySelectorAll<HTMLInputElement>('input[name="court"]')) {
  input.checked = input.value === document.documentElement.dataset.court;
  input.addEventListener('change', () => {
    document.documentElement.dataset.court = input.value;
    save('court', input.value);
  });
}
