// Drum sounds made with Web Audio. The audio context is only created on the first hit.

let ctx: AudioContext | undefined;
let noise: AudioBuffer | undefined;

function audio() {
  if (!ctx) {
    ctx = new AudioContext();
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** A gain that starts loud and fades to silence. */
function fade(ac: AudioContext, level: number, seconds: number) {
  const gain = ac.createGain();
  gain.gain.setValueAtTime(level, ac.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + seconds);
  gain.connect(ac.destination);
  return gain;
}

function tone(from: number, to: number, seconds: number, level: number) {
  const ac = audio();
  const osc = ac.createOscillator();
  osc.frequency.setValueAtTime(from, ac.currentTime);
  osc.frequency.exponentialRampToValueAtTime(to, ac.currentTime + seconds * 0.4);
  osc.connect(fade(ac, level, seconds));
  osc.start();
  osc.stop(ac.currentTime + seconds);
}

function hiss(highpass: number, seconds: number, level: number) {
  const ac = audio();
  const source = ac.createBufferSource();
  source.buffer = noise!;
  const filter = ac.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.value = highpass;
  source.connect(filter).connect(fade(ac, level, seconds));
  source.start();
  source.stop(ac.currentTime + seconds);
}

const sounds: Record<string, () => void> = {
  kick: () => tone(150, 45, 0.4, 0.9),
  snare: () => {
    tone(220, 160, 0.14, 0.4);
    hiss(1400, 0.2, 0.4);
  },
  tom: () => tone(210, 95, 0.4, 0.6),
  hihat: () => hiss(8000, 0.07, 0.3),
  crash: () => hiss(4000, 1.4, 0.3),
  ride: () => {
    hiss(9000, 0.6, 0.12);
    tone(3100, 3000, 0.5, 0.04);
  },
};

const drums = document.getElementById('drums')!;
const pads = [...drums.querySelectorAll<HTMLButtonElement>('[data-pad]')];

function hit(pad: HTMLButtonElement) {
  sounds[pad.dataset.pad!]();
  pad.classList.remove('hit');
  void pad.offsetWidth; // Restarts the flash on fast repeats.
  pad.classList.add('hit');
}

for (const pad of pads) {
  // Pointer down rather than click, so the sound isn't late.
  pad.addEventListener('pointerdown', (e) => {
    if (e.button === 0) hit(pad);
  });
  // detail is 0 for clicks from the keyboard or a screen reader.
  pad.addEventListener('click', (e) => {
    if (e.detail === 0) hit(pad);
  });
}

// Letter keys only work while focus is in this window.
drums.addEventListener('keydown', (e) => {
  if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
  const pad = pads.find((p) => p.dataset.key === e.key.toLowerCase());
  if (pad) hit(pad);
});
