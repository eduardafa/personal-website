// Movable, snapping windows for the home page. Positions are fractions of the desktop.
// Below the wide breakpoint this does nothing and the windows stay a stacked page.

type Rect = { x: number; y: number; w: number; h: number };

const desktop = document.getElementById('desktop')!;
const preview = document.getElementById('snap-preview')!;
const wide = matchMedia('(min-width: 1000px) and (min-height: 640px)');

const max: Rect = { x: 0, y: 0, w: 1, h: 1 };
const corners: Record<string, Rect> = {
  u: { x: 0, y: 0, w: 0.5, h: 0.5 },
  i: { x: 0.5, y: 0, w: 0.5, h: 0.5 },
  j: { x: 0, y: 0.5, w: 0.5, h: 0.5 },
  k: { x: 0.5, y: 0.5, w: 0.5, h: 0.5 },
};
/** Pressing the same arrow again goes through these sizes, as in Snapfit. */
const sizes = [1 / 2, 2 / 3, 1 / 3];
const halves: Record<string, (size: number) => Rect> = {
  ArrowLeft: (w) => ({ x: 0, y: 0, w, h: 1 }),
  ArrowRight: (w) => ({ x: 1 - w, y: 0, w, h: 1 }),
  ArrowUp: (h) => ({ x: 0, y: 0, w: 1, h }),
  ArrowDown: (h) => ({ x: 0, y: 1 - h, w: 1, h }),
};

const same = (a: Rect, b: Rect) =>
  (['x', 'y', 'w', 'h'] as const).every((k) => Math.abs(a[k] - b[k]) < 0.001);
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

function place(el: HTMLElement, r: Rect) {
  for (const key of ['x', 'y', 'w', 'h'] as const) el.style.setProperty(`--${key}`, String(r[key]));
}

/** The snap position for a pointer near an edge or corner, or null. */
function snapAt(px: number, py: number, box: DOMRect): Rect | null {
  const edge = 28;
  const corner = 110;
  const x = px - box.left;
  const y = py - box.top;
  const left = x < edge;
  const right = x > box.width - edge;
  const top = y < edge;
  const bottom = y > box.height - edge;
  if (!(left || right || top || bottom)) return null;
  const nearLeft = x < corner;
  const nearRight = x > box.width - corner;
  if (y < corner && nearLeft) return corners.u;
  if (y < corner && nearRight) return corners.i;
  if (y > box.height - corner && nearLeft) return corners.j;
  if (y > box.height - corner && nearRight) return corners.k;
  if (left) return halves.ArrowLeft(0.5);
  if (right) return halves.ArrowRight(0.5);
  return top ? max : halves.ArrowDown(0.5);
}

let topZ = 1;
const resets: (() => void)[] = [];

for (const win of desktop.querySelectorAll<HTMLElement>('[data-window]')) {
  const at = (key: string) => Number(win.style.getPropertyValue(`--${key}`));
  const start: Rect = { x: at('x'), y: at('y'), w: at('w'), h: at('h') };
  const bar = win.querySelector<HTMLElement>('.titlebar')!;
  const grip = win.querySelector<HTMLButtonElement>('.grip')!;
  let rect = start;
  let restore = start;

  const set = (next: Rect) => {
    rect = next;
    place(win, next);
  };
  const toggleMax = () => {
    if (same(rect, max)) return set(restore);
    restore = rect;
    set(max);
  };
  const raise = () => {
    win.style.zIndex = String(++topZ);
    desktop.querySelector('.window.active')?.classList.remove('active');
    win.classList.add('active');
  };

  resets.push(() => {
    restore = start;
    set(start);
    win.style.zIndex = '';
    win.classList.remove('active');
  });

  win.addEventListener('pointerdown', raise);
  win.addEventListener('focusin', raise);
  bar.addEventListener('dblclick', (e) => {
    if (wide.matches && !grip.contains(e.target as Node)) toggleMax();
  });
  grip.addEventListener('click', toggleMax);

  grip.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (halves[key]) {
      const current = sizes.findIndex((s) => same(rect, halves[key](s)));
      set(halves[key](sizes[(current + 1) % sizes.length]));
    } else if (corners[key]) {
      set(corners[key]);
    } else if (key === 'Backspace') {
      set(start);
    } else {
      return;
    }
    e.preventDefault();
  });

  bar.addEventListener('pointerdown', (e) => {
    if (!wide.matches || e.button !== 0 || grip.contains(e.target as Node)) return;
    e.preventDefault();
    const box = desktop.getBoundingClientRect();
    const from = { px: e.clientX, py: e.clientY };
    let origin = rect;
    let target: Rect | null = null;
    let moved = false;
    bar.setPointerCapture(e.pointerId);

    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - from.px;
      const dy = ev.clientY - from.py;
      if (!moved) {
        if (Math.hypot(dx, dy) < 5) return;
        moved = true;
        win.classList.add('dragging');
        // A window that fills a side shrinks back under the pointer, like on a real desktop.
        if (rect.h === 1 || rect.w === 1) {
          const px = (from.px - box.left) / box.width;
          origin = { x: px - start.w * ((px - rect.x) / rect.w), y: rect.y, w: start.w, h: start.h };
        }
      }
      set({
        ...origin,
        x: clamp(origin.x + dx / box.width, 0.1 - origin.w, 0.9),
        y: clamp(origin.y + dy / box.height, 0, 0.94),
      });
      target = snapAt(ev.clientX, ev.clientY, box);
      preview.hidden = !target;
      if (target) place(preview, target);
    };
    const end = (ev: PointerEvent) => {
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', end);
      bar.removeEventListener('pointercancel', end);
      win.classList.remove('dragging');
      preview.hidden = true;
      if (target && ev.type === 'pointerup') set(target);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', end);
    bar.addEventListener('pointercancel', end);
  });
}

document.getElementById('tidy')?.addEventListener('click', () => resets.forEach((reset) => reset()));
