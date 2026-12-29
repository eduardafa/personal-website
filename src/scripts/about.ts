const tabs = [...document.querySelectorAll<HTMLAnchorElement>('.tabs a')];
const sections = [...document.querySelectorAll<HTMLElement>('.panes > section')];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const msPerLetter = 22;
let stopTyping = () => {};

function type(section: HTMLElement) {
  const line = section.querySelector<HTMLElement>('.command')!;
  const command = line.textContent!;
  let letters = 0;
  const timer = setInterval(() => {
    line.textContent = command.slice(0, ++letters);
    if (letters > command.length + 2) stopTyping();
  }, msPerLetter);
  line.textContent = '';
  section.classList.add('typing');
  stopTyping = () => {
    clearInterval(timer);
    line.textContent = command;
    section.classList.remove('typing');
    stopTyping = () => {};
  };
}

function open(section: HTMLElement) {
  stopTyping();
  for (const other of sections) other.classList.toggle('open', other === section);
  for (const tab of tabs) {
    if (tab.hash === `#${section.id}`) tab.setAttribute('aria-current', 'true');
    else tab.removeAttribute('aria-current');
  }
}

function openFromAddress() {
  const section = sections.find(({ id }) => `#${id}` === location.hash);
  if (section) open(section);
  else if (!location.hash) open(sections[0]!);
}

for (const tab of tabs) {
  tab.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (tab.hasAttribute('aria-current')) return;
    history.pushState(null, '', tab.hash);
    openFromAddress();
    scrollTo(0, 0);
    if (!calm.matches) type(sections.find(({ id }) => `#${id}` === tab.hash)!);
  });
}
addEventListener('popstate', openFromAddress);
openFromAddress();
