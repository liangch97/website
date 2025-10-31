# Testing Guide

This document provides instructions for testing SEO optimizations, analytics, and Lighthouse scores.

## Installation and Build

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build

# Production server
npm run start
```

## Testing SEO Metadata

### View Source Validation

1. Start the production server: `npm run build && npm run start`
2. Open http://localhost:3000 in a browser
3. Right-click and select "View Page Source" (or press Ctrl+U)
4. Verify the presence of:
   - `<title>` tag
   - `<meta name="description">` tag
   - OpenGraph tags (`<meta property="og:*">`)
   - Twitter Card tags (`<meta name="twitter:*">`)
   - Canonical link (`<link rel="canonical">`)
   - JSON-LD scripts (`<script type="application/ld+json">`)

### Online Validation Tools

#### Facebook Sharing Debugger

1. Visit https://developers.facebook.com/tools/debug/
2. Enter your site URL
3. Click "Debug"
4. Verify OpenGraph metadata appears correctly

#### Twitter Card Validator

1. Visit https://cards-dev.twitter.com/validator
2. Enter your site URL
3. Verify Twitter Card preview displays correctly

#### Google Rich Results Test

1. Visit https://search.google.com/test/rich-results
2. Enter your site URL or paste HTML
3. Verify structured data is detected and valid

#### Schema.org Validator

1. Visit https://validator.schema.org/
2. Enter your site URL or paste structured data JSON
3. Verify no errors

## Testing Sitemap

### Local Testing

```bash
# Start production server
npm run start

# Access sitemap
curl http://localhost:3000/sitemap.xml

# Or open in browser
open http://localhost:3000/sitemap.xml
```

### Verification Checklist

- [ ] All published pages are listed
- [ ] URLs include domain (absolute URLs)
- [ ] lastModified dates are accurate
- [ ] Priority values are appropriate (0.0-1.0)
- [ ] Change frequency is set

## Testing Robots.txt

### Local Testing

```bash
# Access robots.txt
curl http://localhost:3000/robots.txt

# Or open in browser
open http://localhost:3000/robots.txt
```

### Verification Checklist

- [ ] User-agent rules are correct
- [ ] Sitemap URL is absolute
- [ ] Disallow rules are appropriate
- [ ] No sensitive paths are exposed

## Testing Analytics

### Environment Setup

Create `.env.local` file:

```bash
# For Plausible
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com

# For Google Analytics
# NEXT_PUBLIC_ANALYTICS_PROVIDER=google
# NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Enable in development for testing
NEXT_PUBLIC_ANALYTICS_FORCE_ENABLE=true
```

### Verification

1. Start the development server with force enable:
   ```bash
   npm run dev
   ```

2. Open browser DevTools (F12)
3. Navigate to Network tab
4. Visit http://localhost:3000
5. Filter by "script" or search for analytics domain
6. Verify the analytics script loads

### Plausible Analytics

- Check Network tab for requests to `plausible.io/js/script.js` (or your custom host)
- No pageview should be recorded in development by default
- With `ANALYTICS_FORCE_ENABLE=true`, check your Plausible dashboard for events

### Google Analytics

- Check Network tab for requests to `googletagmanager.com`
- Open Console and type `dataLayer` - you should see the array
- Install "Google Analytics Debugger" extension for detailed debugging
- With `ANALYTICS_FORCE_ENABLE=true`, check Google Analytics Realtime view

## Running Lighthouse

### Via Chrome DevTools

1. Build the production version:
   ```bash
   npm run build
   npm run start
   ```

2. Open http://localhost:3000 in Chrome
3. Press F12 to open DevTools
4. Navigate to the "Lighthouse" tab
5. Select categories:
   - ✅ Performance
   - ✅ Accessibility
   - ✅ Best Practices
   - ✅ SEO
6. Select device: Desktop or Mobile
7. Click "Generate report"

### Expected Scores

All categories should score ≥90:

- **Performance**: ≥90 (static pages should hit 95-100)
- **Accessibility**: ≥90 (aim for 95-100)
- **Best Practices**: ≥90
- **SEO**: ≥90 (typically 95-100 with proper metadata)

### Common Issues and Fixes

#### Performance < 90

- Check for unoptimized images (use Next.js `<Image>` component)
- Review JavaScript bundle size
- Check for blocking scripts
- Verify proper caching headers

#### Accessibility < 90

- Ensure all images have alt text
- Check color contrast ratios
- Verify heading hierarchy (h1 → h2 → h3)
- Test keyboard navigation

#### Best Practices < 90

- Ensure HTTPS in production
- Check browser console for errors
- Review security headers
- Update to latest dependencies

#### SEO < 90

- Verify meta description is present
- Check that robots.txt allows crawling
- Ensure links are crawlable (not JavaScript-only)
- Verify mobile viewport is set
- Check for proper heading hierarchy

### Lighthouse CI (Optional)

For automated testing in CI/CD:

```bash
npm install -g @lhci/cli

