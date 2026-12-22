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

export default function TermsOfService() {
  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <p className="text-secondary font-medium text-sm uppercase tracking-wider mb-3">
              EFFECTIVE MAY 14, 2026
            </p>
            <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
              Terms of Service
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Please read these terms carefully before using our website, scheduling appointments, or submitting any forms.
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 space-y-10">
          <div>
            <SectionHeading>1. Acceptance of Terms</SectionHeading>
            <Paragraph>
              Welcome to Greenspoint Dental (“Greenspoint Dental,” “we,” “our,” or “us”). By accessing or using www.greenspointdental.com (the “Website”), scheduling appointments, submitting forms, communicating with our office, or using any services provided through this Website, you agree to be bound by these Terms of Use and Service (“Terms”).
            </Paragraph>
            <Paragraph>
              If you do not agree with these Terms, please discontinue use of the Website.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>2. Medical Disclaimer</SectionHeading>
            <Paragraph>
              The information provided on this Website is intended for general informational and educational purposes only and does not constitute medical, dental, or professional healthcare advice.
            </Paragraph>
            <Paragraph>
              No dentist-patient relationship is created solely through the use of this Website, including by submitting contact forms, emails, or chat inquiries.
            </Paragraph>
            <Paragraph>
              You should not rely on Website content as a substitute for professional diagnosis or treatment. If you are experiencing a medical or dental emergency, call 911 or seek immediate emergency care.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>3. Eligibility and Website Use</SectionHeading>
            <Paragraph>By using this Website, you represent that:</Paragraph>
            <List
              items={[
                'You are at least 18 years of age or using the Website under the supervision of a parent or legal guardian.',
                'You will use the Website only for lawful purposes.',
                'You will not attempt to interfere with the Website’s functionality, security, or accessibility.',
                'You will not upload malicious code, spam, or unauthorized materials.',
              ]}
            />
            <Paragraph>
              We reserve the right to suspend or terminate access to users who violate these Terms.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>4. Appointment Requests and Communications</SectionHeading>
            <Paragraph>
              Submitting an appointment request through the Website does not guarantee a confirmed appointment. A member of our team will contact you to confirm availability.
            </Paragraph>
            <Paragraph>
              By submitting your information through the Website, you consent to being contacted by Greenspoint Dental via:
            </Paragraph>
            <List
              items={[
                'Phone calls',
                'Email',
                'SMS/text messaging',
                'Automated appointment reminders',
                'Marketing communications (where permitted by law)',
              ]}
            />
            <Paragraph>
              You may opt out of marketing communications at any time. Message and data rates may apply.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>5. Insurance and Payment Information</SectionHeading>
            <Paragraph>
              Insurance information presented on the Website is provided as a convenience only and is subject to verification.
            </Paragraph>
            <Paragraph>Greenspoint Dental does not guarantee:</Paragraph>
            <List
              items={[
                'Insurance coverage',
                'Eligibility',
                'Benefits',
                'Reimbursement amounts',
                'Out-of-pocket costs',
              ]}
            />
            <Paragraph>
              Patients remain financially responsible for services rendered, regardless of insurance determinations. Payment may be required at the time services are provided unless otherwise agreed upon.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>6. Financing and Third-Party Services</SectionHeading>
            <Paragraph>
              The Website may reference or integrate third-party financing providers, payment processors, maps, scheduling systems, analytics tools, or other external services.
            </Paragraph>
            <Paragraph>Greenspoint Dental is not responsible for:</Paragraph>
            <List
              items={[
                'The availability or accuracy of third-party services',
                'Third-party terms or privacy practices',
                'Financing approvals or denials',
                'Technical interruptions outside our control',
              ]}
            />
            <Paragraph>
              Your use of third-party services is governed by the applicable third party’s policies and terms.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>7. Intellectual Property</SectionHeading>
            <Paragraph>All Website content, including but not limited to:</Paragraph>
            <List
              items={[
                'Text',
                'Logos',
                'Graphics',
                'Images',
                'Videos',
                'Website design',
                'Branding',
                'Downloads',
                'Copywriting',
              ]}
            />
            <Paragraph>
              is the property of Greenspoint Dental or its licensors and is protected by applicable intellectual property laws.
            </Paragraph>
            <Paragraph>
              You may not reproduce, distribute, modify, republish, or commercially exploit Website content without prior written permission.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>8. User Submissions</SectionHeading>
            <Paragraph>
              Any information submitted through the Website, including reviews, testimonials, inquiries, or uploaded content, may be used by Greenspoint Dental for operational, customer service, or marketing purposes, subject to applicable privacy laws.
            </Paragraph>
            <Paragraph>You agree not to submit:</Paragraph>
            <List
              items={[
                'False or misleading information',
                'Defamatory content',
                'Offensive or unlawful materials',
                'Protected health information through unsecured forms unless specifically requested',
              ]}
            />
            <Paragraph>
              We reserve the right to remove or refuse submissions at our discretion.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>9. Privacy</SectionHeading>
            <Paragraph>
              Your use of the Website is also governed by our{' '}
              <Link to="/privacy-policy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              .
            </Paragraph>
            <Paragraph>We may collect information including:</Paragraph>
            <List
              items={[
                'Contact information',
                'Device and browser data',
                'Website usage analytics',
                'Appointment request information',
                'Communication preferences',
              ]}
            />
            <Paragraph>
              We implement commercially reasonable measures to help protect personal information but cannot guarantee absolute security.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>10. HIPAA Notice</SectionHeading>
            <Paragraph>
              While Greenspoint Dental takes patient privacy seriously, electronic communications submitted through the Website may not always be fully secure.
            </Paragraph>
            <Paragraph>
              Patients should avoid transmitting sensitive medical information through general Website forms unless specifically instructed.
            </Paragraph>
            <Paragraph>
              Official patient records and protected health information are managed in accordance with applicable healthcare privacy regulations.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>11. No Warranties</SectionHeading>
            <Paragraph>
              The Website and its contents are provided “as is” and “as available” without warranties of any kind, whether express or implied.
            </Paragraph>
            <Paragraph>Greenspoint Dental does not guarantee:</Paragraph>
            <List
              items={[
                'Continuous Website availability',
                'Accuracy or completeness of Website content',
                'Error-free operation',
                'Freedom from viruses or harmful components',
              ]}
            />
            <Paragraph>Your use of the Website is at your own risk.</Paragraph>
          </div>

          <div>
            <SectionHeading>12. Limitation of Liability</SectionHeading>
            <Paragraph>
              To the fullest extent permitted by law, Greenspoint Dental shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from:
            </Paragraph>
            <List
              items={[
                'Use of the Website',
                'Inability to access the Website',
                'Reliance on Website information',
                'Technical failures',
                'Third-party services',
              ]}
            />
            <Paragraph>
              In jurisdictions where limitations are restricted, liability shall be limited to the maximum extent permitted by law.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>13. Indemnification</SectionHeading>
            <Paragraph>
              You agree to defend, indemnify, and hold harmless Greenspoint Dental and its owners, employees, affiliates, contractors, and service providers from any claims, liabilities, damages, or expenses resulting from:
            </Paragraph>
            <List
              items={[
                'Your use of the Website',
                'Your violation of these Terms',
                'Your misuse of services or content',
              ]}
            />
          </div>

          <div>
            <SectionHeading>14. Accessibility</SectionHeading>
            <Paragraph>
              Greenspoint Dental is committed to making its Website accessible and usable for all individuals.
            </Paragraph>
            <Paragraph>
              If you experience difficulty accessing any portion of the Website, please contact our office so we may assist you.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>15. Modifications to Terms</SectionHeading>
            <Paragraph>
              We reserve the right to modify these Terms at any time without prior notice.
            </Paragraph>
            <Paragraph>
              Updated Terms will become effective upon posting to the Website. Continued use of the Website constitutes acceptance of any modifications.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>16. Governing Law</SectionHeading>
            <Paragraph>
              These Terms shall be governed and interpreted in accordance with the laws of the State of Texas, without regard to conflict of law principles.
            </Paragraph>
            <Paragraph>
              Any disputes arising under these Terms shall be resolved in the appropriate courts located in Harris County, Texas.
            </Paragraph>
          </div>

          <div>
            <SectionHeading>17. Contact Information</SectionHeading>
            <Paragraph>Greenspoint Dental</Paragraph>
            <Paragraph>Website: www.greenspointdental.com</Paragraph>
            <Paragraph>Phone: <a href="tel:+12818762278" className="text-primary hover:underline">(281) 876-2278</a></Paragraph>
            <Paragraph>Address: 12523 Greenspoint Drive, Houston, TX 77060</Paragraph>
          </div>
        </div>
      </section>

      {/* Closing box */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl text-foreground mb-4">Questions about these terms?</h2>
          <p className="text-muted-foreground mb-8">
            Email insurance@greenspointdental.com or call <a href="tel:+12818762278" className="text-primary hover:underline">(281) 876-2278</a>.
          </p>
          <a href="mailto:insurance@greenspointdental.com">
            <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-8 font-semibold">
              Email Us
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}