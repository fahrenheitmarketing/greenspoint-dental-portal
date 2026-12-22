// Central per-route search metadata: browser title, meta description,
// canonical URL and language alternates for every static page.
//
// Blog posts and neighborhood pages set their own metadata from their records,
// so they are deliberately absent here.

import { SHEET_META } from './sheetMeta';

export const SITE_URL = 'https://greenspointdental.com';

export const DEFAULT_TITLE =
  'Greenspoint Dental | Affordable Dentist in Houston TX | Cosmetic, Family & Orthodontics';

export const DEFAULT_DESCRIPTION =
  'Family dentist in Greenspoint, Houston, TX 77060. Bilingual care, honest pricing and no judgment.';

// Each pair is one English page and its Spanish counterpart, so the
// hreflang annotations are always reciprocal.
const PAGE_PAIRS = [
  {
    en: '/',
    es: '/es',
    enMeta: {
      title: 'Greenspoint Dental | Family Dentist in Houston, TX',
      description:
        'Family dentist in Greenspoint, Houston, TX 77060. $99 new patient exam with X-rays and cleaning, flexible financing, bilingual team. Call (281) 876-2278.',
    },
    esMeta: {
      title: 'Greenspoint Dental | Dentista Familiar en Houston, TX',
      description:
        'Dentista familiar en Greenspoint, Houston, TX 77060. Examen de paciente nuevo por $99 con radiografías y limpieza, financiamiento flexible. Llama al (281) 876-2278.',
    },
  },
  {
    en: '/about',
    es: '/es/acerca',
    enMeta: {
      title: 'About Greenspoint Dental | Houston Dentists Since 1997',
      description:
        'Meet the bilingual team behind Greenspoint Dental. Serving North Houston families since 1997 with honest pricing, clear treatment plans and judgment-free care.',
    },
    esMeta: {
      title: 'Sobre Greenspoint Dental | Dentistas en Houston desde 1997',
      description:
        'Conoce al equipo bilingüe de Greenspoint Dental. Sirviendo a familias del norte de Houston desde 1997 con precios honestos y planes de tratamiento claros.',
    },
  },
  {
    en: '/services',
    es: '/es/servicios',
    enMeta: {
      title: 'Dental Services in Houston, TX | Greenspoint Dental',
      description:
        'General, cosmetic, restorative and orthodontic dentistry under one roof in Greenspoint, Houston. One bilingual team for cleanings, veneers, implants and braces.',
    },
    esMeta: {
      title: 'Servicios Dentales en Houston, TX | Greenspoint Dental',
      description:
        'Odontología general, cosmética, restauradora y ortodoncia bajo un mismo techo en Greenspoint, Houston. Un equipo bilingüe para limpiezas, implantes y brackets.',
    },
  },
  {
    en: '/services/general',
    es: '/es/servicios/general',
    enMeta: {
      title: 'General Dentistry in Houston, TX | Greenspoint Dental',
      description:
        'Cleanings, exams, fillings and preventive care for the whole family in Greenspoint, Houston. Bilingual team and upfront pricing. Call (281) 876-2278.',
    },
    esMeta: {
      title: 'Odontología General en Houston, TX | Greenspoint Dental',
      description:
        'Limpiezas, exámenes, empastes y cuidado preventivo para toda la familia en Greenspoint, Houston. Equipo bilingüe y precios claros. Llama al (281) 876-2278.',
    },
  },
  {
    en: '/services/cosmetic',
    es: '/es/servicios/cosmetica',
    enMeta: {
      title: 'Cosmetic Dentistry in Houston, TX | Veneers and Whitening',
      description:
        'Professional teeth whitening, veneers and smile makeovers in Greenspoint, Houston. Veneers from $695 per unit with flexible financing available.',
    },
    esMeta: {
      title: 'Odontología Cosmética en Houston | Carillas y Blanqueamiento',
      description:
        'Blanqueamiento profesional, carillas y transformaciones de sonrisa en Greenspoint, Houston. Carillas desde $695 por unidad con financiamiento disponible.',
    },
  },
  {
    en: '/services/restorative',
    es: '/es/servicios/restauracion',
    enMeta: {
      title: 'Restorative Dentistry in Houston, TX | Implants and Crowns',
      description:
        'Dental implants, crowns, bridges and root canals in Greenspoint, Houston. Restore comfort and function with clear pricing before treatment begins.',
    },
    esMeta: {
      title: 'Odontología Restauradora en Houston | Implantes y Coronas',
      description:
        'Implantes dentales, coronas, puentes y endodoncia en Greenspoint, Houston. Recupera comodidad y función con precios claros antes de empezar el tratamiento.',
    },
  },
  {
    en: '/services/orthodontics',
    es: '/es/servicios/ortodoncia',
    enMeta: {
      title: 'Orthodontics in Houston, TX | Braces and Clear Aligners',
      description:
        'Braces and clear aligner treatment for teens and adults in Greenspoint, Houston. Bilingual team, free consultation and payment plans available.',
    },
    esMeta: {
      title: 'Ortodoncia en Houston, TX | Brackets y Alineadores',
      description:
        'Brackets y alineadores transparentes para adolescentes y adultos en Greenspoint, Houston. Equipo bilingüe, consulta gratis y planes de pago disponibles.',
    },
  },
  {
    en: '/services/specials',
    es: '/es/servicios/especiales',
    enMeta: {
      title: 'New Patient Specials | $99 Exam in Houston, TX',
      description:
        'New patient special: $99 exam, X-rays and cleaning in Greenspoint, Houston. Veneer packages from $2,780. No insurance needed. Call (281) 876-2278.',
    },
    esMeta: {
      title: 'Ofertas para Pacientes Nuevos | Examen por $99 en Houston',
      description:
        'Oferta de paciente nuevo: examen, radiografías y limpieza por $99 en Greenspoint, Houston. Paquetes de carillas desde $2,780. Llama al (281) 876-2278.',
    },
  },
  {
    en: '/financing',
    es: '/es/financiacion',
    enMeta: {
      title: 'Dental Financing and Insurance | Greenspoint Dental Houston',
      description:
        'Flexible dental payment plans and insurance help in Houston. Transparent pricing, options without a credit check, and a team that explains costs upfront.',
    },
    esMeta: {
      title: 'Financiamiento y Seguros Dentales | Greenspoint Dental Houston',
      description:
        'Planes de pago flexibles y ayuda con seguros dentales en Houston. Precios transparentes, opciones sin verificación de crédito y costos explicados por adelantado.',
    },
  },
  {
    en: '/blog',
    es: '/es/blog',
    enMeta: {
      title: 'Dental Health Blog | Greenspoint Dental Houston',
      description:
        'Practical dental health guides from the Greenspoint Dental team in Houston. Prevention, cost, family care and confidence, in English and Spanish.',
    },
    esMeta: {
      title: 'Blog de Salud Dental | Greenspoint Dental Houston',
      description:
        'Guías prácticas de salud dental del equipo de Greenspoint Dental en Houston. Prevención, costos, cuidado familiar y confianza, en inglés y español.',
    },
  },
  {
    en: '/contact',
    es: '/es/contacto',
    enMeta: {
      title: 'Contact Greenspoint Dental | Dentist in Houston, TX 77060',
      description:
        'Book an appointment at Greenspoint Dental, 12523 Greenspoint Dr, Houston, TX 77060. Same-day emergency visits. Call (281) 876-2278 or send a message.',
    },
    esMeta: {
      title: 'Contacta a Greenspoint Dental | Dentista en Houston, TX 77060',
      description:
        'Agenda tu cita en Greenspoint Dental, 12523 Greenspoint Dr, Houston, TX 77060. Citas de emergencia el mismo día. Llama al (281) 876-2278 o escríbenos.',
    },
  },
  {
    en: '/new-patients',
    es: '/es/nuevos-pacientes',
    enMeta: {
      title: 'New Patient Information | Greenspoint Dental Houston',
      description:
        'What to expect on your first visit to Greenspoint Dental in Houston: patient forms, digital X-rays, a clear treatment plan and costs explained upfront.',
    },
    esMeta: {
      title: 'Información para Pacientes Nuevos | Greenspoint Dental Houston',
      description:
        'Qué esperar en tu primera visita a Greenspoint Dental en Houston: formularios, radiografías digitales, plan de tratamiento claro y costos explicados.',
    },
  },
  {
    en: '/privacy-policy',
    es: '/es/politica-de-privacidad',
    enMeta: {
      title: 'Privacy Policy | Greenspoint Dental',
      description:
        'How Greenspoint Dental collects, uses and protects the information you share through our website, and the choices you have about your personal data.',
    },
    esMeta: {
      title: 'Política de Privacidad | Greenspoint Dental',
      description:
        'Cómo Greenspoint Dental recopila, usa y protege la información que compartes en nuestro sitio web, y las opciones que tienes sobre tus datos personales.',
    },
  },
  {
    en: '/terms-of-service',
    es: '/es/terminos-del-servicio',
    enMeta: {
      title: 'Terms of Service | Greenspoint Dental',
      description:
        'The terms that apply when you use the Greenspoint Dental website, including medical disclaimers, appointment communications, payments and privacy.',
    },
    esMeta: {
      title: 'Términos del Servicio | Greenspoint Dental',
      description:
        'Los términos que aplican al usar el sitio web de Greenspoint Dental, incluyendo avisos médicos, comunicaciones de citas, pagos y privacidad.',
    },
  },
];

