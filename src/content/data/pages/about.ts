import { AboutPageContent, FeatureItem } from '../../types'

const guidingPrinciples: FeatureItem[] = [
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

const cultureHighlights: FeatureItem[] = [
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

export const aboutPageContent: AboutPageContent = {
  metadata: {
    title: 'About Us',
    description: 'A multidisciplinary team shipping modern digital experiences with user-centered design and engineering excellence.',
  },
  hero: {
    title: 'A multidisciplinary team shipping modern experiences',
    subtitle:
      'Aurora Labs brings strategists, designers, and engineers together to build products that make life easier for the people who use them.',
    primaryCta: {
      label: 'View our services',
      href: '/services',
    },
    secondaryCta: {
      label: 'Connect with us',
      href: '/contact',
    },
  },
  values: {
    heading: 'Our guiding principles',
    subheading: 'Values that keep us aligned and designing with intention.',
    items: guidingPrinciples,
  },
  culture: {
    heading: 'How we operate',
    items: cultureHighlights,
  },
}
