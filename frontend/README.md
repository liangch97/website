# Frontend Application

Modern, responsive frontend built with Next.js, React, and TypeScript. Provides a polished user experience with real-time updates, authentication, and comprehensive UI components.

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Development](#development)
- [API Integration](#api-integration)
- [Styling](#styling)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **UI Library**: React 18+
- **Styling**: Tailwind CSS
- **Component Library**: shadcn/ui or custom components
- **State Management**: React Query / Zustand
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios / fetch
- **WebSocket**: Socket.io-client
- **Icons**: Lucide React / Heroicons
- **Testing**: Jest + React Testing Library
- **E2E Testing**: Playwright / Cypress

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher
- pnpm v8 or higher
- Backend API running (see [backend README](../backend/README.md))

### Installation

From the project root:

```bash
# Install dependencies
pnpm install

# Navigate to frontend
cd frontend

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your configuration
```

### Running Locally

```bash
# From project root
pnpm dev:frontend

# Or from frontend directory
pnpm dev
```

The application will be available at http://localhost:3000

## 📁 Project Structure

```
frontend/
├── public/                  # Static assets
│   ├── images/
│   ├── fonts/
│   └── favicon.ico
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── (auth)/         # Auth routes group
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   ├── (dashboard)/    # Dashboard routes group
│   │   │   ├── projects/
│   │   │   ├── tasks/
│   │   │   └── settings/
│   │   ├── api/            # API routes (if needed)
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page
│   │   └── globals.css     # Global styles
│   ├── components/         # React components
│   │   ├── ui/            # Base UI components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── modal.tsx
│   │   │   └── ...
│   │   ├── forms/         # Form components
│   │   ├── layout/        # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   └── features/      # Feature-specific components
│   │       ├── projects/
│   │       ├── tasks/
│   │       └── users/
│   ├── hooks/             # Custom React hooks
│   │   ├── useAuth.ts
│   │   ├── useApi.ts
│   │   ├── useWebSocket.ts
│   │   └── useDebounce.ts
│   ├── lib/               # Utility libraries
│   │   ├── api-client.ts  # API client setup
│   │   ├── auth.ts        # Auth helpers
│   │   ├── utils.ts       # General utilities
│   │   └── constants.ts   # Constants
│   ├── services/          # API service functions
│   │   ├── auth.service.ts
│   │   ├── users.service.ts
│   │   ├── projects.service.ts
│   │   └── tasks.service.ts
│   ├── store/             # Global state (if using Zustand)
│   │   ├── authStore.ts
│   │   └── uiStore.ts
│   ├── styles/            # Additional styles
│   │   └── theme.ts
│   ├── types/             # TypeScript types
│   │   ├── api.ts
│   │   ├── models.ts
│   │   └── index.ts
│   └── middleware.ts      # Next.js middleware (auth, etc.)
├── tests/                 # Test files
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .env.example           # Example environment variables
├── .eslintrc.json         # ESLint configuration
├── .prettierrc            # Prettier configuration
├── jest.config.js         # Jest configuration
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Package dependencies
└── README.md              # This file
```

## ⚙️ Configuration

### Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_WS_URL=ws://localhost:4000

# Application
NEXT_PUBLIC_APP_NAME=Aurora
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Feature Flags
NEXT_PUBLIC_ENABLE_ANALYTICS=false
NEXT_PUBLIC_ENABLE_DEBUG=true

# Third-party Services (optional)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_GA_TRACKING_ID=
NEXT_PUBLIC_SENTRY_DSN=
```

**Important**: Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

### Next.js Configuration

Key settings in `next.config.js`:

```javascript
module.exports = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'your-api-domain.com'],
  },
  env: {
    // Non-public env vars
  },
};
```

### Tailwind Configuration

Customize theme in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {...},
        secondary: {...},
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};
```

## 🛠️ Development

### Available Scripts

```bash
# Development
pnpm dev              # Start dev server (http://localhost:3000)
pnpm dev:turbo        # Start with Turbopack (faster)

# Build
pnpm build            # Build for production
pnpm start            # Start production server

# Code Quality
pnpm lint             # Run ESLint
pnpm lint:fix         # Fix ESLint issues
pnpm format           # Format with Prettier
pnpm typecheck        # Run TypeScript checks

# Testing
pnpm test             # Run tests
pnpm test:watch       # Run tests in watch mode
pnpm test:coverage    # Run tests with coverage
pnpm test:e2e         # Run E2E tests

# Analysis
pnpm analyze          # Analyze bundle size
```

