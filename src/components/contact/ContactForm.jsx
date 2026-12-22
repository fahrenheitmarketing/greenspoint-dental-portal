import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';

// Shared contact form for /contact and /es/contacto.
// Cloudflare Turnstile is rendered explicitly so it works on client-side navigation.

const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let turnstileLoader = null;
let siteKeyPromise = null;

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!turnstileLoader) {
    turnstileLoader = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = TURNSTILE_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => resolve(window.turnstile);
      script.onerror = () => {
        turnstileLoader = null;
        script.remove();
        reject(new Error('turnstile_load_failed'));
      };
      document.head.appendChild(script);
    });
  }
  return turnstileLoader;
}

function getSiteKey() {
  if (!siteKeyPromise) {
    siteKeyPromise = base44.functions
      .invoke('getTurnstileSiteKey', {})
      .then((res) => {
        const key = res && res.data && res.data.siteKey;
        if (!key) throw new Error('no_site_key');
        return key;
      })
      .catch((err) => {
        siteKeyPromise = null;
        throw err;
      });
  }
  return siteKeyPromise;
}

const COPY = {
  en: {
    thanksTitle: 'Thank You!',
    thanksText:
      "We've received your message and will call you within one business day to confirm your appointment. ¡Gracias por contactarnos!",
    firstName: 'First Name *',
    firstNamePh: 'Your first name',
    lastName: 'Last Name',
    lastNamePh: 'Your last name',
    email: 'Email',
    emailPh: 'your@email.com',
    phone: 'Phone *',
    phonePh: '(555) 123-4567',
    message: 'Message *',
    messagePh: 'Tell us how we can help you...',
    submit: 'Request Appointment',
    note: "We'll call you within one business day to confirm. Se habla español.",
    fieldErrors: {
      required: 'This field is required.',
      too_long: 'This is too long. Please shorten it.',
      invalid_email: 'Please enter a valid email address.',
      invalid_phone: 'Please enter a valid phone number.',
    },
    errors: {
      captcha: 'Please complete the security check and try again.',
      rate_limited: 'Please wait a few seconds before sending again.',
      validation: 'Please check the highlighted fields.',
      server: "Sorry, we couldn't send your message. Please try again.",
    },
    callFallback: 'You can also call us at',
  },
  es: {
    thanksTitle: '¡Gracias!',
    thanksText:
      'Hemos recibido tu mensaje y te llamaremos dentro de un día hábil para confirmar tu cita. ¡Gracias por contactarnos!',
    firstName: 'Nombre *',
    firstNamePh: 'Tu nombre',
    lastName: 'Apellido',
    lastNamePh: 'Tu apellido',
    email: 'Correo Electrónico',
    emailPh: 'tu@correo.com',
    phone: 'Teléfono *',
    phonePh: '(555) 123-4567',
    message: 'Mensaje *',
    messagePh: 'Cuéntanos cómo podemos ayudarte...',
    submit: 'Solicitar Cita',
    note: 'Te llamaremos dentro de un día hábil para confirmar. Se habla español.',
    fieldErrors: {
      required: 'Este campo es obligatorio.',
      too_long: 'Es demasiado largo. Por favor, acórtalo.',
      invalid_email: 'Por favor, ingresa un correo electrónico válido.',
      invalid_phone: 'Por favor, ingresa un número de teléfono válido.',
    },
    errors: {
      captcha: 'Por favor, completa la verificación de seguridad e inténtalo de nuevo.',
      rate_limited: 'Por favor, espera unos segundos antes de enviar de nuevo.',
      validation: 'Por favor, revisa los campos marcados.',
      server: 'Lo sentimos, no pudimos enviar tu mensaje. Por favor, inténtalo de nuevo.',
    },
    callFallback: 'También puedes llamarnos al',
  },
};

const LABEL_CLASS = 'text-sm font-medium text-foreground mb-1.5 block';
const EMPTY = { firstName: '', lastName: '', email: '', phone: '', message: '', honeypot: '' };

