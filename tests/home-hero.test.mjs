import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';

const root = resolve(import.meta.dirname, '..');
const source = readFileSync(resolve(root, 'src/components/HomePage.astro'), 'utf8');
const css = readFileSync(resolve(root, 'src/styles/global.css'), 'utf8');

function rule(selector) {
  const start = css.indexOf(`${selector} {`);
  assert.notEqual(start, -1, `Missing scoped rule: ${selector}`);
  return css.slice(start, css.indexOf('}', start) + 1);
}

test('the homepage brightens the photograph without changing the approved crop or the base photo', () => {
  const photo = rule('.hero-photo.home-hero-photo img');
  assert.match(photo, /object-position: 95% center;/);
  assert.match(photo, /filter: brightness\(1\.22\) saturate\(1\.04\);/);
  assert.doesNotMatch(rule('.hero-photo img'), /filter:/);
  assert.match(source, /src=\{homeHero\}/);
});

test('the homepage reduces its blue backdrop without changing the base hero rules', () => {
  assert.match(source, /class="hero-visual home-hero-visual"/);
  const backdrop = rule('.home-hero-visual .hero-blue-shape');
  assert.match(backdrop, /width: calc\(100% \+ 96px\);/);
  assert.match(backdrop, /max-width: 680px;/);
  assert.match(rule('.hero-blue-shape'), /width: 780px;/);
});

test('the homepage preserves the experience label and omits its decorative caption', () => {
  const label = rule('.home-hero-visual .experience-badge > span');
  assert.match(label, /font-size: 12px;/);
  assert.match(label, /color: var\(--navy\);/);
  assert.doesNotMatch(source, /class="hero-caption"/);
  assert.match(rule('.experience-badge > span'), /font-size: 10px;/);
});
