// Single source of truth for service and sub-service hubs.
//
// A post's hub is its sub-service page when that sub-service has built: true.
// Otherwise the hub is the post's service page. Nothing here creates a route:
// sub-service pages do not exist yet, so every sub-service starts at built: false.

export const SERVICES = {
  general: {
    key: 'general',
    name: 'General Dentistry',
    nameEs: 'Odontología General',
    path: '/services/general',
    pathEs: '/es/servicios/general',
    built: true,
  },
  cosmetic: {
    key: 'cosmetic',
    name: 'Cosmetic Dentistry',
    nameEs: 'Odontología Cosmética',
    path: '/services/cosmetic',
    pathEs: '/es/servicios/cosmetica',
    built: true,
  },
  restorative: {
    key: 'restorative',
    name: 'Restorative Dentistry',
    nameEs: 'Odontología Restauradora',
    path: '/services/restorative',
    pathEs: '/es/servicios/restauracion',
    built: true,
  },
  orthodontics: {
    key: 'orthodontics',
    name: 'Orthodontics',
    nameEs: 'Ortodoncia',
    path: '/services/orthodontics',
    pathEs: '/es/servicios/ortodoncia',
    built: true,
  },
};

export const SUB_SERVICES = {
  'dental-implants': {
    key: 'dental-implants',
    parent: 'restorative',
    name: 'Dental Implants',
    nameEs: 'Implantes Dentales',
    path: '/services/restorative/dental-implants',
    pathEs: '/es/servicios/restauracion/implantes-dentales',
    built: false,
  },
  'gum-disease-treatment': {
    key: 'gum-disease-treatment',
    parent: 'restorative',
    name: 'Gum and Periodontal Treatment',
    nameEs: 'Tratamiento de Encías y Periodontal',
    path: '/services/restorative/gum-disease-treatment',
    pathEs: '/es/servicios/restauracion/tratamiento-de-encias',
    built: false,
  },
  'teeth-whitening': {
    key: 'teeth-whitening',
    parent: 'cosmetic',
    name: 'Teeth Whitening',
    nameEs: 'Blanqueamiento Dental',
    path: '/services/cosmetic/teeth-whitening',
    pathEs: '/es/servicios/cosmetica/blanqueamiento-dental',
    built: false,
  },
  invisalign: {
    key: 'invisalign',
    parent: 'orthodontics',
    name: 'Invisalign Clear Aligners',
    nameEs: 'Alineadores Transparentes Invisalign',
    path: '/services/orthodontics/invisalign',
    pathEs: '/es/servicios/ortodoncia/invisalign',
    built: false,
  },
  'emergency-dentistry': {
    key: 'emergency-dentistry',
    parent: 'general',
    name: 'Emergency Dental Care',
    nameEs: 'Atención Dental de Emergencia',
    path: '/services/general/emergency-dentistry',
    pathEs: '/es/servicios/general/emergencias-dentales',
    built: false,
  },
  'sedation-dentistry': {
    key: 'sedation-dentistry',
    parent: 'general',
    name: 'Sedation Dentistry',
    nameEs: 'Sedación Dental',
    path: '/services/general/sedation-dentistry',
    pathEs: '/es/servicios/general/sedacion-dental',
    built: false,
  },
  'pediatric-dentistry': {
    key: 'pediatric-dentistry',
    parent: 'general',
    name: 'Pediatric Dentistry',
    nameEs: 'Odontopediatría',
    path: '/services/general/pediatric-dentistry',
    pathEs: '/es/servicios/general/odontopediatria',
    built: false,
  },
};

export const SERVICE_KEYS = Object.keys(SERVICES);
export const SUB_SERVICE_KEYS = Object.keys(SUB_SERVICES);

export const BREADCRUMB_LABELS = {
  en: { home: 'Home', services: 'Services' },
  es: { home: 'Inicio', services: 'Servicios' },
};

export function getService(key) {
  return SERVICES[key] || null;
}

export function getSubService(key) {
  return SUB_SERVICES[key] || null;
}

export function serviceName(serviceKey, lang = 'en') {
  const service = getService(serviceKey);
  if (!service) return '';
  return lang === 'es' ? service.nameEs : service.name;
}

export function servicePath(serviceKey, lang = 'en') {
  const service = getService(serviceKey);
  if (!service) return '';
  return lang === 'es' ? service.pathEs : service.path;
}

// The page a post belongs to: its built sub-service, else its service.
export function getHub(post) {
  if (!post) return null;
  const sub = post.sub_service ? getSubService(post.sub_service) : null;
  if (sub && sub.built) {
    return { kind: 'sub-service', ...sub, parentService: getService(sub.parent) };
  }
  const service = getService(post.service);
  if (!service) return null;
  return { kind: 'service', ...service };
}

export function hubName(hub, lang = 'en') {
  if (!hub) return '';
  return lang === 'es' ? hub.nameEs : hub.name;
}

export function hubPath(hub, lang = 'en') {
  if (!hub) return '';
  return lang === 'es' ? hub.pathEs : hub.path;
}

// Breadcrumb trail for a post: Home > Services > Service > [Sub-service] > Post title.
// Sub-service appears only once that page is built.
export function postBreadcrumbs(post, postTitle, lang = 'en') {
  if (!post) return [];
  const labels = BREADCRUMB_LABELS[lang] || BREADCRUMB_LABELS.en;
  const home = lang === 'es' ? '/es' : '/';
  const servicesIndex = lang === 'es' ? '/es/servicios' : '/services';
  const trail = [
    { label: labels.home, path: home },
    { label: labels.services, path: servicesIndex },
  ];
  const service = getService(post.service);
  if (service) {
    trail.push({ label: lang === 'es' ? service.nameEs : service.name, path: lang === 'es' ? service.pathEs : service.path });
  }
  const sub = post.sub_service ? getSubService(post.sub_service) : null;
  if (sub && sub.built) {
    trail.push({ label: lang === 'es' ? sub.nameEs : sub.name, path: lang === 'es' ? sub.pathEs : sub.path });
  }
  if (postTitle) trail.push({ label: postTitle, path: null });
  return trail;
}

// Heading for the article list on a service page.
export function serviceArticlesHeading(serviceKey, lang = 'en') {
  const name = serviceName(serviceKey, lang);
  if (!name) return '';
  return lang === 'es' ? `Artículos de ${name}` : `${name} articles`;
}