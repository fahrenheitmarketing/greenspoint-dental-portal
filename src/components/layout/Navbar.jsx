import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone, Globe, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { isPostVisible } from '@/lib/blogVisibility';

const LOGO_URL = "https://media.greenspointdental.com/69e928fd4b865057d3a65de3/c166e8b7727e059b60e2384b2e79f6fa_15765cb4d_image.webp";

// Map between EN and ES route equivalents
const routeMap = {
  en: {
    '/': '/',
    '/about': '/about',
    '/services': '/services',
    '/services/general': '/services/general',
    '/services/cosmetic': '/services/cosmetic',
    '/services/restorative': '/services/restorative',
    '/services/orthodontics': '/services/orthodontics',
    '/financing': '/financing',
    '/blog': '/blog',
    '/new-patients': '/new-patients',
    '/contact': '/contact',
    '/service-areas': '/service-areas',
  },
  es: {
    '/': '/es',
    '/about': '/es/acerca',
    '/services': '/es/servicios',
    '/services/general': '/es/servicios/general',
    '/services/cosmetic': '/es/servicios/cosmetica',
    '/services/restorative': '/es/servicios/restauracion',
    '/services/orthodontics': '/es/servicios/ortodoncia',
    '/financing': '/es/financiacion',
    '/blog': '/es/blog',
    '/new-patients': '/es/nuevos-pacientes',
    '/contact': '/es/contacto',
    '/service-areas': '/es/areas-de-servicio',
    '/es': '/es',
    '/es/acerca': '/es/acerca',
    '/es/servicios': '/es/servicios',
    '/es/servicios/general': '/es/servicios/general',
    '/es/servicios/cosmetica': '/es/servicios/cosmetica',
    '/es/servicios/restauracion': '/es/servicios/restauracion',
    '/es/servicios/ortodoncia': '/es/servicios/ortodoncia',
    '/es/financiacion': '/es/financiacion',
    '/es/blog': '/es/blog',
    '/es/nuevos-pacientes': '/es/nuevos-pacientes',
    '/es/contacto': '/es/contacto',
    '/service-areas/greenspoint': '/es/areas-de-servicio/greenspoint',
    '/service-areas/imperial-valley': '/es/areas-de-servicio/imperial-valley',
    '/service-areas/southbrook': '/es/areas-de-servicio/southbrook',
    '/service-areas/colonial-hills': '/es/areas-de-servicio/colonial-hills',
    '/service-areas/green-ridge-north': '/es/areas-de-servicio/green-ridge-north',
    '/es/areas-de-servicio': '/es/areas-de-servicio',
    '/es/areas-de-servicio/greenspoint': '/es/areas-de-servicio/greenspoint',
    '/es/areas-de-servicio/imperial-valley': '/es/areas-de-servicio/imperial-valley',
    '/es/areas-de-servicio/southbrook': '/es/areas-de-servicio/southbrook',
    '/es/areas-de-servicio/colonial-hills': '/es/areas-de-servicio/colonial-hills',
    '/es/areas-de-servicio/green-ridge-north': '/es/areas-de-servicio/green-ridge-north',
    '/services/specials': '/es/servicios/especiales',
    '/privacy-policy': '/es/politica-de-privacidad',
    '/terms-of-service': '/es/terminos-del-servicio',
  }
};

// Normalize current path to its EN equivalent
const esToEnMap = {
  '/es': '/',
  '/es/acerca': '/about',
  '/es/servicios': '/services',
  '/es/servicios/general': '/services/general',
  '/es/servicios/cosmetica': '/services/cosmetic',
  '/es/servicios/restauracion': '/services/restorative',
  '/es/servicios/ortodoncia': '/services/orthodontics',
  '/es/financiacion': '/financing',
  '/es/blog': '/blog',
  '/es/nuevos-pacientes': '/new-patients',
  '/es/contacto': '/contact',
  '/es/areas-de-servicio': '/service-areas',
  '/es/areas-de-servicio/greenspoint': '/service-areas/greenspoint',
  '/es/areas-de-servicio/imperial-valley': '/service-areas/imperial-valley',
  '/es/areas-de-servicio/southbrook': '/service-areas/southbrook',
  '/es/areas-de-servicio/colonial-hills': '/service-areas/colonial-hills',
  '/es/areas-de-servicio/green-ridge-north': '/service-areas/green-ridge-north',
  '/es/servicios/especiales': '/services/specials',
  '/es/politica-de-privacidad': '/privacy-policy',
  '/es/terminos-del-servicio': '/terms-of-service',
};