### Development Workflow

1. **Start Backend First**
   ```bash
   # From project root
   pnpm dev:backend
   ```

2. **Start Frontend**
   ```bash
   pnpm dev:frontend
   ```

3. **Make Changes**
   - Components auto-reload on save
   - TypeScript errors shown in terminal and browser
   - Network requests visible in browser DevTools

4. **Test Changes**
   ```bash
   pnpm test
   pnpm lint
   ```

### Hot Module Replacement (HMR)

Next.js provides fast refresh:
- React components reload without losing state
- CSS changes apply instantly
- TypeScript errors appear in overlay

## 🔌 API Integration

### API Client Setup

Located in `src/lib/api-client.ts`:

```typescript
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
});

// Request interceptor - add auth token
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - handle errors
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Handle token refresh
      await refreshToken();
      return apiClient.request(error.config);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

### Service Functions

Example `src/services/auth.service.ts`:

```typescript
import apiClient from '@/lib/api-client';
import { LoginRequest, AuthResponse } from '@/types';

export const authService = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post('/api/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post('/api/auth/register', data);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/api/auth/logout');
  },
};
```

### React Query Integration

Recommended for data fetching:

```typescript
import { useQuery } from '@tanstack/react-query';
import { projectsService } from '@/services/projects.service';

export function useProjects() {
  return useQuery({
    queryKey: ['projects'],
    queryFn: () => projectsService.getAll(),
  });
}
```

### WebSocket Connection

Example `src/hooks/useWebSocket.ts`:

```typescript
import { useEffect, useState } from 'react';
import io, { Socket } from 'socket.io-client';

export function useWebSocket() {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const ws = io(process.env.NEXT_PUBLIC_WS_URL!, {
      auth: {
        token: localStorage.getItem('accessToken'),
      },
    });

    setSocket(ws);

    return () => {
      ws.disconnect();
    };
  }, []);

  return socket;
}
```

## 🎨 Styling

### Tailwind CSS

Use utility classes for styling:

```tsx
<button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors">
  Click me
