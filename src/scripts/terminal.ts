import { links } from '../links';
import { closest } from './closest';
import { drawings } from './drawings';
import { drums } from './games/drums';
import { snapfit } from './games/snapfit';
import { tennis } from './games/tennis';
import { tokenbar } from './games/tokenbar';
import { find, type Demo, type Place, type Terminal } from './games/types';
import { tour, type Stop } from './tour';

export interface HomeData {
  t: Terminal;
  about: string;
  career: string;
  glance: string;
  files: Record<string, { text: string; page: string }>;
  projects: { slug: Slug; title: string; tagline: string; stack: string; page: string; repo: string; live?: string; tour: Stop[] }[];
}
type Slug = keyof Terminal['names'];
type Folder = Slug | 'home';
type Part = string | { link: string } | { run: string; text?: string; folder?: boolean; inClaude?: boolean } | { drawing: keyof typeof drawings } | { mascot: true } | { accent: string } | { step: Part[] };
interface Entry { path: string; command: string; answer: Part[]; asked?: boolean }

const games: Record<Slug, { demo: Demo; hint: 'snapfit' | 'drums' | 'tokenbar' | 'tennis' }> = {
  snapfit: { demo: snapfit, hint: 'snapfit' },
  'e-drum-practice-coach': { demo: drums, hint: 'drums' },
  tokenbar: { demo: tokenbar, hint: 'tokenbar' },
  'herdr-tennis': { demo: tennis, hint: 'tennis' },
};
const aliases: Record<Slug, string[]> = {
  snapfit: ['snap'],
  'e-drum-practice-coach': ['drums', 'drum', 'edrum', 'coach'],
  tokenbar: ['token', 'tokens'],
  'herdr-tennis': ['tennis', 'herdr'],
};
const verbs: Record<string, string> = {
  help: 'help', open: 'open', play: 'play', close: 'close', exit: 'close',
  clear: 'clear', cls: 'clear', about: 'about', cat: 'cat', git: 'git', neofetch: 'neofetch', claude: 'claude', ls: 'ls', whoami: 'whoami', github: 'github',
  contact: 'contact', linkedin: 'contact',
  resume: 'resume', cv: 'resume', sudo: 'sudo',
  pwd: 'pwd', cd: 'cd', echo: 'echo', date: 'date', history: 'history', rm: 'rm', vim: 'vim', vi: 'vim',
};
const unlisted = ['sudo', 'resume', 'pwd', 'echo', 'date', 'history', 'rm', 'vim'];

const { t, about, career, glance, files, projects } = JSON.parse(find(document, '#home-data').textContent!) as HomeData;
const shell = find<HTMLElement>(document, '#shell');
const term = find<HTMLElement>(document, '#terminal');
const pane = find<HTMLElement>(document, '#demo');
const log = find<HTMLElement>(document, '#log');
const form = find<HTMLFormElement>(document, '#prompt');
const sign = find<HTMLElement>(form, '.sign');
const claudeSign = find<HTMLElement>(form, '#claude-sign');
const input = find<HTMLInputElement>(document, '#command');
const ghost = find<HTMLElement>(document, '#ghost');
const cursor = find<HTMLElement>(document, '#cursor');
const options = find<HTMLElement>(document, '#options');
const tryButton = find<HTMLButtonElement>(document, '#demo-try');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
const narrow = () => innerWidth < 560;
const promptStripPx = 104;
const visitKey = 'terminal';

const spent: number[] = [];
const past: string[] = [];
const questions: string[] = [];
let entries: Entry[] = [];
let recalled: { index: number; draft: string } | null = null;
let folder: Folder = 'home';
let inClaude = false;
let open: Slug | null = null;
let playing = false;
let stop: (() => void) | null = null;
let place: Place = { side: 'left', size: 0.5 };
let typing = false;
let wasNarrow = narrow();

