# Contributing Guide

Thank you for contributing to the Client Services Data Layer!

## Development Setup

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your API endpoint
```

3. Run type-checking:
```bash
npm run type-check
```

## Project Structure

Please maintain the existing structure:

- `src/api/` - API client configuration
- `src/hooks/` - Reusable React hooks
- `src/services/` - Service layer for API calls
- `src/state/` - Zustand state management stores
- `src/types/` - TypeScript type definitions
- `src/utils/` - Utility functions
- `src/validation/` - Zod validation schemas

## Code Style

### TypeScript
- Always use TypeScript strict mode
- Export types from appropriate domain files
- Use descriptive names for interfaces and types
- Avoid `any` type - use `unknown` when needed

### Hooks
- Use the `useAsync` hook for async operations
- Always handle loading and error states
- Add success and error callbacks for side effects
- Keep hooks focused on a single domain

### Services
- Wrap all service calls with `withErrorHandling`
- Return typed promises
- Keep service methods simple and focused

### State Management
- Use Zustand for global state
- Use persist middleware for data that needs localStorage
- Keep stores domain-specific (auth, cart, UI)
- Update stores in hook callbacks, not directly in components

### Validation
- Create Zod schemas for all user inputs
- Export form data types using `z.infer`
- Keep validation messages user-friendly
- Mirror backend validation rules

## Adding New Features

### Adding a New Service

1. Define types in `src/types/`:
```typescript
// src/types/myFeature.ts
export interface MyEntity {
  id: string;
  name: string;
}
```

2. Create service in `src/services/`:
```typescript
// src/services/myFeatureService.ts
import apiClient from '../api/client';
import { MyEntity } from '../types';
import { withErrorHandling } from '../utils';

class MyFeatureService {
  getAll(): Promise<MyEntity[]> {
    return withErrorHandling(() => apiClient.get<MyEntity[]>('/my-feature'));
  }
}

export const myFeatureService = new MyFeatureService();
```

3. Create hook in `src/hooks/`:
```typescript
// src/hooks/useMyFeature.ts
import { useCallback, useState } from 'react';
import { myFeatureService } from '../services';
import { MyEntity } from '../types';
import { toastManager } from '../utils';
import { useAsync } from './useAsync';

export const useMyFeature = () => {
  const [items, setItems] = useState<MyEntity[]>([]);

  const getAllAsync = useAsync(myFeatureService.getAll, {
    onSuccess: (data) => {
      setItems(data);
    },
    onError: (error) => {
      toastManager.publishError(error.message);
    },
  });

  const getAll = useCallback(() => {
    return getAllAsync.execute();
  }, [getAllAsync]);

  return {
    items,
    getAll,
    isLoading: getAllAsync.isLoading,
    error: getAllAsync.error,
  };
};
```

4. Add validation schema if needed:
```typescript
// src/validation/myFeatureSchemas.ts
import { z } from 'zod';

export const myEntitySchema = z.object({
  name: z.string().min(1, 'Name is required'),
});

export type MyEntityFormData = z.infer<typeof myEntitySchema>;
```

5. Export from index files:
```typescript
// src/types/index.ts
export * from './myFeature';

// src/services/index.ts
export * from './myFeatureService';

// src/hooks/index.ts
export * from './useMyFeature';

// src/validation/index.ts
export * from './myFeatureSchemas';
```

### Adding a New Store

```typescript
// src/state/myFeatureStore.ts
import { create } from 'zustand';
import { MyEntity } from '../types';

interface MyFeatureState {
  items: MyEntity[];
  setItems: (items: MyEntity[]) => void;
}

export const useMyFeatureStore = create<MyFeatureState>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
}));
```

## Testing Guidelines

When testing is set up:
- Write unit tests for utilities and helpers
- Write integration tests for hooks
- Mock API calls in tests
- Test error scenarios

## Pull Request Process

1. Ensure all type-checking passes: `npm run type-check`
2. Update documentation if needed
3. Add examples to README if adding new features
4. Follow the existing code style
5. Write descriptive commit messages

## Common Patterns

### Error Handling
```typescript
try {
  await someService.method();
} catch (error) {
  // Error is already an ApiErrorHandler instance
  console.error(error.message);
  console.error(error.status);
}
```

### Loading States
```typescript
const { execute, isLoading } = useAsync(service.method);

// In component
if (isLoading) return <Spinner />;
```

### Form Validation
```typescript
const { register, handleSubmit, formState: { errors } } = 
  useFormValidation(mySchema);

const onSubmit = async (data: MyFormData) => {
  await myService.create(data);
};

<form onSubmit={handleSubmit(onSubmit)}>
  <input {...register('name')} />
  {errors.name && <span>{errors.name.message}</span>}
</form>
```

### Toast Notifications
```typescript
import { toastManager } from './utils';

// Success
toastManager.publishSuccess('Item saved');

// Error
toastManager.publishError('Failed to save');

// Custom
toastManager.publish({
  message: 'Processing...',
  variant: 'info',
  title: 'Please wait',
  duration: 5000,
});
```

## Questions?

If you have questions about the architecture or implementation, please open an issue.
