import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, join, relative } from 'node:path';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { resolveSite } from '../config/site.mjs';
import { publishedPosts, readBlogPosts } from '../config/blog-content.mjs';
import { output as packageOutput, routes, srcsetCandidates, validatePayload } from '../scripts/package-pages-preview.mjs';

const root = resolve(import.meta.dirname, '..');
const cli = join(root, 'node_modules', 'astro', 'bin', 'astro.mjs');
const pagePaths = ['/', '/nosotros/', '/servicios/'];
// Articles come from the content directory, so publishing one never requires editing this test.
const allPosts = readBlogPosts(join(root, 'src/content/blog'));
const articles = publishedPosts(allPosts);
const blogPaths = ['/blog/', ...articles.map((post) => `/blog/${post.slug}/`)];
// Service pages come from the catalog, so adding a service never requires editing this test either.
const services = [...readFileSync(join(root, 'src/data/serviceCatalog.ts'), 'utf8')
  .matchAll(/id: '([^']+)',\s+slug: '([^']+)',\s+title: '([^']+)'/g)].map((match) => ({ id: match[1], slug: match[2], title: match[3] }));
const servicePaths = services.map((service) => `/servicios/${service.slug}/`);
const expectedHtml = [...[...pagePaths, ...blogPaths, ...servicePaths].map((path) => `${path.slice(1)}index.html`), '404.html'].sort();
const email = 'jzavala@jjconsultores.pe';
const phone = '+51 956 481 871';
const phoneHref = 'tel:+51956481871';

function build(name, environment) {
  const output = join(root, '.astro', 'test-builds', name);
  const result = spawnSync(process.execPath, [cli, 'build', '--outDir', output], {
    cwd: root,
    env: { ...process.env, SITE_URL: '', PUBLIC_LAUNCH_READY: 'false', PUBLIC_CONTACT_ENABLED: 'false', PUBLIC_TURNSTILE_SITE_KEY: '', ...environment },
    encoding: 'utf8', timeout: 120_000,
  });
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  return { output, html: readFileSync(join(output, 'index.html'), 'utf8') };
}

function htmlFiles(directory, base = directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(path, base) : path.endsWith('.html') ? [relative(base, path).replaceAll('\\', '/')] : [];
  }).sort();
}

function readPages(output) {
  assert.deepEqual(htmlFiles(output), expectedHtml);
  return new Map(pagePaths.map((path) => [path, readFileSync(join(output, path, 'index.html'), 'utf8')]));
}

function readBlogPages(output) {
  return new Map(blogPaths.map((path) => [path, readFileSync(join(output, path, 'index.html'), 'utf8')]));
}

function readServicePages(output) {
  return new Map(servicePaths.map((path) => [path, readFileSync(join(output, path, 'index.html'), 'utf8')]));
}

const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((match) => JSON.parse(match[1]));

// Rules every public page must satisfy; new pages inherit them without editing the test.
function assertSearchContract(pages) {
  const titles = new Set();
  const descriptions = new Set();
  for (const [path, html] of pages) {
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: one h1`);
    assert.match(html, /<html lang="es-PE">/, path);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && description, `${path}: title and description`);
    // The brand suffix may be cut by search engines; the part before it carries the keywords and must fit.
    assert.ok(title.split(' | ')[0].length <= 60 && description.length <= 160, `${path}: search snippet length`);
    assert.ok(!titles.has(title) && !descriptions.has(description), `${path}: title and description must be unique`);
    titles.add(title);
    descriptions.add(description);
    assert.ok(html.includes(`property="og:title" content="${title}"`), `${path}: social title`);
    assert.ok(html.includes(`property="og:description" content="${description}"`), `${path}: social description`);
    assert.doesNotMatch(`${title} ${description}`, /medianas|grandes/, `${path}: metadata avoids size qualifiers`);
    assert.doesNotMatch(html, /\b(?:mypes?|pymes?|microempresas?)\b|pequeñas\s+y\s+medianas\s+empresas/iu, path);
    assert.equal((html.match(/empresas medianas y grandes/g) || []).length, path === '/' ? 1 : 0, `${path}: size targeting belongs only in one home FAQ answer`);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${path}: duplicate IDs`);
    assert.match(html.match(/<nav\b[^>]*aria-label="Navegación principal"[\s\S]*?<\/nav>/)?.[0] ?? '', /href="\/blog\/"/, `${path}: blog is in the main navigation`);
  }
}

