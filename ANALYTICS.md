# Analytics Configuration Guide

This guide explains how to configure analytics for your Next.js application.

## Overview

The application supports multiple analytics providers:

- **Plausible Analytics** - Privacy-friendly, GDPR compliant, no cookie banners needed
- **Google Analytics** - Industry standard analytics solution
- **None** - Disable all analytics

## Configuration

All analytics configuration is done through environment variables. Create a `.env.local` file in your project root with the desired configuration.

### Setting the Analytics Provider

Use the `NEXT_PUBLIC_ANALYTICS_PROVIDER` environment variable to choose your provider:

```
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
# OR
NEXT_PUBLIC_ANALYTICS_PROVIDER=google
# OR
NEXT_PUBLIC_ANALYTICS_PROVIDER=none
```

### Plausible Analytics

Plausible is a privacy-friendly analytics solution that doesn't use cookies and is GDPR compliant out of the box.

#### Prerequisites

1. Create an account at [plausible.io](https://plausible.io)
2. Add your domain to Plausible

#### Configuration

```
NEXT_PUBLIC_ANALYTICS_PROVIDER=plausible
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=yourdomain.com
```

Optional: If you're self-hosting Plausible:

```
NEXT_PUBLIC_PLAUSIBLE_API_HOST=https://your-plausible-instance.com
```

#### Verification

1. Build and start your application in production mode
2. Visit your site
3. Check your Plausible dashboard - you should see your visit recorded

### Google Analytics 4 (GA4)

Google Analytics provides comprehensive analytics and integration with other Google services.

#### Prerequisites

1. Create a Google Analytics account at [analytics.google.com](https://analytics.google.com)
2. Create a GA4 property
3. Get your Measurement ID (format: G-XXXXXXXXXX)

#### Configuration

```
NEXT_PUBLIC_ANALYTICS_PROVIDER=google
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

#### Verification

1. Build and start your application in production mode
2. Visit your site
3. Open Google Analytics Realtime view - you should see your session
4. Install the Google Analytics Debugger Chrome extension for detailed debugging

### Development vs Production

By default, analytics scripts **do not load in development mode** to prevent polluting your analytics data.

To enable analytics in development mode for testing:

```
NEXT_PUBLIC_ANALYTICS_FORCE_ENABLE=true
```

⚠️ Remember to remove this setting or filter development traffic in your analytics dashboard.

## Testing Your Configuration

### Quick Test Checklist

1. ✅ Environment variables are set in `.env.local`
2. ✅ Application is built and running in production mode (`npm run build && npm run start`)
3. ✅ Browser DevTools Network tab shows the analytics script loading
4. ✅ Analytics dashboard shows the visit (may take a few minutes)

### Troubleshooting

**Analytics script not loading:**

- Check that environment variables are prefixed with `NEXT_PUBLIC_`
- Verify you're running in production mode or have `NEXT_PUBLIC_ANALYTICS_FORCE_ENABLE=true`
- Check browser console for errors
- Verify the tracking ID is correct

**Analytics events not appearing in dashboard:**

- Some analytics platforms have a delay (up to 24-48 hours for full processing)
- Check that you're looking at the correct property/domain
- Verify ad blockers or privacy extensions aren't blocking the requests

## Privacy Considerations

### Plausible

- No cookies used
- No personal data collected
- GDPR, CCPA, and PECR compliant out of the box
- No cookie consent banner required in most jurisdictions

### Google Analytics

- Uses cookies by default
- May require cookie consent banner depending on your jurisdiction
- Consider anonymizing IP addresses
- Review and configure data retention settings
- Update your privacy policy to mention Google Analytics use

## Additional Resources

- [Next.js Script Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/scripts)
- [Plausible Documentation](https://plausible.io/docs)
- [Google Analytics 4 Documentation](https://support.google.com/analytics/answer/10089681)

## Support

If you encounter issues with analytics configuration, check:

1. Environment variable values are correct
2. No typos in tracking IDs
3. Application is restarted after changing environment variables
4. Browser cache is cleared
