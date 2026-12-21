import { secrets } from 'base44:runtime';

// Returns the public Cloudflare Turnstile site key for the contact forms.
// The site key is public by design; the secret key never leaves the server.
export default async function (req) {
  try {
    const siteKey = secrets.get('TURNSTILE_SITE_KEY');
    if (!siteKey) return Response.json({ error: 'Site key not configured' }, { status: 500 });
    return Response.json({ siteKey });
  } catch (error) {
    return Response.json({ error: 'Site key unavailable' }, { status: 500 });
  }
}