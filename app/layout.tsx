import "@/styles/globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { AnalyticsProvider } from "@/components/analytics-provider";
import { OrganizationJsonLd } from "@/components/json-ld";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: siteConfig.type,
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} og image`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.links.twitter,
    title: siteConfig.name,
    description: siteConfig.description,
    creator: siteConfig.links.twitter,
    images: [`${siteConfig.url}${siteConfig.ogImage}`],
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <OrganizationJsonLd
          name={siteConfig.name}
          url={siteConfig.url}
          description={siteConfig.description}
          logo={`${siteConfig.url}/logo.svg`}
          sameAs={[siteConfig.links.twitter, siteConfig.links.github]}
        />
      </head>
      <body>
        <header>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Built with accessibility and SEO in
            mind.
          </p>
        </footer>
        <AnalyticsProvider />
      </body>
    </html>
  );
}