const folderPath = () => (folder === 'home' ? '~' : `~/${t.names[folder]}`);
const placeholder = () => {
  if (inClaude) return t.claude.placeholder;
  if (folder !== 'home') return t.placeholderFolder;
  const afterFirstCommand = past.length === 1 && !plain(past[0]!).startsWith('sudo hire');
  return afterFirstCommand ? t.placeholderNext : t.placeholder;
};
const plain = (text: string) => text.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const suggestions = [
  t.commands.help, 'ls', 'whoami', t.commands.contact, 'github', t.commands.about, t.commands.close, t.commands.clear, 'cls',
  'git log', 'neofetch', 'claude', t.sudoHire,
];
const pathSuggestions = () =>
  folder === 'home'
    ? [...Object.keys(files).map((name) => `cat ${name}`), ...['cd', t.commands.open, t.commands.play].flatMap((verb) => projects.map(({ slug }) => `${verb} ${t.names[slug]}`))]
    : [t.commands.open, t.commands.play, 'cat README.md', 'cd ..'];
const otherSpellings = Object.keys(verbs).filter((word) => !unlisted.includes(verbs[word]!));

function findProject(word: string) {
  if (!word) return undefined;
  const exact = projects.find(({ slug }) => slug === word || aliases[slug].includes(word));
  return exact ?? (word.length > 1 ? projects.find(({ slug }) => [slug, ...aliases[slug]].some((a) => a.startsWith(word))) : undefined);
}

function arrange() {
  const put = (el: HTMLElement, x: number, y: number, w: number, h: number) =>
    Object.assign(el.style, { left: `${x * 100}%`, top: `${y * 100}%`, width: `${w * 100}%`, height: `${h * 100}%` });
  if (!open) return put(term, 0, 0, 1, 1);
  const { side } = place;
  const strip = narrow() && !(playing && open === 'snapfit');
  const size = strip ? promptStripPx / shell.clientHeight : place.size;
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
function showLastAnswer() {
  scrollToPrompt();
  const answer = log.lastElementChild as HTMLElement | null;
  if (answer && answer.offsetHeight > log.clientHeight) log.scrollTop += answer.getBoundingClientRect().top - log.getBoundingClientRect().top;
}

const startingPlace = (): Place => (narrow() ? { side: 'top', size: 1 / 3 } : { side: 'left', size: playing || innerWidth < 1000 ? 0.5 : 0.4 });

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

function tryHere() {
  const project = projects.find(({ slug }) => slug === open);
  if (!project?.live) return;
  stop?.();
  stop = null;
  const frame = document.createElement('iframe');
  Object.assign(frame, { src: project.live, title: project.title, allow: 'midi; autoplay' });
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
  find(pane, '#stage').replaceChildren();
  cursor.classList.remove('gone');
  arrange();
  (touch ? term : input).focus({ preventScroll: true });
  return true;
}

function draw(part: Part): string | HTMLElement {
  if (typeof part === 'string') return part;
  if ('link' in part) {
    const anchor = document.createElement('a');
    anchor.href = part.link;
    anchor.textContent = part.link.replace(/^https:\/\/(www\.)?/, '');
    return anchor;
  }
  if ('run' in part) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.run = part.run;
    button.classList.toggle('in-claude', !!part.inClaude);
    button.textContent = part.text ?? part.run;
    button.classList.toggle('folder', !!part.folder);
    return button;
  }
  if ('accent' in part) {
    const accent = document.createElement('span');
    accent.className = 'accent';
    accent.textContent = part.accent;
    return accent;
  }
  if ('step' in part) {
    const step = document.createElement('span');
    step.className = 'step';
    step.append(...part.step.map(draw));
    return step;
  }
  const art = document.createElement('span');
  art.className = 'mascot' in part ? 'mascot' : 'art';
  art.setAttribute('aria-hidden', 'true');
  if ('drawing' in part) art.textContent = drawings[part.drawing];
  return art;
}

function addToLog({ path, command, answer, asked }: Entry) {
  const entry = document.createElement('div');
  const line = document.createElement('p');
  const output = document.createElement('pre');
  if (asked) {
    line.className = 'asked';
    line.append(`> ${command}`);
  } else {
    const signThen = sign.cloneNode(true) as HTMLElement;
    signThen.hidden = false;
    find(signThen, 'b').textContent = path;
    line.append(signThen, ` ${command}`);
  }
  output.append(...answer.map(draw));
  entry.append(line, output);
  log.append(entry);
  spent.push(Math.ceil((command.length + output.textContent.length) / 4));
  return output;
}

