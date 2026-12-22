import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Phone, Heart, Globe, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSectionES() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-2xl sm:rounded-full text-sm md:text-base font-medium mb-6">
              <Globe className="w-4 h-4" />
              <span>Dentista Familiar Asequible en el Norte de Houston, TX</span>
            </h1>
            <p className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-6">
              Sin Juicios.<span className="text-primary"> Sin Presión.</span>
              <span className="text-primary"> Solo Sonrisas.</span>
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4 max-w-lg">
              Atención dental asequible y de calidad para toda tu familia en Houston. Hablamos español con fluidez, ofrecemos financiamiento flexible y te damos la bienvenida sin importar cuánto tiempo haya pasado desde tu última visita.
            </p>
            <div className="flex items-center gap-2 text-secondary font-medium mb-8">
              <Heart className="w-5 h-5" />
              <span>De confianza en Greenspoint desde 1997</span>
            </div>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/es/contacto">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 text-base font-semibold">Programa Tu Visita</Button>
              </Link>
              <a href="tel:+12818762278">
                <Button size="lg" variant="outline" className="rounded-full px-8 text-base font-semibold border-primary/30 text-primary">
                  <Phone className="w-4 h-4 mr-2" />
                  (281) 876-2278
                </Button>
              </a>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />)}</div>
                <span className="font-medium">4.9 en Google</span>
              </div>
              <span className="text-border">|</span>
              <span>400+ reseñas verificadas</span>
              <span className="text-border">|</span>
              <span>Sirviendo Houston desde 1997</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://media.greenspointdental.com/69e928fd4b865057d3a65de3/534ff4b3dffdfa287bcf964d6168d05d_9263aec0b_image.webp" alt="Consultorio Greenspoint Dental" className="w-full h-auto object-cover" />
            </div>
            <div className="absolute -bottom-4 -left-4 md:-left-8 bg-background rounded-2xl shadow-xl p-5 border border-border">
              <p className="text-sm font-semibold text-foreground">Oferta Especial Paciente Nuevo</p>
              <p className="text-3xl font-heading text-primary font-bold">$99</p>
              <p className="text-xs text-muted-foreground">Examen + Radiografías + Limpieza</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}