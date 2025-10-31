# SEO Implementation Guide

This document describes the SEO optimizations implemented in this Next.js application.

## Overview

This project implements a comprehensive SEO strategy using:

1. **Next.js Metadata API** - Per-page metadata with OpenGraph and Twitter cards
2. **Automatic Sitemap Generation** - Dynamic sitemap.xml reflecting all published routes
3. **Robots.txt** - Crawling instructions for search engines
4. **Structured Data (JSON-LD)** - Organization, breadcrumb, webpage, and article schemas
5. **Privacy-Friendly Analytics** - Plausible or Google Analytics integration

## 1. Metadata Implementation

### Global Metadata

Global metadata is defined in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: { /* ... */ },
  twitter: { /* ... */ },
};
```

### Per-Page Metadata

Each page defines its own metadata using the Metadata API:

```typescript
export const metadata: Metadata = createMetadata({
  title: "Page Title",
  description: "Page description for SEO",
  url: `${siteConfig.url}/page-path`,
  type: "website", // or "article" for blog posts
});
```

### Metadata Helper

The `lib/metadata.ts` file provides a `createMetadata()` helper that generates consistent metadata across pages:

- Title tags
- Meta descriptions
- OpenGraph tags (og:title, og:description, og:image, og:url, og:type)
- Twitter Card tags (twitter:card, twitter:title, twitter:description, twitter:image)
- Canonical URLs

## 2. Sitemap Generation

The sitemap is automatically generated at build time using `app/sitemap.ts`:

```typescript
export default function sitemap(): MetadataRoute.Sitemap {
  // Returns array of routes with:
  // - url
  // - lastModified
  // - changeFrequency
  // - priority
}
```

The sitemap includes:
- Static pages (home, blog index, about)
- Dynamic blog posts from the content layer
- Appropriate priority and change frequency values

Access the sitemap at: `https://yourdomain.com/sitemap.xml`

## 3. Robots.txt

The robots.txt file is generated using `app/robots.ts`:

```typescript
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/private"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
```

Access robots.txt at: `https://yourdomain.com/robots.txt`

## 4. Structured Data (JSON-LD)

### Organization Schema

Added to the root layout (`app/layout.tsx`) for site-wide organization information:

```typescript
<OrganizationJsonLd
  name={siteConfig.name}
  url={siteConfig.url}
  description={siteConfig.description}
  logo={`${siteConfig.url}/logo.png`}
  sameAs={[...]}
/>
```

### Breadcrumb Schema

Added to all pages to show the page hierarchy:

```typescript
<BreadcrumbJsonLd
  items={[
    { name: "Home", url: siteConfig.url },
    { name: "Page", url: pageUrl },
  ]}
/>
```

### WebPage Schema

Added to standard pages:

```typescript
<WebPageJsonLd
  name="Page Title"
  description="Page description"
  url={pageUrl}
/>
```

### Article Schema

Added to blog posts with additional metadata:

```typescript
<JsonLd
  data={{
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    author: { "@type": "Person", name: post.author },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    publisher: { "@type": "Organization", name: siteConfig.name },
  }}
/>
```

## 5. Content Layer

Content is managed through a content layer (`content/` directory) that:

- Defines page content with metadata
- Defines blog posts with full article metadata
- Provides helper functions to retrieve published content
- Powers the sitemap with accurate last modified dates

### Adding New Pages

1. Add page data to `content/pages.ts`
2. Set `published: true`
3. Create the page route in `app/`
4. Import and use the page data for metadata

### Adding New Blog Posts

1. Add post data to `content/blog-posts.ts`
2. Set `published: true`
3. The sitemap will automatically include it
4. The blog index will automatically list it

## 6. Site Configuration

The `lib/site-config.ts` file centralizes site-wide configuration:

```typescript
export const siteConfig = {
  name: "Your Site Name",
  description: "Site description",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com",
  ogImage: "/og-image.jpg",
  author: { /* ... */ },
  links: { /* ... */ },
  locale: "en_US",
  type: "website",
};
```

Update this file to customize your site's metadata.

## 7. Verification

### Testing Metadata

1. Build and run the application:
   ```bash
   npm run build
   npm run start
   ```

2. View page source (Ctrl+U in most browsers) and verify:
   - `<title>` tag is present and accurate
   - `<meta name="description">` is present
   - OpenGraph tags (`og:*`) are present
   - Twitter Card tags (`twitter:*`) are present
   - Canonical URL is present
   - JSON-LD scripts are embedded in `<head>`

3. Use validation tools:
   - [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
   - [Twitter Card Validator](https://cards-dev.twitter.com/validator)
   - [Google Rich Results Test](https://search.google.com/test/rich-results)
   - [Schema.org Validator](https://validator.schema.org/)

### Testing Sitemap

Visit `http://localhost:3000/sitemap.xml` and verify:
- All published pages are listed
- URLs are absolute (include domain)
- `lastModified` dates are accurate
- Priority and change frequency values are appropriate

### Testing Robots.txt

Visit `http://localhost:3000/robots.txt` and verify:
- User-agent rules are correct
- Sitemap URL is absolute and correct
- Disallow rules are appropriate

## 8. Lighthouse Scores

This project is optimized to achieve Lighthouse scores ≥90 across all categories:

### Running Lighthouse

1. Build the production version:
   ```bash
   npm run build
   npm run start
   ```

2. Open Chrome DevTools (F12)
3. Navigate to the Lighthouse tab
4. Select categories: Performance, Accessibility, Best Practices, SEO
5. Click "Generate report"

### Key Optimizations

- **Performance**
  - Static generation where possible
  - Optimized images (use Next.js `<Image>` component)
  - Minimal JavaScript
  - No blocking scripts (analytics load with `defer` or `afterInteractive`)

- **Accessibility**
  - Semantic HTML
  - Proper heading hierarchy
  - Alt text for images (when added)
  - Color contrast meets WCAG AA standards
  - Keyboard navigable

- **Best Practices**
  - HTTPS (in production)
  - No console errors
  - Secure headers (poweredByHeader disabled)
  - Modern image formats

- **SEO**
  - Meta description on every page
  - Valid structured data
  - Crawlable links
  - Robots.txt present
  - Sitemap present
  - Mobile-friendly viewport

## 9. Environment Configuration

Configure the site URL in your environment:

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

This ensures:
- Canonical URLs are correct
- OpenGraph URLs are absolute
- Sitemap URLs include the domain
- Structured data uses the correct base URL

## 10. Best Practices

### Do's

✅ Update `lib/site-config.ts` with your site details  
✅ Use the `createMetadata()` helper for consistent metadata  
✅ Add structured data to new page types  
✅ Test metadata with validation tools before deploying  
✅ Keep content in the content layer for centralization  
✅ Set `published: false` for draft content  
✅ Run Lighthouse before major releases  

### Don'ts

❌ Hardcode site URLs - use `siteConfig.url`  
❌ Skip metadata on new pages  
❌ Forget to update sitemap when adding new routes  
❌ Use relative URLs in metadata (always absolute)  
❌ Add duplicate structured data  
❌ Block important pages in robots.txt  

## 11. Monitoring

After deployment:

1. Submit sitemap to Google Search Console
2. Monitor index coverage and any errors
3. Check Core Web Vitals in Search Console
4. Use the URL Inspection tool to verify metadata
5. Monitor analytics for organic search traffic
6. Review structured data reports in Search Console

## Additional Resources

- [Next.js Metadata Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)
- [Google Search Central](https://developers.google.com/search)
- [Schema.org Documentation](https://schema.org/)
- [OpenGraph Protocol](https://ogp.me/)
- [Twitter Cards Documentation](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)
