import { find } from './games/types';

export interface Stop {
  name?: string;
  text: string;
  /** The part of the picture to show, in percent: left, top, width, height. */
  area: number[];
  image: { src: string; width: number; height: number; alt: string };
}

/** Long enough to read a stop's line and look around. */
const pause = 5500;

/** Moves through pictures of the real project, once, until the visitor takes over. Returns a function that stops it. */
export function tour(stage: HTMLElement, pane: HTMLElement, stops: Stop[], label: string) {
  stage.innerHTML = `<div class="view"></div><p class="caption"></p><div class="steps" role="group"></div>`;
  const view = find<HTMLElement>(stage, '.view');
  const caption = find<HTMLElement>(stage, '.caption');
  const steps = find<HTMLElement>(stage, '.steps');
  steps.setAttribute('aria-label', label);
  steps.classList.toggle('named', stops.some((stop) => stop.name));
  steps.style.setProperty('--pause', `${pause}ms`);

  const pictures = new Map<string, HTMLImageElement>();
  for (const { image } of stops) {
    if (pictures.has(image.src)) continue;
    const img = document.createElement('img');
    Object.assign(img, { src: image.src, alt: image.alt, width: image.width, height: image.height, draggable: false });
    pictures.set(image.src, img);
  }
  view.append(...pictures.values());
  const buttons = stops.map((stop, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', stop.name ? `${stop.name}: ${stop.text}` : stop.text);
    button.append(document.createElement('i'), stop.name ?? '');
    button.addEventListener('click', () => choose(i));
    return button;
  });
  steps.append(...buttons);

  let current = 0;
  let timer = 0;

  /** Fits the stop's area in the view, without showing past the picture's edges when it is larger than the view. */
  function frame() {
    const { image, area } = stops[current]!;
    const [left, top, width, height] = area.map((n) => n / 100) as [number, number, number, number];
    const box = { width: view.clientWidth, height: view.clientHeight };
    const scale = Math.min(box.width / (width * image.width), box.height / (height * image.height));
    const along = (room: number, size: number, middle: number) =>
      size <= room ? (room - size) / 2 : Math.max(room - size, Math.min(0, room / 2 - middle * size));
    const x = along(box.width, image.width * scale, left + width / 2);
    const y = along(box.height, image.height * scale, top + height / 2);
    pictures.get(image.src)!.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
  }
  function go(index: number) {
    const from = stops[current]!.image.src;
    current = index;
    const { text, image } = stops[index]!;
    caption.textContent = text;
    for (const [src, img] of pictures) img.hidden = src !== image.src;
    // A picture that just appeared starts in place. Only moves within one picture are animated.
    view.classList.toggle('still', from !== image.src);
    frame();
    // On a phone on its side, the names are one row that scrolls.
    steps.scrollLeft = buttons[index]!.offsetLeft - steps.offsetLeft - 60;
    buttons.forEach((button, i) => (i === index ? button.setAttribute('aria-current', 'step') : button.removeAttribute('aria-current')));
  }
  function stop() {
    clearTimeout(timer);
    steps.classList.remove('playing');
  }
  function choose(index: number) {
    stop();
    caption.setAttribute('aria-live', 'polite'); // Announced only when the visitor asked for it.
    go((index + stops.length) % stops.length);
  }
  function play() {
    timer = window.setTimeout(() => {
      if (current === stops.length - 1) return stop();
      go(current + 1);
      play();
    }, pause);
  }
  const onKey = (e: KeyboardEvent) => {
    const way = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!way || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    choose(current + way);
  };
  view.addEventListener('click', () => choose(current + 1));
  pane.addEventListener('keydown', onKey);
  // The window grows as it opens, and the picture follows without lagging behind.
  const resize = new ResizeObserver(() => {
    view.classList.add('still');
    frame();
  });
  resize.observe(view);

  go(0);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    steps.classList.add('playing');
    play();
  }
  return () => {
    stop();
    resize.disconnect();
    pane.removeEventListener('keydown', onKey);
  };
}
