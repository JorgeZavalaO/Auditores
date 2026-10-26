import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { serviceDetails, servicePath } from '../src/data/serviceDetails.mjs';

const root = resolve(import.meta.dirname, '..');
const catalog = readFileSync(join(root, 'src/data/serviceCatalog.ts'), 'utf8');
const ids = [...catalog.matchAll(/id: '([^']+)'/g)].map((match) => match[1]);
const slugs = [...catalog.matchAll(/slug: '([^']+)'/g)].map((match) => match[1]);

test('every catalog service has a stable keyword slug and its own page copy', () => {
  assert.equal(ids.length, 7);
  assert.equal(slugs.length, ids.length, 'every service needs a slug');
  assert.equal(new Set(slugs).size, slugs.length, 'slugs are unique URL segments');
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, slug);
  assert.deepEqual(Object.keys(serviceDetails).sort(), [...ids].sort());
  assert.equal(servicePath('auditoria-financiera-y-tributaria'), '/servicios/auditoria-financiera-y-tributaria/');
});

test('service page metadata fits search snippets, is unique and keeps the company positioning', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const [id, detail] of Object.entries(serviceDetails)) {
    assert.ok(detail.metaTitle.length >= 20 && detail.metaTitle.length <= 60, `${id}: title length ${detail.metaTitle.length}`);
    assert.ok(detail.metaDescription.length >= 80 && detail.metaDescription.length <= 160, `${id}: description length ${detail.metaDescription.length}`);
    assert.ok(!titles.has(detail.metaTitle) && !descriptions.has(detail.metaDescription), `${id}: duplicated metadata`);
    titles.add(detail.metaTitle);
    descriptions.add(detail.metaDescription);
    assert.equal(detail.situations.length, 3, `${id}: three situations`);
    assert.ok(detail.faqs.length >= 2, `${id}: at least two answers`);
    assert.match(detail.metaDescription, /\bempresas?\b/, `${id}: business audience`);
    const text = JSON.stringify(detail);
    assert.doesNotMatch(text, /\b(?:mypes?|pymes?|microempresas?)\b|pequeñas\s+(?:y\s+medianas\s+)?empresas/iu, id);
    assert.doesNotMatch(text, /empresas medianas y grandes/iu, id);
    // Only the free diagnostic may advertise itself as free; answers may still mention it as a separate service.
    if (id !== 'diagnostico') assert.doesNotMatch(JSON.stringify([detail.metaTitle, detail.metaDescription, detail.situations]), /gratuit/iu, `${id}: only the diagnostic is free`);
  }
  assert.match(JSON.stringify(serviceDetails.diagnostico), /No constituye una auditoría/);
});
