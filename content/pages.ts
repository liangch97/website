export type PageContent = {
  id: string;
  path: string;
  title: string;
  description: string;
  heroHeading: string;
  heroSubheading: string;
  updatedAt: string;
  image?: string;
  published: boolean;
};

const pages: PageContent[] = [
  {
    id: "home",
    path: "/",
    title: "Welcome to Your SEO Optimized Site",
    description:
      "A modern Next.js starter focused on SEO, structured data, and privacy-friendly analytics integration.",
    heroHeading: "Next.js SEO Starter",
    heroSubheading:
      "Build accessible, performant, and search engine friendly experiences with built-in analytics support.",
    updatedAt: "2024-10-10T00:00:00.000Z",
    image: "/images/seo-hero.svg",
    published: true,
  },
  {
    id: "blog",
    path: "/blog",
    title: "Latest articles, tutorials, and SEO resources",
    description:
      "Read in-depth guides on metadata, structured data, privacy-friendly analytics, and performance best practices.",
    heroHeading: "Insights & Updates",
    heroSubheading:
      "Curated articles to help you master modern SEO and analytics in Next.js.",
    updatedAt: "2024-10-12T00:00:00.000Z",
    image: "/images/blog-hero.svg",
    published: true,
  },
  {
    id: "about",
    path: "/about",
    title: "About this Project",
    description:
      "Learn more about the goals, architecture decisions, and best practices baked into this SEO-focused starter.",
    heroHeading: "About the Starter",
    heroSubheading:
      "Opinionated defaults that unlock Lighthouse scores ≥90 for performance, accessibility, and SEO.",
    updatedAt: "2024-10-08T00:00:00.000Z",
    image: "/images/about-hero.svg",
    published: true,
  },
];

export function getPageById(id: string): PageContent | undefined {
  return pages.find((page) => page.id === id && page.published);
}

export function getPublishedPages(): PageContent[] {
  return pages.filter((page) => page.published);
}
