export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  content: string[];
  author: string;
  publishedAt: string;
  updatedAt?: string;
  tags?: string[];
  published: boolean;
};

const blogPosts: BlogPost[] = [
  {
    slug: "nextjs-metadata-guide",
    title: "Optimizing Next.js Metadata for SEO",
    description: "Learn how to use the Next.js metadata API to enhance SEO with dynamic tags",
    content: [
      "The Next.js metadata API allows developers to define meta tags declaratively at the page level.",
      "Using metadata helpers keeps your SEO configuration centralized and consistent.",
      "Combine metadata with structured data to help search engines fully understand your content.",
    ],
    author: "Jane Doe",
    publishedAt: "2024-09-12T00:00:00.000Z",
    updatedAt: "2024-10-01T00:00:00.000Z",
    tags: ["Next.js", "SEO", "Metadata"],
    published: true,
  },
  {
    slug: "privacy-friendly-analytics",
    title: "Implementing Privacy-Friendly Analytics",
    description: "Compare Plausible and Google Analytics and learn when to use each solution",
    content: [
      "Analytics provide essential insights, but it's important to respect user privacy.",
      "Plausible offers a lightweight, privacy-focused alternative to traditional analytics.",
      "When using Google Analytics, configure data collection thoughtfully and transparently.",
    ],
    author: "John Smith",
    publishedAt: "2024-09-20T00:00:00.000Z",
    updatedAt: "2024-10-05T00:00:00.000Z",
    tags: ["Analytics", "Privacy", "Best Practices"],
    published: true,
  },
  {
    slug: "structured-data-jsonld",
    title: "Understanding Structured Data with JSON-LD",
    description:
      "A practical guide to implementing JSON-LD structured data for better search visibility",
    content: [
      "Structured data helps search engines understand the content on your pages.",
      "JSON-LD is the recommended format by Google for structured data.",
      "Implementing breadcrumbs, organization, and article schemas can enhance your search appearance.",
    ],
    author: "Sarah Johnson",
    publishedAt: "2024-10-15T00:00:00.000Z",
    tags: ["SEO", "Structured Data", "JSON-LD"],
    published: true,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug && post.published);
}

export function getPublishedBlogPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.published);
}
