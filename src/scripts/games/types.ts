import type { text } from '../../text';

export type Terminal = (typeof text)['terminal'];
export type Side = 'left' | 'right' | 'top' | 'bottom';

/** Where the terminal sits. The demo fills the rest. */
export interface Place {
  side: Side;
  size: number;
}

export interface DemoContext {
  /** Empty area for the demo's own content. */
  stage: HTMLElement;
  /** The whole pane. Keys work while focus is inside it. */
  pane: HTMLElement;
  t: Terminal;
  place: () => Place;
  move: (place: Place) => void;
  narrow: () => boolean;
  /** Tokens spent by each command so far. */
  spent: number[];
}

/** Starts a demo and returns a function that stops it. */
export type Demo = (context: DemoContext) => () => void;

export function find<T extends Element>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
}