function print(command: string, ...answer: Part[]) {
  const entry = { path: folderPath(), command, answer, asked: inClaude };
  entries.push(entry);
  addToLog(entry).querySelectorAll<HTMLElement>('.step').forEach((step, i) => {
    step.style.animationDelay = `${i * 0.5}s`;
    step.classList.add('appearing');
  });
  if (entries.length > 50) {
    entries.shift();
    log.firstElementChild?.remove();
  }
}

function clear() {
  entries = [];
  log.replaceChildren();
}

function help() {
  const c = t.commands;
  const rows: [string[], string][] = [
    [['ls', `cd ${t.names['e-drum-practice-coach']}`], t.help.ls],
    [[`${c.open} ${t.names['e-drum-practice-coach']}`], t.help.open],
    [['cat about.txt'], t.help.cat],
    [[t.sudoHire], t.help.hire],
    [[c.contact, 'github'], t.help.contact],
    [['git log'], t.help.career],
    [['neofetch', 'claude'], t.help.drawings],
    [[`${c.play} ${t.names['herdr-tennis']}`], t.help.play],
    [[c.clear], t.help.clear],
  ];
  const answer = rows.flatMap(([commands, text], i): Part[] => [
    i ? '\n' : '',
    ...commands.flatMap((run, j): Part[] => (j ? [', ', { run }] : [{ run }])),
    ' '.repeat(19 - commands.join(', ').length) + text,
  ]);
  return touch ? answer : [...answer, `\n${'Tab, Up'.padEnd(19)}${t.help.keys}`];
}

function followPath(path: string): Folder | 'above' | undefined {
  const fromHome = ['~', t.folder].find((start) => path === start || path.startsWith(`${start}/`));
  if (!fromHome && path.startsWith('/')) return ['/', '/home', '/home/'].includes(path) ? 'above' : undefined;
  let here: Folder = fromHome ? 'home' : folder;
  for (const part of path.slice(fromHome?.length ?? 0).split('/')) {
    if (['', '.'].includes(part)) continue;
    if (part === '..') {
      if (here === 'home') return 'above';
      here = 'home';
      continue;
    }
    const project = here === 'home' ? projects.find(({ slug }) => t.names[slug] === part) : undefined;
    if (!project) return undefined;
    here = project.slug;
  }
  return here;
}

function findFile(path: string): { text: string; page: string; drawing?: Slug } | undefined {
  const [, parent = '', name = ''] = path.match(/^(.*\/)?([^/]*)$/) ?? [];
  const place = followPath(parent);
  if (place === 'home') return Object.hasOwn(files, name) ? files[name] : undefined;
  const project = projects.find(({ slug }) => slug === place);
  return project && name === 'readme.md' ? { text: `${project.tagline}\n${project.stack}`, page: project.page, drawing: project.slug } : undefined;
}

function enter(next: Folder) {
  folder = next;
  find(sign, 'b').textContent = folderPath();
}

function fromHere(command: string) {
  const [verb, path = ''] = command.split(' ');
  const [top = ''] = path.split('/');
  const isPath = Object.hasOwn(files, path) || projects.some(({ slug }) => t.names[slug] === top);
  if (folder === 'home' || !isPath) return command;
  const here = t.names[folder];
  if (top !== here) return `${verb} ../${path}`;
  return `${verb} ${path.slice(here.length + 1) || '.'}`;
}

function changeFolder(command: string, path: string) {
  const next = followPath(path || '~');
  if (next === 'above') return print(command, t.noPlaceLikeHome);
  if (!next) return print(command, `cd: ${path}: ${findFile(path) ? t.notFolder : t.noFile}`);
  print(command, ['', '~', '~/'].includes(path) ? t.noPlaceLikeHome : '');
  enter(next);
}

const spaced = (parts: Part[]) => parts.flatMap((part, i) => (i ? ['  ', part] : [part]));

function list(command: string, path: string) {
  const place = followPath(path);
  if (findFile(path)) print(command, path);
  else if (!place) print(command, `ls: ${path}: ${t.noFile}`);
  else if (place === 'above') print(command, `ls: ${path}: ${t.denied}`);
  else if (place === 'home') {
    const folders = projects.map(({ slug }): Part => ({ run: `cd ${t.names[slug]}`, text: `${t.names[slug]}/`, folder: true }));
    const names = Object.keys(files).map((name): Part => ({ run: `cat ${name}`, text: name }));
    print(command, ...spaced(folders), '\n', ...spaced(names));
  }
  else print(command, { run: `cat ${t.names[place]}/README.md`, text: 'README.md' });
}

