# Testing Strategy

Comprehensive testing guide for the Aurora platform. Use this document to understand the testing philosophy, tooling, and commands for running automated tests across the backend and frontend applications.

## 📋 Table of Contents

- [Testing Philosophy](#testing-philosophy)
- [Overview](#overview)
- [Backend Testing](#backend-testing)
- [Frontend Testing](#frontend-testing)
- [End-to-End (E2E) Testing](#end-to-end-e2e-testing)
- [Test Data & Fixtures](#test-data--fixtures)
- [Continuous Integration](#continuous-integration)
- [Writing Tests](#writing-tests)
- [Code Coverage](#code-coverage)
- [Troubleshooting](#troubleshooting)

## 🧠 Testing Philosophy

1. **Confidence**: Tests should provide confidence that features work as expected and regressions are caught early.
2. **Fast Feedback**: Keep tests fast to encourage frequent runs during development.
3. **Maintainability**: Tests should be easy to read, write, and maintain.
4. **Realistic Scenarios**: Focus on testing real user flows and system behavior.
5. **Independent**: Tests should be isolated and not depend on each other.
6. **Deterministic**: Tests should produce consistent results regardless of environment.

## 🔍 Overview

| Type         | Backend Tools              | Frontend Tools                 | Purpose                                      |
|--------------|----------------------------|--------------------------------|----------------------------------------------|
| Unit Tests   | Jest / Vitest              | Jest + React Testing Library   | Test individual functions/components         |
| Integration  | Jest + Supertest           | React Testing Library          | Test API endpoints and data interactions     |
| Contract     | Pact / Schemathesis        | MSW                            | Ensure frontend-backend contracts match      |
| E2E          | Playwright / Cypress       | Playwright / Cypress           | Test full user flows from UI to database     |
| Performance  | k6 / Artillery             | Lighthouse                     | Measure performance under load               |
| Accessibility| axe-core                   | axe-core, Lighthouse           | Ensure accessibility compliance              |

## 🧱 Backend Testing

### Tooling

- **Test Runner**: Jest or Vitest
- **HTTP Testing**: Supertest
- **Database**: Prisma Test Environment / Dockerized Postgres
- **Mocking**: jest-mock-extended / nock
- **Coverage**: istanbul / c8

### Commands

```bash
# Run all backend tests
pnpm --filter ./backend... run test

# Watch mode
pnpm --filter ./backend... run test:watch

# Run specific test file
pnpm --filter ./backend... run test -- tests/auth/login.test.ts

# Run integration tests only
pnpm --filter ./backend... run test:integration

# Generate coverage report
pnpm --filter ./backend... run test:coverage
```

### Test Structure

```
backend/tests/
├── unit/
│   ├── services/
│   ├── middleware/
│   ├── utils/
│   └── validators/
├── integration/
│   ├── auth.test.ts
│   ├── users.test.ts
│   ├── projects.test.ts
│   └── tasks.test.ts
├── contract/
│   └── openapi.test.ts
└── fixtures/
    ├── users.json
    ├── projects.json
    └── tokens.json
```

### Best Practices

- Use a dedicated test database (`DATABASE_URL` pointing to `_test` schema)
- Wrap each test with transaction rollback or use `prisma migrate reset`
- Mock external services (email, storage) using `nock`
- Use factories to create consistent test data
- Avoid hitting real APIs in tests

### Example Unit Test

```typescript
import { hashPassword, comparePassword } from '../../src/services/auth.service';

describe('Auth Service - Passwords', () => {
  it('hashes and verifies passwords', async () => {
    const password = 'SecurePass123!';
    const hash = await hashPassword(password);

    expect(hash).not.toBe(password);
    expect(await comparePassword(password, hash)).toBe(true);
  });

  it('rejects invalid passwords', async () => {
    const password = 'SecurePass123!';
    const hash = await hashPassword(password);

    expect(await comparePassword('wrongpassword', hash)).toBe(false);
  });
});
```

### Example Integration Test

```typescript
import request from 'supertest';
import app from '../../src/app';

describe('POST /api/v1/auth/login', () => {
  it('returns tokens for valid credentials', async () => {
    const response = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'user@example.com', password: 'Password123!' });

    expect(response.status).toBe(200);
    expect(response.body.data.tokens).toHaveProperty('accessToken');
  });
});
```

## 🎨 Frontend Testing

### Tooling

- **Test Runner**: Jest
- **Component Testing**: React Testing Library
- **Mocking**: `@testing-library/jest-dom`, `msw`
- **E2E**: Playwright or Cypress
- **Visual Regression**: Chromatic / Percy (optional)

### Commands

```bash
# Run all frontend tests
pnpm --filter ./frontend... run test

# Watch mode
pnpm --filter ./frontend... run test:watch

# Specific test file
pnpm --filter ./frontend... run test -- src/components/ui/button.test.tsx

# Run linting and type checks before commit
pnpm --filter ./frontend... run lint
pnpm --filter ./frontend... run typecheck
```

### Test Structure

```
frontend/tests/
├── unit/
│   ├── components/
│   ├── hooks/
│   ├── utils/
│   └── services/
├── integration/
│   ├── auth-flow.test.tsx
│   ├── dashboard.test.tsx
│   └── projects.test.tsx
├── e2e/
│   ├── auth.spec.ts
│   ├── projects.spec.ts
│   └── settings.spec.ts
└── fixtures/
    ├── handlers.ts
    ├── responses/
    └── state/
```

### Example Component Test

```typescript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LoginForm } from '@/components/auth/LoginForm';

describe('LoginForm', () => {
  it('submits email and password', async () => {
    const onSubmit = jest.fn();
    render(<LoginForm onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText(/email/i), 'user@example.com');
    await userEvent.type(screen.getByLabelText(/password/i), 'Password123!');
    await userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(onSubmit).toHaveBeenCalledWith({
      email: 'user@example.com',
      password: 'Password123!',
    });
  });
});
```

### Mock Service Worker (MSW)

Use `msw` to mock API requests in tests:

```typescript
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.post('http://localhost:4000/api/v1/auth/login', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json({
        data: {
          user: { id: '1', name: 'Test User' },
          tokens: { accessToken: 'token', refreshToken: 'refresh' }
        }
      })
    );
  })
);
```

## 🌐 End-to-End (E2E) Testing

### Tooling Options

#### Playwright (Recommended)

```bash
# Install dependencies
pnpm dlx create-playwright@latest --typescript

# Run tests
pnpm --filter ./frontend... run test:e2e

# Run with UI
pnpm --filter ./frontend... run test:e2e:ui
```

Example test:
```typescript
import { test, expect } from '@playwright/test';

test('user can login and view dashboard', async ({ page }) => {
  await page.goto('http://localhost:3000/login');

  await page.fill('input[name="email"]', 'user@example.com');
  await page.fill('input[name="password"]', 'Password123!');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('http://localhost:3000/dashboard');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Dashboard');
});
```

#### Cypress

```bash
# Run Cypress (development)
pnpm --filter ./frontend... run cypress:open

# Run Cypress (CI)
pnpm --filter ./frontend... run cypress:run
```

## 📦 Test Data & Fixtures

### Backend Factories

```typescript
// tests/factories/user.factory.ts
import { faker } from '@faker-js/faker';

export function createUserFactory(overrides = {}) {
  return {
    email: faker.internet.email(),
    name: faker.person.fullName(),
    role: 'USER',
    password: 'Password123!',
    ...overrides,
  };
}
```

### Frontend Fixtures

```typescript
// tests/fixtures/users.ts
export const mockUser = {
  id: 'user_1',
  email: 'user@example.com',
  name: 'Sample User',
  role: 'USER',
};
```

### Database Seeding for Tests

```bash
# Reset test database
pnpm --filter ./backend... run db:test:reset

# Seed test data
pnpm --filter ./backend... run db:test:seed
```

## 🔄 Continuous Integration

### GitHub Actions

Test workflow snippet:
```yaml
name: CI

on:
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    services:
      postgres:
        image: postgres:16-alpine
        ports:
          - 5432:5432
        env:
          POSTGRES_DB: aurora_test
          POSTGRES_USER: postgres
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd "pg_isready -U postgres" \
          --health-interval 10s \
          --health-timeout 5s \
          --health-retries 5

    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install pnpm
        run: npm install -g pnpm

      - name: Install dependencies
        run: pnpm install

      - name: Run backend tests
        run: pnpm --filter ./backend... run test
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/aurora_test

      - name: Run frontend tests
        run: pnpm --filter ./frontend... run test

      - name: Run linting
        run: pnpm lint

      - name: Type check
        run: pnpm typecheck
```

## 📈 Code Coverage

### Generating Coverage

```bash
# Backend coverage
pnpm --filter ./backend... run test:coverage

# Frontend coverage
pnpm --filter ./frontend... run test:coverage
```

### Coverage Thresholds

Add to `jest.config.js`:
```javascript
module.exports = {
  collectCoverage: true,
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 85,
      lines: 85,
      statements: 85,
    },
  },
};
```

### Coverage Reports

- HTML reports generated in `coverage/`
- LCOV reports for CI integration
- Upload to Codecov:
```bash
npx codecov -t $CODECOV_TOKEN -f coverage/lcov.info
```

## 🧠 Writing Tests

### Guidelines

- Test public API, not implementation details
- Use descriptive test names (`it('returns correct status when ...')`)
- Arrange-Act-Assert pattern
- Keep tests small and focused
- Mock network requests and external services
- Clean up resources after tests

### Common Patterns

**Arrange-Act-Assert**:
```typescript
it('should send welcome email', async () => {
  // Arrange
  const user = await createTestUser();

  // Act
  const response = await request(app)
    .post('/api/v1/users/invite')
    .send({ email: user.email });

  // Assert
  expect(response.status).toBe(201);
  expect(mockEmailService.send).toHaveBeenCalledWith(...);
});
```

**Parameterized tests**:
```typescript
it.each([
  ['admin@example.com', 'ADMIN'],
  ['manager@example.com', 'MANAGER'],
])('assigns role for %s', async (email, role) => {
  const response = await request(app)
    .post('/api/v1/users/assign-role')
    .send({ email, role });

  expect(response.status).toBe(200);
  expect(response.body.data.role).toBe(role);
});
```

## 🛠️ Troubleshooting

### Common Issues

#### Tests Failing in CI but Passing Locally

- Ensure environment variables are set in CI
- Verify database migrations run in CI
- Check for timeouts: increase Jest timeout `jest.setTimeout(30000)`
- Avoid relying on system locale/timezone

#### Database Connection Errors

- Use separate test database
- Reset database between tests
- Wrap tests in transactions
- Close database connections after tests:
  ```typescript
  afterAll(async () => {
    await prisma.$disconnect();
  });
  ```

#### Memory Leaks / Jest Exceeded Timeout

- Use `--runInBand` for integration tests
- Clean up resources (`server.close()`)
- Mock timers: `jest.useFakeTimers()`

#### E2E Test Flakiness

- Use `await expect(...).toBeVisible()` instead of arbitrary waits
- Run tests in headless mode for CI
- Take screenshots on failure
- Record videos for debugging

#### Frontend Snapshot Tests

- Avoid large snapshots
- Update snapshots deliberately (`pnpm test -u`)
- Prefer DOM queries over snapshot testing when possible

## ✅ Pre-Commit Checklist

Before submitting a PR:

- [ ] `pnpm lint`
- [ ] `pnpm typecheck`
- [ ] `pnpm test`
- [ ] Update `docs/TESTING.md` if testing strategy changed
- [ ] Ensure coverage thresholds met

---

For more information:
- [Backend README](../backend/README.md)
- [Frontend README](../frontend/README.md)
- [Deployment Guide](./DEPLOYMENT.md)
- [API Reference](../backend/docs/api/README.md)
