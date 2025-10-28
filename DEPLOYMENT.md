# Deployment Guide

This guide provides comprehensive instructions for deploying the application to various platforms and environments.

## Table of Contents

- [Overview](#overview)
- [Pre-Deployment Checklist](#pre-deployment-checklist)
- [Environment Configuration](#environment-configuration)
- [Database Provisioning](#database-provisioning)
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Docker Deployment](#docker-deployment)
- [CI/CD Setup](#cicd-setup)
- [Monitoring & Logging](#monitoring--logging)
- [Post-Deployment](#post-deployment)
- [Rollback Procedures](#rollback-procedures)
- [Troubleshooting](#troubleshooting)

## Overview

The application consists of:
- **Backend**: RESTful API service
- **Frontend**: Modern web application
- **Database**: PostgreSQL
- **Cache** (optional): Redis

### Deployment Architecture

```
┌─────────────┐      ┌──────────────┐      ┌──────────────┐
│   Frontend  │─────▶│   Backend    │─────▶│   Database   │
│  (Vercel)   │      │  (Railway)   │      │ (PostgreSQL) │
└─────────────┘      └──────────────┘      └──────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │    Redis     │
                     │  (Optional)  │
                     └──────────────┘
```

## Pre-Deployment Checklist

Before deploying, ensure you have:

### Code Quality
- [ ] All tests pass locally (`npm test`)
- [ ] Linting passes (`npm run lint`)
- [ ] Type checking passes (`npm run typecheck`)
- [ ] Code builds successfully (`npm run build`)
- [ ] No console errors or warnings

### Configuration
- [ ] Environment variables documented
- [ ] Secrets stored securely (not in code)
- [ ] CORS settings configured correctly
- [ ] Database connection strings prepared
- [ ] API endpoints verified

### Database
- [ ] Migrations tested locally
- [ ] Seed data prepared (if needed)
- [ ] Backup strategy defined
- [ ] Connection pooling configured

### Security
- [ ] JWT secrets generated (min 32 chars)
- [ ] API rate limiting enabled
- [ ] HTTPS/SSL configured
- [ ] Security headers set
- [ ] Input validation in place

### Documentation
- [ ] README updated
- [ ] API documentation current
- [ ] Deployment notes documented
- [ ] Environment variables listed

## Environment Configuration

### Production Environment Variables

#### Backend (.env.production)

```env
# Application
NODE_ENV=production
PORT=8000
API_VERSION=v1

# Database (from hosting provider)
DATABASE_URL=postgresql://user:password@host:5432/database

# Authentication - GENERATE NEW SECRETS
JWT_SECRET=generate-secure-random-string-min-32-chars
REFRESH_TOKEN_SECRET=generate-different-secure-random-string
BCRYPT_ROUNDS=12

# CORS - Your frontend domain
CORS_ORIGIN=https://yourdomain.com

# Email - Configure your SMTP
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
EMAIL_FROM=noreply@yourdomain.com

# File Storage - S3 recommended for production
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_S3_BUCKET=your-production-bucket

# Redis (if using)
REDIS_URL=redis://redis-host:6379

# Monitoring
SENTRY_DSN=your-sentry-dsn
LOG_LEVEL=info
```

#### Frontend (.env.production)

```env
# API URL - Your deployed backend
VITE_API_URL=https://api.yourdomain.com/api/v1

# Features
VITE_ENABLE_ANALYTICS=true
VITE_GOOGLE_ANALYTICS_ID=UA-XXXXXXXXX-X

# Environment
VITE_APP_ENV=production

# Third-party Keys
VITE_STRIPE_PUBLIC_KEY=pk_live_...
VITE_SENTRY_DSN=your-sentry-dsn
```

### Generating Secure Secrets

```bash
# Generate JWT secrets (Node.js)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Or using OpenSSL
openssl rand -hex 32

# Or online (use a secure generator)
# https://randomkeygen.com/
```

## Database Provisioning

### Option 1: Managed PostgreSQL (Recommended)

#### Heroku Postgres

```bash
heroku addons:create heroku-postgresql:mini
heroku config:get DATABASE_URL
```

#### Railway

1. Go to Railway dashboard
2. Click "+ New" → "Database" → "PostgreSQL"
3. Copy the connection string
4. Add to backend environment variables

#### Render

1. Go to Render dashboard
2. Create new PostgreSQL database
3. Copy connection details
4. Configure in backend service

#### AWS RDS

```bash
# Create RDS instance
aws rds create-db-instance \
  --db-instance-identifier myapp-prod \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password SecurePassword123! \
  --allocated-storage 20 \
  --publicly-accessible

# Get connection endpoint
aws rds describe-db-instances \
  --db-instance-identifier myapp-prod \
  --query 'DBInstances[0].Endpoint'
```

### Option 2: Self-Hosted PostgreSQL

```bash
# Docker PostgreSQL
docker run -d \
  --name postgres \
  -e POSTGRES_PASSWORD=yourpassword \
  -e POSTGRES_DB=myapp \
  -v postgres_data:/var/lib/postgresql/data \
  -p 5432:5432 \
  postgres:14

# Or use docker-compose
docker-compose -f docker-compose.prod.yml up -d db
```

### Database Migrations

After provisioning the database:

```bash
# Set DATABASE_URL
export DATABASE_URL=postgresql://user:password@host:5432/database

# Run migrations
cd backend
npm run migrate

# Verify migrations
npm run migrate:status

# Seed initial data (if needed)
npm run seed
```

### Database Backup Setup

```bash
# Automated daily backups (cron job)
0 2 * * * pg_dump $DATABASE_URL | gzip > /backups/db-$(date +\%Y\%m\%d).sql.gz

# Backup to S3
0 2 * * * pg_dump $DATABASE_URL | gzip | aws s3 cp - s3://bucket/backups/db-$(date +\%Y\%m\%d).sql.gz
```

## Backend Deployment

### Option 1: Railway (Recommended - Easy)

1. **Sign up at [railway.app](https://railway.app)**

2. **Create new project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Authorize Railway and select your repository

3. **Configure backend service**
   - Root directory: `backend`
   - Build command: `npm install && npm run build`
   - Start command: `npm start`

4. **Add PostgreSQL database**
   - Click "+ New"
   - Select "Database" → "PostgreSQL"
   - Railway will auto-provide DATABASE_URL

5. **Set environment variables**
   - Go to service settings → Variables
   - Add all required variables from `.env.example`
   - Use generated DATABASE_URL from Railway

6. **Deploy**
   - Commit and push to trigger deployment
   - Railway will automatically deploy on each push

### Option 2: Heroku

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login
heroku login

# Create app
heroku create myapp-backend

# Add PostgreSQL addon
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=$(openssl rand -hex 32)
heroku config:set CORS_ORIGIN=https://yourdomain.com

# Deploy
git subtree push --prefix backend heroku main
# OR if repo root is backend:
git push heroku main

# Run migrations
heroku run npm run migrate

# View logs
heroku logs --tail
```

### Option 3: Render

1. **Create account at [render.com](https://render.com)**

2. **Create new Web Service**
   - Connect GitHub repository
   - Root directory: `backend`
   - Environment: Node
   - Build command: `npm install && npm run build`
   - Start command: `npm start`

3. **Add PostgreSQL database**
   - Create new PostgreSQL database
   - Copy connection string
   - Add as `DATABASE_URL` environment variable

4. **Configure environment variables**
   - Add all required variables in Render dashboard

5. **Deploy**
   - Render auto-deploys on push to main branch

### Option 4: AWS EC2

```bash
# 1. Launch EC2 instance (Ubuntu 22.04)

# 2. Connect to instance
ssh -i your-key.pem ubuntu@ec2-xx-xx-xx-xx.compute.amazonaws.com

# 3. Install dependencies
sudo apt update
sudo apt install -y nodejs npm nginx postgresql-client

# 4. Clone repository
git clone https://github.com/your-repo/project.git
cd project/backend

# 5. Install app dependencies
npm install
npm run build

# 6. Set up environment variables
nano .env.production
# Add all required variables

# 7. Install PM2
sudo npm install -g pm2

# 8. Start application
pm2 start dist/server.js --name backend
pm2 startup
pm2 save

# 9. Configure Nginx as reverse proxy
sudo nano /etc/nginx/sites-available/backend
```

Nginx configuration:
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/backend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Set up SSL with Let's Encrypt
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d api.yourdomain.com
```

### Option 5: Docker on DigitalOcean

```bash
# 1. Create Droplet with Docker pre-installed

# 2. Connect to droplet
ssh root@your-droplet-ip

# 3. Clone repository
git clone https://github.com/your-repo/project.git
cd project

# 4. Create .env.production
nano backend/.env.production
# Add all environment variables

# 5. Build and run
docker-compose -f docker-compose.prod.yml up -d

# 6. View logs
docker-compose -f docker-compose.prod.yml logs -f
```

## Frontend Deployment

### Option 1: Vercel (Recommended for Next.js/React)

#### Via CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd frontend
vercel

# Deploy to production
vercel --prod
```

#### Via Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure:
   - Framework Preset: Next.js / React / Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist` or `.next` or `build`
5. Add environment variables
6. Deploy

### Option 2: Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd frontend
netlify deploy

# Deploy to production
netlify deploy --prod
```

#### Via Dashboard

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import from Git"
3. Select repository
4. Configure:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `dist` or `build`
5. Add environment variables
6. Deploy

### Option 3: AWS S3 + CloudFront

```bash
# Build frontend
cd frontend
npm run build

# Create S3 bucket
aws s3 mb s3://your-app-frontend

# Configure bucket for static website hosting
aws s3 website s3://your-app-frontend \
  --index-document index.html \
  --error-document index.html

# Set bucket policy
aws s3api put-bucket-policy \
  --bucket your-app-frontend \
  --policy file://bucket-policy.json

# Upload files
aws s3 sync dist/ s3://your-app-frontend --delete

# Create CloudFront distribution (optional, for CDN)
aws cloudfront create-distribution \
  --origin-domain-name your-app-frontend.s3.amazonaws.com
```

### Option 4: Docker + Nginx

```dockerfile
# frontend/Dockerfile.prod
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
# Build and deploy
docker build -f Dockerfile.prod -t frontend:latest .
docker run -d -p 80:80 frontend:latest
```

## Docker Deployment

### Docker Compose Production Setup

Create `docker-compose.prod.yml`:

```yaml
version: '3.8'

services:
  db:
    image: postgres:14-alpine
    restart: always
    environment:
      POSTGRES_DB: ${POSTGRES_DB}
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - app-network

  redis:
    image: redis:7-alpine
    restart: always
    networks:
      - app-network

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    restart: always
    ports:
      - "8000:8000"
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@db:5432/${POSTGRES_DB}
      REDIS_URL: redis://redis:6379
    depends_on:
      - db
      - redis
    networks:
      - app-network

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    restart: always
    ports:
      - "80:80"
    depends_on:
      - backend
    networks:
      - app-network

volumes:
  postgres_data:

networks:
  app-network:
    driver: bridge
```

### Deploy with Docker Compose

```bash
# Create .env file
cat > .env << EOF
POSTGRES_DB=myapp
POSTGRES_USER=myuser
POSTGRES_PASSWORD=securerandompassword
EOF

# Build and start
docker-compose -f docker-compose.prod.yml up -d --build

# View logs
docker-compose -f docker-compose.prod.yml logs -f

# Stop
docker-compose -f docker-compose.prod.yml down
```

## CI/CD Setup

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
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
      
      - name: Install dependencies
        run: |
          cd backend && npm ci
          cd ../frontend && npm ci
      
      - name: Run tests
        run: |
          cd backend && npm test
          cd ../frontend && npm test
      
      - name: Build
        run: |
          cd backend && npm run build
          cd ../frontend && npm run build

  deploy-backend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Railway
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
        run: |
          npm install -g railway
          railway link ${{ secrets.RAILWAY_PROJECT_ID }}
          railway up

  deploy-frontend:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          working-directory: ./frontend
```

## Monitoring & Logging

### Application Monitoring

#### Sentry (Error Tracking)

```bash
# Install Sentry
npm install @sentry/node @sentry/react

# Configure (backend)
# In backend/src/config/sentry.ts
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});

# Configure (frontend)
# In frontend/src/main.tsx
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.VITE_APP_ENV,
});
```

### Uptime Monitoring

- **UptimeRobot**: Free tier available
- **Pingdom**: Enterprise solution
- **StatusCake**: Multiple check locations

### Log Aggregation

- **Logtail**: Centralized logging
- **Papertrail**: Log management
- **AWS CloudWatch**: AWS integrated

## Post-Deployment

### Verification Checklist

- [ ] Application loads correctly
- [ ] Database connectivity confirmed
- [ ] API endpoints responding
- [ ] Authentication working
- [ ] File uploads functional (if applicable)
- [ ] Email sending operational
- [ ] SSL certificate valid
- [ ] CORS configured properly
- [ ] Environment variables set correctly
- [ ] Monitoring/logging active

### Health Checks

```bash
# Backend health
curl https://api.yourdomain.com/health

# Expected response
{
  "status": "healthy",
  "database": "connected",
  "timestamp": "2025-01-01T00:00:00.000Z"
}

# Frontend
curl -I https://yourdomain.com
# Should return 200 OK
```

### Performance Testing

```bash
# Install Apache Bench
sudo apt install apache2-utils

# Test API endpoint
ab -n 1000 -c 10 https://api.yourdomain.com/health

# Test frontend
ab -n 1000 -c 10 https://yourdomain.com/
```

## Rollback Procedures

### Heroku

```bash
# View releases
heroku releases

# Rollback to previous release
heroku rollback

# Rollback to specific version
heroku rollback v123
```

### Railway/Render

- Use dashboard to rollback to previous deployment
- Or redeploy previous Git commit

### Docker

```bash
# Tag current version
docker tag myapp:latest myapp:v1.0.0

# To rollback
docker-compose down
docker-compose up -d myapp:v1.0.0
```

### Database Rollback

```bash
# Rollback last migration
npm run migrate:rollback

# Restore from backup
psql $DATABASE_URL < backup-20250101.sql
```

## Troubleshooting

### Application Won't Start

```bash
# Check logs
heroku logs --tail
# or
docker-compose logs -f backend

# Common issues:
# - Missing environment variables
# - Database connection failed
# - Port already in use
# - Build errors
```

### Database Connection Errors

```bash
# Test connection
psql $DATABASE_URL -c "SELECT version();"

# Check DATABASE_URL format
echo $DATABASE_URL
# Should be: postgresql://user:password@host:5432/database
```

### CORS Errors

```env
# Verify CORS_ORIGIN includes frontend URL
CORS_ORIGIN=https://yourdomain.com

# For multiple origins
CORS_ORIGIN=https://yourdomain.com,https://www.yourdomain.com
```

### SSL Certificate Issues

```bash
# Renew Let's Encrypt certificate
sudo certbot renew

# Check certificate expiry
echo | openssl s_client -servername yourdomain.com -connect yourdomain.com:443 2>/dev/null | openssl x509 -noout -dates
```

---

## Support

For deployment issues:
- Review logs first
- Check environment variables
- Verify database connectivity
- Contact DevOps team: devops@yourcompany.com
- Create GitHub issue with [deployment] tag

**Last Updated**: [Current Date]
