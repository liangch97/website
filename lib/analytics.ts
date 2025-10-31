export type AnalyticsProvider = "plausible" | "google" | "none";

export interface AnalyticsConfig {
  provider: AnalyticsProvider;
  plausibleDomain?: string;
  plausibleApiHost?: string;
  googleAnalyticsId?: string;
  enabled: boolean;
}

export function getAnalyticsConfig(): AnalyticsConfig {
  const provider = (process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER ||
    "none") as AnalyticsProvider;
  const isDevelopment = process.env.NODE_ENV === "development";
  const forceEnable = process.env.NEXT_PUBLIC_ANALYTICS_FORCE_ENABLE === "true";

  const enabled = !isDevelopment || forceEnable;

  return {
    provider,
    plausibleDomain: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN,
    plausibleApiHost: process.env.NEXT_PUBLIC_PLAUSIBLE_API_HOST || "https://plausible.io",
    googleAnalyticsId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    enabled,
  };
}

export function shouldLoadAnalytics(config: AnalyticsConfig): boolean {
  if (!config.enabled) {
    return false;
  }

  switch (config.provider) {
    case "plausible":
      return Boolean(config.plausibleDomain);
    case "google":
      return Boolean(config.googleAnalyticsId);
    case "none":
      return false;
    default:
      return false;
  }
}