function assertServicePages(pages, domain) {
  assert.equal(pages.size, 7, 'six services and the free diagnostic each have a page');
  for (const [path, html] of pages) {
    const service = services.find((item) => path === `/servicios/${item.slug}/`);
    assert.equal(html.match(/<h1\b[^>]*>(.*?)<\/h1>/)?.[1].replaceAll('&amp;', '&'), service.title, `${path}: h1 is the service title`);
    assert.match(html, /<nav class="breadcrumbs"[^>]*>[\s\S]*?href="\/servicios\/"/, `${path}: breadcrumbs lead back to the portfolio`);
    assert.ok((html.match(/<details\b/g) || []).length >= 2, `${path}: answers to common questions`);
    assert.match(html, /href="\/(?:\?servicio=diagnostico)?#contacto"/, `${path}: conversion path`);
    assert.doesNotMatch(html, /<form\b/, `${path}: the form lives on the home page`);
    assert.match(html, /La evaluación inicial no constituye una auditoría ni incluye un dictamen/, `${path}: the diagnostic is never presented as an audit`);
    const hero = html.match(/<section class="sd-hero"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.ok(hero.includes(`href="/?servicio=${service.id}#contacto"`), path);
    const whatsapp = html.match(/href="(https:\/\/wa\.me\/51956481871\?text=[^"]+)"/)?.[1];
    assert.ok(whatsapp && new URL(whatsapp).searchParams.get('text').includes(service.title), path);
    for (const other of services.filter((item) => item !== service)) {
      assert.ok(html.includes(`href="/servicios/${other.slug}/"`), `${path}: links to ${other.slug}`);
    }
    for (const post of articles.filter((item) => item.data.pillar === service.id)) {
      assert.ok(html.includes(`href="/blog/${post.slug}/"`), `${path}: links to the article ${post.slug}`);
    }
    if (domain) {
      const [business, page] = jsonLd(html);
      assert.deepEqual(page['@graph'].map((node) => node['@type']), ['BreadcrumbList', 'Service'], path);
      const node = page['@graph'][1];
      assert.equal(node.url, `${domain}${path}`);
      assert.equal(node.provider['@id'], business['@id']);
      assert.equal(node.name, service.title);
    }
  }
}

// Internal linking: every page type must lead search engines and visitors to the commercial pages.
function assertInternalLinks({ pages, blog }) {
  for (const service of services) {
    assert.ok(pages.get('/servicios/').includes(`href="/servicios/${service.slug}/"`), `/servicios/ links to ${service.slug}`);
  }
  for (const service of services.filter((item) => item.id !== 'diagnostico')) {
    assert.ok(pages.get('/').includes(`href="/servicios/${service.slug}/"`), `home links to ${service.slug}`);
  }
  for (const post of articles) {
    const service = services.find((item) => item.id === post.data.pillar);
    assert.ok(blog.get(`/blog/${post.slug}/`).includes(`href="/servicios/${service.slug}/"`), `${post.slug} links to its service`);
  }
}

// The 404 page must stay out of search results even in a launch-ready build.
function assertNotFoundPage(output) {
  const html = readFileSync(join(output, '404.html'), 'utf8');
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.doesNotMatch(html, /rel="canonical"|application\/ld\+json|property="og:url"|rel="alternate"/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const href of ['/', '/servicios/', '/blog/', '/#contacto']) assert.ok(html.includes(`href="${href}"`), href);
}

