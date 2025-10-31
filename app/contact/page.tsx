import Hero from '@/components/Hero'
import ContactForm from '@/components/ContactForm'
import { contactPageContent } from '@/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: contactPageContent.metadata.title,
  description: contactPageContent.metadata.description,
}

export default function ContactPage() {
  const { hero, details } = contactPageContent

  return (
    <>
      <Hero
        title={hero.title}
        subtitle={hero.subtitle}
        ctaText={hero.primaryCta?.label}
        ctaHref={hero.primaryCta?.href}
        secondaryCtaText={hero.secondaryCta?.label}
        secondaryCtaHref={hero.secondaryCta?.href}
        backgroundStyle={hero.backgroundStyle}
      />
      <section className="section" aria-labelledby="contact-heading">
        <div
          className="container"
          style={{
            display: 'grid',
            gap: 'var(--spacing-xl)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            alignItems: 'start',
          }}
        >
          <div>
            <h2 id="contact-heading" style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 'var(--spacing-sm)' }}>
              {details.heading}
            </h2>
            <p style={{ color: 'var(--color-gray-600)', marginBottom: 'var(--spacing-md)' }}>
              {details.description}{' '}
              <a href={`mailto:${details.emailAddress}`} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                {details.emailLinkLabel}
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
                <strong>{details.address.label}</strong>
                <p>
                  {details.address.value.split('\n').map((line, index, lines) => (
                    <span key={`${line}-${index}`}>
                      {line}
                      {index < lines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>
              <div>
                <strong>{details.officeHours.label}</strong>
                <p>{details.officeHours.value}</p>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
