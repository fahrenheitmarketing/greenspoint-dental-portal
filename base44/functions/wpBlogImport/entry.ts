// TEMPORARY one-off migration endpoint: WordPress blog posts -> BlogPost entities.
// Protected by a one-time key. Delete this function once the migration is verified.
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

const IMPORT_KEY = 'gsd-mig-7f3c9a1e5b2d4c86a0e1f9b3d7c5a2e4';
const WP_HOST = 'greenspointdental.com';

const PAGE_MAP = {
  '/': '/', '/about': '/about', '/services': '/services', '/services/general': '/services/general',
  '/services/cosmetic': '/services/cosmetic', '/services/restorative': '/services/restorative',
  '/services/orthodontics': '/services/orthodontics', '/services/specials': '/services/specials',
  '/financing': '/financing', '/blog': '/blog', '/new-patients': '/new-patients', '/contact': '/contact',
  '/service-areas': '/service-areas', '/service-areas/greenspoint': '/service-areas/greenspoint',
  '/service-areas/imperial-valley': '/service-areas/imperial-valley', '/service-areas/southbrook': '/service-areas/southbrook',
  '/service-areas/colonial-hills': '/service-areas/colonial-hills', '/service-areas/green-ridge-north': '/service-areas/green-ridge-north',
  '/es': '/es', '/es/acerca': '/es/acerca', '/es/servicios': '/es/servicios', '/es/servicios/general': '/es/servicios/general',
  '/es/servicios/cosmetica': '/es/servicios/cosmetica', '/es/servicios/restauracion': '/es/servicios/restauracion',
  '/es/servicios/ortodoncia': '/es/servicios/ortodoncia', '/es/financiacion': '/es/financiacion',
  '/es/nuevos-pacientes': '/es/nuevos-pacientes', '/es/blog': '/es/blog', '/es/contacto': '/es/contacto',
  '/es/areas-de-servicio': '/es/areas-de-servicio', '/es/areas-de-servicio/greenspoint': '/es/areas-de-servicio/greenspoint',
  '/es/areas-de-servicio/imperial-valley': '/es/areas-de-servicio/imperial-valley', '/es/areas-de-servicio/southbrook': '/es/areas-de-servicio/southbrook',
  '/es/areas-de-servicio/colonial-hills': '/es/areas-de-servicio/colonial-hills', '/es/areas-de-servicio/green-ridge-north': '/es/areas-de-servicio/green-ridge-north',
};

const EN_TO_ES = {
  '/': '/es', '/about': '/es/acerca', '/services': '/es/servicios', '/services/general': '/es/servicios/general',
  '/services/cosmetic': '/es/servicios/cosmetica', '/services/restorative': '/es/servicios/restauracion',
  '/services/orthodontics': '/es/servicios/ortodoncia', '/financing': '/es/financiacion', '/new-patients': '/es/nuevos-pacientes',
  '/contact': '/es/contacto', '/blog': '/es/blog', '/service-areas': '/es/areas-de-servicio',
  '/service-areas/greenspoint': '/es/areas-de-servicio/greenspoint', '/service-areas/imperial-valley': '/es/areas-de-servicio/imperial-valley',
  '/service-areas/southbrook': '/es/areas-de-servicio/southbrook', '/service-areas/colonial-hills': '/es/areas-de-servicio/colonial-hills',
  '/service-areas/green-ridge-north': '/es/areas-de-servicio/green-ridge-north',
};

const isBase44Media = (u) => typeof u === 'string' && u.includes('base44');

async function rehost(base44, url) {
  if (!url || isBase44Media(url)) return url;
  const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`image ${r.status} ${url}`);
  const blob = await r.blob();
  const name = decodeURIComponent(new URL(url).pathname.split('/').pop() || 'image.jpg');
  const file = new File([blob], name, { type: blob.type || 'image/jpeg' });
  const res = await base44.asServiceRole.integrations.Core.UploadPublicFile({ file });
  return res.file_url;
}

async function listAll(base44) {
  const out = [];
  for (let skip = 0; skip < 5000; skip += 200) {
    const page = await base44.asServiceRole.entities.BlogPost.list('-published_date', 200, skip);
    out.push(...page);
    if (page.length < 200) break;
  }
  return out;
}

