import Hero from '@/components/Hero'
import FeaturesGrid from '@/components/FeaturesGrid'
import Pricing from '@/components/Pricing'
import { services, pricingTiers } from '@/data/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Thoughtful digital services for every stage of the product journey—from discovery to optimization.',
}

export default function ServicesPage() {
  return (
    <>
      <Hero
        title="Services for every stage of the product journey"
        subtitle="From early concepts to mature platforms, our team brings clarity, design excellence, and technical depth to scale your vision."
        ctaText="Start a project"
        ctaHref="/contact"
        backgroundStyle="gradient"
      />
      <FeaturesGrid
        heading="What we offer"
        subheading="Thoughtful solutions tailored to your product, users, and business goals."
        features={services.map((service) => ({ ...service, icon: <span>{service.icon}</span> }))}
      />
      <Pricing
        heading="Choose a plan that works for you"
        subheading="Transparent pricing that grows with your ambition."
        tiers={pricingTiers}
      />
    </>
  )
}
