import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { getPublishedBlogPosts } from "@/content/blog-posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/blog", "/about"];

  const staticRoutes = routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === "" ? "daily" : "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const blogPosts = getPublishedBlogPosts();
  const blogRoutes = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: post.updatedAt ?? post.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}
