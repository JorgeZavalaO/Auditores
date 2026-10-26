import type { APIRoute } from 'astro';
import { resolveSite } from '../../config/site.mjs';
import { company } from '../data/site';
import { getPublishedPosts, pillarLabel } from '../data/blog';
import { blogPath } from '../data/blog-utils.mjs';

const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const deployment = () => resolveSite({ SITE_URL: import.meta.env.SITE, PUBLIC_LAUNCH_READY: import.meta.env.PUBLIC_LAUNCH_READY });

// A dynamic route is the only way to emit no file at all: feed items need absolute URLs,
// so previews and non-launch builds publish no feed instead of a placeholder `rss.xml`.
export function getStaticPaths() {
  return deployment().indexable ? [{ params: { feed: 'rss' } }] : [];
}

export const GET: APIRoute = async () => {
  const { origin } = deployment();
  const posts = await getPublishedPosts();
  const url = (path: string) => new URL(path, origin).href;
  const items = posts.map((post) => `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${url(blogPath(post.id))}</link>
      <guid isPermaLink="true">${url(blogPath(post.id))}</guid>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
      <category>${escapeXml(pillarLabel(post.data.pillar))}</category>
      <description>${escapeXml(post.data.description)}</description>
    </item>`).join('\n');
  const newest = posts[0]?.data.updatedDate ?? posts[0]?.data.pubDate;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${company.name} · Blog`)}</title>
    <link>${url('/blog/')}</link>
    <description>Guías prácticas de auditoría, contabilidad, planillas y control interno para empresas en Perú.</description>
    <language>es-pe</language>
    <atom:link href="${url('/rss.xml')}" rel="self" type="application/rss+xml" />${newest ? `\n    <lastBuildDate>${newest.toUTCString()}</lastBuildDate>` : ''}
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
