import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

function SectionHeading({ children }) {
  return <h2 className="font-heading text-2xl text-foreground mb-4">{children}</h2>;
}

function Paragraph({ children }) {
  return <p className="text-muted-foreground leading-relaxed mb-3 last:mb-0">{children}</p>;
}

function List({ items }) {
  return (
    <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed mb-3">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function TermsOfServiceES() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <p className="text-secondary font-medium text-sm uppercase tracking-wider mb-3">
              VIGENTE DESDE EL 14 DE MAYO DE 2026
            </p>
            <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
              Términos del Servicio
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Lea estos términos detenidamente antes de utilizar nuestro sitio web, programar citas o enviar formularios.
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 space-y-10">
          <div>
            <SectionHeading>1. Aceptación de los Términos</SectionHeading>
            <Paragraph>
              Bienvenido a Greenspoint Dental (“Greenspoint Dental”, “nosotros”, “nuestro” o “la clínica”). Al acceder o utilizar www.greenspointdental.com (el “Sitio Web”), programar citas, enviar formularios, comunicarse con nuestra oficina o utilizar cualquier servicio proporcionado a través de este Sitio Web, usted acepta cumplir con estos Términos de Uso y Servicio (“Términos”).
            </Paragraph>
            <Paragraph>
              Si no está de acuerdo con estos Términos, debe dejar de utilizar el Sitio Web.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>2. Aviso Médico</SectionHeading>
            <Paragraph>
              La información proporcionada en este Sitio Web tiene únicamente fines informativos y educativos y no constituye asesoramiento médico, dental ni profesional.
            </Paragraph>
            <Paragraph>
              El uso de este Sitio Web, incluyendo el envío de formularios, correos electrónicos o consultas, no crea automáticamente una relación dentista-paciente.
            </Paragraph>
            <Paragraph>
              No debe utilizar el contenido del Sitio Web como sustituto de un diagnóstico o tratamiento profesional. Si está experimentando una emergencia médica o dental, llame al 911 o busque atención de emergencia inmediata.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>3. Elegibilidad y Uso del Sitio Web</SectionHeading>
            <Paragraph>Al utilizar este Sitio Web, usted declara que:</Paragraph>
            <List
              items={[
                'Tiene al menos 18 años de edad o utiliza el Sitio Web bajo la supervisión de un padre, madre o tutor legal.',
                'Utilizará el Sitio Web únicamente con fines legales.',
                'No intentará interferir con la funcionalidad, seguridad o accesibilidad del Sitio Web.',
                'No cargará códigos maliciosos, spam ni materiales no autorizados.',
              ]}
            />
            <Paragraph>
              Nos reservamos el derecho de suspender o cancelar el acceso a usuarios que violen estos Términos.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>4. Solicitudes de Citas y Comunicaciones</SectionHeading>
            <Paragraph>
              El envío de una solicitud de cita a través del Sitio Web no garantiza una cita confirmada. Un miembro de nuestro equipo se comunicará con usted para confirmar disponibilidad.
            </Paragraph>
            <Paragraph>
              Al enviar su información a través del Sitio Web, usted acepta recibir comunicaciones de Greenspoint Dental mediante:
            </Paragraph>
            <List
              items={[
                'Llamadas telefónicas',
                'Correos electrónicos',
                'Mensajes SMS o de texto',
                'Recordatorios automáticos de citas',
                'Comunicaciones de marketing (cuando lo permita la ley)',
              ]}
            />
            <Paragraph>
              Puede cancelar las comunicaciones de marketing en cualquier momento. Pueden aplicarse tarifas de mensajes y datos.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>5. Seguro y Pagos</SectionHeading>
            <Paragraph>
              La información sobre seguros presentada en el Sitio Web se proporciona únicamente como conveniencia y está sujeta a verificación.
            </Paragraph>
            <Paragraph>Greenspoint Dental no garantiza:</Paragraph>
            <List
              items={[
                'Cobertura de seguro',
                'Elegibilidad',
                'Beneficios',
                'Reembolsos',
                'Costos de bolsillo',
              ]}
            />
            <Paragraph>
              Los pacientes siguen siendo financieramente responsables por los servicios prestados, independientemente de las decisiones del seguro. El pago puede ser requerido al momento de prestar los servicios, salvo acuerdo contrario.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>6. Financiamiento y Servicios de Terceros</SectionHeading>
            <Paragraph>
              El Sitio Web puede hacer referencia o integrarse con proveedores externos de financiamiento, procesadores de pago, mapas, sistemas de programación, herramientas analíticas u otros servicios externos.
            </Paragraph>
            <Paragraph>Greenspoint Dental no es responsable de:</Paragraph>
            <List
              items={[
                'La disponibilidad o exactitud de servicios de terceros',
                'Los términos o prácticas de privacidad de terceros',
                'Aprobaciones o rechazos de financiamiento',
                'Interrupciones técnicas fuera de nuestro control',
              ]}
            />
            <Paragraph>
              El uso de servicios de terceros se rige por las políticas y términos del proveedor correspondiente.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>7. Propiedad Intelectual</SectionHeading>
            <Paragraph>Todo el contenido del Sitio Web, incluyendo, entre otros:</Paragraph>
            <List
              items={[
                'Textos',
                'Logotipos',
                'Gráficos',
                'Imágenes',
                'Videos',
                'Diseño del sitio',
                'Marca',
                'Descargas',
                'Redacción de contenido',
              ]}
            />
            <Paragraph>
              es propiedad de Greenspoint Dental o de sus licenciantes y está protegido por las leyes aplicables de propiedad intelectual.
            </Paragraph>
            <Paragraph>
              No puede reproducir, distribuir, modificar, republicar ni explotar comercialmente el contenido sin autorización previa por escrito.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>8. Información Enviada por Usuarios</SectionHeading>
            <Paragraph>
              Cualquier información enviada a través del Sitio Web, incluyendo reseñas, testimonios, consultas o contenido cargado, puede ser utilizada por Greenspoint Dental para fines operativos, de servicio al cliente o marketing, sujeto a las leyes de privacidad aplicables.
            </Paragraph>
            <Paragraph>Usted acepta no enviar:</Paragraph>
            <List
              items={[
                'Información falsa o engañosa',
                'Contenido difamatorio',
                'Material ofensivo o ilegal',
                'Información médica sensible a través de formularios no seguros, salvo que se solicite específicamente',
              ]}
            />
            <Paragraph>
              Nos reservamos el derecho de eliminar o rechazar contenido enviado a nuestra discreción.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>9. Privacidad</SectionHeading>
            <Paragraph>
              El uso de este Sitio Web también está sujeto a nuestra{' '}
              <Link to="/es/politica-de-privacidad" className="text-primary hover:underline">
                Política de Privacidad
              </Link>
              .
            </Paragraph>
            <Paragraph>Podemos recopilar información como:</Paragraph>
            <List
              items={[
                'Información de contacto',
                'Datos del dispositivo y navegador',
                'Analíticas de uso del sitio',
                'Información de solicitudes de citas',
                'Preferencias de comunicación',
              ]}
            />
            <Paragraph>
              Implementamos medidas comercialmente razonables para ayudar a proteger la información personal, aunque no podemos garantizar seguridad absoluta.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>10. Aviso HIPAA</SectionHeading>
            <Paragraph>
              Aunque Greenspoint Dental toma en serio la privacidad de los pacientes, las comunicaciones electrónicas enviadas a través del Sitio Web pueden no ser completamente seguras.
            </Paragraph>
            <Paragraph>
              Los pacientes deben evitar transmitir información médica sensible mediante formularios generales del Sitio Web, salvo que se les indique específicamente.
            </Paragraph>
            <Paragraph>
              Los registros oficiales de pacientes y la información protegida de salud se manejan conforme a las regulaciones aplicables de privacidad médica.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>11. Exclusión de Garantías</SectionHeading>
            <Paragraph>
              El Sitio Web y su contenido se proporcionan “tal cual” y “según disponibilidad”, sin garantías de ningún tipo, ya sean expresas o implícitas.
            </Paragraph>
            <Paragraph>Greenspoint Dental no garantiza:</Paragraph>
            <List
              items={[
                'Disponibilidad continua del Sitio Web',
                'Exactitud o integridad del contenido',
                'Funcionamiento libre de errores',
                'Ausencia de virus o componentes dañinos',
              ]}
            />
            <Paragraph>El uso del Sitio Web es bajo su propio riesgo.</Paragraph>
          </div>

          <div>
            <SectionHeading>12. Limitación de Responsabilidad</SectionHeading>
            <Paragraph>
              En la máxima medida permitida por la ley, Greenspoint Dental no será responsable por daños indirectos, incidentales, especiales, consecuentes o punitivos derivados de:
            </Paragraph>
            <List
              items={[
                'El uso del Sitio Web',
                'La imposibilidad de acceder al Sitio Web',
                'La confianza en información publicada',
                'Fallas técnicas',
                'Servicios de terceros',
              ]}
            />
            <Paragraph>
              En jurisdicciones donde dichas limitaciones estén restringidas, la responsabilidad quedará limitada al máximo permitido por la ley.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>13. Indemnización</SectionHeading>
            <Paragraph>
              Usted acepta defender, indemnizar y eximir de responsabilidad a Greenspoint Dental y a sus propietarios, empleados, afiliados, contratistas y proveedores de servicios frente a cualquier reclamo, responsabilidad, daño o gasto derivado de:
            </Paragraph>
            <List
              items={[
                'Su uso del Sitio Web',
                'Su violación de estos Términos',
                'El uso indebido de servicios o contenido',
              ]}
            />
          </div>

          <div>
            <SectionHeading>14. Accesibilidad</SectionHeading>
            <Paragraph>
              Greenspoint Dental está comprometido con hacer que su Sitio Web sea accesible y utilizable para todas las personas.
            </Paragraph>
            <Paragraph>
              Si tiene dificultades para acceder a cualquier parte del Sitio Web, comuníquese con nuestra oficina para poder ayudarle.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>15. Modificaciones de los Términos</SectionHeading>
            <Paragraph>
              Nos reservamos el derecho de modificar estos Términos en cualquier momento y sin previo aviso.
            </Paragraph>
            <Paragraph>
              Los Términos actualizados entrarán en vigor al ser publicados en el Sitio Web. El uso continuo del Sitio Web constituye aceptación de dichas modificaciones.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>16. Ley Aplicable</SectionHeading>
            <Paragraph>
              Estos Términos se regirán e interpretarán de acuerdo con las leyes del Estado de Texas, sin considerar principios de conflicto de leyes.
            </Paragraph>
            <Paragraph>
              Cualquier disputa derivada de estos Términos deberá resolverse en los tribunales correspondientes del Condado de Harris, Texas.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>17. Información de Contacto</SectionHeading>
            <Paragraph>Greenspoint Dental</Paragraph>
            <Paragraph>Sitio Web: www.greenspointdental.com</Paragraph>
            <Paragraph>Teléfono: <a href="tel:+12818762278" className="text-primary hover:underline">(281) 876-2278</a></Paragraph>
            <Paragraph>Dirección: 12523 Greenspoint Drive, Houston, TX 77060</Paragraph>
          </div>
        </div>
      </section>

      {/* Closing box */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl text-foreground mb-4">¿Preguntas sobre estos términos?</h2>
          <p className="text-muted-foreground mb-8">
            Envíe un correo a insurance@greenspointdental.com o llame al <a href="tel:+12818762278" className="text-primary hover:underline">(281) 876-2278</a>.
          </p>
          <a href="mailto:insurance@greenspointdental.com">
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-8 font-semibold">
              Escríbanos
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}