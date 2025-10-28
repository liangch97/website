# Aurora Platform – Frontend Application

The Aurora Platform frontend is a Next.js 14 (App Router) application written in TypeScript. It delivers responsive, accessible UIs for each Aurora user role, integrates deeply with the backend API, and provides a delightful developer experience through modern tooling and strict coding standards.

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Environment Variables](#environment-variables)
- [Development Workflow](#development-workflow)
- [Testing](#testing)
- [Linting & Formatting](#linting--formatting)
- [Building & Deployment](#building--deployment)
- [Performance & Accessibility](#performance--accessibility)
- [Troubleshooting](#troubleshooting)
- [Additional Resources](#additional-resources)

## Overview

Aurora Frontend handles:

- Authenticated routing and layout composition via the Next.js App Router
- Role-based dashboards (Admin, Manager, Contributor, Viewer)
- Data fetching, caching, and synchronization with React Query
- Form management powered by React Hook Form + Zod
- Global state (theme, session, feature flags) via Zustand
- Real-time updates through WebSocket subscriptions
- Analytics visualization with Recharts and exportable CSVs

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 14 + React 18 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS + Headless UI + Radix UI |
| State Management | React Query (server state), Zustand (client state) |
| Forms | React Hook Form + Zod |
| Charts | Recharts |
| Auth | next-auth (JWT provider) + custom hooks |
| HTTP | Axios (REST client) with request interceptors |
| Testing | Jest, Testing Library, Playwright |
| Linting | ESLint (Next.js + custom rules), Prettier |
| Formatting | Prettier & Tailwind Prettier plugin |
| Documentation | Storybook, Auto-generated component docs |

## Features

- Role-aware navigation and UI gating
- Dark/light/system theming with persistence
- Offline-safe optimistic updates for critical workflows
- Live activity feed using Server Sent Events/WebSockets
- Internationalization (English, Spanish, French)
- Built-in accessibility checks and keyboard navigation support
- Pluggable feature flags for experimental modules

## Project Structure

```
frontend/
├── public/                      # Static assets (favicons, manifest, images)
├── src/
│   ├── app/                     # Next.js App Router entrypoints (routes)
│   │   ├── (auth)/login/page.tsx
│   │   ├── (dashboard)/layout.tsx
│   │   ├── api/                 # Route handlers (if needed)
│   │   └── global-error.tsx
│   ├── components/              # Shared UI components
│   │   ├── ui/                  # Design system primitives (Button, Input, ...)
│   │   ├── charts/              # Chart and data viz components
│   │   └── overlays/            # Modals, drawers, popovers
│   ├── features/                # Domain-specific modules (auth, projects, ...)
│   │   ├── auth/
│   │   ├── projects/
│   │   ├── reports/
│   │   └── settings/
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Axios client, helpers, constants
│   ├── providers/               # App-level providers (theme, query client)
│   ├── store/                   # Zustand slices
│   ├── styles/                  # Tailwind config, global CSS
│   ├── types/                   # Shared TypeScript types
│   ├── utils/                   # General purpose utilities
│   └── tests/                   # Test utilities / mocks
├── tests/                       # e2e + integration test suites
│   ├── e2e/                     # Playwright specs
│   ├── integration/             # React Testing Library specs
│   └── fixtures/                # Test fixtures & mock data
├── stories/                     # Storybook stories
├── .env.example                 # Frontend env template
├── next.config.mjs              # Next.js configuration
├── tailwind.config.ts           # Tailwind rules
├── package.json                 # Dependencies & scripts
├── tsconfig.json                # TypeScript configuration
├── jest.config.ts               # Jest setup
├── playwright.config.ts         # Playwright config
└── README.md                    # This file
```

## Setup & Installation

```bash
cd frontend
npm install

# Copy environment file
touch .env.local
cp .env.example .env.local
```

Start the development server:

```bash
npm run dev
```

Visit http://localhost:3000. The dev server automatically proxies API requests to `NEXT_PUBLIC_API_URL` (default: http://localhost:8000/api/v1).

### Docker-based Development

```bash
# From repository root
docker compose up frontend
```

This command spins up the frontend, backend, PostgreSQL, and Redis using the shared compose file.

## Environment Variables

All client-exposed variables must be prefixed with `NEXT_PUBLIC_` (Next.js requirement). Common settings:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_WS_URL=ws://localhost:8000/ws
NEXT_PUBLIC_APP_ENV=development
NEXT_PUBLIC_APP_NAME=Aurora Platform
NEXT_PUBLIC_ENABLE_ANALYTICS=false
NEXT_PUBLIC_ENABLE_CHAT=true
NEXT_PUBLIC_DEFAULT_LOCALE=en
NEXT_PUBLIC_LOCALE_FALLBACK=en
NEXT_PUBLIC_SUPPORTED_LOCALES=en,es,fr
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_test_...
NEXT_PUBLIC_SENTRY_DSN=
NEXT_PUBLIC_INTERCOM_APP_ID=
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
```

Server-only variables (used via `process.env`) include:

```env
# Optional: NextAuth configuration
AUTH_SECRET=generate-32-character-secret
AUTH_URL=http://localhost:3000
AUTH_REDIRECT_PROXY=
```

Create environment-specific files:

- `.env.local` – developer defaults
- `.env.test` – test suite configuration
- `.env.production` – production deployment values (never commit secrets)

## Development Workflow

### npm Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js dev server (port 3000) |
| `npm run build` | Create production build (`.next/`) |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint checks |
| `npm run lint:fix` | Run ESLint with autofix |
| `npm run typecheck` | Run TypeScript in no-emit mode |
| `npm run test` | Run Jest unit/integration tests |
| `npm run test:watch` | Jest in watch mode |
| `npm run test:coverage` | Generate coverage report |
| `npm run test:e2e` | Run Playwright tests headless |
| `npm run test:e2e:ui` | Run Playwright with UI preview |
| `npm run storybook` | Start Storybook dev server |
| `npm run build-storybook` | Generate static Storybook bundle |
| `npm run analyze` | Inspect bundle composition with `next-bundle-analyzer` |

### Coding Standards

- **TypeScript** strict mode, path aliases via `tsconfig.json`
- **ESLint** extends `next/core-web-vitals`, Airbnb rules, custom plugin set
- **Prettier** handles formatting with Tailwind plugin for class sorting
- **Folder-by-feature** organization inside `src/features`
- **Component colocation**: tests (`*.test.tsx`) and stories (`*.stories.tsx`) live alongside components when practical

## Testing

### Unit & Integration Tests

- Located in `src/**/__tests__` or `src/**/*.test.tsx`
- Run with Jest + React Testing Library
- Mock service calls using MSW (Mock Service Worker)
- Access utility renderers via `src/tests/test-utils.tsx`

Example test:

```tsx
import { render, screen } from '@/tests/test-utils';
import { DashboardHeader } from '@/features/dashboard/components/DashboardHeader';

describe('DashboardHeader', () => {
  it('renders greeting with user name', () => {
    render(<DashboardHeader userName="Taylor" />);
    expect(screen.getByText('Welcome back, Taylor')).toBeInTheDocument();
  });
});
```

### End-to-End Tests

- Playwright specs live in `tests/e2e`
- Configure base URL via `PLAYWRIGHT_BASE_URL`

```bash
npm run test:e2e
# or interactive
npm run test:e2e:ui
```

### Coverage

Minimum thresholds enforced in `jest.config.ts`:

- Statements ≥ 80%
- Branches ≥ 75%
- Functions ≥ 80%
- Lines ≥ 80%

Coverage reports stored in `coverage/`. Open `coverage/lcov-report/index.html` to inspect.

### Visual Regression (optional)

Storybook integrates with Chromatic or Loki. Run `npm run storybook` locally; CI publishes snapshots when configured.

## Linting & Formatting

- Run `npm run lint` before committing
- Auto-format using `npm run format` (alias for `prettier --write`)
- Tailwind class order enforced automatically via Prettier plugin
- Git hooks (Husky) run lint + tests on `pre-push`

Configure Prettier in `.prettierrc` and ESLint in `.eslintrc.cjs`.

## Building & Deployment

### Production Build

```bash
npm run build
npm run start    # defaults to port 3000
```

### Docker

`frontend/Dockerfile` (multi-stage) example:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --include=dev
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
RUN npm ci --omit=dev
EXPOSE 3000
CMD ["npm", "run", "start"]
```

Build & run:

```bash
docker build -t aurora-frontend .
docker run -p 3000:3000 --env-file .env.production aurora-frontend
```

### Deployment Targets

- **Vercel (Recommended)**: import repo → set root to `frontend` → configure `npm install && npm run build`
- **Netlify**: build command `npm run build`, publish directory `.next` via Next plugin
- **AWS Amplify**: connect Git provider, set environment variables
- **Static Export**: `next export` for SSG-only deployments (ensure routes support it)

Refer to [../DEPLOYMENT.md](../DEPLOYMENT.md) for backend + frontend rollout procedures.

## Performance & Accessibility

- **Bundle analysis**: `npm run analyze`
- **Image Optimization**: Next.js Image component + remote loader config
- **Code Splitting**: Route-based + dynamic imports (`next/dynamic`)
- **Caching**: React Query caching + revalidation strategies
- **Accessibility Checks**:
  - Run `npm run test:a11y` (Jest-axe checks)
  - Storybook accessibility addon
  - Manual audits with Lighthouse (Chrome devtools)
- **Metrics**: Core Web Vitals tracked via Vercel Analytics and reported to backend (optional)

## Troubleshooting

| Problem | Cause | Solution |
|---------|-------|----------|
| `Error: connect ECONNREFUSED 127.0.0.1:8000` | Backend not running | Start backend (`npm run dev` from backend) or adjust `NEXT_PUBLIC_API_URL` |
| `Hydration failed because initial UI does not match server` | Mismatched SSR/CSR logic | Verify conditional rendering (use `useEffect`) |
| `Module not found: Can't resolve '@/...'` | Path aliases misconfigured | Check `tsconfig.json` & `next.config.mjs` `resolve.alias` |
| Tailwind styles missing | PostCSS/Tailwind config not loaded | Ensure `globals.css` imported in `src/app/layout.tsx` |
| Playwright fails with 500 | Backend seed data missing | Run `npm run db:seed` in backend before E2E tests |

### Useful Commands

```bash
# Clear Next.js cache
rm -rf .next

# Check environment variable usage
npm run env-cmd -- print

# Update Tailwind intellisense
npx tailwindcss --help

# Validate translations
npm run i18n:check
```

## Additional Resources

- [Root README](../README.md)
- [Backend README](../backend/README.md)
- [Deployment Guide](../DEPLOYMENT.md)
- [Contributing Guide](../CONTRIBUTING.md)
- [Next.js Docs](https://nextjs.org/docs)
- [React Query Docs](https://tanstack.com/query/latest)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Playwright Docs](https://playwright.dev/docs/intro)

---

**Last Updated:** 2025-10-28
