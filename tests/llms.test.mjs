import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { buildLlms, productionOrigin } from '../src/data/llms.mjs';

const posts = [
  { slug: 'primer-articulo', title: 'Primer artículo de prueba', description: 'Descripción del primer artículo.' },
  { slug: 'segundo-articulo', title: 'Segundo artículo de prueba', description: 'Descripción del segundo artículo.' },
];
const links = (content) => [...content.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((match) => match[1]);

const services = [
  { slug: 'primer-servicio', title: 'Primer servicio', summary: 'Resumen del primer servicio.' },
  { slug: 'segundo-servicio', title: 'Segundo servicio', summary: 'Resumen del segundo servicio.' },
];

test('the llms directory describes the firm and links only to its published resources', () => {
  const content = buildLlms({ posts, services });
  assert.equal(content.charCodeAt(0), 0xfeff, 'UTF-8 BOM keeps accents readable when served without a charset');
  assert.match(content.replace(/^\uFEFF/, ''), /^# J&J CONSULTORES Y AUDITORES\n\n> /);
  assert.deepEqual(links(content), [
    `${productionOrigin}/`, `${productionOrigin}/nosotros/`, `${productionOrigin}/servicios/`, `${productionOrigin}/blog/`,
    `${productionOrigin}/blog/primer-articulo/`, `${productionOrigin}/blog/segundo-articulo/`,
    `${productionOrigin}/servicios/primer-servicio/`, `${productionOrigin}/servicios/segundo-servicio/`,
    `${productionOrigin}/sitemap-index.xml`, `${productionOrigin}/rss.xml`,
  ]);
  assert.ok(content.includes('Resumen del primer servicio.'));
  assert.ok(content.includes('Primer artículo de prueba'));
  assert.ok(content.includes('jzavala@jjconsultores.pe'));
  assert.ok(content.includes('+51 956 481 871'));
  assert.doesNotMatch(content, /demo[123]|RESEND_API_KEY|TURNSTILE_SECRET_KEY|localhost|example\.com/);
});

test('without articles the directory omits the article section and stays valid', () => {
  const content = buildLlms();
  assert.doesNotMatch(content, /## Artículos|## Servicios/);
  assert.ok(links(content).includes(`${productionOrigin}/blog/`));
});

test('the generated directory replaces the former hand-written public file', () => {
  assert.equal(existsSync(new URL('../public/llms.txt', import.meta.url)), false, 'a static public/llms.txt would shadow the generated route');
});
