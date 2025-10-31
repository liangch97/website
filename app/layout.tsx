import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: {
    default: 'Aurora Labs',
    template: '%s | Aurora Labs',
  },
  description: 'Aurora Labs delivers modern digital solutions and human-centered experiences.',
}

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Contact', href: '/contact' },
]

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
                aria-label="Aurora Labs home"
                style={{
                  fontWeight: 700,
                  fontSize: '1.25rem',
                  letterSpacing: '-0.01em',
                }}
              >
                Aurora Labs
              </Link>
              <ul
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  listStyle: 'none',
                }}
              >
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      style={{
                        padding: '0.5rem 0.75rem',
                        borderRadius: '0.375rem',
                        color: 'var(--color-gray-700)',
                        fontWeight: 500,
                      }}
                    >
                      {item.name}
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
              <strong>Aurora Labs</strong>
              <p style={{ color: 'var(--color-gray-600)' }}>
                Crafting thoughtful digital products for forward-thinking brands.
              </p>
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
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      style={{
                        color: 'var(--color-gray-600)',
                        fontWeight: 500,
                      }}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p style={{ color: 'var(--color-gray-500)', fontSize: '0.875rem' }}>
              © {new Date().getFullYear()} Aurora Labs. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
