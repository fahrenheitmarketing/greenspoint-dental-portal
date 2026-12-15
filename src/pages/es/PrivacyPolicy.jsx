import React from 'react';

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

export default function PrivacyPolicyES() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
              Política de Privacidad
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Esta política explica qué información recopila Greenspoint Dental a través de www.greenspointdental.com, cómo la utilizamos y las opciones que usted tiene.
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 space-y-10">
          <div>
            <SectionHeading>Su información de salud está protegida por nuestro Aviso de Prácticas de Privacidad</SectionHeading>
            <Paragraph>
              Greenspoint Dental es un proveedor de atención médica sujeto a la Ley de Portabilidad y Responsabilidad del Seguro Médico (HIPAA). Una vez que usted es paciente, sus registros dentales, los detalles de su tratamiento y su información de facturación son información de salud protegida. La forma en que usamos y compartimos esa información, y sus derechos sobre ella, se describen en nuestro Aviso de Prácticas de Privacidad. Puede obtener una copia en nuestra oficina o comunicándose con nosotros mediante los datos que aparecen abajo.
            </Paragraph>
            <Paragraph>
              Esta política del sitio web cubre la información recopilada en línea, por ejemplo cuando navega por el sitio o nos envía un formulario. Si esta política y nuestro Aviso de Prácticas de Privacidad llegaran a diferir sobre información de salud, prevalece el Aviso de Prácticas de Privacidad.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Información que recopilamos</SectionHeading>
            <Paragraph>
              <strong className="text-foreground">Información que usted nos proporciona.</strong> Cuando solicita una cita, completa un formulario, nos envía un correo electrónico o nos llama, recopilamos la información que nos da. Esto puede incluir su nombre, número de teléfono, correo electrónico, horario preferido para su cita, datos de su seguro y el motivo de su visita.
            </Paragraph>
            <Paragraph>
              <strong className="text-foreground">Información recopilada automáticamente.</strong> Cuando visita el sitio, nuestros sistemas y proveedores de servicios recopilan información técnica. Esto incluye su dirección IP, el tipo de navegador, el tipo de dispositivo, las páginas visitadas, el tiempo que pasa en cada página y el sitio web o anuncio que lo trajo aquí.
            </Paragraph>
            <Paragraph>
              <strong className="text-foreground">Llamadas telefónicas.</strong> Algunos números de teléfono de nuestro sitio web y de nuestros anuncios son números de seguimiento. Estos números desvían la llamada a nuestra oficina y nos permiten ver qué páginas y anuncios generan llamadas. Las llamadas a estos números se graban. Nuestro sistema de seguimiento de llamadas oculta la información personal y la información de salud en las grabaciones. También registra el número desde el que llama y la fecha, la hora y la duración de la llamada.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Cómo utilizamos la información</SectionHeading>
            <Paragraph>Utilizamos la información que recopilamos para:</Paragraph>
            <List
              items={[
                'Responder sus preguntas y programar citas',
                'Confirmar citas y enviar recordatorios',
                'Verificar su seguro y hablar sobre opciones de pago',
                'Entender cómo los visitantes usan nuestro sitio web para poder mejorarlo',
                'Medir qué anuncios y páginas llevan a las personas a comunicarse con nosotros',
                'Enviar novedades sobre nuestros servicios, si usted aceptó recibirlas',
              ]}
            />
            <Paragraph>No vendemos su información personal.</Paragraph>
          </div>

          <div>
            <SectionHeading>Cookies, herramientas de analítica y publicidad</SectionHeading>
            <Paragraph>
              Nuestro sitio web utiliza cookies y tecnologías similares. Algunas son necesarias para que el sitio funcione. Otras nos ayudan a entender el tráfico del sitio y a medir nuestra publicidad.
            </Paragraph>
            <Paragraph>
              Para esto trabajamos con proveedores de servicios, entre ellos Google, Meta (Facebook e Instagram), TikTok y Microsoft Clarity. Estas herramientas pueden recopilar información técnica sobre su visita, como se describe arriba. Las configuramos para que la información que usted escribe en nuestros formularios de citas y de contacto no se envíe a estos proveedores de publicidad o analítica.
            </Paragraph>
            <Paragraph>
              Puede bloquear o eliminar las cookies desde la configuración de su navegador. También puede administrar sus preferencias de anuncios en la configuración de sus cuentas de Google, Meta y TikTok. Bloquear las cookies puede afectar el funcionamiento de algunas partes del sitio.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Mensajes de texto</SectionHeading>
            <Paragraph>
              Si nos proporciona su número de celular, podemos enviarle confirmaciones y recordatorios de citas por mensaje de texto. No enviamos mensajes de texto de marketing. Pueden aplicarse tarifas de mensajes y datos. Responda STOP para dejar de recibir mensajes.
            </Paragraph>
            <Paragraph>
              No compartimos su número de celular ni su consentimiento para recibir mensajes de texto con terceros para fines de marketing de esos terceros.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Cómo compartimos la información</SectionHeading>
            <Paragraph>
              Compartimos información solo en la medida necesaria para operar nuestra práctica y este sitio web:
            </Paragraph>
            <List
              items={[
                'Con proveedores de servicios que nos ayudan a operar el sitio web, los formularios, la programación de citas, los sistemas telefónicos y las comunicaciones. Solo pueden usar la información para prestarnos sus servicios.',
                'Con su compañía de seguro dental, cuando sea necesario para verificar la cobertura o procesar reclamaciones.',
                'Cuando la ley lo exija, por ejemplo en respuesta a una orden judicial.',
              ]}
            />
            <Paragraph>
              Compartimos información de salud protegida solo como se describe en nuestro Aviso de Prácticas de Privacidad.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Por favor, no envíe detalles de salud mediante formularios generales</SectionHeading>
            <Paragraph>
              Nuestros formularios de contacto generales no están diseñados para información médica detallada. Comparta su historial de salud, sus síntomas o sus registros directamente con nuestro equipo durante su visita o por teléfono.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Menores</SectionHeading>
            <Paragraph>
              Nuestro sitio web no está dirigido a menores de 13 años. No recopilamos intencionalmente información personal en línea de menores de 13 años. Un padre, madre o tutor debe comunicarse con nosotros para solicitar atención para un menor. Si nos enteramos de que recopilamos información en línea de un menor de 13 años sin la participación de su padre, madre o tutor, la eliminaremos.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Cómo protegemos la información</SectionHeading>
            <Paragraph>
              Utilizamos medidas de seguridad administrativas, técnicas y físicas razonables para proteger la información que recopilamos. Ningún sitio web ni transmisión por internet es completamente seguro, por lo que no podemos garantizar una seguridad absoluta.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Sus opciones</SectionHeading>
            <Paragraph>Usted puede:</Paragraph>
            <List
              items={[
                'Dejar de recibir correos electrónicos de marketing mediante el enlace para cancelar la suscripción que aparece en cada correo',
                'Dejar de recibir mensajes de texto respondiendo STOP',
                'Preguntar qué información tenemos sobre usted a partir de nuestro sitio web, y pedirnos que la corrijamos o la eliminemos',
              ]}
            />
            <Paragraph>
              Sus derechos sobre sus registros dentales, como obtener una copia o solicitar una corrección, se describen en nuestro Aviso de Prácticas de Privacidad.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Cambios a esta política</SectionHeading>
            <Paragraph>
              Podemos actualizar esta política periódicamente. Publicaremos cualquier cambio en esta página, junto con la fecha en que entra en vigor.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Contáctenos</SectionHeading>
            <Paragraph>Greenspoint Dental</Paragraph>
            <Paragraph>12523 Greenspoint Drive, Houston, TX 77060</Paragraph>
            <Paragraph>Teléfono: <a href="tel:+12818239987" className="text-primary hover:underline">(281) 823-9987</a></Paragraph>
            <Paragraph>
              Correo electrónico:{' '}
              <a href="mailto:insurance@greenspointdental.com" className="text-primary hover:underline">
                insurance@greenspointdental.com
              </a>
            </Paragraph>
          </div>
        </div>
      </section>
    </div>
  );
}