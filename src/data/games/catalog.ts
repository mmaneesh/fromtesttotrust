export interface GameListing {
  title: string;
  blurb: string;
  topic: string;
  /** Set once the game can be played. */
  href?: string;
}

export const gameCatalog: GameListing[] = [
  {
    title: 'Would you trust this PASS?',
    blurb: 'Spot the green checks that should have failed.',
    topic: 'Evals',
    href: '/games/trust-the-pass',
  },
  {
    title: 'Fix the Prompt',
    blurb: 'One bad answer, three edits. Only one passes every case.',
    topic: 'Prompt engineering',
    href: '/games/fix-the-prompt',
  },
  {
    title: 'Pack the Context',
    blurb: 'Limited room. Choose what the model gets to see.',
    topic: 'Context engineering',
    href: '/games/pack-the-context',
  },
  {
    title: 'Build the Harness',
    blurb: 'Add the checks and limits that keep an agent safe.',
    topic: 'Harness engineering',
    href: '/games/build-the-harness',
  },
  {
    title: 'Skill, Sub-agent or Agent?',
    blurb: 'Pick the right kind of help for the job.',
    topic: 'Agent design',
    href: '/games/skill-or-agent',
  },
];

export const laterGames =
  'Later: prompt caching (Hit or Miss), guardrails (Allow, Ask or Block), retrieval (Find the Source).';
