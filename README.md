# UI Design System

A modern, accessible, and responsive UI component library built with React, TypeScript, and Tailwind CSS.

## Overview

This design system provides a comprehensive set of reusable components that are:
- **Accessible**: Built with ARIA attributes and keyboard navigation
- **Responsive**: Work seamlessly across all screen sizes
- **Typed**: Full TypeScript support
- **Customizable**: Powered by Tailwind's design tokens
- **Consistent**: Shared design language across all components

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first styling
- **Vite** - Fast development and build tooling
- **React Router v6** - Client-side routing and navigation
- **Storybook** (optional) - Component documentation

## Installation & Setup

```bash
npm install
npm run dev
```

## Account Experience

The project now includes a full authenticated account experience covering profile management, order history, and order detail pages. Key features:

- Login flow with protected routes backed by a lightweight auth context
- Profile page with editable personal information, shipping address, and password update tabs
- Order history table with status badges, search, filtering, and sorting
- Detailed order view showcasing items, totals, shipping details, and a status timeline
- Loading and error states across all data-fetching views for resilient UX

See [`ACCOUNT_PAGES.md`](./ACCOUNT_PAGES.md) for a deep dive into the new account area architecture and capabilities.

## Design Tokens

### Colors

The design system uses a semantic color palette defined in `tailwind.config.js`:

- **Brand**: Primary brand colors (blue palette)
- **Accent**: Secondary accent colors (purple palette)
- **Neutral**: Grayscale for text and backgrounds
- **Success**: Green palette for positive actions
- **Warning**: Yellow/orange palette for cautionary messages
- **Danger**: Red palette for errors and destructive actions

### Typography

Font families:
- **Sans**: Inter (default for body text)
- **Serif**: Georgia (for headings when needed)
- **Mono**: Menlo/Monaco (for code)

Font sizes follow a modular scale from `xs` (12px) to `6xl` (60px).

### Spacing

Extended spacing scale includes standard Tailwind values plus custom sizes:
- `18` (4.5rem / 72px)
- `88` (22rem / 352px)
- `128` (32rem / 512px)

### Shadows

Five elevation levels: `sm`, `md`, `lg`, `xl`, `2xl` for depth hierarchy.

### Border Radius

Rounded corners from `sm` (2px) to `3xl` (24px) for modern aesthetics.

## Core Components

### Button

Versatile button component with multiple variants and sizes.

**Variants**: `solid`, `subtle`, `outline`, `ghost`, `destructive`, `link`

**Sizes**: `sm`, `md`, `lg`, `xl`, `icon`

**Features**:
- Loading state with spinner
- Leading/trailing icons
- Keyboard accessible
- Disabled state

```tsx
import { Button } from '@/components/ui';

<Button variant="solid" size="md">
  Click me
</Button>

<Button variant="outline" loading>
  Processing...
</Button>
```

### Input

Text input with labels, helper text, and error states.

**Features**:
- Label and helper text
- Error messaging with ARIA
- Left/right icon slots
- Disabled state
- Focus ring

```tsx
import { Input } from '@/components/ui';

<Input 
  label="Email" 
  type="email" 
  placeholder="you@example.com"
  helperText="We'll never share your email."
/>

<Input 
  label="Password" 
  type="password" 
  error="Password must be at least 8 characters."
/>
```

### Textarea

Multi-line text input with the same features as Input.

```tsx
import { Textarea } from '@/components/ui';

<Textarea 
  label="Message" 
  rows={4}
  placeholder="Your message here..."
/>
```

### Select

Native select dropdown with custom styling.

```tsx
import { Select } from '@/components/ui';

<Select label="Country" defaultValue="us">
  <option value="us">United States</option>
  <option value="ca">Canada</option>
  <option value="uk">United Kingdom</option>
</Select>
```

### Checkbox

Single checkbox with label and helper text.

```tsx
import { Checkbox } from '@/components/ui';

<Checkbox 
  label="Accept terms and conditions" 
  helperText="You must agree before continuing."
/>
```

### RadioGroup

Radio button group with rich styling and descriptions.

**Features**:
- Horizontal or vertical orientation
- Option descriptions
- Keyboard navigation

```tsx
import { RadioGroup } from '@/components/ui';

const options = [
  { value: 'standard', label: 'Standard', description: 'Basic features' },
  { value: 'pro', label: 'Pro', description: 'Advanced features' },
];

<RadioGroup 
  label="Choose plan"
  options={options}
  value={selectedPlan}
  onChange={setSelectedPlan}
/>
```

### Switch

Toggle switch for boolean settings.

```tsx
import { Switch } from '@/components/ui';

<Switch 
  label="Enable notifications"
  description="Receive email updates"
  checked={isOn}
  onChange={setIsOn}
/>
```

### Card

Container component with header, content, and footer sections.

**Variants**: `elevated`, `outlined`, `filled`

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui';

<Card variant="elevated">
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description text</CardDescription>
  </CardHeader>
  <CardContent>
    Main content here
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

### Modal

Accessible modal dialog with focus trap and keyboard handling.

