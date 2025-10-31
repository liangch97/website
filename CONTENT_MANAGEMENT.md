# Content Management Guide

This guide explains how to manage, update, and extend content in the Aurora Labs website. All content is managed through a centralized, type-safe data layer located in `src/content/`.

## Overview

The content data layer separates content from presentation logic, allowing non-technical contributors to update website copy, navigation, testimonials, and other content without modifying React components.

### Benefits

- **Type Safety**: TypeScript ensures invalid content structures fail at build time
- **Centralized Management**: All content lives in one location
- **Easy Updates**: Update text, links, and data without touching React components
- **Scalability**: Easy to add new pages, features, or content types
- **Consistency**: Shared types enforce consistent data structures

## Project Structure

```
src/content/
├── index.ts                    # Main entry point - exports all content
├── types.ts                    # TypeScript type definitions
└── data/
    ├── site.ts                 # Site-wide content (nav, footer, branding)
    ├── collections.ts          # Reusable content collections
    └── pages/
        ├── home.ts             # Home page content
        ├── about.ts            # About page content
        ├── services.ts         # Services page content
        └── contact.ts          # Contact page content
```

## Content Types

### Site-Wide Content

**File**: `src/content/data/site.ts`

Contains global content like navigation links, site name, and footer information.

```typescript
export const siteContent: SiteContent = {
  name: 'Aurora Labs',
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    // Add more navigation items here
  ],
  footer: {
    tagline: 'Crafting thoughtful digital products...',
    legalText: 'Aurora Labs. All rights reserved.',
  },
}
```

**How to update:**
- Change site name: Edit `name` field
- Add navigation link: Add new object to `navigation` array
- Update footer: Modify `footer.tagline` or `footer.legalText`

### Page Content

Each page has its own content file with metadata, hero section, and page-specific sections.

#### Home Page

**File**: `src/content/data/pages/home.ts`

```typescript
export const homePageContent: HomePageContent = {
  metadata: {
    title: 'Home',
    description: 'Aurora Labs crafts accessible...',
  },
  hero: {
    title: 'Build digital products...',
    subtitle: 'Aurora Labs partners with...',
    backgroundStyle: 'gradient',
    primaryCta: { label: 'Get started', href: '/contact' },
    secondaryCta: { label: 'Learn more', href: '/about' },
  },
  features: { /* ... */ },
  testimonials: { /* ... */ },
}
```

**How to update:**
- Change hero text: Edit `hero.title` and `hero.subtitle`
- Modify CTAs: Update `primaryCta` and `secondaryCta` labels/links
- Update metadata: Edit `metadata.title` and `metadata.description` for SEO

#### About Page

**File**: `src/content/data/pages/about.ts`

Contains company values and culture highlights with hero section.

#### Services Page

**File**: `src/content/data/pages/services.ts`

Includes service offerings and pricing tiers.

#### Contact Page

**File**: `src/content/data/pages/contact.ts`

Contains contact information, office details, and page copy.

### Collections

**File**: `src/content/data/collections.ts`

Reusable content arrays used across multiple pages.

#### Features

```typescript
export const homeFeatures: FeatureItem[] = [
  {
    title: 'Strategy first',
    description: 'We partner closely to understand...',
    icon: '🎯',
  },
  // Add more features here
]
```

**How to add a new feature:**
1. Add a new object to the array
2. Include `title`, `description`, and `icon` (emoji)
3. The change will appear automatically on the home page

#### Testimonials

```typescript
export const testimonials: TestimonialContent[] = [
  {
    name: 'Maya Chen',
    role: 'VP of Digital',
    company: 'Northwind Retail',
    content: 'Aurora Labs transformed our legacy platform...',
  },
  // Add more testimonials here
]
```

**How to add a new testimonial:**
1. Add a new object to the array
2. Include `name`, `role`, `company`, and `content`
3. Optionally add `avatarUrl` for a custom avatar image

#### Pricing Tiers

```typescript
export const pricingTiers: PricingTierContent[] = [
  {
    name: 'Starter',
    price: '$4,500',
    description: 'Perfect for early concepts...',
    features: ['Discovery workshop', 'UI kit foundation'],
    isPopular: false,
  },
  // Add more pricing tiers here
]
```

**How to add a new pricing tier:**
1. Add a new object to the array
2. Include `name`, `price`, `description`, and `features` array
3. Set `isPopular: true` to highlight the tier

## Common Tasks

### 1. Adding a New Navigation Link

**File**: `src/content/data/site.ts`

```typescript
navigation: [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
  { label: 'Blog', href: '/blog' }, // ← Add new link here
]
```

The link will automatically appear in both the header and footer.

### 2. Updating Hero Content

**File**: `src/content/data/pages/home.ts` (or any page file)

