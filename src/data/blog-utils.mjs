/** Posts signed by the firm itself; a named author must be approved by that person. */
export const defaultAuthor = 'Equipo J&J';

/** Newest first. */
export const byNewest = (a, b) => b.data.pubDate - a.data.pubDate;

/** Posts of the same service area first, then the newest others, never the current post. */
export function relatedPosts(posts, current, limit = 3) {
  const others = posts.filter((post) => post.id !== current.id);
  const samePillar = others.filter((post) => post.data.pillar === current.data.pillar);
  return [...samePillar, ...others.filter((post) => !samePillar.includes(post))].slice(0, limit);
}

export const blogPath = (id) => `/blog/${id}/`;

export const formatPostDate = (date) =>
  new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