</button>
```

### Custom Components

Base components in `src/components/ui/`:

```tsx
// src/components/ui/button.tsx
import { cn } from '@/lib/utils';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className,
  ...props 
}: ButtonProps) {
  return (
    <button
      className={cn(
        'rounded-lg font-medium transition-colors',
        {
          'bg-primary-500 text-white hover:bg-primary-600': variant === 'primary',
          'bg-gray-200 text-gray-900 hover:bg-gray-300': variant === 'secondary',
          'border-2 border-primary-500 text-primary-500 hover:bg-primary-50': variant === 'outline',
          'px-3 py-1.5 text-sm': size === 'sm',
          'px-4 py-2': size === 'md',
          'px-6 py-3 text-lg': size === 'lg',
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
```

### Theme Customization

Define colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',
        500: '#3b82f6',
        600: '#2563eb',
        // ...
      },
    },
  },
}
```

### Dark Mode

Next.js + Tailwind dark mode:

```tsx
// Add to root layout
import { ThemeProvider } from 'next-themes';

<ThemeProvider attribute="class">
  {children}
</ThemeProvider>
```

Use dark mode classes:

```tsx
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Content
</div>
```

## 🧪 Testing

### Unit Tests

Using Jest + React Testing Library:

```typescript
import { render, screen } from '@testing-library/react';
import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick handler', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    screen.getByText('Click me').click();
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Integration Tests

Test user flows:

```typescript
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginPage from '@/app/(auth)/login/page';

describe('Login Flow', () => {
  it('logs in user with valid credentials', async () => {
    render(<LoginPage />);

    await userEvent.type(screen.getByLabelText('Email'), 'user@example.com');
    await userEvent.type(screen.getByLabelText('Password'), 'password123');
    await userEvent.click(screen.getByRole('button', { name: /log in/i }));

    await waitFor(() => {
      expect(window.location.pathname).toBe('/dashboard');
    });
  });
});
```

### E2E Tests

Using Playwright:

```typescript
import { test, expect } from '@playwright/test';

test('complete login flow', async ({ page }) => {
  await page.goto('http://localhost:3000/login');

  await page.fill('[name="email"]', 'user@example.com');
  await page.fill('[name="password"]', 'password123');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL('http://localhost:3000/dashboard');
  await expect(page.locator('h1')).toContainText('Dashboard');
});
```

### Running Tests

```bash
# Unit tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage
pnpm test:coverage

# E2E tests
pnpm test:e2e

# E2E in UI mode
pnpm test:e2e:ui
```

## 🚢 Deployment

### Vercel (Recommended)

1. **Connect Repository**
   - Go to [vercel.com](https://vercel.com)
   - Import your Git repository
   - Select the `frontend` directory as root

2. **Configure Build**
   ```
   Build Command: pnpm build
   Output Directory: .next
   Install Command: pnpm install
   ```

3. **Environment Variables**
   Add all variables from `.env.example` in Vercel dashboard

4. **Deploy**
   - Push to main branch
   - Auto-deployment triggers

### Netlify

1. Create `netlify.toml`:
   ```toml
   [build]
     base = "frontend"
     command = "pnpm build"
     publish = ".next"

   [[plugins]]
     package = "@netlify/plugin-nextjs"
   ```

2. Connect repository and deploy

### Docker

1. **Build Image**
   ```bash
   docker build -t aurora-frontend:latest -f frontend/Dockerfile .
   ```

2. **Run Container**
   ```bash
   docker run -d \
     -p 3000:3000 \
     --env-file frontend/.env.local \
     aurora-frontend:latest
   ```

### Self-Hosted (Node.js)

```bash
# Build
cd frontend
pnpm build

# Start with PM2
pm2 start pnpm --name "aurora-frontend" -- start

# Or with systemd service
sudo systemctl enable aurora-frontend
sudo systemctl start aurora-frontend
```

### Production Checklist

- [ ] Set production API URLs
- [ ] Enable analytics if needed
- [ ] Configure error tracking (Sentry)
- [ ] Set up CDN for static assets
- [ ] Enable compression
- [ ] Configure caching headers
- [ ] Set up SSL/TLS
- [ ] Test all user flows
- [ ] Run lighthouse audit
- [ ] Enable production optimizations

### Environment-Specific Configs

**Development**
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_ENABLE_DEBUG=true
```

**Production**
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_ENABLE_DEBUG=false
NEXT_PUBLIC_ENABLE_ANALYTICS=true
```

## 🔍 Troubleshooting

### API Connection Issues

**Problem**: Cannot connect to backend API

**Solutions**:
- Verify backend is running: `curl http://localhost:4000/api/health`
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Check browser console for CORS errors
- Verify network requests in DevTools

### Environment Variables Not Loading

**Problem**: `process.env.NEXT_PUBLIC_*` is undefined

**Solutions**:
- Ensure variable starts with `NEXT_PUBLIC_`
- Restart dev server after changing `.env.local`
- Check variable is not commented out
- Verify `.env.local` file exists in frontend directory

### Build Errors

**Problem**: Build fails with TypeScript errors

**Solutions**:
```bash
# Clear cache
rm -rf .next
rm -rf node_modules/.cache

# Reinstall dependencies
pnpm install

# Check types
pnpm typecheck
```

### Port Already in Use

```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9
```

### Image Optimization Errors

**Problem**: Next.js Image component errors

**Solutions**:
- Add image domain to `next.config.js`:
  ```javascript
  images: {
    domains: ['your-domain.com'],
  }
  ```
- Use correct image path (relative to public/ directory)

### Slow HMR / Build Times

**Solutions**:
```bash
# Use Turbopack (faster)
pnpm dev:turbo

# Clear cache
rm -rf .next

# Reduce dependencies
pnpm prune
```

### Authentication Issues

**Problem**: User logged out unexpectedly

**Solutions**:
- Check token expiration
- Verify refresh token logic
- Check browser localStorage for tokens
- Verify backend session management

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Query Documentation](https://tanstack.com/query)
- [Backend API Documentation](../backend/docs/api/README.md)

## 🎯 Best Practices

- **Components**: Keep components small and focused
- **State**: Use server components when possible, minimize client state
- **Performance**: Lazy load components, optimize images
- **Accessibility**: Use semantic HTML, ARIA labels, keyboard navigation
- **Security**: Validate inputs, sanitize data, use HTTPS
- **SEO**: Use proper meta tags, semantic structure, Next.js Metadata API

---

For deployment guide, see [DEPLOYMENT.md](../docs/DEPLOYMENT.md)
