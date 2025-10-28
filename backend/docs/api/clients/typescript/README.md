# TypeScript Client SDK

This directory contains generated TypeScript SDK for consuming the Aurora Platform API.

## Generation

The client SDK is auto-generated from the OpenAPI specification:

```bash
# Generate OpenAPI spec from backend code
pnpm --filter ./backend... run docs

# Generate TypeScript SDK from OpenAPI spec
pnpm --filter ./backend... run sdk:generate
```

## Usage

```typescript
import { AuroraClient } from '@aurora/api-client';

const client = new AuroraClient({
  baseURL: 'http://localhost:4000/api/v1',
  accessToken: 'your-jwt-token',
});

// Authenticate
const { tokens, user } = await client.auth.login({
  email: 'user@example.com',
  password: 'Password123!',
});

// Fetch user profile
const profile = await client.users.me();

// List projects
const projects = await client.projects.list({
  page: 1,
  pageSize: 25,
});
```

## Installation

```bash
npm install @aurora/api-client
```

## Documentation

- [API Reference](../README.md)
- [OpenAPI Spec](../openapi.json)
- [Backend README](../../../README.md)

---

**Note**: This is a placeholder. Run `pnpm --filter ./backend... run sdk:generate` once the backend implements the OpenAPI generation script.
