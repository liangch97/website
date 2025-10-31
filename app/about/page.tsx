import type { Metadata } from "next";
import { BreadcrumbJsonLd, WebPageJsonLd } from "@/components/json-ld";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { getPageById } from "@/content/pages";

const pageContent = getPageById("about");
const pageUrl = pageContent ? `${siteConfig.url}${pageContent.path}` : `${siteConfig.url}/about`;

export const metadata: Metadata = createMetadata({
  title: pageContent?.title ?? "About",
  description:
    pageContent?.description ?? "Learn more about our mission and the team behind this project",
  url: pageContent?.path ?? "/about",
  type: "website",
  image: pageContent?.image,
  modifiedTime: pageContent?.updatedAt,
});

export default function AboutPage() {
  if (!pageContent) {
    return null;
  }

  const breadcrumbItems = [
    { name: "Home", url: siteConfig.url },
    { name: pageContent.title, url: pageUrl },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <WebPageJsonLd
        name={pageContent.title}
        description={pageContent.description}
        url={`${siteConfig.url}${pageContent.path}`}
        dateModified={pageContent.updatedAt}
      />
      <div>
        <h1>{pageContent.heroHeading}</h1>
        <p>{pageContent.heroSubheading}</p>
        <p>
          Our mission is to build high-performance, accessible, and search-engine optimized web
          experiences.
        </p>
        <p>
          This project demonstrates how to integrate the Next.js metadata API, structured data, and
          privacy-friendly analytics.
        </p>
      </div>
    </>
  );
}
