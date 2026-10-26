import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { lastModified, parseFrontmatter, publishedPosts, readBlogPosts } from '../config/blog-content.mjs';
import { blogPath, byNewest, formatPostDate, relatedPosts } from '../src/data/blog-utils.mjs';

const root = resolve(import.meta.dirname, '..');
const blogDirectory = join(root, 'src/content/blog');
const posts = readBlogPosts(blogDirectory);
const serviceIds = [...readFileSync(join(root, 'src/data/serviceCatalog.ts'), 'utf8').matchAll(/id: '([^']+)'/g)].map((match) => match[1]);

test('front matter parser reads scalar fields and tolerates BOM, CRLF and quotes', () => {
  const source = '\uFEFF---\r\ntitle: "Hola: mundo"\r\ndraft: true\r\nsources:\r\n  - label: x\r\n---\r\nBody';
  assert.deepEqual(parseFrontmatter(source), { title: 'Hola: mundo', draft: 'true', sources: '' });
  assert.deepEqual(parseFrontmatter('No front matter'), {});
});

test('drafts are excluded and the last modification prefers updatedDate', () => {
  const sample = [
    { slug: 'a', draft: false, data: { pubDate: '2026-01-01' } },
    { slug: 'b', draft: true, data: { pubDate: '2026-02-01' } },
    { slug: 'c', draft: false, data: { pubDate: '2026-01-01', updatedDate: '2026-03-01' } },
  ];
  assert.deepEqual(publishedPosts(sample).map((post) => post.slug), ['a', 'c']);
  assert.equal(lastModified(sample[0]), '2026-01-01');
  assert.equal(lastModified(sample[2]), '2026-03-01');
});

test('related posts prefer the same service area and never include the current post', () => {
  const entry = (id, pillar, day) => ({ id, data: { pillar, pubDate: new Date(Date.UTC(2026, 0, day)) } });
  const all = [entry('a', 'auditoria', 1), entry('b', 'erp', 2), entry('c', 'auditoria', 3), entry('d', 'planillas', 4)];
  assert.deepEqual(relatedPosts(all, all[0], 3).map((post) => post.id), ['c', 'b', 'd']);
  assert.deepEqual(relatedPosts(all, all[0], 1).map((post) => post.id), ['c']);
  assert.deepEqual([...all].sort(byNewest).map((post) => post.id), ['d', 'c', 'b', 'a']);
  assert.equal(blogPath('mi-articulo'), '/blog/mi-articulo/');
  assert.equal(formatPostDate(new Date(Date.UTC(2026, 9, 26))), '26 de octubre de 2026');
});

test('there is at least one article and every file follows the editorial contract', () => {
  assert.ok(posts.length >= 1);
  const titles = new Set();
  const descriptions = new Set();
  for (const { slug, data } of posts) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${slug}: the file name is the public URL, keep it lowercase ASCII with hyphens`);
    assert.ok(data.title && data.title.length >= 20 && data.title.length <= 60, `${slug}: title length`);
    assert.ok(data.description && data.description.length >= 80 && data.description.length <= 160, `${slug}: description length`);
    assert.match(data.pubDate ?? '', /^\d{4}-\d{2}-\d{2}$/, `${slug}: pubDate must be YYYY-MM-DD`);
    if (data.updatedDate) {
      assert.match(data.updatedDate, /^\d{4}-\d{2}-\d{2}$/, slug);
      assert.ok(data.updatedDate >= data.pubDate, `${slug}: updatedDate before pubDate`);
    }
    assert.ok(serviceIds.includes(data.pillar), `${slug}: pillar must be a service id (${serviceIds.join(', ')})`);
    assert.ok(!titles.has(data.title), `${slug}: duplicate title`);
    assert.ok(!descriptions.has(data.description), `${slug}: duplicate description`);
    titles.add(data.title);
    descriptions.add(data.description);
    const text = readFileSync(join(blogDirectory, `${slug}.md`), 'utf8');
    assert.doesNotMatch(text, /\b(?:mypes?|pymes?|microempresas?)\b|pequeñas\s+(?:y\s+medianas\s+)?empresas/iu, `${slug}: the site positioning is companies`);
    assert.doesNotMatch(text, /empresas medianas y grandes/iu, `${slug}: size targeting belongs only in one home FAQ answer`);
  }
});
