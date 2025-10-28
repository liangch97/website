# Component Documentation

Complete reference guide for all UI components in the design system.

## Table of Contents

1. [Button](#button)
2. [Input](#input)
3. [Textarea](#textarea)
4. [Select](#select)
5. [Checkbox](#checkbox)
6. [RadioGroup](#radiogroup)
7. [Switch](#switch)
8. [Card](#card)
9. [Modal](#modal)
10. [Badge](#badge)
11. [Alert](#alert)
12. [Skeleton](#skeleton)
13. [Table](#table)
14. [Pagination](#pagination)
15. [Breadcrumb](#breadcrumb)
16. [Tabs](#tabs)

---

## Button

A versatile button component with multiple variants, sizes, and loading states.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'solid' \| 'subtle' \| 'outline' \| 'ghost' \| 'destructive' \| 'link'` | `'solid'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'icon'` | `'md'` | Button size |
| `loading` | `boolean` | `false` | Shows loading spinner and disables interaction |
| `leadingIcon` | `ReactNode` | - | Icon displayed before text |
| `trailingIcon` | `ReactNode` | - | Icon displayed after text |
| `disabled` | `boolean` | `false` | Disables the button |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { Button } from '@/components/ui';

// Basic usage
<Button>Click me</Button>

// With variant and size
<Button variant="outline" size="lg">
  Large Outline
</Button>

// Loading state
<Button loading>Processing...</Button>

// With icons
<Button leadingIcon={<Icon />}>
  Save
</Button>

// Destructive action
<Button variant="destructive">Delete</Button>
```

### Accessibility

- Supports keyboard interaction (Enter/Space)
- `aria-busy` attribute when loading
- Focus visible outline
- Disabled state properly conveyed

---

## Input

Text input with label, helper text, icons, and validation.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Label text |
| `error` | `string` | - | Error message (shows red border and text) |
| `helperText` | `string` | - | Helper text below input |
| `leftIcon` | `ReactNode` | - | Icon on left side |
| `rightIcon` | `ReactNode` | - | Icon on right side |
| `type` | `string` | `'text'` | HTML input type |
| `disabled` | `boolean` | `false` | Disables the input |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { Input } from '@/components/ui';

// With label and helper text
<Input 
  label="Email"
  type="email"
  placeholder="you@example.com"
  helperText="We'll never share your email."
/>

// With error
<Input 
  label="Password"
  type="password"
  error="Password must be at least 8 characters."
/>

// With icons
<Input 
  label="Search"
  leftIcon={<SearchIcon />}
  placeholder="Search..."
/>
```

### Accessibility

- Label properly associated with input
- Error messages announced via `aria-invalid` and `aria-describedby`
- Helper text connected via `aria-describedby`
- Focus management

---

## Textarea

Multi-line text input with the same features as Input.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Label text |
| `error` | `string` | - | Error message |
| `helperText` | `string` | - | Helper text |
| `rows` | `number` | `4` | Number of visible rows |
| `disabled` | `boolean` | `false` | Disables the textarea |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { Textarea } from '@/components/ui';

<Textarea 
  label="Message"
  rows={6}
  placeholder="Your message here..."
  helperText="Max 500 characters"
/>
```

---

## Select

Native select dropdown with custom styling.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Label text |
| `error` | `string` | - | Error message |
| `helperText` | `string` | - | Helper text |
| `disabled` | `boolean` | `false` | Disables the select |
| `className` | `string` | - | Additional CSS classes |
| `children` | `ReactNode` | - | Option elements |

### Usage

```tsx
import { Select } from '@/components/ui';

<Select label="Country" defaultValue="us">
  <option value="us">United States</option>
  <option value="ca">Canada</option>
  <option value="uk">United Kingdom</option>
</Select>
```

---

## Checkbox

Single checkbox with label and helper text.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Label text |
| `error` | `string` | - | Error message |
| `helperText` | `string` | - | Helper text |
| `disabled` | `boolean` | `false` | Disables the checkbox |
| `checked` | `boolean` | - | Controlled checked state |
| `defaultChecked` | `boolean` | - | Uncontrolled default state |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { Checkbox } from '@/components/ui';

<Checkbox 
  label="Accept terms and conditions"
  helperText="You must agree to continue"
/>
```

---

## RadioGroup

Radio button group with rich styling.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Group label |
| `options` | `RadioOption[]` | - | Array of options |
| `value` | `string` | - | Selected value |
| `onChange` | `(value: string) => void` | - | Change handler |
| `error` | `string` | - | Error message |
| `helperText` | `string` | - | Helper text |
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Layout direction |
| `disabled` | `boolean` | `false` | Disables all options |
| `className` | `string` | - | Additional CSS classes |

### RadioOption Type

```typescript
interface RadioOption {
  value: string;
  label: string;
  description?: string;
}
```

### Usage

```tsx
import { RadioGroup } from '@/components/ui';

const options = [
  { 
    value: 'standard', 
    label: 'Standard', 
    description: 'Basic features' 
  },
  { 
    value: 'pro', 
    label: 'Pro', 
    description: 'Advanced features' 
  },
];

<RadioGroup 
  label="Choose plan"
  options={options}
  value={selectedPlan}
  onChange={setSelectedPlan}
/>
```

### Accessibility

- Proper `role="radiogroup"`
- ARIA labeling
- Keyboard navigation

---

## Switch

Toggle switch for boolean settings.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `checked` | `boolean` | `false` | Current state |
| `onChange` | `(checked: boolean) => void` | - | Change handler |
| `label` | `string` | - | Label text |
| `description` | `string` | - | Description text |
| `disabled` | `boolean` | `false` | Disables the switch |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { Switch } from '@/components/ui';

<Switch 
  label="Enable notifications"
  description="Receive email updates"
  checked={isEnabled}
  onChange={setIsEnabled}
/>
```

### Accessibility

- `role="switch"`
- `aria-checked` state
- Keyboard interaction

---

## Card

Container component with header, content, and footer sections.

### Components

- `Card` - Main container
- `CardHeader` - Header section
- `CardTitle` - Title heading
- `CardDescription` - Description text
- `CardContent` - Main content area
- `CardFooter` - Footer section

### Card Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'elevated' \| 'outlined' \| 'filled'` | `'elevated'` | Visual style |
| `interactive` | `boolean` | `false` | Adds hover effects and cursor pointer |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from '@/components/ui';

<Card variant="elevated">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description here</CardDescription>
  </CardHeader>
  <CardContent>
    Main content goes here
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

---

## Modal

Accessible modal dialog with focus trap.

### Components

- `Modal` - Container with backdrop
- `ModalHeader` - Header with close button
- `ModalTitle` - Title heading
- `ModalDescription` - Description text
- `ModalBody` - Main content
- `ModalFooter` - Footer with actions

### Modal Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `open` | `boolean` | - | Controls visibility |
| `onClose` | `() => void` | - | Close handler |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | Modal width |
| `closeOnOverlayClick` | `boolean` | `true` | Close on backdrop click |
| `closeOnEscape` | `boolean` | `true` | Close on Escape key |

### Usage

```tsx
import { 
  Modal, 
  ModalHeader, 
  ModalTitle, 
  ModalBody, 
  ModalFooter 
} from '@/components/ui';

<Modal open={isOpen} onClose={() => setIsOpen(false)}>
  <ModalHeader onClose={() => setIsOpen(false)}>
    <ModalTitle>Modal Title</ModalTitle>
  </ModalHeader>
  <ModalBody>
    Modal content here
  </ModalBody>
  <ModalFooter>
    <Button onClick={() => setIsOpen(false)}>Close</Button>
  </ModalFooter>
</Modal>
```

### Accessibility

- Focus trap within modal
- `role="dialog"` and `aria-modal`
- Escape key to close
- Body scroll lock
- Returns focus on close

---

## Badge

Small label for status indicators and tags.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'solid' \| 'outline' \| 'subtle' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'solid'` | Visual style |
| `leadingIcon` | `ReactNode` | - | Icon before text |
| `trailingIcon` | `ReactNode` | - | Icon after text |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { Badge } from '@/components/ui';

<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="danger">Error</Badge>
```

---

## Alert

Feedback messages with contextual variants.

### Components

- `Alert` - Container
- `AlertTitle` - Title heading
- `AlertDescription` - Description text

### Alert Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'info'` | Alert type |
| `icon` | `ReactNode` | - | Custom icon (default icons provided) |
| `dismissible` | `boolean` | `false` | Shows close button |
| `onDismiss` | `() => void` | - | Dismiss handler |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { Alert, AlertTitle, AlertDescription } from '@/components/ui';

<Alert variant="success">
  <AlertTitle>Success!</AlertTitle>
  <AlertDescription>Changes saved successfully.</AlertDescription>
</Alert>

<Alert variant="danger" dismissible onDismiss={() => {}}>
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong.</AlertDescription>
</Alert>
```

### Accessibility

- `role="alert"` for screen readers
- Icon aria-hidden
- Dismissible with keyboard

---

## Skeleton

Loading placeholder with shimmer animation.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'rounded' \| 'circle' \| 'text'` | `'rounded'` | Shape variant |
| `shimmer` | `boolean` | `true` | Enable shimmer animation |
| `className` | `string` | - | Additional CSS classes (use for sizing) |

### Usage

```tsx
import { Skeleton } from '@/components/ui';

<Skeleton className="h-24 w-full" />
<Skeleton variant="circle" className="h-12 w-12" />
<Skeleton variant="text" className="h-4 w-1/3" />
```

---

## Table

Responsive table with consistent styling.

### Components

- `Table` - Wrapper with overflow
- `TableHeader` - Header section
- `TableBody` - Body section
- `TableFooter` - Footer section
- `TableRow` - Table row
- `TableHead` - Header cell
- `TableCell` - Data cell
- `TableCaption` - Caption

### Table Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'striped'` | `'default'` | Visual style |
| `className` | `string` | - | Additional CSS classes |

### TableRow Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `hoverable` | `boolean` | `true` | Enable hover effect |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell 
} from '@/components/ui';

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Jane Doe</TableCell>
      <TableCell><Badge>Active</Badge></TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

## Pagination

Pagination controls with page numbers.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `page` | `number` | - | Current page (1-indexed) |
| `total` | `number` | - | Total items |
| `pageSize` | `number` | - | Items per page |
| `onPageChange` | `(page: number) => void` | - | Page change handler |
| `siblingCount` | `number` | `1` | Pages shown on each side |
| `showSummary` | `boolean` | `true` | Show result summary |
| `className` | `string` | - | Additional CSS classes |

### Usage

```tsx
import { Pagination } from '@/components/ui';

<Pagination 
  page={currentPage}
  total={100}
  pageSize={10}
  onPageChange={setCurrentPage}
/>
```

### Accessibility

- ARIA labels for navigation
- `aria-current` for active page
- Keyboard accessible

---

## Breadcrumb

Navigation breadcrumb trail.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `BreadcrumbItem[]` | - | Array of breadcrumb items |
| `separator` | `ReactNode` | - | Custom separator (default provided) |
| `className` | `string` | - | Additional CSS classes |

### BreadcrumbItem Type

```typescript
interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}
```

### Usage

```tsx
import { Breadcrumb } from '@/components/ui';

const items = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Details', current: true },
];

<Breadcrumb items={items} />
```

### Accessibility

- `aria-label="Breadcrumb"`
- `aria-current="page"` for current item
- Proper list semantics

---

## Tabs

Tabbed interface with keyboard navigation.

### Components

- `Tabs` - Container
- `TabsList` - Tab buttons container
- `TabsTrigger` - Individual tab button
- `TabsContent` - Tab panel

### Tabs Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | - | Controlled active tab |
| `defaultValue` | `string` | - | Uncontrolled default tab |
| `onValueChange` | `(value: string) => void` | - | Tab change handler |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Layout direction |
| `className` | `string` | - | Additional CSS classes |

### TabsTrigger Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | - | Tab identifier |
| `disabled` | `boolean` | `false` | Disables the tab |
| `className` | `string` | - | Additional CSS classes |

### Usage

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

### Accessibility

- `role="tablist"`, `role="tab"`, `role="tabpanel"`
- Arrow key navigation
- Home/End keys
- `aria-selected` and `aria-controls`
- Focus management

---

## Common Patterns

### Form with Validation

```tsx
<form>
  <Input 
    label="Email"
    type="email"
    error={errors.email}
    required
  />
  <Textarea 
    label="Message"
    error={errors.message}
    required
  />
  <Checkbox 
    label="Subscribe to newsletter"
  />
  <Button type="submit">Submit</Button>
</form>
```

### Loading States

```tsx
{isLoading ? (
  <div className="space-y-3">
    <Skeleton className="h-6 w-1/3" />
    <Skeleton className="h-24 w-full" />
  </div>
) : (
  <Card>
    <CardContent>{data}</CardContent>
  </Card>
)}
```

### Confirmation Modal

```tsx
<Modal open={isOpen} onClose={handleClose}>
  <ModalHeader onClose={handleClose}>
    <ModalTitle>Confirm Action</ModalTitle>
    <ModalDescription>
      Are you sure? This cannot be undone.
    </ModalDescription>
  </ModalHeader>
  <ModalFooter>
    <Button variant="outline" onClick={handleClose}>
      Cancel
    </Button>
    <Button variant="destructive" onClick={handleConfirm}>
      Confirm
    </Button>
  </ModalFooter>
</Modal>
```

---

## Theming & Customization

All components use Tailwind design tokens defined in `tailwind.config.js`. To customize:

1. Update color palette in config
2. Adjust spacing/sizing values
3. Modify component styles via className prop
4. Use Tailwind's utility classes

Example custom button:

```tsx
<Button className="bg-purple-600 hover:bg-purple-500">
  Custom Color
</Button>
```