# Collect reports
lhci autorun --collect.url=http://localhost:3000

# With config file
lhci autorun
```

Create `lighthouserc.js`:

```javascript
module.exports = {
  ci: {
    collect: {
      startServerCommand: 'npm run start',
      url: ['http://localhost:3000', 'http://localhost:3000/blog', 'http://localhost:3000/about'],
    },
    assert: {
      assertions: {
        'categories:performance': ['error', {minScore: 0.9}],
        'categories:accessibility': ['error', {minScore: 0.9}],
        'categories:best-practices': ['error', {minScore: 0.9}],
        'categories:seo': ['error', {minScore: 0.9}],
      },
    },
  },
};
```

## Testing Checklist

Before deploying to production:

### Metadata

- [ ] Unique title on every page
- [ ] Unique meta description on every page
- [ ] OpenGraph tags render correctly
- [ ] Twitter Card preview works
- [ ] Canonical URLs are absolute and correct

### Structured Data

- [ ] Organization schema in root layout
- [ ] Breadcrumb schema on all pages
- [ ] WebPage schema on standard pages
- [ ] Article schema on blog posts
- [ ] All schemas validate in Rich Results Test

### Files

- [ ] `sitemap.xml` is accessible
- [ ] `sitemap.xml` includes all published pages
- [ ] `robots.txt` is accessible
- [ ] `robots.txt` references correct sitemap URL

### Analytics

- [ ] Analytics provider is configured
- [ ] Analytics script loads in production
- [ ] Analytics does NOT load in development by default
- [ ] Privacy policy mentions analytics usage (if applicable)

### Lighthouse

- [ ] Performance score ≥90
- [ ] Accessibility score ≥90
- [ ] Best Practices score ≥90
- [ ] SEO score ≥90

### Cross-Browser Testing

- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

### Mobile Testing

- [ ] Responsive design works
- [ ] Touch targets are adequate size
- [ ] Text is readable without zooming
- [ ] Mobile Lighthouse scores ≥90

## Continuous Monitoring

After deployment:

1. Submit sitemap to Google Search Console
2. Monitor Search Console for:
   - Index Coverage issues
   - Core Web Vitals
   - Mobile Usability
   - Structured data errors
3. Set up Lighthouse CI in your deployment pipeline
4. Monitor analytics for organic traffic trends
5. Review structured data reports monthly

## Troubleshooting

### Metadata not updating

- Clear browser cache
- Verify production build includes changes
- Check for client-side JavaScript overriding meta tags

### Sitemap not showing all pages

- Verify `published: true` in content layer
- Check sitemap.ts includes the route
- Rebuild the application

### Analytics not tracking

- Verify environment variables are set
- Check browser console for errors
- Verify ad blockers aren't interfering
- Confirm analytics provider dashboard is configured correctly

### Lighthouse scores fluctuate

- Run multiple times and average results
- Test on consistent network conditions
- Use incognito mode to avoid extension interference
- Compare mobile vs desktop scores separately
