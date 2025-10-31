import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd, WebPageJsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { getPageById } from "@/content/pages";
import { getPublishedBlogPosts } from "@/content/blog-posts";

const pageContent = getPageById("home");

export const metadata: Metadata = createMetadata({
  title: pageContent?.title ?? siteConfig.name,
  description: pageContent?.description ?? siteConfig.description,
  url: pageContent?.path ?? "/",
  image: pageContent?.image,
  modifiedTime: pageContent?.updatedAt,
});

export default function HomePage() {
  if (!pageContent) {
    return null;
  }

  const posts = getPublishedBlogPosts().slice(0, 3);

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: siteConfig.url }]} />
      <WebPageJsonLd
        name={pageContent.title}
        description={pageContent.description}
        url={`${siteConfig.url}${pageContent.path}`}
        dateModified={pageContent.updatedAt}
      />
      <section>
        <h1>{pageContent.heroHeading}</h1>
        <p>{pageContent.heroSubheading}</p>
        <div>
          <Link href="/blog">Explore the blog</Link>
        </div>
      </section>
      <section>
        <h2>Why this starter?</h2>
        <ul>
          <li>SEO-optimized metadata on every page</li>
          <li>Structured data (JSON-LD) for richer search results</li>
          <li>Automatic sitemap and robots.txt generation</li>
          <li>Privacy-friendly analytics integration</li>
          <li>Consistent Lighthouse scores ≥ 90</li>
        </ul>
      </section>
      <section>
        <h2>Latest articles</h2>
        <ul>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <strong>{post.title}</strong>
                <p>{post.description}</p>
                <span>
                  {new Date(post.publishedAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
