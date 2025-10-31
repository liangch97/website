import Hero from '@/components/Hero'
import ContactForm from '@/components/ContactForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Connect with Aurora Labs to discuss your next project or partnership opportunity.',
}

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Let's build what's next together"
        subtitle="Share your project goals and we'll schedule a consultation to explore the possibilities."
        secondaryCtaText="Call us at +1 (555) 123-4567"
        secondaryCtaHref="tel:+15551234567"
      />
      <section className="section" aria-labelledby="contact-heading">
        <div className="container"
          style={{
            display: 'grid',
            gap: 'var(--spacing-xl)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            alignItems: 'start',
          }}
        >
          <div>
            <h2 id="contact-heading" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 'var(--spacing-sm)' }}>
              Tell us about your project
            </h2>
            <p style={{ color: 'var(--color-gray-600)', marginBottom: 'var(--spacing-md)' }}>
              Complete the form and we’ll reach out within two business days. Prefer email? Contact us at{' '}
              <a href="mailto:hello@auroralabs.com" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                hello@auroralabs.com
              </a>
              .
            </p>
            <div
              style={{
                display: 'grid',
                gap: 'var(--spacing-sm)',
                color: 'var(--color-gray-700)',
              }}
            >
              <div>
                <strong>Headquarters</strong>
                <p>1400 Market Street, Suite 200<br />San Francisco, CA 94103</p>
              </div>
              <div>
                <strong>Office hours</strong>
                <p>Monday to Friday · 9am – 6pm PT</p>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
