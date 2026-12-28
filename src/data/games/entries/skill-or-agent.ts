// Made-up rounds, written for the game.
import type { PickGameData } from './pick-types';

export const helperGame: PickGameData = {
  slug: 'skill-or-agent',
  title: 'Skill, Sub-agent or Agent?',
  description:
    'An 8-round agent design game. Read the job, then choose a skill, a sub-agent or an agent, and see what each choice would do.',
  mode: 'one',
  steps: ['The job', 'Pick one'],
  hint: 'A skill is saved know-how. A sub-agent is a helper for a side job. An agent works toward a goal on its own.',
  beforeLabel: 'Assistant',
  afterLabel: 'What your choice does',
  send: '',
  tags: { need: 'Best fit', extra: '', harm: '' },
  okHead: 'Good fit.',
  badHead: 'There’s a better fit.',
  groups: [
    { label: 'Clear cases', indices: [0, 1, 2] },
    { label: 'Sounds like something else', indices: [3, 4] },
    { label: 'Choose by what you need', indices: [5, 6, 7] },
  ],
  ranks: [
    {
      minScore: 7,
      title: 'Agent designer',
      line: 'You use the smallest thing that does the job.',
    },
    {
      minScore: 5,
      title: 'Good instincts',
      line: 'Most of your picks fit the job.',
    },
    {
      minScore: 3,
      title: 'Agent enthusiast',
      line: 'Not every job needs an agent.',
    },
    {
      minScore: 0,
      title: 'Over-builder',
      line: 'Ask who needs to act, and who only needs to know how.',
    },
  ],
  next: [
    { label: 'Build the Harness', href: '/games/build-the-harness' },
    { label: 'Fix the Prompt', href: '/games/fix-the-prompt' },
  ],
  footnote: 'The rounds are made up for the game.',
  rounds: [
    {
      title: 'Bug report format',
      example:
        'A shared bug template everyone follows is know-how, not a new team member.',
      scene:
        'Your team writes every bug report the same way, many times a week.',
      ask: 'Write up this crash as a bug report, our way.',
      before: 'Sure. How should we set this up?',
      why: 'Repeatable know-how, used inside the chat you’re already in.',
      options: [
        {
          kind: 'need',
          text: 'Skill',
          note: 'Loaded the team’s format and wrote the report right here.',
        },
        {
          kind: 'extra',
          text: 'Sub-agent',
          note: 'A second helper started from scratch just to write one report.',
        },
        {
          kind: 'extra',
          text: 'Agent',
          note: 'It went off to run its own project. You only wanted a write-up.',
        },
      ],
    },
    {
      title: 'Code search',
      example:
        'Like asking a teammate to find every test that uses one helper and bring back just the list.',
      scene:
        'You’re mid-conversation and need to know where one function is used across 200 files.',
      ask: 'Find every place that calls this function.',
      before: 'Sure. How should we set this up?',
      why: 'A side job that reads a lot. You want the answer, not the reading.',
      options: [
        {
          kind: 'extra',
          text: 'Skill',
          note: 'The steps load here, and 200 files fill up your conversation.',
        },
        {
          kind: 'need',
          text: 'Sub-agent',
          note: 'A helper read the files on the side and brought back just the list.',
        },
        {
          kind: 'extra',
          text: 'Agent',
          note: 'More independence than a single search needs.',
        },
      ],
    },
    {
      title: 'Nightly failures',
      example:
        'Like the person on triage duty, who decides the next step from what the logs show.',
      scene:
        'Tests run every night. Someone has to look into failures and open tickets.',
      ask: 'Each night, investigate failed tests and file what you find.',
      before: 'Sure. How should we set this up?',
      why: 'A goal of its own, with next steps that depend on what it finds.',
      options: [
        {
          kind: 'extra',
          text: 'Skill',
          note: 'A skill can say how to triage, but something still has to run it.',
        },
        {
          kind: 'extra',
          text: 'Sub-agent',
          note: 'A sub-agent works for a conversation you’re having. At night there isn’t one.',
        },
        {
          kind: 'need',
          text: 'Agent',
          note: 'It reruns, reads logs, decides and files tickets without you.',
        },
      ],
    },
    {
      title: 'Release checklist',
      example:
        'A ten-step smoke test is still a checklist, even though it is long.',
      scene:
        'Before each release you follow the same ten steps and check each result.',
      ask: 'Walk through our release checklist with me.',
      before: 'Sure. How should we set this up?',
      why: 'Many steps don’t make it an agent. A known procedure you follow together is a skill.',
      options: [
        {
          kind: 'need',
          text: 'Skill',
          note: 'It followed the ten steps with you, pausing where you need to decide.',
        },
        {
          kind: 'extra',
          text: 'Sub-agent',
          note: 'The checklist ran out of sight, so you couldn’t step in.',
        },
        {
          kind: 'extra',
          text: 'Agent',
          note: 'It may choose its own steps, when you want exactly these ten.',
        },
      ],
    },
    {
      title: 'Test rules',
      example:
        'Coding standards help most while you write the test, not after.',
      scene:
        'Your team has rules for test code. You are writing a test together with the assistant.',
      ask: 'Check this test against our rules as we go.',
      before: 'Sure. How should we set this up?',
      why: '“Check” sounds like a separate reviewer, but you want the rules applied while you work.',
      options: [
        {
          kind: 'need',
          text: 'Skill',
          note: 'It loaded your rules and applied them line by line as you wrote.',
        },
        {
          kind: 'extra',
          text: 'Sub-agent',
          note: 'It reviewed in its own space and came back later, not as you typed.',
        },
        {
          kind: 'extra',
          text: 'Agent',
          note: 'It rewrote the test on its own. You wanted to write it yourself.',
        },
      ],
    },
    {
      title: 'Fresh review',
      example:
        'A second tester who did not write the plan spots gaps its authors miss.',
      scene:
        'You and the assistant wrote a test plan together. You want it challenged.',
      ask: 'Review this plan as if you’ve never seen it.',
      before: 'Sure. How should we set this up?',
      why: 'A reviewer with a clean context isn’t swayed by your earlier reasoning.',
      options: [
        {
          kind: 'extra',
          text: 'Skill',
          note: 'A review checklist helps, but the same context wrote the plan.',
        },
        {
          kind: 'need',
          text: 'Sub-agent',
          note: 'A helper that never saw your discussion found two gaps.',
        },
        {
          kind: 'extra',
          text: 'Agent',
          note: 'Too much for one review of one plan.',
        },
      ],
    },
    {
      title: 'Three libraries',
      example:
        'Three people can each try one tool at the same time, then compare notes.',
      scene: 'You’re choosing between three test libraries.',
      ask: 'Compare all three and tell me the trade-offs.',
      before: 'Sure. How should we set this up?',
      why: 'Separate research jobs can run side by side and report back.',
      options: [
        {
          kind: 'extra',
          text: 'Skill',
          note: 'A comparison template helps, but the reading still happens one at a time, here.',
        },
        {
          kind: 'need',
          text: 'Sub-agent',
          note: 'Three helpers read one library each, at the same time.',
        },
        {
          kind: 'extra',
          text: 'Agent',
          note: 'One long-running worker is slower and more than you need.',
        },
      ],
    },
    {
      title: 'Support inbox',
      example:
        'Like a tester on support rotation, where each ticket needs a different path.',
      scene:
        'Requests arrive all day. Each needs looking up, a decision, and a reply or a handover.',
      ask: 'Handle the support inbox.',
      before: 'Sure. How should we set this up?',
      why: 'Open-ended work where each case needs its own decisions.',
      options: [
        {
          kind: 'extra',
          text: 'Skill',
          note: 'It knows your reply style, but nobody is working the inbox.',
        },
        {
          kind: 'extra',
          text: 'Sub-agent',
          note: 'It can research one case, but someone has to keep asking.',
        },
        {
          kind: 'need',
          text: 'Agent',
          note: 'It takes each request from start to finish and hands over the hard ones.',
        },
      ],
    },
  ],
};
