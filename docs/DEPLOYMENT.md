# Deployment Guide

Comprehensive deployment instructions for the Aurora platform covering backend services, frontend application, database provisioning, and infrastructure setup.

## 📋 Table of Contents

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Database Setup](#database-setup)
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Infrastructure as Code](#infrastructure-as-code)
- [CI/CD Pipeline](#cicd-pipeline)
- [Monitoring & Logging](#monitoring--logging)
- [Security Considerations](#security-considerations)
- [Troubleshooting](#troubleshooting)

## 🌐 Overview

The Aurora platform consists of:
- **Backend API**: Node.js/Express service
- **Frontend**: Next.js application
- **Database**: PostgreSQL
- **Cache**: Redis
- **Storage**: S3-compatible object storage
- **Email**: Transactional email service

### Architecture

```
┌─────────────┐      ┌─────────────┐
│   Frontend  │─────▶│   Backend   │
│   (Next.js) │      │  (Node.js)  │
└─────────────┘      └──────┬──────┘
                            │
                     ┌──────┴──────┐
                     │             │
                ┌────▼────┐   ┌────▼────┐
                │PostgreSQL│   │  Redis  │
                └─────────┘   └─────────┘
```

## 🔧 Prerequisites

### Required Accounts & Services

- [ ] Git hosting (GitHub, GitLab, Bitbucket)
- [ ] Hosting platform account (see options below)
- [ ] Domain name with DNS access
- [ ] SSL certificate or Let's Encrypt support

### Required Secrets

Generate secure values for:

```bash
# Generate JWT secrets (min 32 characters)
openssl rand -base64 32  # JWT_SECRET
openssl rand -base64 32  # REFRESH_TOKEN_SECRET

# Generate database password
openssl rand -base64 24
```

Store secrets securely:
- Use environment variables
- Never commit secrets to Git
- Use secret management services (AWS Secrets Manager, etc.)

## 🗄️ Database Setup

### PostgreSQL Provisioning

#### Option 1: Managed Database (Recommended)

**Render**
1. Go to [render.com](https://render.com)
2. Create new PostgreSQL database
3. Choose instance type (Starter: $7/month)
4. Copy connection string

**Railway**
1. Create new project at [railway.app](https://railway.app)
2. Add PostgreSQL service
3. Copy `DATABASE_URL` from environment variables

**DigitalOcean**
1. Create managed PostgreSQL cluster
2. Configure firewall rules
3. Copy connection details

**AWS RDS**
```bash
aws rds create-db-instance \
  --db-instance-identifier aurora-prod-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password <secure-password> \
  --allocated-storage 20
```

**Supabase**
1. Create project at [supabase.com](https://supabase.com)
2. Get connection string from settings
3. Use direct connection for migrations

#### Option 2: Self-Hosted

**Docker Compose**
```yaml
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: aurora
      POSTGRES_USER: aurora
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

**Direct Installation**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# Create database and user
sudo -u postgres psql
CREATE DATABASE aurora;
CREATE USER aurora WITH ENCRYPTED PASSWORD 'secure-password';
GRANT ALL PRIVILEGES ON DATABASE aurora TO aurora;
```

### Redis Provisioning

#### Managed Redis

**Upstash**
1. Sign up at [upstash.com](https://upstash.com)
2. Create Redis database
3. Copy connection string

**Redis Cloud**
1. Create database at [redis.com/cloud](https://redis.com/cloud)
2. Choose free tier or paid plan
3. Copy connection details

**AWS ElastiCache**
```bash
aws elasticache create-cache-cluster \
  --cache-cluster-id aurora-prod-redis \
  --engine redis \
  --cache-node-type cache.t3.micro \
  --num-cache-nodes 1
```

#### Self-Hosted Redis

```bash
# Docker
docker run -d \
  --name redis \
  -p 6379:6379 \
  -v redis_data:/data \
  redis:7-alpine redis-server --appendonly yes

# Direct installation
sudo apt install redis-server
sudo systemctl enable redis-server
sudo systemctl start redis-server
```

### Database Migrations

After provisioning database:

```bash
# Set DATABASE_URL
export DATABASE_URL="postgresql://user:password@host:5432/database"

# Run migrations
cd backend
pnpm db:migrate

# Verify
psql $DATABASE_URL -c "\dt"

# Seed database (optional)
pnpm db:seed
```

## 🔙 Backend Deployment

### Option 1: Render

**Setup**
1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect Git repository
4. Configure:
   ```
   Name: aurora-backend
   Environment: Node
   Region: Select nearest
   Branch: main
   Root Directory: backend
   Build Command: pnpm install && pnpm build
   Start Command: pnpm start
   ```

**Environment Variables**
Add in Render dashboard:
```env
NODE_ENV=production
PORT=4000
DATABASE_URL=<from-database>
REDIS_URL=<from-redis>
JWT_SECRET=<generated-secret>
REFRESH_TOKEN_SECRET=<generated-secret>
CORS_ORIGIN=https://your-frontend-domain.com
# ... other variables from backend/.env.example
```

**Custom Domain**
1. Add custom domain in Render
2. Point DNS CNAME to Render URL
3. SSL certificate auto-provisioned

### Option 2: Railway

**Setup**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
cd backend
railway init

# Add environment variables
railway variables set NODE_ENV=production
railway variables set DATABASE_URL=<connection-string>
# ... add all required variables

# Deploy
railway up
```

**Or use Web Dashboard:**
1. Create new project
2. Add service from GitHub repo
3. Set root directory to `backend`
4. Add environment variables
5. Deploy

### Option 3: Docker + VPS

**Dockerfile** (backend/Dockerfile):
```dockerfile
FROM node:18-alpine AS base

# Install pnpm
RUN npm install -g pnpm

WORKDIR /app

# Install dependencies
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Copy source
COPY . .

# Build
RUN pnpm build

# Production image
FROM node:18-alpine
RUN npm install -g pnpm

WORKDIR /app

COPY --from=base /app/package.json ./
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/dist ./dist

EXPOSE 4000

CMD ["pnpm", "start"]
```

**Deploy to VPS:**
```bash
# Build and push image
docker build -t aurora-backend:latest backend/
docker tag aurora-backend:latest your-registry/aurora-backend:latest
docker push your-registry/aurora-backend:latest

# On VPS
docker pull your-registry/aurora-backend:latest
docker run -d \
  --name aurora-backend \
  -p 4000:4000 \
  --env-file /path/to/.env \
  --restart unless-stopped \
  your-registry/aurora-backend:latest
```

**With Nginx reverse proxy:**
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

### Option 4: AWS ECS/Fargate

**Setup:**
1. Create ECR repository
2. Push Docker image
3. Create ECS cluster
4. Define task definition
5. Create service with ALB
6. Configure environment variables via AWS Secrets Manager

```bash
# Build and push to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com
docker build -t aurora-backend backend/
docker tag aurora-backend:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/aurora-backend:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/aurora-backend:latest
```

### Option 5: DigitalOcean App Platform

1. Create app from repository
2. Select backend directory
3. Add managed database
4. Add environment variables
5. Deploy

## 🎨 Frontend Deployment

### Option 1: Vercel (Recommended for Next.js)

**Setup via CLI:**
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy from frontend directory
cd frontend
vercel

# For production
vercel --prod
```

**Setup via Web:**
1. Go to [vercel.com](https://vercel.com)
2. Import Git repository
3. Configure:
   ```
   Framework Preset: Next.js
   Root Directory: frontend
   Build Command: pnpm build
   Output Directory: .next
   Install Command: pnpm install
   ```

**Environment Variables**
Add in Vercel dashboard:
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_WS_URL=wss://api.yourdomain.com
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NEXT_PUBLIC_ENABLE_ANALYTICS=true
# ... other variables from frontend/.env.example
```

**Custom Domain**
1. Add domain in Vercel settings
2. Configure DNS:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### Option 2: Netlify

**netlify.toml** (in frontend/):
```toml
[build]
  command = "pnpm build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"

[build.environment]
  NODE_VERSION = "18"

[[redirects]]
  from = "/api/*"
  to = "https://api.yourdomain.com/api/:splat"
  status = 200
```

**Deploy:**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd frontend
netlify deploy --prod
```

### Option 3: AWS Amplify

1. Go to AWS Amplify Console
2. Connect repository
3. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install -g pnpm
           - cd frontend
           - pnpm install
       build:
         commands:
           - pnpm build
     artifacts:
       baseDirectory: frontend/.next
       files:
         - '**/*'
     cache:
       paths:
         - frontend/node_modules/**/*
   ```

### Option 4: Docker + CDN

**Dockerfile** (frontend/Dockerfile):
```dockerfile
FROM node:18-alpine AS base
RUN npm install -g pnpm

WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
RUN pnpm build

FROM node:18-alpine
RUN npm install -g pnpm
WORKDIR /app

COPY --from=base /app/package.json ./
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/.next ./.next
COPY --from=base /app/public ./public
COPY --from=base /app/next.config.js ./

EXPOSE 3000
CMD ["pnpm", "start"]
```

**Deploy:**
```bash
docker build -t aurora-frontend:latest frontend/
docker run -d -p 3000:3000 --env-file frontend/.env aurora-frontend:latest
```

## 🏗️ Infrastructure as Code

### Docker Compose (Full Stack)

**docker-compose.yml**:
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: aurora
      POSTGRES_USER: aurora
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U aurora"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    ports:
      - "6379:6379"
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "4000:4000"
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://aurora:${DB_PASSWORD}@postgres:5432/aurora
      REDIS_URL: redis://redis:6379
      JWT_SECRET: ${JWT_SECRET}
      REFRESH_TOKEN_SECRET: ${REFRESH_TOKEN_SECRET}
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_healthy
    restart: unless-stopped

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://backend:4000
      NEXT_PUBLIC_WS_URL: ws://backend:4000
    depends_on:
      - backend
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend
    restart: unless-stopped

volumes:
  postgres_data:
  redis_data:
```

### Terraform (AWS)

Example AWS infrastructure:

```hcl
# main.tf
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# VPC and networking
module "vpc" {
  source = "terraform-aws-modules/vpc/aws"
  
  name = "aurora-vpc"
  cidr = "10.0.0.0/16"
  
  azs             = ["us-east-1a", "us-east-1b"]
  private_subnets = ["10.0.1.0/24", "10.0.2.0/24"]
  public_subnets  = ["10.0.101.0/24", "10.0.102.0/24"]
  
  enable_nat_gateway = true
}

# RDS PostgreSQL
resource "aws_db_instance" "postgres" {
  identifier           = "aurora-db"
  engine              = "postgres"
  engine_version      = "16"
  instance_class      = "db.t3.micro"
  allocated_storage   = 20
  storage_encrypted   = true
  
  db_name  = "aurora"
  username = "aurora"
  password = var.db_password
  
  vpc_security_group_ids = [aws_security_group.db.id]
  db_subnet_group_name   = aws_db_subnet_group.main.name
  
  skip_final_snapshot = false
  final_snapshot_identifier = "aurora-final-snapshot"
}

# ElastiCache Redis
resource "aws_elasticache_cluster" "redis" {
  cluster_id           = "aurora-redis"
  engine               = "redis"
  node_type            = "cache.t3.micro"
  num_cache_nodes      = 1
  parameter_group_name = "default.redis7"
  port                 = 6379
  
  subnet_group_name    = aws_elasticache_subnet_group.main.name
  security_group_ids   = [aws_security_group.redis.id]
}

# ECS Cluster
resource "aws_ecs_cluster" "main" {
  name = "aurora-cluster"
}

# Backend service
resource "aws_ecs_service" "backend" {
  name            = "aurora-backend"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.backend.arn
  desired_count   = 2
  
  load_balancer {
    target_group_arn = aws_lb_target_group.backend.arn
    container_name   = "backend"
    container_port   = 4000
  }
}
```

## 🔄 CI/CD Pipeline

### GitHub Actions

**.github/workflows/deploy.yml**:
```yaml
name: Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install pnpm
        run: npm install -g pnpm
      
      - name: Install dependencies
        run: pnpm install
      
      - name: Run tests
        run: pnpm test
      
      - name: Run linting
        run: pnpm lint
      
      - name: Type check
        run: pnpm typecheck

  deploy-backend:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Render
        uses: johnbeynon/render-deploy-action@v0.0.8
        with:
          service-id: ${{ secrets.RENDER_SERVICE_ID }}
          api-key: ${{ secrets.RENDER_API_KEY }}

  deploy-frontend:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
          working-directory: frontend
```

### GitLab CI

**.gitlab-ci.yml**:
```yaml
stages:
  - test
  - build
  - deploy

variables:
  NODE_VERSION: "18"

test:
  stage: test
  image: node:18
  script:
    - npm install -g pnpm
    - pnpm install
    - pnpm test
    - pnpm lint
    - pnpm typecheck

build:backend:
  stage: build
  image: docker:latest
  services:
    - docker:dind
  script:
    - docker build -t $CI_REGISTRY_IMAGE/backend:$CI_COMMIT_SHA backend/
    - docker push $CI_REGISTRY_IMAGE/backend:$CI_COMMIT_SHA

deploy:production:
  stage: deploy
  only:
    - main
  script:
    - echo "Deploy to production"
    # Add deployment commands
```

## 📊 Monitoring & Logging

### Application Monitoring

**Sentry Integration**:
```typescript
// backend/src/index.ts
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});

// frontend/src/app/layout.tsx
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

### Logging

**Backend Logging**:
```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple(),
  }));
}
```

### Health Checks

**Backend health endpoint**:
```typescript
app.get('/api/health', async (req, res) => {
  try {
    await db.raw('SELECT 1');
    await redis.ping();
    
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      services: {
        database: 'up',
        redis: 'up',
      },
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      error: error.message,
    });
  }
});
```

## 🔒 Security Considerations

### Environment Security

- Never commit secrets to Git
- Use environment variables for all sensitive data
- Rotate secrets regularly
- Use secret management services (AWS Secrets Manager, etc.)

### Network Security

- Enable HTTPS/TLS for all services
- Configure CORS properly:
  ```typescript
  app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }));
  ```
- Use firewall rules to restrict database access
- Enable DDoS protection (Cloudflare, AWS Shield)

### Application Security

- Rate limiting:
  ```typescript
  import rateLimit from 'express-rate-limit';
  
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  });
  
  app.use('/api/', limiter);
  ```
- Input validation
- SQL injection protection (use ORM)
- XSS protection (sanitize inputs)
- CSRF tokens

### Database Security

- Use strong passwords
- Enable SSL connections
- Regular backups
- Restrict network access
- Implement read replicas for scalability

## 🔧 Troubleshooting

### Deployment Failures

**Build errors**:
```bash
# Clear cache and rebuild
rm -rf node_modules .next dist
pnpm install
pnpm build
```

**Environment variable issues**:
- Verify all required variables are set
- Check variable names (typos)
- Ensure secrets are properly escaped

**Database connection failures**:
- Verify connection string format
- Check firewall rules
- Test connection manually:
  ```bash
  psql $DATABASE_URL -c "SELECT 1"
  ```

### Performance Issues

**Slow API responses**:
- Enable database query logging
- Add database indexes
- Implement caching
- Use connection pooling

**High memory usage**:
- Increase container memory limits
- Optimize queries
- Implement pagination
- Use streaming for large responses

### SSL/TLS Issues

**Certificate errors**:
- Verify certificate installation
- Check certificate expiration
- Ensure correct domain configuration
- Test with: `curl -v https://yourdomain.com`

## 📝 Post-Deployment Checklist

- [ ] Verify all services are running
- [ ] Test all API endpoints
- [ ] Verify frontend loads correctly
- [ ] Test authentication flow
- [ ] Check database migrations
- [ ] Verify SSL certificates
- [ ] Test file uploads
- [ ] Check email sending
- [ ] Monitor logs for errors
- [ ] Set up monitoring alerts
- [ ] Configure backups
- [ ] Test disaster recovery
- [ ] Document any manual steps
- [ ] Update DNS records
- [ ] Notify team of deployment

---

For additional help, see:
- [Backend README](../backend/README.md)
- [Frontend README](../frontend/README.md)
- [Testing Guide](./TESTING.md)