```typescript
hero: {
  title: 'Your new headline',
  subtitle: 'Updated subtitle text',
  backgroundStyle: 'gradient', // or 'default'
  primaryCta: {
    label: 'New button text',
    href: '/new-link',
  },
  secondaryCta: {
    label: 'Secondary button',
    href: '/another-link',
  },
}
```

To remove a CTA button, set it to `undefined` or remove it:
```typescript
primaryCta: undefined, // This CTA won't render
```

### 3. Adding a Testimonial

**File**: `src/content/data/collections.ts`

```typescript
export const testimonials: TestimonialContent[] = [
  // ... existing testimonials
  {
    name: 'Jane Doe',
    role: 'CEO',
    company: 'Tech Startup Inc',
    content: 'Working with Aurora Labs was a game-changer for our business.',
    avatarUrl: '/images/avatars/jane-doe.jpg', // Optional
  },
]
```

### 4. Updating Contact Information

**File**: `src/content/data/pages/contact.ts`

```typescript
details: {
  heading: 'Tell us about your project',
  description: 'Complete the form and we'll reach out...',
  emailLinkLabel: 'hello@auroralabs.com',
  emailAddress: 'hello@auroralabs.com',
  address: {
    label: 'Headquarters',
    value: '1400 Market Street, Suite 200\nSan Francisco, CA 94103',
  },
  officeHours: {
    label: 'Office hours',
    value: 'Monday to Friday · 9am – 6pm PT',
  },
}
```

### 5. Changing Pricing

**File**: `src/content/data/collections.ts`

```typescript
{
  name: 'Starter',
  price: '$5,000', // ← Update price here
  description: 'Updated description',
  features: [
    'Feature 1',
    'Feature 2',
    'New feature', // ← Add new features
  ],
  isPopular: false,
}
```

### 6. Updating SEO Metadata

Each page has metadata for search engines:

```typescript
metadata: {
  title: 'Page Title', // Shows in browser tab and search results
  description: 'Page description for SEO', // Shows in search results
}
```

## Type Safety

All content is validated against TypeScript types. If you make an error, the build will fail with a helpful error message.

### Common Type Errors

**Missing required field:**
```
Property 'title' is missing in type '{ description: string }' but required in type 'HeroContent'
```
→ Solution: Add the missing `title` field

**Invalid field type:**
```
Type 'number' is not assignable to type 'string'
```
→ Solution: Change the value to a string (wrap in quotes)

**Invalid enum value:**
```
Type '"blue"' is not assignable to type '"default" | "gradient"'
```
→ Solution: Use one of the allowed values

## Adding New Content Types

To add a new type of content:

1. **Define the type** in `src/content/types.ts`:
```typescript
export interface TeamMemberContent {
  name: string
  role: string
  bio: string
  photoUrl?: string
}
```

2. **Create the data** in `src/content/data/collections.ts`:
```typescript
export const teamMembers: TeamMemberContent[] = [
  {
    name: 'John Doe',
    role: 'Lead Designer',
    bio: 'John has 10 years of experience...',
  },
]
```

3. **Export it** from `src/content/index.ts`:
```typescript
export { teamMembers } from './data/collections'
```

4. **Use it** in your page:
```typescript
import { teamMembers } from '@/content'
```

## Best Practices

### Content Guidelines

1. **Keep it concise**: Users scan, they don't read every word
2. **Use active voice**: "We build" instead of "Products are built"
3. **Be specific**: Use concrete examples and numbers
4. **Stay consistent**: Match the tone and style of existing content

### Technical Guidelines

1. **Always use types**: Don't use `any` or skip type definitions
2. **Use const for arrays**: Prevents accidental mutations
3. **Keep related content together**: Group page-specific content in page files
4. **Reuse when possible**: Use collections for content shared across pages
5. **Test after changes**: Run `npm run build` to ensure no type errors

## Testing Changes

Before committing content changes:

1. **Check TypeScript**: 
   ```bash
   npm run build
   ```
   
2. **Preview locally**:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 and review your changes

3. **Test all pages**: Navigate through all pages to ensure nothing broke

## Getting Help

- **Type errors**: Check `src/content/types.ts` for the expected structure
- **Content not showing**: Verify you're importing from `@/content`
- **Build failures**: Read the error message carefully - TypeScript errors are usually specific

## Examples

### Adding a New Page

1. Create content file: `src/content/data/pages/new-page.ts`
2. Define content following existing page patterns
3. Export from `src/content/index.ts`
4. Create page component in `app/new-page/page.tsx`
5. Import and use content in the component

### Changing All Button Labels

If you want to change "Get started" to "Start now" everywhere:

1. Search for "Get started" in `src/content/data/`
2. Replace with "Start now" in each location
3. Run build to verify no issues

### Adding Icons to Features

Features use emoji icons by default. To use custom icons:

1. Update type in `types.ts` to allow ReactNode
2. Import icon component in page
3. Pass icon component instead of emoji string

---

**Need more help?** Contact the development team or refer to the main README.md for project setup information.
