import { find, type Demo, type Side } from './types';

const sides: Record<string, Side> = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'top', ArrowDown: 'bottom' };
const arrows: Record<Side, string> = { top: '↑', left: '←', bottom: '↓', right: '→' };

/** Snaps the terminal itself: pressing the same side again goes ½, ⅔, ⅓, as in Snapfit. */
export const snapfit: Demo = ({ stage, pane, t, place, move, narrow }) => {
  const s = t.snapfit;
  stage.innerHTML = `<p class="big" role="status"></p><div class="arrows">${(['top', 'left', 'bottom', 'right'] as const)
    .map((side) => `<button type="button" class="button ${side}" data-side="${side}" aria-label="${s.snapTo} ${s[side]}">${arrows[side]}</button>`)
    .join('')}</div>`;

  const label = () => {
    const { side, size } = place();
    find(stage, '.big').textContent = `${s[side]} ${size === 0.5 ? '½' : size > 0.5 ? '⅔' : '⅓'}`;
  };
  const snap = (side: Side) => {
    // Side by side doesn't fit on a phone.
    if (narrow() && (side === 'left' || side === 'right')) return;
    const now = place();
    const next = now.size === 0.5 ? 2 / 3 : now.size > 0.5 ? 1 / 3 : 0.5;
    move({ side, size: side === now.side ? next : 0.5 });
    label();
  };
  const onKey = (e: KeyboardEvent) => {
    const side = sides[e.key];
    if (!side) return;
    e.preventDefault();
    snap(side);
  };
  stage.addEventListener('click', (e) => {
    const side = (e.target as Element).closest<HTMLElement>('[data-side]')?.dataset.side;
    if (side) snap(side as Side);
  });
  pane.addEventListener('keydown', onKey);
  label();
  return () => pane.removeEventListener('keydown', onKey);
};
