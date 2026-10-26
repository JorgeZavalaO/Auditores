import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { test } from 'node:test';
import { allowedFile, routes } from '../scripts/package-pages-preview.mjs';

const root = resolve(import.meta.dirname, '..');
const pages = join(root, 'src/pages');

function htmlSources(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? htmlSources(path) : path.endsWith('.astro') ? [relative(pages, path).replaceAll('\\', '/')] : [];
  }).sort();
}

test('the public site has only the selected page templates; articles come from content, not new templates', () => {
  assert.deepEqual(htmlSources(pages), ['404.astro', 'blog/[slug].astro', 'blog/index.astro', 'index.astro', 'nosotros/index.astro', 'servicios/[slug].astro', 'servicios/index.astro']);
});

test('the preview package accepts the primary routes and blog articles and rejects every old demo route', () => {
  assert.deepEqual(routes, ['index.html', 'nosotros/index.html', 'servicios/index.html', 'blog/index.html']);
  for (const demo of [1, 2, 3]) {
    for (const suffix of ['index.html', 'nosotros/index.html', 'servicios/index.html']) {
      assert.equal(allowedFile(`demo${demo}/${suffix}`), false);
    }
  }
  assert.equal(allowedFile('blog/mi-articulo/index.html'), true);
  assert.equal(allowedFile('servicios/auditoria-financiera/index.html'), true);
  for (const file of ['servicios/a/b/index.html', 'servicios/Auditoria/index.html', 'servicios/x/other.html', 'demo1/servicios/x/index.html']) {
    assert.equal(allowedFile(file), false, file);
  }
  assert.equal(allowedFile('404.html'), true);
  assert.equal(allowedFile('other/404.html'), false);
  for (const file of ['blog/Mi-Articulo/index.html', 'blog/a/b/index.html', 'blog//index.html', 'blog/-x/index.html', 'blog/x/other.html', 'blog/x/index.html.map']) {
    assert.equal(allowedFile(file), false, file);
  }
});

test('the shared business identity uses the confirmed company and real contact channels', () => {
  const data = readFileSync(join(root, 'src/data/site.ts'), 'utf8');
  assert.match(data, /name: 'J&J CONSULTORES Y AUDITORES'/);
  assert.match(data, /email: 'jzavala@jjconsultores\.pe'/);
  assert.match(data, /phone: '\+51 956 481 871'/);
  assert.match(data, /contactIsExample: false/);
});
