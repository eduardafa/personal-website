import { find, type Demo } from './types';

const racket = 70;
const clamp = (n: number) => Math.max(0, Math.min(1, n));

export const tennis: Demo = ({ stage, pane, t }) => {
  const s = t.tennis;
  stage.innerHTML = `<p class="row"><span class="say"></span><span>${s.rally} <b class="rally">0</b></span></p>
    <div class="court"><canvas role="img" aria-label="${s.court}"></canvas></div>
    <button type="button" class="button go">${s.serve}</button>`;
  const canvas = find<HTMLCanvasElement>(stage, 'canvas');
  const say = find<HTMLElement>(stage, '.say');
  const score = find<HTMLElement>(stage, '.rally');
  const button = find<HTMLButtonElement>(stage, '.go');
  const g = canvas.getContext('2d')!;
  const font = `16px ${getComputedStyle(document.body).fontFamily}`;
  let width = 0;
  let height = 0;
  let ball: { x: number; y: number; vx: number; vy: number } | null = null;
  let me = 0.5;
  let agent = 0.5;
  let rally = 0;
  let direction = 0;
  let last = 0;
  let frame = 0;
  let closed = false;

  const middle = (racketPlace: number) => racketPlace * (height - racket) + racket / 2;
  const agentWorks = () => (say.textContent = `${rally % 2 ? 'codex' : 'claude'} ${s.is} ${s.jobs[rally % s.jobs.length]}`);

  const draw = () => {
    g.clearRect(0, 0, width, height);
    g.font = font;
    g.textBaseline = 'top';
    g.textAlign = 'center';
    g.fillStyle = '#5b6467';
    for (let x = 5; x < width; x += 10) {
      g.fillText('-', x, 0);
      g.fillText('-', x, height - 18);
    }
    for (let y = 16; y < height - 20; y += 18) g.fillText(':', width / 2, y);
    g.fillStyle = '#eceeea';
    g.fillRect(7, me * (height - racket), 10, racket);
    g.fillRect(width - 17, agent * (height - racket), 10, racket);
    g.fillStyle = '#dfe96b';
    g.fillRect((ball?.x ?? 28) - 5, (ball?.y ?? middle(me)) - 11, 10, 22);
  };
  const measure = () => {
    const scale = devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    g.setTransform(scale, 0, 0, scale, 0, 0);
    draw();
  };
  const step = (now: number) => {
    const d = Math.min(0.04, (now - last) / 1000);
    last = now;
    me = clamp(me + direction * d * 1.6);
    if (ball) {
      ball.x += ball.vx * d;
      ball.y += ball.vy * d;
      if (ball.y < 28) [ball.y, ball.vy] = [28, Math.abs(ball.vy)];
      if (ball.y > height - 30) [ball.y, ball.vy] = [height - 30, -Math.abs(ball.vy)];
      agent += (clamp((ball.y - racket / 2) / (height - racket)) - agent) * Math.min(1, d * (ball.vx > 0 ? 9 : 2));
      if (ball.vx > 0 && ball.x > width - 26) {
        [ball.x, ball.vx, ball.vy] = [width - 26, -Math.abs(ball.vx), (Math.random() - 0.5) * height * 1.1];
        score.textContent = String(++rally);
        agentWorks();
      } else if (ball.vx < 0 && ball.x < 27) {
        const off = ball.y - middle(me);
        if (Math.abs(off) < racket / 2 + 12) {
          [ball.x, ball.vx, ball.vy] = [27, Math.min(width * 1.1, Math.abs(ball.vx) * 1.05), (off / racket) * height * 1.6];
          score.textContent = String(++rally);
        } else {
          ball = null;
          say.textContent = `${s.out} ${rally}`;
          button.textContent = s.again;
          button.classList.remove('waiting');
        }
      }
    }
    draw();
    if (ball || direction) frame = requestAnimationFrame(step);
  };
  const run = () => {
    cancelAnimationFrame(frame);
    last = performance.now();
    frame = requestAnimationFrame(step);
  };
  const serve = () => {
    // The ball's speed comes from the court's width, which is 0 when the window starts to open.
    // A key pressed that early moves the racket, and the automatic serve follows.
    if (ball || pane.getAnimations().length) return;
    measure();
    rally = 0;
    score.textContent = '0';
    agentWorks();
    ball = { x: 30, y: middle(me), vx: width * 0.55, vy: (Math.random() - 0.5) * height * 0.7 };
    button.classList.add('waiting');
    run();
  };
  const serveOnceOpen = async () => {
    while (pane.getAnimations().length) await Promise.allSettled(pane.getAnimations().map(({ finished }) => finished));
    if (!closed) serve();
  };
  const serveAndTakeFocus = () => {
    serve();
    pane.focus({ preventScroll: true });
  };
  const follow = (e: PointerEvent) => {
    me = clamp((e.clientY - canvas.getBoundingClientRect().top - racket / 2) / (height - racket));
    if (!ball) draw();
  };
  const onKey = (e: KeyboardEvent) => {
    const way = { ArrowUp: -1, ArrowDown: 1 }[e.key];
    if (!way) return;
    e.preventDefault();
    if (e.type === 'keyup') {
      if (direction === way) direction = 0;
    } else {
      direction = way;
      if (ball) return;
      serve();
    }
  };
  canvas.addEventListener('pointermove', follow);
  canvas.addEventListener('pointerdown', (e) => {
    follow(e);
    serveAndTakeFocus();
  });
  button.addEventListener('click', serveAndTakeFocus);
  pane.addEventListener('keydown', onKey);
  pane.addEventListener('keyup', onKey);
  const resize = new ResizeObserver(measure);
  resize.observe(canvas);
  const auto = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : window.setTimeout(serveOnceOpen, 1100);
  return () => {
    closed = true;
    clearTimeout(auto);
    cancelAnimationFrame(frame);
    resize.disconnect();
    pane.removeEventListener('keydown', onKey);
    pane.removeEventListener('keyup', onKey);
  };
};
