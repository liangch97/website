import Image from 'next/image'

export interface Testimonial {
  name: string
  role: string
  company: string
  content: string
  avatarUrl?: string
}

interface TestimonialsProps {
  heading: string
  testimonials: Testimonial[]
}

export default function Testimonials({ heading, testimonials }: TestimonialsProps) {
  return (
    <section className="section" style={{ background: 'var(--color-gray-50)' }} aria-labelledby="testimonials-heading">
      <div className="container">
        <h2
          id="testimonials-heading"
          style={{
            fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
            fontWeight: 700,
            marginBottom: 'var(--spacing-xl)',
            textAlign: 'center',
          }}
        >
          {heading}
        </h2>
        <div
          role="list"
          style={{
            display: 'grid',
            gap: 'var(--spacing-lg)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          }}
        >
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.name}
              role="listitem"
              style={{
                padding: 'var(--spacing-lg)',
                borderRadius: 'var(--border-radius)',
                background: 'var(--color-background)',
                boxShadow: 'var(--box-shadow)',
              }}
            >
              <p
                style={{
                  fontSize: '1rem',
                  color: 'var(--color-gray-700)',
                  marginBottom: 'var(--spacing-md)',
                  lineHeight: 1.6,
                }}
              >
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <footer
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-sm)',
                }}
              >
                {testimonial.avatarUrl ? (
                  <div
                    style={{
                      width: '3rem',
                      height: '3rem',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      position: 'relative',
                    }}
                  >
                    <Image
                      src={testimonial.avatarUrl}
                      alt=""
                      width={48}
                      height={48}
                      style={{
                        objectFit: 'cover',
                      }}
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    style={{
                      width: '3rem',
                      height: '3rem',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#ffffff',
                      fontWeight: 600,
                    }}
                  >
                    {testimonial.name.charAt(0)}
                  </div>
                )}
                <div>
                  <cite style={{ fontStyle: 'normal', fontWeight: 600 }}>{testimonial.name}</cite>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-gray-600)' }}>
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
