# Content Data Layer

This directory contains the centralized content management system for the Aurora Labs website.

## Structure

```
src/content/
├── index.ts                    # Main export file
├── types.ts                    # TypeScript type definitions
├── README.md                   # This file
└── data/
    ├── site.ts                 # Site-wide content (navigation, footer, branding)
    ├── collections.ts          # Reusable content collections (features, testimonials, pricing)
    └── pages/
        ├── home.ts             # Home page content
        ├── about.ts            # About page content
        ├── services.ts         # Services page content
        └── contact.ts          # Contact page content
```

## Overview

All website content is managed through typed data objects, separated from React components. This approach provides:

- **Type Safety**: TypeScript validates content structure at build time
- **Centralization**: All content in one predictable location
- **Ease of Updates**: Non-developers can update content without touching components
- **Scalability**: Easy to add new pages and content types

## Quick Start

### Importing Content

```typescript
// Import specific page content
import { homePageContent } from '@/content'

// Import shared collections
import { testimonials, pricingTiers } from '@/content'

// Import site-wide content
import { siteContent } from '@/content'
```

### Using Content

```typescript
export default function HomePage() {
  const { hero, features } = homePageContent
  
  return (
    <Hero
      title={hero.title}
      subtitle={hero.subtitle}
      ctaText={hero.primaryCta?.label}
      ctaHref={hero.primaryCta?.href}
    />
  )
}
```

## Content Types

### Site Content
- **File**: `data/site.ts`
- **Purpose**: Navigation links, site name, footer content
- **Usage**: Used in layout (header/footer)

### Page Content
- **Files**: `data/pages/*.ts`
- **Purpose**: Page-specific content (hero, sections, metadata)
- **Usage**: One file per page

### Collections
- **File**: `data/collections.ts`
- **Purpose**: Reusable arrays of content (features, testimonials, pricing)
- **Usage**: Shared across multiple pages

## Type Definitions

All types are defined in `types.ts`. Key types:

- `NavigationLink` - Navigation menu item
- `HeroContent` - Hero section with title, subtitle, CTAs
- `FeatureItem` - Individual feature with icon, title, description
- `TestimonialContent` - Customer testimonial
- `PricingTierContent` - Pricing plan details
- `PageMetadata` - SEO metadata (title, description)
- `[Page]PageContent` - Full page content structure

## Best Practices

### 1. Always Use Types
```typescript
// ✅ Good
export const myFeature: FeatureItem = {
  title: 'Feature',
  description: 'Description',
  icon: '🎯',
}

// ❌ Bad
export const myFeature = {
  title: 'Feature',
  description: 'Description',
  // Missing icon - no type check!
}
```

### 2. Keep Related Content Together
- Page-specific content goes in `pages/` directory
- Shared content goes in `collections.ts`
- Site-wide content goes in `site.ts`

### 3. Use Descriptive Variable Names
```typescript
// ✅ Good
export const guidingPrinciples: FeatureItem[]

// ❌ Bad
export const items: FeatureItem[]
```

### 4. Document Complex Content
```typescript
// When content structure isn't obvious, add comments
export const contactPageContent: ContactPageContent = {
  // ... content
  details: {
    // Use \n for line breaks in multi-line addresses
    address: {
      label: 'Headquarters',
      value: '1400 Market Street\nSan Francisco, CA',
    },
  },
}
```

## Common Tasks

### Adding a Testimonial
Edit `data/collections.ts`:
```typescript
export const testimonials: TestimonialContent[] = [
  // ... existing
  {
    name: 'New Person',
    role: 'Job Title',
    company: 'Company Name',
    content: 'Quote text here',
  },
]
```

### Adding a Navigation Link
Edit `data/site.ts`:
```typescript
export const siteContent: SiteContent = {
  navigation: [
    // ... existing
    { label: 'Blog', href: '/blog' },
  ],
}
```

### Updating a Hero Section
Edit the appropriate page file in `data/pages/`:
```typescript
hero: {
  title: 'New title',
  subtitle: 'New subtitle',
  primaryCta: { label: 'Click here', href: '/link' },
}
```

## Validation

TypeScript performs validation at build time. Common errors:

### Missing Required Field
```
Property 'title' is missing in type...
```
→ Add the missing field

### Wrong Type
```
Type 'number' is not assignable to type 'string'
```
→ Convert to correct type (e.g., wrap in quotes for string)

### Invalid Enum Value
```
Type '"blue"' is not assignable to type '"default" | "gradient"'
```
→ Use one of the allowed values

## Testing Changes

1. **Build check**: `npm run build` - catches type errors
2. **Local preview**: `npm run dev` - see changes in browser
3. **Verify all pages**: Navigate through site to ensure nothing broke

## Further Documentation

For comprehensive documentation including examples, guidelines for non-technical contributors, and troubleshooting, see [CONTENT_MANAGEMENT.md](../../CONTENT_MANAGEMENT.md) in the project root.

## Questions?

- Check type definitions in `types.ts`
- Review existing content files for examples
- See main project README for setup instructions
- Refer to CONTENT_MANAGEMENT.md for detailed guides