function assertBlogPages(pages, domain) {
  for (const [path, html] of pages) {
    const isIndex = path === '/blog/';
    assert.match(html, /<nav class="breadcrumbs"[^>]*aria-label="Ruta de navegación"/, `${path}: breadcrumbs`);
    assert.equal((html.match(/<a href="\/blog\/" aria-current="page"/g) || []).length, 1, `${path}: Blog is the current section`);
    assert.doesNotMatch(html, /<form\b/, `${path}: the form lives on the home page`);
    assert.match(html, /href="\/(?:\?servicio=diagnostico)?#contacto"/, `${path}: conversion path`);
    if (isIndex) {
      assert.equal((html.match(/class="post-card"/g) || []).length, articles.length, 'index lists every published article');
      continue;
    }
    assert.match(html, /<time datetime="\d{4}-\d{2}-\d{2}"/, `${path}: visible publication date`);
    assert.ok(html.includes('class="ap-prose"'), `${path}: article body`);
    if (domain) {
      assert.match(html, /<meta property="og:type" content="article">/, path);
      const [business, page] = jsonLd(html);
      assert.equal(business['@type'], 'ProfessionalService', path);
      const types = page['@graph'].map((node) => node['@type']);
      assert.deepEqual(types, ['BreadcrumbList', 'BlogPosting'], path);
      const post = page['@graph'][1];
      assert.equal(post.mainEntityOfPage, `${domain}${path}`);
      assert.equal(post.publisher['@id'], business['@id']);
      assert.equal(post.headline, html.match(/<h1\b[^>]*>(.*?)<\/h1>/)?.[1].replaceAll('&amp;', '&'));
      assert.match(post.datePublished, /^\d{4}-\d{2}-\d{2}T/);
    } else {
      assert.doesNotMatch(html, /rel="canonical"|application\/ld\+json|property="og:url"|property="og:image"/, `${path}: previews carry no launch metadata`);
    }
  }
}

