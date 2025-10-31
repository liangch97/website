# Next.js SEO Optimized Site

This project is a Next.js application optimized for SEO, accessibility, and performance. It demonstrates how to use the Next.js Metadata API, generate sitemap and robots files, embed structured data (JSON-LD), and integrate privacy-friendly analytics solutions.

## Features

- Per-page SEO metadata with OpenGraph and Twitter cards
- Automatic generation of `sitemap.xml` and `robots.txt`
- Structured data (JSON-LD) for organization, breadcrumbs, and web pages
- Pluggable analytics integration with Plausible or Google Analytics
- Strong baseline for meeting Lighthouse targets (≥90 scores)

## Prerequisites

- Node.js 18 or newer
- npm, yarn, pnpm, or bun package manager

## Getting Started

Note: The dependency installation step may take a minute.

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser to view the application.

## Metadata and Structured Data

The project uses the Next.js Metadata API to define SEO metadata per page. The metadata is generated through helper utilities in `lib/metadata.ts`. Structured data is rendered as JSON-LD scripts via components in `components/json-ld.tsx`.

## Sitemap and Robots

Next.js automatically serves `sitemap.xml` and `robots.txt` using the `app/sitemap.ts` and `app/robots.ts` files. These files pull configuration from `lib/site-config.ts` to ensure that routes and crawling rules stay in sync with the site's configuration.

## Analytics Configuration

Analytics are managed by a runtime configuration that supports multiple providers:

- Plausible Analytics (`NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible`)
- Google Analytics (`NEXT_PUBLIC_ANALYTICS_PROVIDER=google`)
- Disabled (`NEXT_PUBLIC_ANALYTICS_PROVIDER=none`)

To configure analytics, create an `.env.local` file based on `.env.example` and set the relevant environment variables:

```
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com
# Optional (defaults to https://plausible.io)
NEXT_PUBLIC_PLAUSIBLE_API_HOST=https://plausible.io
```

For Google Analytics, use:

```
NEXT_PUBLIC_ANALYTICS_PROVIDER=google
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Analytics scripts are only injected in production builds by default. To test analytics locally, you can set:

```
NEXT_PUBLIC_ANALYTICS_FORCE_ENABLE=true
```

## Lighthouse

Run Lighthouse using Chrome DevTools or the Lighthouse CI CLI to ensure performance, accessibility, and SEO scores remain ≥ 90:

1. Build the project: `npm run build`
2. Start the production server: `npm run start`
3. Open the site in Chrome and run Lighthouse.

## Project Structure

```
app/
  about/
  blog/
  layout.tsx
  page.tsx
components/
  analytics-provider.tsx
  json-ld.tsx
lib/
  analytics.ts
  metadata.ts
  site-config.ts
styles/
  globals.css
```

## License

MIT License © 2024 Your Name
