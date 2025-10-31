"use client";

import Script from "next/script";
import { getAnalyticsConfig, shouldLoadAnalytics } from "@/lib/analytics";

export function AnalyticsProvider() {
  const config = getAnalyticsConfig();

  if (!shouldLoadAnalytics(config)) {
    return null;
  }

  if (config.provider === "plausible" && config.plausibleDomain) {
    return (
      <Script
        defer
        data-domain={config.plausibleDomain}
        src={`${config.plausibleApiHost || "https://plausible.io"}/js/script.js`}
      />
    );
  }

  if (config.provider === "google" && config.googleAnalyticsId) {
    return (
      <>
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${config.googleAnalyticsId}`}
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${config.googleAnalyticsId}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
      </>
    );
  }

  return null;
}
