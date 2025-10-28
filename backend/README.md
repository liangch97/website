# Backend API Service

Node.js/Express backend service for the Aurora platform with PostgreSQL, Redis, JWT authentication, and comprehensive API endpoints.

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Database](#database)
- [API Endpoints](#api-endpoints)
- [Authentication](#authentication)
- [File Storage](#file-storage)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## 🛠️ Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL (v14+)
- **ORM**: Prisma / TypeORM
- **Cache**: Redis
- **Authentication**: JWT (JSON Web Tokens)
- **Email**: Resend / Postmark
- **File Storage**: Local / AWS S3 / Cloudflare R2
- **Validation**: Zod / Joi
- **Testing**: Jest / Vitest
- **Documentation**: Swagger/OpenAPI

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher
- pnpm v8 or higher
- PostgreSQL v14 or higher
- Redis v6 or higher
- Docker (optional, for local infrastructure)

### Installation

From the project root:

```bash
# Install dependencies
pnpm install

# Navigate to backend
cd backend

# Copy environment variables
cp .env.example .env
# Edit .env with your configuration
```

### Running Locally

```bash
# Start infrastructure (from project root)
pnpm docker:up

# Run migrations
pnpm db:migrate

# Seed database (optional)
pnpm db:seed

# Start development server
pnpm dev:backend
```

The API will be available at http://localhost:4000

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/              # Configuration files
│   │   ├── database.ts      # Database configuration
│   │   ├── redis.ts         # Redis configuration
│   │   └── env.ts           # Environment validation
│   ├── controllers/         # Route controllers
│   │   ├── auth.controller.ts
│   │   ├── users.controller.ts
│   │   └── files.controller.ts
│   ├── middleware/          # Express middleware
│   │   ├── auth.ts          # Authentication middleware
│   │   ├── errorHandler.ts # Error handling
│   │   ├── validation.ts    # Request validation
│   │   └── rateLimiter.ts   # Rate limiting
│   ├── models/              # Database models
│   │   ├── User.ts
│   │   ├── File.ts
│   │   └── Session.ts
│   ├── routes/              # API route definitions
│   │   ├── auth.routes.ts
│   │   ├── users.routes.ts
│   │   ├── files.routes.ts
│   │   └── index.ts
│   ├── services/            # Business logic
│   │   ├── auth.service.ts
│   │   ├── user.service.ts
│   │   ├── email.service.ts
│   │   └── storage.service.ts
│   ├── utils/               # Utility functions
│   │   ├── logger.ts        # Logging utility
│   │   ├── crypto.ts        # Encryption helpers
│   │   └── validators.ts    # Validation schemas
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   ├── app.ts               # Express app setup
│   └── index.ts             # Entry point
├── tests/                   # Test files
│   ├── unit/               # Unit tests
│   ├── integration/        # Integration tests
│   └── fixtures/           # Test data
├── migrations/             # Database migrations
├── seeds/                  # Database seed files
├── docs/                   # Documentation
│   └── api/               # API documentation
├── .env.example           # Example environment variables
├── .eslintrc.json         # ESLint configuration
├── .prettierrc            # Prettier configuration
├── jest.config.js         # Jest configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Package dependencies
├── Dockerfile             # Docker configuration
└── README.md              # This file
```

## ⚙️ Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

#### Required Variables

```env
NODE_ENV=development
PORT=4000
BASE_URL=http://localhost:4000

# Database
DATABASE_URL=postgres://user:password@localhost:5432/aurora

# Redis
REDIS_URL=redis://localhost:6379

# JWT
JWT_SECRET=your-secret-key-min-32-chars
JWT_EXPIRES_IN=1h
REFRESH_TOKEN_SECRET=your-refresh-secret-key
REFRESH_TOKEN_EXPIRES_IN=7d
```

#### Optional Variables

```env
# Storage
STORAGE_DRIVER=local
STORAGE_BUCKET=aurora-dev
STORAGE_ENDPOINT=http://localhost:4566
STORAGE_ACCESS_KEY_ID=
STORAGE_SECRET_ACCESS_KEY=

# Email
EMAIL_FROM=noreply@example.com
RESEND_API_KEY=

# Monitoring
SENTRY_DSN=
LOG_LEVEL=info
```

See `.env.example` for complete list and descriptions.

## 🗄️ Database

### Prisma (If Using Prisma)

```bash
# Generate Prisma client
pnpm prisma generate

# Create migration
pnpm prisma migrate dev --name migration_name

# Run migrations
pnpm db:migrate

# Open Prisma Studio
pnpm prisma studio

# Seed database
pnpm db:seed

# Reset database (development only)
pnpm prisma migrate reset
```

### TypeORM (If Using TypeORM)

```bash
# Generate migration
pnpm typeorm migration:generate -n MigrationName

# Run migrations
pnpm typeorm migration:run

# Revert migration
pnpm typeorm migration:revert

# Seed database
pnpm db:seed
```

### Database Schema

Key tables:
- `users` - User accounts and profiles
- `sessions` - User sessions and refresh tokens
- `files` - File metadata and references
- `password_resets` - Password reset tokens

## 🔌 API Endpoints

### Authentication

```http
POST   /api/auth/register          # Register new user
POST   /api/auth/login             # Login
POST   /api/auth/logout            # Logout
POST   /api/auth/refresh           # Refresh access token
POST   /api/auth/forgot-password   # Request password reset
POST   /api/auth/reset-password    # Reset password with token
GET    /api/auth/verify-email      # Verify email address
```

### Users

```http
GET    /api/users/me               # Get current user
PATCH  /api/users/me               # Update current user
DELETE /api/users/me               # Delete current user
GET    /api/users/:id              # Get user by ID (admin)
GET    /api/users                  # List all users (admin)
PATCH  /api/users/:id              # Update user (admin)
DELETE /api/users/:id              # Delete user (admin)
```

### Files

```http
POST   /api/files/upload           # Upload file
GET    /api/files                  # List user's files
GET    /api/files/:id              # Get file metadata
DELETE /api/files/:id              # Delete file
GET    /api/files/:id/download     # Download file
```

### Health & Info

```http
GET    /api/health                 # Health check
GET    /api/version                # API version info
GET    /api-docs                   # Swagger documentation
```

### Request/Response Examples

#### Register User

```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!",
    "name": "John Doe"
  }'
```

Response:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "123",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "USER"
    },
    "tokens": {
      "accessToken": "eyJhbGc...",
      "refreshToken": "eyJhbGc..."
    }
  }
}
```

#### Login

```bash
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "SecurePass123!"
  }'
```

#### Authenticated Request

```bash
curl -X GET http://localhost:4000/api/users/me \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication with a refresh token pattern.

### Authentication Flow

1. **Register/Login**: Client receives access token (short-lived, 1h) and refresh token (long-lived, 7d)
2. **API Requests**: Include access token in Authorization header: `Bearer <token>`
3. **Token Expiry**: When access token expires, use refresh token to get new tokens
4. **Logout**: Invalidate refresh token

### Protected Routes

Protected routes require a valid JWT in the Authorization header:

```javascript
Authorization: Bearer <access_token>
```

### User Roles

- **GUEST**: Limited access (public endpoints only)
- **USER**: Standard user access
- **ADMIN**: Full access to all endpoints

Role-based access is enforced via middleware.

## 📦 File Storage

The backend supports multiple storage drivers:

### Local Storage (Development)

Files stored in `uploads/` directory.

```env
STORAGE_DRIVER=local
STORAGE_PUBLIC_BASE_URL=http://localhost:4000/static/uploads
```

### AWS S3

```env
STORAGE_DRIVER=s3
STORAGE_BUCKET=your-bucket-name
STORAGE_REGION=us-east-1
STORAGE_ACCESS_KEY_ID=your-access-key
STORAGE_SECRET_ACCESS_KEY=your-secret-key
```

### Cloudflare R2

```env
STORAGE_DRIVER=r2
STORAGE_BUCKET=your-bucket-name
STORAGE_ENDPOINT=https://your-account.r2.cloudflarestorage.com
STORAGE_ACCESS_KEY_ID=your-access-key
STORAGE_SECRET_ACCESS_KEY=your-secret-key
```

### Upload Limits

- Max file size: 10MB (configurable)
- Allowed types: images, documents, videos (configurable)
- Files are validated and sanitized before storage

## 🧪 Testing

### Running Tests

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run specific test file
pnpm test auth.test.ts

# Run integration tests only
pnpm test:integration
```

### Test Structure

```
tests/
├── unit/                    # Unit tests
│   ├── services/
│   ├── utils/
│   └── middleware/
├── integration/             # Integration tests
│   ├── auth.test.ts
│   ├── users.test.ts
│   └── files.test.ts
└── fixtures/               # Test data
    └── users.json
```

### Writing Tests

```typescript
import request from 'supertest';
import app from '../src/app';

describe('POST /api/auth/login', () => {
  it('should login with valid credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      });

    expect(response.status).toBe(200);
    expect(response.body.data.tokens).toHaveProperty('accessToken');
  });

  it('should return 401 with invalid credentials', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@example.com',
        password: 'wrongpassword'
      });

    expect(response.status).toBe(401);
  });
});
```

### Test Database

Tests use a separate test database. Configure in `.env.test`:

```env
DATABASE_URL=postgres://user:password@localhost:5432/aurora_test
```

## 🚢 Deployment

### Docker Deployment

#### Build Image

```bash
docker build -t aurora-backend:latest .
```

#### Run Container

```bash
docker run -d \
  --name aurora-backend \
  -p 4000:4000 \
  --env-file .env \
  aurora-backend:latest
```

### Production Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use strong JWT secrets (min 32 characters)
- [ ] Configure production database
- [ ] Set up Redis instance
- [ ] Configure production email service
- [ ] Set up file storage (S3/R2)
- [ ] Enable rate limiting
- [ ] Configure CORS for frontend domain
- [ ] Set up SSL/TLS
- [ ] Configure monitoring (Sentry)
- [ ] Set up logging
- [ ] Run database migrations
- [ ] Test all endpoints
- [ ] Set up backups

### Environment-Specific Configs

#### Development
```env
NODE_ENV=development
LOG_LEVEL=debug
CORS_ORIGIN=http://localhost:3000
```

#### Production
```env
NODE_ENV=production
LOG_LEVEL=warn
CORS_ORIGIN=https://yourdomain.com
```

### Hosting Platforms

#### Render
1. Create new Web Service
2. Connect repository
3. Set build command: `pnpm install && pnpm build`
4. Set start command: `pnpm start`
5. Add environment variables
6. Deploy

#### Railway
1. Create new project
2. Add PostgreSQL and Redis services
3. Add backend service from repository
4. Configure environment variables
5. Deploy

#### AWS ECS/Fargate
1. Push Docker image to ECR
2. Create task definition
3. Configure service with ALB
4. Set environment variables
5. Deploy

#### DigitalOcean App Platform
1. Create new app from repository
2. Add managed PostgreSQL and Redis
3. Configure environment variables
4. Deploy

### Database Migration in Production

```bash
# Connect to production server
ssh user@your-server

# Navigate to app directory
cd /path/to/app

# Run migrations
pnpm db:migrate

# Or using Docker
docker exec aurora-backend pnpm db:migrate
```

## 🔍 Troubleshooting

### Database Connection Issues

**Problem**: Cannot connect to database

**Solutions**:
```bash
# Test connection
psql $DATABASE_URL

# Check PostgreSQL is running
docker ps | grep postgres

# Verify connection string format
# postgres://user:password@host:port/database
```

### Redis Connection Issues

**Problem**: Redis connection failed

**Solutions**:
```bash
# Test Redis
redis-cli -u $REDIS_URL ping

# Check Redis is running
docker ps | grep redis

# Restart Redis
docker restart redis
```

### Migration Errors

**Problem**: Migration fails or database schema mismatch

**Solutions**:
```bash
# Check migration status
pnpm prisma migrate status

# Reset database (development only!)
pnpm prisma migrate reset

# Generate Prisma client
pnpm prisma generate
```

### JWT Token Issues

**Problem**: "Invalid token" or "Token expired" errors

**Solutions**:
- Ensure JWT_SECRET is set and consistent
- Check token expiration times
- Verify token format: `Bearer <token>`
- Clear expired sessions from database

### File Upload Issues

**Problem**: File uploads fail

**Solutions**:
- Check file size limits
- Verify storage configuration
- Check permissions on upload directory (local storage)
- Verify S3/R2 credentials and bucket permissions

### Memory Issues

**Problem**: High memory usage or crashes

**Solutions**:
```bash
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=4096" pnpm start

# Monitor memory usage
docker stats aurora-backend
```

### Port Already in Use

```bash
# Find process using port 4000
lsof -ti:4000

# Kill process
kill -9 $(lsof -ti:4000)
```

### Enable Debug Logging

```env
LOG_LEVEL=debug
NODE_ENV=development
```

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [API Documentation](./docs/api/)

## 🛡️ Security Considerations

- All passwords are hashed with bcrypt
- JWT tokens are signed and verified
- CORS is configured for allowed origins
- Rate limiting prevents abuse
- Input validation on all endpoints
- SQL injection protection via ORM
- XSS protection via sanitization
- CSRF tokens for state-changing operations

---

For deployment guide, see [DEPLOYMENT.md](../docs/DEPLOYMENT.md)
