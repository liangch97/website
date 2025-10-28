# Aurora Platform – Backend Service

This directory houses the Aurora Platform backend: a TypeScript-based Express API powered by Prisma ORM and PostgreSQL. The service exposes a RESTful interface, handles authentication/authorization, delivers real-time updates, and orchestrates background jobs and integrations.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database](#database)
- [Authentication & Authorization](#authentication--authorization)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Tooling & Scripts](#tooling--scripts)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Further Reading](#further-reading)

## Overview

Aurora Backend is responsible for:

- Serving a versioned REST API (`/api/v1/...`)
- Managing user identities and sessions (JWT + refresh tokens)
- Enforcing RBAC policies for Admin/Manager/Contributor/Viewer roles
- Persisting data in PostgreSQL via Prisma ORM
- Handling file uploads (local & S3)
- Dispatching transactional emails (SMTP)
- Publishing events to Redis/BullMQ for background processing
- Generating OpenAPI documentation

## Architecture

```
┌─────────────┐       ┌─────────────┐       ┌──────────────┐
│  Express    │◀────▶│  Services    │◀────▶│  Prisma ORM   │
│  Controllers│       │  (Domain)   │       │  + PostgreSQL │
└─────────────┘       └─────────────┘       └──────────────┘
        │                     │                       │
        ▼                     │                       ▼
┌─────────────┐       ┌─────────────┐       ┌──────────────┐
│  Middleware │       │  Providers  │       │  Redis Cache  │
│  (Auth,     │       │  (Email,    │       │  & BullMQ     │
│  Validation)│       │  Files, etc)│       │  Workers      │
└─────────────┘       └─────────────┘       └──────────────┘
```

- **Routing**: Express Router grouped by modules (auth, users, projects, etc.)
- **Services**: Encapsulate business logic, reusable across controllers & jobs
- **Repositories**: Thin Prisma wrappers for complex queries
- **DTOs/Validators**: Zod schemas guarantee runtime validation and typed inference
- **Error Handling**: Centralized middleware returning consistent JSON payloads

## Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma        # Database schema definition
│   ├── migrations/          # Generated migration SQL files
│   └── seed.ts              # Seed data loader
├── src/
│   ├── app.ts               # Express app bootstrap
│   ├── server.ts            # HTTP server entrypoint
│   ├── config/              # Config loaders & constants
│   ├── lib/                 # Prisma client, logger, email provider, etc.
│   ├── modules/             # Feature modules (auth, users, projects, ...)
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.routes.ts
│   │   │   └── auth.validator.ts
│   │   ├── users/
│   │   └── ...
│   ├── middlewares/         # Error handler, auth guard, validation, rate-limit
│   ├── jobs/                # BullMQ jobs & processors
│   ├── utils/               # Helpers (date, string, crypto)
│   └── types/               # Shared TypeScript types
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── fixtures/
│   └── setup.ts
├── Dockerfile               # Production Docker build (multi-stage)
├── Dockerfile.dev           # Development Docker build
├── package.json             # npm scripts & dependencies
├── tsconfig.json            # TypeScript compiler options
├── jest.config.ts           # Jest configuration
├── .env.example             # Environment variable template
└── README.md                # This document
```

## Tech Stack

- **Runtime**: Node.js 18 + TypeScript 5 (ES2022 target)
- **Framework**: Express 5 (Async router, typed controllers)
- **Database**: PostgreSQL 14
- **ORM**: Prisma 5
- **Caching & Queues**: Redis 7 + BullMQ
- **Auth**: JWT (access + refresh), bcrypt (password hashing)
- **Validation**: Zod
- **Testing**: Jest, Supertest, Vitest (unit support)
- **Documentation**: Swagger/OpenAPI via `@fastify/swagger` generator
- **Logging**: Pino with pretty transport (dev) & JSON (prod)

## Getting Started

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Update values in `.env` with your local credentials (see [Environment Variables](#environment-variables)).

### 3. Run Database Migrations

```bash
npm run db:migrate
```

### 4. Seed Sample Data (optional)

```bash
npm run db:seed
```

### 5. Start the Development Server

```bash
npm run dev
```

API available at `http://localhost:8000`, Swagger UI at `http://localhost:8000/docs`.

### Docker-based Setup

```bash
# From repository root
docker compose up backend
```

This spins up Postgres, Redis, and the API with hot reload.

## Environment Variables

Create `.env` from `.env.example`. Key variables:

```env
# Application
NODE_ENV=development
PORT=8000
API_PREFIX=/api/v1
CORS_ORIGIN=http://localhost:3000

# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/aurora_dev

# Authentication
JWT_SECRET=replace-with-32-char-secret
JWT_EXPIRATION=15m
REFRESH_TOKEN_SECRET=replace-with-32-char-secret
REFRESH_TOKEN_EXPIRATION=30d
BCRYPT_ROUNDS=12

# Email (SMTP)
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=...
SMTP_PASSWORD=...
EMAIL_FROM="Aurora" <noreply@aurora.dev>

# File Storage
UPLOAD_DRIVER=local         # local, s3
UPLOAD_DIR=./uploads
AWS_REGION=us-east-1
AWS_S3_BUCKET=aurora-dev
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...

# Redis / Queue
REDIS_URL=redis://localhost:6379
QUEUE_NAME=aurora-jobs

# Monitoring
SENTRY_DSN=
LOG_LEVEL=debug
```

For production, duplicate the file as `.env.production` with hardened values (strong secrets, production database URL, etc.).

## Database

- **Schema** defined in `prisma/schema.prisma`
- **Migrations** live in `prisma/migrations`
- **Seeds** created in `prisma/seed.ts`

Common commands:

```bash
npm run db:migrate         # Apply pending migrations
npm run db:migrate:dev     # Create & apply migration (development)
npm run db:generate        # Regenerate Prisma client
npm run db:studio          # Launch Prisma Studio GUI
npm run db:seed            # Populate sample data
npm run db:reset           # Drop + recreate database (dev only)
```

## Authentication & Authorization

- Uses **JWT access tokens** (15 min default) + **refresh tokens** (30 days)
- Refresh tokens stored in DB for rotation/revocation
- Passwords hashed using bcrypt with configurable rounds
- OAuth providers (Google, GitHub) can be enabled by setting `GOOGLE_*` / `GITHUB_*` env vars
- Role-based middleware ensures route protection (`admin`, `manager`, `contributor`, `viewer`)

Example controller guard:

```typescript
router.get(
  '/projects',
  authenticate,
  authorize(['admin', 'manager']),
  projectController.list
);
```

## API Endpoints

Base URL: `http://localhost:8000/api/v1`

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Create an account | Public |
| POST | `/auth/login` | Obtain access/refresh tokens | Public |
| POST | `/auth/refresh` | Rotate access token | Refresh token |
| POST | `/auth/logout` | Revoke refresh token | Auth |
| GET  | `/users/me` | Current user profile | Auth |
| PATCH | `/users/me` | Update profile | Auth |
| GET  | `/users` | List users | Admin |
| POST | `/projects` | Create project | Manager+ |
| GET  | `/projects/:id` | Fetch project | Auth |
| POST | `/projects/:id/tasks` | Create task | Contributor+ |
| POST | `/files` | Upload file | Auth |
| GET  | `/reports/export` | Generate CSV report | Manager+ |

Detailed schemas and examples are published via Swagger (`/docs`) and Redoc (`/redoc`). Run `npm run docs:openapi` to regenerate the OpenAPI spec.

## Testing

Testing uses Jest with project-specific setups.

```
tests/
├── unit/            # Service & utility tests
├── integration/     # API + database tests via Supertest
├── fixtures/        # Seed data & builders
└── setup.ts         # Global test hooks (DB init/cleanup)
```

Commands:

```bash
npm run test              # Run full test suite
npm run test:watch        # Watch mode
npm run test:coverage     # Generate coverage report
npm run test:integration  # Only integration tests
npm run test:unit         # Only unit tests
```

Test database configuration lives in `.env.test` (copy from `.env.example` and adjust to use `aurora_test`). Tests automatically apply migrations and clean data between runs.

Coverage thresholds (configured in `jest.config.ts`):

- Statements: 80%
- Branches: 75%
- Functions: 80%
- Lines: 80%

## Tooling & Scripts

Useful npm scripts defined in `package.json`:

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with ts-node + nodemon |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Launch compiled server (`node dist/server.js`) |
| `npm run lint` | ESLint checks (Airbnb + custom rules) |
| `npm run lint:fix` | ESLint with `--fix` |
| `npm run typecheck` | tsc `--noEmit` |
| `npm run docs:openapi` | Generate OpenAPI documentation |
| `npm run docs:serve` | Serve static docs with Redocly |
| `npm run precommit` | Hook aggregator (lint + typecheck + tests) |

## Deployment

Refer to [../../DEPLOYMENT.md](../DEPLOYMENT.md) for full instructions. Quick summary:

- **Docker**: Build with `docker build -t aurora-backend .`
- **Railway**: Root dir `backend`, build `npm install && npm run build`, start `npm start`
- **Render**: Same as Railway (deploy on push)
- **Heroku**: Provision Postgres addon, set env vars, `git push heroku main`
- **AWS/GCP**: Deploy container image to ECS/Cloud Run; run `npm run db:migrate` on deploy

### Production Runtime Flags

- `NODE_ENV=production`
- `LOG_LEVEL=info`
- `PORT=8080` (adapt to platform requirements)
- Ensure `DATABASE_URL`, `JWT_SECRET`, SMTP credentials, and S3 credentials are set

## Troubleshooting

| Issue | Diagnosis | Fix |
|-------|-----------|-----|
| `Error: P1001` | Prisma cannot reach Postgres | Verify DB URL/credentials. If using Docker: `docker compose ps db`. |
| `JWT invalid signature` | Env secrets mismatch | Re-sync `.env` across services; regenerate tokens after secret change. |
| `CORS error` | Missing origin | Update `CORS_ORIGIN` and restart server. |
| `ECONNREFUSED redis` | Redis not running | Start Redis locally (`docker compose up redis`) or disable queue features via config. |
| `Cannot find module` | tsconfig paths misconfigured | Run `npm run build` to validate; check `tsconfig.json` `baseUrl` & `paths`. |

### Debug Tips
- Enable verbose logging: `LOG_LEVEL=debug npm run dev`
- Inspect Prisma queries: `DEBUG=prisma:query npm run dev`
- Open Prisma Studio: `npm run db:studio`
- Reset dev DB: `npm run db:reset`

## Further Reading

- [Root README](../README.md)
- [Frontend README](../frontend/README.md)
- [Deployment Guide](../DEPLOYMENT.md)
- [Contributing Guide](../CONTRIBUTING.md)
- [Prisma Docs](https://www.prisma.io/docs)
- [Express Docs](https://expressjs.com/)
- [BullMQ Docs](https://docs.bullmq.io/)

---

**Last Updated:** 2025-10-28
