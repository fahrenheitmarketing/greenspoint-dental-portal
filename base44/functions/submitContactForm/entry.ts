import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { secrets } from 'base44:runtime';

// Public contact form endpoint for /contact and /es/contacto.
// Order: honeypot -> validation -> Turnstile -> rate limit -> spam check ->
// save Lead -> SendGrid email -> Klaviyo profile -> save results.
// Logs never include visitor personal data.

const LIMITS = { first_name: 100, last_name: 100, email: 254, phone: 40, message: 5000, source_url: 500 };
const RATE_LIMIT_SECONDS = 30;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_URL_RE = /(https?:\/\/|www\.|[a-z0-9-]+\.(com|net|org|ru|io|info|biz|xyz|top|site|online|co|me|us|link|click)\b)/i;
const BLOCKED_SCRIPT_RE = /[\u0400-\u04FF\u0500-\u052F\u4E00-\u9FFF\u3400-\u4DBF\u3040-\u30FF\u31F0-\u31FF\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const BLOCKED_DOMAINS = ['@rambler.ru', '@list.ru'];
const BLOCKED_PHRASES = [
  'webinarclones', 'webinar clones', 'guest post', 'link insertion', 'link building',
  'seo audit', 'rank higher', 'not a pitch', 'just something i noticed', 'quick win for both', 'your business feels',
];

const str = (v) => (typeof v === 'string' ? v.trim() : '');

const escapeHtml = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function fail(status, error_code, extra = {}) {
  return Response.json({ success: false, error_code, ...extra }, { status });
}

function getClientIp(req) {
  const cf = req.headers.get('cf-connecting-ip');
  if (cf && cf.trim()) return cf.trim();
  const xff = req.headers.get('x-forwarded-for');
  if (xff) {
    const first = xff.split(',')[0].trim();
    if (first) return first;
  }
  const real = req.headers.get('x-real-ip');
  if (real && real.trim()) return real.trim();
  return null;
}

async function sha256Hex(input) {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function toE164(phone) {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  if (phone.trim().startsWith('+') && digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

function spamReasons({ first_name, last_name, email, message }) {
  const reasons = [];
  if (NAME_URL_RE.test(first_name) || NAME_URL_RE.test(last_name)) reasons.push('url_in_name');
  if (BLOCKED_SCRIPT_RE.test(message)) reasons.push('blocked_script_in_message');
  const lowerEmail = email.toLowerCase();
  if (BLOCKED_DOMAINS.some((d) => lowerEmail.endsWith(d))) reasons.push('blocked_email_domain');
  const lowerMessage = message.toLowerCase();
  const phrase = BLOCKED_PHRASES.find((p) => lowerMessage.includes(p));
  if (phrase) reasons.push(`blocked_phrase:${phrase}`);
  return reasons;
}

async function verifyTurnstile(token, ip) {
  const body = new URLSearchParams();
  body.set('secret', secrets.get('TURNSTILE_SECRET_KEY') || '');
  body.set('response', token);
  if (ip) body.set('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
      signal: AbortSignal.timeout(10000),
    });
    if (res.status >= 500) return { reachable: false };
    const data = await res.json().catch(() => null);
    if (!data) return { reachable: false };
    return { reachable: true, success: data.success === true, codes: data['error-codes'] || [] };
  } catch (_e) {
    return { reachable: false };
  }
}

async function sendEmail(lead) {
  const apiKey = secrets.get('SENDGRID_API_KEY');
  const from = secrets.get('CONTACT_FROM_EMAIL');
  const recipients = (secrets.get('CONTACT_RECIPIENTS') || '')
    .split(',')
    .map((e) => e.trim())
    .filter(Boolean);
  if (!apiKey || !from || recipients.length === 0) {
    return { ok: false, error: 'Email is not configured (missing SendGrid key, sender or recipients)' };
  }

  const fullName = [lead.first_name, lead.last_name].filter(Boolean).join(' ');
  const languageLabel = lead.language === 'es' ? 'Spanish' : 'English';
  const rows = [
    ['Your Name', fullName],
    ['Email', lead.email || '(not provided)'],
    ['Phone', lead.phone],
    ['Message', lead.message],
    ['Language', languageLabel],
    ['Page', lead.source_url || '(unknown)'],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n\n');
  const html =
    '<table cellpadding="8" cellspacing="0" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">' +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="vertical-align:top;font-weight:bold;white-space:nowrap">${escapeHtml(k)}</td><td>${escapeHtml(v).replace(/\r?\n/g, '<br>')}</td></tr>`
      )
      .join('') +
    '</table>';

  const payload = {
    personalizations: [{ to: recipients.map((email) => ({ email })) }],
    from: { email: from, name: 'Greenspoint Dental' },
    subject: 'New submission: Greenspoint Contact',
    content: [
      { type: 'text/plain', value: text },
      { type: 'text/html', value: html },
    ],
    tracking_settings: {
      click_tracking: { enable: false, enable_text: false },
      open_tracking: { enable: false },
    },
  };
  if (lead.email) payload.reply_to = { email: lead.email };

  try {
    const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    if (res.status >= 200 && res.status < 300) return { ok: true };
    const detail = (await res.text().catch(() => '')).slice(0, 1000);
    return { ok: false, status: res.status, error: `SendGrid ${res.status}: ${detail}` };
  } catch (e) {
    return { ok: false, error: `SendGrid request failed: ${e.name || 'error'}` };
  }
}

function isPhoneError(data) {
  const errors = (data && data.errors) || [];
  return errors.some((err) => {
    const pointer = (err.source && err.source.pointer) || '';
    const detail = `${err.detail || ''} ${err.title || ''}`.toLowerCase();
    return pointer.includes('phone_number') || detail.includes('phone');
  });
}

async function syncKlaviyo(lead, submittedAt) {
  const apiKey = secrets.get('KLAVIYO_PRIVATE_API_KEY');
  if (!apiKey) return { ok: false, error: 'Klaviyo is not configured (missing API key)' };

  const headers = {
    Authorization: `Klaviyo-API-Key ${apiKey}`,
    revision: '2024-10-15',
    accept: 'application/vnd.api+json',
    'content-type': 'application/vnd.api+json',
  };

  const buildAttributes = (includePhone) => {
    const attributes = { email: lead.email };
    if (lead.first_name) attributes.first_name = lead.first_name;
    if (lead.last_name) attributes.last_name = lead.last_name;
    const e164 = includePhone ? toE164(lead.phone) : null;
    if (e164) attributes.phone_number = e164;
    const properties = {
      'Submission Date': submittedAt,
      Source: 'https://greenspointdental.com/',
      'Gravity Form': 'Greenspoint Contact',
    };
    if (lead.message) properties.Message = lead.message;
    attributes.properties = properties;
    return attributes;
  };

  const call = async (method, url, body) => {
    const res = await fetch(url, { method, headers, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
    const data = await res.json().catch(() => null);
    return { status: res.status, data };
  };

  const attempt = async (includePhone) => {
    const created = await call('POST', 'https://a.klaviyo.com/api/profiles/', {
      data: { type: 'profile', attributes: buildAttributes(includePhone) },
    });
    if (created.status >= 200 && created.status < 300) return created;
    if (created.status === 409) {
      const id = created.data && created.data.errors && created.data.errors[0] && created.data.errors[0].meta
        ? created.data.errors[0].meta.duplicate_profile_id
        : null;
      if (!id) return created;
      return await call('PATCH', `https://a.klaviyo.com/api/profiles/${encodeURIComponent(id)}/`, {
        data: { type: 'profile', id, attributes: buildAttributes(includePhone) },
      });
    }
    return created;
  };

  try {
    const hasPhone = Boolean(toE164(lead.phone));
    let result = await attempt(hasPhone);
    if (hasPhone && result.status === 400 && isPhoneError(result.data)) {
      result = await attempt(false);
    }
    if (result.status >= 200 && result.status < 300) return { ok: true };
    const detail = JSON.stringify((result.data && result.data.errors) || result.data || '').slice(0, 1000);
    return { ok: false, status: result.status, error: `Klaviyo ${result.status}: ${detail}` };
  } catch (e) {
    return { ok: false, error: `Klaviyo request failed: ${e.name || 'error'}` };
  }
}

