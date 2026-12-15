// Public URL for a post. Every post has its own standalone page:
// English at /<slug>, Spanish at /es/<slug>. The indexes stay at /blog and /es/blog.

export function postPath(post, lang = 'en') {
  const slug = typeof post === 'string' ? post : post && post.slug;
  if (!slug) return lang === 'es' ? '/es/blog' : '/blog';
  return lang === 'es' ? `/es/${slug}` : `/${slug}`;
}