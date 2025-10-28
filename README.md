# Client Services Data Layer

A comprehensive frontend data layer with state management, API utilities, and form validation for e-commerce applications.

## Features

- 🔐 **Authentication Management**: Zustand-based auth state with JWT token handling
- 🛒 **Cart Management**: Persistent cart state with local storage sync
- 📦 **Product Services**: Type-safe product CRUD operations
- 📦 **Order Management**: Order creation and tracking
- 👥 **Admin Operations**: Dashboard stats, user management, and more
- 🎨 **UI State**: Centralized overlay and toast notifications
- ✅ **Form Validation**: Zod schemas with React Hook Form integration
- 🔄 **Error Handling**: Standardized error handling across all services
- 📡 **API Client**: Fetch-based client with automatic token injection

## Installation

```bash
npm install
```

## Project Structure

```
src/
├── api/              # API client configuration
│   └── client.ts     # Base API client with auth token handling
├── hooks/            # Custom React hooks
│   ├── useAuth.ts    # Authentication hooks
│   ├── useCart.ts    # Cart management hooks
│   ├── useProducts.ts # Product operations hooks
│   ├── useOrders.ts  # Order management hooks
│   ├── useAdmin.ts   # Admin operations hooks
│   ├── useAsync.ts   # Generic async operation handler
│   └── useFormValidation.ts # Form validation helper
├── services/         # API service functions
│   ├── authService.ts
│   ├── cartService.ts
│   ├── productService.ts
│   ├── orderService.ts
│   └── adminService.ts
├── state/            # Zustand stores
│   ├── authStore.ts  # Authentication state
│   ├── cartStore.ts  # Cart state
│   └── uiStore.ts    # UI state (toasts, overlays)
├── types/            # TypeScript type definitions
│   ├── auth.ts
│   ├── product.ts
│   ├── cart.ts
│   ├── order.ts
│   ├── admin.ts
│   └── common.ts
├── utils/            # Utility functions
│   ├── error.ts      # Error handling utilities
│   ├── storage.ts    # Local storage helpers
│   └── toast.ts      # Toast notification manager
├── validation/       # Zod validation schemas
│   ├── authSchemas.ts
│   ├── productSchemas.ts
│   ├── cartSchemas.ts
│   └── orderSchemas.ts
└── index.ts          # Main export file
```

## Usage Examples

### Authentication

```typescript
import { useAuth } from './hooks';

function LoginComponent() {
  const { login, isLoading, error } = useAuth();

  const handleLogin = async () => {
    try {
      await login({
        email: 'user@example.com',
        password: 'password123'
      });
      // Redirect to dashboard
    } catch (err) {
      // Error is automatically handled and displayed
    }
  };

  return (
    <button onClick={handleLogin} disabled={isLoading}>
      Login
    </button>
  );
}
```

### Cart Management

```typescript
import { useCart } from './hooks';

function ProductCard({ productId }: { productId: string }) {
  const { addToCart, isLoading } = useCart();

  const handleAddToCart = async () => {
    await addToCart({
      productId,
      quantity: 1
    });
    // Success toast will be shown automatically
  };

  return (
    <button onClick={handleAddToCart} disabled={isLoading}>
      Add to Cart
    </button>
  );
}
```

### Products

```typescript
import { useProducts } from './hooks';
import { useEffect } from 'react';

function ProductList() {
  const { products, getProducts, isLoading, error } = useProducts();

  useEffect(() => {
    getProducts({ category: 'electronics', page: 1, pageSize: 20 });
  }, []);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {products.map(product => (
        <div key={product.id}>{product.name}</div>
      ))}
    </div>
  );
}
```

### Form Validation

```typescript
import { useFormValidation, loginSchema } from './hooks';
import { LoginFormData } from './validation';

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useFormValidation(loginSchema);
  const { login } = useAuth();

  const onSubmit = async (data: LoginFormData) => {
    await login(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email')} />
      {errors.email && <span>{errors.email.message}</span>}
      
      <input type="password" {...register('password')} />
      {errors.password && <span>{errors.password.message}</span>}
      
      <button type="submit">Login</button>
    </form>
  );
}
```

### Toast Notifications

```typescript
import { toastManager } from './utils';

// Success toast
toastManager.publishSuccess('Product added to cart');

// Error toast
toastManager.publishError('Failed to process payment');

// Custom toast
toastManager.publish({
  message: 'Your order is being processed',
  variant: 'info',
  duration: 3000
});
```

### Direct Service Calls

```typescript
import { productService } from './services';

// Fetch products directly
const products = await productService.getProducts({
  category: 'electronics',
  minPrice: 100,
  maxPrice: 1000
});

// Create a product (admin)
const newProduct = await productService.createProduct({
  name: 'iPhone 15',
  description: 'Latest iPhone model',
  price: 999,
  stock: 100,
  category: 'electronics'
});
```

## State Management

### Auth Store

```typescript
import { useAuthStore } from './state';

// Access auth state
const { user, token, isAuthenticated } = useAuthStore();

// Update auth state
const { setAuth, clearAuth } = useAuthStore();
```

### Cart Store

```typescript
import { useCartStore } from './state';

// Access cart
const { cart, isLoading } = useCartStore();

// Update cart
const { setCart, addItem, removeItem } = useCartStore();
```

### UI Store

```typescript
import { useUIStore } from './state';

// Access UI state
const { toasts, overlay, isLoading } = useUIStore();

// Update UI state
const { setOverlay, addToast, removeToast } = useUIStore();
```

## Configuration

Set the API base URL through environment variables:

```bash
REACT_APP_API_BASE_URL=http://localhost:3000/api
```

Or configure directly in `src/api/client.ts`:

```typescript
const apiClient = new ApiClient({
  baseURL: 'http://localhost:3000/api',
  timeout: 30000
});
```

## Type Safety

All services and hooks are fully typed with TypeScript:

```typescript
import type { Product, Order, User, Cart } from './types';
```

## Error Handling

Errors are automatically converted to `ApiErrorHandler` instances:

```typescript
try {
  await productService.getProducts();
} catch (error) {
  // error is ApiErrorHandler with message, code, status
  console.error(error.message);
  console.error(error.status); // HTTP status code
  console.error(error.code);   // Error code
}
```

## Testing

```bash
npm run type-check
npm test
```

## License

MIT