function switchPrompt(toClaude: boolean) {
  inClaude = toClaude;
  sign.hidden = toClaude;
  claudeSign.hidden = !toClaude;
  form.classList.toggle('in-claude', toClaude);
  recalled = null;
}

function openClaude(command: string) {
  print(command, { mascot: true }, `${t.claude.header}\n${folderPath()}`);
  switchPrompt(true);
}

function leaveClaude() {
  if (inClaude) switchPrompt(false);
}

function closeProject() {
  if (inClaude) hide();
  else run(t.commands.close);
}

function askPermission(): Part {
  const choices = t.claude.choices.flatMap((text, i): Part[] => [`\n  ${i ? ' ' : '>'} `, { run: `${i + 1}`, text: `${i + 1}. ${text}`, inClaude: true }]);
  return { step: [`● Bash(${t.sudoHire})\n\n  ${t.claude.proceed}`, ...choices] };
}

function ask(question: string) {
  const c = t.claude;
  const words = plain(question).replace(/^\//, '');
  if (['exit', 'quit'].includes(words)) {
    print(question, `${c.resume} `, { run: 'claude' });
    leaveClaude();
  } else if (['clear', 'cls'].includes(words)) clear();
  else if (['help', '?'].includes(words)) print(question, c.help);
  else if (['1', '2', 'y', 'yes'].includes(words)) print(question, `● Bash(${t.sudoHire})\n  ⎿  ${t.hired} `, { link: links.linkedin });
  else if (['3', 'n', 'no'].includes(words)) print(question, { step: [`● ${c.tryAgain}\n`] }, askPermission());
  else if (/hire|hiring|recruit|eduarda/.test(words)) {
    print(
      question,
      { step: ['● Read(', { run: 'cat experience.txt', text: 'experience.txt' }, `)\n  ⎿  ${c.read}\n`] },
      { step: [`● Search("${c.search}")\n  ⎿  ${c.found}\n`] },
      askPermission(),
    );
  } else {
    const { tokenbar } = t.names;
    print(
      question,
      { step: [`● ${c.cutShort}\n\n`] },
      { step: ['  ', { accent: c.limit }, `\n  ${c.builtForThis} `, { run: `${t.commands.open} ${tokenbar}` }, `\n  ${c.toLeave} `, { run: 'exit', inClaude: true }] },
    );
  }
  scrollToPrompt();
}

function today() {
  const [weekday, month, day, year, time] = new Date().toString().split(' ');
  return [weekday, month, day, time, year].join(' ');
}

function run(raw: string) {
  const command = raw.trim();
  if (!command) return;
  if (inClaude) return ask(command);
  const [first = '', ...rest] = plain(command).split(/\s+/);
  const second = rest.find((word) => !word.startsWith('-')) ?? '';
  const verb = verbs[first];
  const file = verb === 'cat' || verb === 'open' ? findFile(second) : undefined;
  if (file && verb === 'open') {
    print(command, '');
    location.href = file.page;
    return;
  }
  if (file) {
    print(command, ...(file.drawing ? [{ drawing: file.drawing }] : []), `${t.readMore} `, { link: file.page }, `\n${file.text}`);
    showLastAnswer();
    return;
  }
  const project = verb === 'open' || verb === 'play' ? projects.find(({ slug }) => slug === followPath(second)) : undefined;
  if (project) {
    print(command, t.opened);
    show(project, verb === 'play');
  } else if (verb === 'clear') clear();
  else if (verb === 'close') print(command, hide() ? t.closed : t.nothingOpen);
  else if (verb === 'cat') print(command, second ? `cat: ${second}: ${followPath(second) ? t.isFolder : t.noFile}` : t.catWhat);
  else if (verb === 'ls') list(command, second);
  else if (verb === 'git') print(command, second === 'log' ? career : t.gitWhat);
  else if (verb === 'neofetch') print(command, { drawing: 'e-drum-practice-coach' }, glance);
  else if (verb === 'claude') openClaude(command);
  else if (verb === 'whoami') print(command, t.whoami);
  else if (verb === 'github') print(command, { link: links.github });
  else if (verb === 'contact') print(command, { link: links.linkedin });
  else if (verb === 'resume') print(command, `${first}: eduarda.pdf: ${t.noFile}`);
  else if (verb === 'sudo') {
    if (second === 'hire') print(command, `${t.hired} `, { link: links.linkedin });
    else print(command, t.notSudoer);
  }
  else if (verb === 'pwd') print(command, folder === 'home' ? t.folder : `${t.folder}/${t.names[folder]}`);
  else if (verb === 'cd') changeFolder(command, second);
  else if (verb === 'echo') print(command, command.slice(first.length).trim().replace(/^(["'])(.*)\1$/, '$2'));
  else if (verb === 'date') print(command, today());
  else if (verb === 'history') print(command, past.map((earlier, i) => `${String(i + 1).padStart(3)}  ${earlier}`).join('\n'));
  else if (verb === 'rm') print(command, t.readOnly);
  else if (verb === 'vim') print(command, t.vim);
  else if (verb === 'help') print(command, ...help());
  else if (verb === 'about') location.href = about;
  else if ((verb === 'open' || verb === 'play') && second && !followPath(second)) print(command, `${verb}: ${second}: ${t.noFile}`);
  else if (verb === 'open') print(command, t.openWhat);
  else if (verb === 'play') print(command, t.playWhat);
  else if (followPath(first)) print(command, `${first}: ${t.isFolder}`);
  else {
    const guess = closest(first, Object.keys(verbs).filter((word) => verbs[word] !== 'resume'));
    if (guess) print(command, `${first}: ${t.notFound} ${t.didYouMean} `, { run: [guess, ...command.split(/\s+/).slice(1)].join(' ') }, '?');
    else print(command, `${first}: ${t.notFound} ${t.tryNext} `, { run: t.commands.help }, '.');
  }
  showLastAnswer();
}

const earlier = () => (inClaude ? questions : past);

function remember(command: string) {
  recalled = null;
  if (command.trim() && command !== earlier().at(-1)) earlier().push(command);
}

function recall(step: 1 | -1) {
  const index = (recalled?.index ?? earlier().length) + step;
  if (index < 0 || index > earlier().length) return;
  recalled = { index, draft: recalled?.draft ?? input.value };
  input.value = earlier()[index] ?? recalled.draft;
  cycle = null;
  drawPrompt();
}

let cycle: { typed: string; index: number } | null = null;

function matches(typed: string) {
  const start = plain(typed);
  if (inClaude) return t.claude.suggestions.filter((text) => text.toLowerCase() !== start && text.toLowerCase().startsWith(start));
  if (!start) return [];
  const fits = (list: string[]) => list.filter((s) => s.toLowerCase() !== start && s.toLowerCase().startsWith(start));
  const main = fits([...suggestions, ...pathSuggestions()]);
  return main.length ? main : fits(otherSpellings);
}

function drawPrompt() {
  const value = input.value;
  const found = typing ? [] : matches(cycle?.typed ?? value);
  const rest = cycle ? '' : (found[0]?.slice(value.length) ?? '');
  ghost.textContent = value ? ' '.repeat(value.length) + rest : `  ${placeholder()}`;
  cursor.style.left = `${input.selectionStart ?? value.length}ch`;
  options.replaceChildren(
    ...found.map((text, i) => {
      const option = document.createElement('button');
      option.type = 'button';
      option.tabIndex = -1;
      option.textContent = text;
      option.classList.toggle('chosen', i === cycle?.index);
      return option;
    }),
  );
  options.querySelector('.chosen')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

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
  remember(command);
  run(command);
  typing = false;
  drawPrompt();
}

function saveVisit() {
  try {
    sessionStorage.setItem(visitKey, JSON.stringify({ entries, past, folder }));
  } catch {
    return;
  }
}

function restoreVisit() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(visitKey) ?? 'null') as { entries: Entry[]; past: string[]; folder: Folder } | null;
    if (!saved) return;
    saved.entries.forEach(addToLog);
    entries = saved.entries;
    past.push(...saved.past);
    enter(saved.folder);
    scrollToPrompt();
  } catch {
    clear();
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (typing) return;
  const command = input.value;
  cycle = null;
  input.value = '';
  remember(command);
  run(command);
  drawPrompt();
});
input.addEventListener('input', () => {
  recalled = null;
  cycle = null;
  drawPrompt();
});
document.addEventListener('selectionchange', () => {
  if (document.activeElement === input) cursor.style.left = `${input.selectionStart ?? 0}ch`;
});
term.addEventListener('click', (e) => {
  const selectingText = !getSelection()?.isCollapsed;
  if (selectingText || (e.target as Element).closest('a, button, input')) return;
  input.focus({ preventScroll: true });
});
input.addEventListener('focus', () => {
  cursor.classList.remove('gone');
  drawPrompt();
});
input.addEventListener('keydown', (e) => {
  const shortcut = e.ctrlKey && !e.shiftKey && !e.altKey && !e.metaKey ? e.key.toLowerCase() : '';
  if (shortcut === 'l' && entries.length) {
    e.preventDefault();
    clear();
    return;
  }
  const copying = input.selectionStart !== input.selectionEnd || !getSelection()?.isCollapsed;
  if (shortcut === 'c' && (input.value || inClaude) && !copying && !typing) {
    e.preventDefault();
    if (input.value) print(`${input.value}^C`);
    else leaveClaude();
    input.value = '';
    recalled = null;
    cycle = null;
    drawPrompt();
    scrollToPrompt();
    return;
  }
  if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
    if (!typing) recall(e.key === 'ArrowUp' ? -1 : 1);
    return;
  }
  const atEnd = input.selectionStart === input.value.length;
  const next = e.key === 'Tab' && !e.shiftKey;
  if (!next && !(e.key === 'ArrowRight' && atEnd && !cycle)) return;
  if (next && !input.value) return;
  const typed = cycle?.typed ?? input.value;
  const found = matches(typed);
  if (!found.length) return;
  e.preventDefault();
  const index = cycle ? (cycle.index + 1) % found.length : 0;
  input.value = found[index]!;
  cycle = next && found.length > 1 ? { typed, index } : null;
  drawPrompt();
});
options.addEventListener('pointerdown', (e) => e.preventDefault());
log.addEventListener('mousedown', (e) => {
  if ((e.target as Element).closest('button')) e.preventDefault();
});
log.addEventListener('click', async (e) => {
  const button = (e.target as Element).closest('button');
  const command = button?.dataset.run;
  if (!command || typing) return;
  if (button.classList.contains('in-claude')) {
    if (!inClaude) await type('claude');
    await type(command);
    return;
  }
  leaveClaude();
  await type(fromHere(command));
  if (command.startsWith('cd ')) await type('ls');
});
addEventListener('pagehide', saveVisit);
options.addEventListener('click', (e) => {
  const text = (e.target as Element).closest('button')?.textContent;
  if (!text || typing) return;
  cycle = null;
  input.value = '';
  remember(text);
  run(text);
  drawPrompt();
});
tryButton.addEventListener('click', tryHere);
find(pane, '#demo-close').addEventListener('click', closeProject);
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && open) closeProject();
});
addEventListener('resize', () => {
  if (narrow() !== wasNarrow) place = startingPlace();
  wasNarrow = narrow();
  arrange();
});
// iPhones draw the keyboard over the page instead of resizing it, so the page follows the visible part.
if (touch) {
  visualViewport?.addEventListener('resize', () => {
    const { height, scale } = visualViewport!;
    const zoomedIn = scale > 1.01;
    if (zoomedIn) return;
    document.documentElement.style.setProperty('--screen', `${height}px`);
    scrollTo(0, 0);
    arrange();
    if (document.activeElement === input) scrollToPrompt();
  });
}
term.addEventListener('transitionend', () => open && scrollToPrompt());

arrange();
restoreVisit();
drawPrompt();
if (!touch) input.focus({ preventScroll: true });
const [, play, name = ''] = plain(decodeURIComponent(location.hash)).match(/^#(play-)?(.*)$/) ?? [];
const linked = findProject(name);
if (linked) void type(fromHere(`${play ? t.commands.play : t.commands.open} ${t.names[linked.slug]}`));
