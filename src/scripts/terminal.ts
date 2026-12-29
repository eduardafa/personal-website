import { links } from '../links';
import { drums } from './games/drums';
import { snapfit } from './games/snapfit';
import { tennis } from './games/tennis';
import { tokenbar } from './games/tokenbar';
import { find, type Demo, type Place, type Terminal } from './games/types';
import { tour, type Stop } from './tour';

export interface HomeData {
  t: Terminal;
  about: string;
  projects: { slug: Slug; title: string; tagline: string; stack: string; page: string; repo: string; live?: string; tour: Stop[] }[];
}
type Slug = keyof Terminal['names'];

/** Small games based on the projects. They are not the projects, and say so. */
const games: Record<Slug, { demo: Demo; hint: 'snapfit' | 'drums' | 'tokenbar' | 'tennis' }> = {
  snapfit: { demo: snapfit, hint: 'snapfit' },
  'e-drum-practice-coach': { demo: drums, hint: 'drums' },
  tokenbar: { demo: tokenbar, hint: 'tokenbar' },
  'herdr-tennis': { demo: tennis, hint: 'tennis' },
};
/** Extra words that open a project, in either language. */
const aliases: Record<Slug, string[]> = {
  snapfit: ['snap'],
  'e-drum-practice-coach': ['drums', 'drum', 'edrum', 'coach', 'bateria'],
  tokenbar: ['token', 'tokens'],
  'herdr-tennis': ['tennis', 'tenis', 'herdr'],
};
/** Every spelling of a command works in both languages. */
const verbs: Record<string, string> = {
  help: 'help', ajuda: 'help', open: 'open', abrir: 'open', play: 'play', jogar: 'play', close: 'close', exit: 'close', fechar: 'close',
  clear: 'clear', cls: 'clear', limpar: 'clear', about: 'about', sobre: 'about', ls: 'ls', whoami: 'whoami', github: 'github',
  contact: 'contact', contato: 'contact', linkedin: 'contact',
  resume: 'resume', curriculo: 'resume', cv: 'resume', sudo: 'sudo',
};
/** Left out of the suggestions: a surprise, and a command with nothing to show yet. */
const unlisted = ['sudo', 'resume'];

const { t, about, projects } = JSON.parse(find(document, '#home-data').textContent!) as HomeData;
const shell = find<HTMLElement>(document, '#shell');
const term = find<HTMLElement>(document, '#terminal');
const pane = find<HTMLElement>(document, '#demo');
const log = find<HTMLElement>(document, '#log');
const form = find<HTMLFormElement>(document, '#prompt');
const input = find<HTMLInputElement>(document, '#command');
const ghost = find<HTMLElement>(document, '#ghost');
const cursor = find<HTMLElement>(document, '#cursor');
const options = find<HTMLElement>(document, '#options');
const tryButton = find<HTMLButtonElement>(document, '#demo-try');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
/** An upright phone. Sideways phones and tablets have room for two columns. Matches the CSS breakpoint. */
const narrow = () => innerWidth < 560;
/** Room for just the prompt and its suggestions, in pixels. */
const promptStrip = 104;
const placeholder = touch ? t.placeholderTouch : t.placeholder;

const spent: number[] = [];
let open: Slug | null = null;
let playing = false;
let stop: (() => void) | null = null;
let place: Place = { side: 'left', size: 0.5 };
let typing = false;
let wasNarrow = narrow();

const plain = (text: string) => text.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const suggestions = [
  ...projects.map(({ slug }) => `${t.commands.open} ${t.names[slug]}`),
  t.commands.help, 'ls', 'whoami', t.commands.contact, 'github', t.commands.about, t.commands.close, t.commands.clear, 'cls',
  ...projects.map(({ slug }) => t.names[slug]),
  ...projects.map(({ slug }) => `${t.commands.play} ${t.names[slug]}`),
];
/** The other language's spellings, offered only when nothing above fits. */
const others = [
  ...['open', 'abrir', 'play', 'jogar'].flatMap((verb) => projects.flatMap(({ slug }) => aliases[slug].map((name) => `${verb} ${name}`))),
  ...Object.keys(verbs).filter((word) => !unlisted.includes(verbs[word]!)),
];

