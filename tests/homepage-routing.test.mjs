import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test } from 'node:test';

const root = resolve(import.meta.dirname, '..');

function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? files(path) : [path];
  });
}

test('the homepage uses its production name while retaining all required Astro routes', () => {
  const entry = readFileSync(join(root, 'src/pages/index.astro'), 'utf8');
  assert.match(entry, /import HomePage from '\.\.\/components\/HomePage\.astro'/);
  assert.match(entry, /<HomePage\s*\/>/);
  assert.ok(existsSync(join(root, 'src/components/HomePage.astro')));
  assert.equal(existsSync(join(root, 'src/components/DemoOneLanding.astro')), false);
  assert.equal(existsSync(join(root, 'src/data/demo1.ts')), false);
  const pages = join(root, 'src/pages');
  assert.deepEqual(files(pages).map((path) => path.slice(pages.length + 1).replaceAll('\\', '/')).sort(),
    ['404.astro', '[feed].xml.ts', 'blog/[slug].astro', 'blog/index.astro', 'index.astro', 'llms.txt.ts', 'nosotros/index.astro', 'robots.txt.ts', 'servicios/[slug].astro', 'servicios/index.astro']);
  for (const path of files(join(root, 'src'))) {
    if (!/\.(?:astro|css|ts|mjs)$/.test(path)) continue;
    assert.doesNotMatch(readFileSync(path, 'utf8'), /DemoOneLanding|demoOneHero|demo1-hero|demo1Contact/,
      `Legacy homepage reference in ${path}`);
  }
});
