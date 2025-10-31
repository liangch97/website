import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd, WebPageJsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { getPublishedBlogPosts } from "@/content/blog-posts";
import { getPageById } from "@/content/pages";

const pageContent = getPageById("blog");
const pageUrl = pageContent ? `${siteConfig.url}${pageContent.path}` : `${siteConfig.url}/blog`;

export const metadata: Metadata = createMetadata({
  title: pageContent?.title ?? "Blog",
  description: pageContent?.description ?? "Read our latest articles and insights",
  url: pageUrl,
  type: "website",
  image: pageContent?.image,
  modifiedTime: pageContent?.updatedAt,
});

export default function BlogPage() {
  const breadcrumbItems = [
    { name: "Home", url: siteConfig.url },
    { name: "Blog", url: pageUrl },
  ];

  const posts = getPublishedBlogPosts();

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <WebPageJsonLd
        name="Blog"
        description="Read our latest articles and insights"
        url={pageUrl}
      />
      <div>
        <h1>Blog</h1>
        <p>Welcome to our blog. Here you'll find the latest articles and insights.</p>
        <section>
          <h2>Recent Articles</h2>
          <ul>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <span>
                    By {post.author} on{" "}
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
      </div>
    </>
  );
}
