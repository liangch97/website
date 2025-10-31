export const siteConfig = {
  name: "Your Site Name",
  description: "A modern SEO-optimized Next.js application with analytics and structured data",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com",
  ogImage: "/og-image.jpg",
  author: {
    name: "Your Name",
    url: "https://yourdomain.com",
  },
  links: {
    twitter: "https://twitter.com/yourhandle",
    github: "https://github.com/yourorg",
  },
  locale: "en_US",
  type: "website",
} as const;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.svg`,
  description: siteConfig.description,
  sameAs: [
    siteConfig.links.twitter,
    siteConfig.links.github,
  ],
};