function findProject(word: string) {
  if (!word) return undefined;
  const exact = projects.find(({ slug }) => slug === word || aliases[slug].includes(word));
  return exact ?? (word.length > 1 ? projects.find(({ slug }) => [slug, ...aliases[slug]].some((a) => a.startsWith(word))) : undefined);
}

/** Puts the terminal in its place and gives the open project the rest. */
function arrange() {
  const put = (el: HTMLElement, x: number, y: number, w: number, h: number) =>
    Object.assign(el.style, { left: `${x * 100}%`, top: `${y * 100}%`, width: `${w * 100}%`, height: `${h * 100}%` });
  if (!open) return put(term, 0, 0, 1, 1);
  const { side } = place;
  // On an upright phone the project gets everything but the prompt. Snapfit's game needs the terminal in view.
  const strip = narrow() && !(playing && open === 'snapfit');
  const size = strip ? promptStrip / shell.clientHeight : place.size;
  const rest = 1 - size;
  if (side === 'left') put(term, 0, 0, size, 1), put(pane, size, 0, rest, 1);
  if (side === 'right') put(term, rest, 0, size, 1), put(pane, 0, 0, rest, 1);
  if (side === 'top') put(term, 0, 0, 1, size), put(pane, 0, size, 1, rest);
  if (side === 'bottom') put(term, 0, rest, 1, size), put(pane, 0, 0, 1, rest);
}
function scrollToPrompt() {
  log.scrollTop = log.scrollHeight;
  term.scrollTop = term.scrollHeight;
}

const startingPlace = (): Place => (narrow() ? { side: 'top', size: 1 / 3 } : { side: 'left', size: playing || innerWidth < 1000 ? 0.5 : 0.4 });

/** Opens a project's tour or its game, growing out of the cursor. */
function show(project: HomeData['projects'][number], game: boolean) {
  stop?.();
  const { demo, hint } = games[project.slug];
  const changed = game !== playing;
  playing = game;
  if (!open || changed || narrow() || pane.classList.contains('trying')) place = startingPlace();
  if (!open) {
    const from = cursor.getBoundingClientRect();
    const base = shell.getBoundingClientRect();
    pane.classList.add('seed');
    Object.assign(pane.style, {
      left: `${from.left - base.left}px`, top: `${from.top - base.top}px`, width: `${from.width}px`, height: `${from.height}px`,
    });
  }
  open = project.slug;
  find(pane, '#demo-title').textContent = game ? `${t.justForFun}: ${t.names[project.slug]}` : project.title;
  const words: { hint: string; hintTouch?: string } = t[hint];
  find(pane, '#demo-hint').textContent = game ? `${(touch && words.hintTouch) || words.hint} ${t.notReal}` : project.tagline;
  find(pane, '#demo-stack').textContent = project.stack;
  find<HTMLAnchorElement>(pane, '#demo-page').href = project.page;
  find<HTMLAnchorElement>(pane, '#demo-repo').href = project.repo;
  const live = find<HTMLAnchorElement>(pane, '#demo-live');
  live.hidden = !project.live;
  if (project.live) live.href = project.live;
  tryButton.hidden = game || !project.live;
  // A fresh stage drops the last demo's listeners.
  const stage = document.createElement('div');
  stage.id = 'stage';
  find(pane, '#stage').replaceWith(stage);
  pane.classList.remove('trying');
  pane.hidden = false;
  cursor.classList.add('gone');
  pane.getBoundingClientRect(); // Applies the starting size before it animates.
  pane.classList.remove('seed');
  arrange();
  pane.scrollTop = 0;
  stop = game
    ? demo({ stage, pane, t, spent, narrow, place: () => place, move: (next) => ((place = next), arrange()) })
    : tour(stage, pane, project.tour, t.stops);
  pane.focus({ preventScroll: true });
}

/** Swaps the open project's tour for the app itself. It loads only now, because it's a whole other site. */
function tryHere() {
  const project = projects.find(({ slug }) => slug === open);
  if (!project?.live) return;
  stop?.();
  stop = null;
  const frame = document.createElement('iframe');
  Object.assign(frame, { src: project.live, title: project.title, allow: 'midi; autoplay' });
  // Lets the app hear the keyboard without another click.
  frame.addEventListener('load', () => frame.focus());
  find(pane, '#stage').replaceChildren(frame);
  find(pane, '#demo-hint').textContent = t.tryHint;
  pane.classList.add('trying');
  tryButton.hidden = true;
  place = { side: 'left', size: 0.25 };
  arrange();
  pane.focus({ preventScroll: true });
}