**Features**:
- Focus trap
- Escape key to close
- Click outside to close (optional)
- Multiple sizes: `sm`, `md`, `lg`, `xl`, `full`
- Body scroll lock

```tsx
import { Modal, ModalHeader, ModalTitle, ModalBody, ModalFooter } from '@/components/ui';

<Modal open={isOpen} onClose={() => setIsOpen(false)}>
  <ModalHeader onClose={() => setIsOpen(false)}>
    <ModalTitle>Modal Title</ModalTitle>
  </ModalHeader>
  <ModalBody>
    Modal content
  </ModalBody>
  <ModalFooter>
    <Button onClick={() => setIsOpen(false)}>Close</Button>
  </ModalFooter>
</Modal>
```

### Badge

Small label for status indicators and tags.

**Variants**: `solid`, `outline`, `subtle`, `success`, `warning`, `danger`, `neutral`

```tsx
import { Badge } from '@/components/ui';

<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
```

### Alert

Feedback messages with contextual variants.

**Variants**: `info`, `success`, `warning`, `danger`, `neutral`

**Features**:
- Default icons for each variant
- Dismissible option
- Custom icons

```tsx
import { Alert, AlertTitle, AlertDescription } from '@/components/ui';

<Alert variant="success">
  <AlertTitle>Success!</AlertTitle>
  <AlertDescription>Your changes have been saved.</AlertDescription>
</Alert>

<Alert variant="danger" dismissible onDismiss={() => console.log('dismissed')}>
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong.</AlertDescription>
</Alert>
```

### Skeleton

Loading placeholder with shimmer animation.

**Variants**: `rounded`, `circle`, `text`

```tsx
import { Skeleton } from '@/components/ui';

<Skeleton className="h-24 w-full" />
<Skeleton variant="circle" className="h-12 w-12" />
<Skeleton variant="text" className="h-4 w-1/3" />
```

### Table

Accessible table with consistent styling.

**Features**:
- Hoverable rows
- Striped variant (optional)
- Responsive overflow

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui';

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John Doe</TableCell>
      <TableCell><Badge>Active</Badge></TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Pagination

Pagination controls with page numbers and summary.

**Features**:
- Configurable sibling count
- Ellipsis for large page counts
- Optional result summary
- ARIA labels

```tsx
import { Pagination } from '@/components/ui';

<Pagination 
  page={currentPage}
  total={100}
  pageSize={10}
  onPageChange={setCurrentPage}
  showSummary
/>
```

### Breadcrumb

Navigation breadcrumb trail.

```tsx
import { Breadcrumb } from '@/components/ui';

const items = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Details', current: true },
];

<Breadcrumb items={items} />
```

### Tabs

Tabbed interface with keyboard navigation.

**Features**:
- Controlled or uncontrolled
- Keyboard navigation (Arrow keys, Home, End)
- Horizontal or vertical orientation
- ARIA compliant

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui';

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">
    Content for tab 1
  </TabsContent>
  <TabsContent value="tab2">
    Content for tab 2
  </TabsContent>
</Tabs>
```

## Accessibility

All components follow WAI-ARIA best practices:

- Semantic HTML elements
- ARIA roles, states, and properties
- Keyboard navigation support
- Focus management
- Screen reader announcements
- Color contrast compliance (WCAG AA)

### Keyboard Navigation

- **Tab/Shift+Tab**: Navigate through focusable elements
- **Enter/Space**: Activate buttons and controls
- **Escape**: Close modals and dropdowns
- **Arrow keys**: Navigate tabs, radio groups, and lists
- **Home/End**: Jump to first/last item in lists

## Utilities

### cn()

Utility function combining `clsx` and `tailwind-merge` for conditional class merging.

```tsx
import { cn } from '@/utils/cn';

<div className={cn('base-class', condition && 'conditional-class', className)} />
```

### useFocusTrap()

Custom hook for trapping focus within a container (used in modals).

```tsx
import { useFocusTrap } from '@/hooks/useFocusTrap';

const containerRef = useRef<HTMLDivElement>(null);
useFocusTrap(containerRef, isActive);
```

## Customization

### Tailwind Configuration

Extend or override design tokens in `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      brand: {
        500: '#YOUR_COLOR',
        // ...
      },
    },
  },
}
```

### Component Styling

All components accept a `className` prop for custom styling:

```tsx
<Button className="custom-class">Custom Button</Button>
```

## Responsive Design

Components are mobile-first and responsive:

- Flex/grid layouts adapt to screen size
- Touch-friendly hit areas (min 44x44px)
- Readable text sizes
- Proper spacing on all devices

## Development

### Scripts

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run type-check   # TypeScript validation
npm run lint         # ESLint
```

### Project Structure

```
src/
├── components/
│   └── ui/           # All UI components
├── hooks/            # Custom React hooks
├── utils/            # Utility functions
├── index.css         # Global styles & Tailwind
├── main.tsx          # App entry point
└── App.tsx           # Demo/docs app
```

## Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile Safari
- Chrome Android

## Contributing

When adding new components:

1. Follow existing patterns and conventions
2. Include TypeScript types
3. Add accessibility features (ARIA, keyboard nav)
4. Test responsive behavior
5. Document props and usage

## License

MIT
