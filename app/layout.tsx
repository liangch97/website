import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ReactNode } from 'react'
import { siteContent } from '@/content'

export const metadata: Metadata = {
  title: {
    default: siteContent.name,
    template: `%s | ${siteContent.name}`,
  },
  description: siteContent.footer.tagline,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="visually-hidden" href="#main-content">
          Skip to main content
        </a>
        <header>
          <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
            <nav
              aria-label="Primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1.5rem',
              }}
            >
              <Link
                href="/"
                aria-label={`${siteContent.name} home`}
                style={{
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  letterSpacing: '-0.01em',
                }}
              >
                {siteContent.name}
              </Link>
              <ul
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  listStyle: 'none',
                }}
              >
                {siteContent.navigation.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      style={{
                        padding: '0.5rem 0.75rem',
                        borderRadius: '0.375rem',
                        color: 'var(--color-gray-700)',
                        fontWeight: 500,
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>
        <main id="main-content">{children}</main>
        <footer
          style={{
            marginTop: 'var(--spacing-2xl)',
            background: 'var(--color-gray-50)',
            borderTop: '1px solid var(--color-gray-200)',
          }}
        >
          <div
            className="container"
            style={{
              paddingTop: 'var(--spacing-lg)',
              paddingBottom: 'var(--spacing-lg)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <div>
              <strong>{siteContent.name}</strong>
              <p style={{ color: 'var(--color-gray-600)' }}>{siteContent.footer.tagline}</p>
            </div>
            <nav aria-label="Footer">
              <ul
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  listStyle: 'none',
                }}
              >
                {siteContent.navigation.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      style={{
                        color: 'var(--color-gray-600)',
                        fontWeight: 500,
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p style={{ color: 'var(--color-gray-500)', fontSize: '0.875rem' }}>
              © {new Date().getFullYear()} {siteContent.footer.legalText}
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
