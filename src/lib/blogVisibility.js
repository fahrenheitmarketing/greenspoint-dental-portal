// A post is live when it is published and its publish date has arrived.
// Posts scheduled for a future date stay hidden until then.
export function isPostLive(post) {
  if (!post || post.published === false) return false;
  if (!post.published_date) return true;
  const when = new Date(post.published_date);
  if (Number.isNaN(when.getTime())) return true;
  return when.getTime() <= Date.now();
}

// A retired post has been merged into another post. It keeps its record but is
// excluded from blog indexes, related posts, hub lists and wrapper pages.
export function isPostRetired(post) {
  return Boolean(post && post.merged_into);
}

// The single test for "may this post appear in a public listing or get a page".
export function isPostVisible(post) {
  return isPostLive(post) && !isPostRetired(post);
}