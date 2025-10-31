# Aurora Labs - Core Marketing Pages

A modern, accessible marketing website built with Next.js 14 App Router, featuring responsive design, comprehensive test coverage, and a centralized content management system.

## Features

- **Next.js 14 App Router**: Modern file-based routing with Server Components
- **Content Data Layer**: Type-safe, centralized content management with TypeScript
- **Responsive Design**: Mobile-first approach with fluid typography and adaptive layouts
- **Accessibility**: WCAG compliant with semantic HTML, ARIA labels, and keyboard navigation
- **Reusable Components**: Modular component library for Hero, Features, Testimonials, Pricing, and Contact Form
- **Form Validation**: Client-side validation with helpful error messages
- **Testing**: Jest and React Testing Library for component and integration tests
- **Type Safety**: TypeScript ensures content structure validity at build time

## Pages

- **Home** (`/`) - Landing page with hero, features, and testimonials
- **About** (`/about`) - Company values and culture
- **Services** (`/services`) - Service offerings and pricing tiers
- **Contact** (`/contact`) - Contact form with validation

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view in your browser.

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ContactForm.tsx
│   ├── FeaturesGrid.tsx
│   ├── Hero.tsx
│   ├── Pricing.tsx
│   └── Testimonials.tsx
├── src/
│   └── content/
│       ├── index.ts
│       ├── types.ts
│       └── data/
│           ├── collections.ts
│           ├── site.ts
│           └── pages/
│               ├── about.ts
│               ├── contact.ts
│               ├── home.ts
│               └── services.ts
└── __tests__/
    ├── ContactForm.test.tsx
    └── pages.test.tsx
```

## Component API

### Hero

Primary hero section with title, subtitle, and CTAs.

```tsx
<Hero
  title="Your headline"
  subtitle="Supporting text"
  ctaText="Primary action"
  ctaHref="/link"
  secondaryCtaText="Secondary action"
  secondaryCtaHref="/link"
  backgroundStyle="gradient" | "default"
/>
```

### FeaturesGrid

Responsive grid of features with icons.

```tsx
<FeaturesGrid
  heading="Section title"
  subheading="Optional description"
  features={[
    { title: 'Feature', description: 'Details', icon: <Icon /> }
  ]}
/>
```

### Testimonials

Customer testimonials with avatars.

```tsx
<Testimonials
  heading="What clients say"
  testimonials={[
    { name: 'Name', role: 'Role', company: 'Company', content: 'Quote' }
  ]}
/>
```

### Pricing

Pricing tiers with features.

```tsx
<Pricing
  heading="Pricing"
  subheading="Choose a plan"
  tiers={[
    { name: 'Plan', price: '$99', description: 'Details', features: [], isPopular: true }
  ]}
/>
```

### ContactForm

Form with client-side validation.

```tsx
<ContactForm />
```

## Design System

CSS custom properties defined in `app/globals.css`:

- **Colors**: Primary, secondary, grays, error, success
- **Spacing**: XS to 2XL scale
- **Breakpoints**: SM (640px), MD (768px), LG (1024px), XL (1280px)
- **Border radius**: 0.5rem
- **Shadows**: Default and large

## Accessibility

- Semantic HTML5 elements
- ARIA landmarks and labels
- Skip to main content link
- Focus management
- Form error announcements
- Color contrast compliance
- Keyboard navigation support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Content Management

All website content (copy, navigation, testimonials, pricing, etc.) is managed through a centralized, type-safe content data layer in `src/content/`. This allows non-technical contributors to update content without modifying React components.

### Quick Content Updates

- **Navigation**: Edit `src/content/data/site.ts`
- **Home Page**: Edit `src/content/data/pages/home.ts`
- **Testimonials**: Edit `src/content/data/collections.ts`
- **Pricing**: Edit `src/content/data/collections.ts`

**For detailed instructions**, see [CONTENT_MANAGEMENT.md](./CONTENT_MANAGEMENT.md) which includes:
- How to add/update testimonials
- How to change navigation links
- How to modify hero sections
- How to add new content types
- Type safety guidelines
- Best practices

### Content Structure

```typescript
// Example: Adding a new testimonial
export const testimonials = [
  {
    name: 'Jane Doe',
    role: 'CEO',
    company: 'Tech Corp',
    content: 'Great experience working with Aurora Labs!',
  },
]
```

TypeScript ensures all content follows the correct structure. Invalid content will fail at build time with helpful error messages.

## License

© 2024 Aurora Labs. All rights reserved.
