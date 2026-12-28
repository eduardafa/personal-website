import { find, type Demo } from './types';

const limit = 400;
const resetSeconds = 300;
const arrived = Date.now();

/** Meters the visit itself: tokens are estimated from the commands typed and their answers. */
export const tokenbar: Demo = ({ stage, t, spent }) => {
  const s = t.tokenbar;
  stage.innerHTML = `<div><p class="row"><b>${s.visit}</b><span class="dim reset"></span></p>
    <div class="meter" aria-hidden="true"><i></i></div><p class="used"></p></div>
    <div><div class="columns" aria-hidden="true"></div><p class="dim">${s.perCommand}</p></div>
    <p class="dim small">${s.note}</p>`;
  const draw = () => {
    const total = spent.reduce((sum, n) => sum + n, 0);
    const percent = Math.min(100, Math.round((total / limit) * 100));
    const left = resetSeconds - (Math.floor((Date.now() - arrived) / 1000) % resetSeconds);
    find<HTMLElement>(stage, '.meter i').style.width = `${percent}%`;
    find(stage, '.used').textContent = percent === 100 ? s.full : `${percent}% ${s.used}, ${total} ${s.tokens}`;
    find(stage, '.reset').textContent = `${s.resets} ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    const recent = spent.slice(-14);
    const most = Math.max(...recent, 1);
    find(stage, '.columns').innerHTML = recent.map((n) => `<i style="height:${(n / most) * 100}%"></i>`).join('');
  };
  draw();
  const timer = setInterval(draw, 500);
  return () => clearInterval(timer);
};
