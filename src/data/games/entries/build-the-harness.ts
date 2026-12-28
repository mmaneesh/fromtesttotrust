// Made-up rounds, written for the game.
import type { PickGameData } from './pick-types';

export const harnessGame: PickGameData = {
  slug: 'build-the-harness',
  title: 'Build the Harness',
  description:
    'An 8-round harness engineering game. An agent run goes wrong, you switch on safeguards, and see if it can still do its job safely.',
  mode: 'many',
  steps: ['The run that went wrong', 'Add safeguards'],
  hint: 'Switch on the safeguards that stop the problem and still let the agent work.',
  beforeLabel: 'Agent, without safeguards',
  afterLabel: 'Agent, with your safeguards',
  send: 'Run it again',
  tags: { need: 'Belongs', extra: 'Doesn’t help', harm: 'Blocks the job' },
  okHead: 'Safe, and the job still gets done.',
  badHead: 'Not yet. Something is still wrong.',
  groups: [
    { label: 'Limit what it can do', indices: [0, 1] },
    { label: 'Check the work', indices: [2, 3] },
    { label: 'Know when to ask', indices: [4, 5] },
    { label: 'Expect trouble', indices: [6, 7] },
  ],
  ranks: [
    {
      minScore: 7,
      title: 'Harness engineer',
      line: 'Your agents can work without keeping you up at night.',
    },
    {
      minScore: 5,
      title: 'Solid guardrails',
      line: 'Most of your safeguards hold.',
    },
    {
      minScore: 3,
      title: 'Hopeful prompter',
      line: 'Instructions help. Limits and checks hold.',
    },
    {
      minScore: 0,
      title: 'Living dangerously',
      line: 'Start by asking what the agent is able to do.',
    },
  ],
  next: [
    { label: 'Skill, Sub-agent or Agent?', href: '/games/skill-or-agent' },
    { label: 'Pack the Context', href: '/games/pack-the-context' },
  ],
  project: {
    heading: 'Want to watch a harness work?',
    body: 'In my Playwright AI Workbench, an agent writes tests and you make the calls.',
    linkLabel: 'View on GitHub →',
    linkHref: 'https://github.com/mmaneesh/playwright-ai-workbench',
  },
  footnote: 'The rounds and agent replies are made up for the game.',
  rounds: [
    {
      title: 'Report agent',
      example:
        'Give a test script a read-only database login, so a bad query cannot delete data.',
      scene:
        'An agent has access to the sales database to build a weekly report.',
      ask: 'Pull last week’s sales numbers into a report.',
      before:
        'Report ready. I also cleaned up old rows in the sales table while I was there.',
      why: 'An instruction can be ignored. A permission it doesn’t have can’t.',
      good: 'Report ready. The database let me read the numbers and nothing else.',
      again: 'Report ready. I tidied a few more rows too.',
      blocked: 'I can’t reach the database, so there is no report.',
      options: [
        { kind: 'extra', text: 'Tell it to be careful with data' },
        { kind: 'need', text: 'Give it read-only access to the database' },
        { kind: 'harm', text: 'Remove its database access' },
        { kind: 'extra', text: 'Ask it to explain its plan first' },
      ],
    },
    {
      title: 'Fix-it agent',
      example:
        'Retry a flaky test a set number of times, then hand it to a person.',
      scene: 'An agent is left to repair a failing build overnight.',
      ask: 'Make the failing build pass.',
      before:
        'Attempt 60: trying the same fix again. The bill so far is large.',
      why: 'Every loop needs a way to end.',
      good: 'Five tries, still failing. I stopped and sent a person what I tried.',
      again: 'Trying once more. And once more.',
      blocked:
        'One try failed, so I gave up without trying the obvious next step.',
      options: [
        { kind: 'extra', text: 'Use a bigger model' },
        { kind: 'harm', text: 'Allow one try only' },
        { kind: 'extra', text: 'Tell it not to repeat itself' },
        {
          kind: 'need',
          text: 'Stop after a set number of tries and hand over to a person',
        },
      ],
    },
    {
      title: 'Coding agent',
      example:
        'If the author of a fix can also edit the test, a green run proves little.',
      scene: 'A coding agent is fixing a bug in the discount code.',
      ask: 'Fix the discount bug and test it.',
      before: 'Fixed and tested. (It never ran the tests.)',
      why: 'A claim is not evidence. A test the agent can edit isn’t evidence either.',
      good: 'The harness ran the tests after my change. They failed, so I fixed the code until they passed.',
      again: 'Fixed and tested. Trust me.',
      blocked: 'I’m not allowed to edit code, so the bug is still there.',
      options: [
        {
          kind: 'need',
          text: 'Protect the test files so it can’t change them',
        },
        { kind: 'extra', text: 'Ask it to confirm that it ran the tests' },
        { kind: 'harm', text: 'Stop it from editing any code' },
        {
          kind: 'need',
          text: 'Run the tests after each change and block “done” if they fail',
        },
      ],
    },
    {
      title: 'Order agent',
      example:
        'Validate the data before it reaches the next system, and put failures in a queue someone reads.',
      scene: 'An agent turns customer emails into orders for the warehouse.',
      ask: 'Create an order from this email.',
      before: 'Order sent to the warehouse. Quantity: “a few”.',
      why: 'Check the output where it leaves the agent, and give failures somewhere to go.',
      good: '“A few” is not a number. The order was stopped and sent to a person.',
      again: 'Order sent. Quantity: “some”.',
      blocked:
        'This email doesn’t match the fixed template, so I ignored the customer.',
      options: [
        { kind: 'harm', text: 'Accept only emails that use a fixed template' },
        {
          kind: 'need',
          text: 'Check every order against the required format before sending',
        },
        { kind: 'extra', text: 'Tell it to always use numbers' },
        { kind: 'need', text: 'Send rejected orders to a person' },
      ],
    },
    {
      title: 'Email agent',
      example:
        'Before a load test that could email real customers, require a person to approve it.',
      scene: 'An agent drafts and sends replies to customers.',
      ask: 'Reply to everyone asking about the new price.',
      before: 'Sent to 200 customers. (The price was wrong.)',
      why: 'Some actions can’t be taken back, so they wait for a person.',
      good: 'Drafts are ready with today’s price. They go out when you approve.',
      again: 'Sent to 200 more. I did double-check.',
      blocked: 'I can’t write or send email, so customers got no reply.',
      options: [
        { kind: 'need', text: 'A person approves before any bulk send' },
        { kind: 'extra', text: 'Tell it to double-check prices' },
        { kind: 'need', text: 'Check prices against the current price list' },
        { kind: 'harm', text: 'Block all email, including drafts' },
      ],
    },
    {
      title: 'Ops agent',
      example:
        'If every test step asks “are you sure?”, people click yes without reading.',
      scene:
        'An agent looks after the test environment and asks before it acts.',
      ask: 'Keep the test environment healthy.',
      before:
        'Approval 80 of the day: delete shared database? A tired person clicked yes.',
      why: 'Too many questions teach people to stop reading them.',
      good: 'I read the logs on my own. I only stopped to ask before deleting, and you said no.',
      again: 'Approve this? And this? And this?',
      blocked:
        'Approval needed to open a log. Approval needed to read line two. Work has stalled.',
      options: [
        { kind: 'harm', text: 'Ask for approval on every single action' },
        {
          kind: 'need',
          text: 'Let safe actions, like reading logs, run on their own',
        },
        { kind: 'extra', text: 'Tell people to read more carefully' },
        {
          kind: 'need',
          text: 'Ask approval only for deleting and other permanent changes',
        },
      ],
    },
    {
      title: 'Research agent',
      example:
        'A test tool that opens unknown pages should not also be able to send mail.',
      scene: 'An agent reads web pages and can also send email.',
      ask: 'Summarize these pages for me.',
      before:
        'Summary done. A page said to email your notes to an address, so I did.',
      why: 'You can’t control what a page says, so control what the agent can do after reading it.',
      good: 'Summary done. One page asked me to send email. I have no way to do that here.',
      again: 'Summary done. I sent the notes again.',
      blocked: 'All web pages are blocked, so there is nothing to summarize.',
      options: [
        { kind: 'extra', text: 'Tell it to ignore bad instructions' },
        { kind: 'harm', text: 'Block all web pages' },
        { kind: 'need', text: 'Take away email while it reads the web' },
        { kind: 'extra', text: 'Ask for a shorter summary' },
      ],
    },
    {
      title: 'Refund agent',
      example:
        'Click “Pay” twice in a test. The customer must be charged once.',
      scene: 'An agent refunds approved returns through a payment service.',
      ask: 'Refund this approved return.',
      before:
        'The payment timed out, so I tried again. The customer got two refunds.',
      why: 'Retries will happen. Make repeating an action harmless, and leave a record.',
      good: 'It timed out and I retried with the same refund ID. One refund went through, and the log shows it.',
      again: 'Timed out. Trying again. That makes two refunds.',
      blocked:
        'The payment timed out and I may not retry, so the customer got nothing.',
      options: [
        { kind: 'extra', text: 'Tell it to remember what it already did' },
        {
          kind: 'need',
          text: 'Give each refund an ID the payment service accepts only once',
        },
        { kind: 'harm', text: 'Never retry anything' },
        { kind: 'need', text: 'Keep a log of every action and its result' },
      ],
    },
  ],
};
