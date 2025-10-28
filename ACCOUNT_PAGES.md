# Account Pages

This document describes the authenticated account management features.

## Overview

The account pages provide authenticated users with:
- Profile management (personal info, shipping address, password)
- Order history with search, filter, and sort capabilities
- Detailed order views with status timelines

## Features

### Authentication

- **Login Page** (`/login`)
  - Email/password authentication
  - Demo credentials displayed on the page
  - Redirects to `/account/profile` on successful login
  - Auto-redirects to account if already logged in

- **Protected Routes**
  - All `/account/*` routes require authentication
  - Redirects to `/login` if not authenticated
  - Loading state shown during auth check

### Profile Management (`/account/profile`)

Three tabbed sections:

1. **Profile Information**
   - Full name (editable)
   - Email address (read-only)
   - Phone number (editable)

2. **Shipping Address**
   - Street address
   - City, State, ZIP
   - Country

3. **Security**
   - Change password form
   - Current password validation
   - New password confirmation

Features:
- Form validation with error messages
- Success/error alerts
- Loading states during updates
- Skeleton loading for initial data fetch

### Order History (`/account/orders`)

Displays all user orders with:

- **Statistics Cards**
  - Total number of orders
  - Total amount spent

- **Search & Filter**
  - Search by order ID or product name
  - Filter by status (pending, processing, shipped, delivered, cancelled)
  - Sort by date (newest/oldest) or total (high/low)

- **Order Table**
  - Order ID
  - Date placed
  - Number of items
  - Total amount
  - Status badge (color-coded)
  - View detail button

### Order Detail Page (`/account/orders/:orderId`)

Shows complete order information:

- **Order Items**
  - Product images
  - Product names
  - Quantities
  - Individual prices

- **Shipping Address**
  - Full delivery address

- **Order Summary**
  - Subtotal
  - Shipping cost
  - Tax
  - Total

- **Status Timeline**
  - Chronological status updates
  - Timestamps
  - Status notes

Features:
- Breadcrumb navigation
- Status badge
- Back to orders link
- Error handling for invalid order IDs

## Demo Credentials

```
Email: alex.taylor@example.com
Password: password
```

## Tech Stack

- **React Router v6** - Client-side routing
- **React Context** - Authentication state management
- **localStorage** - Auth persistence
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

## File Structure

```
src/
├── components/
│   └── auth/
│       └── ProtectedRoute.tsx       # Auth guard component
├── layouts/
│   └── AccountLayout.tsx            # Account page layout with nav
├── pages/
│   ├── LandingPage.tsx              # Public landing page
│   ├── LoginPage.tsx                # Login form
│   ├── ProfilePage.tsx              # Profile management
│   ├── OrdersPage.tsx               # Order history list
│   └── OrderDetailPage.tsx          # Individual order details
├── lib/
│   ├── contexts/
│   │   └── AuthContext.tsx          # Authentication context
│   ├── api/
│   │   └── account.ts               # Account API functions
│   └── mockData.ts                  # Demo user and order data
└── types/
    └── index.ts                     # TypeScript type definitions
```

## API Layer

All data operations are in `src/lib/api/account.ts`:

- `getProfile()` - Get current user profile
- `updateProfile(data)` - Update user profile
- `changePassword(data)` - Change user password
- `getOrders()` - Get all orders for user
- `getOrderById(id)` - Get specific order details

The API layer uses mock data with simulated latency (200-600ms) for realistic UX.

## State Management

### AuthContext

Provides global authentication state:

```tsx
{
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email, password) => Promise<void>;
  logout: () => void;
  updateProfile: (data) => Promise<void>;
  changePassword: (data) => Promise<void>;
}
```

Usage:
```tsx
import { useAuth } from '@/lib/contexts/AuthContext';

const { user, isAuthenticated, logout } = useAuth();
```

## Responsive Design

All account pages are fully responsive:

- Mobile: Single column layout, stacked navigation
- Tablet: Partial columns, horizontal navigation
- Desktop: Full multi-column layouts, side navigation

## Accessibility

- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus management in forms
- Screen reader friendly alerts
- Color contrast compliance (WCAG AA)

## Future Enhancements

Potential improvements:
- Email verification
- Two-factor authentication
- Order cancellation/returns
- Download invoice PDFs
- Wishlist/saved items
- Payment methods management
- Email notification preferences