function hide() {
  if (!open) return false;
  stop?.();
  stop = null;
  open = null;
  pane.hidden = true;
  find(pane, '#stage').replaceChildren(); // Stops an app that was open here.
  cursor.classList.remove('gone');
  arrange();
  // On a touch screen, focusing the prompt would open the keyboard.
  (touch ? term : input).focus({ preventScroll: true });
  return true;
}

/** Adds a command and its answer to the log, with an optional link after the answer. */
function print(command: string, answer: string, link?: string) {
  const entry = document.createElement('div');
  const line = document.createElement('p');
  const output = document.createElement('pre');
  line.textContent = `$ ${command}`;
  output.textContent = answer;
  if (link) {
    const anchor = document.createElement('a');
    anchor.href = link;
    anchor.textContent = link.replace(/^https:\/\/(www\.)?/, '');
    output.append(anchor);
  }
  entry.append(line, output);
  log.append(entry);
  if (log.children.length > 50) log.firstElementChild?.remove();
  spent.push(Math.ceil((command.length + answer.length) / 4));
}

function help() {
  const c = t.commands;
  const rows = [
    [`${c.open} ${t.nameArg}`, t.help.open], ['ls', t.help.ls], [`${c.play} ${t.nameArg}`, t.help.play], [c.close, t.help.close],
    [c.about, t.help.about], [c.contact, t.help.contact], ['github', t.help.github], [`${c.clear}, cls`, t.help.clear], ...(touch ? [] : [['Tab', t.help.tab]]),
  ];
  return rows.map(([name, text]) => name!.padEnd(14) + text).join('\n');
}

function run(raw: string) {
  const command = raw.trim();
  if (!command) return;
  const [first = '', second = ''] = plain(command).split(/\s+/);
  const verb = verbs[first];
  const project = verb === 'open' || verb === 'play' ? findProject(second) : verb ? undefined : findProject(first);
  if (project) {
    print(command, t.opened);
    show(project, verb === 'play');
  } else if (verb === 'clear') log.replaceChildren();
  else if (verb === 'close') print(command, hide() ? t.closed : t.nothingOpen);
  else if (verb === 'ls') print(command, projects.map(({ slug }) => t.names[slug]).join('  '));
  else if (verb === 'whoami') print(command, t.whoami);
  else if (verb === 'github') print(command, '', links.github);
  else if (verb === 'contact') print(command, '', links.linkedin);
  else if (verb === 'resume') print(command, `${first}: eduarda.pdf: ${t.noFile}`);
  else if (verb === 'sudo') {
    const hire = /^sudo (hire|contratar) eduarda\b/.test(plain(command));
    if (hire) print(command, `${t.hired}\n`, links.linkedin);
    else print(command, t.notSudoer);
  }
  else if (verb === 'help') print(command, help());
  else if (verb === 'about') location.href = about;
  else if (verb === 'open') print(command, t.openWhat);
  else if (verb === 'play') print(command, t.playWhat);
  else print(command, `${first}: ${t.notFound}`);
  scrollToPrompt();
}

/** What Tab is going through: the text typed by the visitor, and which suggestion is filled in. */
let cycle: { typed: string; index: number } | null = null;

function matches(typed: string) {
  const start = plain(typed);
  if (!start) return [];
  const fits = (list: string[]) => list.filter((s) => s !== start && s.startsWith(start));
  const main = fits(suggestions);
  return main.length ? main : fits(others);
}

/** Draws the block cursor, the gray completion and the row of suggestions. */
function drawPrompt() {
  const value = input.value;
  const found = typing ? [] : matches(cycle?.typed ?? value);
  const rest = cycle ? '' : (found[0]?.slice(value.length) ?? '');
  ghost.textContent = value ? ' '.repeat(value.length) + rest : `  ${placeholder}`;
  cursor.style.left = `${input.selectionStart ?? value.length}ch`;
  options.replaceChildren(
    ...found.map((text, i) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.tabIndex = -1; // Tab in the prompt already goes through these.
      option.textContent = text;
      option.classList.toggle('chosen', i === cycle?.index);
      return option;
    }),
  );
  options.querySelector('.chosen')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

