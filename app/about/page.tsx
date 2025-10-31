import Hero from '@/components/Hero'
import FeaturesGrid from '@/components/FeaturesGrid'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'A multidisciplinary team shipping modern digital experiences with user-centered design and engineering excellence.',
}

const values = [
  {
    title: 'Research obsessed',
    description: 'We start every engagement with deep discovery and user interviews to uncover opportunities.',
    icon: '🧭',
  },
  {
    title: 'Inclusive by default',
    description: 'Accessibility is a core requirement, not an afterthought. Every flow is designed for everyone.',
    icon: '🤝',
  },
  {
    title: 'Iterate with purpose',
    description: 'We measure outcomes and continuously evolve products to align with changing customer needs.',
    icon: '🔁',
  },
]

const cultureHighlights = [
  {
    title: 'Distributed and diverse',
    description: 'Our team spans seven time zones and speaks twelve languages, bringing global perspectives into the work.',
    icon: '🌍',
  },
  {
    title: 'Craftsmanship mindset',
    description: 'From atomic components to service blueprints, we sweat the details to deliver high-performing systems.',
    icon: '🧰',
  },
  {
    title: 'Long-term partners',
    description: 'We embed with your team, mentor internal staff, and ensure you own the roadmap when we transition.',
    icon: '🤝',
  },
]

export default function AboutPage() {
  return (
    <>
      <Hero
        title="A multidisciplinary team shipping modern experiences"
        subtitle="Aurora Labs brings strategists, designers, and engineers together to build products that make life easier for the people who use them."
        ctaText="View our services"
        ctaHref="/services"
        secondaryCtaText="Connect with us"
        secondaryCtaHref="/contact"
      />
      <FeaturesGrid
        heading="Our guiding principles"
        subheading="Values that keep us aligned and designing with intention."
        features={values.map((value) => ({ ...value, icon: <span>{value.icon}</span> }))}
      />
      <FeaturesGrid
        heading="How we operate"
        features={cultureHighlights.map((highlight) => ({ ...highlight, icon: <span>{highlight.icon}</span> }))}
      />
    </>
  )
}