function assertPageContent(pages, output) {
  const titles = new Set();
  const descriptions = new Set();
  for (const [path, html] of pages) {
    assert.equal((html.match(/<h1\b/g) || []).length, 1, path);
    assert.match(html, /<html lang="es-PE">/);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && description, path);
    assert.match(description, /\bempresas\b/, `${path}: business audience in search metadata`);
    assert.doesNotMatch(`${title} ${description}`, /medianas|grandes/, `${path}: metadata avoids repetitive size qualifiers`);
    assert.match(html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? '', /\bempresas\b/, `${path}: visible business audience`);
    assert.equal((html.match(/empresas medianas y grandes/g) || []).length, path === '/' ? 1 : 0, `${path}: size targeting belongs only in one home FAQ answer`);
    assert.doesNotMatch(html, /\b(?:mypes?|pymes?|microempresas?)\b|pequeñas\s+y\s+medianas\s+empresas/iu, path);
    assert.ok(html.includes(`property="og:title" content="${title}"`), `${path}: social title matches search title`);
    assert.ok(html.includes(`property="og:description" content="${description}"`), `${path}: social description matches search description`);
    assert.ok(html.includes(`name="twitter:description" content="${description}"`), `${path}: Twitter description matches search description`);
    titles.add(title);
    descriptions.add(description);
    assert.match(html, /J(?:&amp;|&)J CONSULTORES Y AUDITORES/);
    assert.doesNotMatch(html, /href=["']\/demo[123](?:\/|["'])|\bDemo [123]\b|Identidad comercial provisional|contacto@example\.com|\+51 999 999 999/);
    assert.match(html, /href="\/nosotros\/"/);
    assert.match(html, /href="\/servicios\/"/);
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    assert.ok(footer, path);
    assert.ok(footer.includes(`href="mailto:${email}"`), `${path}: footer email`);
    assert.ok(footer.includes(`href="${phoneHref}"`), `${path}: footer phone`);
    assert.ok(footer.includes(phone), path);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${path}: duplicate IDs`);
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(tag, /alt="[^"]+"/);
      assert.match(tag, /width="\d+"/);
      assert.match(tag, /height="\d+"/);
      assert.match(tag, /src="\/_astro\//);
    }
    for (const [, attribute, value] of html.matchAll(/\b(href|src|srcset)="([^"]+)"/g)) {
      const urls = attribute === 'srcset' ? srcsetCandidates(value).map((candidate) => candidate.url) : [value];
      for (const url of urls) {
        if (/^(?:https?:|mailto:|tel:|data:|\/\/)/.test(url)) continue;
        const resolved = new URL(url.replaceAll('&amp;', '&'), `https://fixture.pe${path}`);
        const target = join(output, decodeURIComponent(resolved.pathname), resolved.pathname.endsWith('/') ? 'index.html' : '');
        assert.ok(existsSync(target), `${path}: unresolved ${attribute} ${url}`);
        if (resolved.hash) {
          const targetHtml = pages.get(resolved.pathname);
          assert.ok(targetHtml?.includes(`id="${decodeURIComponent(resolved.hash.slice(1))}"`), `${path}: missing fragment ${url}`);
        }
      }
    }
    assert.doesNotMatch(html, /fonts\.googleapis|images\.unsplash|localStorage|sessionStorage|fetch\(/);
  }
  assert.equal(titles.size, 3, 'Each intent needs a distinct title');
  assert.equal(descriptions.size, 3, 'Each intent needs a distinct description');
  const home = pages.get('/');
  assert.match(home, /Detecta riesgos antes de decidir/);
  assert.match(home, /class="hero-visual home-hero-visual"/);
  assert.match(home, /class="hero-photo home-hero-photo"/);
  assert.match(home, /Equipo profesional reunido en una oficina/);
  assert.doesNotMatch(home, /class="hero-caption"/);
  const beforeMain = home.slice(0, home.indexOf('<main'));
  const contact = home.match(/<section id="contacto"[\s\S]*?<\/section>/)?.[0];
  for (const region of [beforeMain, contact]) {
    assert.ok(region?.includes(`href="mailto:${email}"`));
    assert.ok(region?.includes(`href="${phoneHref}"`));
  }
  assert.match(home, /<form[^>]+onsubmit="return false"/);
  assert.match(home, /Formulario de vista previa\. No envía ni guarda información\./);
  assert.match(home, /type="email"[^>]+required/);
  assert.match(home, /role="status" aria-live="polite"/);
  assert.match(contact, /evaluación inicial no constituye una auditoría ni incluye un dictamen/);
  const audienceFaq = [...home.matchAll(/<details>[\s\S]*?<\/details>/g)].map(([item]) => item).find((item) => item.includes('¿A qué empresas están dirigidos sus servicios?'));
  assert.ok(audienceFaq, 'The audience FAQ is retained');
  assert.match(audienceFaq, /<p>Nuestra propuesta se orienta principalmente a empresas medianas y grandes en Perú\./);
  assert.doesNotMatch(home.match(/<section id="inicio"[\s\S]*?<\/section>/)?.[0] ?? '', /medianas|grandes/);
  assert.doesNotMatch(contact, /medianas|grandes/);
  assert.match(home, /¿Pueden apoyar a nuestro equipo contable y financiero\?/);
  assert.match(home, /No constituye una auditoría ni una revisión exhaustiva/);
  const auditPosition = home.indexOf('Información confiable y riesgos visibles');
  const outsourcingPosition = home.indexOf('Respaldo para tu gestión financiera');
  assert.ok(auditPosition >= 0 && outsourcingPosition > auditPosition, 'Auditing leads the featured service portfolio');
  assert.equal((home.match(/<details>/g) || []).length, 5);
  for (const client of ['AQUARA', 'CMFC', 'DELPA', 'ECEL', 'HFP', 'MRTHREE', 'SANTOS', 'TRAIRE', 'VENMATIC', 'VIPE']) {
    assert.equal((home.match(new RegExp(`alt="${client}"`, 'g')) || []).length, 2, client);
  }
  const about = pages.get('/nosotros/');
  assert.doesNotMatch(about, /<form\b/);
  for (const value of ['Integridad', 'Excelencia', 'Compromiso', 'Prevención', 'Confidencialidad', 'Cercanía', 'Innovación', 'Orientación a resultados']) assert.ok(about.includes(value), value);
  assert.match(about, /Jorge Luis Zavala Félix/);
  assert.match(about, /más de 20 años/);
  assert.match(about, /más de 5 años/);
  assert.match(about, /aria-current="page"/);
  assert.match(about, /id="mision"[\s\S]*?para empresas en Perú/);
  assert.match(about, /id="vision"[\s\S]*?Aspiramos a contribuir/);
  assert.doesNotMatch(about, /El formulario de contacto no envía ni guarda información/);
  const services = pages.get('/servicios/');
  assert.doesNotMatch(services, /<form\b|service-demo[23]/);
  const catalogSource = readFileSync(join(root, 'src/data/serviceCatalog.ts'), 'utf8');
  const serviceIds = [...catalogSource.matchAll(/id: '([^']+)'/g)].map((match) => match[1]);
  assert.equal(serviceIds.length, 7);
  for (const id of serviceIds) assert.ok(home.includes(`<option data-service="${id}"`), id);
  for (const id of serviceIds) assert.ok(services.includes(`id="${id}"`), id);
  assert.equal((services.match(/class="catalog-service"/g) || []).length, 6);
  assert.match(services, /id="diagnostico"/);
  assert.match(services, /href="\/#contacto"/);
  assert.match(services, /Apoyamos al equipo contable y financiero/);
  assert.match(services, /evaluación inicial gratuita/);
  assert.match(services, /No constituye una auditoría ni una revisión exhaustiva/);
  assert.doesNotMatch(services, /evaluación integral de la situación|sin mantener una estructura interna completa/);
}

