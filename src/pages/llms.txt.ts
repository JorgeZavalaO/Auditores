import type { APIRoute } from 'astro';
import { getPublishedPosts } from '../data/blog';
import { buildLlms } from '../data/llms.mjs';

export const GET: APIRoute = async () => {
  const posts = (await getPublishedPosts()).map((post) => ({ slug: post.id, title: post.data.title, description: post.data.description }));
  return new Response(buildLlms({ posts }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
