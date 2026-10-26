import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../data/blog';
import { buildLlms } from '../data/llms.mjs';
import { serviceCatalog } from '../data/serviceCatalog';

export const GET: APIRoute = async () => {
  const posts = (await getPublishedPosts()).map((post) => ({ slug: post.id, title: post.data.title, description: post.data.description }));
  const services = serviceCatalog.map(({ slug, title, summary }) => ({ slug, title, summary }));
  return new Response(buildLlms({ posts, services }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