test('preview is the safe default, even when only a domain is configured', () => {
  assert.deepEqual(resolveSite({}), { origin: undefined, indexable: false });
  assert.equal(resolveSite({ SITE_URL: 'https://firma.pe' }).indexable, false);
  assert.deepEqual(resolveSite({ SITE_URL: 'https://firma.pe/', PUBLIC_LAUNCH_READY: 'true' }), {
    origin: 'https://firma.pe', indexable: true,
  });
  assert.deepEqual(resolveSite({ SITE_URL: 'https://XN--MAANA-PTA.PE', PUBLIC_LAUNCH_READY: 'true' }), {
    origin: 'https://xn--maana-pta.pe', indexable: true,
  });
  assert.deepEqual(resolveSite({ SITE_URL: 'https://mañana.pe', PUBLIC_LAUNCH_READY: 'true' }), {
    origin: 'https://xn--maana-pta.pe', indexable: true,
  });
});

test('launch configuration rejects missing, local, example and malformed origins', () => {
  const invalid = [
    'not-a-url', 'ftp://firma.pe', 'https://user:password@firma.pe',
    'https://firma.pe/service', 'https://firma.pe/?campaign=demo',
    'https://firma.pe/#section', 'http://localhost:4321', 'http://127.0.0.1',
    'http://[::1]', 'https://example.com', 'https://sub.example.com', 'https://firma.invalid',
    'http://127.0.0.2', 'http://127.1', 'http://2130706433', 'http://0x7f000001',
    'http://0177.0.0.1', 'http://192.168.1.2', 'http://10.0.0.1', 'http://172.16.1.2',
    'https://8.8.8.8', 'https://[2001:4860:4860::8888]', 'http://[fe80::1]',
    'https://example.net', 'https://example.org', 'https://sub.example.net', 'https://sub.example.org',
    'https://firma.test', 'https://firma.local', 'https://firma.localhost', 'https://firma.example',
    'https://firma.internal', 'https://firma', 'https://firma.pe.', 'https://example.org.',
    'https://firma..pe', 'https://bad_host.pe', 'https://-firma.pe', 'https://firma-.pe',
  ];
  for (const url of invalid) {
    assert.throws(() => resolveSite({ SITE_URL: url, PUBLIC_LAUNCH_READY: 'true' }), /SITE_URL/, url);
  }
  assert.throws(() => resolveSite({ PUBLIC_LAUNCH_READY: 'true' }), /SITE_URL/);
});

test('Astro build fails closed for an invalid public origin', () => {
  const result = spawnSync(process.execPath, [cli, 'build'], {
    cwd: root,
    env: { ...process.env, SITE_URL: 'https://firma.pe/servicios', PUBLIC_LAUNCH_READY: 'true' },
    encoding: 'utf8',
    timeout: 120_000,
  });
  assert.notEqual(result.status, 0);
  assert.match(`${result.stdout}\n${result.stderr}`, /SITE_URL must be an HTTP\(S\) origin/);
});

test('the primary site preserves all three selected pages and safe preview behavior', () => {
  const { output } = build('preview', {});
  const pages = readPages(output);
  assertPageContent(pages, output);
  const blog = readBlogPages(output);
  const detail = readServicePages(output);
  assertSearchContract(new Map([...pages, ...blog, ...detail]));
  assertBlogPages(blog);
  assertServicePages(detail);
  assertInternalLinks({ pages, blog });
  assertNotFoundPage(output);
  for (const html of [...pages.values(), ...blog.values(), ...detail.values()]) {
    assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
    assert.doesNotMatch(html, /rel="canonical"|application\/ld\+json|property="og:url"|property="og:image"/);
  }
  assert.equal(readFileSync(join(output, 'robots.txt'), 'utf8'), 'User-agent: *\nDisallow: /\n');
  assert.equal(existsSync(join(output, 'sitemap-index.xml')), false);
  assert.equal(existsSync(join(output, 'rss.xml')), false, 'previews publish no feed');
  for (const html of [...pages.values(), ...blog.values(), ...detail.values()]) assert.doesNotMatch(html, /rel="alternate"/);
});

