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

export default function PrivacyPolicy() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
              Privacy Policy
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This policy explains what information Greenspoint Dental collects through www.greenspointdental.com, how we use it, and the choices you have.
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 space-y-10">
          <div>
            <SectionHeading>Your health information is covered by our Notice of Privacy Practices</SectionHeading>
            <Paragraph>
              Greenspoint Dental is a health care provider covered by the Health Insurance Portability and Accountability Act (HIPAA). Once you become a patient, your dental records, treatment details, and billing information are protected health information. How we use and share that information, and your rights over it, are described in our Notice of Privacy Practices. You can get a copy at our office or by contacting us using the details below.
            </Paragraph>
            <Paragraph>
              This website policy covers information collected online, such as when you browse the site or send us a form. If this policy and our Notice of Privacy Practices ever differ on health information, the Notice of Privacy Practices applies.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Information we collect</SectionHeading>
            <Paragraph>
              <strong className="text-foreground">Information you give us.</strong> When you request an appointment, fill out a form, email us, or call us, we collect what you provide. This may include your name, phone number, email address, preferred appointment time, insurance details, and the reason for your visit.
            </Paragraph>
            <Paragraph>
              <strong className="text-foreground">Information collected automatically.</strong> When you visit the site, our systems and service providers collect technical information. This includes your IP address, browser type, device type, pages visited, time spent on pages, and the website or ad that brought you here.
            </Paragraph>
            <Paragraph>
              <strong className="text-foreground">Phone calls.</strong> Some phone numbers on our website and in our ads are tracking numbers. They forward to our office and let us see which pages and ads lead to calls. Calls to these numbers are recorded. Our call tracking system masks personal information and health information in call recordings. It also logs the number you call from and the date, time, and length of the call.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>How we use information</SectionHeading>
            <Paragraph>We use the information we collect to:</Paragraph>
            <List
              items={[
                'Respond to your questions and schedule appointments',
                'Confirm appointments and send reminders',
                'Verify insurance and discuss payment options',
                'Understand how visitors use our website so we can improve it',
                'Measure which ads and pages lead people to contact us',
                'Send updates about our services, if you have agreed to receive them',
              ]}
            />
            <Paragraph>We do not sell your personal information.</Paragraph>
          </div>

          <div>
            <SectionHeading>Cookies, analytics, and advertising tools</SectionHeading>
            <Paragraph>
              Our website uses cookies and similar technologies. Some are needed for the site to work. Others help us understand site traffic and measure our advertising.
            </Paragraph>
            <Paragraph>
              We work with service providers for this, including Google, Meta (Facebook and Instagram), TikTok, and Microsoft Clarity. These tools may collect technical information about your visit, as described above. We set them up so that the information you type into our appointment and contact forms is not sent to these advertising or analytics providers.
            </Paragraph>
            <Paragraph>
              You can block or delete cookies in your browser settings. You can also manage ad preferences through Google, Meta, and TikTok account settings. Blocking cookies may affect how some parts of the site work.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Text messages</SectionHeading>
            <Paragraph>
              If you give us your mobile number, we may send appointment confirmations and reminders by text message. We do not send marketing text messages. Message and data rates may apply. Reply STOP to stop receiving texts.
            </Paragraph>
            <Paragraph>
              We do not share your mobile number or your consent to receive text messages with third parties for their marketing purposes.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>How we share information</SectionHeading>
            <Paragraph>
              We share information only as needed to run our practice and this website:
            </Paragraph>
            <List
              items={[
                'With service providers that help us operate the website, forms, scheduling, phone systems, and communications. They may use the information only to provide services to us.',
                'With your dental insurance company, when needed to verify coverage or process claims.',
                'When required by law, such as in response to a court order.',
              ]}
            />
            <Paragraph>
              We share protected health information only as described in our Notice of Privacy Practices.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Please do not send health details through general forms</SectionHeading>
            <Paragraph>
              Our general contact forms are not designed for detailed medical information. Please share health history, symptoms, or records with our team directly at your visit or by phone.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Children</SectionHeading>
            <Paragraph>
              Our website is not directed to children under 13. We do not knowingly collect personal information online from children under 13. A parent or guardian should contact us to request care for a child. If we learn that we collected information online from a child under 13 without a parent's involvement, we will delete it.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>How we protect information</SectionHeading>
            <Paragraph>
              We use reasonable administrative, technical, and physical safeguards to protect information we collect. No website or internet transmission is completely secure, so we cannot guarantee absolute security.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Your choices</SectionHeading>
            <Paragraph>You may:</Paragraph>
            <List
              items={[
                'Opt out of marketing emails using the unsubscribe link in any email',
                'Opt out of text messages by replying STOP',
                'Ask what information we hold about you from our website, and ask us to correct or delete it',
              ]}
            />
            <Paragraph>
              Rights over your dental records, such as getting a copy or asking for a correction, are described in our Notice of Privacy Practices.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Changes to this policy</SectionHeading>
            <Paragraph>
              We may update this policy from time to time. We will post any changes on this page, with the date they take effect.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>Contact us</SectionHeading>
            <Paragraph>Greenspoint Dental</Paragraph>
            <Paragraph>12523 Greenspoint Drive, Houston, TX 77060</Paragraph>
            <Paragraph>Phone: <a href="tel:+12818239987" className="text-primary hover:underline">(281) 823-9987</a></Paragraph>
            <Paragraph>
              Email:{' '}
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