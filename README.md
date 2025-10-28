# Aurora Platform

Aurora is a full-stack collaboration platform that combines a documented REST API, a modern web client, and a well-defined developer workflow. This repository hosts both the backend and frontend applications alongside shared documentation to enable smooth onboarding, testing, and deployment.

## Table of Contents

- [Feature Summary](#feature-summary)
- [User Roles](#user-roles)
- [Repository Layout](#repository-layout)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Running Locally](#running-locally)
- [Testing & Quality](#testing--quality)
- [Deployment Overview](#deployment-overview)
- [API Documentation](#api-documentation)
- [Troubleshooting](#troubleshooting)
- [Additional Resources](#additional-resources)
- [Contributing & License](#contributing--license)

## Feature Summary

- **Authentication & Authorization** – Email/password login with JWT access + refresh token rotation
- **Role-Based Access Control** – Admin, Manager, Contributor, and Viewer roles with scoped permissions
- **Project & Task Management** – Workspaces, projects, tasks, comments, file attachments, and activity feeds
- **Real-Time Collaboration** – WebSocket powered presence, notifications, and live updates
- **File Storage Abstraction** – Pluggable local/S3/R2 storage with signed download URLs
- **Observability** – Structured logging, health checks, optional Sentry integration
- **Automated Tooling** – pnpm workspaces, consistent lint/type/test scripts, and Docker-based infrastructure helpers

## User Roles

| Role        | Description                                    | Typical Permissions                                 |
|-------------|------------------------------------------------|----------------------------------------------------|
| **Admin**   | Organization-level owner                       | Manage users, system settings, billing, audit logs |
| **Manager** | Workspace or project leader                    | Manage teams, projects, sprint cadence             |
| **Contributor** | Day-to-day collaborator                    | Create/edit tasks, upload files, comment           |
| **Viewer**  | Read-only stakeholder                          | View dashboards, reports, and activity             |

## Repository Layout

```
.
├── backend/                # Node.js API service (see backend/README.md)
│   ├── .env.example        # Backend environment template
│   └── docs/api/README.md  # Generated API reference summary
├── frontend/               # Next.js application (see frontend/README.md)
│   └── .env.example        # Frontend environment template
├── docs/                   # Shared documentation
│   ├── DEPLOYMENT.md       # Infrastructure & deployment playbook
│   └── TESTING.md          # Testing strategy and tooling guide
├── docker-compose.yml      # Postgres, Redis, backend, frontend services
├── pnpm-workspace.yaml     # pnpm workspace definition
├── package.json            # Root scripts for orchestrating workspaces
├── .gitignore              # Git ignore rules
├── .prettierrc             # Formatting configuration
├── CONTRIBUTING.md         # Contributor onboarding guide
├── LICENSE                 # Project license (MIT)
└── README.md               # You are here
```

For granular details refer to:
- [`backend/README.md`](./backend/README.md)
- [`frontend/README.md`](./frontend/README.md)
- [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md)
- [`docs/TESTING.md`](./docs/TESTING.md)

## Getting Started

### Prerequisites

- **Node.js** v18+ (install via [Node.js downloads](https://nodejs.org/))
- **pnpm** v8+ (`npm install -g pnpm`)
- **Docker** & **Docker Compose** for local Postgres/Redis (optional but recommended)
- **Git** for version control

### Quick Start Checklist

```bash
# 1. Clone the repository
git clone https://github.com/your-org/aurora-platform.git
cd aurora-platform

# 2. Install dependencies for all workspace packages
pnpm install

# 3. Configure environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# 4. (Optional) Start Postgres & Redis locally via Docker
pnpm docker:up

# 5. Run backend database migrations
pnpm --filter ./backend... run db:migrate

# 6. Seed sample data (optional)
pnpm --filter ./backend... run db:seed

# 7. Run services
pnpm --filter ./backend... run dev    # http://localhost:4000
pnpm --filter ./frontend... run dev   # http://localhost:3000
```

> ✅ Tip: Once both apps expose `dev` scripts, you can orchestrate them together via `pnpm dev` from the repository root.

## Environment Configuration

Environment templates live at `backend/.env.example` and `frontend/.env.example`. Key variables are listed below; consult the app-specific READMEs for the full list and guidance.

### Backend (`backend/.env`)

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NODE_ENV` | Runtime environment (`development`, `production`, `test`) | ✅ | `development` |
| `PORT` | HTTP port for API server | ✅ | `4000` |
| `DATABASE_URL` | PostgreSQL connection string | ✅ | — |
| `DATABASE_DIRECT_URL` | Direct connection string (for migrations) | ⛔ Optional | — |
| `REDIS_URL` | Redis connection string | ✅ | — |
| `JWT_SECRET` | Access token signing secret (>=32 chars) | ✅ | — |
| `REFRESH_TOKEN_SECRET` | Refresh token signing secret | ✅ | — |
| `STORAGE_DRIVER` | `local`, `s3`, or `r2` | ✅ | `local` |
| `EMAIL_FROM` | Default outbound email sender | ⛔ Optional | `noreply@example.com` |
| `RESEND_API_KEY` / `POSTMARK_SERVER_TOKEN` | Email providers | ⛔ Optional | — |
| `SENTRY_DSN` | Sentry project DSN | ⛔ Optional | — |
| `LOG_LEVEL` | Logging verbosity (`debug`, `info`, `warn`, `error`) | ⛔ Optional | `info` |

### Frontend (`frontend/.env.local`)

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_API_URL` | Base URL for REST API requests | ✅ | `http://localhost:4000` |
| `NEXT_PUBLIC_WS_URL` | WebSocket endpoint | ✅ | `ws://localhost:4000` |
| `NEXT_PUBLIC_APP_NAME` | Branding label in UI | ⛔ Optional | `Aurora` |
| `NEXT_PUBLIC_APP_URL` | Public frontend URL | ⛔ Optional | `http://localhost:3000` |
| `NEXT_PUBLIC_ENABLE_ANALYTICS` | Toggle analytics instrumentation | ⛔ Optional | `false` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe public key (if billing enabled) | ⛔ Optional | — |
| `NEXT_PUBLIC_SENTRY_DSN` | Frontend Sentry DSN | ⛔ Optional | — |

Remember to restart running processes whenever `.env` values change.

## Running Locally

1. **Start dependencies** – Using Docker (`pnpm docker:up`) spins up Postgres and Redis. Alternatively, point your `.env` at external services.
2. **Migrate database** – `pnpm --filter ./backend... run db:migrate` ensures schemas are up to date. Use `pnpm --filter ./backend... run prisma studio` (if Prisma) for inspection.
3. **Seed data** – `pnpm --filter ./backend... run db:seed` loads sample workspaces, users, and tasks for demos.
4. **Launch servers** – Run backend and frontend `dev` scripts in parallel (two terminals) or orchestrate via `pnpm dev` once both apps implement dev scripts.
5. **Access the app** – Visit `http://localhost:3000` (frontend) and `http://localhost:4000/api/health` (backend health check).

## Testing & Quality

A full breakdown by layer is documented in [`docs/TESTING.md`](./docs/TESTING.md). Common commands:

```bash
# Run all tests across workspaces
pnpm test

# Run only backend or frontend suites
pnpm test:backend
pnpm test:frontend

# Lint & formatting
pnpm lint
pnpm lint:fix
pnpm format
pnpm format:check

# Type safety
pnpm typecheck
pnpm --filter ./backend... run typecheck
pnpm --filter ./frontend... run typecheck
```

Testing pyramid:
- **Unit tests** – Service, utility, and component logic
- **Integration tests** – API endpoints or data fetching flows
- **E2E tests** – End-to-end user journeys (Playwright/Cypress)
- **Contract tests** – Ensure API schema parity via OpenAPI validation

CI pipelines should execute lint, typecheck, and full test suites before deployment (see [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md#cicd-pipeline)).

## Deployment Overview

Detailed playbooks and IaC examples are in [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md). Highlights:

- **Backend** – Deploy via Docker (Render, Railway, Fly.io, AWS ECS, DigitalOcean). Requires Postgres, Redis, and storage/email providers.
- **Frontend** – Next.js deployment on Vercel/Netlify/AWS Amplify or containerized Node server.
- **Database** – Provision managed Postgres (Supabase, RDS, Render) and run migrations before releasing.
- **Env Management** – Mirror `.env.example` values into managed secret stores; rotate secrets regularly.
- **CI/CD** – GitHub Actions/GitLab CI templates ready for build, test, and deploy steps.

## API Documentation

- **Human-readable reference** – [`backend/docs/api/README.md`](./backend/docs/api/README.md)
- **OpenAPI schema** – Generated via `pnpm --filter ./backend... run docs` → `backend/docs/api/openapi.json`
- **Interactive docs** – Backend exposes Swagger UI at `/api-docs` when `NODE_ENV !== production`
- **SDK generation** – `pnpm --filter ./backend... run sdk:generate` produces typed clients from OpenAPI spec

## Troubleshooting

| Issue | Possible Fixes |
|-------|----------------|
| Ports 3000/4000 already in use | `lsof -ti:3000 | xargs kill -9` / `lsof -ti:4000 | xargs kill -9` |
| Backend cannot connect to Postgres | Ensure `pnpm docker:up` is running, verify `DATABASE_URL`, test via `psql` |
| Redis connection errors | Check `docker compose ps`, verify `REDIS_URL`, run `redis-cli ping` |
| Env vars not loading | Confirm `.env` files exist, restart dev servers, ensure frontend variables start with `NEXT_PUBLIC_` |
| Prisma migrations failing | `pnpm --filter ./backend... run prisma migrate status`, reset dev DB if necessary |
| Frontend API calls failing (CORS) | Confirm backend `CORS_ORIGIN` matches frontend URL |
| `pnpm` filter commands failing | Ensure `pnpm-workspace.yaml` recognizes package folders and packages define matching names |

More scenarios and fixes are covered in the backend/frontend READMEs and the testing guide.

## Additional Resources

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Testing Strategy](./docs/TESTING.md)
- [API Reference](./backend/docs/api/README.md)
- [Contributing Guide](./CONTRIBUTING.md)

## Contributing & License

We welcome contributions! Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md) for branching strategy, coding standards, and PR etiquette.

This project is licensed under the [MIT License](./LICENSE).