test('launch-ready metadata gives each primary page its own canonical and shares the confirmed business identity', () => {
  const domain = 'https://firma.pe';
  const { output } = build('production', { SITE_URL: domain, PUBLIC_LAUNCH_READY: 'true' });
  const pages = readPages(output);
  assertPageContent(pages, output);
  const blog = readBlogPages(output);
  const detail = readServicePages(output);
  assertSearchContract(new Map([...pages, ...blog, ...detail]));
  assertBlogPages(blog, domain);
  assertServicePages(detail, domain);
  assertInternalLinks({ pages, blog });
  assertNotFoundPage(output);
  for (const [path, html] of [...blog, ...detail]) {
    assert.match(html, /<meta name="robots" content="index, follow">/);
    assert.ok(html.includes(`<link rel="canonical" href="${domain}${path}">`), path);
    assert.ok(html.includes(`property="og:url" content="${domain}${path}"`), path);
  }
  for (const [path, html] of pages) {
    assert.match(html, /<meta name="robots" content="index, follow">/);
    assert.ok(html.includes(`<link rel="canonical" href="${domain}${path}">`));
    assert.ok(html.includes(`property="og:url" content="${domain}${path}"`));
    assert.match(html, /property="og:image" content="https:\/\/firma\.pe\/_astro\//);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1]);
    assert.equal(schema['@type'], 'ProfessionalService');
    assert.equal(schema['@id'], `${domain}/#business`);
    assert.equal(schema.url, `${domain}/`);
    assert.equal(schema.name, 'J&J CONSULTORES Y AUDITORES');
    assert.equal(schema.email, email);
    assert.equal(schema.telephone, phone);
    assert.match(schema.description, /para empresas en Perú/);
    assert.doesNotMatch(schema.description, /medianas|grandes/);
    assert.doesNotMatch(schema.description, /\b(?:mypes?|pymes?)\b/i);
    assert.equal(schema.description, pages.get('/').match(/<meta name="description" content="([^"]+)"/)?.[1]);
    const offers = schema.hasOfferCatalog.itemListElement;
    assert.deepEqual(offers.map(({ itemOffered }) => itemOffered['@id']),
      servicePaths.map((path) => `${domain}${path}#service`));
    if (path === '/') {
      assert.ok(html.includes('href="/servicios/diagnostico-contable-y-tributario/"'));
      assert.ok(html.includes('Firma de auditores y consultores en Perú'));
    }
    assert.equal('address' in schema, false);
  }
  assert.match(readFileSync(join(output, 'robots.txt'), 'utf8'), /Allow: \/\nSitemap: https:\/\/firma\.pe\/sitemap-index\.xml/);
  const sitemap = readFileSync(join(output, 'sitemap-0.xml'), 'utf8');
  const published = [...pagePaths, ...blogPaths, ...servicePaths];
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]).sort(), published.map((path) => `${domain}${path}`).sort());
  assert.doesNotMatch(sitemap, /demo[123]|\/404\//);
  for (const post of articles) {
    const entry = sitemap.match(new RegExp(`<url><loc>${domain}/blog/${post.slug}/</loc>(.*?)</url>`))?.[1];
    assert.ok(entry?.includes(`<lastmod>${new Date(post.data.updatedDate || post.data.pubDate).toISOString()}</lastmod>`), `${post.slug}: truthful lastmod`);
  }
  for (const draft of allPosts.filter((post) => post.draft)) {
    assert.equal(htmlFiles(output).some((file) => file.includes(draft.slug)), false, `${draft.slug}: drafts never reach the output`);
  }
  const llms = readFileSync(join(output, 'llms.txt'));
  assert.equal(llms.toString('utf8').charCodeAt(0), 0xfeff, 'the BOM keeps accents readable when served without a charset');
  for (const post of articles) assert.ok(llms.toString('utf8').includes(post.data.title), `llms.txt names ${post.slug}`);
  for (const service of services) assert.ok(llms.toString('utf8').includes(service.title), `llms.txt names ${service.slug}`);
  const llmsPaths = [...llms.toString('utf8').matchAll(/\]\(https:\/\/jjconsultores\.pe(\/[^)]*)\)/g)].map((match) => match[1]).filter((path) => !path.endsWith('.xml'));
  assert.deepEqual(llmsPaths.sort(), [...published].sort(), 'llms.txt lists exactly what the sitemap publishes');
  const rss = readFileSync(join(output, 'rss.xml'), 'utf8');
  assert.match(rss, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<rss version="2.0"/);
  assert.doesNotMatch(rss, /&(?!amp;|lt;|gt;|quot;)/, 'feed text is escaped');
  assert.equal((rss.match(/<item>/g) || []).length, articles.length);
  for (const post of articles) {
    assert.ok(rss.includes(`<link>${domain}/blog/${post.slug}/</link>`), post.slug);
    assert.ok(rss.includes(`<guid isPermaLink="true">${domain}/blog/${post.slug}/</guid>`), post.slug);
  }
  for (const [path, html] of [...pages, ...blog, ...detail]) {
    assert.ok(html.includes(`<link rel="alternate" type="application/rss+xml" title="J&amp;J CONSULTORES Y AUDITORES · Blog" href="${domain}/rss.xml">`), `${path}: feed discovery`);
  }
});

