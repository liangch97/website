import Hero from '@/components/Hero'
import FeaturesGrid from '@/components/FeaturesGrid'
import Pricing from '@/components/Pricing'
import { servicesPageContent } from '@/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: servicesPageContent.metadata.title,
  description: servicesPageContent.metadata.description,
}

export default function ServicesPage() {
  const { hero, offerings, pricing } = servicesPageContent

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
        heading={offerings.heading}
        subheading={offerings.subheading}
        features={offerings.items.map((service) => ({ ...service, icon: <span>{service.icon}</span> }))}
      />
      <Pricing
        heading={pricing.heading}
        subheading={pricing.subheading}
        tiers={pricing.tiers}
      />
    </>
  )
}