function buildAlternates(en, es) {
  return [
    { hreflang: 'en', path: en },
    { hreflang: 'es', path: es },
    { hreflang: 'x-default', path: en },
  ];
}

// Neighbourhood pages set their own title and description, but their language
// pairs follow one URL pattern, so the alternates are built here.
export function serviceAreaAlternates(path) {
  const match = path.match(/^(?:\/service-areas|\/es\/areas-de-servicio)(\/[^/]+)?$/);
  if (!match) return [];
  const slug = match[1] || '';
  return buildAlternates(`/service-areas${slug}`, `/es/areas-de-servicio${slug}`);
}

// path -> { title, description, alternates }
export const ROUTE_META = PAGE_PAIRS.reduce((acc, pair) => {
  acc[pair.en] = { ...pair.enMeta, ...SHEET_META[pair.en], alternates: buildAlternates(pair.en, pair.es) };
  acc[pair.es] = { ...pair.esMeta, ...SHEET_META[pair.es], alternates: buildAlternates(pair.en, pair.es) };
  return acc;
}, {});

// Absolute URL for a site path, used for canonical and hreflang tags.
export function canonicalUrl(path = '/') {
  if (!path) return `${SITE_URL}/`;
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

// Collapses whitespace, drops markdown syntax and trims to a usable length.
export function excerptFrom(text, max = 160) {
  const plain = String(text || '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

function setMetaName(name, content) {
  if (!content) return;
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function setCanonical(path) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', canonicalUrl(path));
}

export function clearAlternates() {
  document.head
    .querySelectorAll('link[rel="alternate"][data-seo-alternate="true"]')
    .forEach((node) => node.remove());
}

export function setAlternates(alternates) {
  clearAlternates();
  (alternates || []).forEach((alternate) => {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', alternate.hreflang);
    link.setAttribute('href', canonicalUrl(alternate.path));
    link.setAttribute('data-seo-alternate', 'true');
    document.head.appendChild(link);
  });
}

// Applies metadata for a page that owns its content, such as a blog post.
export function applyContentMeta({ title, description, path, alternates }) {
  const sheet = SHEET_META[path];
  const pageTitle = sheet?.title || title;
  if (pageTitle) document.title = pageTitle;
  setMetaName('description', sheet?.description || description);
  if (path) setCanonical(path);
  setAlternates(alternates);
}

// Applies the central metadata for a static route.
// Returns false when the route is not in the map, so callers leave the page
// alone to set its own title and description.
export function applyRouteMeta(path) {
  const meta = ROUTE_META[path];
  if (!meta) return false;
  document.title = meta.title;
  setMetaName('description', meta.description);
  setCanonical(path);
  setAlternates(meta.alternates);
  return true;
}