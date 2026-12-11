// A post is live when it is published and its publish date has arrived.
// Posts scheduled for a future date stay hidden until then.
export function isPostLive(post) {
  if (!post || post.published === false) return false;
  if (!post.published_date) return true;
  const when = new Date(post.published_date);
  if (Number.isNaN(when.getTime())) return true;
  return when.getTime() <= Date.now();
}