/** Types a command as a visitor would, then runs it. */
async function type(command: string) {
  if (typing) return;
  typing = true;
  cycle = null;
  const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
  scrollToPrompt();
  if (!calm.matches) {
    input.value = '';
    for (const letter of command) {
      input.value += letter;
      drawPrompt();
      await wait(32);
    }
    await wait(120);
  }
  input.value = '';
  run(command);
  typing = false;
  drawPrompt();
}

// Starts loading a project's pictures while the visitor is still deciding.
find(document, '#project-links').addEventListener('pointerover', (e) => {
  const slug = (e.target as Element).closest('a')?.dataset.slug;
  for (const { image } of projects.find((p) => p.slug === slug)?.tour ?? []) new Image().src = image.src;
});
find(document, '#project-links').addEventListener('click', (event) => {
  const e = event as MouseEvent;
  const slug = (e.target as Element).closest('a')?.dataset.slug as Slug | undefined;
  // Opening in a new tab still goes to the project's page.
  if (!slug || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  void type(`${t.commands.open} ${t.names[slug]}`);
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (typing) return;
  const command = input.value;
  cycle = null;
  input.value = '';
  run(command);
  drawPrompt();
});
input.addEventListener('input', () => {
  cycle = null;
  drawPrompt();
});
// Follows the caret wherever the visitor moves it.
document.addEventListener('selectionchange', () => {
  if (document.activeElement === input) cursor.style.left = `${input.selectionStart ?? 0}ch`;
});
input.addEventListener('focus', () => {
  cursor.classList.remove('gone');
  drawPrompt();
});
input.addEventListener('keydown', (e) => {
  const atEnd = input.selectionStart === input.value.length;
  const next = e.key === 'Tab' && !e.shiftKey;
  if (!next && !(e.key === 'ArrowRight' && atEnd && !cycle)) return;
  const typed = cycle?.typed ?? input.value;
  const found = matches(typed);
  if (!found.length) return; // With nothing to complete, Tab moves on as usual.
  e.preventDefault();
  const index = cycle ? (cycle.index + 1) % found.length : 0;
  input.value = found[index]!;
  // A single match is final. With several, Tab keeps going through them.
  cycle = next && found.length > 1 ? { typed, index } : null;
  drawPrompt();
});
options.addEventListener('pointerdown', (e) => e.preventDefault()); // Keeps focus in the prompt.
options.addEventListener('click', (e) => {
  const text = (e.target as Element).closest('button')?.textContent;
  if (!text || typing) return;
  cycle = null;
  input.value = '';
  run(text);
  drawPrompt();
});
tryButton.addEventListener('click', tryHere);
find(pane, '#demo-close').addEventListener('click', () => run(t.commands.close));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && open) run(t.commands.close);
});
addEventListener('resize', () => {
  // Turning a phone starts over with the layout that fits.
  if (narrow() !== wasNarrow) place = startingPlace();
  wasNarrow = narrow();
  arrange();
});
// iPhones draw the keyboard over the page instead of resizing it, so the page follows the visible part.
if (touch) {
  visualViewport?.addEventListener('resize', () => {
    const { height, scale } = visualViewport!;
    if (scale > 1.01) return; // Zoomed in, not a keyboard.
    document.documentElement.style.setProperty('--screen', `${height}px`);
    scrollTo(0, 0);
    arrange();
    if (document.activeElement === input) scrollToPrompt();
  });
}
term.addEventListener('transitionend', () => open && scrollToPrompt());

arrange();
drawPrompt();
if (!touch) input.focus({ preventScroll: true });
// A link such as /#tennis opens that project right away, and /#play-tennis its game.
const [, play, name = ''] = plain(decodeURIComponent(location.hash)).match(/^#(play-)?(.*)$/) ?? [];
const linked = findProject(name);
if (linked) void type(`${play ? t.commands.play : t.commands.open} ${t.names[linked.slug]}`);
