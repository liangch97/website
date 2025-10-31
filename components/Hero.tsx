import Link from 'next/link'
import { ReactNode } from 'react'

interface HeroProps {
  title: string
  subtitle: string
  ctaText?: string
  ctaHref?: string
  secondaryCtaText?: string
  secondaryCtaHref?: string
  backgroundStyle?: 'default' | 'gradient'
}

export default function Hero({
  title,
  subtitle,
  ctaText,
  ctaHref,
  secondaryCtaText,
  secondaryCtaHref,
  backgroundStyle = 'default',
}: HeroProps) {
  const background =
    backgroundStyle === 'gradient'
      ? 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)'
      : 'var(--color-gray-50)'

  const textColor = backgroundStyle === 'gradient' ? '#ffffff' : 'var(--color-gray-900)'
  const subtitleColor = backgroundStyle === 'gradient' ? 'rgba(255,255,255,0.9)' : 'var(--color-gray-600)'

  return (
    <section
      className="section"
      style={{
        background,
        paddingTop: 'clamp(3rem, 8vw, 6rem)',
        paddingBottom: 'clamp(3rem, 8vw, 6rem)',
      }}
      aria-labelledby="hero-title"
    >
      <div className="container">
        <div
          style={{
            maxWidth: '48rem',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <h1
            id="hero-title"
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: 'var(--spacing-md)',
              color: textColor,
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              marginBottom: 'var(--spacing-xl)',
              color: subtitleColor,
              lineHeight: 1.6,
            }}
          >
            {subtitle}
          </p>
          {(ctaText || secondaryCtaText) && (
            <div
              style={{
                display: 'flex',
                gap: 'var(--spacing-sm)',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              {ctaText && ctaHref && (
                <Link
                  href={ctaHref}
                  style={{
                    display: 'inline-block',
                    padding: '0.75rem 1.5rem',
                    background: backgroundStyle === 'gradient' ? '#ffffff' : 'var(--color-primary)',
                    color: backgroundStyle === 'gradient' ? 'var(--color-primary)' : '#ffffff',
                    borderRadius: 'var(--border-radius)',
                    fontWeight: 600,
                    boxShadow: 'var(--box-shadow)',
                    transition: 'transform 0.2s',
                  }}
                >
                  {ctaText}
                </Link>
              )}
              {secondaryCtaText && secondaryCtaHref && (
                <Link
                  href={secondaryCtaHref}
                  style={{
                    display: 'inline-block',
                    padding: '0.75rem 1.5rem',
                    background: 'transparent',
                    color: textColor,
                    border: `2px solid ${backgroundStyle === 'gradient' ? '#ffffff' : 'var(--color-gray-300)'}`,
                    borderRadius: 'var(--border-radius)',
                    fontWeight: 600,
                    transition: 'background 0.2s',
                  }}
                >
                  {secondaryCtaText}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
