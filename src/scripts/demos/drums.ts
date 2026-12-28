import { find, type Demo } from './types';

const beat = 60 / 90;
/** Same window as the E-drum Practice Coach's beginner level. */
const onTimeMs = 35;

/** A metronome that says how early or late each hit is. Sound starts only from the button. */
export const drums: Demo = ({ stage, pane, t }) => {
  const s = t.drums;
  stage.innerHTML = `<p class="big" role="status">${s.ready}</p>
    <div class="beats" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div><div class="lane"><u></u><s></s></div><p class="ends"><span>${s.early}</span><span>${s.onBeat}</span><span>${s.late}</span></p></div>
    <button type="button" class="button go">${s.start}</button>`;
  const result = find<HTMLElement>(stage, '.big');
  const lane = find<HTMLElement>(stage, '.lane');
  const button = find<HTMLButtonElement>(stage, '.go');
  const dots = [...stage.querySelectorAll('.beats i')];
  let audio: AudioContext | null = null;
  let start = 0;
  let timer = 0;
  let frame = 0;

  const beep = (ctx: AudioContext, at: number, pitch: number, length: number, volume: number) => {
    const tone = ctx.createOscillator();
    const gain = ctx.createGain();
    tone.frequency.value = pitch;
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + length);
    tone.connect(gain).connect(ctx.destination);
    tone.start(at);
    tone.stop(at + length);
  };
  const snare = (ctx: AudioContext) => {
    const samples = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, samples, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < samples; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / samples) ** 3;
    const noise = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = 0.35;
    noise.buffer = buffer;
    noise.connect(gain).connect(ctx.destination);
    noise.start();
    beep(ctx, ctx.currentTime, 190, 0.1, 0.3);
  };
  /** What the visitor hears right now, in beats since the start. */
  const position = (ctx: AudioContext) => (ctx.currentTime - (ctx.outputLatency || 0) - start) / beat;

  const stop = () => {
    clearInterval(timer);
    cancelAnimationFrame(frame);
    void audio?.close();
    audio = null;
    button.textContent = s.start;
  };
  const play = () => {
    const ctx = new AudioContext();
    audio = ctx;
    start = ctx.currentTime + 0.25;
    let next = 0;
    button.textContent = s.stop;
    result.textContent = s.listen;
    timer = window.setInterval(() => {
      for (; start + next * beat < ctx.currentTime + 0.15; next++) beep(ctx, start + next * beat, next % 4 ? 880 : 1320, 0.05, 0.2);
    }, 40);
    const draw = () => {
      const now = Math.floor(position(ctx));
      dots.forEach((dot, i) => dot.classList.toggle('on', now >= 0 && now % 4 === i));
      frame = requestAnimationFrame(draw);
    };
    draw();
    pane.focus({ preventScroll: true });
  };
  const hit = () => {
    if (!audio) return;
    snare(audio);
    const at = position(audio);
    const ms = Math.round((at - Math.round(at)) * beat * 1000);
    const kind = Math.abs(ms) <= onTimeMs ? 'onTime' : ms < 0 ? 'early' : 'late';
    result.textContent = `${Math.abs(ms)} ms, ${s[kind]}`;
    const mark = document.createElement('i');
    mark.className = kind;
    mark.style.left = `${Math.max(1, Math.min(99, 50 + ms / 2))}%`;
    lane.append(mark);
    const marks = lane.querySelectorAll('i');
    if (marks.length > 10) marks[0]?.remove();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || !/^[a-z]$/i.test(e.key)) return;
    e.preventDefault();
    hit();
  };
  button.addEventListener('click', () => (audio ? stop() : play()));
  lane.addEventListener('pointerdown', hit);
  pane.addEventListener('keydown', onKey);
  return () => {
    stop();
    pane.removeEventListener('keydown', onKey);
  };
};
