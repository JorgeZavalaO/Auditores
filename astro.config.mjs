import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';
import { lastModified, publishedPosts, readBlogPosts } from './config/blog-content.mjs';
import { resolveSite } from './config/site.mjs';

const deployment = resolveSite({ ...loadEnv(process.env.NODE_ENV || 'production', process.cwd(), ''), ...process.env });

// Every built page is public unless it is listed here; drafts are never built, so they cannot leak.
const excludedFromSitemap = new Set(['/404/']);

// Search engines use `lastmod` only when it is truthful, so it comes from each article's own dates.
const posts = publishedPosts(readBlogPosts(fileURLToPath(new URL('./src/content/blog/', import.meta.url))));
const modified = new Map(posts.map((post) => [`/blog/${post.slug}/`, lastModified(post)]));
const newest = [...modified.values()].sort().at(-1);
if (newest) modified.set('/blog/', newest);

export default defineConfig({
  site: deployment.origin,
  output: 'static',
  integrations: deployment.indexable ? [sitemap({
    filter: (page) => !excludedFromSitemap.has(new URL(page).pathname),
    serialize(item) {
      const date = modified.get(new URL(item.url).pathname);
      return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
    },
  })] : [],
  trailingSlash: 'always',
});
