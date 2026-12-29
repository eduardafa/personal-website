import type { text } from '../../text';

export type Terminal = (typeof text)['terminal'];
export type Side = 'left' | 'right' | 'top' | 'bottom';

export interface Place {
  side: Side;
  size: number;
}

export interface DemoContext {
  stage: HTMLElement;
  pane: HTMLElement;
  t: Terminal;
  place: () => Place;
  move: (place: Place) => void;
  narrow: () => boolean;
  spent: number[];
}

export type Demo = (context: DemoContext) => () => void;

export function find<T extends Element>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
}
