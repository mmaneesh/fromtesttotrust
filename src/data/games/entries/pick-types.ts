export interface PickOption {
  kind: 'need' | 'extra' | 'harm';
  text: string;
  /** What this choice would do. Used in one-pick games. */
  note?: string;
}

export interface PickRound {
  title: string;
  scene: string;
  ask: string;
  before: string;
  why: string;
  good?: string;
  /** Said when a needed safeguard is missing. */
  again?: string;
  /** Said when a safeguard stops the job. */
  blocked?: string;
  options: PickOption[];
}

export interface PickGameData {
  slug: string;
  title: string;
  description: string;
  mode: 'one' | 'many';
  steps: [string, string];
  hint: string;
  beforeLabel: string;
  afterLabel: string;
  send: string;
  tags: Record<PickOption['kind'], string>;
  okHead: string;
  badHead: string;
  groups: { label: string; indices: number[] }[];
  ranks: { minScore: number; title: string; line: string }[];
  next: { label: string; href: string }[];
  footnote: string;
  rounds: PickRound[];
}
