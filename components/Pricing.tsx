interface PricingTier {
  name: string
  price: string
  description: string
  features: string[]
  isPopular?: boolean
}

interface PricingProps {
  heading: string
  subheading?: string
  tiers: PricingTier[]
}

export default function Pricing({ heading, subheading, tiers }: PricingProps) {
  return (
    <section className="section" aria-labelledby="pricing-heading">
      <div className="container">
        <div style={{ maxWidth: '46rem', margin: '0 auto', textAlign: 'center' }}>
          <h2
            id="pricing-heading"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 700,
              marginBottom: 'var(--spacing-sm)',
            }}
          >
            {heading}
          </h2>
          {subheading && <p style={{ color: 'var(--color-gray-600)', fontSize: '1.125rem' }}>{subheading}</p>}
        </div>
        <div
          role="list"
          style={{
            display: 'grid',
            gap: 'var(--spacing-lg)',
            marginTop: 'var(--spacing-xl)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          {tiers.map((tier) => (
            <article
              key={tier.name}
              role="listitem"
              aria-label={`${tier.name} plan`}
              style={{
                borderRadius: 'var(--border-radius)',
                border: tier.isPopular ? '2px solid var(--color-primary)' : '1px solid var(--color-gray-200)',
                boxShadow: tier.isPopular ? 'var(--box-shadow-lg)' : 'var(--box-shadow)',
                padding: 'var(--spacing-lg)',
                background: '#ffffff',
              }}
            >
              {tier.isPopular && (
                <p
                  style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    background: 'var(--color-primary)',
                    color: '#ffffff',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    marginBottom: 'var(--spacing-sm)',
                  }}
                >
                  Most popular
                </p>
              )}
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 'var(--spacing-xs)' }}>{tier.name}</h3>
              <p style={{ color: 'var(--color-gray-600)', marginBottom: 'var(--spacing-sm)' }}>{tier.description}</p>
              <p style={{ fontSize: '2.25rem', fontWeight: 700, marginBottom: 'var(--spacing-md)' }}>{tier.price}</p>
              <ul
                style={{
                  listStyle: 'none',
                  display: 'grid',
                  gap: '0.5rem',
                  padding: 0,
                }}
              >
                {tier.features.map((feature) => (
                  <li key={feature} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-gray-700)' }}>
                    <span aria-hidden="true" style={{ color: 'var(--color-primary)' }}>
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
