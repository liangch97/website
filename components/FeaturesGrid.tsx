import { ReactNode } from 'react'

interface Feature {
  title: string
  description: string
  icon: ReactNode
}

interface FeaturesGridProps {
  heading: string
  subheading?: string
  features: Feature[]
}

export default function FeaturesGrid({ heading, subheading, features }: FeaturesGridProps) {
  return (
    <section className="section" aria-labelledby="features-heading">
      <div className="container">
        <div style={{ maxWidth: '44rem', marginBottom: 'var(--spacing-xl)' }}>
          <h2
            id="features-heading"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 700,
              marginBottom: 'var(--spacing-sm)',
            }}
          >
            {heading}
          </h2>
          {subheading && (
            <p style={{ color: 'var(--color-gray-600)', fontSize: '1.125rem' }}>{subheading}</p>
          )}
        </div>
        <div
          role="list"
          style={{
            display: 'grid',
            gap: 'var(--spacing-lg)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          }}
        >
          {features.map((feature) => (
            <article
              key={feature.title}
              role="listitem"
              style={{
                padding: 'var(--spacing-lg)',
                borderRadius: 'var(--border-radius)',
                background: 'var(--color-gray-50)',
                boxShadow: 'var(--box-shadow)',
                height: '100%',
              }}
            >
              <div
                aria-hidden="true"
                style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '1rem',
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                  display: 'grid',
                  placeItems: 'center',
                  color: '#ffffff',
                  marginBottom: 'var(--spacing-md)',
                  fontSize: '1.5rem',
                }}
              >
                {feature.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--spacing-xs)' }}>
                {feature.title}
              </h3>
              <p style={{ color: 'var(--color-gray-600)' }}>{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