export default async function (req) {
  if (req.method !== 'POST') {
    return Response.json({ success: false, error_code: 'method_not_allowed' }, { status: 405, headers: { Allow: 'POST' } });
  }

  try {
    const base44 = createClientFromRequest(req);
    const body = await req.json().catch(() => ({}));

    // a. Honeypot: pretend success, do nothing.
    if (str(body.honeypot)) return Response.json({ success: true });

    // b. Server-side validation.
    const input = {
      first_name: str(body.first_name),
      last_name: str(body.last_name),
      email: str(body.email),
      phone: str(body.phone),
      message: str(body.message),
      source_url: str(body.source_url).slice(0, LIMITS.source_url),
    };
    const language = body.language === 'es' ? 'es' : 'en';

    const field_errors = {};
    for (const key of ['first_name', 'phone', 'message']) {
      if (!input[key]) field_errors[key] = 'required';
    }
    for (const key of ['first_name', 'last_name', 'email', 'phone', 'message']) {
      if (!field_errors[key] && input[key].length > LIMITS[key]) field_errors[key] = 'too_long';
    }
    if (input.email && !field_errors.email && !EMAIL_RE.test(input.email)) field_errors.email = 'invalid_email';
    if (input.phone && !field_errors.phone) {
      const digits = input.phone.replace(/\D/g, '').length;
      if (digits < 7 || digits > 15) field_errors.phone = 'invalid_phone';
    }
    if (Object.keys(field_errors).length > 0) return fail(400, 'validation', { field_errors });

    // c. Turnstile verification.
    const ip = getClientIp(req);
    const token = str(body.turnstile_token);
    if (!token) return fail(400, 'captcha');
    const notes = [];
    const verdict = await verifyTurnstile(token, ip);
    if (!verdict.reachable) {
      notes.push('turnstile_unreachable');
      console.warn('Turnstile could not be reached; continuing');
    } else if (!verdict.success) {
      console.info('Turnstile rejected token', verdict.codes);
      return fail(403, 'captcha');
    }

    // d. Rate limit: one submission per IP every 30 seconds.
    let ip_hash = '';
    if (ip) {
      ip_hash = await sha256Hex(`${secrets.get('IP_HASH_SALT') || ''}:${ip}`);
      const since = new Date(Date.now() - RATE_LIMIT_SECONDS * 1000).toISOString();
      const recent = await base44.asServiceRole.entities.Lead.filter(
        { ip_hash, created_date: { $gte: since } },
        '-created_date',
        1
      ).catch((e) => {
        console.warn('Rate limit lookup failed; continuing', e.status || '');
        return [];
      });
      if (recent.length > 0) return fail(429, 'rate_limited');
    }

    // e. Spam rules.
    const reasons = spamReasons(input);
    const isSpam = reasons.length > 0;
    const spam_reason = [...reasons, ...notes].join('; ');

    // f. Save the lead before sending anything.
    const leadData = {
      ...input,
      language,
      status: isSpam ? 'spam' : 'new',
      spam_reason,
      ip_hash,
      email_status: isSpam ? 'skipped' : 'pending',
      klaviyo_status: isSpam ? 'skipped' : input.email ? 'pending' : 'skipped',
    };
    let lead = null;
    try {
      lead = await base44.asServiceRole.entities.Lead.create(leadData);
    } catch (e) {
      console.error('Lead save failed', e.status || '', e.message ? e.message.slice(0, 200) : '');
    }

    if (isSpam) {
      console.info('Submission marked as spam', reasons.map((r) => r.split(':')[0]));
      return Response.json({ success: true });
    }

    // g. Notification email.
    const submittedAt = new Date().toISOString();
    const emailResult = await sendEmail(leadData);
    if (!emailResult.ok) console.error('Contact email failed', emailResult.status || 'no_status');

    // h. Klaviyo profile (only when a valid email was given).
    let klaviyoResult = null;
    if (input.email) {
      klaviyoResult = await syncKlaviyo(leadData, submittedAt);
      if (!klaviyoResult.ok) console.error('Klaviyo sync failed', klaviyoResult.status || 'no_status');
    }

    // i. Record results on the lead.
    if (lead) {
      const update = {
        email_status: emailResult.ok ? 'sent' : 'failed',
        email_error: emailResult.ok ? '' : emailResult.error || 'unknown error',
      };
      if (klaviyoResult) {
        update.klaviyo_status = klaviyoResult.ok ? 'synced' : 'failed';
        update.klaviyo_error = klaviyoResult.ok ? '' : klaviyoResult.error || 'unknown error';
      }
      await base44.asServiceRole.entities.Lead.update(lead.id, update).catch((e) => {
        console.error('Lead result update failed', e.status || '');
      });
      return Response.json({ success: true });
    }

    if (emailResult.ok) return Response.json({ success: true });
    return fail(500, 'server');
  } catch (error) {
    console.error('submitContactForm crashed', error && error.name ? error.name : 'error');
    return fail(500, 'server');
  }
}