import { getCollection, type CollectionEntry } from 'astro:content';
import { serviceCatalog } from './serviceCatalog';
import { byNewest } from './blog-utils.mjs';

export type BlogPost = CollectionEntry<'blog'>;

/** Drafts are visible while authoring (`astro dev`) and never reach a production build. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort(byNewest);
}

export const pillarLabel = (id: string) => serviceCatalog.find((service) => service.id === id)?.shortTitle ?? id;
