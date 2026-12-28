export interface GameMessage {
  role: string;
  text: string;
  kind: 'me' | 'bot' | 'sys' | 'bot-none';
}

export interface MeaningOption {
  text: string;
  isRight: boolean;
  checkPassed: boolean;
  checkLabel: string;
}

export interface GameBonus {
  prompt: string;
  options: string[];
  correctIndex: number;
  correctHead: string;
  wrongHead: string;
  explanation: string;
}

export interface GameRound {
  level: 0 | 1 | 2 | 3;
  levelName: string;
  title: string;
  subtitle: string;
  chip?: string;
  messages: GameMessage[];
  checkText?: string;
  trust?: boolean;
  optionsPrompt?: string;
  options?: MeaningOption[];
  explanation: string;
  /** A short testing example, shown after right and wrong answers. */
  example: string;
  betterCheck?: string;
  bonus?: GameBonus;
}

export interface GameRank {
  minScore?: number;
  condition?: 'skeptic';
  title: string;
  line: string;
}

export interface GameDefinition {
  id: string;
  title: string;
  eyebrow: string;
  groups: { label: string; indices: number[] }[];
  rounds: GameRound[];
  ranks: GameRank[];
  endCta: {
    heading: string;
    body: string;
    command: string;
    linkLabel: string;
    linkHref: string;
    footnote: string;
  };
}
