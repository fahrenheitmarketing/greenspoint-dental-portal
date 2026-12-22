import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle, Sparkles, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import InternalLinkHubES from '@/components/seo/InternalLinkHubES';

const VENEER_IMAGE = "https://media.greenspointdental.com/69e928fd4b865057d3a65de3/5f0be8103715cd12b6b3919e2fb3278b_a0da5b2e7_generated_image.webp";
const ORTHO_IMAGE = "https://media.greenspointdental.com/69e928fd4b865057d3a65de3/1c03852fb706496642371f5b50e5ea17_9f231d14f_generated_image.webp";

const veneerPackages = [
  {
    label: 'Juego de 4',
    price: '$2,780',
    note: '$695 por carilla',
    description: 'Perfecto para renovar sus cuatro dientes frontales, los que más se ven al sonreír.',
  },
  {
    label: 'Juego de 6',
    price: '$4,170',
    note: '$695 por carilla',
    description: 'Nuestro paquete más popular. Cubre toda su zona de sonrisa para una transformación completa.',
  },
];

const veneerBenefits = [
  'Porcelana de aspecto natural y resistente a las manchas',
  'Resultados que duran de 10 a 15 años con el cuidado adecuado',
  'Cubre astillas, espacios, decoloración y dientes disparejos',
  'Mínima remoción de esmalte: procedimiento conservador',
  'Tono personalizado para combinar con su piel y rostro',
];

const orthoBenefits = [
  'Frenos metálicos tradicionales desde $3,850',
  'Planes de pago flexibles disponibles',
  'Consulta de ortodoncia gratuita incluida',
  'Tratamiento generalmente de 12 a 24 meses',
  'Retenedores incluidos al final del tratamiento',
  'Equipo bilingüe: se habla español',
];

export default function SpecialsES() {
  useEffect(() => {
    base44.analytics.track({ eventName: 'high_intent_page_viewed' });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            Ofertas por Tiempo Limitado
          </div>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
            Transformaciones de Sonrisa a Precios que Tienen Sentido
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Creemos que todos merecen una sonrisa de la que sentirse orgullosos. Estas ofertas son nuestra forma de hacer que la atención estética y de ortodoncia de alta calidad sea verdaderamente accesible: sin concesiones ni cargos ocultos.
          </p>
          <Link to="/es/contacto">
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-8 font-semibold gap-2">
              Reserve su Consulta Gratuita <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Veneers Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                <Star className="w-3.5 h-3.5" /> Oferta Destacada
              </div>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
                Carillas de Porcelana — <span className="text-primary">$695 Cada Una</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Las carillas de porcelana son una de las herramientas más poderosas de la odontología estética: láminas ultrafinas hechas a medida que se adhieren a la parte frontal de los dientes para crear una sonrisa impecable y de aspecto natural. Ya sea que tenga manchas que el blanqueamiento no puede corregir, astillas, espacios o dientes que nunca se vieron del todo bien, las carillas pueden corregirlo todo en tan solo dos visitas.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                En Greenspoint Dental, fijamos el precio de nuestras carillas en <strong className="text-foreground">$695 por carilla</strong> (al recibir de 4 a 6 carillas), muy por debajo del promedio del mercado de Houston, porque creemos que una sonrisa hermosa no debería costar una fortuna.
              </p>

              {/* Packages */}
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {veneerPackages.map((pkg) => (
                  <div key={pkg.label} className="border-2 border-primary/20 rounded-2xl p-5 bg-primary/5 hover:border-primary/40 transition-colors">
                    <p className="font-heading text-lg text-foreground mb-1">{pkg.label}</p>
                    <p className="text-3xl font-bold text-primary mb-1">{pkg.price}</p>
                    <p className="text-xs text-muted-foreground mb-3">{pkg.note}</p>
                    <p className="text-sm text-muted-foreground">{pkg.description}</p>
                  </div>
                ))}
              </div>

              {/* Benefits */}
              <ul className="space-y-2.5 mb-8">
                {veneerBenefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <Link to="/es/contacto">
                <Button className="bg-primary hover:bg-primary/90 rounded-full px-8 font-semibold gap-2">
                  Reserve una Consulta Gratuita de Carillas <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <img
                src={VENEER_IMAGE}
                alt="Sonrisa hermosa después de carillas de porcelana"
                className="rounded-3xl shadow-2xl w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-4">
        <hr className="border-border" />
      </div>

      {/* Orthodontics Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={ORTHO_IMAGE}
                alt="Adolescente feliz y mamá sonriendo con frenos"
                className="rounded-3xl shadow-2xl w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                <Star className="w-3.5 h-3.5" /> Oferta Familiar
              </div>
              <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
                Ortodoncia — <span className="text-primary">Desde $3,850</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Una sonrisa alineada no se trata solo de estética: se trata de confianza, salud y función. Los dientes correctamente alineados son más fáciles de limpiar, menos propensos al desgaste y pueden prevenir problemas de mandíbula en el futuro. Y para los adolescentes en especial, esa sonrisa segura puede cambiarlo todo.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Nuestros servicios de ortodoncia comienzan desde tan solo <strong className="text-foreground">$3,850</strong>, y con planes de pago flexibles podemos dividirlo en pagos mensuales manejables que se ajusten al presupuesto de su familia. No hay por qué seguir postergándolo. El mejor momento para comenzar es ahora.
              </p>

              <ul className="space-y-2.5 mb-8">
                {orthoBenefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="bg-secondary/5 border border-secondary/20 rounded-2xl p-5 mb-8">
                <p className="text-sm text-foreground font-medium mb-1">💡 Consejo para padres:</p>
                <p className="text-sm text-muted-foreground">La Asociación Estadounidense de Ortodoncistas recomienda que los niños tengan su primera evaluación de ortodoncia a los 7 años, incluso antes de que salgan todos los dientes permanentes. Una evaluación temprana significa más opciones y, a menudo, un tratamiento más sencillo.</p>
              </div>

              <Link to="/es/contacto">
                <Button className="bg-primary hover:bg-primary/90 rounded-full px-8 font-semibold gap-2">
                  Programe una Consulta Gratuita de Ortodoncia <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <InternalLinkHubES currentPath="/es/servicios/especiales" />

      {/* Final CTA */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-foreground mb-4">
            ¿No Está Seguro de Cuál Opción es Mejor para Usted?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Venga para una consulta gratuita y le explicaremos todo, sin presión y sin sorpresas. Nuestro equipo habla inglés y español, y estamos aquí para ayudarle a tomar la mejor decisión para su sonrisa y su presupuesto.
          </p>
          <Link to="/es/contacto">
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-10 font-semibold">
              Reserve su Consulta Gratuita
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}