function toEnPath(path) {
  // Strip trailing slash for matching
  const clean = path.replace(/\/$/, '') || '/';
  if (esToEnMap[clean]) return esToEnMap[clean];
  return '/';
}

// A post sits at one root segment in English (/<slug>) or one segment under /es/
// (/es/<slug>). Shape alone is only a candidate: a path is a post only when a
// BlogPost record owns that slug, so a static page added at the root or under
// /es/ is never treated as one, and no list of static paths has to be maintained.
function postCandidate(path) {
  const clean = path.replace(/\/$/, '') || '/';
  if (clean.startsWith('/es/')) {
    const rest = clean.slice(4);
    if (rest && !rest.includes('/')) return { slug: rest, lang: 'es' };
    return null;
  }
  const rest = clean.slice(1);
  if (rest && !rest.includes('/')) return { slug: rest, lang: 'en' };
  return null;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isSpanish = location.pathname.startsWith('/es');
  const candidate = postCandidate(location.pathname);

  // Registered post paths come from the records themselves: a record's slug is its
  // page. Only a live, non-retired record makes the path a post.
  const { data: navPosts = [] } = useQuery({
    queryKey: ['navPost', candidate ? candidate.slug : null],
    queryFn: () => base44.entities.BlogPost.filter({ slug: candidate.slug }),
    enabled: !!candidate,
    staleTime: Infinity,
  });
  const navPost = candidate
    ? navPosts.find((p) => p.slug === candidate.slug && isPostVisible(p))
    : null;
  const post = navPost ? { slug: navPost.slug, lang: candidate.lang } : null;
  const translationSlug = navPost ? navPost.translation_slug : null;

  // On a Spanish path the English counterpart comes from esToEnMap. On any other path
  // the English path is the path itself, so routeMap.es can map it to its Spanish page.
  const enPath = isSpanish ? toEnPath(location.pathname) : (location.pathname.replace(/\/$/, '') || '/');

  const handleLanguageSwitch = (lang) => {
    if (lang === 'es') {
      if (post && post.lang === 'en') {
        navigate(translationSlug ? `/es/${translationSlug}` : '/es/blog');
        return;
      }
      navigate(routeMap.es[enPath] || '/es');
      return;
    }
    if (post && post.lang === 'es') {
      navigate(translationSlug ? `/${translationSlug}` : '/blog');
      return;
    }
    navigate(enPath || '/');
  };

  const navLinks = isSpanish
    ? [
        { label: 'Acerca de', path: '/es/acerca' },
        {
          label: 'Servicios',
          path: '/es/servicios',
          submenu: [
            { label: 'Odontología General', path: '/es/servicios/general' },
            { label: 'Odontología Cosmética', path: '/es/servicios/cosmetica' },
            { label: 'Odontología Restauradora', path: '/es/servicios/restauracion' },
            { label: 'Ortodoncia', path: '/es/servicios/ortodoncia' },
          ]
        },
        { label: 'Financiamiento', path: '/es/financiacion' },
        { label: 'Blog', path: '/es/blog' },
        { label: 'Pacientes Nuevos', path: '/es/nuevos-pacientes' },
        { label: 'Contacto', path: '/es/contacto' },
        { label: '⭐ Ofertas', path: '/es/servicios/especiales' },
      ]
    : [
        { label: 'About', path: '/about' },
        {
          label: 'Services',
          path: '/services',
          submenu: [
            { label: 'General Dentistry', path: '/services/general' },
            { label: 'Cosmetic Dentistry', path: '/services/cosmetic' },
            { label: 'Restorative Dentistry', path: '/services/restorative' },
            { label: 'Orthodontics', path: '/services/orthodontics' },
          ]
        },
        { label: 'Financing', path: '/financing' },
        { label: 'Blog', path: '/blog' },
        { label: 'New Patients', path: '/new-patients' },
        { label: 'Contact', path: '/contact' },
        { label: '⭐ Specials', path: '/services/specials' },
      ];

  const bookLabel = isSpanish ? 'Reservar Cita' : 'Book Appointment';
  const bookPath = isSpanish ? '/es/contacto' : '/contact';
  const phoneLabel = '(281) 876-2278';
  const addressLabel = isSpanish ? '12523 Greenspoint Dr, Houston' : '12523 Greenspoint Dr, Houston';

  return (
    <>
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="tel:+12818762278" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity">
              <Phone className="w-3.5 h-3.5" />
              <span>{phoneLabel}</span>
            </a>
            <span className="hidden sm:inline text-primary-foreground/60">|</span>
            <span className="hidden sm:inline">{addressLabel}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5" />
            <span>{isSpanish ? 'Hablamos Español' : 'Se Habla Español'}</span>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">
          <Link to={isSpanish ? '/es' : '/'} className="flex items-center gap-3 shrink-0 hover:opacity-80 transition-opacity">
            <img src={LOGO_URL} alt="Greenspoint Dental" className="h-28 w-auto" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map(link => (
              <div key={link.path} className="relative group">
                {link.submenu ? (
                  <>
                    <button className={`px-2.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors flex items-center gap-1 whitespace-nowrap ${
                      location.pathname === link.path ? 'text-primary bg-primary/5' : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                    }`}>
                      {link.label}
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <div className="absolute left-0 mt-0 w-52 bg-card rounded-lg shadow-lg border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-50">
                      {link.submenu.map(subitem => (
                        <Link key={subitem.path} to={subitem.path} className="block px-4 py-2 text-sm text-foreground/70 hover:text-primary hover:bg-primary/5 transition-colors">
                          {subitem.label}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link to={link.path} className={`px-2.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    location.pathname === link.path ? 'text-primary bg-primary/5' : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                  }`}>
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {/* Language toggle */}
            <div className="flex gap-1 bg-muted rounded-full p-1">
              <button
                onClick={() => handleLanguageSwitch('en')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  !isSpanish ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => handleLanguageSwitch('es')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  isSpanish ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                ES
              </button>
            </div>
            <Link to={bookPath}>
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full px-6">
                {bookLabel}
              </Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 rounded-md hover:bg-muted transition-colors">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-border"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map(link => (
                  <div key={link.path}>
                    {link.submenu ? (
                      <>
                        <button
                          onClick={() => setServicesOpen(!servicesOpen)}
                          className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                            location.pathname === link.path ? 'text-primary bg-primary/5' : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                          }`}
                        >
                          {link.label}
                          <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {servicesOpen && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                              <div className="bg-muted/30 rounded-lg mt-1 space-y-1 py-2">
                                {link.submenu.map(subitem => (
                                  <Link key={subitem.path} to={subitem.path} onClick={() => { setOpen(false); setServicesOpen(false); }} className="block px-6 py-2 text-sm text-foreground/70 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors">
                                    {subitem.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link to={link.path} onClick={() => setOpen(false)} className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                        location.pathname === link.path ? 'text-primary bg-primary/5' : 'text-foreground/70 hover:text-primary hover:bg-primary/5'
                      }`}>
                        {link.label}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="flex gap-2 mt-4 px-4">
                  <button onClick={() => { handleLanguageSwitch('en'); setOpen(false); }} className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${!isSpanish ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'}`}>EN</button>
                  <button onClick={() => { handleLanguageSwitch('es'); setOpen(false); }} className={`flex-1 py-2 rounded-full text-sm font-medium transition-colors ${isSpanish ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'}`}>ES</button>
                </div>
                <Link to={bookPath} onClick={() => setOpen(false)}>
                  <Button className="w-full mt-3 bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold rounded-full">{bookLabel}</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}