import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('..', import.meta.url);
const readSource = (path) => readFile(new URL(path, root), 'utf8');

test('experience shows education only and keeps dates at the role level', async () => {
  const [view, career] = await Promise.all([
    readSource('src/components/views/CareerImpactView.astro'),
    readSource('src/data/career.ts'),
  ]);

  assert.match(view, />\s*Education\s*</);
  assert.doesNotMatch(view, /[Cc]ertifications/);
  assert.doesNotMatch(view, /company\.totalTenure/);
  assert.doesNotMatch(career, /totalTenure:/);
  assert.doesNotMatch(career, /certifications:/);
  assert.match(career, /degree: 'Electronics And Communication Engineering'/);
});

test('uses Morningstar, Inc. across the site', async () => {
  const files = await Promise.all(
    [
      'src/data/site-config.ts',
      'src/data/career.ts',
      'src/components/Footer.astro',
      'src/layouts/BaseLayout.astro',
      'src/pages/index.astro',
      'src/components/SystemBrief.astro',
    ].map(readSource),
  );

  for (const source of files) {
    assert.doesNotMatch(source, /Morningstar(?!, Inc\.)/);
  }
});

test('primary navigation links to real section routes', async () => {
  const [dock, home, experience, aiSystems, speaking] = await Promise.all([
    readSource('src/components/ViewSwitcherDock.astro'),
    readSource('src/pages/index.astro'),
    readSource('src/pages/experience.astro'),
    readSource('src/pages/ai-systems.astro'),
    readSource('src/pages/insights/index.astro'),
  ]);

  assert.match(
    dock,
    /\{ id: 'experience', label: 'Experience', href: '\/experience' \}/,
  );
  assert.match(
    dock,
    /\{ id: 'ai-systems', label: 'AI Systems', href: '\/ai-systems' \}/,
  );
  assert.match(
    dock,
    /\{ id: 'insights', label: 'Insights', href: '\/insights' \}/,
  );
  assert.doesNotMatch(dock, /id: 'career'/);
  assert.doesNotMatch(dock, /role="tablist"/);
  assert.match(
    dock,
    /aria-current=\{isActive\(tab\.href\) \? 'page' : undefined\}/,
  );

  // Home renders only the About view; the others live on their own routes.
  assert.doesNotMatch(home, /CareerImpactView/);
  assert.match(experience, /CareerImpactView/);
  assert.match(aiSystems, /AISystemsView/);
  assert.match(speaking, /SpeakingView/);
});

test('home navigation keeps the brand mark compact and Connect readable through theme changes', async () => {
  const [dock, header] = await Promise.all([
    readSource('src/components/ViewSwitcherDock.astro'),
    readSource('src/components/Header.astro'),
  ]);

  assert.match(dock, /import BrandMark from '\.\/BrandMark\.astro';/);
  assert.match(
    dock,
    /<a class="brand" href="\/" aria-label="From Test to Trust">\s*<span class="brand-mark"><BrandMark \/><\/span>\s*<\/a>/,
  );
  assert.match(header, /href="\/"/);
  assert.doesNotMatch(dock, /<span>From Test to Trust<\/span>/);
  assert.match(dock, /min-height: 64px;/);
  assert.match(dock, /width: 100px;/);
  assert.match(
    dock,
    /\.brand-mark :global\(svg\) \{\s*display: block;\s*width: 100%;\s*height: auto;/,
  );
  assert.match(dock, /color: #fff;/);
  assert.match(dock, /border-radius: 4px;/);
  assert.match(dock, /background-color 180ms ease-out,/);
  assert.match(dock, /border-color 180ms ease-out,/);
  assert.match(dock, /color 180ms ease-out;/);
  assert.match(
    dock,
    /\.nav-tab-btn\.active,\s*\.nav-tab-btn:hover \{\s*color: rgb\(var\(--accent\)\);/,
  );
  assert.doesNotMatch(dock, /\.nav-tab-btn\.active::before/);
  assert.doesNotMatch(dock, /\.nav-tab-btn\.active::after/);
});

test('site chrome uses a 1440px shell with full-bleed navigation and footer rules', async () => {
  const [layout, header, footer, css] = await Promise.all([
    readSource('src/layouts/SectionLayout.astro'),
    readSource('src/components/Header.astro'),
    readSource('src/components/Footer.astro'),
    readSource('src/styles/global.css'),
  ]);

  assert.match(layout, /<Header \/>\s*<main id="main-content"/);
  assert.match(header, /class="top"/);
  assert.match(footer, /<footer>/);
  assert.match(css, /\.app main\s*\{[\s\S]*max-width:\s*1440px/);
  assert.match(
    css,
    /\.top\s*\{[\s\S]*border-bottom:\s*1px solid var\(--rule\)/,
  );
  assert.match(css, /footer\s*\{[\s\S]*border-top:\s*1px solid var\(--rule\)/);
});
