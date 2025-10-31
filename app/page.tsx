import Hero from '@/components/Hero'
import FeaturesGrid from '@/components/FeaturesGrid'
import Testimonials from '@/components/Testimonials'
import { homePageContent } from '@/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: homePageContent.metadata.title,
  description: homePageContent.metadata.description,
}

export default function HomePage() {
  const { hero, features, testimonials } = homePageContent

  return (
    <>
      <Hero
        title={hero.title}
        subtitle={hero.subtitle}
        ctaText={hero.primaryCta?.label}
        ctaHref={hero.primaryCta?.href}
        secondaryCtaText={hero.secondaryCta?.label}
        secondaryCtaHref={hero.secondaryCta?.href}
        backgroundStyle={hero.backgroundStyle}
      />
      <FeaturesGrid
        heading={features.heading}
        subheading={features.subheading}
        features={features.items.map((f) => ({ ...f, icon: <span>{f.icon}</span> }))}
      />
      <Testimonials heading={testimonials.heading} testimonials={testimonials.items} />
    </>
  )
}
