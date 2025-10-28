# Aurora Platform

Aurora Platform is a production-ready full-stack starter kit that combines a TypeScript/Node.js API with a modern Next.js frontend. The project is designed to help teams ship secure, scalable web applications quickly, with first-class developer experience and batteries-included tooling for testing, deployment, and observability.

## Table of Contents

- [Overview](#overview)
- [System Architecture](#system-architecture)
- [Feature Set & User Roles](#feature-set--user-roles)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Testing Strategy](#testing-strategy)
- [Continuous Integration](#continuous-integration)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [Support](#support)

## Overview

Aurora delivers a collaborative workspace application with:

- Secure authentication and authorization
- Role-based dashboards for administrators, managers, and contributors
- Real-time notifications and activity feeds
- Project/task tracking with file uploads
- Rich analytics and reporting

The repository is split into two top-level applications:

- [`backend/`](./backend/README.md) – Node.js + Express API with PostgreSQL & Prisma ORM
- [`frontend/`](./frontend/README.md) – Next.js 14 app styled with Tailwind CSS and driven by React Query

## System Architecture

```
┌─────────────────┐       ┌────────────────┐       ┌─────────────────┐
│  Next.js Frontend│ ───▶ │ Express API    │ ───▶ │ PostgreSQL (RDS) │
│  (Vercel)        │       │ (Railway/Render)│     │ Managed Service │
└─────────────────┘       └────────────────┘       └─────────────────┘
           ▲                        │                          │
           │                        ▼                          ▼
           │                 ┌─────────────┐           ┌────────────────┐
           │                 │ Redis Cache │◀────────▶│ Background Jobs │
           │                 └─────────────┘           └────────────────┘
           │                        │
           ▼                        ▼
   ┌────────────────┐      ┌──────────────────┐
   │ S3/Object Store│◀──── │ Worker Containers │
   └────────────────┘      └──────────────────┘
```

- **API Docs** served via Swagger/OpenAPI at `https://api.yourdomain.com/docs`
- **Static assets** delivered from CDN/S3
- **CI/CD** powered by GitHub Actions (see [Continuous Integration](#continuous-integration))

## Feature Set & User Roles

### Core Features
- Authentication: email/password + optional OAuth providers (Google, GitHub)
- Authorization: granular RBAC with policy-based access checks
- Project/Task management with tagging, comments, and file uploads
- Activity timelines and in-app notifications
- Analytics dashboard with exportable reports
- Settings panel for organization branding, billing, and integrations

### User Roles
- **Admin** – manage users, roles, billing, global settings
- **Manager** – oversee projects, assign tasks, view team reports
- **Contributor** – collaborate on assigned work, manage personal tasks
- **Viewer** – read-only access to shared dashboards and reports

## Tech Stack

| Layer      | Technology                                                   |
|------------|--------------------------------------------------------------|
| Backend    | Node.js 18, Express 5, TypeScript, Prisma ORM, PostgreSQL 14 |
| Frontend   | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS  |
| State      | React Query, Zustand                                         |
| Auth       | JWT + Refresh Tokens, Passport.js providers                  |
| Caching    | Redis 7 (optional)                                           |
| Messaging  | BullMQ (Redis-backed queues)                                 |
| Docs       | Swagger UI + Redoc, Storybook                                |
| Testing    | Jest, Supertest, Playwright, React Testing Library           |
| DevOps     | Docker & Docker Compose, GitHub Actions, Vercel, Railway     |

## Prerequisites

Install the following tools before getting started:

- **Node.js** ≥ 18.19
- **npm** ≥ 10 (or **pnpm** / **yarn**)
- **Docker** ≥ 20.10 & **Docker Compose** ≥ 2.0 (optional but recommended)
- **PostgreSQL** ≥ 14 (local or via Docker)
- **Redis** ≥ 7 (optional for local dev, required for background jobs)
- **Git** ≥ 2.30

Optional developer tooling:

- **Make** for running grouped commands
- **HTTPie** or **Insomnia** for API testing
- **pgAdmin/DBeaver** for DB inspection

## Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/your-org/aurora-platform.git
cd aurora-platform

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment Variables

```bash
# Backend
cp backend/.env.example backend/.env

# Frontend
cp frontend/.env.example frontend/.env
```

Update the copied `.env` files with your local credentials. Full variable descriptions live in the respective README files.

### 3. Bootstrap the Database

#### Using Docker (recommended)
```bash
# From repo root
docker compose up -d db redis
```

#### Manual setup
1. Create a PostgreSQL database named `aurora_dev`
2. Update database credentials in `backend/.env`

Run migrations and seed data:
```bash
cd backend
npm run db:migrate
npm run db:seed
```

### 4. Run the Applications

#### Docker Compose (one command)
```bash
# Runs backend, frontend, db, redis
docker compose up
```

#### Manual (two terminals)
```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Swagger Docs: http://localhost:8000/docs

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|----------|-------------|
| `NODE_ENV` | `development`, `production`, or `test` |
| `PORT` | API port (default `8000`) |
| `DATABASE_URL` | Postgres connection string `postgresql://user:pass@host:5432/db` |
| `JWT_SECRET` | 32+ char secret for signing access tokens |
| `JWT_EXPIRATION` | Access token lifetime (e.g., `15m`, `1h`) |
| `REFRESH_TOKEN_SECRET` | Secret for refresh tokens |
| `REFRESH_TOKEN_EXPIRATION` | Refresh token lifetime (e.g., `30d`) |
| `CORS_ORIGIN` | Comma-separated list of allowed origins |
| `SMTP_*` | SMTP credentials for transactional email |
| `AWS_*` | S3 credentials for file storage |
| `REDIS_URL` | `redis://host:6379` (optional locally) |
| `SENTRY_DSN` | Error tracking DSN |

See [`backend/.env.example`](./backend/.env.example) for the full list and defaults.

### Frontend (`frontend/.env`)

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Base URL of the API (e.g., `http://localhost:8000/api/v1`) |
| `NEXT_PUBLIC_APP_ENV` | `development`, `staging`, or `production` |
| `NEXT_PUBLIC_ENABLE_ANALYTICS` | Toggle analytics scripts |
| `NEXT_PUBLIC_STRIPE_PUBLIC_KEY` | Public Stripe key (if billing enabled) |
| `NEXT_PUBLIC_SENTRY_DSN` | Frontend error tracking |

See [`frontend/.env.example`](./frontend/.env.example) for a comprehensive template.

## Available Scripts

### Backend

```bash
npm run dev            # Start API in watch mode
npm run build          # Compile TypeScript
npm start              # Run compiled server
npm run lint           # ESLint checks
npm run lint:fix       # ESLint with auto-fix
npm run test           # Jest unit & integration tests
npm run test:watch     # Jest watch mode
npm run test:coverage  # Jest coverage report
npm run db:migrate     # Prisma migrate deploy
npm run db:generate    # Prisma generate client
npm run db:seed        # Seed baseline data
npm run docs:openapi   # Regenerate OpenAPI spec
```

### Frontend

```bash
npm run dev            # Start Next.js dev server
npm run build          # Production build
npm run start          # Serve production build
npm run lint           # ESLint checks
npm run lint:fix       # ESLint auto-fix
npm run test           # Jest/Vitest unit tests
npm run test:watch     # Unit tests in watch mode
npm run test:coverage  # Coverage report
npm run test:e2e       # Playwright end-to-end suite
npm run format         # Prettier format check
npm run storybook      # Component library playground
```

## Testing Strategy

The project relies on layered testing to ensure reliability.

| Layer | Tooling | Purpose |
|-------|---------|---------|
| Unit | Jest, Testing Library | Validate isolated functions/components |
| Integration | Jest + Supertest | Exercise API routes, DB interactions |
| End-to-End | Playwright | Validate critical user journeys |
| Contract | OpenAPI Schemas | Guarantee request/response shape |
| Visual | Storybook + Chromatic | Guard UI regression |

### Running Tests Locally

```bash
# Backend
cd backend
npm run lint
npm run test:coverage

# Frontend
cd ../frontend
npm run lint
npm run test:coverage
npm run test:e2e
```

Each PR must maintain ≥ 80% coverage for statements/branches/functions/lines. Critical authentication and billing paths target 100% coverage.

## Continuous Integration

CI is powered by GitHub Actions and executes on every pull request and push to `main`.

### Pipeline Stages
1. **Install & Cache Dependencies** for backend/frontend
2. **Static Analysis** – ESLint, TypeScript type checking
3. **Unit & Integration Tests** – Jest suites with coverage upload
4. **E2E Smoke Tests** (headless Playwright)
5. **Build Verification** – Next.js build, backend TypeScript compile
6. **Security Scans** – npm audit, secret scanning
7. **Preview Deployments** – Optional Vercel/Railway previews for PRs

To reproduce the pipeline locally run:
```bash
npm run ci           # helper script that runs lint + typecheck + tests + build
```

## Deployment

Detailed deployment playbooks live in [DEPLOYMENT.md](./DEPLOYMENT.md). Highlights:

- **Backend**: Dockerized Express API, deployable to Railway, Render, Heroku, or AWS (ECS/EC2). Production deployments run `npm run db:migrate` automatically.
- **Frontend**: Next.js app deployable to Vercel (recommended), Netlify, or S3/CloudFront.
- **Database**: Managed PostgreSQL (Railway, Render, Neon, RDS). Backups configured via hosting provider.
- **CI/CD**: GitHub Actions workflows trigger production deploys on tagged releases (`v*.*.*`).

### Production Checklist
- Rotate JWT/refresh secrets
- Configure `CORS_ORIGIN` to production domains
- Enable HTTPS (Vercel auto, custom certs for other providers)
- Run database migrations (`npm run db:migrate`)
- Seed required baseline data (`npm run db:seed -- --env=production`)
- Verify health checks and alerting

## API Documentation

Generated OpenAPI documentation is available at runtime:

- **Swagger UI**: `http://localhost:8000/docs`
- **Redoc**: `http://localhost:8000/redoc`
- **OpenAPI JSON**: `http://localhost:8000/openapi.json`

Reference guides are generated into `backend/docs/api/` by running:
```bash
cd backend
npm run docs:openapi
```

Key endpoints include:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/auth/login` | Authenticate users & receive tokens |
| `GET` | `/api/v1/users/me` | Fetch authenticated profile |
| `POST` | `/api/v1/projects` | Create projects (manager+) |
| `GET` | `/api/v1/projects/:id` | Retrieve project details |
| `POST` | `/api/v1/files` | Upload file attachments |
| `GET` | `/api/v1/reports/export` | Download analytics reports |

For a full endpoint matrix, visit the Swagger UI or see [`backend/README.md`](./backend/README.md#api-endpoints).

## Troubleshooting

### Common Issues & Fixes

| Symptom | Potential Cause | Resolution |
|---------|-----------------|------------|
| `ECONNREFUSED 127.0.0.1:5432` | Postgres not running | Start Docker service or local Postgres instance |
| `Prisma schema validation error` | Invalid env vars / migration mismatch | Run `npm run db:generate` then `npm run db:migrate` |
| `CORS error` in browser | `CORS_ORIGIN` missing frontend URL | Update backend `.env` and restart API |
| `JWT invalid signature` | Mismatched secrets between envs | Ensure frontend & backend use same `NEXT_PUBLIC_API_URL` and refresh tokens |
| `Port 3000 already in use` | Another process bound to port | `lsof -i :3000` and kill process or change port |

### Useful Commands

```bash
# Inspect Docker services
docker compose ps

# Tail backend logs
docker compose logs -f backend

# Verify Postgres connectivity
psql $DATABASE_URL -c "SELECT NOW();"

# Trigger Prisma Studio (DB GUI)
npm run db:studio

# Reset local DB (danger!)
npm run db:reset
```

## Contributing

We ❤️ contributions! Read our [CONTRIBUTING.md](./CONTRIBUTING.md) for:
- Branching strategy & commit conventions (Conventional Commits)
- Code style expectations (ESLint, Prettier, TypeScript strict mode)
- Testing requirements & coverage targets
- PR template and review workflow

## Support

- **Documentation**: Start with [`backend/README.md`](./backend/README.md) and [`frontend/README.md`](./frontend/README.md)
- **Issues**: File bugs and feature requests via [GitHub Issues](https://github.com/your-org/aurora-platform/issues)
- **Security**: Report vulnerabilities to security@yourcompany.com
- **Team Chat**: Slack `#aurora-core`

---

**Last Updated:** 2025-10-28  
**Version:** 1.0.0
