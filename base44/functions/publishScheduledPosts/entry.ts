import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

// Flips scheduled blog posts to published once their publish date has arrived.
// Only touches posts that are unpublished, have a publish date, and are not retired.
// Posts with no publish date are treated as drafts and never auto-published.
// Dates stored without a timezone are read as UTC.
function parseDate(value) {
  if (!value) return null;
  const hasZone = /([zZ]|[+-]\d{2}:?\d{2})$/.test(value);
  const d = new Date(hasZone ? value : `${value}Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });
    if (user.role !== 'admin') return Response.json({ error: 'Forbidden' }, { status: 403 });

    const now = Date.now();
    const unpublished = await base44.asServiceRole.entities.BlogPost.filter({ published: false }, '-published_date', 500);

    const due = unpublished.filter((post) => {
      if (post.merged_into) return false;
      const when = parseDate(post.published_date);
      return when !== null && when.getTime() <= now;
    });

    if (due.length > 0) {
      await base44.asServiceRole.entities.BlogPost.bulkUpdate(due.map((post) => ({ id: post.id, published: true })));
    }

    return Response.json({
      checked: unpublished.length,
      published_now: due.map((post) => post.slug),
    });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}