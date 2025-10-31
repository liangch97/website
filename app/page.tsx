import Hero from '@/components/Hero'
import FeaturesGrid from '@/components/FeaturesGrid'
import Testimonials from '@/components/Testimonials'
import { homeFeatures, testimonials } from '@/data/content'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Home',
  description: 'Aurora Labs crafts accessible, performant digital experiences for forward-thinking teams.',
}

export default function HomePage() {
  return (
    <>
      <Hero
        title="Build digital products your customers will love"
        subtitle="Aurora Labs partners with forward-thinking teams to craft accessible, performant experiences that drive growth."
        ctaText="Get started"
        ctaHref="/contact"
        secondaryCtaText="Learn more"
        secondaryCtaHref="/about"
        backgroundStyle="gradient"
      />
      <FeaturesGrid
        heading="Why teams choose Aurora Labs"
        subheading="We bring clarity, craft, and continuous improvement to every engagement."
        features={homeFeatures.map((f) => ({ ...f, icon: <span>{f.icon}</span> }))}
      />
      <Testimonials heading="What our clients say" testimonials={testimonials} />
    </>
  )
}
