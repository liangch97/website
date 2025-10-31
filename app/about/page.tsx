import Hero from '@/components/Hero'
import FeaturesGrid from '@/components/FeaturesGrid'
import { aboutPageContent } from '@/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: aboutPageContent.metadata.title,
  description: aboutPageContent.metadata.description,
}

export default function AboutPage() {
  const { hero, values, culture } = aboutPageContent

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
        heading={values.heading}
        subheading={values.subheading}
        features={values.items.map((value) => ({ ...value, icon: <span>{value.icon}</span> }))}
      />
      <FeaturesGrid
        heading={culture.heading}
        subheading={culture.subheading}
        features={culture.items.map((highlight) => ({ ...highlight, icon: <span>{highlight.icon}</span> }))}
      />
    </>
  )
}