test('approval packaging exports only the generated pages and cannot inherit launch indexing', async () => {
  const result = spawnSync(process.execPath, [join(root, 'scripts/package-pages-preview.mjs')], {
    cwd: root, env: { ...process.env, SITE_URL: 'https://firma.pe', PUBLIC_LAUNCH_READY: 'true', PUBLIC_CONTACT_ENABLED: 'true', PUBLIC_TURNSTILE_SITE_KEY: 'public-test-sitekey', RESEND_API_KEY: 'private-test-sentinel' }, encoding: 'utf8', timeout: 120_000,
  });
  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
  const report = await validatePayload(packageOutput);
  assert.equal(report.files.includes('llms.txt'), false);
  assert.deepEqual(report.files.filter((name) => name.endsWith('.html')), expectedHtml);
  assert.ok(routes.every((route) => report.files.includes(route)));
  assert.equal(report.files.includes('rss.xml'), false);
  assert.ok(report.files.includes('.nojekyll'));
  const home = readFileSync(join(packageOutput, 'index.html'), 'utf8');
  assert.match(home, /href="\/auditores-preview\/nosotros\/"/);
  assert.match(home, /href="\/auditores-preview\/servicios\/"/);
  assert.doesNotMatch(home, /data-contact-mode="live"|challenges.cloudflare|private-test-sentinel/);
});

test('contact delivery requires a public key and emits no server credentials in enabled output', () => {
  const { output, html } = build('contact-enabled', { PUBLIC_CONTACT_ENABLED: 'true',
    PUBLIC_TURNSTILE_SITE_KEY: 'public-test-sitekey', RESEND_API_KEY: 'private-test-sentinel' });
  assert.deepEqual(htmlFiles(output), expectedHtml);
  assert.match(html, /data-contact-mode="live"/);
  assert.match(html, /data-sitekey="public-test-sitekey"/);
  assert.match(html, /challenges.cloudflare.com\/turnstile/);
  assert.match(html, /fetch\('\/api\/contact'/);
  assert.doesNotMatch(html, /private-test-sentinel|onsubmit="return false"/);
  const partial = build('contact-incomplete', { PUBLIC_CONTACT_ENABLED: 'true' }).html;
  assert.match(partial, /data-contact-mode="preview"/);
  assert.doesNotMatch(partial, /challenges.cloudflare|fetch\('/);
});

test('a configured public key enables the approved form unless explicitly disabled', () => {
  const enabled = build('contact-default-enabled', { PUBLIC_CONTACT_ENABLED: '',
    PUBLIC_TURNSTILE_SITE_KEY: 'public-test-sitekey' }).html;
  assert.match(enabled, /data-contact-mode="live"/);
  assert.match(enabled, /data-sitekey="public-test-sitekey"/);
  assert.match(enabled, /challenges.cloudflare.com\/turnstile/);
  const disabled = build('contact-explicit-disabled', { PUBLIC_CONTACT_ENABLED: 'false',
    PUBLIC_TURNSTILE_SITE_KEY: 'public-test-sitekey' }).html;
  assert.match(disabled, /data-contact-mode="preview"/);
  assert.doesNotMatch(disabled, /challenges.cloudflare|fetch\('/);
  const missing = build('contact-default-no-key', { PUBLIC_CONTACT_ENABLED: '' }).html;
  assert.match(missing, /data-contact-mode="preview"/);
});
