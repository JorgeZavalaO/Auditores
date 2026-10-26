import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Read top-level scalar fields from a Markdown front matter block. */
export function parseFrontmatter(source) {
  const block = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  if (!block) return {};
  const data = {};
  for (const line of block[1].split('\n')) {
    const field = line.match(/^([A-Za-z][\w-]*):[ \t]*(.*?)\s*$/);
    if (field) data[field[1]] = field[2].replace(/^(["'])(.*)\1$/, '$2');
  }
  return data;
}

/** List blog posts straight from disk so Node-only code (config, tests) shares the Astro collection's source of truth. */
export function readBlogPosts(directory) {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md') && !entry.name.startsWith('_'))
    .map((entry) => {
      const data = parseFrontmatter(readFileSync(join(directory, entry.name), 'utf8'));
      return { slug: entry.name.slice(0, -3), draft: data.draft === 'true', data };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

export const publishedPosts = (posts) => posts.filter((post) => !post.draft);

/** Last meaningful change of a post, used for sitemap `lastmod`. */
export const lastModified = (post) => post.data.updatedDate || post.data.pubDate;
