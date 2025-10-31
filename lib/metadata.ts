import type { Metadata, MetadataRoute } from "next";
import { siteConfig } from "./site-config";

type MetadataConfig = {
  title: string;
  description: string;
  url: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
};

function resolveUrl(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }

  return `${siteConfig.url.replace(/\/$/, "")}${url.startsWith("/") ? url : `/${url}`}`;
}

export function createMetadata(config: MetadataConfig): Metadata {
  const {
    title,
    description,
    url,
    image,
    type = "website",
    publishedTime,
    modifiedTime,
    tags,
  } = config;

  const canonicalUrl = resolveUrl(url);
  const imageUrl = image ? resolveUrl(image) : `${siteConfig.url}${siteConfig.ogImage}`;

  const images = imageUrl
    ? [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ]
    : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type,
      siteName: siteConfig.name,
      images,
      locale: siteConfig.locale,
      publishedTime,
      modifiedTime,
      tags,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: siteConfig.links.twitter,
      images: images?.map((imageData) => imageData.url),
    },
    alternates: {
      canonical: canonicalUrl,
    },
  } satisfies Metadata;
}

export function generateSitemapEntries(
  routes: { url: string; lastModified?: string }[],
): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: route.url,
    lastModified: route.lastModified ?? new Date().toISOString(),
  }));
}
