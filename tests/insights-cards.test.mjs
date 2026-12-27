import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('..', import.meta.url);
const readSource = (path) => readFile(new URL(path, root), 'utf8');

test('insight cards contain only community, title, description, and brief link', async () => {
  const view = await readSource('src/components/views/SpeakingView.astro');

  assert.match(view, /class="post"/);
  assert.match(view, /entry\.organization/);
  assert.match(view, /entry\.title/);
  assert.match(view, /entry\.abstract/);
  assert.match(view, /isArticle \? 'Read article' : 'View brief'/);
  assert.doesNotMatch(view, /entry\.subtitle/);
  assert.doesNotMatch(view, /entry\.deckUrl/);
  assert.doesNotMatch(view, /Open Slides/);
});

test('Playwright reliability leads the insights list and Guardrails is published', async () => {
  const events = await readSource('src/data/insights.ts');
  const view = await readSource('src/components/views/SpeakingView.astro');

  assert.match(
    events,
    /export const insightEntries: InsightEntry\[\] = \[\s*\{\s*id: 'playwright-reliability'/,
  );
  assert.doesNotMatch(events, /build red-team datasets/);
  assert.match(events, /id: 'guardrails-and-evals'[\s\S]*?published: true/);
  assert.match(
    view,
    /insightEntries\.filter\(\s*\(entry\) => entry\.published !== false,?\s*\)/,
  );
});

test('insight dates vary across the last three months without changing Ministry of Testing dates', async () => {
  const events = await readSource('src/data/insights.ts');

  assert.match(
    events,
    /id: 'playwright-reliability'[\s\S]*?date: 'August 27, 2026'/,
  );
  assert.match(
    events,
    /id: 'output-format-types'[\s\S]*?date: 'August 11, 2026'/,
  );
  assert.match(
    events,
    /id: 'api-testing-earlier-problems'[\s\S]*?date: 'July 8, 2026'/,
  );
  assert.match(events, /id: 'everyday-ai-coding'[\s\S]*?date: 'July 30, 2026'/);
  assert.match(
    events,
    /id: 'guardrails-and-evals'[\s\S]*?date: 'September 23, 2026'/,
  );
  assert.match(
    events,
    /id: 'repeatable-quality-engineering'[\s\S]*?organization: 'BrowserStack'[\s\S]*?date: 'October 23, 2026'[\s\S]*?published: true/,
  );
});

test('Playwright reliability insight is published with marketing-system examples', async () => {
  const events = await readSource('src/data/insights.ts');
  const detailPage = await readSource('src/pages/insights/[id].astro');
  const view = await readSource('src/components/views/SpeakingView.astro');
  const insightsPage = await readSource('src/pages/insights/index.astro');

  assert.match(events, /id: 'playwright-reliability'/);
  assert.match(events, /The Habits That Make Our Tests More Reliable/);
  assert.doesNotMatch(events, /title: 'The Playwright Habits/);
  assert.match(events, /Map the journey before writing the test/);
  assert.doesNotMatch(events, /CMS\/CMA campaign metadata\n        ↓/);
  assert.match(events, /flow: \[/);
  assert.match(events, /codeLanguage: 'ts'/);
  assert.match(events, /Eloqua/);
  assert.match(events, /Run the right tests at the right CI\/CD stage/);
  assert.match(detailPage, /event\.sections/);
  assert.match(detailPage, /codeToHtml/);
  assert.match(detailPage, /one-dark-pro/);
  assert.match(detailPage, /github-light/);
  assert.match(detailPage, /replace\(\/background-color/);
  assert.match(detailPage, /section\.flow/);
  assert.match(detailPage, /set:html=\{section\.highlightedCode\}/);
  assert.match(detailPage, /class="flow"/);
  assert.match(detailPage, /event\.deckUrl &&/);
  assert.match(view, /isArticle \? 'Read article' : 'View brief'/);
  assert.match(
    insightsPage,
    /Notes from the work: how we test, build AI systems, and make release\s+decisions with evidence we can trust\./,
  );
});

test('API testing insight uses a marketing-data flow and complete API examples', async () => {
  const events = await readSource('src/data/insights.ts');

  assert.match(events, /id: 'api-testing-earlier-problems'/);
  assert.match(
    events,
    /What API Testing Taught Us About Finding Problems Earlier/,
  );
  assert.match(events, /Gated-content form submissions/);
  assert.match(events, /campaignSource/);
  assert.match(events, /APIRequestContext/);
  assert.match(events, /await expect\.poll/);
  assert.match(events, /Reject bad data at the boundary/);
});

test('scrollable insight examples keep their background across the full code width', async () => {
  const css = await readSource('src/styles/global.css');

  assert.match(css, /\.app \.read pre\s*\{[\s\S]*overflow:\s*auto/);
  assert.match(
    css,
    /\.app \.read pre\.shiki\s*\{[\s\S]*background-color:\s*var\(--surf\)/,
  );
});

test('insight detail content can shrink around long code examples', async () => {
  const css = await readSource('src/styles/global.css');

  assert.match(
    css,
    /grid-template-columns:\s*minmax\(0,\s*720px\)\s*minmax\(0,\s*1fr\)/,
  );
});

test('output format insight explains each format with a sample', async () => {
  const events = await readSource('src/data/insights.ts');

  assert.match(events, /id: 'output-format-types'/);
  assert.match(events, /JSON vs\. TOON vs\. JSONL vs\. Markdown vs\. YAML/);
  assert.match(events, /heading: 'JSON'/);
  assert.match(events, /heading: 'TOON'/);
  assert.match(events, /heading: 'JSONL'/);
  assert.match(events, /heading: 'Markdown'/);
  assert.match(events, /heading: 'YAML'/);
  assert.match(events, /codeLanguage: 'json'/);
  assert.match(events, /codeLanguage: 'markdown'/);
  assert.match(events, /codeLanguage: 'yaml'/);
  assert.match(events, /checkout-regression-2026-09-03/);
  assert.match(events, /testCases\[3\]\{id,area,priority,status,owner\}/);
  assert.match(events, /"event":"test_result"/);
  assert.match(events, /Release candidate: checkout/);
  assert.match(events, /environment: staging/);
});
