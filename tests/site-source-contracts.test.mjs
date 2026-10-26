import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { test } from 'node:test';

const root = resolve(import.meta.dirname, '..');

test('the approved visual styles and brand remain unchanged by editorial updates', () => {
  const baselines = {
    'src/styles/global.css': '55C49749F768634CCAFE068C9232C53830109B5878FD8025D2C399F836EE691B',
    'src/components/Brand.astro': '5EA541FFEF7ECF09450A9CA67670FC34543A4709B099D0DBC4DCC6D35A05D906',
  };

  for (const [path, expected] of Object.entries(baselines)) {
    const content = readFileSync(resolve(root, path), 'utf8').replace(/\r\n/g, '\n');
    const actual = createHash('sha256').update(content).digest('hex').toUpperCase();
    assert.equal(actual, expected, `Approved source changed: ${path}`);
  }
});

test('home metadata shares the business source used by structured data', () => {
  const home = readFileSync(resolve(root, 'src/components/HomePage.astro'), 'utf8');
  for (const [field, source] of [['title', 'title'], ['description', 'description'], ['siteName', 'name']]) {
    assert.ok(home.includes(`${field}: company.${source}`), `${field} must use the shared company data`);
  }
  assert.match(home, /<ClientLogoCarousel \/>/);
  assert.match(home, /<Contact \/>/);
  const layout = readFileSync(resolve(root, 'src/layouts/BaseLayout.astro'), 'utf8');
  assert.match(layout, /description: company\.description/);
});

function contentFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return contentFiles(path);
    return ['.astro', '.ts', '.js', '.mjs', '.txt', '.svg'].includes(extname(path)) ? [path] : [];
  });
}

test('current website sources and public text do not restore the former small-business audience', () => {
  for (const path of [...contentFiles(resolve(root, 'src')), ...contentFiles(resolve(root, 'public'))]) {
    assert.doesNotMatch(readFileSync(path, 'utf8'), /\b(?:mypes?|pymes?|microempresas?)\b|pequeñas\s+(?:y\s+medianas\s+)?empresas/iu, path);
  }
});

test('explicit company-size targeting occurs only once in the audience FAQ source', () => {
  const matches = [...contentFiles(resolve(root, 'src')), ...contentFiles(resolve(root, 'public'))].flatMap((path) => {
    const count = [...readFileSync(path, 'utf8').matchAll(/empresas medianas y grandes/giu)].length;
    return count ? [{ path, count }] : [];
  });
  assert.deepEqual(matches, [{ path: resolve(root, 'src/data/site.ts'), count: 1 }]);
  const site = readFileSync(resolve(root, 'src/data/site.ts'), 'utf8');
  assert.match(site, /question: '¿A qué empresas están dirigidos sus servicios\?', answer: 'Nuestra propuesta se orienta principalmente a empresas medianas y grandes en Perú\./);
});