export default async function (req) {
  try {
    const raw = await req.text().catch(() => '');
    let body = {};
    try { body = JSON.parse(raw || '{}'); } catch { return Response.json({ error: 'bad json' }, { status: 400 }); }
    if (body.key !== IMPORT_KEY) return Response.json({ error: 'Forbidden' }, { status: 403 });
    const base44 = createClientFromRequest(req);
    const BP = base44.asServiceRole.entities.BlogPost;

    if (body.mode === 'import') {
      const posts = Array.isArray(body.posts) ? body.posts.slice(0, 20) : [];
      const existing = await listAll(base44);
      const bySlug = new Map(existing.map((p) => [p.slug, p]));
      // wp slug -> base44 slug (covers ES posts whose Base44 slug differs from WP)
      const slugAlias = new Map(Object.entries(body.slugAlias || {}));
      const resolveBlog = (wpSlug) => {
        if (bySlug.has(wpSlug)) return wpSlug;
        if (slugAlias.has(wpSlug)) return slugAlias.get(wpSlug);
        const r = existing.find((p) => p.translation_slug === wpSlug);
        if (r) { const partner = existing.find((p) => p.translation_slug === r.slug); if (partner) return partner.slug; }
        return wpSlug;
      };
      const unmapped = new Set();
      const rewrite = (md, lang) => md.replace(/\]\(((?:https?:\/\/(?:www\.)?greenspointdental\.com)?\/[^)\s]*)\)/g, (m, url) => {
        const u = new URL(url, 'https://greenspointdental.com');
        let path = u.pathname.replace(/\/+$/, '') || '/';
        if (lang === 'es' && EN_TO_ES[path]) return `](${EN_TO_ES[path]}${u.hash || ''})`;
        if (PAGE_MAP[path]) return `](${PAGE_MAP[path]}${u.hash || ''})`;
        if (path.startsWith('/blog/') || path.startsWith('/es/blog/')) return `](${path})`;
        const es = path.startsWith('/es/');
        const parts = path.split('/').filter(Boolean);
        const slug = es ? parts[1] : parts[0];
        if (parts.length === (es ? 2 : 1) && slug) return `](${es ? '/es/blog/' : '/blog/'}${resolveBlog(slug)})`;
        unmapped.add(url);
        return m;
      });

      const results = [];
      for (const p of posts) {
        const prior = bySlug.get(p.slug);
        const canReplace = prior && Array.isArray(body.replace) && body.replace.includes(p.slug);
        if (prior && !canReplace) { results.push({ slug: p.slug, status: 'exists' }); continue; }
        try {
          const image_url = canReplace && isBase44Media(prior.image_url) ? prior.image_url : await rehost(base44, p.image_url);
          const content = rewrite(p.content || '', p.lang);
          const words = content.split(/\s+/).length;
          const rec = {
            title: p.title, slug: p.slug, translation_slug: p.translation_slug || null,
            excerpt: p.excerpt, content, category: p.category, image_url, published: true,
            author: 'Greenspoint Dental Team', read_time: Math.max(1, Math.ceil(words / 200)),
            published_date: p.published_date,
          };
          if (p.lang === 'es') { rec.title_es = p.title; rec.content_es = content; rec.excerpt_es = p.excerpt; }
          if (canReplace) {
            await BP.update(prior.id, rec);
            results.push({ slug: p.slug, status: 'replaced', id: prior.id });
          } else {
            const created = await BP.create(rec);
            bySlug.set(p.slug, created);
            results.push({ slug: p.slug, status: 'created', id: created.id });
          }
        } catch (e) {
          results.push({ slug: p.slug, status: 'error', error: String(e.message || e) });
        }
      }
      return Response.json({ results, unmapped: [...unmapped] });
    }

    if (body.mode === 'rehostExisting') {
      const all = await listAll(base44);
      const limit = Math.min(Number(body.limit) || 15, 25);
      const todo = all.filter((p) => p.image_url && !isBase44Media(p.image_url)).slice(0, limit);
      const results = [];
      for (const p of todo) {
        try {
          // reuse the translation partner's Base44 copy when it has one
          const partner = all.find((x) => x.slug === p.translation_slug) || all.find((x) => x.translation_slug === p.slug);
          const sameFile = partner && isBase44Media(partner.image_url) &&
            partner.image_url.split('/').pop() === p.image_url.split('/').pop();
          const url = sameFile ? partner.image_url : await rehost(base44, p.image_url);
          await BP.update(p.id, { image_url: url });
          p.image_url = url;
          results.push({ slug: p.slug, status: sameFile ? 'partner' : 'uploaded' });
        } catch (e) {
          results.push({ slug: p.slug, status: 'error', error: String(e.message || e) });
        }
      }
      const remaining = all.filter((p) => p.image_url && !isBase44Media(p.image_url)).length;
      return Response.json({ results, remaining });
    }

    if (body.mode === 'stripLeadHeading') {
      const all = (await listAll(base44)).filter((p) => (p.published_date || '') > '2026-09-11');
      const norm = (s) => (s || '').toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g, '').trim();
      const results = [];
      for (const p of all) {
        const m = (p.content || '').match(/^#{1,3} (.+)\n+/);
        if (!m) continue;
        const h = norm(m[1]);
        const t = norm(p.title);
        const forced = Array.isArray(body.force) && body.force.includes(p.slug);
        if (!forced && !h || !forced && !(t.startsWith(h.slice(0, 18)) || h.startsWith(t.slice(0, 18)))) { results.push({ slug: p.slug, status: 'kept', heading: m[1] }); continue; }
        const content = p.content.slice(m[0].length);
        const upd = { content };
        if (p.content_es) upd.content_es = content;
        if (body.apply) await BP.update(p.id, upd);
        results.push({ slug: p.slug, status: body.apply ? 'stripped' : 'would-strip' });
      }
      return Response.json({ results });
    }

    return Response.json({ error: 'unknown mode' }, { status: 400 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}
