import { drawings } from './drawings';

export type AgentName = 'claude' | 'codex';
export type Part =
  | string
  | { link: string }
  | { run: string; text?: string; folder?: boolean; inside?: AgentName }
  | { drawing: keyof typeof drawings }
  | { mascot: true }
  | { accent: string; of: AgentName }
  | { step: Part[] };

function element(tag: 'span' | 'button' | 'a', className: string, content = '') {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = content;
  return el;
}

export function draw(part: Part): string | HTMLElement {
  if (typeof part === 'string') return part;
  if ('link' in part) {
    const anchor = element('a', '', part.link.replace(/^https:\/\/(www\.)?/, '')) as HTMLAnchorElement;
    anchor.href = part.link;
    return anchor;
  }
  if ('run' in part) {
    const button = element('button', part.folder ? 'folder' : '', part.text ?? part.run) as HTMLButtonElement;
    button.type = 'button';
    button.dataset.run = part.run;
    if (part.inside) button.dataset.inside = part.inside;
    return button;
  }
  if ('accent' in part) return element('span', `accent ${part.of}`, part.accent);
  if ('step' in part) {
    const step = element('span', 'step');
    step.append(...part.step.map(draw));
    return step;
  }
  const art = 'mascot' in part ? element('span', 'mascot') : element('span', 'art', drawings[part.drawing]);
  art.setAttribute('aria-hidden', 'true');
  return art;
}
