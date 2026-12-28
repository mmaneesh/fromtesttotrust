import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

test('every Fix the Prompt round has exactly one edit that passes all cases', async () => {
  const source = await read('src/data/games/entries/fix-the-prompt.ts');
  const rounds = source.split(/\n {4}title: '/).slice(1);
  assert.equal(rounds.length, 12);

  const casesPerLevel = [3, 4, 5, 5];
  rounds.forEach((round, index) => {
    const results = [...round.matchAll(/results: \[([TF, ]+)\]/g)].map((m) =>
      m[1].split(',').map((value) => value.trim()),
    );
    const expected = casesPerLevel[Math.floor(index / 3)];
    assert.equal(results.length, 3, `round ${index + 1} has three edits`);
    results.forEach((row) => assert.equal(row.length, expected));
    assert.equal(
      results.filter((row) => row.every((value) => value === 'T')).length,
      1,
      `round ${index + 1} has one winner`,
    );
  });
});

test('the games list links to both playable games', async () => {
  const catalog = await read('src/data/games/catalog.ts');
  assert.match(catalog, /\/games\/trust-the-pass/);
  assert.match(catalog, /\/games\/fix-the-prompt/);
});

test('every Pack the Context round can be passed, and not by picking everything', async () => {
  const source = await read('src/data/games/entries/pack-the-context.ts');
  const rounds = source.split(/\n {4}title: '/).slice(1);
  assert.equal(rounds.length, 9);

  rounds.forEach((round, index) => {
    const room = Number(round.match(/room: (\d+)/)[1]);
    const pieces = [
      ...round.matchAll(/\b(need|extra|harm)\([^\n]*, (\d+)\),/g),
    ].map((m) => ({ kind: m[1], size: Number(m[2]) }));
    const total = (list) => list.reduce((sum, p) => sum + p.size, 0);
    assert.ok(pieces.length >= 4, `round ${index + 1} has pieces`);
    assert.ok(total(pieces.filter((p) => p.kind === 'need')) <= room);
    assert.ok(total(pieces) > room, `round ${index + 1} forces a choice`);
  });
});

const pickRounds = async (name) => {
  const source = await read(`src/data/games/entries/${name}.ts`);
  return source
    .split(/\n {4}\{\n {6}title: /)
    .slice(1)
    .map((round) =>
      [...round.matchAll(/kind: '(need|extra|harm)'/g)].map((m) => m[1]),
    );
};

test('every Build the Harness round has safeguards to add and one that blocks the job', async () => {
  const rounds = await pickRounds('build-the-harness');
  assert.equal(rounds.length, 8);
  rounds.forEach((kinds, index) => {
    assert.ok(kinds.includes('need'), `round ${index + 1} has a safeguard`);
    assert.ok(kinds.includes('extra'), `round ${index + 1} has a weak choice`);
    assert.equal(kinds.filter((k) => k === 'harm').length, 1);
  });
});

test('every Skill, Sub-agent or Agent round has one best fit out of three', async () => {
  const rounds = await pickRounds('skill-or-agent');
  assert.equal(rounds.length, 8);
  rounds.forEach((kinds) => {
    assert.equal(kinds.length, 3);
    assert.equal(kinds.filter((k) => k === 'need').length, 1);
  });
});

test('every game round has a testing example and results share to LinkedIn', async () => {
  const { readFile } = await import('node:fs/promises');
  const pages = [
    'trust-the-pass',
    'fix-the-prompt',
    'pack-the-context',
    'skill-or-agent',
    'build-the-harness',
  ];
  for (const slug of pages) {
    const html = await readFile(
      new URL(`../dist/games/${slug}/index.html`, import.meta.url),
      'utf8',
    );
    assert.match(html, /"?example"?:/);
    assert.match(html, /linkedin\.com\/sharing\/share-offsite/);
    assert.doesNotMatch(html, /Copy my result/);
  }
});