export default function ContactForm({ lang = 'en' }) {
  const t = COPY[lang] || COPY.en;
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [token, setToken] = useState('');
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);

  // Render Turnstile explicitly; remove it on unmount or when the form is replaced.
  useEffect(() => {
    if (submitted) return undefined;
    let cancelled = false;

    Promise.all([getSiteKey(), loadTurnstile()])
      .then(([siteKey, turnstile]) => {
        if (cancelled || !containerRef.current || !turnstile) return;
        widgetIdRef.current = turnstile.render(containerRef.current, {
          sitekey: siteKey,
          language: lang === 'es' ? 'es' : 'en',
          callback: (value) => {
            setToken(value);
            setFormError((prev) => (prev === 'captcha' ? '' : prev));
          },
          'expired-callback': () => {
            setToken('');
            if (window.turnstile && widgetIdRef.current !== null) window.turnstile.reset(widgetIdRef.current);
          },
          'error-callback': () => {
            setToken('');
            if (window.turnstile && widgetIdRef.current !== null) window.turnstile.reset(widgetIdRef.current);
          },
        });
      })
      .catch(() => {
        // Widget could not load; the submit will show the security-check message.
      });

    return () => {
      cancelled = true;
      if (window.turnstile && widgetIdRef.current !== null) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch (_e) {
          // already removed
        }
      }
      widgetIdRef.current = null;
      setToken('');
    };
  }, [lang, submitted]);

  const resetTurnstile = () => {
    setToken('');
    if (window.turnstile && widgetIdRef.current !== null) window.turnstile.reset(widgetIdRef.current);
  };

  const update = (key, serverKey) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    if (serverKey && fieldErrors[serverKey]) setFieldErrors({ ...fieldErrors, [serverKey]: undefined });
  };

  const handleError = (data) => {
    const code = (data && data.error_code) || 'server';
    setFieldErrors((data && data.field_errors) || {});
    setFormError(t.errors[code] ? code : 'server');
    resetTurnstile();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setFormError('');
    setFieldErrors({});

    if (!token && !form.honeypot) {
      setFormError('captcha');
      return;
    }

    setSending(true);
    try {
      const res = await base44.functions.invoke('submitContactForm', {
        first_name: form.firstName,
        last_name: form.lastName,
        email: form.email,
        phone: form.phone,
        message: form.message,
        honeypot: form.honeypot,
        turnstile_token: token,
        source_url: window.location.href,
        language: lang === 'es' ? 'es' : 'en',
      });
      if (res && res.data && res.data.success === true) {
        setSubmitted(true);
      } else {
        handleError(res && res.data);
      }
    } catch (err) {
      handleError(err && err.response && err.response.data);
    } finally {
      setSending(false);
    }
  };

  const fieldError = (key) =>
    fieldErrors[key] ? (
      <p className="text-sm text-destructive mt-1.5">{t.fieldErrors[fieldErrors[key]] || t.fieldErrors.required}</p>
    ) : null;

  if (submitted) {
    return (
      <div className="p-10 rounded-2xl bg-primary/5 border border-primary/20 text-center">
        <CheckCircle className="w-12 h-12 text-primary mx-auto mb-4" />
        <h3 className="font-heading text-2xl text-foreground mb-2">{t.thanksTitle}</h3>
        <p className="text-muted-foreground">{t.thanksText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot: hidden from real users, bots fill it */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
        <label htmlFor={`website-${lang}`}>Website</label>
        <input
          id={`website-${lang}`}
          name="website"
          type="text"
          tabIndex="-1"
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={LABEL_CLASS}>{t.firstName}</label>
          <Input
            required
            maxLength={100}
            value={form.firstName}
            onChange={update('firstName', 'first_name')}
            placeholder={t.firstNamePh}
            className="rounded-xl"
            aria-invalid={Boolean(fieldErrors.first_name)}
          />
          {fieldError('first_name')}
        </div>
        <div>
          <label className={LABEL_CLASS}>{t.lastName}</label>
          <Input
            maxLength={100}
            value={form.lastName}
            onChange={update('lastName', 'last_name')}
            placeholder={t.lastNamePh}
            className="rounded-xl"
            aria-invalid={Boolean(fieldErrors.last_name)}
          />
          {fieldError('last_name')}
        </div>
      </div>
      <div>
        <label className={LABEL_CLASS}>{t.email}</label>
        <Input
          type="email"
          maxLength={254}
          value={form.email}
          onChange={update('email', 'email')}
          placeholder={t.emailPh}
          className="rounded-xl"
          aria-invalid={Boolean(fieldErrors.email)}
        />
        {fieldError('email')}
      </div>
      <div>
        <label className={LABEL_CLASS}>{t.phone}</label>
        <Input
          required
          type="tel"
          maxLength={40}
          value={form.phone}
          onChange={update('phone', 'phone')}
          placeholder={t.phonePh}
          className="rounded-xl"
          aria-invalid={Boolean(fieldErrors.phone)}
        />
        {fieldError('phone')}
      </div>
      <div>
        <label className={LABEL_CLASS}>{t.message}</label>
        <Textarea
          required
          maxLength={5000}
          value={form.message}
          onChange={update('message', 'message')}
          placeholder={t.messagePh}
          rows={4}
          className="rounded-xl"
          aria-invalid={Boolean(fieldErrors.message)}
        />
        {fieldError('message')}
      </div>

      {/* Cloudflare Turnstile */}
      <div ref={containerRef} />

      {formError && (
        <div role="alert" className="text-sm text-destructive">
          <p>{t.errors[formError]}</p>
          <p className="mt-1">
            {t.callFallback}{' '}
            <a href="tel:+12818762278" className="font-semibold underline">
              (281) 876-2278
            </a>
            .
          </p>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={sending}
        aria-busy={sending}
        className="w-full bg-primary hover:bg-primary/90 rounded-full font-semibold"
      >
        {t.submit}
      </Button>
      <p className="text-xs text-muted-foreground text-center">{t.note}</p>
    </form>
  );
}